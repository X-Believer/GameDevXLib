import dictionary from './ui-english.json' with {type:'json'};
import { translatePhrase } from './ui-phrases.js';
const han = /[\u3400-\u9fff]/u;
export function english(value) {
  if (!han.test(value)) return value;
  const key=value.trim();
  const match=dictionary[key] || translatePhrase(key);
  if (match && match!==key) return value.replace(key,()=>match);
  // Cards and bylines join independent catalog fields with these separators.
  const parts = key.split(/( [·/] )/);
  if (parts.length > 1) {
    const result = parts.map((part,index) => index % 2 ? part : english(part)).join('');
    return value.replace(key,()=>result);
  }
  return value;
}
export const localizableAttrs=['aria-label','aria-description','title','placeholder','alt','data-tooltip'];
export function watchEnglish(root=document.documentElement) {
  const skipped='script,style,code,pre,template,[data-language-switch],[translate="no"]';
  function updateNode(node) {
    if(node.nodeType===Node.TEXT_NODE) {
      const v=node.nodeValue;
      if(han.test(v) && !node.parentElement?.closest(skipped)){
        const next=english(v);
        if(next!==v)node.nodeValue=next;
      }
    } else if(node.nodeType===Node.ELEMENT_NODE) {
      if(node.matches(skipped))return;
      for(const attr of localizableAttrs){
        const v=node.getAttribute(attr);
        if(v){const next=english(v);if(next!==v)node.setAttribute(attr,next);}
      }
      for(const child of node.childNodes)updateNode(child);
    }
  }
  updateNode(root);
  const observer=new MutationObserver(changes=>{
    if(document.documentElement.lang!=='en')return;
    for(const change of changes){
      if(change.type==='childList'){for(const node of change.addedNodes)updateNode(node);}
      else updateNode(change.target);
    }
  });
  observer.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:localizableAttrs});
  return observer;
}
