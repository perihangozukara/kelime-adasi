// Kelime Adası: 3B parçalar ve her kelimenin sahnesi.
// Yeni kelime eklerken SAHNE içine bir giriş yazılır. mt(renk, n): n. öbek söylenince renklenen malzeme.
const V=(...a)=>new THREE.Vector3(...a),C=h=>new THREE.Color(h);
const c01=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),es=x=>{x=c01(x);return x*x*(3-2*x)};
const sp=(r,d=28)=>new THREE.SphereGeometry(r,d,d*.7|0),cy=(a,b,h,n=24)=>new THREE.CylinderGeometry(a,b,h,n),bx=(a,b,d)=>new THREE.BoxGeometry(a,b,d),PI=Math.PI;
function ad(p,geo,m,x=0,y=0,z=0,s=[1,1,1],r=[0,0,0]){const q=new THREE.Mesh(geo,m);q.position.set(x,y,z);q.scale.set(...s);q.rotation.set(...r);q.castShadow=q.receiveShadow=true;p.add(q);return q}
const grup=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
function dunya(hayalet){
 const w={kok:new THREE.Group(),M:[],agac:[]};
 w.mt=(col,n,o={})=>{const m=new THREE.MeshStandardMaterial({color:col,roughness:.85,...(n===hayalet?{transparent:true}:{}),...o});w.M.push({m,n,b:C(col)});return m};
 return w}
function ada(w,n,ops={}){
 const r=w.kok,mt=w.mt;ad(r,cy(5,4.75,.5,64),mt(ops.cim||0x7cc46a,n),0,-.25,0);ad(r,cy(4.75,3.5,1.1,18),mt(0xb27a55,n,{flatShading:true}),0,-1.05,0);ad(r,cy(3.5,1.2,1.4,11),mt(0x8f5d45,n,{flatShading:true}),0,-2.3,0);
 const pt=mt(0xf0d9a6,n);for(let i=0;i<9;i++)ad(r,cy(.36,.4,.07,20),pt,-3.9+i*.98,.02,2.1+.45*Math.sin(i*.9),[1.1,1,.8]);
 const cl=[0xff8f9f,0xffe08a,0xffffff].map(h=>mt(h,n)),l=mt(0x4fa860,n);
 for(let i=0;i<34;i++){const a=i*2.399,q=2.9+1.8*((i*37%17)/17),x=Math.cos(a)*q,z=Math.sin(a)*q;if(z<.9||z>1.4&&z<3)continue;ad(r,sp(.075,10),cl[i%3],x,.14,z);ad(r,cy(.015,.015,.14,5),l,x,.07,z)}
 (ops.agac||[]).forEach(a=>agac(w,n,...a))}
function agac(w,n,x,z,s,yasli){
 const mt=w.mt,tr=mt(0x8a5a3f,n),l1=mt(0x4fa860,n),l2=mt(0x73c169,n),g=grup(w.kok,x,0,z);g.scale.setScalar(s);w.agac.push(g);
 ad(g,cy(yasli?.26:.13,yasli?.42:.2,1.4),tr,0,.7,0);
 if(yasli){[[.7,.5],[-.7,-.4],[.2,-.9]].forEach(([a,b])=>ad(g,cy(.07,.13,.8),tr,a*.5,.12,b*.5,[1,1,1],[b*1.2,0,-a*1.5]));ad(g,cy(.09,.14,.8),tr,.42,1.35,0,[1,1,1],[0,0,-.8]);ad(g,new THREE.TorusGeometry(.12,.04,8,18),mt(0x5f3b2a,n),0,.85,.31);
  [[0,2.35,0,.95],[.85,2,.1,.68],[-.85,2.05,.1,.7],[.45,2.75,-.1,.62],[-.45,2.8,.05,.62],[0,2.05,.62,.55]].forEach(([a,b,d,r],i)=>ad(g,sp(r),i%2?l2:l1,a,b,d));return g}
 ad(g,sp(.85),l1,0,2.05,0);ad(g,sp(.58),l2,.55,1.65,.25);ad(g,sp(.55),l1,-.55,1.7,.2);ad(g,sp(.5),l2,.05,2.75,.05);return g}
