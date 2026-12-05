import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir, writeFile, readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { resolve, join, sep, extname } from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({ options:Object.fromEntries(["site","dist","edge","playwright","output","expect","bfcache","width"].map(key=>[key,{type:"string"}])) });
const out=resolve(values.output);
await mkdir(out,{recursive:true});
process.env.TMP=process.env.TEMP=process.env.TMPDIR=out;
const {chromium}=createRequire(import.meta.url)(values.playwright || "playwright-core");
const browser=await chromium.launch({executablePath:values.edge,ignoreDefaultArgs:values.bfcache==="off"?[]:["--disable-back-forward-cache"]});
let server;
let base=values.site;
if(values.dist){
  const root=resolve(values.dist);
  const mime={".html":"text/html; charset=utf-8",".js":"application/javascript",".css":"text/css",".svg":"image/svg+xml",".json":"application/json",".woff2":"font/woff2",".wasm":"application/wasm"};
  server=createServer(async(req,res)=>{
    try{
      const path=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
      if(!path.startsWith("/GameDevXLib/"))throw Error();
      let file=resolve(root,"."+path.slice("/GameDevXLib".length));
      if(file!==root&&!file.startsWith(root+sep))throw Error();
      if((await stat(file)).isDirectory())file=join(file,"index.html");
      const bytes=await readFile(file);
      res.writeHead(200,{"Content-Type":mime[extname(file)]||"application/octet-stream"}).end(bytes);
    }catch {res.writeHead(404).end();}
  });
  await new Promise(done=>server.listen(0,"127.0.0.1",done));
  base="http://127.0.0.1:"+server.address().port+"/GameDevXLib/";
}
const width=Number(values.width||320);
const report={browser:browser.version(),site:base,viewport:[width,740]};
const context=await browser.newContext({viewport:{width,height:740},hasTouch:true,reducedMotion:"reduce",serviceWorkers:"block"});
await context.addInitScript(()=>addEventListener("pageshow",event=>{document.documentElement.dataset.qaRestored=String(event.persisted);}));
const page=await context.newPage();
const key="GameDevXLib:reading-list:v1";
const url=path=>new URL(path,base).href;
const focused=()=>page.evaluate(()=>{
  const el=document.activeElement;
  const rect=el.getBoundingClientRect();
  return {focusVisible:el.matches(":focus-visible"),onScreen:rect.left>=0&&rect.right<=innerWidth+1&&rect.top<innerHeight&&rect.bottom>0,tag:el.tagName,id:el.id,label:el.getAttribute("aria-label")||el.textContent.trim().slice(0,90),
    href:el instanceof HTMLAnchorElement ? el.getAttribute("href"):null,inside:!!el.closest("#saved-results"),
    row:el.closest("#saved-results li")?.querySelector("a")?.getAttribute("href")||null,library:!!el.closest("section.library")};
});
async function tabTo(view,locator) {
  for(let i=0;i<150;i++) {
    if(await locator.evaluate(el=>document.activeElement===el))return i;
    await view.keyboard.press("Tab");
  }
  throw Error("Tab did not reach "+locator);
}
async function accessibility(view,role,name) {
  const cdp=await view.context().newCDPSession(view);
  try{
    const {nodes}=await cdp.send("Accessibility.getFullAXTree");
    return nodes.filter(n=>!n.ignored&&n.role?.value===role&&(!name||n.name?.value===name))
      .map(n=>({role:n.role.value,name:n.name.value,properties:Object.fromEntries((n.properties||[]).filter(p=>["pressed","live","focusable","focused"].includes(p.name)).map(p=>[p.name,p.value.value]))}));
  }finally{await cdp.detach();}
}
async function addBookmark(view,id) {
  await view.goto(url("notes/"+id+"/"),{waitUntil:"domcontentloaded"});
  const save=view.locator("[data-save-id]");
  await save.waitFor();
  await tabTo(view,save);
  await view.keyboard.press("Space");
  await view.waitForFunction(()=>document.querySelector("[data-save-id]")?.getAttribute("aria-pressed")==="true");
}
try {
  for(const id of ["gas-1","gas-2","gas-3"])await addBookmark(page,id);
  report.saveButtonAX=await accessibility(page,"button","已收藏 · 移出清单");
  assert.equal(String(report.saveButtonAX[0].properties.pressed),"true");
  await page.reload({waitUntil:"domcontentloaded"});
  await page.locator("[data-save-id]:not([hidden])").waitFor();
  assert.equal(await page.locator("[data-save-id]").getAttribute("aria-pressed"),"true");
  await tabTo(page,page.getByRole("link",{name:"我的阅读清单",exact:true}));
  await page.keyboard.press("Enter");
  await page.waitForURL(url("saved/"));
  const row=id=>page.locator('#saved-results li').filter({has:page.locator('a[href$="/'+id+'/"]')});
  await row("gas-2").waitFor();
  assert.equal(await page.locator("#saved-results li").count(),3);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  report.statusAX=await accessibility(page,"status");
  report.removeAX=await accessibility(page,"button",await row("gas-2").getByRole("button").getAttribute("aria-label"));
  await tabTo(page,row("gas-2").locator("a"));
  await page.keyboard.press("Enter");
  await page.waitForURL(url("notes/gas-2/"));
  await page.keyboard.press("Alt+ArrowLeft");
  try{
    await page.locator("#saved-summary").waitFor({timeout:1500});
    report.backGesture="Alt+Left";
  }catch{
    report.backGesture="history.back()";
    await page.evaluate(()=>history.back());
  }
  await row("gas-2").waitFor();
  await page.waitForFunction(()=>document.documentElement.dataset.qaRestored!==undefined);
  report.bfcache=await page.locator("html").getAttribute("data-qa-restored");
  report.afterArticleReturn=await focused();
  await tabTo(page,row("gas-2").locator("a"));
  const other=await context.newPage();
  await addBookmark(other,"gas-4");
  await page.waitForFunction(()=>document.querySelectorAll("#saved-results li").length===4);
  await page.bringToFront();
  report.afterOtherTabAdd=await focused();
  await tabTo(page,row("gas-2").getByRole("button"));
  await other.goto(url("notes/gas-2/"));
  const otherSave=other.locator("[data-save-id]");
  await tabTo(other,otherSave);
  await other.keyboard.press("Space");
  await page.waitForFunction(()=>document.querySelectorAll("#saved-results li").length===3);
  await page.bringToFront();
  report.afterOtherTabRemoveFocused=await focused();
  await tabTo(page,page.getByRole("link",{name:"浏览资料库",exact:true}));
  await addBookmark(other,"gas-5");
  await page.waitForFunction(()=>document.querySelectorAll("#saved-results li").length===4);
  await page.bringToFront();
  report.unrelatedFocus=await focused();
  assert.equal(report.unrelatedFocus.label,"浏览资料库");
  for(const id of ["gas-5","gas-4","gas-3","gas-1"]){
    await tabTo(page,row(id).getByRole("button"));
    await page.keyboard.press("Space");
    const confirm=page.locator('#saved-confirm');
    await confirm.waitFor();
    assert.equal(await row(id).count(),1);
    if (id==="gas-5") {
      await page.keyboard.press("Escape");
      await confirm.waitFor({state:"hidden"});
      assert.equal(await row(id).count(),1);
      await page.keyboard.press("Space");
      await confirm.waitFor();
    }
    await confirm.getByRole('button',{name:'确认移出',exact:true}).click();
    await row(id).waitFor({state:"detached"});
  }
  report.afterLastRemoval=await focused();
  assert.equal(await page.locator("#saved-summary").textContent(),"清单里还没有资料。打开任一文章，选择「加入阅读清单」。");
  assert.deepEqual(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key),[]);
  await page.keyboard.press("/");
  await page.waitForURL(/\/library\/\?focus=1/);
  const input=page.locator("#query");
  await input.waitFor();
  await page.waitForFunction(()=>document.activeElement===document.querySelector("#query"));
  await page.keyboard.press("/");
  assert.equal(await input.inputValue(),"/");
  await page.keyboard.press("Backspace");
  await tabTo(page,page.locator("#year"));
  await page.keyboard.press("/");
  assert.equal(await page.locator("#year").evaluate(el=>document.activeElement===el),true);
  report.slash="Opened the search input from the saved page, typed a literal slash inside it and left a focused filter alone.";
  assert.equal(report.statusAX[0].properties.live,"polite");
  assert.equal(report.removeAX[0].properties.focusable,true);
  if(values.expect==="fixed"){
    assert.equal(report.bfcache,values.bfcache==="off"?"false":"true");
    assert.ok(report.afterArticleReturn.href?.endsWith("/gas-2/") && report.afterArticleReturn.focusVisible && report.afterArticleReturn.onScreen);
    assert.ok(report.afterOtherTabAdd.href?.endsWith("/gas-2/"));
    assert.ok(report.afterOtherTabRemoveFocused.row?.endsWith("/gas-1/") && report.afterOtherTabRemoveFocused.tag==="BUTTON");
    assert.ok(report.afterLastRemoval.library && report.afterLastRemoval.label==="浏览资料库");
  }
  await writeFile(join(out,"saved-focus.json"),JSON.stringify(report,null,2)+"\n");
  console.log(JSON.stringify(report));
}finally{await browser.close(); if(server)await new Promise(done=>server.close(done));}
