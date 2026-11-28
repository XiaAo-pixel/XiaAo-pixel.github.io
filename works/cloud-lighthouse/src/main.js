import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { DEFAULT_SETTINGS, STORAGE_KEY, readPreferences } from './preferences.js';

const $ = id => document.getElementById(id);
const stage = $('stage');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let settings = { ...DEFAULT_SETTINGS };
try { settings = readPreferences(localStorage.getItem(STORAGE_KEY)); } catch { /* Private browsing may deny local storage. */ }
function savePreferences(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(settings));}catch{$('settings-panel').querySelector('.settings-bottom span').textContent='当前浏览器仅保留本次设置';}}
let seed = 78;
const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const rand = (a, b) => a + random() * (b - a);
const scene = new THREE.Scene();
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
} catch (e) {
  $('loading').hidden = true; $('error').hidden = false;
  throw e;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.22;
renderer.setClearColor(0x000000, 0);
stage.appendChild(renderer.domElement);
const camera = new THREE.PerspectiveCamera(37, 1, .1, 160);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; controls.dampingFactor = .055;
controls.enablePan = false; controls.minDistance = 7; controls.maxDistance = 33;
controls.minPolarAngle = .35; controls.maxPolarAngle = Math.PI * .51;
controls.rotateSpeed = .55; controls.zoomSpeed = .7; controls.autoRotateSpeed = .35;
const initialPosition = new THREE.Vector3(14.5, 10.1, 19.8);
const initialTarget = new THREE.Vector3(0, .7, 0);
camera.position.copy(initialPosition); controls.target.copy(initialTarget); controls.update();

const world = new THREE.Group(); scene.add(world);
const hemi = new THREE.HemisphereLight(0xe9f8ff, 0x637455, 2.6); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff3d5, 4.1); sun.position.set(-8, 13, 7); scene.add(sun);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -10; sun.shadow.camera.right = 10; sun.shadow.camera.top = 12; sun.shadow.camera.bottom = -10;
sun.shadow.normalBias = .035; sun.shadow.bias = -.00015; sun.shadow.radius = 4;
const fill = new THREE.DirectionalLight(0xd2eef2, 1.15); fill.position.set(8, 4, -8); scene.add(fill);
const rockFill = new THREE.DirectionalLight(0xb7cbe0, .7); rockFill.position.set(2, -5, 9); scene.add(rockFill);
const material = (color, options = {}) => new THREE.MeshStandardMaterial({ color, roughness: .88, flatShading: true, ...options });
const mats = {
  chalk: material('#f2f0d9'), trim: material('#dddcca'), dark: material('#334e50'), brass: material('#ad8b4b', { metalness: .42, roughness: .5 }),
  roof: material('#ba5142'), roofLight: material('#d06a50'), roofDark: material('#944139'), wall: material('#e8d9b3'),
  timber: material('#856344'), plank: material('#bd9564'), bark: material('#725b46'), leaf: material('#6a8850'), leafLight: material('#93a75c'), leafDark: material('#4e714c'),
  water: material('#77c9c7', { roughness: .27, metalness: .1, emissive: '#2c777b', emissiveIntensity: .12 }),
  foam: material('#e2f7e4', { emissive: '#cbeee1', emissiveIntensity: .12 }),
  window: material('#738e82', { roughness: .22, metalness: .25, emissive: '#ffc875', emissiveIntensity: .15 }),
  cloud: material('#f8f8e9', { roughness: 1, emissive: '#dde6d8', emissiveIntensity: .13 }),
  stone: material('#9a9a85'), flower: material('#edda9a'), stalk: material('#78864a'),
};
const mesh = (geo, mat, pos, parent = world, shadow = true) => {
  const m = new THREE.Mesh(geo, mat); if (pos) m.position.set(...pos); m.castShadow = shadow; m.receiveShadow = shadow; parent.add(m); return m;
};
const box = (w,h,d,mat,pos,parent=world) => mesh(new THREE.BoxGeometry(w,h,d),mat,pos,parent);
const cyl = (rt,rb,h,mat,pos,parent=world,n=10) => mesh(new THREE.CylinderGeometry(rt,rb,h,n),mat,pos,parent);
const icoGeo = new THREE.IcosahedronGeometry(1, 1);
const ico = (scale,mat,pos,parent=world) => { const m=mesh(icoGeo,mat,pos,parent); m.scale.set(...scale); return m; };
function rod(a,b,r,mat,parent=world,n=6){ const v1=new THREE.Vector3(...a),v2=new THREE.Vector3(...b); const m=cyl(r,r,v1.distanceTo(v2),mat,v1.clone().add(v2).multiplyScalar(.5).toArray(),parent,n);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v2.sub(v1).normalize());return m; }
const terrain = (x,z) => .32 + .44 * Math.exp(-((x+1.75)**2+(z+.8)**2)/4.5);