// kişi: tip "elbise" ya da "pantolon"; sac "topuz","tek","kisa","dede"
function kisi(w,n,o){
 const mt=w.mt,g=grup(w.kok,o.x,0,o.z);g.rotation.y=o.yon||0;const ic=grup(g);g.ic=ic;
 const sk=mt(o.ten||0xe0a27c,n),ha=mt(o.sacR||0x4a2b3c,n),dr=mt(o.renk,n),wh=mt(0xffffff,n),dk=mt(0x2a1a2a,n),pk=mt(0xf0806f,n);
 g.bacak=[];
 if(o.tip=="pantolon"){const pn=mt(o.pantR||0x4b5a8c,n);[-.16,.16].forEach(x=>{const u=grup(ic,x,.62,0);ad(u,cy(.12,.11,.34),pn,0,-.15,0);ad(u,sp(.115),pn,0,-.31,0);const a=grup(u,0,-.31,0);ad(a,cy(.11,.1,.26),pn,0,-.11,0);ad(a,sp(.13),dk,0,-.24,.06,[.9,.65,1.35]);g.bacak.push([u,a])});ad(ic,cy(.24,.33,.72,32),dr,0,.98,0);ad(ic,sp(.33),dr,0,.68,0,[1,.6,1])}
 else{[-.15,.15].forEach(x=>{ad(ic,cy(.075,.075,.5),sk,x,.35,0);ad(ic,cy(.085,.085,.2),wh,x,.2,0);ad(ic,sp(.13),dk,x,.09,.05,[.9,.7,1.35])});ad(ic,cy(.2,.5,.85,32),dr,0,.95,0);ad(ic,new THREE.TorusGeometry(.49,.03,8,40),wh,0,.55,0,[1,1,1],[PI/2,0,0])}
 ad(ic,sp(.22),dr,0,1.34,0);
 g.kol=[-1,1].map(s=>{const k=grup(ic,s*.23,1.3,.02);k.rotation.z=s*.5;ad(k,cy(.075,.065,.5),o.tip=="pantolon"?dr:sk,0,-.25,0);ad(k,sp(.09),sk,0,-.54,0);k.el=grup(k,0,-.56,.04);return k});
 const h=g.kafa=grup(ic,0,1.85,0);ad(h,sp(.45,36),sk);
 if(o.sac=="dede"){const gr=mt(0xf2f0ec,n);[-1,1].forEach(s=>{ad(h,sp(.17),gr,s*.4,.02,-.12);ad(h,sp(.1),gr,s*.1,-.16,.4,[1.5,.7,.6]);ad(h,new THREE.TorusGeometry(.105,.018,8,24),dk,s*.16,-.01,.44)});ad(h,sp(.32),gr,0,.02,-.2);ad(h,cy(.4,.47,.17,32),mt(0x8a6b4f,n),0,.33,-.02);ad(h,cy(.2,.4,.12,32),mt(0x8a6b4f,n),0,.45,-.03);ad(h,bx(.5,.05,.25),mt(0x8a6b4f,n),0,.28,.42)}
 else{ad(h,sp(.49,36),ha,0,.07,-.13);if(o.sac=="topuz")[-1,1].forEach(s=>{ad(h,sp(.21),ha,s*.5,.2,-.15);ad(h,new THREE.TorusGeometry(.12,.045,8,20),dr,s*.41,.17,-.12,[1,1,1],[0,PI/2,0])});if(o.sac=="tek"){ad(h,sp(.24),ha,0,.58,-.16);ad(h,new THREE.TorusGeometry(.15,.045,8,20),dr,0,.47,-.15,[1,1,1],[PI/2,0,0])}if(o.sac=="uzun")ad(h,sp(.42),ha,0,-.22,-.2,[1.05,1.1,.7])}
 [-1,1].forEach(s=>{ad(h,sp(.058),dk,s*.16,-.02,.41,[1,1.3,.6]);ad(h,sp(.019,8),wh,s*.16+.02,.02,.447);ad(h,sp(.07),pk,s*.26,-.14,.34,[1,.6,.4])});
 ad(h,new THREE.TorusGeometry(.08,.018,8,16,PI),dk,0,o.sac=="dede"?-.2:-.12,.425,[1,1,1],[.25,0,PI]);
 g.otur=k=>{ic.position.y=-.08*k;g.bacak.forEach(([u,a])=>{u.rotation.x=-1.5*k;a.rotation.x=1.5*k})};return g}
