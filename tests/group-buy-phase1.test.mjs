import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { groupBuy } from '../src/data/group-buy.ts';

test('trial remains interest-only and never takes a payment', () => {
  assert.equal(groupBuy.status, 'prelaunch');
  const page = readFileSync(new URL('../src/pages/group-buy.astro', import.meta.url), 'utf8');
  assert.match(page, /非正式訂購/);
  assert.match(page, /尚未確認/);
  assert.match(page, /不囤貨、不預收款/);
  assert.match(page, /不代表付款/);
});
test('product interest goes directly to LINE and Facebook communities without an email option', () => {
  const page = readFileSync(new URL('../src/pages/group-buy.astro', import.meta.url), 'utf8');
  assert.match(page, /href=\{groupBuy\.lineUrl\}[^>]*data-gb-event="interest_line"/);
  assert.match(page, /加入 LINE 社群表達興趣/);
  assert.match(page, /href=\{groupBuy\.facebookUrl\}[^>]*data-gb-event="interest_facebook"/);
  assert.match(page, /到 Facebook 社團登記興趣/);
  assert.match(page, /請勿公開留言電話、詳細地址或付款資料/);
  assert.doesNotMatch(page, /mailto:|interestMailto|interest_email|（Email）/);
  assert.equal(Object.hasOwn(groupBuy, 'email'), false);
});
test('homepage links the group buying page and social links remain configurable', () => {
  assert.match(readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8'), /<GroupBuyBanner \/>/);
  assert.match(readFileSync(new URL('../src/components/GroupBuyBanner.astro', import.meta.url), 'utf8'), /href="\/group-buy"/);
  assert.match(readFileSync(new URL('../src/components/SiteNav.astro', import.meta.url), 'utf8'), /href: '\/group-buy'/);
  assert.match(groupBuy.facebookUrl, /^https:\/\/www\.facebook\.com\/groups\/\d+\/$/);
  const line = new URL(groupBuy.lineUrl);
  assert.equal(line.origin, 'https://line.me');
  assert.equal(line.pathname, '/ti/g2/RUqEAakd9PtLzDzu2IxEG0heXXQz3ECczPPTcQ');
  assert.equal(line.searchParams.get('utm_source'), 'invitation');
});
