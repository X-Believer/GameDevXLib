"""Run inside GDB against the site's own C++ examples. Emit bounded replay data."""

import gdb
import json
import math
import os
import re

WIDTH = 14
recorded = {}
with open(os.environ['GDX_TRACE_LOCATIONS'], encoding='utf-8') as metadata:
    sources = json.load(metadata)



def as_text(value):
    return value['_M_dataplus']['_M_p'].string(
        encoding='utf-8', errors='replace', length=min(64, int(value['_M_string_length']))
    )


def tree_data(root):
    nodes = []
    level = [(root, 0, 0)]
    seen = set()
    for pointer, depth, slot in level:
        if not pointer or depth > 3 or int(pointer) in seen:
            continue
        seen.add(int(pointer))
        node = pointer.dereference()
        nodes.append([depth, slot, int(node['val'])])
        level.append((node['left'], depth + 1, slot * 2))
        level.append((node['right'], depth + 1, slot * 2 + 1))
    return {'k': 'tree', 'v': nodes}


def list_data(root):
    values = []
    path = {}
    cursor = root
    while cursor and len(values) < WIDTH:
        address = int(cursor)
        if address in path:
            return {'k': 'list', 'v': values, 'loop': path[address]}
        path[address] = len(values)
        node = cursor.dereference()
        values.append(int(node['val']))
        cursor = node['next']
    return {'k': 'list', 'v': values}


def deque_data(value, depth):
    start = value['_M_impl']['_M_start']
    finish = value['_M_impl']['_M_finish']
    node, cursor, end = start['_M_node'], start['_M_cur'], start['_M_last']
    stop = finish['_M_cur']
    output = []
    while len(output) < WIDTH and (node != finish['_M_node'] or cursor != stop):
        output.append(decode(cursor.dereference(), depth + 1))
        cursor += 1
        if cursor == end and node != finish['_M_node']:
            node += 1
            size = int(start['_M_last'] - start['_M_first'])
            cursor = node.dereference()
            end = cursor + size
    return output


