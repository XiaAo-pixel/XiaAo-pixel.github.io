import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const $ = (s) => document.querySelector(s);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* 时间与夜色的本地化：0 为正午，1 为午夜；映射到场景的夜色滑块。
   21:40 左右约 0.70，18:00 约 0.45，正午约 0.15。 */
const pad2 = (n) => String(n).padStart(2, '0');
const localNight = (date = new Date()) => {
  const h = date.getHours() + date.getMinutes() / 60;
  const factor = .5 - .5 * Math.cos((h - 12) / 24 * Math.PI * 2);
  return .15 + .60 * factor;
};
const nightLabel = (v) => v < .3 ? '薄暮微蓝' : v < .7 ? '蓝调夜色' : '静谧深夜';
let seed = 8471;
const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const range = (a,b) => a + random() * (b-a);
const scene = new THREE.Scene();
scene.background = new THREE.Color('#243b4c');
scene.fog = new THREE.FogExp2('#243b4c', .0125);
let renderer;
try {
  renderer = new THREE.WebGLRenderer({canvas:$('#scene'),antialias:true,powerPreference:'high-performance'});
} catch (error) {
  $('#loading').style.display='none'; $('#error').hidden=false; throw error;
}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.08;
const camera=new THREE.PerspectiveCamera(39,innerWidth/innerHeight,.15,240);
const controls=new OrbitControls(camera,renderer.domElement);
controls.enableDamping=true; controls.dampingFactor=.045;
controls.enablePan=false; controls.minDistance=4; controls.maxDistance=61;
controls.maxPolarAngle=Math.PI*.477; controls.minPolarAngle=.17;
controls.rotateSpeed=.38; controls.zoomSpeed=.65;
const renderTarget=new THREE.WebGLRenderTarget(innerWidth,innerHeight,{type:THREE.HalfFloatType,samples:4});
const composer=new EffectComposer(renderer,renderTarget);
composer.addPass(new RenderPass(scene,camera));
const bloom=new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),.24,.65,1.1);
composer.addPass(bloom);composer.addPass(new OutputPass());

const hemi=new THREE.HemisphereLight('#bdddf6','#293a49',1.65);scene.add(hemi);
const moonLight=new THREE.DirectionalLight('#b4d3ed',2.15);moonLight.position.set(-15,30,12);
moonLight.castShadow=true;moonLight.shadow.mapSize.set(2048,2048);
Object.assign(moonLight.shadow.camera,{left:-28,right:28,top:24,bottom:-24,near:1,far:90});
moonLight.shadow.bias=-.0005;moonLight.shadow.normalBias=.06;moonLight.shadow.radius=3;scene.add(moonLight);
const warmLights=[];
function warmLight(x,y,z,power=22,distance=7){const l=new THREE.PointLight('#ffad53',power*.66,distance,2);l.position.set(x,y,z);scene.add(l);warmLights.push(l);return l;}

const mat=(color,roughness=.85,extra={})=>new THREE.MeshStandardMaterial({color,roughness,...extra});
const snow=mat('#d2e1e8',.96), snowBright=mat('#e1eaf0',.95), edgeSnow=mat('#bbccd6',.98);
const wood=mat('#634535'), darkWood=mat('#302c29'), timber=mat('#493729'), iron=mat('#25323a',.47,{metalness:.65});
const brass=mat('#aa8852',.48,{metalness:.55}), stone=mat('#57636a'), railMat=mat('#72818a',.3,{metalness:.8});
const glow=mat('#f1be6d',.45,{emissive:'#ff9f3c',emissiveIntensity:2.7});
const boxGeo=new THREE.BoxGeometry(1,1,1), sphereGeo=new THREE.SphereGeometry(1,12,8);
function mesh(geometry,material,x=0,y=0,z=0,parent=scene){const o=new THREE.Mesh(geometry,material);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
function box(w,h,d,material,x,y,z,parent=scene){const o=mesh(boxGeo,material,x,y,z,parent);o.scale.set(w,h,d);return o;}
function rounded(w,h,d,r,material,x,y,z,parent=scene){return mesh(new RoundedBoxGeometry(w,h,d,3,r),material,x,y,z,parent);}
function sphere(x,y,z,sx,sy,sz,material=snow,parent=scene){const o=mesh(sphereGeo,material,x,y,z,parent);o.scale.set(sx,sy,sz);return o;}
function cylinder(r1,r2,h,material,x,y,z,parent=scene,n=12){return mesh(new THREE.CylinderGeometry(r1,r2,h,n),material,x,y,z,parent);}
function canvasTexture(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
const haloTexture=canvasTexture(128,128,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,215,149,.8)');g.addColorStop(.18,'rgba(255,188,91,.4)');g.addColorStop(.5,'rgba(255,168,70,.1)');g.addColorStop(1,'rgba(255,160,80,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});
function halo(x,y,z,size=2.3,parent=scene,opacity=.45){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:haloTexture,color:'#ffc889',transparent:true,opacity,depthWrite:false,blending:THREE.AdditiveBlending}));s.position.set(x,y,z);s.scale.setScalar(size);parent.add(s);return s;}
function pool(x,z,sx,sz,y=.63,opacity=.45){const o=mesh(new THREE.PlaneGeometry(sx,sz),new THREE.MeshBasicMaterial({map:haloTexture,color:'#f6bd70',transparent:true,opacity,depthWrite:false,blending:THREE.AdditiveBlending}),x,y,z);o.rotation.x=-Math.PI/2;o.castShadow=false;return o;}

