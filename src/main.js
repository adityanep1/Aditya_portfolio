import './style.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { C } from './content.js';

const T = { ...THREE, EffectComposer, RenderPass, UnrealBloomPass };

var N=C.length;
function hex(c){return '#'+('000000'+c.toString(16)).slice(-6)}
var chs=document.getElementById('chs'),dots=document.getElementById('dots');
C.forEach(function(c,i){
 var s=document.createElement('section');s.className='ch';s.id='c'+i;s.setAttribute('aria-label',c.n);s.style.setProperty('--ac',hex(c.c));
 s.innerHTML='<div class="num" aria-hidden="true">'+('0'+(i+1)).slice(-2)+'</div>'+c.h;chs.appendChild(s);c.el=s;
 var b=document.createElement('button');b.setAttribute('aria-label','Go to '+c.n);b.onclick=function(){go(i)};dots.appendChild(b);c.dot=b});
function maxS(){return document.documentElement.scrollHeight-innerHeight}
function go(i){if(document.body.classList.contains('flat')){C[i].el.scrollIntoView({behavior:'smooth'});return}scrollTo({top:i/(N-1)*maxS(),behavior:'smooth'})}
C.forEach(function(c){var n=0;c.el.querySelectorAll('.num,.lab,h1,h2,.role,p,li,.row').forEach(function(e){e.classList.add('rv');e.style.setProperty('--i',n++)})});
document.getElementById('brand').onclick=function(e){e.preventDefault();go(0)};
var flat=document.getElementById('flat');
flat.onclick=function(){var f=document.body.classList.toggle('flat');flat.setAttribute('aria-pressed',f);flat.textContent=f?'3D view':'Simple view';scrollTo(0,0)};
// palette
var pal=document.getElementById('pal'),q=document.getElementById('q'),res=document.getElementById('res');
function rend(){var v=q.value.toLowerCase();res.innerHTML='';C.forEach(function(c,i){if(c.n.toLowerCase().indexOf(v)>-1){var a=document.createElement('a');a.tabIndex=0;a.textContent=('0'+(i+1)).slice(-2)+'  '+c.n;a.onclick=function(){pal.classList.remove('on');go(i)};a.onkeydown=function(e){if(e.key==='Enter')a.onclick()};res.appendChild(a)}})}
function openP(){pal.classList.add('on');q.value='';rend();q.focus()}
document.getElementById('kbtn').onclick=openP;q.oninput=rend;
pal.addEventListener('click',function(e){if(e.target===pal)pal.classList.remove('on')});
addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.classList.contains('on')?pal.classList.remove('on'):openP()}else if(e.key==='Escape')pal.classList.remove('on')});