// Irregular concentric rock strata share boundaries, preserving a crisp silhouette.
const count = 18;
const radii = Array.from({length:count},()=>rand(.91,1.08));
const layers = [
  {y:0,s:1,c:['#71835b','#829361','#8a985f']},
  {y:-.35,s:1.01,c:['#a39775','#938469','#b1a17d']},
  {y:-.8,s:.97,c:['#8b8277','#999083','#7b7b72']},
  {y:-1.55,s:.88,c:['#747b7e','#85898a','#92918a']},
  {y:-2.15,s:.77,c:['#a29682','#8b867b','#938b7b']},
  {y:-2.9,s:.61,c:['#767985','#86828b','#666e7b']},
  {y:-3.65,s:.37,c:['#626c7c','#7d7b88','#69717d']},
  {y:-4.35,s:.08,c:['#5f6b78','#737782','#7b7c88']},
];
const ringPoints = layers.map((l,k)=>Array.from({length:count},(_,i)=>{
  const a=i/count*Math.PI*2; const x=Math.cos(a)*5.2*radii[i]*l.s+(k>1?Math.sin(i*2.6+k)*.13:0); const z=Math.sin(a)*3.7*radii[i]*l.s;
  return new THREE.Vector3(x,k===0?terrain(x,z):l.y+Math.sin(i*4.5+k)*.12,z);
}));
function coloredTriangles(triangles,colors,parent=world){
  const positions=[], cols=[];
  triangles.forEach((tri,i)=>{const c=new THREE.Color(colors[i%colors.length]);tri.forEach(v=>{positions.push(v.x,v.y,v.z);cols.push(c.r,c.g,c.b);});});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));g.computeVertexNormals();
  return mesh(g,material('#ffffff',{vertexColors:true,side:THREE.DoubleSide}),null,parent);
}
for(let l=0;l<layers.length-1;l++){
  const triangles=[];
  for(let i=0;i<count;i++){const j=(i+1)%count;triangles.push([ringPoints[l][i],ringPoints[l+1][i],ringPoints[l][j]],[ringPoints[l][j],ringPoints[l+1][i],ringPoints[l+1][j]]);}
  coloredTriangles(triangles,layers[l].c);
}
const topTriangles=[];
for(let i=0;i<count;i++){
  const j=(i+1)%count;const a=ringPoints[0][i],b=ringPoints[0][j];
  const c=new THREE.Vector3(a.x*.48,terrain(a.x*.48,a.z*.48),a.z*.48),d=new THREE.Vector3(b.x*.48,terrain(b.x*.48,b.z*.48),b.z*.48);
  topTriangles.push([a,b,c],[b,d,c],[c,d,new THREE.Vector3(0,terrain(0,0),0)]);
}
coloredTriangles(topTriangles,['#93ac65','#9db671','#90a964','#a6ba76','#9caf69','#8fa568']);
// Angular outcrops and tiny fragments below the island.
for(let i=0;i<15;i++){
  const a=rand(0,Math.PI*2),r=rand(.83,.98),x=Math.cos(a)*4.9*r,z=Math.sin(a)*3.45*r;
  ico([rand(.2,.5),rand(.15,.37),rand(.2,.4)],mats.stone,[x,terrain(x,z)+.03,z]);
}
for(const [x,y,z,s] of [[-2.6,-3.7,1,.36],[3.2,-3,-.9,.3],[1.4,-4.5,.5,.19],[-.9,-5.1,-.4,.22]]){
  const rock=ico([s,s*1.5,s],material('#7e8387'),[x,y,z]);rock.rotation.set(.2,.7,.5);
}

// Lighthouse: tapered ivory tower, separate masonry courses, gallery and glazed lantern.
const lighthouse = new THREE.Group(); lighthouse.position.set(-1.6,terrain(-1.6,-.8),-.8); world.add(lighthouse);
const base=cyl(.97,1.08,.22,mats.stone,[0,.05,0],lighthouse,12);
cyl(.65,.83,.23,mats.trim,[0,.25,0],lighthouse,12);
cyl(.49,.69,3.55,mats.chalk,[0,2.1,0],lighthouse,12);
for(let i=0;i<4;i++)cyl(.68-i*.047,.69-i*.047,.045,mats.trim,[0,.55+i*.77,0],lighthouse,12);
cyl(.62,.55,.14,mats.trim,[0,3.92,0],lighthouse,12);
cyl(.91,.77,.13,mats.dark,[0,4.05,0],lighthouse,12);
cyl(.88,.88,.07,mats.chalk,[0,4.12,0],lighthouse,12);
// Railing circles and fine stanchions.
for(const y of [4.22,4.61]){
  const torus=mesh(new THREE.TorusGeometry(.83,.025,5,24),mats.dark,[0,y,0],lighthouse);torus.rotation.x=Math.PI/2;
}
for(let i=0;i<12;i++){const a=i/12*Math.PI*2;rod([Math.cos(a)*.83,4.15,Math.sin(a)*.83],[Math.cos(a)*.83,4.61,Math.sin(a)*.83],.022,mats.dark,lighthouse);}
cyl(.56,.56,.12,mats.dark,[0,4.25,0],lighthouse,8);
const glassMat=material('#c7dcc9',{transparent:true,opacity:.32,roughness:.18,metalness:.1,depthWrite:false});
cyl(.54,.54,.77,glassMat,[0,4.68,0],lighthouse,8);
for(let i=0;i<8;i++){const a=i/8*Math.PI*2;rod([Math.cos(a)*.55,4.28,Math.sin(a)*.55],[Math.cos(a)*.55,5.08,Math.sin(a)*.55],.035,mats.dark,lighthouse);}
cyl(.63,.63,.1,mats.dark,[0,5.09,0],lighthouse,8);
cyl(.03,.77,.53,mats.dark,[0,5.4,0],lighthouse,8);
cyl(.025,.04,.28,mats.brass,[0,5.79,0],lighthouse,6);
ico([.07,.07,.07],mats.brass,[0,5.96,0],lighthouse);
const lampMat=material('#fff2b6',{emissive:'#ffcf69',emissiveIntensity:2.5,roughness:.4});
const lamp=cyl(.18,.18,.52,lampMat,[0,4.68,0],lighthouse,12);
for(let i=0;i<5;i++){const ring=mesh(new THREE.TorusGeometry(.22,.025,5,18),mats.brass,[0,4.43+i*.12,0],lighthouse);ring.rotation.x=Math.PI/2;}
const lanternLight=new THREE.PointLight(0xffd58a,12,6,2);lanternLight.position.set(0,4.7,0);lighthouse.add(lanternLight);
const door=box(.34,.66,.05,mats.dark,[.07,.62,.68],lighthouse);
box(.07,.1,.035,mats.brass,[.17,.62,.714],lighthouse);
for(let i=0;i<3;i++){const step=box(.58-i*.05,.1,.27,mats.trim,[.07,.08+i*.08,.99-i*.19],lighthouse);}
for(const [y,angle] of [[1.5,.35],[2.5,1.7],[3.3,.2]]){
  const r=.69-(y-.4)*.055;const group=new THREE.Group();group.position.set(Math.sin(angle)*r,y,Math.cos(angle)*r);group.rotation.y=angle;lighthouse.add(group);
  box(.24,.39,.055,mats.trim,[0,0,0],group);box(.14,.27,.06,mats.window,[0,.005,.032],group);
}
// A transparent, tapered ray rather than an opaque cone.
const beamGroup=new THREE.Group();beamGroup.position.y=4.68;lighthouse.add(beamGroup);
function makeBeam(length,spread){
  const geo=new THREE.CylinderGeometry(spread,.08,length,24,1,true);geo.translate(0,length/2,0);geo.rotateZ(-Math.PI/2);
  const pos=geo.attributes.position;const alpha=[];for(let i=0;i<pos.count;i++)alpha.push(1-Math.min(pos.getX(i)/length,1));geo.setAttribute('fade',new THREE.Float32BufferAttribute(alpha,1));
  const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{strength:{value:.12},tint:{value:new THREE.Color('#ffe4a1')}},vertexShader:'attribute float fade; varying float vFade; void main(){vFade=fade;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float vFade;uniform float strength;uniform vec3 tint;void main(){gl_FragColor=vec4(tint,pow(vFade,1.4)*strength);}' });
  const beam=mesh(geo,mat,[0,0,0],beamGroup,false);return beam;
}
const beam=makeBeam(8.5,1.25); const backBeam=makeBeam(6.8,.8);backBeam.rotation.y=Math.PI;
const spotlight=new THREE.SpotLight(0xffdda1,20,15,.2,.8,1.3);spotlight.position.set(0,4.68,0);lighthouse.add(spotlight);lighthouse.add(spotlight.target);