// A continuous snowfield keeps the scene open and quiet at the horizon.
const groundGeo=new THREE.PlaneGeometry(220,200,100,90);groundGeo.rotateX(-Math.PI/2);
const groundPos=groundGeo.attributes.position;
for(let i=0;i<groundPos.count;i++){const x=groundPos.getX(i),z=groundPos.getZ(i);const dist=Math.max(0,Math.abs(z)-12);groundPos.setY(i,-.18+Math.sin(x*.09)*Math.cos(z*.11)*Math.min(dist*.12,2.1)+Math.sin(z*.05)*dist*.018);}
groundGeo.computeVertexNormals();mesh(groundGeo,snow,0,-.02,0).castShadow=false;

// Distant, irregular ridgelines, layered in the blue-grey night mist.
function mountainRidge(z,base,phase,color){const shape=new THREE.Shape();shape.moveTo(-160,-8);for(let x=-160;x<=160;x+=3){const height=base+Math.sin(x*.048+phase)*6+Math.sin(x*.11+phase*2)*3+Math.sin(x*.28)*1.1+random()*1.3;shape.lineTo(x,height);}shape.lineTo(160,-8);shape.closePath();const ridge=mesh(new THREE.ShapeGeometry(shape),mat(color,1,{side:THREE.DoubleSide}),0,0,z);ridge.castShadow=false;ridge.receiveShadow=false;}
mountainRidge(-103,24,.8,'#526b80');mountainRidge(-78,18,2.4,'#3c566a');mountainRidge(-60,12,.2,'#2b4557');

// Tiny stars are deliberately sparse; the sky remains a generous negative space.
const starPositions=[];for(let i=0;i<95;i++){starPositions.push(range(-110,110),range(35,95),range(-125,-70));}
const starsGeo=new THREE.BufferGeometry();starsGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPositions,3));
const stars=new THREE.Points(starsGeo,new THREE.PointsMaterial({color:'#c5d9e6',size:.13,transparent:true,opacity:.4,depthWrite:false}));scene.add(stars);

// Short stone platform with layered snow lips and individual coping blocks.
rounded(22,.7,6.6,.13,stone,0,.12,.1);
rounded(22.2,.23,6.75,.12,snowBright,0,.57,.1);
for(let x=-10.6;x<11;x+=1.1){box(1.02,.16,.3,edgeSnow,x,.38,3.48);box(.38,.018,.10,mat('#c3b78d'),x,.701,3.20);}
for(let i=0;i<38;i++){const x=range(-11,11);sphere(x,.56,3.4,range(.3,.8),range(.07,.14),range(.1,.23),snowBright);}
for(let i=0;i<3;i++)rounded(3.0,.24,1.1,.09,edgeSnow,-8.5,.13+i*.18,4.4-i*.55);

// Wooden station house, built plank by plank.
box(8.94,3.4,4.18,wood,-.7,2.3,-2.0);
const boards=Array.from({length:6},()=>mat(new THREE.Color().setHSL(.062,range(.2,.31),range(.21,.28))));
for(let i=0;i<18;i++){box(9.06,.165,4.34,boards[i%6],-.7,.76+i*.18,-2.0);}
for(const x of [-5.2,3.8])for(const z of [.2,-4.2])box(.19,3.5,.19,darkWood,x,2.38,z);
box(9.3,.22,4.55,darkWood,-.7,3.97,-2);
// Solid timber gables close both ends below the steep pitched roof.
const triangle=new THREE.Shape();triangle.moveTo(-2.3,0);triangle.lineTo(0,1.65);triangle.lineTo(2.3,0);triangle.closePath();
for(const x of [-5.22,3.82]){const end=mesh(new THREE.ExtrudeGeometry(triangle,{depth:.12,bevelEnabled:false}),wood,x,4,-2);end.rotation.y=Math.PI/2;}
const slope=Math.atan2(1.7,2.65), roofLength=Math.hypot(1.7,2.65);
for(const sign of [-1,1]){
 const r=rounded(10.35,.22,roofLength+.15,.06,darkWood,-.7,4.82,-2+sign*1.325);r.rotation.x=sign*slope;
 const s=rounded(10.55,.39,roofLength+.28,.17,snowBright,-.7,5.04,-2+sign*1.325);s.rotation.x=sign*slope;
 for(let i=0;i<24;i++)sphere(-5.75+i*.44,4.15,-2+sign*2.75,range(.23,.39),range(.1,.18),range(.12,.22),snowBright);
}
rounded(10.4,.33,.45,.16,snowBright,-.7,5.92,-2);
// An unhurried chimney, capped in snow.
const brick=mat('#655951');box(.83,1.9,.78,brick,1.7,5.68,-2.9);
for(let i=0;i<7;i++)box(.85,.025,.8,darkWood,1.7,4.9+i*.24,-2.9);
box(1.06,.18,1.0,stone,1.7,6.66,-2.9);rounded(1.1,.2,1.03,.08,snowBright,1.7,6.82,-2.9);box(.58,.025,.52,darkWood,1.7,6.93,-2.9);