function kedi(w,n,x,z,yon){
 const mt=w.mt,k=grup(w.kok,x,0,z);k.rotation.y=yon;const or=mt(0xffa94a,n),cr=mt(0xfff0d6,n),st=mt(0xd9772b,n),cd=mt(0x2a1a2a,n),pn=mt(0xff8f9f,n);
 ad(k,sp(.42),or,0,.47,0,[.92,1.1,.95]);ad(k,sp(.3),cr,0,.46,.17,[.85,1.1,.9]);[-.16,.16].forEach(x=>{ad(k,cy(.085,.095,.45),or,x,.27,.33);ad(k,sp(.12),cr,x,.08,.38,[1,.7,1.2]);ad(k,sp(.2),or,x*2,.17,.08,[.8,.8,1.3])});
 const q=k.kafa=grup(k,0,1.18,.12);ad(q,sp(.42,36),or,0,0,0,[1.1,.92,.95]);ad(q,sp(.17),cr,0,-.12,.31,[1.25,.8,.8]);
 [-1,1].forEach(s=>{ad(q,new THREE.ConeGeometry(.17,.34,20),or,s*.27,.39,0,[1,1,.6],[0,0,-s*.28]);ad(q,new THREE.ConeGeometry(.1,.22,16),pn,s*.265,.37,.07,[1,1,.5],[0,0,-s*.28]);ad(q,sp(.065),cd,s*.18,.03,.375,[1,1.25,.6]);ad(q,sp(.022,8),cr,s*.18+.02,.07,.415);for(let i=0;i<2;i++)ad(q,cy(.008,.008,.34,5),cr,s*.38,-.1-i*.07,.3,[1,1,1],[0,0,PI/2+s*(.1-i*.25)])});
 ad(q,sp(.042),pn,0,-.055,.455,[1.3,.8,.7]);[-.1,0,.1].forEach(x=>ad(q,bx(.04,.15,.04),st,x,.31,.25,[1,1,1],[-.75,0,0]));
 const t=k.kuy=grup(k,.2,.15,-.3);ad(t,new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0,0,0),V(.4,.03,-.1),V(.62,.35,-.05),V(.5,.7,0),V(.66,.92,.02)]),30,.075,10),or);ad(t,sp(.09),cr,.66,.93,.02);return k}
function bank(w,n,x,z,yon=0){const mt=w.mt,b=grup(w.kok,x,0,z),wd=mt(0xd98a55,n),ir=mt(0x3f4666,n);b.rotation.y=yon;[0,.17,.34].forEach(q=>ad(b,bx(2,.08,.13),wd,0,.55,q));[.82,1.02].forEach(y=>ad(b,bx(2,.14,.07),wd,0,y,-.12));[-.8,.8].forEach(x=>{ad(b,bx(.08,.55,.42),ir,x,.27,.16);ad(b,bx(.08,.6,.07),ir,x,.82,-.17)});return b}
function lamba(w,n,x,z){const ir=w.mt(0x3f4666,n),lp=grup(w.kok,x,0,z);ad(lp,cy(.2,.25,.14),ir,0,.07,0);ad(lp,cy(.05,.07,3),ir,0,1.5,0);ad(lp,cy(.05,.33,.22),ir,0,3.45,0);
 w.ampul=new THREE.MeshStandardMaterial({color:0xfff2c8,emissive:0xffd982,emissiveIntensity:0});ad(lp,sp(.21),w.ampul,0,3.2,0).castShadow=false;w.isik=new THREE.PointLight(0xffc878,0,8,1.5);w.isik.position.set(0,3.1,.65);lp.add(w.isik);
 w.huzme=new THREE.Mesh(new THREE.ConeGeometry(1.5,3.1,40,1,true),new THREE.MeshBasicMaterial({color:0xffdf95,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}));w.huzme.position.y=1.6;lp.add(w.huzme)}
