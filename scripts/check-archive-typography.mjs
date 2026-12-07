import { locateArchiveShelf } from './locate-archive-shelf.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { parseArgs } from 'node:util';

const { values } = parseArgs({options:{
  site:{type:'string'}, playwright:{type:'string'}, screenshots:{type:'string'},
}});
const site = new URL(values.site);
const {chromium} = createRequire(import.meta.url)(values.playwright || 'playwright-core');
const browser = await chromium.launch({channel:'msedge',args:['--enable-webgl','--enable-unsafe-swiftshader']});
const sizes = [[1920,1080],[1280,720],[1280,440],[844,390],[667,375],[568,320],[390,844],[320,640],[320,568]];
try {
  for (const [width,height] of sizes) {
    const locale = [390,568].includes(width) ? new URL('en/',site) : site;
    const page = await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
    try {
      await page.goto(new URL('?scene=archive&mode=3d',locale).href,{waitUntil:'domcontentloaded'});
      await page.waitForFunction(()=>window.rhine?.stats().startup==='started',null,{timeout:45000});
      await page.evaluate(()=>document.fonts.ready);
      await page.waitForFunction(() => {
        const counter = document.querySelector('.archive-counter');
        return !document.querySelector('#loading') &&
          counter?.checkVisibility({checkOpacity:true,checkVisibilityCSS:true});
      });
      const visible = await page.evaluate(() => {
        const selectors = ['.tiny-label','.archive-counter .count-total','.brand > div','.record-index','#record-accession',
          '.record-credit','.record-actions a','.system-footer [data-language-switch]','.system-footer button','.spine-index small'];
        const found = {};
        for (const selector of selectors) {
          const node=document.querySelector(selector);
          if(!node || !node.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})) continue;
          const size=parseFloat(getComputedStyle(node).fontSize);
          let yScale=1;
          for(let el=node;el;el=el.parentElement) {
            const transform=getComputedStyle(el).transform;
            if(transform!=='none') yScale *= new DOMMatrixReadOnly(transform).d;
          }
          found[selector]=Math.round(size*yScale*100)/100;
        }
        const footer=document.querySelector('.system-footer');
        const nav=Array.from(footer.querySelectorAll('a, button')).filter(node=>node.getClientRects().length);
        return {found, scrollWidth:document.documentElement.scrollWidth, footerContained:nav.every(node=>{
          const {left,right}=node.getBoundingClientRect();
          return left>=-1 && right<=innerWidth+1;
        })};
      });
      assert(visible.found[width >= height ? '.tiny-label' : '.archive-counter .count-total'] >= 10.98,
        JSON.stringify({width,height,...visible}));
      assert(Object.values(visible.found).every(size=>size>=10.98),JSON.stringify({width,height,...visible}));
      assert(visible.scrollWidth<=width && visible.footerContained,JSON.stringify({width,height,...visible}));
      const measuredLayout = await page.waitForFunction(() => {
        const card = document.querySelector('.selected-record');
        const tabs = document.querySelector('.spine-index');
        const box = tabs.getBoundingClientRect();
        const overview = card.getBoundingClientRect();
        const footer = document.querySelector('.system-footer').getBoundingClientRect();
        const overlaps = element => {
          const item = element.getBoundingClientRect();
          return item.left < box.right && item.right > box.left && item.top < box.bottom && item.bottom > box.top;
        };
        const layout = {
          attached:card.nextElementSibling === tabs,
          gap:box.top-overview.bottom,
          aligned:Math.abs(box.left-overview.left)<1 && Math.abs(box.right-overview.right)<1,
          clear:box.bottom<=footer.top+1 && !['.archive-navigation','.archive-counter'].some(selector=>overlaps(document.querySelector(selector))),
          inside:box.left>=0 && box.right<=innerWidth+1,
          tabHeight:box.height,
          hoverColor:getComputedStyle(document.querySelector('#hover-label')).color,
          hoverBackground:getComputedStyle(document.querySelector('#hover-label')).backgroundColor,
        };
        // The first rolling-counter measurement can wrap before its final text width is applied.
        return layout.clear ? layout : false;
      }, null, {timeout:5000});
      const layout = await measuredLayout.jsonValue();
      assert(layout.attached && layout.aligned && layout.inside && layout.clear
        && layout.gap>=7 && layout.gap<=24, JSON.stringify({width,height,...layout}));
      assert.equal(layout.hoverColor,'rgb(255, 255, 255)');
      assert.equal(layout.hoverBackground,'rgba(0, 0, 0, 0)');
      if (width===1920) {
        assert(layout.tabHeight<60,'Desktop category tabs should be shorter than the previous row');
        for (let lane=0; lane<5; lane++) {
          const shelf=await locateArchiveShelf(page,lane);
          await shelf.click();
          assert.equal(await shelf.getAttribute('aria-pressed'),'true');
          assert.equal(await shelf.evaluate(el=>getComputedStyle(el).borderBlockStartColor),'rgb(216, 187, 137)');
          assert.equal(await page.locator('.record-index').evaluate(el=>getComputedStyle(el).color),'rgb(216, 187, 137)');
        }
        await page.locator('.selected-record [data-action=open]').click();
        await page.waitForFunction(()=>window.rhine.stats().mode==='detail');
        assert.equal(await page.locator('.preview-section > :first-child').evaluate(el=>getComputedStyle(el).color),'rgb(216, 187, 137)');
        await page.locator('.system-nav .settings-button').click();
        await page.locator('[data-color-theme=light]').click();
        await page.waitForFunction(()=>document.documentElement.dataset.darkSurface==='false');
        assert.equal(await page.locator('html').getAttribute('data-site-theme'),'light');
        assert.equal(await page.locator('#hover-label').evaluate(el=>getComputedStyle(el).color),'rgb(8, 10, 8)');
        await page.waitForFunction(() => getComputedStyle(document.querySelector('#detail-content')).backgroundColor === 'rgb(255, 253, 248)');
        const navColors = await page.locator('.system-nav').evaluate(nav => {
          const search = getComputedStyle(nav.querySelector('.nav-glyph'));
          const settings = getComputedStyle(nav.querySelector('.settings-button svg'));
          return { search: search.color, settings: settings.stroke };
        });
        assert.equal(navColors.settings, navColors.search);
      }
      if (width===568) {
        const recovery = await page.locator('.selected-record').evaluate(element => {
          const card = element.getBoundingClientRect();
          const heading = element.querySelector('h2').getBoundingClientRect();
          const actions = [...element.querySelectorAll('.record-actions > *')].map(node=>node.getBoundingClientRect());
          return heading.height > 0 && actions.every(box=>box.top>=heading.bottom && box.bottom<=card.bottom+1);
        });
        assert(recovery,'Short landscape must show the title and both reading actions');
      }
      if (values.screenshots && [320,390,568,1280].includes(width))
        await page.screenshot({path:join(values.screenshots,'archive-'+width+'x'+height+'.png')});
      console.log(JSON.stringify({width,height,minimum:Math.min(...Object.values(visible.found)),labels:Object.keys(visible.found).length}));
    } finally {await page.close();}
  }
} finally {await browser.close();}