// Painted interior textures include curtains and a softly lit reading corner.
const windowTexture=canvasTexture(256,256,(c,w,h)=>{
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#e7a854');g.addColorStop(.55,'#ffcf7c');g.addColorStop(1,'#aa642e');c.fillStyle=g;c.fillRect(0,0,w,h);
 c.fillStyle='#805332';c.fillRect(0,196,w,60);c.fillStyle='#ba8145';c.fillRect(12,35,43,152);c.fillRect(204,35,43,152);
 c.fillStyle='#62472e';c.fillRect(135,166,90,9);c.fillRect(148,175,6,50);c.fillRect(210,175,6,50);
 c.fillRect(182,112,4,55);c.beginPath();c.moveTo(169,113);c.lineTo(199,113);c.lineTo(192,90);c.lineTo(177,90);c.closePath();c.fillStyle='#ffdf9f';c.fill();
 c.fillStyle='#8f6137';c.beginPath();c.moveTo(0,0);c.lineTo(47,0);c.quadraticCurveTo(30,87,18,180);c.lineTo(0,185);c.fill();c.beginPath();c.moveTo(w,0);c.lineTo(w-47,0);c.quadraticCurveTo(w-30,87,w-18,180);c.lineTo(w,185);c.fill();
});
const windowMat=mat('#ffdd9b',.4,{map:windowTexture,emissive:'#ffb24a',emissiveMap:windowTexture,emissiveIntensity:.82});
function windowFront(x,y,z,w=1.65,h=1.75){
 box(w+.24,h+.25,.17,darkWood,x,y,z);box(w,h,.045,windowMat,x,y,z+.1);
 for(const dx of [-w/2,0,w/2])box(.075,h+.13,.1,timber,x+dx,y,z+.15);
 for(const dy of [-h/2,0,h/2])box(w+.1,.075,.1,timber,x,y+dy,z+.15);
 box(w+.42,.12,.4,wood,x,y-h/2-.09,z+.17);rounded(w+.48,.13,.4,.06,snowBright,x,y-h/2-.01,z+.20);
 warmLight(x,y-.15,z+.8,15,5);halo(x,y,z+.17,3.4,scene,.14);pool(x,z+1.25,3.2,3.1,.704,.25);
}
windowFront(-3.55,2.28,.23,1.75,1.75);windowFront(2.05,2.28,.23,1.75,1.75);
// Door and its small transom.
box(1.4,2.65,.20,darkWood,-.75,2.02,.29);box(1.15,2.43,.08,wood,-.75,1.99,.42);
box(.86,1.38,.05,windowMat,-.75,2.39,.48);box(.06,1.4,.08,timber,-.75,2.39,.53);box(.93,.06,.08,timber,-.75,2.37,.53);
box(.83,.5,.06,darkWood,-.75,1.2,.49);sphere(-.32,1.68,.56,.055,.055,.055,brass);
rounded(1.8,.14,.6,.06,snowBright,-.75,.76,.6);warmLight(-.75,2,.9,20,5);
// End-wall window, facing the default camera.
const side=new THREE.Group();scene.add(side);side.position.set(3.92,2.2,-2);side.rotation.y=Math.PI/2;
box(1.7,1.8,.15,darkWood,0,0,0,side);box(1.45,1.55,.05,windowMat,0,0,.1,side);
box(.08,1.6,.1,timber,0,0,.17,side);box(1.5,.08,.1,timber,0,0,.17,side);rounded(1.95,.14,.4,.06,snowBright,0,-.88,.12,side);warmLight(4.6,2,-2,20,6);halo(4.06,2.2,-2,3.3,scene,.12);

function signTexture(text,sub){return canvasTexture(768,256,(c,w,h)=>{c.fillStyle='#263b39';c.fillRect(0,0,w,h);c.strokeStyle='#b5a478';c.lineWidth=4;c.strokeRect(12,12,w-24,h-24);c.fillStyle='#f0deac';c.font='56px "Microsoft YaHei", sans-serif';c.textAlign='center';c.fillText(text,w/2,112);c.font='21px sans-serif';c.fillStyle='#b4bca6';c.fillText(sub,w/2,180);});}
const sign=signTexture('松 隐 站','S O N G Y I N   S T A T I O N');
box(2.7,.76,.12,darkWood,-.7,3.56,.44);mesh(new THREE.PlaneGeometry(2.65,.75),mat('#ffffff',.8,{map:sign,emissive:'#d6b974',emissiveMap:sign,emissiveIntensity:.25}),-.7,3.56,.51);

// Station clock, actual hands: follow the visitor's local time.
const clockFace=canvasTexture(256,256,(c,w,h)=>{c.fillStyle='#e8dfc4';c.beginPath();c.arc(128,128,121,0,Math.PI*2);c.fill();c.strokeStyle='#344144';for(let i=0;i<60;i++){const a=i*Math.PI/30;c.lineWidth=i%5?2:5;c.beginPath();c.moveTo(128+Math.sin(a)*(i%5?111:102),128-Math.cos(a)*(i%5?111:102));c.lineTo(128+Math.sin(a)*116,128-Math.cos(a)*116);c.stroke();}c.fillStyle='#344144';c.font='bold 25px serif';c.textAlign='center';c.textBaseline='middle';for(const [n,x,y]of[['12',128,40],['3',216,129],['6',128,216],['9',40,129]])c.fillText(n,x,y);});
const clockGroup=new THREE.Group();clockGroup.position.set(4.65,3.54,.74);scene.add(clockGroup);
cylinder(.065,.065,3.55,iron,4.65,2.43,.72);box(.85,.075,.09,iron,4.29,3.98,.72);
const rim=cylinder(.44,.44,.16,iron,0,0,0,clockGroup,40);rim.rotation.x=Math.PI/2;
mesh(new THREE.CircleGeometry(.385,48),mat('#fff6dc',.8,{map:clockFace,emissive:'#d3b879',emissiveIntensity:.25}),0,0,.087,clockGroup);
const hourHand=new THREE.Group(),minuteHand=new THREE.Group();clockGroup.add(hourHand,minuteHand);
box(.038,.21,.018,iron,0,.085,.105,hourHand);box(.022,.29,.018,iron,0,.125,.115,minuteHand);sphere(0,0,.13,.042,.042,.02,brass,clockGroup);
const startMinutes=(()=>{const d=new Date();return d.getHours()*60+d.getMinutes();})();
hourHand.rotation.z=-(startMinutes/60%12)*Math.PI/6;minuteHand.rotation.z=-(startMinutes%60)*Math.PI/30;

