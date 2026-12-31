import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { groupBuy, interestMailto } from '../src/data/group-buy.ts';

test('trial remains interest-only and never takes a payment', () => {
  assert.equal(groupBuy.status, 'prelaunch');
  const page = readFileSync(new URL('../src/pages/group-buy.astro', import.meta.url), 'utf8');
  assert.match(page, /非正式訂購/);
  assert.match(page, /尚未確認/);
  assert.match(page, /不囤貨、不預收款/);
  assert.match(page, /不代表付款/);
});
test('interest email is addressed to the existing public contact and limited in quantity', () => {
  const url = new URL(interestMailto(99));
  assert.equal(url.protocol, 'mailto:');
  assert.equal(url.pathname, groupBuy.email);
  assert.match(url.searchParams.get('body'), /20 盒/);
  assert.match(url.searchParams.get('body'), /非正式訂單/);
  assert.match(decodeURIComponent(interestMailto(-1)), /1 盒/);
});
test('homepage links the group buying page and social links remain configurable', () => {
  assert.match(readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8'), /<GroupBuyBanner \/>/);
  assert.match(readFileSync(new URL('../src/components/GroupBuyBanner.astro', import.meta.url), 'utf8'), /href="\/group-buy"/);
  assert.match(readFileSync(new URL('../src/components/SiteNav.astro', import.meta.url), 'utf8'), /href: '\/group-buy'/);
  assert.match(groupBuy.facebookUrl, /^https:\/\/www\.facebook\.com\/groups\/\d+\/$/);
  assert.ok(!groupBuy.lineUrl || /^https:\/\/(openchat\.line\.me|line\.me|lin\.ee)\//.test(groupBuy.lineUrl));
});
