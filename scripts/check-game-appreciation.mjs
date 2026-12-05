import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';
import { parse } from 'parse5';

const { values }=parseArgs({options:{site:{type:'string'},playwright:{type:'string'}}});
const soup=html=>parse(html);
const attr=(node,name)=>node.attrs?.find(item=>item.name===name)?.value;
function find(node,test) {
  return [...(test(node)?[node]:[]),...(node.childNodes ?? []).flatMap(child=>find(child,test))];
}
const hasClass=(node,name)=>attr(node,'class')?.split(' ').includes(name);
const slugs=(await readdir('content/notes')).filter(file=>/^tga-\d{4}-.*\.md$/.test(file)).map(file=>file.slice(0,-3));
assert(slugs.length>=62,'expected the expanded TGA game studies');
const years=[...new Set(slugs.map(slug=>slug.slice(4,8)))].sort();
for(let year=2014;year<=2026;year++) assert(years.includes(String(year)),'missing year '+year);
const route='categories/game-appreciation/';
let imageCount=0, imageBytes=0, galleryCount=0, photoCount=0, recordings=0;
function proseText(node) {
  if(node.nodeName==='#text') return node.value;
  return (node.childNodes ?? []).map(proseText).join(' ');
}

for(const lang of ['zh','en']) {
  const folder=lang==='zh'?'dist/':'dist/en/';
  const base=lang==='zh'?'/GameDevXLib/':'/GameDevXLib/en/';
  const category=soup(await readFile(folder+route+'index.html','utf8'));
  const entries=find(category,node=>node.tagName==='a' && attr(node,'href')?.startsWith(base+'notes/tga-'));
  assert.deepEqual(entries.map(node=>attr(node,'href').split('/').at(-2)).sort(),[...slugs].sort());
  for(const year of years) assert(find(category,node=>attr(node,'id')==='group-'+year).length);
  const library=soup(await readFile(folder+'library/index.html','utf8'));
  assert(find(library,node=>node.tagName==='option' && attr(node,'value')==='game-appreciation').length);

  for(const slug of slugs) {
    const note=soup(await readFile(folder+'notes/'+slug+'/index.html','utf8'));
    const prose=find(note,node=>hasClass(node,'prose'))[0];
    assert(find(prose,node=>node.tagName==='h2').length>=3);
    assert(proseText(prose).length>(lang==='zh'?420:1150),'context and analysis too short for '+slug);
    const diagram=find(prose,node=>hasClass(node,'appreciation-diagram'))[0];
    const [img]=find(diagram,node=>node.tagName==='img');
    const imagePath='labs/game-appreciation/'+slug+'-'+lang+'.webp';
    assert.equal(attr(img,'src'),'/GameDevXLib/'+imagePath);
    assert.equal(attr(img,'loading'),'lazy');
    assert.deepEqual([attr(img,'width'),attr(img,'height')],['960','336']);
    assert.equal(attr(img,'alt').split(' → ').length,3);
    const size=(await stat('dist/'+imagePath)).size;
    assert(size>0 && size<=55_000,'oversized diagram for '+slug);
    imageBytes+=size;
    imageCount++;
    const [sources]=find(note,node=>hasClass(node,'sources'));
    const material=find(sources,node=>node.tagName==='a').map(node=>attr(node,'href'));
    assert(material.length>=3);
    assert.equal(new Set(material).size,material.length);
    assert(material.every(link=>link.startsWith('https://')));
    const gallery=find(prose,node=>hasClass(node,'game-gallery'));
    assert.equal(gallery.length,1,'Missing original gallery for '+slug);
    assert.match(attr(gallery[0],'href'),/^https:\/\//);
    galleryCount++;
    const [photo]=find(prose,node=>hasClass(node,'game-screenshot'));
    if(photo) {
      const [display]=find(photo,node=>node.tagName==='img');
      assert(Number(attr(display,'width'))>=1280);
      assert.equal(attr(display,'loading'),'lazy');
      const path=attr(display,'src');
      assert.match(path,/^\/GameDevXLib\/labs\/game-screenshots\//);
      const size=(await stat(path.replace('/GameDevXLib/','dist/'))).size;
      assert(size>0 && size<450_001);
      assert.equal(find(photo,node=>node.tagName==='a').length,2);
      photoCount++;
    }
    const [screen]=find(note,node=>hasClass(node,'screening'));
    if(screen) {
      const [player]=find(screen,node=>node.tagName==='button' && attr(node,'data-video'));
      assert.match(attr(player,'data-video'),/^[\w-]{11}$/);
      assert.equal(find(screen,node=>node.tagName==='iframe').length,0,'must await the viewer');
      recordings++;
    }
  }
}
assert(photoCount>=6 && recordings>=98);
console.log(`Checked ${slugs.length} bilingual studies across ${years.length} years. ${imageCount} WebP diagrams, ${imageBytes.toLocaleString()} bytes. ${galleryCount/2} original galleries, ${photoCount/2} inline screenshots, ${recordings/2} developer videos.`);

if(values.site) {
  const {chromium}=createRequire(import.meta.url)(values.playwright || 'playwright-core');
  const browser=await chromium.launch({channel:'msedge',args:['--enable-webgl','--enable-unsafe-swiftshader']});
  const root=new URL(values.site);
  try {
    const desktop=await browser.newPage({viewport:{width:1440,height:960},reducedMotion:'reduce'});
    await desktop.goto(new URL('?mode=3d&scene=archive',root).href);
    const first=desktop.locator('.spine-tab').first();
    await first.waitFor({timeout:45000});
    await first.focus();
    await desktop.keyboard.press('End');
    await desktop.keyboard.press('ArrowLeft');
    await desktop.keyboard.press('ArrowLeft');
    const link=desktop.locator('[data-shelf=game-appreciation]');
    assert.equal(await link.evaluate(node=>document.activeElement===node),true);
    assert.equal(parseInt(await link.locator('small').textContent(),10),slugs.length);
    await link.click();
    assert.equal(await desktop.evaluate(()=>window.rhine.stats().mode),'archive');
    assert.equal(await desktop.evaluate(()=>window.rhine.stats().selectedLane),5);
    await desktop.locator('#archive-ui .read-file').click();
    const articleLink=desktop.locator('#detail-content .preview-full');
    await articleLink.waitFor();
    const articleUrl=new URL(await articleLink.getAttribute('href'),root);
    assert.match(articleUrl.pathname,/\/notes\/tga-/);
    await articleLink.click();
    await desktop.waitForURL(articleUrl.href);
    const picture=desktop.locator('.appreciation-diagram img');
    await picture.scrollIntoViewIfNeeded();
    assert.equal(await picture.evaluate(image=>image.decode().then(()=>image.naturalWidth)),960);
    const counterpart=desktop.locator('a[data-language-switch][href*="/en/notes/"]').first();
    await counterpart.click();
    await desktop.waitForURL(/\/en\/notes\/tga-/);
    assert.match(await desktop.locator('.appreciation-diagram img').getAttribute('src'),/-en\.webp$/);

    const phone=await browser.newPage({viewport:{width:320,height:700},hasTouch:true,isMobile:true});
    const search=new URL('en/library/',root);
    search.search=new URLSearchParams({category:'game-appreciation',q:'mounted knight'});
    await phone.goto(search.href);
    await phone.locator('#results a[href*="/tga-2022-elden-ring/"]').first().waitFor({timeout:25000});
    assert.equal(await phone.locator('#category').inputValue(),'game-appreciation');
    assert(await phone.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));

    await desktop.route('https://www.youtube-nocookie.com/**',route=>route.fulfill({body:'<!doctype html><title>Video stub</title>'}));
    await desktop.route('https://www.youtube.com/iframe_api',route=>route.fulfill({body:''}));
    await desktop.goto(new URL('notes/tga-2015-the-witcher-3-wild-hunt/',root).href);
    const screenshot=desktop.locator('.game-screenshot img');
    await screenshot.scrollIntoViewIfNeeded();
    assert(await screenshot.evaluate(node=>node.decode().then(()=>node.naturalWidth>=1280)));
    const screening=desktop.locator('.screening');
    assert.equal(await screening.locator('iframe').count(),0);
    await screening.locator('summary').click();
    await screening.locator('button').click();
    const frame=screening.locator('iframe');
    assert.match(await frame.getAttribute('src'),/^https:\/\/www\.youtube-nocookie\.com\/embed\//);
    await screening.locator('summary').click();
    await frame.waitFor({state:'detached'});
  } finally { await browser.close(); }
  console.log('Verified 3D category shelf, article navigation, bilingual artwork and filtered mobile search.');
}