// Slatted benches, an abandoned scarf, and a tiny travel case.
function bench(x,z,rotation=0){const g=new THREE.Group();g.position.set(x,.7,z);g.rotation.y=rotation;scene.add(g);
 for(let i=0;i<4;i++)box(2.7,.10,.17,wood,0,.64,-.3+i*.19,g);
 for(let i=0;i<3;i++)box(2.7,.15,.10,wood,0,1.02+i*.19,-.43,g);
 for(const dx of [-1.05,1.05]){box(.09,.7,.65,iron,dx,.33,0,g);box(.09,1.38,.08,iron,dx,.7,-.44,g);box(.09,.08,.72,iron,dx,.92,0,g);}
 rounded(2.74,.1,.16,.05,snowBright,0,1.51,-.43,g);rounded(.85,.06,.7,.025,snowBright,-.88,.72,0,g);
 return g;}
bench(6.85,1.35,-.04);bench(-7.65,.3,.06);
const scarf=mat('#98614c');rounded(.42,.05,.75,.02,scarf,7.25,1.43,1.45);box(.42,.47,.05,scarf,7.25,1.2,1.83);
rounded(.64,.56,.40,.055,mat('#73553c'),5.35,1.02,1.38);box(.09,.58,.42,darkWood,5.18,1.02,1.38);box(.09,.58,.42,darkWood,5.53,1.02,1.38);box(.25,.065,.1,brass,5.35,1.34,1.38);

// Old-fashioned warm lanterns. A soft sprite adds only the light's air, not geometry.
function lamp(x,z){cylinder(.16,.23,.27,iron,x,.81,z);cylinder(.058,.09,3.65,iron,x,2.53,z);box(.7,.08,.09,iron,x+.28,4.32,z);
 const lx=x+.55;box(.34,.51,.34,glow,lx,3.98,z);
 for(const dx of [-.2,.2])for(const dz of [-.2,.2])box(.035,.65,.035,iron,lx+dx,3.99,z+dz);
 box(.48,.07,.48,iron,lx,3.65,z);const cap=cylinder(.06,.38,.23,iron,lx,4.41,z,scene,4);cap.rotation.y=Math.PI/4;
 sphere(lx,4.52,z,.31,.08,.31,snowBright);halo(lx,4.01,z,3.6,scene,.52);warmLight(lx,3.87,z,43,9);pool(lx,z,6,6,.704,.25);
}
lamp(-9.6,2.18);lamp(8.8,2.18);
// Low platform sign and a simple fence disappearing into the trees.
for(const x of [-9.25,-6.65])box(.1,2.2,.1,wood,x,1.68,-1.4);
box(2.98,.97,.16,darkWood,-7.95,2.45,-1.4);mesh(new THREE.PlaneGeometry(2.86,.88),mat('#fff',.8,{map:sign}),-7.95,2.45,-1.30);rounded(3.07,.14,.28,.06,snowBright,-7.95,2.99,-1.4);
for(let i=0;i<15;i++){const x=-19+i*2.6;box(.14,1.35,.14,wood,x,.52,-6.7);sphere(x,1.23,-6.7,.15,.1,.15,snow);if(i<14)for(const y of [.37,.91])box(2.6,.12,.10,wood,x+1.3,y,-6.7);}

// Recessed blue-grey prints with a thin raised snow rim.
const printMat=mat('#8299ab',1);
for(let i=0;i<22;i++){const z=3.04-i*.12, x=-6.8+i*.27;const footprint=sphere(x,.703,z+(i%2?.14:-.14),.075,.013,.155,printMat);footprint.rotation.y=.95;}
for(let i=0;i<12;i++){const z=5.7+i*.42,x=-8.5+Math.sin(i*.45)*.2;const o=sphere(x+(i%2?.16:-.16),-.17,z,.085,.017,.17,printMat);o.rotation.y=-.12;}

// Dark fir forest. Instancing keeps the snowfall responsive on modest hardware.
const firGeo=new THREE.ConeGeometry(1,1,9);const firMat=mat('#183b3b',.95,{flatShading:true});
const firSnow=mat('#a9c0cf',1,{flatShading:true});
const treeSpecs=[[-14,-4,7.3],[-12,-10,8.8],[-18,-14,8],[-7,-12,7.6],[7,-10,8],[11,-7,8.7],[15,-2,8.2],[19,-8,10],[13,-18,10],[-23,0,7]];
for(let i=0;i<95;i++){let x=range(-65,65),z=range(-55,-14);treeSpecs.push([x,z,range(4,10.5)]);}
const leafInstances=new THREE.InstancedMesh(firGeo,firMat,treeSpecs.length*4);
const snowInstances=new THREE.InstancedMesh(firGeo,firSnow,treeSpecs.length*4);
const trunks=new THREE.InstancedMesh(new THREE.CylinderGeometry(.075,.14,1,6),darkWood,treeSpecs.length);
const dummy=new THREE.Object3D();let ti=0;
treeSpecs.forEach(([x,z,h],index)=>{dummy.position.set(x,h*.4-.1,z);dummy.scale.set(h/6,h*.8,h/6);dummy.rotation.set(0,0,0);dummy.updateMatrix();trunks.setMatrixAt(index,dummy.matrix);
 for(let l=0;l<4;l++){const y=h*(.25+l*.17),r=h*(.25-l*.045),height=h*(.46-l*.055);dummy.position.set(x,y,z);dummy.rotation.set(0,index*.73,0);dummy.scale.set(r,height,r);dummy.updateMatrix();leafInstances.setMatrixAt(ti,dummy.matrix);
 dummy.position.y=y+height*.16;dummy.scale.set(r*.70,height*.76,r*.70);dummy.updateMatrix();snowInstances.setMatrixAt(ti,dummy.matrix);ti++;}
});
leafInstances.castShadow=true;leafInstances.receiveShadow=true;snowInstances.castShadow=true;snowInstances.receiveShadow=true;scene.add(leafInstances,snowInstances,trunks);
// A few soft banks beside the station and track.
for(let i=0;i<24;i++){const x=range(-25,25),z=random()>.5?range(-8,-5):range(10,15);sphere(x,-.18,z,range(.8,2.6),range(.15,.48),range(.5,1.4),snow);}

