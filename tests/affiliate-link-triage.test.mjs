import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync,readdirSync} from 'node:fs';
import {parse} from 'ultrahtml';
const root=new URL('../dist/',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
const removed=[
 'https://linkgo.one/s/Jo3ZM',
 'https://linkgo.one/s/WpaT2',
 'https://afflink.one/s/LoVuC',
 'https://linkgo.one/s/eKT34',
 'https://linkgo.one/s/4xkXO'
];
function nodes(n,tag) {
 return [...(n.name===tag?[n]:[]),...(n.children??[]).flatMap(c=>nodes(c,tag))];
}
const anchors=html=>nodes(parse(html),'a');
const affiliate=a=>a.attributes['data-affiliate']||/\bsponsored\b/.test(a.attributes.rel??'');
test('retired or misleading CTA URLs absent from every rendered page and client bundle',()=>{
 for(const p of readdirSync(root,{recursive:true}).filter(p=>/\.(?:html|js)$/.test(p))){
  const content=read(p);
  for(const u of removed)assert.ok(!content.includes(u),p+': '+u);
 }
});
test('USJ and Vietnam guidance use real internal destinations, not affiliate tracking',()=>{
 for(const [page,href,label] of [['japan-guide.html','#japan-ticket-quick-pick','比較 USJ 入場門票與快速通關'],['vietnam-guide.html','/esim','查看 eSIM 選購指南']]){
  const html=read(page);
  const a=anchors(html).find(a=>a.attributes.href===href&&a.children.some(c=>c.value?.includes(label)));
  assert.ok(a,page);
  assert.ok(!affiliate(a),page);
  assert.equal(a.attributes.target,undefined);
  assert.ok(!Object.keys(a.attributes).some(k=>k.startsWith('data-affiliate')||k==='data-cta-position'));
 }
 assert.ok(read('japan-guide.html').includes('id="japan-ticket-quick-pick"'));
 assert.ok(read('esim.html').length>0);
});
test('unverified high-speed rail and fast-track purchases show non-interactive notices',()=>{
 for(const [page,count] of [['thsr-guide.html',3],['vietnam-guide.html',1]]){
  const html=read(page);
  assert.equal((html.match(/class="affiliate-link-paused"/g)||[]).length,count);
  assert.ok(!anchors(html).some(a=>a.attributes.class?.includes('affiliate-link-paused')));
 }
});
test('confirmed redirect destinations are described accurately without changing the approved hrefs',()=>{
 const jp=read('japan-guide.html'),kr=read('korea-guide.html');
 assert.match(jp,/東京往返河口湖客運/);assert.match(jp,/不是一日包車或含餐行程/);
 assert.match(kr,/不代表包含南山纜車/);assert.match(kr,/不是自由上下車的市區觀光巴士票/);
 for(const [html,href] of [[jp,'https://afflink.one/s/PvT51'],[kr,'https://linkgo.one/s/I81MD'],[kr,'https://onelink.one/s/INyuw']]){
  const a=anchors(html).find(a=>a.attributes.href===href);
  assert.ok(a&&affiliate(a));assert.match(a.attributes.rel,/\bnoopener\b/);
 }
});