function masa(w,n,x,z,r=1){const m=w.mt(0xffffff,n),a=w.mt(0x8a5a3f,n),g=grup(w.kok,x,0,z);ad(g,cy(r,r,.08,40),m,0,1,0);ad(g,cy(r*.98,r*1.03,.2,40),w.mt(0xff8f7a,n),0,.9,0);ad(g,cy(.1,.1,.9),a,0,.45,0);ad(g,cy(.4,.46,.08),a,0,.05,0);return g}
function ev(w,n,x,z,yon){const mt=w.mt,g=grup(w.kok,x,0,z);g.rotation.y=yon;ad(g,bx(2.3,1.7,1.8),mt(0xfff1d8,n),0,.85,0);ad(g,new THREE.ConeGeometry(1.95,1.15,4),mt(0xe4604e,n),0,2.27,0,[1.05,1,.86],[0,PI/4,0]);ad(g,bx(.26,.7,.26),mt(0xb4574a,n),.65,2.55,-.2);
 ad(g,bx(.58,1.1,.06),mt(0x3f8fa8,n),0,.55,.91);ad(g,sp(.045),mt(0xffd972,n),.19,.55,.96);ad(g,bx(.9,.1,.4),mt(0xc9b8a4,n),0,.05,1.05);[-.78,.78].forEach(q=>{ad(g,bx(.46,.5,.05),mt(0xffffff,n),q,1.02,.91);ad(g,bx(.36,.4,.06),mt(0x9fdcf0,n),q,1.02,.92);ad(g,bx(.5,.13,.16),mt(0xd98a55,n),q,.7,.96);[-.14,0,.14].forEach(a=>ad(g,sp(.07),mt(0xff8f9f,n),q+a,.81,.98))});return g}
function tren(w,n,x,z){const mt=w.mt,g=grup(w.kok,x,0,z),k=mt(0xe4604e,n),mv=mt(0x3f7fc4,n),d=mt(0x3f4666,n),s=mt(0xffd972,n),cam=mt(0xcdeefa,n);
 [[0,mv],[-1.75,s]].forEach(([q,m],i)=>{ad(g,bx(1.55,.9,.9),m,q,.85,0);ad(g,bx(1.62,.12,.98),d,q,1.36,0);[-.42,.05,.5].forEach(a=>ad(g,bx(.3,.36,.94),cam,q+a,.98,0));[-.5,.5].forEach(a=>ad(g,cy(.2,.2,1,20),d,q+a,.24,0,[1,1,1],[PI/2,0,0]))});
 ad(g,cy(.36,.36,.95,28),k,1.2,.82,0,[1,1,1],[0,0,PI/2]);ad(g,sp(.15),s,1.7,.86,0);ad(g,cy(.17,.1,.42),d,1.4,1.3,0);[1,1.5].forEach(a=>ad(g,cy(.2,.2,1,20),d,a,.24,0,[1,1,1],[PI/2,0,0]));
 g.duman=[0,1,2,3].map(i=>{const p=new THREE.Mesh(sp(.2,14),mt(0xffffff,n));g.add(p);return p});
 const ray=mt(0x9a8f9a,n),tah=mt(0x9b6a4a,n);[-.36,.36].forEach(q=>ad(w.kok,bx(7.4,.05,.06),ray,0,.05,z+q));for(let i=0;i<13;i++)ad(w.kok,bx(.16,.05,1.05),tah,-3.6+i*.6,.02,z);return g}
function pizza(w,n,p,y){const mt=w.mt,g=grup(p,0,y,.1),h=mt(0xe0a050,n),pe=mt(0xffdf80,n),su=mt(0xe4543f,n),ye=mt(0x4fa860,n);ad(g,cy(.72,.72,.03,40),mt(0xf5efe6,n));g.dilim=[];
 for(let i=0;i<8;i++){const d=grup(g,0,.05,0);d.rotation.y=i*PI/4;const a=PI/4-.05;ad(d,new THREE.CylinderGeometry(.6,.6,.06,8,1,false,0,a),pe);ad(d,new THREE.TorusGeometry(.6,.05,8,8,a),h,0,.02,0,[1,1,1],[PI/2,0,PI/2-a]);[[.3,.35],[.45,.2],[.46,.55]].forEach(([r,q],j)=>ad(d,j==1?sp(.035,8):cy(.075,.075,.03,14),j==1?ye:su,Math.sin(q)*r,.045,Math.cos(q)*r));g.dilim.push(d)}return g}