// Two continuous rails, individual sleepers, and frosted rail tops.
box(180,.15,3.6,mat('#70808d'),0,-.24,6.3);
const sleepers=new THREE.InstancedMesh(boxGeo,mat('#4e5355'),145);
for(let i=0;i<145;i++){dummy.position.set(-87+i*1.2,-.10,6.3);dummy.rotation.set(0,0,0);dummy.scale.set(.32,.16,2.75);dummy.updateMatrix();sleepers.setMatrixAt(i,dummy.matrix);}sleepers.receiveShadow=true;scene.add(sleepers);
for(const z of [5.4,7.2]){box(190,.15,.13,railMat,0,.04,z);box(190,.035,.18,edgeSnow,0,.13,z);}
for(let i=0;i<90;i++){sphere(-53+i*1.2,-.04,6.3,.36,.08,.64,snow);}

// A small vintage passenger train: engine + two warm carriages.
const train=new THREE.Group();scene.add(train);train.position.set(-85,0,6.3);train.visible=false;
const trainGreen=mat('#284d48',.52,{metalness:.22}), trainRed=mat('#713e35',.62), trainCream=mat('#d5c3a0',.74);
const wheels=[];
function trainCar(center,isEngine=false){const g=new THREE.Group();g.position.x=center;train.add(g);const len=isEngine?5.0:5.7;
 rounded(len,.54,2.35,.13,trainGreen,0,.83,0,g);rounded(len,1.82,2.25,.15,isEngine?trainGreen:trainRed,0,1.91,0,g);
 box(len,.10,2.29,brass,0,1.25,0,g);rounded(len+.14,.36,2.45,.17,iron,0,2.99,0,g);rounded(len+.1,.14,2.44,.065,snowBright,0,3.20,0,g);
 for(const side of [-1,1]){for(let i=0;i<(isEngine?3:4);i++){const x=-len*.34+i*(isEngine?1.42:1.29);box(.92,1.00,.055,trainCream,x,2.08,side*1.142,g);box(.78,.82,.055,windowMat,x,2.08,side*1.18,g);box(.04,.84,.07,timber,x,2.08,side*1.22,g);halo(x,2.1,side*1.25,1.7,g,.08);}
 for(const x of [-len*.32,len*.32]){const w=cylinder(.42,.42,.18,iron,x,.46,side*1.03,g,20);w.rotation.x=Math.PI/2;wheels.push(w);}}
 box(len+.5,.15,.24,iron,0,.69,0,g);
 if(isEngine){box(.07,1.0,1.71,trainCream,len/2+.02,2.12,0,g);box(.075,.82,1.51,windowMat,len/2+.07,2.12,0,g);box(.09,.87,.065,timber,len/2+.11,2.12,0,g);
  for(const z of [-.79,.79]){const light=sphere(len/2+.16,1.22,z,.08,.13,.13,glow,g);halo(len/2+.22,1.22,z,2,g,.42);}
  cylinder(.12,.16,.4,iron,-1,3.33,0,g);rounded(.6,.16,1.5,.06,snowBright,-.55,3.31,0,g);
  const headlight=new THREE.SpotLight('#ffe3b4',24,35,.34,.65,1.4);headlight.position.set(len/2+.3,1.4,0);headlight.target.position.set(16,.2,0);g.add(headlight,headlight.target);
 }
}
trainCar(0,true);trainCar(-6.1);trainCar(-12.7);

// Snow is a single dynamic point buffer. Wind affects both snow and chimney smoke.
const flakeTexture=canvasTexture(32,32,(c,w,h)=>{const g=c.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.95)');g.addColorStop(.65,'rgba(255,255,255,.4)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});
const snowMax=5800, snowPositions=new Float32Array(snowMax*3),snowSpeed=new Float32Array(snowMax);
for(let i=0;i<snowMax;i++){snowPositions[i*3]=range(-43,43);snowPositions[i*3+1]=range(0,32);snowPositions[i*3+2]=range(-29,35);snowSpeed[i]=range(.45,1.1);}
const snowGeometry=new THREE.BufferGeometry();snowGeometry.setAttribute('position',new THREE.BufferAttribute(snowPositions,3));
const snowPoints=new THREE.Points(snowGeometry,new THREE.PointsMaterial({map:flakeTexture,color:'#e0edf6',size:.095,transparent:true,opacity:.78,depthWrite:false,sizeAttenuation:true}));snowPoints.frustumCulled=false;scene.add(snowPoints);
let snowIntensity=.38,wind=.18,night=localNight(),nightAuto=true;
snowGeometry.setDrawRange(0,Math.floor(snowMax*snowIntensity));
const smokeTexture=canvasTexture(128,128,(c,w,h)=>{const g=c.createRadialGradient(64,64,2,64,64,64);g.addColorStop(0,'rgba(220,229,235,.6)');g.addColorStop(.35,'rgba(220,229,235,.32)');g.addColorStop(1,'rgba(220,229,235,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});
const smoke=[];for(let i=0;i<24;i++){const puff=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeTexture,color:'#bdcbd2',transparent:true,opacity:0,depthWrite:false}));puff.userData.life=i/24;scene.add(puff);smoke.push(puff);}