def decode(value, depth=0):
    if depth > 3 or value.is_optimized_out:
        return None
    kind = value.type.strip_typedefs()
    if kind.code in (gdb.TYPE_CODE_REF, gdb.TYPE_CODE_RVALUE_REF):
        return decode(value.referenced_value(), depth)
    name = str(kind)
    if kind.code == gdb.TYPE_CODE_BOOL:
        return bool(value)
    if kind.code in (gdb.TYPE_CODE_INT, gdb.TYPE_CODE_ENUM, gdb.TYPE_CODE_CHAR):
        number = int(value)
        if name in ('char', 'signed char') and 32 <= number <= 126:
            return chr(number)
        return number if abs(number) < 2**53 else str(number)
    if kind.code == gdb.TYPE_CODE_FLT:
        number = float(value)
        return round(number, 8) if math.isfinite(number) else None
    if kind.code == gdb.TYPE_CODE_PTR:
        target = str(kind.target().strip_typedefs())
        if target in ('ListNode', 'TreeNode', 'Node'):
            if not value:
                return '∅'
            if target == 'ListNode':
                return list_data(value)
            if target == 'TreeNode':
                return tree_data(value)
            return int(value.dereference()['val'])
        return None
    if kind.code == gdb.TYPE_CODE_ARRAY:
        low, high = kind.range()
        return [decode(value[i], depth + 1) for i in range(low, min(high + 1, low + WIDTH))]
    if 'basic_string<char' in name and name.startswith('std::') and not name.startswith('std::vector'):
        if 'basic_string_view' in name:
            return value['_M_str'].string(
                encoding='utf-8', errors='replace', length=min(64, int(value['_M_len']))
            )
        if name.startswith(('std::__cxx11::basic_string', 'std::basic_string')):
            return as_text(value)
    if name.startswith('std::vector<'):
        impl = value['_M_impl']
        if name.startswith('std::vector<bool,'):
            start, end = impl['_M_start'], impl['_M_finish']
            word = start['_M_p']
            if not word:
                return []
            bits = word.type.target().sizeof * 8
            count = int(end['_M_p'] - word) * bits + int(end['_M_offset']) - int(start['_M_offset'])
            return [bool(int((word + i // bits).dereference()) & (1 << (i % bits)))
                    for i in range(min(count, WIDTH))]
        start, end = impl['_M_start'], impl['_M_finish']
        count = int(end - start)
        return [decode((start + i).dereference(), depth + 1) for i in range(min(count, WIDTH))]
    if name.startswith('std::array<'):
        return decode(value['_M_elems'], depth)
    if name.startswith('std::pair<'):
        return [decode(value['first'], depth + 1), decode(value['second'], depth + 1)]
    if name.startswith('std::deque<'):
        return deque_data(value, depth)
    if name.startswith(('std::queue<', 'std::stack<', 'std::priority_queue<')):
        contents = decode(value['c'], depth + 1)
        if isinstance(contents, list):
            return {'k': name.split('<')[0][5:], 'v': contents}
    if name.startswith(('std::unordered_map<', 'std::unordered_set<')):
        return {'k':'size','v':int(value['_M_h']['_M_element_count'])}
    if name.startswith(('std::map<','std::set<')):
        return {'k':'size','v':int(value['_M_t']['_M_impl']['_M_node_count'])}
    return None


def fetch(symbol, frame):
    try:
        value = symbol.value(frame)
        return decode(value)
    except (gdb.error, OverflowError, ValueError, UnicodeError):
        return None


def object_fields(symbol, frame, output):
    try:
        instance = symbol.value(frame).dereference()
        for field in instance.type.fields():
            if not field.name or field.name in output or len(output) >= 8:
                continue
            result = decode(instance[field.name])
            if result is not None:
                output[field.name] = result
    except (gdb.error, OverflowError, ValueError, UnicodeError):
        pass


class RecordPoint(gdb.Breakpoint):
    def __init__(self, address, note, line):
        super().__init__('*' + address, internal=True)
        self.note = note
        self.line = line
        self.silent = True

    def stop(self):
        sequence = recorded.setdefault(self.note, [])
        if len(sequence) >= 384:
            return False
        frame = gdb.selected_frame()
        values = {}
        block = frame.block()
        owner = None
        while block and not block.is_global and len(values) < 8:
            for symbol in block:
                name = symbol.name or ''
                if name == 'this':
                    owner = symbol
                if (len(values) >= 8 or name in values or name.startswith(('__', '_')) or name == 'this'
                        or not name or not (symbol.is_variable or symbol.is_argument)):
                    continue
                # Stop notifications precede the statement on this line. A local
                # declared here or later may still be uninitialized.
                if symbol.is_variable and symbol.line >= self.line:
                    continue
                value = fetch(symbol, frame)
                if value is not None:
                    values[name] = value
            if block.function:
                break
            block = block.superblock
        if owner:
            object_fields(owner, frame, values)
        point = [self.line, values]
        if not sequence or sequence[-1] != point:
            sequence.append(point)
        return False


gdb.execute('set print thread-events off')
gdb.execute('start', to_string=True)
gdb.execute('maintenance expand-symtabs leetcode-')
table = gdb.execute('maintenance info line-table leetcode-', to_string=True)
current = None
addresses = set()
points = []
def useful_line(note, line):
    text = sources[note]['lines'][line - 1].strip()
    if not text or text.startswith(('//', '}', '{', 'class ', 'struct ', 'public:', 'private:')):
        return False
    if text.endswith(('{', '{}')) and not text.startswith(('for ', 'while ', 'if ', 'else ', 'switch ', 'do ', 'try ')):
        return False
    return True

for row in table.splitlines():
    if row.startswith('symtab:'):
        match = re.search(r'(leetcode-\d+)\.cpp', row)
        current = match.group(1) if match else None
    else:
        entry = re.match(r'^\s*\d+\s+(\d+)\s+(0x[0-9a-f]+)\s+0x[0-9a-f]+\s+Y', row)
        if current and entry and entry[2] not in addresses and useful_line(current, int(entry[1])):
            addresses.add(entry[2])
            points.append(RecordPoint(entry[2], current, int(entry[1])))
details = gdb.execute('continue', to_string=True)
if set(recorded) != set(sources) or not all(recorded.values()):
    gdb.write(details[-3000:], gdb.STDERR)
    raise RuntimeError('Expected ' + str(len(sources)) + ' nonempty traces, got ' + str(len(recorded)))


def select_frames(sequence):
    limit = 62
    if len(sequence) <= limit:
        return [[i + 1, *point] for i, point in enumerate(sequence)]
    inside = list(range(12, len(sequence) - 12))
    chosen = list(range(12)) + [inside[i * (len(inside) - 1) // 37] for i in range(38)]
    chosen += list(range(len(sequence) - 12, len(sequence)))
    return [[i + 1, *sequence[i]] for i in chosen]


document = {key: {
    'hash': sources[key]['sourceHash'], 'total': len(sequence), 'frames': select_frames(sequence),
    **({'truncated': True} if len(sequence) >= 384 else {}),
} for key, sequence in recorded.items()}
with open(os.environ['GDX_TRACE_OUTPUT'], 'w', encoding='utf-8') as result:
    rows = [json.dumps(key) + ':' + json.dumps(document[key], ensure_ascii=False, separators=(',', ':'), sort_keys=True)
            for key in sorted(document)]
    result.write('{\n' + ',\n'.join(rows) + '\n}\n')