// Cottage with overhanging terracotta roof, individual roof seams and a welcoming porch.
const house=new THREE.Group();house.position.set(1.8,terrain(1.8,.55),.55);house.rotation.y=-.14;world.add(house);
box(2.3,.18,1.8,mats.stone,[0,.02,0],house);
box(2.05,1.35,1.6,mats.wall,[0,.77,0],house);
const gableGeo=new THREE.BufferGeometry();gableGeo.setAttribute('position',new THREE.Float32BufferAttribute([-1.025,1.445,.8,1.025,1.445,.8,0,2.23,.8,1.025,1.445,-.8,-1.025,1.445,-.8,0,2.23,-.8],3));gableGeo.computeVertexNormals();mesh(gableGeo,mats.wall,null,house);
for(const side of [-1,1]){
  const roof=box(1.43,.13,2.05,side===1?mats.roof:mats.roofLight,[side*.58,1.88,0],house);roof.rotation.z=-side*.61;
  for(let j=0;j<11;j++)rod([side*.02,2.29,-.99+j*.198],[side*1.18,1.48,-.99+j*.198],.018,mats.roofDark,house,4);
}
rod([0,2.31,-1.04],[0,2.31,1.04],.055,mats.roofDark,house,6);
box(.32,.85,.38,mats.chalk,[.61,2.15,-.44],house);box(.43,.12,.46,mats.dark,[.61,2.59,-.44],house);
box(.45,.84,.06,mats.timber,[-.25,.57,.824],house);box(.31,.33,.025,mats.window,[-.25,.77,.862],house);ico([.035,.035,.025],mats.brass,[-.1,.47,.873],house);
function windowAt(x,y,z,angle=0){const w=new THREE.Group();w.position.set(x,y,z);w.rotation.y=angle;house.add(w);box(.47,.51,.07,mats.chalk,[0,0,0],w);box(.35,.39,.08,mats.window,[0,0,.02],w);box(.04,.42,.035,mats.chalk,[0,0,.075],w);box(.38,.035,.035,mats.chalk,[0,0,.075],w);for(const s of [-1,1])box(.14,.48,.07,mats.dark,[s*.32,0,.02],w);box(.65,.09,.2,mats.timber,[0,-.3,.07],w);}
windowAt(.62,.87,.83);windowAt(1.04,.83,0,Math.PI/2);windowAt(-1.04,.83,0,-Math.PI/2);
const attic=cyl(.14,.14,.07,mats.dark,[0,1.77,.83],house,12);attic.rotation.x=Math.PI/2;
for(let i=0;i<12;i++)box(.18,.1,.55,i%3===0?mats.timber:mats.plank,[-1.06+i*.19,.11,1.13],house);
for(const x of [-1.03,1.03]){rod([x,.12,1.37],[x,.74,1.37],.037,mats.chalk,house);rod([x,.66,.88],[x,.66,1.4],.026,mats.chalk,house);}
const porchLight=new THREE.PointLight(0xffba63,0,4,2);porchLight.position.set(-.61,1.1,1);house.add(porchLight);
box(.14,.22,.14,mats.brass,[-.63,1.04,.92],house);box(.08,.12,.16,mats.window,[-.63,1.04,.94],house);
// A small garden pot and bench.
cyl(.16,.11,.23,mats.roofLight,[.9,.26,1.14],house,7);ico([.23,.2,.22],mats.leaf,[.9,.46,1.14],house);
box(.85,.08,.33,mats.plank,[3.3,.7,1.6]);for(const x of [3.0,3.59])box(.07,.35,.25,mats.dark,[x,.49,1.6]);box(.85,.26,.06,mats.plank,[3.3,.93,1.74]);

