/* Run from any directory with node --test tests/romanzo-b1.test.cjs */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const context = vm.createContext({});
vm.runInContext(read('grammar-data.js'), context);
vm.runInContext(read('lessons-data.js'), context);
vm.runInContext(read('napoli-data.js'), context);
const { units, titles, topics } = JSON.parse(vm.runInContext(
  'JSON.stringify({units:italianUnits.filter(u=>u.story===1),titles:napoliChapters,topics:grammarTopics.map(g=>g.id)})',
  context
));
const nonempty = s => typeof s === 'string' && s.trim().length > 0;
const normalise = s => s.trim().toLowerCase().replaceAll('’', "'").replace(/[.!?]+$/, '');

test('Indice e sequenza del Mistero di Napoli', () => {
  assert.equal(titles.length, 20);
  assert.equal(units.length, 80);
  assert.equal(new Set(units.map(u => u.title)).size, 80);
  assert.equal(new Set(units.map(u => u.text)).size, 80);
  const doc = read('ANGOLO_ITALIANO_PROGETTO.md').split(/\r?\n/);
  titles.forEach((title,i) => assert.ok(doc.includes((i + 1) + '. ' + title), title));
});

units.forEach((u, i) => test(u.id, () => {
  const part = i % 4 + 1;
  const chapter = Math.floor(i / 4) + 1;
  assert.equal(u.id, 'napoli-' + chapter + '-' + part);
  assert.equal(u.part, part);
  assert.equal(u.chapter, chapter);
  assert.equal(u.chapterEnd === true, part === 4);
  const words = u.text.trim().split(/\s+/).length;
  assert.ok(words >= 250 && words <= 300, String(words));
  assert.equal(u.text.split('«').length, u.text.split('»').length);
  assert.ok(u.words.length === 6);
  for (const pair of u.words) assert.ok(pair.length === 2 && pair.every(nonempty));
  const b = u.blocks;
  const slots = [...b.fill.text.matchAll(/\{(\d+)\}/g)].map(m=>Number(m[1]));
  assert.deepEqual(slots, [0,1,2,3]);
  for (const kind of ['fill','translate','correct','comprehend']) {
    assert.equal(b[kind].items.length, kind === 'fill' ? 4 : 2);
    for (const q of b[kind].items) {
      if (kind !== 'fill') assert.ok(nonempty(q.prompt));
      assert.ok(q.why.length === 2 && q.why.every(nonempty));
      assert.ok(topics.includes(q.grammar), q.grammar);
      if (kind === 'fill' || kind === 'comprehend') {
        assert.equal(q.options.length,3);
        assert.equal(new Set(q.options.map(normalise)).size,3);
        assert.ok(q.options.includes(q.answer), q.answer);
      } else {
        assert.ok(q.answers.length && q.answers.every(nonempty));
        if (kind === 'correct') assert.ok(q.answers.every(a=>normalise(a)!==normalise(q.prompt)), q.prompt);
        if (kind === 'translate') assert.ok(new Set(q.answers.map(normalise)).size >= 2);
      }
    }
  }
}));
