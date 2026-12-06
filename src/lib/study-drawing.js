// A shared drafting sheet for the lightweight homepage experiments.
export const ink = 'var(--study-ink)', amber = 'var(--study-accent)', dim = 'var(--study-edge)',
  cell = 'var(--study-cell)', blue = 'var(--study-cool)';
export const strongInk = 'var(--study-strong-ink)', face = 'var(--study-face)', side = 'var(--study-side)',
  cap = 'var(--study-cap)', coolFill = 'var(--study-cool-fill)', warmFill = 'var(--study-warm-fill)',
  warmSoft = 'var(--study-warm-soft)', warmBright = 'var(--study-warm-bright)',
  coolWash = 'var(--study-cool-wash)', warmWash = 'var(--study-warm-wash)';
export const fmt = n => Number(n.toFixed(2));
const escape = value => String(value).replace(/[&<>]/g,char => ({'&':'&amp;','<':'&lt;','>':'&gt;'})[char]);
export function line(x,y,x2,y2,color=dim,dashed=false,weight=1.5) {
  return `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${weight}" ${dashed ? 'stroke-dasharray="4 5"' : ''}/>`;
}
export function label(x,y,text,color=ink,anchor='middle') {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}">${escape(text)}</text>`;
}
export function rect(x,y,w,h,fill=cell,stroke=dim) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
}
export function dot(x,y,r,color=amber,fill=cell) {
  return `<circle cx="${x}" cy="${y}" r="${r}" stroke="${color}" fill="${fill}" stroke-width="2"/>`;
}
export function path(points,color,width=2,fill='none') {
  if (!points.length) return '';
  return `<polyline points="${points.map(point=>point.join(',')).join(' ')}" stroke="${color}" stroke-width="${width}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
export function gridFloor(left,top,width,height,step=30) {
  const grid = 'var(--study-grid)';
  let art=rect(left,top,width,height,'var(--study-ground)',dim);
  for (let x=left+step; x<left+width; x+=step) art+=line(x,top,x,top+height,grid);
  for (let y=top+step; y<top+height; y+=step) art+=line(left,y,left+width,y,grid);
  return art;
}
export function moving(key,x,y,art) {
  return `<g transform="translate(${x} ${y})"><g data-move="${key}" data-x="${x}" data-y="${y}">${art}</g></g>`;
}
export function rotating(key,x,y,angle,art) {
  return `<g transform="translate(${x} ${y})"><g transform="rotate(${angle})" data-move="${key}" data-angle="${angle}">${art}</g></g>`;
}
export function arrow(x,y,x2,y2,color=amber) {
  const angle=Math.atan2(y2-y,x2-x), length=8;
  if (x===x2 && y===y2) return '';
  return line(x,y,x2,y2,color,false,2)+path([
    [x2-length*Math.cos(angle-.5),y2-length*Math.sin(angle-.5)],
    [x2,y2],
    [x2-length*Math.cos(angle+.5),y2-length*Math.sin(angle+.5)],
  ],color);
}