// Winding wooden boardwalk connects the landing and the lighthouse.
const curve=new THREE.CatmullRomCurve3([[2,1.6],[1.15,1.95],[.2,1.65],[-.55,1],[-1.52,.05]].map(([x,z])=>new THREE.Vector3(x,terrain(x,z)+.12,z)));
const pathPoints=curve.getSpacedPoints(40);
pathPoints.forEach((p,i)=>{
  const t=curve.getTangent(i/40);const board=box(.72,.09,.14,i%4===0?mats.timber:mats.plank,p.toArray());board.rotation.y=Math.atan2(t.x,t.z);
  if(i%5===0&&i>4&&i<33){const side=new THREE.Vector3(t.z,0,-t.x).multiplyScalar(.43);const a=p.clone().add(side);rod(a.toArray(),[a.x,a.y+.52,a.z],.028,mats.timber);}
});
for(let i=5;i<30;i+=5){const a=pathPoints[i],b=pathPoints[i+5],ta=curve.getTangent(i/40),tb=curve.getTangent((i+5)/40);rod([a.x+ta.z*.43,a.y+.48,a.z-ta.x*.43],[b.x+tb.z*.43,b.y+.48,b.z-tb.x*.43],.018,mats.timber);}
// Viewing platform on the far edge.
for(let i=0;i<10;i++)box(.22,.11,1.05,mats.plank,[2.35+i*.24,.54,-2.12]);
for(let i=0;i<5;i++){const x=2.35+i*.54;rod([x,.5,-2.62],[x,1.13,-2.62],.035,mats.timber);if(i<4)rod([x,1.07,-2.62],[x+.54,1.07,-2.62],.025,mats.timber);}
// Signpost by the fork.
rod([.35,.4,2.4],[.35,1.12,2.4],.045,mats.timber);const sign=box(.52,.19,.07,mats.plank,[.35,1.05,2.4]);sign.rotation.z=.08;

// Wind-shaped trees. Each crown moves gently around its rooted trunk.
const trees=[];
function tree(x,z,s=1){
  const g=new THREE.Group();g.position.set(x,terrain(x,z),z);g.scale.setScalar(s);world.add(g);
  rod([0,0,0],[-.12,.7,.02],.085,mats.bark,g);rod([-.12,.7,.02],[-.36,1.3,.06],.065,mats.bark,g);rod([-.36,1.3,.06],[-.7,1.87,.12],.043,mats.bark,g);
  const crown=new THREE.Group();crown.position.set(-.12,.7,.02);g.add(crown);
  for(const [a,b] of [[[-.1,.1,0],[-.7,.57,.21]],[[-.2,.4,0],[.25,.72,-.09]],[[-.3,.6,.05],[-.64,1.05,.15]]])rod(a,b,.035,mats.bark,crown);
  [[-.68,.65,.12,.62,.37,.45],[-.14,.91,-.04,.72,.4,.52],[-.51,1.29,.13,.64,.38,.45],[-.95,.92,.17,.53,.3,.39],[.22,.65,-.11,.43,.3,.36]].forEach((p,i)=>{const leaf=ico(p.slice(3),[mats.leaf,mats.leafLight,mats.leafDark][i%3],p.slice(0,3),crown);leaf.rotation.y=rand(0,4);});
  trees.push({crown,phase:rand(0,6),base:.02});
}
tree(-3.65,-.8,.9);tree(-3.02,-2.12,.8);tree(.55,-2.6,1.1);tree(3.85,-.55,.91);tree(4.07,1.05,.57);tree(-.7,2.65,.48);
// Instanced grass blades sway in the vertex shader without hundreds of draw calls.
const grassGeo=new THREE.BufferGeometry();grassGeo.setAttribute('position',new THREE.Float32BufferAttribute([-.035,0,0,.035,0,0,0,.24,.035],3));grassGeo.computeVertexNormals();
const grassMat=material('#748b46',{side:THREE.DoubleSide,emissive:'#647d39',emissiveIntensity:.18});const windUniform={value:0};
grassMat.onBeforeCompile=shader=>{shader.uniforms.windTime=windUniform;shader.vertexShader='uniform float windTime;\n'+shader.vertexShader;shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.x += sin(windTime * 1.6 + instanceMatrix[3].x * 2.0 + instanceMatrix[3].z) * position.y * .25;');};
const grassCount=530;const grass=new THREE.InstancedMesh(grassGeo,grassMat,grassCount);world.add(grass);const dummy=new THREE.Object3D();
for(let i=0;i<grassCount;i++){
  let x,z;do{x=rand(-4.5,4.5);z=rand(-3.1,3.1);}while(x*x/21+z*z/10>1||(x+1.6)**2+(z+.8)**2<1.1||(Math.abs(x-1.8)<1.35&&Math.abs(z-.55)<1.4));
  dummy.position.set(x,terrain(x,z)+.015,z);dummy.rotation.set(0,rand(0,6.28),rand(-.2,.2));dummy.scale.setScalar(rand(.5,1.4));dummy.updateMatrix();grass.setMatrixAt(i,dummy.matrix);grass.setColorAt(i,new THREE.Color(['#718d49','#819c52','#afbc6b'][i%3]));
}
for(let i=0;i<30;i++){
  const x=rand(-.65,2.6),z=rand(2.1,2.8),y=terrain(x,z);rod([x,y,z],[x,y+.12,z],.01,mats.stalk,world,4);ico([.045,.035,.045],i%4===0?mats.roofLight:mats.flower,[x,y+.15,z]);
}
// A small spring spills over the lip into a narrow animated fall.
const pool=mesh(new THREE.CircleGeometry(.66,16),mats.water,[-2.7,terrain(-2.7,2)+.025,2]);pool.rotation.x=-Math.PI/2;pool.scale.set(.73,1.42,1);
const riverPoints=[[-2.7,.5,2],[-2.75,.49,2.5],[-2.8,.44,3.1]];
for(let i=0;i<2;i++) { const a=new THREE.Vector3(...riverPoints[i]),b=new THREE.Vector3(...riverPoints[i+1]);const r=box(.43,.045,a.distanceTo(b),mats.water,a.clone().add(b).multiplyScalar(.5).toArray());r.rotation.y=Math.atan2(b.x-a.x,b.z-a.z); }
for(let i=0;i<10;i++){const a=i/10*Math.PI*2;ico([.12,.07,.1],mats.stone,[-2.7+Math.cos(a)*.5,.47,2+Math.sin(a)*.7]);}
const fallGeo=new THREE.PlaneGeometry(.45,4.65,4,25);const fallOriginal=fallGeo.attributes.position.array.slice();
const fall=mesh(fallGeo,material('#92d6d4',{transparent:true,opacity:.83,side:THREE.DoubleSide,roughness:.3,emissive:'#519caa',emissiveIntensity:.15}),[-2.8,-1.88,3.19]);fall.rotation.y=-.13;
const waterStreaks=[];
for(let i=0;i<25;i++){const streak=box(rand(.015,.043),rand(.12,.52),.012,mats.foam,[-2.8+rand(-.2,.2),rand(-4.1,.4),3.23]);streak.userData={offset:random(),speed:rand(.75,1.3)};waterStreaks.push(streak);streak.castShadow=false;}
const drops=[];
for(let i=0;i<20;i++){const p=ico([.025,.06,.025],mats.foam,[-2.8,-4,3.3]);p.castShadow=false;p.userData={phase:random(),x:rand(-.36,.36),z:rand(-.1,.35)};drops.push(p);}

// Clouds frame the underside; the front remains open so the rock layers read clearly.
const clouds=[];
function cloud(x,y,z,s,phase){
  const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);world.add(g);
  [[0,0,0,1.3,.62,.8],[-1,.03,.1,.9,.53,.73],[.9,.02,.05,.96,.59,.73],[-.2,.38,-.08,.9,.65,.78],[.58,.3,-.12,.7,.53,.65]].forEach(p=>{const m=ico(p.slice(3),mats.cloud,p.slice(0,3),g);m.castShadow=false;m.receiveShadow=false;});
  clouds.push({g,x,y,phase,s});
}
cloud(-4.7,-3.3,-.9,1.35,0);cloud(4.2,-3.3,-1.3,1.55,1.6);cloud(.5,-4.6,-3.5,1.9,2.8);cloud(-1.7,-5.1,1.1,1.1,4);cloud(3.45,-4.6,2.15,1.2,5.8);cloud(-5.7,-1.2,-5.3,.82,1.1);cloud(6.5,-.8,-3.7,.75,3.2);cloud(-2.9,-4.25,3.45,.48,5.1);
// Wisps from the chimney.
const smoke=[];const smokeMat=material('#f1e9d6',{transparent:true,opacity:.45,depthWrite:false});
for(let i=0;i<6;i++){const m=ico([.13,.13,.13],smokeMat,[0,0,0]);m.castShadow=false;smoke.push(m);}

