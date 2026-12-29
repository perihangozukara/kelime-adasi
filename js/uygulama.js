"use strict";{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const ROL={kim:["#ffd45e","kim?"],yap:["#ff9a86","ne yaptı?"],ne:["#ffb75a","neyi, neye?"],yer:["#a5df79","nerede, nereye, nereden?"],nasil:["#86dcf2","nasıl, neyle, kiminle?"],zaman:["#c3bcff","ne zaman?"],kime:["#ff9fd0","kime?"],icin:["#86dcf2","ne için?"],hak:["#86dcf2","ne hakkında?"]};
const pop=x=>{x=c01(x);return 1+2.2*(x-1)**3+1.2*(x-1)**2},KIL=C(0xd9d2c8);
// gökyüzü, gök ışığı, güneş rengi, güneş gücü, gece, güneş yüksekliği
const H={gun:["#8fd6e8",.72,"#fff1d0",.62,0,5.2],gece:["#25285f",.36,"#9fb0ff",.34,1,-9],safak:["#ffb9a3",.6,"#ffd0a0",.6,0,1.2],kil:["#e8e2d9",.66,"#ffffff",.5,0,-9],sabah:["#ffe7a8",.64,"#ffe0a0",.62,0,2.6],ikindi:["#ffc98b",.6,"#ffc27a",.68,0,3.8],dun:["#cdc6f2",.68,"#fff1e0",.56,0,4.4],ogle:["#bfe8d4",.72,"#fff4d8",.64,0,6],safak2:["#ffc9a8",.64,"#ffd8a8",.62,0,1.6],yagmur:["#9fb4cc",.62,"#e8f0ff",.42,0,-9],firtina:["#6f83a8",.6,"#dfe8ff",.44,0,-9],kis:["#dcecf8",.72,"#ffffff",.5,0,3.4],sonbahar:["#ffd9a0",.64,"#ffd9a0",.62,0,3.4],bahar:["#cfeed8",.72,"#fff4e0",.6,0,4.8]};
const GEN=[[[1,2.3,13.5],[0,1.1,0],[.3,2.1,12.4]],[[-2.5,2.8,13],[0,1.1,0],[-1.4,2.4,12.3]],[[2.6,1.7,12.6],[0,1.1,0],[1.6,2,13]],[[-5.5,3.4,12.5],[0,.9,0],[4.6,3.8,12.6]]];
let video,W,bar,plan,t=0,dik=false,run=false,ok=true,ses=true,ac=null,c0=0,t0=0,p0=0,rn,sc,cam,G={},dun={},D;
function planla(){bar=240/video.bpm;plan=[];let s=0;const ek=(ha,k,b)=>{plan.push({s,d:b*bar,ha,k});s+=b*bar};
 const S=SAHNE[W.kelime]||{hava:"dun",odak:[]};["gun",S.hava,"safak"].forEach((h,i)=>ek(h,GEN[i],1));ek(S.hava,GEN[3],4);
 const n=W.obekler.length;W.obekler.forEach((_,j)=>{const o=S.odak[j];let k;if(o){const[x,y,z,r,a]=o,p=(r,a)=>[x+Math.sin(a)*r,y+.13*r,z+Math.cos(a)*r];k=[p(r,a),[x,y,z],p(r*.9,a+.1)]}else k=j==n-1?[[-1,3.6,14],[0,1.2,0],[.6,2.4,13.2]]:[[1.5,4.4,12.4],[0,.9,0],[-1.5,5.4,13.6]];ek(j==n-1?S.hava:"kil",k,2)});plan.son=s}
const at=x=>{x=Math.min(x,plan.son-.001);let i=plan.length-1;while(plan[i].s>x+1e-6)i--;return[i,Math.max(0,x-plan[i].s),plan[i].d]};
function kur(){
 rn=new THREE.WebGLRenderer({antialias:true});rn.shadowMap.enabled=true;rn.shadowMap.type=THREE.PCFSoftShadowMap;sc=new THREE.Scene();cam=new THREE.PerspectiveCamera(30,16/9,.1,120);
 G.gok=new THREE.HemisphereLight(0xffffff,0x8a7a9a,.7);const d=G.gun=new THREE.DirectionalLight(0xffffff,.8);d.position.set(-5,9,6);d.castShadow=true;d.shadow.mapSize.set(2048,2048);d.shadow.radius=4;d.shadow.bias=-.0006;d.shadow.normalBias=.03;Object.assign(d.shadow.camera,{left:-7,right:7,top:7,bottom:-7});sc.add(G.gok,d);
 const ar=[];for(let i=0;i<260;i++){const a=i*2.399;ar.push(Math.cos(a)*30,-9+30*((i*61%260)/260),-24-9*Math.abs(Math.sin(a)))}const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(ar,3));G.yildiz=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:.17,transparent:true}));
 G.ay=new THREE.Mesh(sp(.95,40),new THREE.MeshBasicMaterial({color:0xfff3cf}));G.gunes=new THREE.Mesh(sp(1.05,40),new THREE.MeshBasicMaterial({color:0xfff0a8}));G.bulut=new THREE.Group();G.bm=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,emissive:0xffffff,emissiveIntensity:.25});
 [[-3.5,4.6,-4],[4.2,4.3,-4.5],[0,-3.2,3],[-4.8,-1.5,-1]].forEach(([x,y,z])=>[[0,0,.5],[.5,-.08,.38],[-.5,-.1,.36],[.15,.2,.36]].forEach(([a,b,r])=>{const m=new THREE.Mesh(sp(r),G.bm);m.position.set(x+a,y+b,z);G.bulut.add(m)}));
 G.ates=[...Array(12)].map(()=>{const f=new THREE.Mesh(sp(.035,8),new THREE.MeshBasicMaterial({color:0xfff09a}));sc.add(f);return f});sc.add(G.yildiz,G.ay,G.gunes,G.bulut)}
