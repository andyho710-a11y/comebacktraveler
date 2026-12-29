import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const html = read('dist/services.html');
const source = read('src/pages/services/index.astro');
const pricing = read('src/features/services/data/transfer-pricing.json');
const schema = JSON.parse(html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1]);

test('phase 1 homepage targets senior transport and preserves the canonical service URL', () => {
  assert.match(html, /<title>高雄長輩安心接送｜醫院陪診、高鐵接送、機場送機、半日全日包車<\/title>/);
  assert.match(html, /<h1[^>]*>高雄長輩安心接送/);
  assert.match(html, /高雄出發/);
  assert.match(html, /家人可代為預約/);
  for (const label of ['左營高鐵接送・機場送機', '半日・全日包車', '事先確認上下車地點', '可詢問陪同及等候', '費用事先確認']) assert.ok(html.includes(label), label);
  assert.equal(schema.url, 'https://comebacktraveler.com/services');
  for (const type of ['長輩接送','醫院接送','高鐵接送','機場送機','半日包車','全日包車','一般陪診','長途接送']) assert.ok(schema.serviceType.includes(type));
  assert.ok(!schema.serviceType.includes('機場接送'));
  assert.match(schema.description, /機場僅提供送機，不提供接機/);
  assert.match(html, /機場僅提供單程送機服務（前往機場），不提供接機。/);
  assert.match(html, /不提供接機或從機場出發的接送/);
  assert.doesNotMatch(html, /機場接送/);
  assert.deepEqual(schema.offers.map(offer => offer.price), [2800, 3200, 4200]);
  assert.match(html, /不含醫療照護、搬抱移位或專業病情解讀/);
  assert.match(html, /詢問不等於預約成立/);
});

test('phase 1 does not change the original pricing and service conditions', () => {
  const normalized = pricing.replace(/\r\n/g, '\n');
  assert.equal(createHash('sha256').update(normalized).digest('hex'), '24a423bdfab11083bbe498de94641a820998d3576c6ec8a8d5736eb1cdde9c5a');
  for (const rule of JSON.parse(pricing).conditions) assert.ok(html.includes(rule), rule);
  for (const id of ['prices','companion','contact']) assert.ok(html.includes(`id="${id}"`));
  assert.match(html, /每小時 \$400，至少 2 小時/);
  assert.match(html, /後座與行李廂/);
  assert.match(html, /常見問題/);
});

test('all four inquiry buttons share the existing LINE destination and fallback flow', () => {
  const inquiries = [...html.matchAll(/<a\b[^>]*href="([^\"]+)"[^>]*target="_blank"[^>]*>[^<]*<\/a>/g)].map(m => m[1]);
  assert.equal(inquiries.length, 4);
  assert.equal(new Set(inquiries).size, 1);
  assert.match(inquiries[0], /^https:\/\/(?:line\.me\/|lin\.ee\/|kaohsiung-safe-transfer\.web\.app\/#inquiry$)/);
  if (process.env.TRANSFER_LINE_URL && /^https:\/\/(?:line\.me|lin\.ee)\//.test(process.env.TRANSFER_LINE_URL)) {
    assert.equal(inquiries[0], process.env.TRANSFER_LINE_URL);
  }
  assert.match(html, /class="button primary-inquiry"/);
  assert.match(html, /class="mobile-inquiry"/);
  assert.match(source, /const fallback = 'https:\/\/kaohsiung-safe-transfer\.web\.app\/#inquiry'/);
  assert.ok(source.includes('import.meta.env.TRANSFER_LINE_URL'));
  assert.ok(source.includes('import.meta.env.TRANSFER_LINE_ID'));
  assert.doesNotMatch(read('dist/services/privacy.html'), /class="mobile-inquiry"/);
});