function dilim(w,n,p){const g=grup(p,0,0,.08);ad(g,new THREE.CylinderGeometry(.34,.34,.05,8,1,false,-.35,.7),w.mt(0xffdf80,n),0,0,-.2);ad(g,cy(.05,.05,.03,12),w.mt(0xe4543f,n),0,.03,0);return g}
function bardak(w,n,p){const mt=w.mt,g=grup(p),wh=mt(0xff7f6b,n);ad(g,cy(.15,.1,.2,24),wh);ad(g,cy(.13,.13,.02,24),mt(0x9b4a22,n),0,.095,0);ad(g,new THREE.TorusGeometry(.07,.02,8,18),wh,.17,0,0);g.buhar=[0,1,2].map(i=>{const m=new THREE.Mesh(sp(.035,10),mt(0xffffff,n));g.add(m);return m});return g}
function lokanta(w,n,x,z){const mt=w.mt,g=grup(w.kok,x,0,z);ad(g,bx(4.2,2.5,1.4),mt(0xf6c98a,n),0,1.25,0);ad(g,bx(4.4,.16,1.6),mt(0x9b4a3a,n),0,2.56,0);ad(g,bx(.7,1.35,.06),mt(0x7a4634,n),1.45,.68,.72);ad(g,bx(2.1,.95,.05),mt(0xffffff,n),-.55,1.12,.71);ad(g,bx(1.96,.82,.06),mt(0xbfe9f5,n),-.55,1.12,.72);
 for(let i=0;i<10;i++)ad(g,bx(.42,.06,.85),mt(i%2?0xffffff:0xe4604e,n),-1.89+i*.42,1.85,1.05,[1,1,1],[.42,0,0]);const t=grup(g,0,3.05,.3);ad(t,cy(.55,.55,.1,36),mt(0xffd972,n),0,0,0,[1,1,1],[PI/2,0,0]);[[.2,.15],[-.2,.1],[0,-.22]].forEach(([a,b])=>ad(t,cy(.12,.12,.12,18),mt(0xe4543f,n),a,b,.02,[1,1,1],[PI/2,0,0]));return g}
function yazi(s,alt,renk){const k=document.createElement("canvas");k.width=k.height=256;const x=k.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,256,256);x.fillStyle=renk;x.fillRect(0,0,256,62);x.fillStyle="#17183f";x.textAlign="center";x.font="700 84px Fredoka,Arial,sans-serif";x.fillText(s,128,160);x.font="700 34px Fredoka,Arial,sans-serif";x.fillText(alt,128,218);return new THREE.CanvasTexture(k)}
function takvim(w,n,x,z){const g=grup(w.kok,x,0,z);g.rotation.y=.35;const d=w.mt(0x3f4666,n);[-.35,.35].forEach(q=>ad(g,cy(.045,.045,1.1),d,q,.55,-.06));ad(g,bx(1.2,1.2,.08),w.mt(0xffffff,n),0,1.5,0);ad(g,new THREE.PlaneGeometry(1.12,1.12),w.mt(0xffffff,n,{map:yazi("DÜN","yesterday","#ff7f6b")}),0,1.5,.05);const y=g.yap=grup(g,0,2.06,.06);ad(y,new THREE.PlaneGeometry(1.12,1.12),w.mt(0xffffff,n,{map:yazi("BUGÜN","today","#8fd6e8"),side:THREE.DoubleSide}),0,-.56,.01);return g}
function saat(w,n,x,z){const g=grup(w.kok,x,0,z),d=w.mt(0x3f4666,n);g.rotation.y=-.2;ad(g,cy(.07,.1,2.4),d,0,1.2,0);ad(g,cy(.6,.6,.18,40),d,0,2.75,0,[1,1,1],[PI/2,0,0]);ad(g,cy(.52,.52,.2,40),w.mt(0xffffff,n),0,2.75,0,[1,1,1],[PI/2,0,0]);for(let i=0;i<12;i++)ad(g,sp(.03,8),d,.43*Math.sin(i*PI/6),2.75+.43*Math.cos(i*PI/6),.11);
 g.kollar=[[.26,.05],[.4,.035]].map(([l,k])=>{const q=grup(g,0,2.75,.13);ad(q,bx(k,l,.02),w.mt(0xe4604e,n),0,l/2,0);return q});return g}