function sahneAc(){const k=W.kelime,S=SAHNE[k];if(D)sc.remove(D.kok);if(!S){D=dun._||(dun._=dunya(-1));if(!D.har){ada(D,0,{agac:AGAC});D.har=()=>{}}}else D=dun[k]||(dun[k]=(w=>{w.har=S.kur(w);w.hay=S.hayalet;return w})(dunya(S.hayalet)));sc.add(D.kok)}
function ciz(w,h){
 const[i,u,d]=at(t),k=plan[i],p=plan[i?i-1:0],x=i?es(u/.55):1,A=H[p.ha],B=H[k.ha],mix=j=>A[j]+(B[j]-A[j])*x,n=mix(4),j0=i-4,ob=W.obekler.length;
 const sky=C(A[0]).lerp(C(B[0]),x);rn.setClearColor(sky);G.gok.intensity=mix(1);G.gun.color.copy(C(A[2]).lerp(C(B[2]),x));G.gun.intensity=mix(3);
 const q=j=>i<4||j0>j?1:j0==j?es(u/.7):(i==4?1-es(u/.5):0),wt=[...Array(ob)].map((_,j)=>q(j)),hg=i==2?1-.72*x:i==3?.28+.72*x:1;
 D.M.forEach(o=>{o.m.color.copy(KIL).lerp(o.b,wt[o.n]);if(o.n===D.hay){o.m.opacity=hg;o.m.depthWrite=hg>.9}});
 const eylem=i==0?es((u-.1)/1.3):i==1?1:i==2?0:i==3?es((u-.4)/2.6):j0==0?0:j0==1?es(u/2):1,gecmis=i==0?0:i==1?es(u/.8):i==2?1-x:i==3?es(u/.8):j0<ob-1?(i==4?1-x:0):es(u/1);
 D.har({eylem,gecmis,t,u,i});D.agac.forEach((g,j)=>g.rotation.z=.022*Math.sin(t*1.7+j));
 if(D.isik){D.isik.intensity=1.5*n;D.ampul.emissiveIntensity=n;D.huzme.material.opacity=.13*n}
 G.yildiz.material.opacity=n;G.yildiz.visible=G.ay.visible=n>.01;G.ay.position.set(3.2,-6+10.6*n,-9);const sy=mix(5);G.gunes.position.set(k.ha=="ikindi"&&j0>=0?1.2+3*u/d:3.4,sy,-9);G.gunes.visible=sy>-7;G.bulut.position.x=.3*Math.sin(t*.4);G.bulut.visible=n<.5;G.bm.color.copy(sky).lerp(C("#ffffff"),.75);
 G.ates.forEach((f,j)=>{f.visible=n>.5&&Math.sin(t*3+j*2)>-.4;f.position.set(3.7*Math.sin(j*2.4+t*.25),.7+.9*Math.abs(Math.sin(j+t*.5)),2.6*Math.cos(j*1.7+t*.2))});
 const cp=V(...k.k[0]).lerp(V(...k.k[2]),c01(u/d)),ct=V(...k.k[1]);if(i){cp.lerpVectors(V(...p.k[2]),cp,x);ct.lerpVectors(V(...p.k[1]),ct,x)}
 cp.sub(ct).multiplyScalar(dik?1.72:1.24).add(ct);cam.position.copy(cp);cam.lookAt(ct);cam.aspect=w/h;cam.setViewOffset(w,h,dik?0:-w*.2,dik?-h*.13:h*.035,w,h);cam.updateProjectionMatrix();rn.setPixelRatio(Math.min(2,devicePixelRatio||1));rn.setSize(w,h,false);rn.render(sc,cam)}
