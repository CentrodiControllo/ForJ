const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const topics = vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'grammar-data.js'), 'utf8') + ';grammarTopics');
const bilingual = pair => Array.isArray(pair) && pair.length === 2 && pair.every(s => typeof s === 'string' && s.trim());
test('Indice del manuale', () => {
  assert.equal(new Set(topics.map(t => t.id)).size, topics.length);
  for (const level of ['A2','B1','B2','C1']) assert.ok(topics.some(t => t.level === level));
});
for (const topic of topics) test('Scheda ' + topic.id, () => {
  for (const pair of [topic.title,topic.rule,topic.why]) assert.ok(bilingual(pair));
  assert.ok(topic.forms.trim() && topic.error.trim());
  assert.equal(topic.examples.length, 3);
  assert.ok(topic.examples.every(bilingual));
  assert.match(topic.question, /___/);
  assert.equal(topic.options.length, 3);
  assert.equal(new Set(topic.options).size, 3);
  assert.ok(topic.options[topic.answer]?.trim());
});