// A small flock, with articulated wings and slightly different orbits.
const birds=[];
const wingGeo=new THREE.BufferGeometry();wingGeo.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,.3,.035,.055,.67,-.055,.14,.3,.035,.055,.52,.015,.16,.67,-.055,.14],3));wingGeo.computeVertexNormals();
const birdMat=material('#faf6e6',{side:THREE.DoubleSide});
for(let i=0;i<4;i++){
  const g=new THREE.Group();world.add(g);ico([.065,.065,.22],birdMat,[0,0,0],g);ico([.047,.047,.07],mats.brass,[0,0,-.22],g);
  const right=mesh(wingGeo,birdMat,[.03,0,0],g);const left=mesh(wingGeo,birdMat,[-.03,0,0],g);left.scale.x=-1;
  g.scale.setScalar(.65+i*.07);birds.push({g,right,left,offset:i*1.6,radius:6.5+i*.4,height:2+i*.67});
}
// Stars are real points in the scene, softly revealed by the night transition.
const starPos=[];for(let i=0;i<380;i++){const a=rand(0,Math.PI*2),b=rand(.12,Math.PI*.72),r=rand(38,60);starPos.push(Math.cos(a)*Math.sin(b)*r,Math.cos(b)*r+10,Math.sin(a)*Math.sin(b)*r);}
const starGeo=new THREE.BufferGeometry();starGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPos,3));
const starMat=new THREE.PointsMaterial({color:'#fff2ce',size:.115,transparent:true,opacity:0,depthWrite:false,sizeAttenuation:true});const stars=new THREE.Points(starGeo,starMat);scene.add(stars);