const renk=i=>ROL[W.rol[i]][0],bas=(s,i)=>i?s:s[0].toLocaleUpperCase("tr")+s.slice(1),EN=()=>W.obekler.map((o,i)=>o[0]+(i==W.obekler.length-1?".":"")),TR=()=>W.trSira.map((m,i)=>bas(W.obekler[m][1],i)+(i==W.trSira.length-1?".":""));
function ust(){
 const[i,u]=at(t),k=plan[i],p=plan[i?i-1:0],n=k.ha=="gece",gec=i==0||u>.25,ink=(gec?n:p.ha=="gece")?"#fff":"#17183f",koyu=ink=="#fff",buy=s=>s.length>8?" uz":"";let r="";
 if(i<3){const f=W.haller[i],P=[.5,0,1],a=i?P[i-1]:.5,z=a+(P[i]-a)*es(u/.5);r=`<div class="yaz" style="color:${ink}"><div class="en${f[0].length>10?" uz":""}" style="transform:scale(${i||u>.4?pop(u/.35+.35):1})">${esc(f[0])}</div><div class="tr" style="opacity:${c01((u-bar*.45)*6)}">${esc(f[1])}</div><div class="zam"><i style="left:calc(${z*100}% - ${z*2.2}cqw)"></i><span>dün</span><span>şimdi</span><span>yarın</span></div></div>`}
 else if(i==3){const y=2*bar,en=EN(),tr=TR(),s=(m,x,k)=>`<span style="${k>0?(koyu?`color:${renk(m)}`:`background:linear-gradient(transparent 62%,${renk(m)} 62%)`)+`;transform:translateY(${-.09*Math.sin(PI*c01(k))}em)`:"opacity:.4"}">${esc(x)}</span>`;
  r=`<div class="yaz" style="color:${ink}"><div class="cum">${en.map((x,m)=>s(m,x,c01(u/(y*.9)*en.length+.2-m))).join(" ")}</div><div class="cum">${tr.map((x,m)=>s(W.trSira[m],x,c01((u-y)/(y*.9)*tr.length+.2-m))).join(" ")}</div></div>`}
 else{const j=i-4,trk=u>bar,ch=(m,s,on,ak)=>`<span style="${ak?`background:${renk(m)};color:#17183f`:on?`color:${renk(m)}`:"opacity:.45"}">${esc(s)}</span>`;
  r=`<div class="yaz" style="color:${ink}"><div class="en${buy(W.obekler[j][0])}" style="transform:scale(${pop(u/.35+.35)})">${esc(W.obekler[j][0])}</div><div class="tr" style="opacity:${c01((u-bar+.1)*6)}">${esc(W.obekler[j][1])}</div></div><div class="bar"><div>${W.obekler.map((o,m)=>ch(m,o[0],m<=j,m==j&&!trk)).join("")}</div><div>${W.trSira.map(m=>ch(m,W.obekler[m][1],m<j||m==j&&trk,m==j&&trk)).join("")}</div></div>`}
 const g="#"+C(H[p.ha][0]).lerp(C(H[k.ha][0]),i?es(u/.55):1).getHexString();return`<div class="per" style="--g:${g}"></div><div class="no">${W.no} / ${video.toplam}</div>`+r}
