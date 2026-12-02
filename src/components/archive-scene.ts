import * as THREE from 'three';
const ROWS=7,COLS=5,COUNT=ROWS*COLS;
const mod=(a:number,n:number)=>((a%n)+n)%n;
type Piece={mesh:THREE.InstancedMesh;local:THREE.Matrix4;rise:number;glass:boolean};
export interface ArchiveScene {
  update:(index:number,detail:boolean,immediate?:boolean)=>void;
  inspect:(holder:HTMLElement|null)=>void;
  rotate:(dx:number,dy:number)=>void;
  zoom:(delta:number)=>void;
  explode:(value:boolean)=>void;
  clearGlass:(value:boolean)=>void;
  reset:()=>void;
  pick:(x:number,y:number)=>number|null;
  dispose:()=>void;
}
function labelTexture(){
  const image=document.createElement('canvas');image.width=512;image.height=128;
  const ctx=image.getContext('2d')!;
  ctx.fillStyle='#273238';ctx.fillRect(0,0,512,128);
  ctx.fillStyle='#d1d7d0';ctx.font='bold 56px Arial';ctx.fillText('GDX',15,75);
  ctx.font='18px monospace';ctx.fillText('ARCHIVE MODULE',181,58);
  ctx.fillStyle='#c5a16b';ctx.fillRect(16,98,460,3);
  for(let i=0;i<27;i+=1){ctx.fillRect(358+i*5,17,1+(i%3),55);}
  const texture=new THREE.CanvasTexture(image);texture.colorSpace=THREE.SRGBColorSpace;return texture;
}
export function createScene(holder:HTMLElement,reduced:MediaQueryList,contextLost:()=>void):ArchiveScene {
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));renderer.setClearColor(0x11181b,0);
  holder.append(renderer.domElement);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.05,85);
  scene.fog=new THREE.FogExp2(0x142023,.043);
  scene.add(new THREE.HemisphereLight(0xe4f1ec,0x2d3639,2.2));
  const light=new THREE.DirectionalLight(0xffeed8,2.8);light.position.set(-4,8,6);scene.add(light);
  const rim=new THREE.DirectionalLight(0xb5d5de,2.4);rim.position.set(4,2,-6);scene.add(rim);
  const mat=(color:number,metalness=.25,roughness=.42)=>new THREE.MeshStandardMaterial({color,metalness,roughness});
  const base=mat(0x303b3f),edge=mat(0x8b9999,.48),slate=mat(0x192429),gold=mat(0xc5a16b,.42),optic=mat(0xb8c4c1);
  const glass=new THREE.MeshPhysicalMaterial({color:0x9eafb3,transparent:true,opacity:.26,depthWrite:false,metalness:.12,roughness:.46,clearcoat:1});
  // Sweep the selected glass surface along its long edge as the dossier is revealed.
  const sweep={value:0},focusSlot={value:0};
  glass.onBeforeCompile=shader=>{
    shader.uniforms.uFocusSlot=focusSlot;
    shader.uniforms.uSweep=sweep;
    shader.vertexShader='uniform float uFocusSlot; varying float vFocus; varying float vAlong;\n'+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vFocus = abs(float(gl_InstanceID) - uFocusSlot) < 0.5 ? 1.0 : 0.0; vAlong = position.z + 0.5;');
    shader.fragmentShader='uniform float uSweep; varying float vFocus; varying float vAlong;\n'+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n float sweepLine = uSweep * 1.16 - 0.08; float edge = (1.0-smoothstep(0.0,0.035,abs(vAlong-sweepLine)))*vFocus; diffuseColor.rgb += vec3(0.7,0.48,0.2)*edge; diffuseColor.a *= 1.0-0.6*vFocus*(1.0-smoothstep(sweepLine-0.04,sweepLine+0.04,vAlong));');
  };
  const tape=labelTexture(),label=new THREE.MeshBasicMaterial({map:tape,color:0xd6dfdb});
  const box=new THREE.BoxGeometry(1,1,1), ring=new THREE.TorusGeometry(1,.095,8,40),cylinder=new THREE.CylinderGeometry(1,1,1,12);
  const pieces:Piece[]=[];
  const identity=new THREE.Object3D();
  function part(geo:THREE.BufferGeometry,material:THREE.Material,pos:number[],size:number[],rise:number,turn=0){
    identity.position.set(pos[0],pos[1],pos[2]);identity.rotation.set(turn,0,0);identity.scale.set(size[0],size[1],size[2]);identity.updateMatrix();
    const mesh=new THREE.InstancedMesh(geo,material,COUNT);mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    if(material===glass)mesh.renderOrder=3;
    scene.add(mesh);pieces.push({mesh,local:identity.matrix.clone(),rise,glass:material===glass});return mesh;
  }
  // All archive slots share geometry and materials. Each part is issued in a single draw.
  const shell=part(box,base,[0,.01,0],[1.28,.1,1.72],0);
  part(box,slate,[0,.085,-.04],[1.12,.05,1.46],.13);
  for(const x of [-.59,.59])part(box,edge,[x,.115,0],[.032,.11,1.61],.22);
  for(const z of [-.8,.8])part(box,edge,[0,.12,z],[1.17,.11,.035],.22);
  for(const r of [-.24,.24]){
    part(ring,optic,[0,.17,r],[.245,.245,.25],.38,-Math.PI/2);
    part(ring,gold,[0,.18,r],[.168,.168,.12],.44,-Math.PI/2);
    part(cylinder,slate,[0,.148,r],[.13,.055,.13],.35);
  }
  part(box,gold,[-.39,.17,-.29],[.08,.05,.58],.39);
  part(box,edge,[.35,.16,.1],[.07,.055,.73],.39);
  part(box,glass,[0,.235,0],[1.19,.055,1.60],.76);
  part(box,label,[0,.273,.624],[.89,.01,.21],.77);
  part(box,gold,[-.40,.269,-.68],[.20,.018,.11],.77);
  for(const x of [-.51,.51])for(const z of [-.70,.70])part(cylinder,edge,[x,.267,z],[.036,.022,.036],.77);
  const grid=new THREE.GridHelper(55,75,0x465557,0x344347);grid.position.y=-.18;
  const gridMat=grid.material as THREE.Material;gridMat.transparent=true;gridMat.opacity=.32;scene.add(grid);
  const frame=new THREE.Object3D(),local=new THREE.Matrix4(),translation=new THREE.Matrix4(),ray=new THREE.Raycaster();
  const white=new THREE.Color(0xb0bbbc),focus=new THREE.Color(0xf7d39a);
  const slotNumbers=new Array<number>(COUNT);
  let index=0,detail=false,detailAmount=0,selectedFloat=0,inside=false,angle=.48,pitch=.78,distance=3.95;
  let expanded=false,separation=0,clear=false,dirty=true,raf=0,last=0,visible=true,disposed=false;
  let viewport:HTMLElement=holder;
  function applySize(){
    const {width,height}=viewport.getBoundingClientRect();if(!width||!height)return;
    renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();drawSoon();
  }
  const observer=new ResizeObserver(applySize);observer.observe(holder);
  function move(current:number,target:number,k:number){const d=target-current;return Math.abs(d)<.001?target:current+d*k;}
  function step(now:number){
    raf=0;if(disposed||(!visible&&!inside)||document.hidden)return;
    const dt=Math.min(.06,Math.max(0,(now-last)/1000));last=now;
    const k=reduced.matches?1:1-Math.exp(-11*dt);
    selectedFloat=move(selectedFloat,index,k);detailAmount=move(detailAmount,detail?1:0,k);separation=move(separation,expanded?1:0,k);
    const rowCenter=Math.floor(index/COLS),column=mod(index,COLS),mobile=viewport.clientWidth<650;
    // The logical index grows through array boundaries. Position follows the focused slot continuously.
    const lo=Math.floor(selectedFloat),f=selectedFloat-lo;
    const interpCol=THREE.MathUtils.lerp(mod(lo,COLS),mod(lo+1,COLS),f);
    const interpRow=THREE.MathUtils.lerp(Math.floor(lo/COLS),Math.floor((lo+1)/COLS),f);
    if(inside){
      // Follow the centre of the opening assembly and reserve room for the lifted lid.
      const targetY=.17+.44*separation;
      const fitDistance=(distance+.52*separation)*Math.max(1,.95/camera.aspect);
      camera.position.set(Math.sin(angle)*Math.cos(pitch)*fitDistance,Math.sin(pitch)*fitDistance+targetY,Math.cos(angle)*Math.cos(pitch)*fitDistance);
      camera.lookAt(0,targetY,0);camera.clearViewOffset();grid.visible=false;
    }else{
      const d=detailAmount;
      camera.position.set(4.7-2.3*d,6.3-.9*d,7.2-2*d);camera.lookAt(0,.1+d*.6,0);grid.visible=true;
      const w=viewport.clientWidth,h=viewport.clientHeight;
      camera.setViewOffset(w,h,w*(mobile?0:-.17+.41*d),h*(mobile?-.14+.36*d:.02),w,h);
    }
    camera.updateMatrixWorld();
    // In the settled dossier and inspector, submit only the extracted model.
    const count=inside||detailAmount===1 ? 1 : COUNT;
    for(const p of pieces)p.mesh.count=count;
    for(let i=0;i<count;i++){
      const row=count===1?rowCenter:rowCenter+Math.floor(i/COLS)-Math.floor(ROWS/2);
      const col=count===1?column:i%COLS,logical=row*COLS+col;
      slotNumbers[i]=logical;
      const sel=col===column&&row===rowCenter;
      if(sel)focusSlot.value=i;
      const out=sel?1:1-detailAmount;
      frame.position.set((col-interpCol)*1.62,sel?detailAmount*(inside?0:1.12)+.09:0,(row-interpRow)*2.06);
      if(inside)frame.position.set(0,0,0);
      frame.rotation.set(0,sel?detailAmount*(inside?0:-.29):0,0);frame.scale.setScalar(Math.max(.00001,out)*(sel?1+.22*detailAmount:1));frame.updateMatrix();
      for(const p of pieces){
        translation.makeTranslation(0,sel?separation*p.rise:0,0);local.multiplyMatrices(frame.matrix,translation).multiply(p.local);p.mesh.setMatrixAt(i,local);
      }
      shell.setColorAt(i,sel?focus:white);
    }
    for(const p of pieces)p.mesh.instanceMatrix.needsUpdate=true;
    if(shell.instanceColor)shell.instanceColor.needsUpdate=true;
    sweep.value=detailAmount;glass.opacity=clear?.075:.26;glass.roughness=clear?.08:.46;
    renderer.render(scene,camera);dirty=false;
    if(selectedFloat!==index||detailAmount!==(detail?1:0)||separation!==(expanded?1:0))drawSoon();
  }
  function drawSoon(){dirty=true;if(!raf&&!disposed&&(visible||inside)&&!document.hidden)raf=requestAnimationFrame(step);}
  const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)drawSoon();});io.observe(holder);
  function wake(){if(!document.hidden&&dirty)drawSoon();}
  function lost(e:Event){e.preventDefault();contextLost();}
  renderer.domElement.addEventListener('webglcontextlost',lost);document.addEventListener('visibilitychange',wake);applySize();
  return {
    update(i,d,instant=false){index=i;detail=d;if(instant||Math.abs(index-selectedFloat)>COLS*2)selectedFloat=i;if(instant)detailAmount=d?1:0;drawSoon();},
    inspect(el){inside=Boolean(el);observer.disconnect();viewport=el||holder;viewport.append(renderer.domElement);observer.observe(viewport);applySize();},
    rotate(dx,dy){angle+=dx;pitch=THREE.MathUtils.clamp(pitch+dy,-1.22,1.45);drawSoon();},
    zoom(amount){distance=THREE.MathUtils.clamp(distance+amount,2.4,6.8);drawSoon();},
    explode(value){expanded=value;drawSoon();},clearGlass(value){clear=value;drawSoon();},
    reset(){angle=.48;pitch=.78;distance=3.95;expanded=false;clear=false;drawSoon();},
    pick(x,y){if(inside||detail)return null;const b=holder.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((x-b.left)/b.width*2-1,1-(y-b.top)/b.height*2),camera);const id=ray.intersectObject(shell)[0]?.instanceId;return id===undefined?null:slotNumbers[id];},
    dispose(){disposed=true;cancelAnimationFrame(raf);io.disconnect();observer.disconnect();document.removeEventListener('visibilitychange',wake);renderer.domElement.removeEventListener('webglcontextlost',lost);for(const p of pieces)p.mesh.dispose();for(const r of [base,edge,slate,gold,optic,glass,label,tape,box,ring,cylinder,grid.geometry,gridMat])r.dispose();renderer.dispose();renderer.domElement.remove();}
  };
}

