import type {ArchiveScene} from './archive-scene';
interface Entry {id:string;title:string;subtitle:string;group:string;kind:string}
const wrap=(i:number,len:number)=>((i%len)+len)%len;
export function initTerminal(root:HTMLElement){
  const get=<T extends HTMLElement>(sel:string)=>root.querySelector<T>(sel)!;
  const entries=JSON.parse(get('.gdx-data').textContent||'[]') as Entry[];
  if(!entries.length)return;
  const stage=get('.gdx-stage'),holder=get('.gdx-canvas'),detail=get('.gdx-dossier'),boot=get('.gdx-boot'),back=get<HTMLButtonElement>('.gdx-back');
  const inspector=get<HTMLDialogElement>('.gdx-viewer'),viewport=get('.gdx-viewport'),open=get<HTMLAnchorElement>('.gdx-open'),read=get<HTMLAnchorElement>('.gdx-read');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),base=root.dataset.base||'/';
  let index=0,drawn=false,exploded=false,clear=false,scene:ArchiveScene|null=null;
  let disposed=false,previousFocus:HTMLElement|null=null,bootTimer=0;
  const controller=new AbortController();
  const excerpts=new Map<string,string[]>();
  let excerptRequest:AbortController|null=null;
  const on=(node:EventTarget,event:string,fn:EventListener,opts:AddEventListenerOptions={})=>node.addEventListener(event,fn,{...opts,signal:controller.signal});
  try{const saved=sessionStorage.getItem('gdx-last-entry');const idx=entries.findIndex(n=>n.id===saved);if(idx>=0)index=idx;}catch{}
  function display(){
    const offset=wrap(index,entries.length),n=entries[offset],serial=String(offset+1).padStart(2,'0');
    get('.gdx-index b').textContent=serial;get('.gdx-current small').textContent=n.group;get('.gdx-current strong').textContent=n.title;
    get('.gdx-num').textContent=serial+' / '+n.kind;get('.gdx-title').textContent=n.title;get('.gdx-summary').textContent=n.subtitle;
    open.href=read.href=base+'notes/'+encodeURIComponent(n.id)+'/';
    if(drawn)void showExcerpt(read.href);
    try{sessionStorage.setItem('gdx-last-entry',n.id);}catch{}
    scene?.update(index,drawn);
  }
  async function showExcerpt(url:string){
    const panel=get('.gdx-excerpt');
    excerptRequest?.abort();excerptRequest=null;
    panel.hidden=true;panel.replaceChildren();
    const draw=(paragraphs:string[])=>{
      if(!drawn||url!==read.href||disposed)return;
      for(const text of paragraphs){
        const p=document.createElement('p');p.textContent=text;panel.append(p);
      }
      panel.hidden=paragraphs.length===0;
    };
    const known=excerpts.get(url);
    if(known){draw(known);return;}
    const request=new AbortController();excerptRequest=request;
    try{
      const result=await fetch(url,{signal:request.signal});
      if(!result.ok)return;
      const page=new DOMParser().parseFromString(await result.text(),'text/html');
      const paragraphs=Array.from(page.querySelectorAll('.prose > p'),p=>p.textContent?.trim()||'')
        .filter(t=>t.length>=18).slice(0,2);
      excerpts.set(url,paragraphs);draw(paragraphs);
    }catch{/* The summary and ordinary article link remain available. */}
  }
  function select(i:number){index=i;display();get('.gdx-status').textContent=entries[wrap(index,entries.length)].title;}
  function endBoot(){boot.hidden=true;clearTimeout(bootTimer);}
  function setDetail(value:boolean){
    if(drawn===value)return;
    drawn=value;endBoot();detail.hidden=!drawn;back.hidden=!drawn;root.classList.toggle('gdx-detail',drawn);
    detail.classList.toggle('gdx-reveal',drawn&&!reduced.matches);
    if(drawn){previousFocus=document.activeElement as HTMLElement;read.focus({preventScroll:true});void showExcerpt(read.href);}
    else{excerptRequest?.abort();(previousFocus?.isConnected?previousFocus:stage)?.focus({preventScroll:true});}
    scene?.update(index,drawn);
  }
  function resetModel(){
    exploded=false;clear=false;scene?.reset();
    inspector.querySelectorAll('[aria-pressed]').forEach(el=>el.setAttribute('aria-pressed','false'));
  }
  function unavailable(){
    endBoot();scene?.dispose();scene=null;get('[data-op="viewer"]').hidden=true;
    if(inspector.open)inspector.close();
    const notice=get('.gdx-fallback');notice.hidden=false;get('.gdx-fallback span').textContent='当前使用二维档案导航';
  }
  function activate(op:string){
    if(op==='skip')endBoot();
    if(op==='prev'||op==='next')select(index+(op==='next'?1:-1));
    if(op==='back')setDetail(false);
    if(op==='viewer'&&scene){resetModel();inspector.showModal();scene.inspect(viewport);}
    if(op==='close'&&inspector.open)inspector.close();
    if(op==='reset')resetModel();
    if(op==='rotate')scene?.rotate(.32,0);
    if(op==='zoom-in'||op==='zoom-out')scene?.zoom(op==='zoom-in'?-.4:.4);
    if(op==='explode'){exploded=!exploded;scene?.explode(exploded);get('[data-op="explode"]').setAttribute('aria-pressed',String(exploded));}
    if(op==='glass'){clear=!clear;scene?.clearGlass(clear);get('[data-op="glass"]').setAttribute('aria-pressed',String(clear));}
  }
  on(inspector,'close',()=>{resetModel();scene?.inspect(null);});
  on(root,'click',event=>{
    const el=(event.target as Element).closest<HTMLElement>('[data-op],.gdx-open');
    if(!el)return;
    if(el===open){if(!(event as MouseEvent).ctrlKey&&!(event as MouseEvent).metaKey){event.preventDefault();if(drawn)read.focus();else setDetail(true);}return;}
    activate(el.dataset.op||'');
  });
  on(root,'keydown',event=>{
    const e=event as KeyboardEvent;
    if(inspector.open||e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.key==='Escape'&&drawn){e.preventDefault();setDetail(false);return;}
    if(e.target!==stage&&e.target!==holder)return;
    const step:Record<string,number>={ArrowLeft:-1,ArrowRight:1,ArrowUp:-5,ArrowDown:5};
    if(step[e.key]){e.preventDefault();select(index+step[e.key]);}
    else if(e.key==='Enter'){e.preventDefault();setDetail(true);}
  });
  let drag:{x:number;y:number;pointer:number}|null=null;
  on(holder,'pointerdown',event=>{const e=event as PointerEvent;if(!e.isPrimary||e.button!==0||drawn)return;stage.focus({preventScroll:true});drag={x:e.clientX,y:e.clientY,pointer:e.pointerId};holder.setPointerCapture(e.pointerId);});
  on(holder,'pointerup',event=>{
    const e=event as PointerEvent;if(!drag||drag.pointer!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag=null;
    if(Math.abs(dx)>32&&Math.abs(dx)>Math.abs(dy))select(index+(dx<0?1:-1));
    else if(Math.hypot(dx,dy)<10){const i=scene?.pick(e.clientX,e.clientY);if(i!=null){select(i);setDetail(true);}}
  });
  on(holder,'pointercancel',()=>{drag=null;});
  let orbit:{id:number;x:number;y:number}|null=null;
  on(viewport,'pointerdown',event=>{const e=event as PointerEvent;if(!e.isPrimary||e.button!==0)return;orbit={id:e.pointerId,x:e.clientX,y:e.clientY};viewport.setPointerCapture(e.pointerId);});
  on(viewport,'pointermove',event=>{const e=event as PointerEvent;if(orbit?.id!==e.pointerId)return;scene?.rotate(-(e.clientX-orbit.x)*.012,(e.clientY-orbit.y)*.008);orbit.x=e.clientX;orbit.y=e.clientY;});
  for(const event of ['pointerup','pointercancel'])on(viewport,event,()=>{orbit=null;});
  on(viewport,'wheel',event=>{const e=event as WheelEvent;e.preventDefault();scene?.zoom(Math.sign(e.deltaY)*.24);},{passive:false});
  on(viewport,'keydown',event=>{const e=event as KeyboardEvent;const offsets:Record<string,[number,number]>={ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]};if(offsets[e.key]){e.preventDefault();scene?.rotate(...offsets[e.key]);}});
  display();
  async function start(){
    try{
      const {createScene}=await import('./archive-scene');
      if(disposed)return;
      scene=createScene(holder,reduced,unavailable);scene.update(index,drawn,true);
      let bootSeen=false;
      try{bootSeen=sessionStorage.getItem('gdx-terminal-booted')==='1';sessionStorage.setItem('gdx-terminal-booted','1');}catch{}
      if(!reduced.matches&&!drawn&&!bootSeen){boot.hidden=false;bootTimer=window.setTimeout(endBoot,1200);}
    }catch{if(!disposed)unavailable();}
  }
  const io=new IntersectionObserver(visible=>{if(visible.some(item=>item.isIntersecting)){io.disconnect();void start();}},{rootMargin:'120px'});io.observe(root);
  on(window,'pagehide',event=>{
    if((event as PageTransitionEvent).persisted)return;
    disposed=true;endBoot();io.disconnect();controller.abort();excerptRequest?.abort();scene?.dispose();
  });
}

