// Approved travel navigation changes: one link and its content-sized mobile menu.
// Keep every other byte (including analytics, SEO, CTA attributes and CSS) gated.
export const menuHeightLine="        fitMenu();\n";
export const mobileMenuBlock="      var mobileMenu = window.matchMedia('(max-width: 720px)');\n      function fitMenu() {\n        links.style.flexWrap = mobileMenu.matches ? 'nowrap' : '';\n        links.style.maxHeight = mobileMenu.matches && links.classList.contains('is-open') ? 'none' : '';\n      }\n      mobileMenu.addEventListener('change', fitMenu);\n      fitMenu();\n";
// Phase 1 allows only the exact new group-buy navigation links and homepage banner.
export function withoutGroupBuyAdditions(html){
 return html
  .replace(/<a href="\/group-buy" class="cbt-nav-link" data-astro-cid-[a-z0-9]+>高雄團購<\/a>/g,'')
  .replace(/<a href="\/group-buy" data-astro-cid-[a-z0-9]+>高雄團購<\/a>/g,'')
  .replace(/<aside class="group-buy-banner" aria-label="高雄團購新專區" data-astro-cid-[a-z0-9]+>\s*<div data-astro-cid-[a-z0-9]+><strong data-astro-cid-[a-z0-9]+>重來好物｜高雄在地團購<\/strong><p data-astro-cid-[a-z0-9]+>首團年節綜合堅果禮盒籌備中，歡迎登記購買意向。<\/p><\/div>\s*<a href="\/group-buy" data-astro-cid-[a-z0-9]+>探索團購專區 →<\/a>\s*<\/aside>/g,'');
}
export const withoutServicesNav=html=>withoutGroupBuyAdditions(html).replace(/<a href="\/services" class="cbt-nav-link" data-astro-cid-[a-z0-9]+>(?:生活服務|安心包車接送)<\/a>/g,'').replace(mobileMenuBlock,'').replace(menuHeightLine,'');
export const serviceStyleExclusions='\n/* Services ships its own stylesheet; keep travel utility discovery stable. */\n@source not "../features/services";\n@source not "../pages/services";\n@source not "../../scripts/services";\n@source not "../../tests/services-integration.test.mjs";\n@source not "../../docs/services-integration.md";\n@source not "../../.github/workflows/services-check.yml";\n';
export function originalTravelSource(path,text){
 text=text.replace(/\r\n/g,'\n');
 if(path==='src/components/SiteNav.astro')return text.replace("  { href: '/group-buy', label: '高雄團購', key: 'group-buy' },\n",'').replace(/  \{ href: '\/services', label: '(?:生活服務|安心包車接送)', key: 'services' \},\n/,'').replace(mobileMenuBlock,'').replace(menuHeightLine,'');
 if(path==='src/components/SiteFooter.astro')return text.replace("      { href: '/group-buy', label: '高雄團購' },\n",'');
 if(path==='src/pages/index.astro')return text.replace("import GroupBuyBanner from '../components/GroupBuyBanner.astro';\n",'').replace('    <GroupBuyBanner />\n','');
 if(path==='src/styles/global.css')return text.replace(serviceStyleExclusions,'');
 return text;
}
