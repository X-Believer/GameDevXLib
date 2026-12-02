import json
from pathlib import Path
import unreal

folder = Path(__file__).resolve().parent
library = unreal.GameplayTagLibrary
parent_name = 'State.Debuff'
child_name = 'State.Debuff.Stun'

def registered_tag(name):
    value = unreal.GameplayTag()
    value.import_text(name)
    assert library.is_gameplay_tag_valid(value)
    assert str(library.get_tag_name(value)) == name
    return value

parent = registered_tag(parent_name)
child = registered_tag(child_name)
queries = [(child, False), (child, True), (parent, False), (parent, True)]
report = {'engine': unreal.SystemLibrary.get_engine_version(),
          'queries': ['child HasTag', 'child HasTagExact', 'parent HasTag', 'parent HasTagExact'], 'rows': []}
unreal.log('TAG-LAB engine=' + report['engine'] + ' | order: child normal, child exact, parent normal, parent exact')
for explicit, expected in [
    ([child], [True, True, True, False]),
    ([parent], [False, False, True, True]),
    ([child, parent], [True, True, True, True]),
]:
    container = library.make_gameplay_tag_container_from_array(explicit)
    count = library.get_num_gameplay_tags_in_container(container)
    assert count == len(explicit)
    actual = [library.has_tag(container, query, exact) for query, exact in queries]
    entry = {'explicit': [str(library.get_tag_name(tag)) for tag in explicit],
             'num': count, 'answers': actual, 'engine_export': container.export_text()}
    report['rows'].append(entry)
    unreal.log('TAG-LAB ' + json.dumps(entry))
    assert actual == expected
(folder / 'result.json').write_text(json.dumps(report, indent=2), encoding='utf8')
unreal.log('TAG-LAB PASS (3 explicit containers, 12 native queries)')