// Deliberate camera compositions; all remain freely explorable.
const views={overview:{position:[25,15,36],target:[1.9,4.2,-1],caption:'在山间，等一场不必赶的相逢。'},bench:{position:[12.7,4.25,8.5],target:[5.1,2.2,-.1],caption:'坐一会儿吧，风雪也会慢下来。'},window:{position:[.2,3.05,6.2],target:[-2.7,2.5,.1],caption:'窗里是暖的，漫长的夜也是。'}};
let currentView='overview',transition=null;
function cameraPosition(name){const p=new THREE.Vector3(...views[name].position);if(innerWidth<680&&name==='overview'){p.set(30,22,43);}return p;}
camera.position.copy(cameraPosition('overview'));controls.target.set(...views.overview.target);controls.update();
function setView(name){const v=views[name];if(!v)return;currentView=name;transition={elapsed:0,from:camera.position.clone(),targetFrom:controls.target.clone(),to:cameraPosition(name),targetTo:new THREE.Vector3(...v.target)};
 document.querySelectorAll('.camera-button').forEach(b=>{b.classList.toggle('active',b.dataset.view===name);b.setAttribute('aria-pressed',String(b.dataset.view===name));});$('#view-caption').textContent=v.caption;}
document.querySelectorAll('.camera-button').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.view)));
controls.addEventListener('start',()=>transition=null);

function updateRange(input){const p=(+input.value-input.min)/(input.max-input.min)*100;input.style.background=`linear-gradient(to right, var(--amber) ${p}%, #8da1ae36 ${p}%)`;}
function updateNight(){const c=new THREE.Color('#455e72').lerp(new THREE.Color('#101b2a'),night);scene.background.copy(c);scene.fog.color.copy(c);hemi.intensity=1.10-night*.78;moonLight.intensity=1.45-night*1.05;renderer.toneMappingExposure=1.07-night*.30;stars.material.opacity=.18+night*.55;}
$('#snow').addEventListener('input',e=>{snowIntensity=e.target.value/100;snowGeometry.setDrawRange(0,Math.floor(snowMax*snowIntensity));$('#snow-value').textContent=snowIntensity===0?'雪暂歇':snowIntensity<.45?'轻雪':snowIntensity<.75?'纷纷扬扬':'漫天飞雪';$('#weather-word').textContent=snowIntensity===0?'无雪':snowIntensity<.45?'小雪':snowIntensity<.75?'中雪':'大雪';updateRange(e.target);});
$('#wind').addEventListener('input',e=>{wind=e.target.value/100;$('#wind-value').textContent=Math.abs(wind)<.08?'无风':`${Math.abs(wind)<.45?'微风':'晚风'}向${wind<0?'西':'东'}`;updateRange(e.target);});
$('#night').addEventListener('input',e=>{nightAuto=false;night=e.target.value/100;updateNight();$('#night-value').textContent=nightLabel(night);updateRange(e.target);});
$('#night').value=Math.round(night*100);
$('#night-value').textContent=nightLabel(night);
document.querySelectorAll('input[type=range]').forEach(updateRange);updateNight();
/* 每分钟把夜色往本地时间推一次；用户一旦拖动夜色滑块就交给用户。 */
function syncNightToClock(date){
 if(!nightAuto)return;
 const target=localNight(date);
 if(Math.abs(target-night)<.005)return;
 night=target;
 $('#night').value=Math.round(night*100);
 $('#night-value').textContent=nightLabel(night);
 updateRange($('#night'));
 updateNight();
}
$('#panel-toggle').addEventListener('click',()=>{const collapsed=$('.weather-panel').classList.toggle('collapsed');$('#panel-toggle').setAttribute('aria-expanded',String(!collapsed));});
if(innerWidth<680){$('.weather-panel').classList.add('collapsed');$('#panel-toggle').setAttribute('aria-expanded','false');}
/* 实时温度：只在用户点击后请求位置；wttr.in 免费、无 key、CORS 开放。
   30 分钟缓存；拒绝定位或失败时保留场景设定的 -6°C。 */