const say=x=>x.toFixed(1).replace(".",",");
const draw=()=>{const b=$("ekran").getBoundingClientRect();if(ok)ciz(Math.max(2,Math.round(b.width)),Math.max(2,Math.round(b.height)));$("ov").innerHTML=ust();$("cubuk").value=t;$("sure").textContent=say(t)+" / "+say(plan.son)+" sn"};
// Ritim taslağı: Do minör
function muzik(from){
 ac=new(window.AudioContext||window.webkitAudioContext)();const out=ac.createGain(),cmp=ac.createDynamicsCompressor();out.gain.value=.5;out.connect(cmp);cmp.connect(ac.destination);c0=ac.currentTime+.08;const b4=bar/4,nb=ac.createBuffer(1,ac.sampleRate*.12,ac.sampleRate),da=nb.getChannelData(0);for(let i=0;i<da.length;i++)da[i]=Math.random()*2-1;
 const nota=(T,m,l,v,ty)=>{if(T<from-.01)return;const s=c0+T-from,o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=440*2**((m-69)/12);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.012);g.gain.exponentialRampToValueAtTime(.0008,s+l);o.connect(g);g.connect(out);o.start(s);o.stop(s+l+.02)};
 const vur=(T,l,v,f)=>{if(T<from-.01)return;const s=c0+T-from,b=ac.createBufferSource(),g=ac.createGain(),q=ac.createBiquadFilter();q.type="highpass";q.frequency.value=f;b.buffer=nb;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+l);b.connect(q);q.connect(g);g.connect(out);b.start(s);b.stop(s+l)};
 const kick=(T,v)=>{if(T<from-.01)return;const s=c0+T-from,o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(140,s);o.frequency.exponentialRampToValueAtTime(45,s+.12);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+.22);o.connect(g);g.connect(out);o.start(s);o.stop(s+.24)};
 const ch=[[60,63,67],[56,60,63],[58,63,67],[58,62,65]],N=Math.round(plan.son/bar);
 for(let b=0;b<N;b++){const T=b*bar,a=ch[b%4],ince=b>=7;for(let i=0;i<4;i++){if(!ince||i%2==0)kick(T+i*b4,ince?.45:.65);if(i%2)vur(T+i*b4,.1,.22,1500);vur(T+(i+.5)*b4,.04,.1,7000);nota(T+(i+.5)*b4,a[0]-24,.2,.3,"triangle");if(!ince)a.forEach(m=>nota(T+(i+.5)*b4,m,.16,.035,"sawtooth"))}
  [[0,0],[1,1],[2,2],[1,3]].forEach(([m,x])=>{nota(T+x*b4,a[m]+12,.5,.15,"sine");nota(T+x*b4,a[m]+24,.25,.04,"triangle")})}}
