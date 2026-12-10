import assert from 'node:assert/strict';
import { unified } from 'unified';
import parse from 'remark-parse';
import { unwrapLegacyAnchorParagraphs } from './remark-legacy-anchors.mjs';

const markdown = '<span id="旧章节" aria-hidden="true"></span>\n\n## New heading\n\nReal paragraph.\n\nText <span id="inline" aria-hidden="true"></span> continues.\n\n<span id="a" aria-hidden="true"></span> <span id="b" aria-hidden="true"></span>\n\n<span class="label">Visible label</span>\n';
const tree = unified().use(parse).parse(markdown);
const original = structuredClone(tree);
unwrapLegacyAnchorParagraphs(tree);
assert.equal(tree.children[0].type, 'html');
assert.equal(tree.children[0].value, '<span id="旧章节" aria-hidden="true"></span>');
assert.deepEqual(tree.children.slice(1, 4), original.children.slice(1, 4));
assert.equal(tree.children[4].type, 'html');
assert.equal(tree.children[4].value.match(/id=/g).length, 2);
assert.deepEqual(tree.children[5], original.children[5]);
const once = structuredClone(tree);
unwrapLegacyAnchorParagraphs(tree);
assert.deepEqual(tree, once);
console.log('Legacy aliases stay addressable without empty paragraphs; real prose, inline anchors and visible HTML are preserved.');
