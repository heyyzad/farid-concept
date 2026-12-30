const $=(s,e=document)=>e.querySelector(s);
const SETS={
 living:['Living Library, Johor Botanical Garden',['Master plan','Concept and planting strategy','Enlargement 01, transformation area','Enlargement 02, discovery area','Enlargement 03, health area','Site inventory','Site analysis','Zoning and circulation']],
 gaong:['Pesona Wisata, Kampung Padang Gaong',['Enlargement plan','Detail area 1','Detail area 2','Inventory, village clusters','Inventory, archaeological sites']],
 klang:['Digital Pulse, North Klang',['Master plan','Enlargement plan, Central Pulse','Supporting details','Conceptual development','Synthesis, issue 02','Synthesis, issue 02 part two','Initial solution','Circulation']],
 court:['Courtyard, Alam Bina, UiTM Puncak Alam',['Master plan, Leafy Minimalist']],
 gis:['GIS in landscape architecture, Kuala Selangor',['Flash flood prevention, sheet 1','Flash flood prevention, sheet 2']],
 daerah:['Regional landscape planning, Kuala Selangor',['Regional inventory and master plan','Enlargement plan, palm oil waterway']],
 ribut:['Stormwater management, Kolej Zamrud',['Grey to green infrastructure']],
 sabak:['Community and urban design, Sabak Bernam',['Master plan','Bungalow enlargement','Section and perspective']],
 bulat:['Bulatan Sejahtera, Shah Alam',['View from above','Entrance sign','Planting beds','Plan','Master planning board']],
 cad:['Shelter and timber bridge, UiTM Puncak Alam',['Shelter: plan, section and elevation','Timber bridge: plan, elevation and railing']],
};
const R=$('.reader'),pane=$('.pane',R),pic=$('img',pane);let set,no,s=1,x=0,y=0,fit=1,pts=new Map,gap=0;
const put=()=>{const W=pane.clientWidth,H=pane.clientHeight,w=pic.naturalWidth*s,h=pic.naturalHeight*s;x=w<=W?(W-w)/2:Math.min(0,Math.max(W-w,x));y=h<=H?(H-h)/2:Math.min(0,Math.max(H-h,y));pic.style.transform=`translate(${x}px,${y}px) scale(${s})`;$('.out',R).disabled=s<=fit*1.01;$('.in',R).disabled=s>=Math.max(2,fit*6)*.99};
const zoom=(f,cx=pane.clientWidth/2,cy=pane.clientHeight/2)=>{const n=Math.min(Math.max(2,fit*6),Math.max(fit,s*f));x=cx-(cx-x)*n/s;y=cy-(cy-y)*n/s;s=n;put()};
const reset=()=>{if(!pic.naturalWidth)return;fit=Math.min(pane.clientWidth/pic.naturalWidth,pane.clientHeight/pic.naturalHeight,1)*.97;s=fit;x=y=0;put()};
function show(k,i){set=k;no=i;const n=SETS[k][1];$('h1',R).textContent=n[i-1];$('header p',R).textContent=SETS[k][0];$('.count',R).textContent=`${i} of ${n.length}`;$('.prev',R).disabled=i<2;$('.next',R).disabled=i>=n.length;pane.classList.add('wait');pic.style.visibility='hidden';pic.alt=`${n[i-1]}. ${SETS[k][0]}`;pic.src=`img/s/${k}-${i}.webp`}
pic.onload=()=>{pane.classList.remove('wait');pic.style.visibility='';reset()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(!b)return;e.preventDefault();const[k,i]=b.dataset.open.split(':');R.showModal();show(k,+i)});
$('.shut',R).onclick=()=>R.close();$('.in',R).onclick=()=>zoom(1.6);$('.out',R).onclick=()=>zoom(1/1.6);$('.prev',R).onclick=()=>show(set,no-1);$('.next',R).onclick=()=>show(set,no+1);
R.addEventListener('keydown',e=>{if(e.key==='ArrowRight'&&no<SETS[set][1].length)show(set,no+1);if(e.key==='ArrowLeft'&&no>1)show(set,no-1);if(e.key==='+'||e.key==='=')zoom(1.6);if(e.key==='-')zoom(1/1.6)});
pane.addEventListener('wheel',e=>{e.preventDefault();const r=pane.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.0016),e.clientX-r.left,e.clientY-r.top)},{passive:false});
pane.addEventListener('dblclick',e=>{const r=pane.getBoundingClientRect();s>fit*1.05?reset():zoom(3,e.clientX-r.left,e.clientY-r.top)});
pane.addEventListener('pointerdown',e=>{pane.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);pane.classList.add('drag');gap=0});
pane.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const r=pane.getBoundingClientRect();
 if(pts.size===1){x+=e.clientX-p[0];y+=e.clientY-p[1];put()}pts.set(e.pointerId,[e.clientX,e.clientY]);
 if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)zoom(d/gap,(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top);gap=d}});
