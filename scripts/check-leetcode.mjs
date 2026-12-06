import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rmdir, unlink, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';

const { values } = parseArgs({ options: { compiler: { type: 'string' }, work: { type: 'string' }, record: {type:'string'}, debugger: {type:'string'} } });
const root = fileURLToPath(new URL('../', import.meta.url));
const cases = JSON.parse(await readFile(join(root, 'scripts/leetcode-cases.json'), 'utf8'));
const plans = JSON.parse(await readFile(join(root, 'src/lib/algorithm-plans.json'), 'utf8'));
const ids = new Set(Object.values(plans).flatMap(plan => plan.groups.flatMap(group => group.items.map(({id}) => id))));
assert.deepEqual(new Set(Object.keys(cases)), ids, 'Every published problem needs a local example');

const harness = `
#include <algorithm>
#include <array>
#include <cassert>
#include <cctype>
#include <climits>
#include <cstdint>
#include <cstdlib>
#include <deque>
#include <initializer_list>
#include <iostream>
#include <limits>
#include <list>
#include <map>
#include <memory>
#include <numeric>
#include <optional>
#include <queue>
#include <random>
#include <set>
#include <sstream>
#include <stack>
#include <string>
#include <string_view>
#include <tuple>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <vector>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int value=0, ListNode* after=nullptr) : val(value), next(after) {}
};
struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int value=0, TreeNode* l=nullptr, TreeNode* r=nullptr) : val(value), left(l), right(r) {}
};
struct Node {
    int val=0;
    bool isLeaf=false;
    Node *left=nullptr, *right=nullptr, *next=nullptr, *random=nullptr;
    Node *topLeft=nullptr, *topRight=nullptr, *bottomLeft=nullptr, *bottomRight=nullptr;
    vector<Node*> neighbors;
    Node(int value=0) : val(value) {}
    Node(bool value, bool leaf, Node* tl=nullptr, Node* tr=nullptr, Node* bl=nullptr, Node* br=nullptr)
        : val(value), isLeaf(leaf), topLeft(tl), topRight(tr), bottomLeft(bl), bottomRight(br) {}
};

ListNode* makeList(initializer_list<int> input) {
    ListNode sentinel;
    ListNode* tail = &sentinel;
    for (int value : input) {
        tail->next = new ListNode(value);
        tail = tail->next;
    }
    return sentinel.next;
}

vector<int> values(ListNode* head) {
    vector<int> output;
    unordered_set<ListNode*> visited;
    while (head) {
        assert(visited.insert(head).second);
        output.push_back(head->val);
        head = head->next;
    }
    return output;
}

TreeNode* tree(initializer_list<optional<int>> input) {
    if (!input.size() || !*input.begin()) return nullptr;
    auto it = input.begin();
    auto* root = new TreeNode(**it++);
    queue<TreeNode*> level;
    level.push(root);
    while (it != input.end()) {
        auto* node = level.front();
        level.pop();
        for (auto** child : {&node->left, &node->right}) {
            if (it == input.end()) break;
            if (*it) {
                *child = new TreeNode(**it);
                level.push(*child);
            }
            ++it;
        }
    }
    return root;
}
`;

const codeFence = /^```cpp\r?\n([\s\S]+?)\r?\n```$/m;
const withoutComments = code => code.replace(/\/\/[^\n]*/g, '').split('\n').map(line => line.trimEnd()).filter(Boolean);
const lineSignature = code => code.replace(/\/\/[^\n]*/g,'').split('\n').map(line=>line.trimEnd()).join('\n');
const finished = await Promise.all([...ids].map(async id => {
  const [zh, en] = await Promise.all(['notes', 'en-notes'].map(async locale => {
    const page = (await readFile(join(root, 'content', locale, id + '.md'), 'utf8')).replaceAll('\r\n', '\n');
    const code = page.match(codeFence)?.[1];
    assert(code?.includes('//'), `${locale}/${id} needs commented C++`);
    const sources = JSON.parse(page.match(/^sources: (.+)$/m)[1]);
    assert(sources.every(({url}) => /^https:\/\/leetcode\.(cn|com)\//.test(url)),
      `${locale}/${id} should link to the official question and plans`);
    return code;
  }));
  assert.deepEqual(withoutComments(zh), withoutComments(en), `${id} has different implementations across languages`);
  return { id, namespace: id.replace('-', '_'), code: zh, test: cases[id].join('\n') };
}));

const source = [
  harness,
  ...finished.map(({id, namespace, code, test}) => [
    `namespace ${namespace} {`,
    `#line 1 "${id}.cpp"`,
    code,
    `#line 1 "${id}-test.cpp"`,
    'void verify() {',
    test,
    '}',
    '}',
  ].join('\n')),
  'int main() {',
  ...finished.map(({id, namespace}) => `    cerr << "${id}\\n"; ${namespace}::verify();`),
  '}',
].join('\n');

const directory = await mkdtemp(join(resolve(root, values.work || '.'), '.leetcode-check-'));
const cpp = join(directory, 'cases.cpp');
const executable = join(directory, 'cases.exe');
function run(command, args, options = {}) {
  const result = spawnSync(command, args, {encoding:'utf8', maxBuffer:16*1024*1024, ...options});
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`C++ check failed\n${result.stderr}`);
}
try {
  await writeFile(cpp, source);
  run(values.compiler || 'g++', ['-std=c++17', ...(values.record ? ['-g', '-O0'] : ['-O1']), cpp, '-o', executable]);
  run(executable, []);
  if (values.record) {
    const gdbCommands = join(directory, 'record.gdb');
    const locations = join(directory, 'locations.json');
    await writeFile(locations,JSON.stringify(Object.fromEntries(finished.map(({id,code}) => [id, {
      sourceHash:createHash('sha256').update(lineSignature(code)).digest('hex').slice(0,16),
      lines:code.split('\n'),
    }]))));
    await writeFile(gdbCommands, 'set pagination off\nset confirm off\n' +
      'source ' + join(root,'scripts/record-leetcode.py').replaceAll('\\','/') + '\n');
    try {
      run(values.debugger || 'gdb', ['-nx','--batch','-x',gdbCommands,executable], {
        env: {...process.env, GDX_TRACE_OUTPUT:resolve(values.record), GDX_TRACE_LOCATIONS:locations},
      });
    } finally {
      await unlink(gdbCommands);
      await unlink(locations);
    }
  }
} finally {
  for (const file of [cpp, executable]) {
    try { await unlink(file); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  await rmdir(directory);
}
console.log(`Compiled and ran a local example for each of ${finished.length} bilingual LeetCode solutions.`);