// Her sahne: hava (geçmişin zamanı), hayalet (gelecekte saydam öbek), odak (öbek kamerası: x,y,z,uzaklık,açı), kur → hareket({eylem,t,u,i})
const AGAC=[[-3.3,-1.2,1.15],[-1.4,-2.9,1.35],[1,-3.3,1.05],[3.5,-1.7,1.2]];
const kizO={tip:"elbise",sac:"topuz",renk:0xff7f6b};
const SAHNE={
see:{hava:"gece",hayalet:2,odak:[[-1.65,1.2,.7,7,.1],[-.3,1.3,.8,8.6,-.1],[1.4,.95,.8,6,-.1],0,0],kur(w){
 ada(w,3,{agac:AGAC});bank(w,3,.1,-1.25);lamba(w,3,2.75,-.55);const k=kisi(w,0,{...kizO,x:-1.75,z:.75,yon:.95}),q=kedi(w,2,1.45,.85,-.75);k.kol[1].rotation.x=-1;
 const m=new THREE.MeshBasicMaterial({color:0xff6f5b}),d=[];for(let i=0;i<9;i++){const o=new THREE.Mesh(sp(.05,12),m);o.position.copy(V(-1.32,1.86,1.1).lerp(V(1.05,1.25,1.25),(i+.7)/9.6));w.kok.add(o);d.push(o)}
 return({eylem,t})=>{d.forEach((o,j)=>{const v=c01(eylem*9-j);o.visible=v>0;o.scale.setScalar(v*(1+.35*Math.max(0,Math.sin(t*6-j*.8))))});k.kafa.rotation.z=.05*Math.sin(t*2.6);q.kafa.rotation.z=.08*Math.sin(t*2.6+1);q.kuy.rotation.y=.35*Math.sin(t*3.4)}}},
come:{hava:"sabah",hayalet:0,odak:[[-2.6,1.2,1.1,7.4,.05],[-.6,1.2,1,9.4,-.1],[2.2,1.4,0,9,-.15],[-1,1.1,-1.6,12,-.1],0],kur(w){
 ada(w,2,{agac:[[-3.9,-.6,.85],[3.9,-1.7,1.05]]});ev(w,2,2.2,-.5,-.28);const tr=tren(w,3,-1.6,-2.5),a=kisi(w,0,{x:-2.6,z:1.1,yon:1.1,tip:"elbise",sac:"tek",sacR:0x8a4a2b,renk:0x7a5fc0}),v=grup(a.kol[1].el);ad(v,bx(.18,.36,.5),w.mt(0xd9772b,0),0,-.2,0);ad(v,new THREE.TorusGeometry(.09,.02,8,16),w.mt(0x5f3b2a,0),0,.02,0,[1,1,1],[0,PI/2,0]);
 return({eylem,t})=>{const y=eylem>0&&eylem<1;a.position.set(-2.6+3.65*eylem,y?.16*Math.abs(Math.sin(eylem*PI*6)):0,1.1+.15*eylem);a.ic.rotation.z=y?.06*Math.sin(eylem*PI*6):0;a.kol[0].rotation.x=y?.6*Math.sin(eylem*PI*6):0;a.kol[0].rotation.z=eylem==1?-2.35+.2*Math.sin(t*9):-.5;a.kafa.rotation.z=.05*Math.sin(t*2.6);
  tr.position.x=-2.1+.9*eylem;tr.position.y=.015*Math.sin(t*20);tr.duman.forEach((d,i)=>{const q=(t*.6+i/4)%1;d.position.set(1.4-q*.9,1.6+q*1.3,0);d.scale.setScalar(.4+q*1.1)})}}},
sit:{hava:"ikindi",hayalet:0,odak:[[0,1.2,.9,7,.1],[0,1.1,.9,7.6,-.2],[0,1.9,0,11.5,.15],0],kur(w){
 ada(w,2,{agac:[[-3.6,-1.6,.95],[3.6,-1.8,1]]});agac(w,2,0,-.95,1.45,true);bank(w,2,0,.35);const d=kisi(w,0,{x:0,z:.75,yon:0,tip:"pantolon",sac:"dede",renk:0x5c9a8b,pantR:0x6b5a4a});
 const b=grup(w.kok,.95,0,1.0),by=w.mt(0x7a4a2f,0);ad(b,cy(.035,.035,1.25),by,0,.62,0);ad(b,new THREE.TorusGeometry(.12,.035,8,18,PI),by,-.12,1.24,0);
 return({eylem,t})=>{d.otur(eylem);d.position.z=1.35-.72*eylem;d.kol.forEach(k=>k.rotation.x=-.75*eylem);d.kafa.rotation.z=.05*Math.sin(t*2);d.kafa.rotation.x=.05*Math.sin(t*1.3);b.rotation.z=.12*eylem}}},
eat:{hava:"dun",hayalet:2,odak:[[0,1.4,.2,7.4,.05],[0,1.4,.4,7,-.12],[0,1.1,.7,5.2,0],[.2,1.6,-1,12,.1],0],kur(w){
 ada(w,3,{agac:[[-4,-1.4,.9],[4,-1.3,.95]]});lokanta(w,3,.3,-2.2);takvim(w,4,-3.25,.75);const m=masa(w,3,0,.75,1),p=pizza(w,2,m,1.07);
 const k=[kisi(w,0,{...kizO,x:-.95,z:.05,yon:.5}),kisi(w,0,{x:.95,z:.05,yon:-.5,tip:"pantolon",sac:"kisa",sacR:0x2f2430,renk:0x4f9fd0})],di=k.map(q=>dilim(w,2,q.kol[1].el)),tk=w.kok.children.find(g=>g.yap);
 return({eylem,t,gecmis})=>{const y=eylem>0?1:0;k.forEach((q,i)=>{const h=.5+.5*Math.sin(t*4.8+i*PI);q.kol[1].rotation.x=-1.1-y*1.15*h;q.kol[1].rotation.z=.5-y*.75*h;q.kol[0].rotation.x=-.9;q.kafa.rotation.x=y*.07*Math.sin(t*9.7);q.kafa.rotation.z=.04*Math.sin(t*2.6+i);di[i].visible=y>0});p.dilim.forEach((d,i)=>d.visible=i>=Math.round(eylem*5));tk.yap.rotation.x=-2.7*gecmis;tk.yap.visible=gecmis<.98}}},
drink:{hava:"ogle",hayalet:2,odak:[[-1.05,1.4,.4,6.8,.15],[-1,1.5,.5,6.2,-.1],[-.9,1.5,.7,4.8,-.05],[.3,1.3,.4,8,-.1],0],kur(w){
 ada(w,4,{agac:[[-3.7,-1.3,1.05],[-1.3,-3,1.2],[1.6,-3.1,1]]});saat(w,4,2.9,-1.1);const m=masa(w,4,0,.75,.85);[[-.25,.2],[.35,-.1]].forEach(([x,z])=>{ad(m,cy(.27,.2,.04,28),w.mt(0xf5efe6,4),x,1.07,z);ad(m,sp(.04,8),w.mt(0xe0a050,4),x+.08,1.1,z)});
 const k=kisi(w,0,{...kizO,x:-1.1,z:.35,yon:.75}),n=kisi(w,3,{x:1.15,z:.35,yon:-.75,tip:"elbise",sac:"uzun",sacR:0xc9803f,ten:0xf0bf9a,renk:0x4fa8a0}),b=bardak(w,2,k.kol[1].el),b2=bardak(w,3,n.kol[0].el),s=w.kok.children.find(g=>g.kollar);
 return({eylem,t,gecmis})=>{const h=eylem>0?.35+.65*Math.max(0,Math.sin(t*1.7)):0,kal=(q,j,v)=>{const a=q.kol[j],s=j?1:-1;a.rotation.x=-1.25-1.1*v;a.rotation.z=s*(.45-.8*v)};kal(k,1,h);kal(n,0,eylem>0?.35+.65*Math.max(0,Math.sin(t*1.7+2)):0);b.rotation.x=1.25+.55*h;b2.rotation.x=1.5;k.kol[0].rotation.x=-.5;k.kafa.rotation.x=-.12*h;n.kafa.rotation.z=.06*Math.sin(t*2.6);[b,b2].forEach(q=>q.buhar.forEach((m,i)=>{const p=(t*.5+i/3)%1;m.position.set(.05*Math.sin(p*6+i),.15+p*.4,0);m.scale.setScalar(1.2-p)}));s.kollar[1].rotation.z=-PI*(1+2*gecmis);s.kollar[0].rotation.z=-PI/6*(.5+gecmis)}}}
};