// ---------- 3D ----------
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,mobile=innerWidth<820;
var introK=reduce?1:0,t0=performance.now();
function endIntro(){document.getElementById('intro').classList.add('off');document.getElementById('skip').style.display='none'}
document.getElementById('skip').onclick=function(){introK=1;endIntro()};
setTimeout(endIntro,reduce?300:2300);
var cv=document.getElementById('bg'),R;
try{R=new T.WebGLRenderer({canvas:cv,antialias:!mobile})}catch(e){cv.style.background='radial-gradient(circle at 70% 45%,#1b2a74,#03050d 62%)';document.body.classList.add('flat')}
var upd=[],prog=0,tgt=0,mx=0,my=0;
function loop3(){}
if(R){
R.setPixelRatio(Math.min(devicePixelRatio,mobile?1.5:2));R.setClearColor(0x03050d);
var sc=new T.Scene();sc.fog=new T.FogExp2(0x03050d,.006);
var cam=new T.PerspectiveCamera(58,1,.1,900);sc.add(cam);
var glow=(function(){var c=document.createElement('canvas');c.width=c.height=64;var g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.3,'rgba(255,255,255,.5)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
function pts(a,col,sz){var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));return new T.Points(g,new T.PointsMaterial({color:col,size:sz,map:glow,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))}
function seg(a,col,op){var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));return new T.LineSegments(g,new T.LineBasicMaterial({color:col,transparent:true,opacity:op||.6,blending:T.AdditiveBlending,depthWrite:false}))}
function basic(col,op){return new T.MeshBasicMaterial({color:col,transparent:true,opacity:op==null?1:op,blending:T.AdditiveBlending,depthWrite:false})}
function rnd(a,b){return a+Math.random()*(b-a)}
// path
var P=[];for(var i=0;i<N;i++)P.push(new T.Vector3(Math.sin(i*1.1)*7,Math.cos(i*1.7)*2.5,-i*55));
var curve=new T.CatmullRomCurve3(P);
// stars along the route
var st=[],S=mobile?1400:3200;for(i=0;i<S;i++)st.push(rnd(-140,140),rnd(-90,90),rnd(-N*55-60,60));
sc.add(pts(st,0x9fc4ff,.7));
var dust=[];for(i=0;i<(mobile?200:500);i++)dust.push(rnd(-30,30),rnd(-18,18),rnd(-N*55,0));
sc.add(pts(dust,0x38e1ff,.35));
// lights
sc.add(new T.AmbientLight(0x5577bb,.6));
var cl=new T.PointLight(0xffffff,1.4,60);cam.add(cl);
var dl=new T.DirectionalLight(0x8899ff,.8);dl.position.set(5,8,4);sc.add(dl);
var objs=[];
function place(i,g){var p=P[i];g.position.set(p.x+(mobile?0:5.4),p.y+(mobile?3.4:0),p.z-13);if(mobile)g.scale.setScalar(.7);sc.add(g);objs[i]=g;return g}
function G(){return new T.Group()}
function edges(w,h,d,col,op){var e=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(w,h,d)),new T.LineBasicMaterial({color:col,transparent:true,opacity:op||.8,blending:T.AdditiveBlending}));return e}
// 0 planet
(function(){var g=G(),c=document.createElement('canvas');c.width=1024;c.height=512;var x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#0b1a4a');gr.addColorStop(.5,'#1d4ed8');gr.addColorStop(1,'#2a1263');x.fillStyle=gr;x.fillRect(0,0,1024,512);
for(var k=0;k<240;k++){x.fillStyle='rgba('+(80+Math.random()*100|0)+','+(150+Math.random()*100|0)+',255,'+Math.random()*.18+')';x.beginPath();x.ellipse(Math.random()*1024,Math.random()*512,20+Math.random()*120,2+Math.random()*10,0,0,7);x.fill()}
x.fillStyle='#38e1ff';for(k=0;k<70;k++)x.fillRect(Math.random()*1024,Math.random()*512,2,2);
var pl=new T.Mesh(new T.SphereGeometry(3.2,56,56),new T.MeshStandardMaterial({map:new T.CanvasTexture(c),roughness:.7,metalness:.2,emissive:0x0a1a55,emissiveIntensity:.6}));g.add(pl);
g.add(new T.Mesh(new T.SphereGeometry(3.6,40,40),new T.ShaderMaterial({transparent:true,side:T.BackSide,blending:T.AdditiveBlending,depthWrite:false,vertexShader:'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 n;void main(){float i=pow(.62-dot(n,vec3(0.,0.,1.)),3.);gl_FragColor=vec4(.2,.7,1.,1.)*i*1.7;}'})));
var rs=[];[[5,0x38e1ff],[6.3,0x8b5cf6]].forEach(function(d,k){var m=new T.Mesh(new T.TorusGeometry(d[0],.02,8,160),basic(d[1],.7));m.rotation.set(1.2+k*.3,k*.5,0);g.add(m);rs.push(m)});
var sats=[];for(k=0;k<3;k++){var o=G(),s=new T.Mesh(new T.BoxGeometry(.2,.2,.3),new T.MeshStandardMaterial({color:0xcfe3ff,metalness:.9,roughness:.3}));s.add(new T.Mesh(new T.BoxGeometry(.8,.02,.25),new T.MeshStandardMaterial({color:0x2b5cff,emissive:0x1030a0})));s.position.x=4.8+k*.8;o.add(s);o.rotation.set(rnd(0,3),rnd(0,3),0);g.add(o);sats.push(o)}
upd[0]=function(t,sp){pl.rotation.y+=.002*sp;rs.forEach(function(m,i){m.rotation.z+=(.002+i*.001)*sp});sats.forEach(function(o,i){o.rotation.z+=(.006+i*.002)*sp})};place(0,g)})();
// 1 identity core
(function(){var g=G(),w=new T.Mesh(new T.IcosahedronGeometry(2.4,1),new T.MeshBasicMaterial({color:0x8b5cf6,wireframe:true,transparent:true,opacity:.7,blending:T.AdditiveBlending}));var in_=new T.Mesh(new T.IcosahedronGeometry(1.2,2),new T.MeshStandardMaterial({color:0x1a0f3d,emissive:0x5b2fd0,emissiveIntensity:.9,roughness:.4}));g.add(w,in_);
var o=[];for(var i=0;i<160;i++){var a=rnd(0,6.28),r=rnd(3.4,4.6);o.push(Math.cos(a)*r,rnd(-.4,.4),Math.sin(a)*r)}var ring=pts(o,0xc4a6ff,.12);ring.rotation.x=.5;g.add(ring);
upd[1]=function(t,sp){w.rotation.y+=.004*sp;w.rotation.x+=.002*sp;in_.rotation.y-=.006*sp;ring.rotation.y+=.003*sp;in_.scale.setScalar(1+Math.sin(t*2)*.05)};place(1,g)})();
// 2 constellation
(function(){var g=G(),n=[],a=[];for(var i=0;i<28;i++){var u=rnd(0,6.28),v=Math.acos(rnd(-1,1)),r=rnd(2.2,3.8);n.push(new T.Vector3(r*Math.sin(v)*Math.cos(u),r*Math.sin(v)*Math.sin(u),r*Math.cos(v)))}
n.forEach(function(p){a.push(p.x,p.y,p.z)});g.add(pts(a,0x7fb0ff,.45));
var l=[];for(i=0;i<n.length;i++)for(var j=i+1;j<n.length;j++)if(n[i].distanceTo(n[j])<2.5)l.push(n[i].x,n[i].y,n[i].z,n[j].x,n[j].y,n[j].z);g.add(seg(l,0x3b82ff,.5));
upd[2]=function(t,sp){g.rotation.y+=.0035*sp;g.rotation.x=Math.sin(t*.3)*.15};place(2,g)})();
// 3 CollabCode
(function(){var g=G(),pans=[];for(var k=0;k<4;k++){var c=document.createElement('canvas');c.width=256;c.height=160;var x=c.getContext('2d');x.fillStyle='rgba(6,16,40,.92)';x.fillRect(0,0,256,160);x.strokeStyle='#38e1ff';x.strokeRect(1,1,254,158);var cols=['#38e1ff','#8b5cf6','#9fb4e8','#34f5a8'];for(var r=0;r<9;r++){x.fillStyle=cols[(Math.random()*4)|0];x.globalAlpha=.8;x.fillRect(14+(Math.random()<.4?18:0),16+r*15,20+Math.random()*150,5)}
var m=new T.Mesh(new T.PlaneGeometry(2.6,1.62),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,side:T.DoubleSide}));var a=k/4*6.28;m.position.set(Math.cos(a)*3.3,Math.sin(k*1.7)*.8,Math.sin(a)*3.3);m.lookAt(0,m.position.y,0);g.add(m);pans.push(m)}
var core=new T.Mesh(new T.SphereGeometry(.45,24,24),basic(0x38e1ff,.9));g.add(core);var l=[];pans.forEach(function(m){l.push(0,0,0,m.position.x,m.position.y,m.position.z)});g.add(seg(l,0x38e1ff,.5));
var cur=[0xff6bd6,0x34f5a8,0xffd166].map(function(c,i){var s=new T.Mesh(new T.SphereGeometry(.09,10,10),basic(c));g.add(s);return s});
upd[3]=function(t,sp){g.rotation.y+=.004*sp;cur.forEach(function(s,i){var m=pans[i%4];s.position.set(m.position.x*.8+Math.sin(t*1.3+i)*.5,m.position.y+Math.cos(t*1.7+i*2)*.4,m.position.z*.8)});core.scale.setScalar(1+Math.sin(t*3)*.12)};place(3,g)})();
// 4 DealDrop
(function(){var g=G(),a=[],pp=[],y=2.2;for(var i=0;i<12;i++){var x=-4+i*.72;y=i<9?2.2-i*.05+rnd(-.35,.35):y-1.1;pp.push(new T.Vector3(x,y,0))}
for(i=0;i<pp.length-1;i++)a.push(pp[i].x,pp[i].y,0,pp[i+1].x,pp[i+1].y,0);g.add(seg(a,0x34f5a8,.9));
var np=[];pp.forEach(function(p){np.push(p.x,p.y,0)});g.add(pts(np,0x34f5a8,.5));
var gl=[];for(i=-2;i<=3;i++)gl.push(-4.4,i*.9-.5,-.1,4.4,i*.9-.5,-.1);g.add(seg(gl,0x1f6b57,.35));
var last=pp[pp.length-1],ring=new T.Mesh(new T.RingGeometry(.35,.4,40),basic(0xffd166,.9));ring.position.copy(last);g.add(ring);
var ball=new T.Mesh(new T.SphereGeometry(.12,12,12),basic(0xffd166));ball.position.copy(last);g.add(ball);
upd[4]=function(t,sp){var s=1+(t*1.2%1)*1.6;ring.scale.setScalar(s);ring.material.opacity=.9*(1-(t*1.2%1));g.rotation.y=Math.sin(t*.4)*.35};g.rotation.x=.1;place(4,g)})();
// 5 KubePilot
(function(){var g=G(),L=[],fill=[];for(var x=-1;x<=1;x++)for(var y=-1;y<=1;y++)for(var z=-1;z<=1;z++){var e=edges(1,1,1,0x3b82ff,.75);e.position.set(x*1.6,y*1.6,z*1.6);g.add(e);if(Math.random()<.35){var f=new T.Mesh(new T.BoxGeometry(.7,.7,.7),basic(0x3b82ff,.45));f.position.copy(e.position);g.add(f);fill.push(f)}L.push(e.position.x,e.position.y,e.position.z)}
var hub=new T.Mesh(new T.IcosahedronGeometry(.5,0),basic(0x9fd0ff,.9));g.add(hub);
upd[5]=function(t,sp){g.rotation.y+=.004*sp;g.rotation.x=.4;hub.rotation.y+=.03*sp;fill.forEach(function(f,i){f.material.opacity=.25+.3*Math.abs(Math.sin(t*1.5+i))})};place(5,g)})();
// 6 Civic
(function(){var g=G(),bs=[];for(var x=-4;x<=4;x++)for(var z=-4;z<=4;z++){var h=Math.random()<.15?rnd(2,3.6):rnd(.3,1.6);var b=new T.Mesh(new T.BoxGeometry(.6,h,.6),new T.MeshStandardMaterial({color:0x140b2c,emissive:0x2a1258,roughness:.6}));b.position.set(x*.85,h/2,z*.85);g.add(b);var e=edges(.6,h,.6,0xc084fc,.55);e.position.copy(b.position);g.add(e)}
var plate=new T.GridHelper(8,16,0xc084fc,0x3a2070);plate.material.transparent=true;plate.material.opacity=.5;g.add(plate);
var pk=[];for(var i=0;i<6;i++)pk.push(rnd(-3,3),rnd(2,4),rnd(-3,3));var ps=pts(pk,0xf0abfc,.5);g.add(ps);
g.position.y=-1.5;upd[6]=function(t,sp){g.rotation.y+=.003*sp;ps.position.y=Math.sin(t*2)*.2};g.rotation.x=.45;place(6,g);g.position.y-=1.5})();
// 7 research station
(function(){var g=G(),core=new T.Mesh(new T.SphereGeometry(.7,24,24),new T.MeshStandardMaterial({color:0x0d2a4a,emissive:0x1aa6d8,emissiveIntensity:.8}));g.add(core);
var pr=[],nl=[],np=[];for(var i=0;i<12;i++){var a=i/12*6.28,r=rnd(2.6,3.8),p=[Math.cos(a)*r,rnd(-1.6,1.6),Math.sin(a)*r];np.push(p[0],p[1],p[2]);nl.push(0,0,0,p[0],p[1],p[2])}
g.add(pts(np,0x38e1ff,.5),seg(nl,0x38e1ff,.3));
for(i=0;i<4;i++){var r=new T.Mesh(new T.RingGeometry(.9,.95,64),basic(0x38e1ff,.6));r.rotation.x=Math.PI/2;g.add(r);pr.push(r)}
upd[7]=function(t,sp){g.rotation.y+=.003*sp;pr.forEach(function(r,i){var k=((t*.5+i/4)%1);r.scale.setScalar(1+k*4);r.material.opacity=.6*(1-k)})};g.rotation.x=.3;place(7,g)})();
// 8 education
(function(){var g=G(),rs=[];for(var i=0;i<5;i++){var m=new T.Mesh(new T.TorusGeometry(2.8-i*.35,.03,8,120),basic(0x8b5cf6,.4+i*.12));m.rotation.x=Math.PI/2;m.position.y=-2+i*1;g.add(m);rs.push(m)}
g.add(seg([0,-2.4,0,0,3,0],0xc4a6ff,.6));var tip=pts([0,3,0],0xffffff,.6);g.add(tip);
upd[8]=function(t,sp){rs.forEach(function(m,i){m.rotation.z+=(.004+i*.002)*sp});g.rotation.x=.25};place(8,g)})();
// 9 beacon
(function(){var g=G(),bm=new T.Mesh(new T.CylinderGeometry(.06,.06,16,12),basic(0x38e1ff,.8));g.add(bm);var halo=new T.Sprite(new T.SpriteMaterial({map:glow,color:0x38e1ff,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));halo.scale.set(7,7,1);g.add(halo);
var pr=[];for(var i=0;i<4;i++){var r=new T.Mesh(new T.RingGeometry(1,1.04,64),basic(0x38e1ff,.6));r.rotation.x=Math.PI/2;g.add(r);pr.push(r)}
upd[9]=function(t,sp){pr.forEach(function(r,i){var k=((t*.4+i/4)%1);r.scale.setScalar(.5+k*4.5);r.material.opacity=.6*(1-k)});halo.scale.setScalar(6+Math.sin(t*2))};place(9,g)})();

var A=[0,0,0,0,0,0,0,0,0,0],fc=0,lastT=performance.now(),dt=.016,tc=new T.Color(),comp=null;
try{if(T.EffectComposer){comp=new T.EffectComposer(R);comp.addPass(new T.RenderPass(sc,cam));comp.addPass(new T.UnrealBloomPass(new T.Vector2(innerWidth,innerHeight),mobile?.55:.85,.7,.5))}}catch(e){comp=null}
addEventListener('resize',function(){if(comp)comp.setSize(innerWidth,innerHeight)});setTimeout(function(){if(comp)comp.setSize(innerWidth,innerHeight)},0);
var neb=new T.Mesh(new T.SphereGeometry(700,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{uT:{value:0},uC:{value:new T.Color(0x38e1ff)},uC2:{value:new T.Color(0x8b5cf6)}},vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 d;uniform float uT;uniform vec3 uC;uniform vec3 uC2;float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1.,0.,0.)),f.x),mix(h(i+vec3(0.,1.,0.)),h(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h(i+vec3(0.,0.,1.)),h(i+vec3(1.,0.,1.)),f.x),mix(h(i+vec3(0.,1.,1.)),h(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}float fb(vec3 p){float a=.5,s=0.;for(int k=0;k<5;k++){s+=a*n(p);p*=2.02;a*=.5;}return s;}void main(){vec3 p=d*2.2+vec3(uT*.01,0.,0.);float a=fb(p),b=fb(p*1.7+5.);vec3 col=vec3(.012,.02,.05);col+=uC*pow(a,3.)*1.1;col+=uC2*pow(b,3.5)*.9;col+=vec3(.02,.04,.1)*smoothstep(-.3,.6,d.y);gl_FragColor=vec4(col,1.);}'}));neb.renderOrder=-10;sc.add(neb);
function eob(x){return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)}
[3,4,5,6].forEach(function(k){sc.remove(objs[k]);upd[k]=null});
(function(){var g=G(),src=['const io = new Server(http);','io.on(\'connection\', (socket) => {','  socket.join(roomId);','  socket.on(\'code-change\', (c) => {','    socket.to(roomId).emit(\'sync\', c);','  });','});','const user = jwt.verify(token);','editor.setValue(data.code);','runCode(language, source);'],pans=[],cx=[],tx=[],names=['aditya','dev-2','dev-3','dev-4'],uc=['#ff6bd6','#34f5a8','#ffd166','#7fb0ff'];for(var k=0;k<4;k++){var c=document.createElement('canvas');c.width=512;c.height=320;var tex=new T.CanvasTexture(c),m=new T.Mesh(new T.PlaneGeometry(2.6,1.62),new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide})),a=k/4*6.28+.4;m.position.set(Math.cos(a)*3.4,Math.sin(k*1.7)*.9,Math.sin(a)*3.4);m.lookAt(0,m.position.y,0);g.add(m);pans.push(m);cx.push(c.getContext('2d'));tx.push(tex)}
function draw(k,n,t){var x=cx[k];x.fillStyle='rgba(5,12,34,.94)';x.fillRect(0,0,512,320);x.fillStyle='rgba(56,225,255,.15)';x.fillRect(0,0,512,30);x.fillStyle='#8c9bc0';x.font='14px monospace';x.fillText('room-'+(k+1)+'/server.js  — '+names[k],12,20);x.strokeStyle='#38e1ff';x.strokeRect(1,1,510,318);var left=n,y=56;for(var i=0;i<10&&left>0;i++){var ln=src[(i+k*3)%10],s=ln.slice(0,left);left-=ln.length+1;x.fillStyle=ln.indexOf('io.')>-1?'#38e1ff':ln.indexOf('socket')>-1?'#b497ff':ln.indexOf('jwt')>-1?'#34f5a8':'#c8d4f5';x.font='15px monospace';x.fillText(s,14,y);if(left<=0&&((t*2)|0)%2===0){x.fillStyle=uc[k];x.fillRect(14+x.measureText(s).width+2,y-13,8,17)}y+=27}tx[k].needsUpdate=true}
var hub=new T.Mesh(new T.IcosahedronGeometry(.5,1),basic(0x38e1ff,.9));g.add(hub);var l=[];pans.forEach(function(m){l.push(0,0,0,m.position.x,m.position.y,m.position.z)});g.add(seg(l,0x38e1ff,.4));var pk=[0,1,2].map(function(){var s=new T.Mesh(new T.SphereGeometry(.09,8,8),basic(0xffffff));g.add(s);return s});
upd[3]=function(t,sp){g.rotation.y+=.003*sp;hub.rotation.y+=.02*sp;if(fc%3===0)for(var k=0;k<4;k++)draw(k,Math.floor(A[3]*26+k*70)%330,t);pk.forEach(function(s,i){var q=t*.7+i/3;s.position.copy(pans[(i+Math.floor(q))%4].position).multiplyScalar(q%1)})};place(3,g)})();
(function(){var g=G(),NP=14,pp=[],arr=[];for(var i=0;i<NP;i++)pp.push(new T.Vector3(-4+i*.6,i<10?1.4+Math.sin(i*1.9)*.22-i*.03:(i===10?-.7:-.7+(i-10)*.03),0));pp.forEach(function(p){arr.push(p.x,p.y,0)});var geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(arr,3));var line=new T.Line(geo,new T.LineBasicMaterial({color:0x34f5a8,blending:T.AdditiveBlending,transparent:true}));g.add(line);var dg=new T.BufferGeometry();dg.setAttribute('position',new T.Float32BufferAttribute(arr,3));var dots=new T.Points(dg,new T.PointsMaterial({color:0x34f5a8,size:.5,map:glow,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));g.add(dots);var gl=[];for(i=0;i<6;i++)gl.push(-4.4,-1.2+i*.7,-.1,4.4,-1.2+i*.7,-.1);for(i=0;i<8;i++)gl.push(-4+i*1.2,-1.2,-.1,-4+i*1.2,2.3,-.1);g.add(seg(gl,0x1f6b57,.3));
var box=new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({color:0x14312b,emissive:0x1a8a63,emissiveIntensity:.6}));box.add(edges(1.02,1.02,1.02,0x34f5a8,.9));g.add(box);var tcv=document.createElement('canvas');tcv.width=256;tcv.height=64;var tcx=tcv.getContext('2d'),ttex=new T.CanvasTexture(tcv),tag=new T.Mesh(new T.PlaneGeometry(2,.5),new T.MeshBasicMaterial({map:ttex,transparent:true}));g.add(tag);var ts=-1;function tagDraw(s){tcx.clearRect(0,0,256,64);tcx.fillStyle=s?'rgba(20,90,60,.9)':'rgba(10,20,40,.9)';tcx.fillRect(0,0,256,64);tcx.strokeStyle=s?'#34f5a8':'#8c9bc0';tcx.strokeRect(1,1,254,62);tcx.fillStyle=s?'#34f5a8':'#c8d4f5';tcx.font='bold 26px monospace';tcx.fillText(s?'▼ PRICE DROP':'TRACKING…',s?30:50,41);ttex.needsUpdate=true;ts=s}tagDraw(0);
var ec=document.createElement('canvas');ec.width=128;ec.height=80;var ex=ec.getContext('2d');ex.fillStyle='#e8f0ff';ex.fillRect(4,4,120,72);ex.strokeStyle='#2b5cff';ex.lineWidth=4;ex.beginPath();ex.moveTo(4,6);ex.lineTo(64,46);ex.lineTo(124,6);ex.stroke();var env=new T.Mesh(new T.PlaneGeometry(.9,.56),new T.MeshBasicMaterial({map:new T.CanvasTexture(ec),transparent:true,side:T.DoubleSide}));env.visible=false;g.add(env);var ring=new T.Mesh(new T.RingGeometry(.3,.35,40),basic(0x34f5a8,.9));ring.position.copy(pp[10]);ring.visible=false;g.add(ring);
upd[4]=function(t,sp){var ph=A[4]%10,n=Math.max(1,Math.min(NP,Math.floor(ph/4.2*NP)+1)),dr=ph>3.1&&ph<9?1:0;line.geometry.setDrawRange(0,n);dots.geometry.setDrawRange(0,n);if(dr!==ts)tagDraw(dr);var by=3.1+Math.sin(t*2)*.1;box.position.set(-3.2,by,0);box.rotation.y+=.02*sp;box.rotation.x=.3;tag.position.set(-3.2,by+1,0);ring.visible=ph>3.1&&ph<4.6;if(ring.visible){var r=(ph-3.1)/1.5;ring.scale.setScalar(1+r*5);ring.material.opacity=.9*(1-r)}env.visible=ph>5&&ph<8.6;if(env.visible){var k=(ph-5)/3.6,e=k*k*(3-2*k);env.position.set(-3.2+e*7,by+Math.sin(e*3.14)*1.8,1);env.rotation.z=Math.sin(k*8)*.2;env.scale.setScalar(1+e*.4)}g.rotation.y=Math.sin(t*.4)*.3};g.rotation.x=.1;place(4,g)})();
(function(){var g=G(),pods=[],mats=[],NPd=10,BL=0x3b82ff,core=new T.Mesh(new T.OctahedronGeometry(.6),basic(BL,.9));g.add(core);for(var i=0;i<NPd;i++){var a=i/NPd*6.28,m=basic(BL,.55),p=new T.Mesh(new T.BoxGeometry(.5,.5,.5),m);p.position.set(Math.cos(a)*3.2,Math.sin(i*2.1)*.5,Math.sin(a)*3.2);p.add(edges(.52,.52,.52,0x9fd0ff,.9));g.add(p);pods.push(p);mats.push(m)}var l=[];pods.forEach(function(p){l.push(0,0,0,p.position.x,p.position.y,p.position.z)});g.add(seg(l,BL,.3));var ai=new T.Mesh(new T.IcosahedronGeometry(.55,1),basic(0xc4a6ff,.8));ai.position.set(0,2.6,0);g.add(ai);var rb=[];for(i=0;i<3;i++){var r=new T.Mesh(new T.BoxGeometry(1,.7,.05),basic(0x8c9bc0,.35));r.position.set(-5,1.2+i*.9,0);r.add(edges(1,.7,.05,0xc8d4f5,.7));g.add(r);rb.push(r)}
var FAIL=3,fp=pods[FAIL].position,pk=[0,1,2,3].map(function(){var s=new T.Mesh(new T.SphereGeometry(.1,8,8),basic(0xffffff));s.visible=false;g.add(s);return s}),red=new T.Color(0xff4d6d),grn=new T.Color(0x34f5a8),blu=new T.Color(BL);
upd[5]=function(t,sp){var ph=A[5]%10,st=ph<2?0:ph<6.8?1:2;g.rotation.y+=.002*sp;core.rotation.y+=.02*sp;ai.rotation.y-=.03*sp;pods.forEach(function(p,i){var m=mats[i];if(i===FAIL){m.color.copy(st===0?blu:st===1?red:grn);p.scale.setScalar(st===1?1+Math.sin(t*10)*.18:1);m.opacity=st===0?.55:.9}else m.opacity=.45+.15*Math.sin(t*2+i)});pk.forEach(function(s){s.visible=false});rb.forEach(function(r,i){var on=ph>3+i*.5&&ph<6;r.material.opacity=on?.85:.35;r.material.color.setHex(on?0xc4a6ff:0x8c9bc0)});if(ph>3&&ph<5.2){for(var i=0;i<3;i++){var k=(ph-3-i*.5)/1.4;if(k>0&&k<1){var s=pk[i];s.visible=true;s.position.set(-5+k*5,1.2+i*.9+(1.4-i*.9)*k,0)}}}if(ph>5.4&&ph<6.8){var k2=(ph-5.4)/1.4,s2=pk[3];s2.visible=true;s2.position.set(fp.x*k2,2.6+(fp.y-2.6)*k2,fp.z*k2)}ai.scale.setScalar(ph>4&&ph<6?1.4+Math.sin(t*14)*.15:1)};g.rotation.x=.35;place(5,g)})();
(function(){var g=G(),bd=[];for(var x=0;x<7;x++)for(var z=0;z<7;z++){var h=Math.random()<.15?rnd(1.6,3):rnd(.3,1.3),px=(x-3)*.9,pz=(z-3)*.9,b=new T.Mesh(new T.BoxGeometry(.62,h,.62),new T.MeshStandardMaterial({color:0x140b2c,emissive:0x2a1258,roughness:.6}));b.position.set(px,h/2,pz);g.add(b);var e=edges(.62,h,.62,0xc084fc,.5);e.position.copy(b.position);g.add(e);bd.push([px,h,pz])}var plate=new T.GridHelper(6.6,14,0xc084fc,0x3a2070);plate.material.transparent=true;plate.material.opacity=.45;g.add(plate);var hub=new T.Mesh(new T.TorusGeometry(.9,.05,8,48),basic(0xf0abfc,.9));hub.position.y=4.4;hub.rotation.x=Math.PI/2;g.add(hub);var hc=new T.Mesh(new T.SphereGeometry(.28,16,16),basic(0xffffff,.9));hc.position.y=4.4;g.add(hc);
var PC=[0xff4d6d,0xffb454,0x38e1ff],pins=[];for(var i=0;i<8;i++){var pg=G(),mat=basic(0xff4d6d,1),cone=new T.Mesh(new T.ConeGeometry(.13,.4,10),mat);cone.rotation.x=Math.PI;cone.position.y=.2;var ball=new T.Mesh(new T.SphereGeometry(.13,10,10),mat);ball.position.y=.5;pg.add(cone,ball);var bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute([0,0,0,0,1,0],3));var bm=new T.LineBasicMaterial({color:0xff4d6d,transparent:true,opacity:0,blending:T.AdditiveBlending}),beam=new T.Line(bg,bm);g.add(pg,beam);pins.push({pg:pg,mat:mat,beam:beam,bm:bm,cyc:-1,pr:0xff4d6d})}g.rotation.x=.5;
upd[6]=function(t,sp){g.rotation.y+=.003*sp;hub.rotation.z+=.03*sp;hc.scale.setScalar(1+Math.sin(t*4)*.15);pins.forEach(function(p,i){var a=A[6]+i*.75,c=Math.floor(a/6),age=a-c*6;if(c!==p.cyc){p.cyc=c;var b=bd[(Math.random()*bd.length)|0];p.pr=PC[(Math.random()*3)|0];p.pg.position.set(b[0],b[1],b[2]);var pa=p.beam.geometry.attributes.position;pa.setXYZ(0,b[0],b[1]+.65,b[2]);pa.setXYZ(1,0,4.4,0);pa.needsUpdate=true}var s=age<.5?eob(age/.5):age>5?Math.max(0,1-(age-5)/.6):1;p.pg.scale.setScalar(Math.max(.001,s));var done=age>3.4;p.mat.color.setHex(done?0x34f5a8:p.pr);p.bm.color.setHex(done?0x34f5a8:p.pr);p.bm.opacity=age>1&&age<4.2?(age<1.6?(age-1)/.6:age>3.6?(4.2-age)/.6:1)*.9:0})};place(6,g);g.position.y-=1.3})();
C.forEach(function(c,k){var s=new T.Sprite(new T.SpriteMaterial({map:glow,color:c.c,transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false}));s.scale.set(26,26,1);s.position.copy(objs[k].position).add(new T.Vector3(0,0,-6));sc.add(s)});
function size(){R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();mobile=innerWidth<820}
addEventListener('resize',size);size();
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
var vis=true;document.addEventListener('visibilitychange',function(){vis=!document.hidden});
var cur=-1,tmp=new T.Vector3();
function ease(f){return f<.22?0:f>.78?1:(function(x){return x*x*(3-2*x)})((f-.22)/.56)}
function frame(){requestAnimationFrame(frame);if(!vis)return;
 var t=(performance.now()-t0)/1000,sp=reduce?0:1;
 if(introK<1)introK=Math.min(1,t/2.8);var k=1-Math.pow(1-introK,3);
 var fl=document.body.classList.contains('flat');
 tgt=fl?0:Math.min(1,Math.max(0,scrollY/Math.max(1,maxS())));
 prog+=(tgt-prog)*(reduce?1:.07);
 var u=prog*(N-1),f=Math.min(N-2,Math.floor(u)),fr=Math.min(1,u-f),w=f+ease(fr);if(prog>=1)w=N-1;
 var s=w/(N-1);
 var pos=curve.getPoint(s);var look=pos.clone().add(curve.getTangent(s).multiplyScalar(14));look.x-=mobile?0:2.6;look.y-=mobile?2.2:0;
 cam.position.set(pos.x+mx*2.2,pos.y-my*1.4,pos.z+(1-k)*45);cam.lookAt(look);
 fc++;var nw=performance.now();dt=Math.min(.05,(nw-lastT)/1000);lastT=nw;for(var ai=0;ai<A.length;ai++)A[ai]=Math.abs(w-ai)<.45?A[ai]+dt:0;neb.position.copy(cam.position);neb.material.uniforms.uT.value=t;upd.forEach(function(fn,i){if(fn&&Math.abs(w-i)<2.2)fn(t,sp)});
 // chapters
 var near=Math.round(w);
 C.forEach(function(c,i){var d=w-i,ad=Math.abs(d),o=fl?1:Math.max(0,1-ad/.42);if(!fl){c.el.style.opacity=o;c.el.style.visibility=o>.02?'visible':'hidden';c.el.style.setProperty('--dy',(-d*60)+'px');c.el.classList.toggle('on',o>.5)}});
 if(near!==cur){cur=near;var col=hex(C[near].c);document.documentElement.style.setProperty('--a',col);C.forEach(function(c,i){c.dot.classList.toggle('on',i===near)});
  document.getElementById('where').textContent=('0'+(near+1)).slice(-2)+' / '+N+' — '+C[near].n.toUpperCase()}
 document.getElementById('bar').style.width=(prog*100)+'%';
 document.getElementById('hint').style.opacity=prog>.02?0:'';
 neb.material.uniforms.uC.value.lerp(tc.setHex(C[near].c),.04);if(comp)comp.render();else R.render(sc,cam)}
frame();
}