// UI, interpolation and accessible alternatives to direct scene picking.
let currentMode=settings.mode,lightOn=settings.lightOn,paused=reducedMotion,tour=false,animationTime=0,windTime=0,lastTime=0,cameraMove=null;
const themes={
  day:{hemi:'#e9f8ff',ground:'#637455',sun:'#fff3d5',cloud:'#f8f8e9',sunPower:4.1,hemiPower:2.6,fillPower:1.15,exposure:1.22,stars:0,beam:.095,window:.15,weather:'晴空 · 白昼',time:'14:30',caption:'云层之上，一切刚刚好',mood:'日光正好，海风很轻。',icon:'sun'},
  dusk:{hemi:'#f1c7bd',ground:'#5f5169',sun:'#ffae65',cloud:'#edc2b7',sunPower:3.2,hemiPower:1.8,fillPower:.95,exposure:1.12,stars:.05,beam:.19,window:1.2,weather:'晚风 · 黄昏',time:'18:40',caption:'把今天，轻轻交给晚霞',mood:'晚霞停靠，灯火初上。',icon:'dusk'},
  night:{hemi:'#8aafdc',ground:'#293449',sun:'#a9c9ff',cloud:'#697f9d',sunPower:1.55,hemiPower:1.15,fillPower:.65,exposure:.92,stars:1,beam:.3,window:2.1,weather:'星河 · 静夜',time:'23:15',caption:'星星很远，灯光很近',mood:'星河无声，总有一盏灯。',icon:'moon'},
};
let themeBlend={...themes.day};const targetColors={};
function setMode(mode){
  if(!themes[mode])return;currentMode=mode;document.body.dataset.time=mode;
  document.querySelectorAll('.time-button').forEach(b=>{const yes=b.dataset.mode===mode;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',String(yes));});
  const t=themes[mode];$('weather-name').textContent=t.weather;$('scene-clock').textContent=t.time;$('weather-caption').textContent=t.caption;$('mood').textContent=t.mood;$('weather-icon').setAttribute('href',`#i-${t.icon}`);
  ['hemi','ground','sun','cloud'].forEach(k=>targetColors[k]=new THREE.Color(t[k]));
  settings.mode=mode;savePreferences();
}
setMode(settings.mode);document.querySelectorAll('.time-button').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));
let toastTimer;function toast(text){$('toast').textContent=text;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2600);}
function updateLightUI(){$('light-status').textContent=lightOn?'灯光已亮':'灯光已熄';$('light-toggle').classList.toggle('selected',lightOn);$('light-toggle').setAttribute('aria-pressed',String(lightOn));$('light-toggle').setAttribute('aria-label',lightOn?'关闭灯塔灯光':'开启灯塔灯光');}
function toggleLight(){lightOn=!lightOn;settings.lightOn=lightOn;savePreferences();updateLightUI();toast(lightOn?'灯亮了，愿归途都有方向。':'灯光已熄，让星空陪你片刻。');}
updateLightUI();
['light-toggle','lighthouse-hotspot'].forEach(id=>$(id).addEventListener('click',toggleLight));
function setTour(value){tour=value;controls.autoRotate=value&&!paused;$('tour-state').textContent=value?'暂停':'开启';$('explore').setAttribute('aria-pressed',String(value));}
function moveCamera(position,target){setTour(false);cameraMove={from:camera.position.clone(),to:position.clone(),startTarget:controls.target.clone(),target:target.clone(),progress:0};}
function focusHouse(){moveCamera(new THREE.Vector3(7.8,5.2,9.3),new THREE.Vector3(1.6,1.15,.6));toast('风栖小屋 · 用木头、晚风和一点温暖筑成');}
function resetCamera(){moveCamera(initialPosition,initialTarget);toast('回到云端，看看整座小岛。');}
['house-hotspot','focus-house'].forEach(id=>$(id).addEventListener('click',focusHouse));$('reset').addEventListener('click',resetCamera);
$('explore').addEventListener('click',()=>{setTour(!tour);toast(tour?'慢慢转一圈，把日常留在云下。':'漫游已暂停，可自由拖动视角。');});
controls.addEventListener('start',()=>{cameraMove=null;setTour(false);});
function updatePauseUI(){$('pause').setAttribute('aria-pressed',String(paused));$('pause').setAttribute('aria-label',paused?'继续动画':'暂停动画');$('pause-icon').setAttribute('href',paused?'#i-play':'#i-pause');controls.autoRotate=tour&&!paused;}
function togglePause(){paused=!paused;updatePauseUI();toast(paused?'留住这一刻。':'风又开始轻轻地吹。');}updatePauseUI();$('pause').addEventListener('click',togglePause);
$('fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{toast('当前浏览器不支持全屏，请使用 F11。');}});
document.addEventListener('fullscreenchange',()=>{$('fullscreen').setAttribute('aria-label',document.fullscreenElement?'退出全屏':'进入全屏');});
// A tucked-away customization panel keeps the island itself uncluttered.
const palettes={terracotta:['#ba5142','#d06a50','#944139'],sage:['#6f8d73','#91aa85','#486858'],slate:['#617d99','#87a0b7','#40556c']};
function applySettings(){
  $('cloud-amount').value=settings.cloud;$('cloud-value').value=`${settings.cloud}%`;
  $('wind-strength').value=settings.wind;$('wind-value').value=settings.wind===0?'无风':settings.wind<30?'轻风':settings.wind<65?'微风':'劲风';
  $('beam-strength').value=settings.beam;$('beam-value').value=`${settings.beam}%`;
  const colors=palettes[settings.roof];[mats.roof,mats.roofLight,mats.roofDark].forEach((m,i)=>m.color.set(colors[i]));
  document.querySelectorAll('[data-roof]').forEach(b=>{const active=b.dataset.roof===settings.roof;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));});
  $('show-labels').checked=settings.labels;document.body.classList.toggle('no-labels',!settings.labels);
}
for(const [id,key] of [['cloud-amount','cloud'],['wind-strength','wind'],['beam-strength','beam']])$(id).addEventListener('input',e=>{settings[key]=Number(e.target.value);applySettings();savePreferences();});
document.querySelectorAll('[data-roof]').forEach(b=>b.addEventListener('click',()=>{settings.roof=b.dataset.roof;applySettings();savePreferences();}));
$('show-labels').addEventListener('change',e=>{settings.labels=e.target.checked;applySettings();savePreferences();});
function setPanel(open){$('settings-panel').hidden=!open;$('settings-toggle').setAttribute('aria-expanded',String(open));$('settings-toggle').setAttribute('aria-label',open?'关闭岛屿定制':'打开岛屿定制');if(open)$('settings-close').focus();}
$('settings-toggle').addEventListener('click',()=>setPanel($('settings-panel').hidden));$('settings-close').addEventListener('click',()=>{setPanel(false);$('settings-toggle').focus();});
document.addEventListener('pointerdown',e=>{if(!$('settings-panel').hidden&&!e.target.closest('#settings-panel,#settings-toggle'))setPanel(false);});
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{
  if(b.dataset.view==='island')resetCamera();
  if(b.dataset.view==='lighthouse')moveCamera(new THREE.Vector3(5.8,7.2,8.8),new THREE.Vector3(-1.6,3.2,-.8));
  if(b.dataset.view==='waterfall')moveCamera(new THREE.Vector3(-8.5,2,11.8),new THREE.Vector3(-2.35,-.8,2.3));
  setPanel(false);$('stage').focus();
}));
$('restore-settings').addEventListener('click',()=>{settings={...DEFAULT_SETTINGS};lightOn=true;setMode('day');applySettings();updateLightUI();savePreferences();toast('云岛已恢复最初的模样。');});
let zen=false;function setZen(value){zen=value;setPanel(false);document.body.classList.toggle('zen',zen);$('zen-exit').hidden=!zen;if(zen){$('zen-exit').focus();toast('沉浸模式 · 按 Esc 显示界面');}else $('zen-toggle').focus();resize();}
$('zen-toggle').addEventListener('click',()=>setZen(true));$('zen-exit').addEventListener('click',()=>setZen(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(zen)setZen(false);else if(!$('settings-panel').hidden){setPanel(false);$('settings-toggle').focus();}}if(e.key.toLowerCase()==='z'&&!e.target.closest('input,textarea,select'))setZen(!zen);});
if(/^https?:$/.test(location.protocol)&&/\/works\/cloud-lighthouse\//.test(location.pathname))$('back-to-misc').hidden=false;
applySettings();
// Audio is locally synthesized, starts only after an explicit click.
let audioContext,masterGain,soundOn=false;
$('sound').addEventListener('click',async()=>{
  try{
    if(!audioContext){
      audioContext=new (window.AudioContext||window.webkitAudioContext)();masterGain=audioContext.createGain();masterGain.gain.value=0;masterGain.connect(audioContext.destination);
      const buffer=audioContext.createBuffer(1,audioContext.sampleRate*5,audioContext.sampleRate);const data=buffer.getChannelData(0);let previous=0;
      for(let i=0;i<data.length;i++){const white=Math.random()*2-1;previous=(previous+.02*white)/1.02;data[i]=previous*3.5;}
      const source=audioContext.createBufferSource();source.buffer=buffer;source.loop=true;const filter=audioContext.createBiquadFilter();filter.type='lowpass';filter.frequency.value=1100;source.connect(filter);filter.connect(masterGain);source.start();
      const lfo=audioContext.createOscillator();lfo.frequency.value=.12;const lfoGain=audioContext.createGain();lfoGain.gain.value=220;lfo.connect(lfoGain);lfoGain.connect(filter.frequency);lfo.start();
    }
    await audioContext.resume();soundOn=!soundOn;masterGain.gain.setTargetAtTime(soundOn?.22:0,audioContext.currentTime,.6);$('sound').setAttribute('aria-pressed',String(soundOn));$('sound').setAttribute('aria-label',soundOn?'关闭环境音':'开启环境音');$('sound').classList.toggle('selected',soundOn);$('sound').querySelector('.off-slash').hidden=soundOn;toast(soundOn?'听，云间的风与水。':'环境音已关闭。');
  }catch{toast('当前浏览器暂不支持环境音。');}
});
$('capture').addEventListener('click',()=>{
  renderer.render(scene,camera);const canvas=document.createElement('canvas');canvas.width=renderer.domElement.width;canvas.height=renderer.domElement.height;const ctx=canvas.getContext('2d');ctx.fillStyle=getComputedStyle(document.body).backgroundColor;ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(renderer.domElement,0,0);ctx.fillStyle=getComputedStyle(document.body).color;ctx.font=`${Math.max(18,canvas.width*.015)}px serif`;ctx.fillText('云上灯塔 · CLOUD ISLE',canvas.width*.04,canvas.height*.94);
  canvas.toBlob(blob=>{if(!blob){toast('图片暂时无法保存，请重试。');return;}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`云上灯塔-${{day:'白昼',dusk:'黄昏',night:'星夜'}[currentMode]}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);toast('这一刻，已存成明信片。');},'image/png');
});
// Raycasting distinguishes a click from an orbit gesture and respects occlusion.
const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();let pointerStart=null;
function pick(event){const rect=renderer.domElement.getBoundingClientRect();pointer.set((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1);raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(world.children,true).find(h=>h.object.material?.transparent!==true);if(!hit)return null;let obj=hit.object;while(obj){if(obj===lighthouse)return 'lighthouse';if(obj===house)return 'house';obj=obj.parent;}return null;}
renderer.domElement.addEventListener('pointerdown',e=>{pointerStart={x:e.clientX,y:e.clientY,time:performance.now()};});
renderer.domElement.addEventListener('pointerup',e=>{if(pointerStart&&Math.hypot(e.clientX-pointerStart.x,e.clientY-pointerStart.y)<6&&performance.now()-pointerStart.time<500){const object=pick(e);if(object==='lighthouse')toggleLight();if(object==='house')focusHouse();}pointerStart=null;});
renderer.domElement.addEventListener('pointermove',e=>{if(!pointerStart)renderer.domElement.style.cursor=pick(e)?'pointer':'grab';});
renderer.domElement.addEventListener('pointercancel',()=>{pointerStart=null;});
document.addEventListener('keydown',e=>{if(e.target.closest('button,a,input,textarea,select'))return;const key=e.key.toLowerCase();if(key==='l')toggleLight();if(key==='h')focusHouse();if(key==='r')resetCamera();if(key==='1')setMode('day');if(key==='2')setMode('dusk');if(key==='3')setMode('night');if(key===' '){e.preventDefault();togglePause();}if(['arrowleft','arrowright','arrowup','arrowdown','+','=','-'].includes(key)){e.preventDefault();cameraMove=null;setTour(false);const offset=camera.position.clone().sub(controls.target);const spherical=new THREE.Spherical().setFromVector3(offset);if(key==='arrowleft')spherical.theta-=.1;if(key==='arrowright')spherical.theta+=.1;if(key==='arrowup')spherical.phi=Math.max(controls.minPolarAngle,spherical.phi-.1);if(key==='arrowdown')spherical.phi=Math.min(controls.maxPolarAngle,spherical.phi+.1);if(key==='+'||key==='=')spherical.radius=Math.max(controls.minDistance,spherical.radius*.92);if(key==='-')spherical.radius=Math.min(controls.maxDistance,spherical.radius*1.08);camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(spherical));controls.update();}});
function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.fov=innerWidth<=760?45:Math.max(37,THREE.MathUtils.radToDeg(2*Math.atan(Math.tan(THREE.MathUtils.degToRad(37/2))*1.13/camera.aspect)));camera.updateProjectionMatrix();}
new ResizeObserver(resize).observe(stage);resize();
const projected=new THREE.Vector3();const labelRay=new THREE.Raycaster();
function placeLabel(element,point,owner){
  const worldPoint=point.clone();projected.copy(worldPoint).project(camera);const rect=stage.getBoundingClientRect();
  const distance=camera.position.distanceTo(worldPoint);labelRay.set(camera.position,worldPoint.clone().sub(camera.position).normalize());const occluder=labelRay.intersectObjects([lighthouse,house],true).find(h=>h.distance<distance-.45&&h.object.material?.transparent!==true);
  const visible=projected.z<1&&projected.z>-1&&Math.abs(projected.x)<.9&&Math.abs(projected.y)<.88&&!occluder;
  element.style.opacity=visible?'1':'0';element.style.visibility=visible?'visible':'hidden';element.style.left=`${rect.left+(projected.x*.5+.5)*rect.width}px`;element.style.top=`${rect.top+(-projected.y*.5+.5)*rect.height}px`;
}
const lightLabelPoint=new THREE.Vector3(-1.6,7.05,-.8),houseLabelPoint=new THREE.Vector3(3.3,2.6,1.4);
function animate(time){
  const dt=Math.min((time-lastTime)/1000,.05);lastTime=time;if(!paused&&!document.hidden){animationTime+=dt;windTime+=dt*settings.wind/40;}const t=animationTime,w=windTime;
  if(cameraMove){const m=cameraMove;m.progress=Math.min(m.progress+dt/(reducedMotion?.05:1.65),1);const e=m.progress<.5?4*m.progress**3:1-(-2*m.progress+2)**3/2;camera.position.lerpVectors(m.from,m.to,e);controls.target.lerpVectors(m.startTarget,m.target,e);if(m.progress===1)cameraMove=null;}
  controls.update(dt);
  const k=1-Math.exp(-dt*2.6),target=themes[currentMode];
  ['sunPower','hemiPower','fillPower','exposure','stars','beam','window'].forEach(key=>themeBlend[key]+=(target[key]-themeBlend[key])*k);
  hemi.color.lerp(targetColors.hemi,k);hemi.groundColor.lerp(targetColors.ground,k);sun.color.lerp(targetColors.sun,k);mats.cloud.color.lerp(targetColors.cloud,k);
  sun.intensity=themeBlend.sunPower;hemi.intensity=themeBlend.hemiPower;fill.intensity=themeBlend.fillPower;renderer.toneMappingExposure=themeBlend.exposure;
  starMat.opacity=themeBlend.stars*(.86+Math.sin(t*.35)*.14);mats.window.emissiveIntensity=themeBlend.window;porchLight.intensity=themeBlend.window*1.5;
  lampMat.emissiveIntensity+=( (lightOn?2.5:.02)-lampMat.emissiveIntensity)*k;lanternLight.intensity=lightOn?(2+themeBlend.window*4):0;spotlight.intensity=lightOn?themeBlend.window*14:0;
  beam.material.uniforms.strength.value=lightOn?themeBlend.beam*settings.beam/70:0;backBeam.material.uniforms.strength.value=lightOn?themeBlend.beam*.45*settings.beam/70:0;
  beamGroup.rotation.y=t*.22;spotlight.target.position.set(Math.cos(t*.22)*9,4.4,-Math.sin(t*.22)*9);
  windUniform.value=w;trees.forEach(({crown,phase})=>{crown.rotation.z=.025+Math.sin(w*1.3+phase)*.035*settings.wind/40;crown.rotation.x=Math.sin(w*.9+phase)*.018*settings.wind/40;});
  const positions=fallGeo.attributes.position;for(let i=0;i<positions.count;i++){const y=fallOriginal[i*3+1],factor=(2.325-y)/4.65;positions.setX(i,fallOriginal[i*3]+Math.sin(t*3.3-y*2.2)*.023*factor);positions.setZ(i,Math.sin(t*4+y*2.8)*.025+.3*factor*factor);}positions.needsUpdate=true;
  waterStreaks.forEach(m=>{const f=(t*.45*m.userData.speed+m.userData.offset)%1;m.position.y=.4-f*4.5;m.position.z=3.24+.29*f*f;});
  drops.forEach(m=>{const f=(t*.6+m.userData.phase)%1;m.position.set(-2.8+m.userData.x*f,-3.85-f*.8,3.4+m.userData.z*f);const s=.5+f*.8;m.scale.set(.025*s,.06*s,.025*s);});
  clouds.forEach(({g,x,y,phase,s})=>{g.position.x=x+Math.sin(w*.13+phase)*.18;g.position.y=y+Math.sin(w*.21+phase)*.09;const targetScale=settings.cloud===0?.001:s*(.4+settings.cloud/100);g.scale.lerp(new THREE.Vector3(targetScale,targetScale,targetScale),k);g.visible=g.scale.x>.01;});
  smoke.forEach((m,i)=>{const f=(t*.1+i/6)%1;m.position.set(2.45-f*.8,3.1+f*1.8,.03+f*.15);m.scale.setScalar(.08+f*.25);m.visible=f<.93;});
  birds.forEach((b,i)=>{const a=t*(.12+i*.012)+b.offset;b.g.position.set(Math.cos(a)*b.radius,b.height+Math.sin(a*2)*.32,Math.sin(a)*b.radius*.65);b.g.rotation.y=-a;b.g.rotation.z=Math.sin(a)*.12;const flap=Math.sin(t*(3.5+i*.2)+i)*.28;b.right.rotation.z=flap;b.left.rotation.z=-flap;});
  placeLabel($('lighthouse-label'),lightLabelPoint,lighthouse);placeLabel($('house-label'),houseLabelPoint,house);
  $('compass-arrow').setAttribute('transform',`rotate(${-THREE.MathUtils.radToDeg(controls.getAzimuthalAngle())} 36 36)`);
  renderer.render(scene,camera);
}
renderer.setAnimationLoop(animate);
requestAnimationFrame(()=>{document.body.dataset.ready='true';$('loading').style.opacity='0';setTimeout(()=>$('loading').hidden=true,800);});
document.addEventListener('visibilitychange',()=>{if(audioContext){if(document.hidden)audioContext.suspend();else if(soundOn)audioContext.resume();}});
renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();renderer.setAnimationLoop(null);$('error').hidden=false;$('error').querySelector('h2').textContent='画面暂时休息了';$('error').querySelector('p').textContent='图形上下文已中断，请点击重新载入。';});
