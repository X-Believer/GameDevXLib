import {readFile,writeFile,readdir} from 'node:fs/promises';
import {join,relative} from 'node:path';
import {parse,serialize} from 'parse5';
import {english,localizableAttrs} from '../src/lib/locale-dom.js';

async function pages(dir) {
  const entries=await readdir(dir,{withFileTypes:true});
  return (await Promise.all(entries.map(e=>e.isDirectory()?pages(join(dir,e.name)):e.name.endsWith('.html')?[join(dir,e.name)]:[]))).flat();
}
const attr=(node,name)=>node.attrs?.find(a=>a.name===name);
function walk(node,visit) {
  if(visit(node)===false)return;
  for(const c of node.childNodes||[])walk(c,visit);
  if(node.content)walk(node.content,visit);
}
function sections(dom) {
  const groups = [{heading:null, paragraphs:[]}];
  walk(dom, node => {
    if (!attr(node,'class')?.value.split(' ').includes('prose')) return;
    walk(node, entry => {
      const id = attr(entry,'id')?.value;
      if (!id) return;
      if (/^h[1-6]$/.test(entry.tagName)) groups.push({heading:entry, paragraphs:[]});
      else if (entry.tagName === 'p') groups.at(-1).paragraphs.push(entry);
    });
    return false;
  });
  return groups;
}

// Preserve shared links even when an editor merges two paragraphs in translation.
// Align paragraphs within their section, falling back to its heading for an empty section.
function mirror(source, target, taken) {
  for (const [i, section] of source.entries()) {
    const peer = target[Math.min(i,target.length-1)];
    const fallback = peer.heading || peer.paragraphs[0] || target[1]?.heading;
    if (section.heading && fallback) alias(fallback,attr(section.heading,'id').value,taken);
    for (const [j, paragraph] of section.paragraphs.entries()) {
      const index = Math.round(j * (peer.paragraphs.length - 1) / Math.max(1,section.paragraphs.length - 1));
      const destination = peer.paragraphs[index] || fallback;
      if (destination) alias(destination,attr(paragraph,'id').value,taken);
    }
  }
}
function alias(node,name,taken) {
  if(!name||taken.has(name))return;
  taken.add(name);
  const span={nodeName:'span',tagName:'span',namespaceURI:'http://www.w3.org/1999/xhtml',attrs:[{name:'id',value:name},{name:'aria-hidden',value:'true'}],childNodes:[],parentNode:node};
  node.childNodes.unshift(span);
}
function ids(dom){
  const set=new Set();walk(dom,n=>{const v=attr(n,'id');if(v)set.add(v.value);});return set;
}
export async function localizeEnglish() {
  for(const file of await pages('dist/en')){
    const dom=parse(await readFile(file,'utf8'),{scriptingEnabled:false});
    walk(dom,node=>{
      if(node.tagName==='html')attr(node,'lang').value='en';
      if(node.tagName==='meta'){
        const key=attr(node,'property')?.value||attr(node,'name')?.value;
        const c=attr(node,'content');
        if(key==='og:locale'&&c)c.value='en_US';
        else if(c&&['description','og:title','og:description','og:image:alt','twitter:title','twitter:description','twitter:image:alt'].includes(key))c.value=english(c.value);
      }
      if(node.tagName==='script'||node.tagName==='style'||node.tagName==='code'||node.tagName==='pre'||attr(node,'data-language-switch'))return false;
      for(const a of node.attrs||[])if(localizableAttrs.includes(a.name))a.value=english(a.value);
      // Stable filter values are shared between language editions. Only their visible labels change.
      if(node.tagName==='option'&&!attr(node,'value'))node.attrs.push({name:'value',value:node.childNodes.map(c=>c.value||'').join('')});
      if(node.nodeName==='#text')node.value=english(node.value);
    });
    if(relative('dist/en',file).split(/[\\/]/)[0]==='notes'){
      const zhFile=join('dist',relative('dist/en',file));
      const zhDom=parse(await readFile(zhFile,'utf8'),{scriptingEnabled:false});
      const zh = sections(zhDom), en = sections(dom);
      mirror(zh,en,ids(dom));
      mirror(en,zh,ids(zhDom));
      await writeFile(zhFile,serialize(zhDom));
    }
    await writeFile(file,serialize(dom));
  }
}