const dur=()=>{run=false;$("oynat").textContent="Oynat";if(ac){ac.close();ac=null}};
const adim=()=>{if(!run)return;t=t0+(ac&&ac.state=="running"?Math.max(0,ac.currentTime-c0):(performance.now()-p0)/1000);if(t>=plan.son){t=plan.son;dur()}draw();if(run)requestAnimationFrame(adim)};
const oyna=()=>{t0=t;run=true;p0=performance.now();$("oynat").textContent="Duraklat";if(ses)try{muzik(t)}catch(e){ac=null}requestAnimationFrame(adim)};
function sec(k,x=null,hash=true){dur();W=video.kelimeler.find(w=>w.kelime==k)||video.kelimeler[0];planla();if(ok)sahneAc();t=x==null?plan[3].s+bar*3.9:x;$("cubuk").max=plan.son;
 document.querySelectorAll("#kelimeler button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k==W.kelime));$("cumle").textContent=W.cumle;$("cumleTr").textContent=W.cumleTr;
 $("obek").innerHTML=W.obekler.map((o,i)=>`<button data-i="${i}" style="background:${renk(i)};filter:brightness(1.06)"><b>${esc(o[0])}</b>${esc(o[1])}<small>${ROL[W.rol[i]][1]}</small></button>`).join("");if(hash)history.replaceState(null,"","#"+W.kelime);draw()}
const git=()=>$("ekran").scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});
async function videoAc(id){video=await(await fetch(`veri/${id}.json`)).json();video.kelimeler.forEach((w,i)=>w.no=i+1);
 $("kelimeler").innerHTML=video.kelimeler.map(w=>`<button data-k="${esc(w.kelime)}">${esc(w.kelime)}</button>`).join("");$("tumBas").textContent=video.ad+": kelimeler ve cümleler";
 $("tum").innerHTML=video.kelimeler.map(w=>`<li><button data-k="${esc(w.kelime)}"><div>${w.haller.map(h=>`<b>${esc(h[0])}</b> ${esc(h[1])}`).join("<br>")}</div><div><strong>${esc(w.cumle)}</strong><span>${esc(w.cumleTr)}</span></div></button></li>`).join("");
 sec(decodeURIComponent(location.hash.slice(1)),null,false)}
$("oynat").onclick=()=>{if(run)return dur();if(t>=plan.son-.1||!$("oynat").dataset.b)t=0;$("oynat").dataset.b=1;oyna()};
$("cubuk").oninput=e=>{dur();$("oynat").dataset.b=1;t=+e.target.value;draw()};
$("ses").onclick=()=>{ses=!ses;$("ses").textContent=ses?"Ses açık":"Ses kapalı";$("ses").setAttribute("aria-pressed",ses);if(run){dur();oyna()}};
const yon=d=>{dik=d;$("ekran").classList.toggle("dik",d);$("yatay").setAttribute("aria-pressed",!d);$("dikey").setAttribute("aria-pressed",d);draw()};$("yatay").onclick=()=>yon(false);$("dikey").onclick=()=>yon(true);
$("kelimeler").onclick=e=>{const b=e.target.closest("button");if(b){sec(b.dataset.k,0);$("oynat").dataset.b=1;oyna()}};
$("tum").onclick=e=>{const b=e.target.closest("button");if(b){sec(b.dataset.k);git()}};
$("obek").onclick=e=>{const b=e.target.closest("button");if(b){dur();$("oynat").dataset.b=1;t=plan[4+ +b.dataset.i].s+bar*1.5;draw();git()}};
addEventListener("hashchange",()=>sec(decodeURIComponent(location.hash.slice(1)),null,false));
(async()=>{try{kur();$("ekran").prepend(rn.domElement)}catch(e){ok=false;$("hata").hidden=false}
 try{await document.fonts.load("700 40px Fredoka","ağşıİ")}catch(e){}
 const v=await(await fetch("veri/videolar.json")).json();if(v.length>1){$("videolar").innerHTML=v.map((x,i)=>`<button data-v="${esc(x)}" aria-pressed="${i==v.length-1}">Video ${i+1}</button>`).join("");$("videolar").onclick=e=>{const b=e.target.closest("button");if(b){$("videolar").querySelectorAll("button").forEach(q=>q.setAttribute("aria-pressed",q==b));videoAc(b.dataset.v)}}}
 await videoAc(v[v.length-1]);const ro=new ResizeObserver(()=>{if(!run)draw()});ro.observe($("ekran"))})();
window.__ada={git:x=>{dur();t=x;draw()},sec,yon,get plan(){return plan},get run(){return run},get t(){return t}};
}