for(const t of['pointerup','pointercancel'])pane.addEventListener(t,e=>{pts.delete(e.pointerId);gap=0;if(!pts.size)pane.classList.remove('drag')});
addEventListener('resize',()=>R.open&&reset());


/* muka depan: warna hidup dalam pelan, ikut penunjuk, dan penuh bila diskrol */
{const c=$('.cover');if(c){const l=$('.plan .colour',c),still=matchMedia('(prefers-reduced-motion: reduce)').matches,rest=[50,58];let x=50,y=58,r=0,tx=50,ty=58,base=0,near=0,run=0;
const put=()=>{l.style.setProperty('--x',x.toFixed(2)+'%');l.style.setProperty('--y',y.toFixed(2)+'%');l.style.setProperty('--r',r.toFixed(2)+'%')};
const goal=()=>{const k=Math.min(1,Math.max(0,scrollY/(innerHeight*.45)));return Math.max(base,base&&(near?24:base)+k*75)};
const step=()=>{const g=goal();x+=(tx-x)*.12;y+=(ty-y)*.12;r+=(g-r)*.055;put();if(Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(g-r)>.08)requestAnimationFrame(step);else run=0},go=()=>{if(!run){run=1;requestAnimationFrame(step)}};
if(still){r=28;put()}else{
 const img=$('.plan .colour',c),mula=()=>setTimeout(()=>{base=95;go();setTimeout(()=>{base=24;go()},2300)},900);img.complete?mula():img.onload=mula;
 const at=e=>{const b=l.getBoundingClientRect();near=1;tx=Math.min(96,Math.max(4,(e.clientX-b.left)/b.width*100));ty=Math.min(96,Math.max(4,(e.clientY-b.top)/b.height*100));go()};
 c.addEventListener('pointermove',e=>e.pointerType==='mouse'&&at(e));c.addEventListener('click',at);c.addEventListener('pointerleave',()=>{near=0;[tx,ty]=rest;go()});addEventListener('scroll',()=>scrollY<innerHeight&&go(),{passive:true})}}}
/* footer: pelan malam dimuat bila hampir, cahaya ikut penunjuk atau skrol */
{const f=$('.end'),still=matchMedia('(prefers-reduced-motion: reduce)').matches,set=(x,y)=>{f.style.setProperty('--x',x+'%');f.style.setProperty('--y',y+'%')};let used=false;
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){f.classList.add('on');o.disconnect()}},{rootMargin:'900px'}).observe(f);
const at=e=>{const r=f.getBoundingClientRect();used=true;set((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100)};f.addEventListener('pointermove',at);f.addEventListener('pointerdown',at);
if(!still)addEventListener('scroll',()=>{if(used&&matchMedia('(hover:hover)').matches)return;const r=f.getBoundingClientRect();if(r.top>innerHeight)return;const k=Math.min(1,Math.max(0,(innerHeight-r.top)/r.height));set(20+k*55,92-k*36)},{passive:true});
const b=$('[data-copy]');b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied'}catch{b.textContent='Hold the address to copy'}setTimeout(()=>b.textContent='Copy email',2200)}}