const WEATHER_CACHE_KEY='xiaao-station-weather';
let weatherBusy=false,lastTempText='';
function formatTemp(value){
 const n=Number(value);
 if(!isFinite(n))return null;
 const r=Math.round(n);
 return (r<0?'\u2212':'')+Math.abs(r)+'°C';
}
function applyTemperature(value,meta){
 const text=formatTemp(value);
 if(!text)return null;
 lastTempText=text;
 const temp=$('#local-temp');
 if(temp){
  temp.textContent=text;
  temp.title=meta&&meta.cached?'30 分钟内读取的实时温度':'实时温度 · 数据来自 wttr.in';
 }
 updateNowLine();
 const word=$('#weather-word');
 if(word){
  word.textContent='此刻';
  word.title='降雪强度仍是场景设定；温度来自此地实时数据';
 }
 return text;
}
function readWeatherCache(){
 try{
  const raw=sessionStorage.getItem(WEATHER_CACHE_KEY);
  if(!raw)return null;
  const data=JSON.parse(raw);
  if(!data||!isFinite(Number(data.temp))||!isFinite(Number(data.ts)))return null;
  if(Date.now()-Number(data.ts)>30*60*1000)return null;
  return {temp:Number(data.temp)};
 }catch(e){return null;}
}
function writeWeatherCache(value){
 try{sessionStorage.setItem(WEATHER_CACHE_KEY,JSON.stringify({temp:value,ts:Date.now()}));}catch(e){}
}
function updateNowLine(){
 const el=$('#local-now');
 if(!el)return;
 el.textContent=`此刻 ${$('#local-time').textContent} · ${$('#local-temp').textContent}`;
}
function setSyncNote(text){const el=$('#sync-note');if(el)el.textContent=text;}
function setSyncBusy(busy,label){
 const btn=$('#sync-weather');
 if(!btn)return;
 btn.disabled=busy;
 const span=$('#sync-weather-label');
 if(span&&label)span.textContent=label;
}
async function syncWeather(){
 if(weatherBusy)return;
 weatherBusy=true;
 setSyncBusy(true,'定位中…');
 setSyncNote('正在请求位置；只用于读取此刻天气。');
 try{
  if(!navigator.geolocation)throw {code:2};
  const pos=await new Promise((resolve,reject)=>{
   navigator.geolocation.getCurrentPosition(resolve,reject,{timeout:8000,maximumAge:30*60*1000,enableHighAccuracy:false});
  });
  setSyncBusy(true,'读取中…');
  setSyncNote('正在向 wttr.in 读取此地天气…');
  const lat=pos.coords.latitude.toFixed(2),lon=pos.coords.longitude.toFixed(2);
  const controller=typeof AbortController==='function'?new AbortController():null;
  const timer=controller?setTimeout(()=>controller.abort(),10000):0;
  let res;
  try{
   res=await fetch(`https://wttr.in/${lat},${lon}?format=j1&lang=zh`,controller?{cache:'no-store',signal:controller.signal}:{cache:'no-store'});
  }finally{
   clearTimeout(timer);
  }
  if(!res.ok)throw new Error('HTTP '+res.status);
  const data=await res.json();
  const current=data.current_condition&&data.current_condition[0];
  const temp=current?parseFloat(current.temp_C):NaN;
  if(!isFinite(temp))throw new Error('bad-weather');
  const text=applyTemperature(temp,{});
  writeWeatherCache(temp);
  setSyncNote('已显示此地实时温度；30 分钟内再次打开会直接使用。');
  setSyncBusy(false,(text||'更新')+' · 更新');
 }catch(err){
  const denied=err&&err.code===1;
  setSyncNote(denied?'没有获得定位权限，保留现有温度。':'暂时读不到此地天气，保留现有温度。');
  setSyncBusy(false,lastTempText?lastTempText+' · 重试':'重试读取');
 }finally{
  weatherBusy=false;
 }
}
const cachedWeather=readWeatherCache();
if(cachedWeather){
 const cachedText=applyTemperature(cachedWeather.temp,{cached:true});
 setSyncNote('显示 30 分钟内读取过的此地温度；可重新读取。');
 setSyncBusy(false,cachedText?cachedText+' · 更新':'更新此地温度');
}else{
 setSyncNote('点击后请求位置，仅用于读取此刻温度；不读取时保持场景设定。');
}
const syncWeatherBtn=$('#sync-weather');
if(syncWeatherBtn)syncWeatherBtn.addEventListener('click',syncWeather);
function immersive(){document.body.classList.toggle('immersive');$('#immersive').setAttribute('aria-pressed',String(document.body.classList.contains('immersive')));}
$('#immersive').addEventListener('click',immersive);$('#exit-immersive').addEventListener('click',immersive);
document.addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;if(e.key.toLowerCase()==='h')immersive();if(e.key==='Escape')document.body.classList.remove('immersive');if(['1','2','3'].includes(e.key))setView(['overview','bench','window'][+e.key-1]);});

// Arrival state machine: decelerate, wait, accelerate. Never stack train requests.
let trainState='idle',trainElapsed=0,nextArrival=reducedMotion?Infinity:58;
const trainButton=$('#call-train'),trainLabel=trainButton.querySelector('span');
function callTrain(){if(trainState!=='idle')return;trainState='arriving';trainElapsed=0;train.visible=true;train.position.x=-75;trainButton.disabled=true;trainLabel.textContent='列车正在进站';$('#train-note').textContent='远处的灯光，正在慢慢靠近。';}
trainButton.addEventListener('click',callTrain);
function updateTrain(dt){
 if(trainState==='idle'){nextArrival-=dt;if(nextArrival<=0)callTrain();return;}
 trainElapsed+=dt;const previous=train.position.x;
 if(trainState==='arriving'){const u=Math.min(trainElapsed/19,1);train.position.x=-75+82*(1-Math.pow(1-u,2));if(u===1){trainState='stopped';trainElapsed=0;trainLabel.textContent='列车停靠中';$('#train-note').textContent='松隐站到了。让温暖停留片刻。';}}
 else if(trainState==='stopped'){if(trainElapsed>=12){trainState='leaving';trainElapsed=0;trainLabel.textContent='列车缓缓离站';$('#train-note').textContent='下一站，也愿有灯为你亮着。';}}
 else if(trainState==='leaving'){const u=Math.min(trainElapsed/17,1);train.position.x=7+100*u*u;if(u===1){trainState='idle';train.visible=false;trainButton.disabled=false;trainLabel.textContent='列车进站';$('#train-note').textContent='不着急，下一班温暖总会来。';nextArrival=90+random()*50;}}
 const delta=train.position.x-previous;wheels.forEach(w=>w.rotation.y+=delta/.42);
}

