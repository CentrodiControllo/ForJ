/* Run from any directory with node --test tests/romanzo-c1.test.cjs */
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
vm.runInContext(read('lettere-data.js'), context);
vm.runInContext(read('ombra-data.js'), context);
const { units, titles, topics } = JSON.parse(vm.runInContext(
  'JSON.stringify({units:italianUnits.filter(u=>u.story===3),titles:ombraChapters,topics:grammarTopics.map(g=>g.id)})',
  context
));
const nonempty = s => typeof s === 'string' && s.trim().length > 0;
const normalise = s => s.trim().toLowerCase().replaceAll('’', "'").replace(/[.!?]+$/, '');

test('Indice e sequenza di L’ombra del passato', () => {
  const allIds = vm.runInContext('italianUnits.map(u => u.id)', context);
  assert.equal(allIds.length, 360);
  assert.equal(new Set(allIds).size, allIds.length);
  const html = read('index.html');
  assert.match(html, /ombra-data\.js[^>]*>[\s\S]*study\.js/);
  assert.ok(read('study.js').includes('ombraChapters'));
  assert.equal(titles.length, 25);
  assert.equal(units.length, 100);
  assert.equal(new Set(units.map(u => u.title)).size, 100);
  assert.equal(new Set(units.map(u => u.text)).size, 100);
  const doc = read('ANGOLO_ITALIANO_PROGETTO.md').split(/\r?\n/);
  titles.forEach((title,i) => assert.ok(doc.includes((i + 1) + '. ' + title), title));
});

units.forEach((u, i) => test(u.id, () => {
  const part = i % 4 + 1;
  const chapter = Math.floor(i / 4) + 1;
  assert.equal(u.id, 'ombra-' + chapter + '-' + part);
  assert.equal(u.part, part);
  assert.equal(u.chapter, chapter);
  assert.equal(u.chapterEnd === true, part === 4);
  const words = u.text.trim().split(/\s+/).length;
  assert.ok(words >= 350 && words <= 400, String(words));
  assert.equal(u.text.split('«').length, u.text.split('»').length);
  assert.equal(u.words.length, 6);
  assert.equal(new Set(u.words.map(pair => pair[0])).size, 6);
  assert.ok(!/[\u200B\uFFFD]/.test(JSON.stringify(u)));
  assert.ok(!JSON.stringify(u.blocks).includes('undefined'));
  for (const pair of u.words) assert.ok(pair.length === 2 && pair.every(nonempty));
  const b = u.blocks;
  const slots = [...b.fill.text.matchAll(/\{(\d+)\}/g)].map(m=>Number(m[1]));
  assert.deepEqual(slots, [0,1,2,3]);
  const excerpt = b.fill.text.replace(/\{(\d+)\}/g, (_, j) => b.fill.items[j].answer);
  assert.ok(u.text.replace(/\s+/g, ' ').includes(excerpt));
  assert.equal(excerpt.split('«').length, excerpt.split('»').length);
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
        assert.ok(q.options.every(nonempty));
      } else {
        assert.ok(q.answers.length && q.answers.every(nonempty));
        if (kind === 'correct') assert.ok(q.answers.every(a=>normalise(a)!==normalise(q.prompt)), q.prompt);
        if (kind === 'translate') assert.ok(new Set(q.answers.map(normalise)).size >= 2);
      }
    }
  }
}));