// Optional procedural winter wind. Audio starts only from the explicit sound button.
let audioContext,audioGain,audioEnabled=false;
$('#sound').addEventListener('click',async()=>{
 try{if(!audioContext){audioContext=new AudioContext();const buffer=audioContext.createBuffer(1,audioContext.sampleRate*6,audioContext.sampleRate),data=buffer.getChannelData(0);let brown=0;for(let i=0;i<data.length;i++){brown=(brown+Math.random()*.04-.02)/1.02;data[i]=brown*3.5;}const source=audioContext.createBufferSource();source.buffer=buffer;source.loop=true;const filter=audioContext.createBiquadFilter();filter.type='lowpass';filter.frequency.value=520;audioGain=audioContext.createGain();audioGain.gain.value=0;source.connect(filter).connect(audioGain).connect(audioContext.destination);source.start();}
 await audioContext.resume();audioEnabled=!audioEnabled;audioGain.gain.setTargetAtTime(audioEnabled?.15:0,audioContext.currentTime,.6);$('#sound').classList.toggle('sound-on',audioEnabled);$('#sound').setAttribute('aria-pressed',String(audioEnabled));$('#sound').setAttribute('aria-label',audioEnabled?'关闭环境声音':'开启环境声音');}catch{$('#sound').title='当前浏览器无法播放环境声音';}
});

let elapsed=0,lastTime=performance.now(),frames=0,qualityMeasured=false,lastClockMinute=-1;
// Merge only fixed scenery; train, clock hands, particles, and instancing stay live.
// This removes hundreds of draw calls without changing the visible model.
scene.updateMatrixWorld(true);
const staticGroups=new Map();
scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material))return;let parent=o;while(parent){if(parent===train||parent===clockGroup)return;parent=parent.parent;}
 const key=o.material.uuid+':'+o.castShadow+':'+o.receiveShadow;
 if(!staticGroups.has(key))staticGroups.set(key,{material:o.material,cast:o.castShadow,receive:o.receiveShadow,objects:[]});staticGroups.get(key).objects.push(o);
});
for(const batch of staticGroups.values()){if(batch.objects.length<2)continue;const geometries=batch.objects.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);return g;});const combined=mergeGeometries(geometries,false);geometries.forEach(g=>g.dispose());if(!combined)continue;const merged=new THREE.Mesh(combined,batch.material);merged.castShadow=batch.cast;merged.receiveShadow=batch.receive;scene.add(merged);batch.objects.forEach(o=>o.removeFromParent());}
function animate(now){requestAnimationFrame(animate);const dt=Math.max(0,Math.min((now-lastTime)/1000,.05));lastTime=now;if(document.hidden)return;elapsed+=dt;
 if(transition){transition.elapsed+=dt;const t=Math.min(transition.elapsed/(reducedMotion?.05:2.4),1),s=t*t*(3-2*t);camera.position.lerpVectors(transition.from,transition.to,s);controls.target.lerpVectors(transition.targetFrom,transition.targetTo,s);if(t===1)transition=null;}
 controls.update();
 const count=Math.floor(snowMax*snowIntensity);for(let i=0;i<count;i++){const idx=i*3;snowPositions[idx]+=dt*(wind*2.8+Math.sin(elapsed*.55+i)*.15);snowPositions[idx+1]-=dt*snowSpeed[i]*(reducedMotion?.35:1);snowPositions[idx+2]+=dt*Math.cos(elapsed*.3+i)*.12;if(snowPositions[idx+1]<-.2)snowPositions[idx+1]=32;if(snowPositions[idx]>43)snowPositions[idx]=-43;if(snowPositions[idx]<-43)snowPositions[idx]=43;}
 snowGeometry.attributes.position.needsUpdate=true;
 smoke.forEach((s,i)=>{const life=(elapsed*.055+i/24)%1;s.position.set(1.7+life*wind*7+Math.sin(life*9+i)*life*.5,6.98+life*7,-2.9+Math.sin(life*5+i)*life*.6);const size=.55+life*2.5;s.scale.set(size,size*1.15,1);s.material.opacity=Math.sin(life*Math.PI)*.21;s.material.rotation=life*.8+i;});
 updateTrain(dt);
 const nowDate=new Date(),minutes=nowDate.getHours()*60+nowDate.getMinutes();
 if(minutes!==lastClockMinute){
  lastClockMinute=minutes;
  $('#local-time').textContent=`${pad2(Math.floor(minutes/60))}:${pad2(minutes%60)}`;
  hourHand.rotation.z=-(minutes/60%12)*Math.PI/6;minuteHand.rotation.z=-(minutes%60)*Math.PI/30;
  updateNowLine();
  syncNightToClock(nowDate);
 }
 composer.render();
 if(++frames===3)$('#loading').classList.add('loaded');
 // Lower render resolution once when a device cannot keep a comfortable frame rate.
 if(!qualityMeasured&&elapsed>7){qualityMeasured=true;if(frames/elapsed<27){renderer.setPixelRatio(1);composer.setPixelRatio(1);bloom.enabled=false;}}
}
requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);composer.setSize(innerWidth,innerHeight);});
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();$('#error').hidden=false;});
renderer.domElement.addEventListener('webglcontextrestored',()=>location.reload());

// Read-only diagnostics for maintenance and browser verification.
window.snowlight={get state(){return{view:currentView,snow:snowIntensity,wind,night,nightAuto,train:trainState,trainX:train.position.x,renderCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,elapsed,localTime:$('#local-time').textContent,temp:$('#local-temp').textContent,ready:frames>2};}};
