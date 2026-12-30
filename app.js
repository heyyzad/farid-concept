const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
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

/* pelan utama: warna tumbuh dalam sempadan */
const seed=$('#seed'),tone=$('.tone');let grown=false,raf;
function grow(to,ms=2600){cancelAnimationFrame(raf);const from=+seed.getAttribute('r'),t0=performance.now();grown=to>0;tone.textContent=grown?'Back to the line drawing':'Colour the plan';
 if(still){seed.setAttribute('r',to);return}
 const f=t=>{const k=Math.min(1,Math.max(0,(t-t0)/ms)),e=k<.5?2*k*k:1-(-2*k+2)**2/2;seed.setAttribute('r',from+(to-from)*e);if(k<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
tone.onclick=()=>grow(grown?0:700,1500);
const first=()=>setTimeout(()=>grow(700),still?0:1700);const pc=$('#warna');
{const i=new Image;i.onload=i.onerror=first;i.src=pc.getAttribute('href')}
$$('[data-spot]').forEach(e=>{const all=$$(`[data-spot="${e.dataset.spot}"]`),s=v=>()=>all.forEach(x=>x.classList.toggle('on',v));e.addEventListener('pointerenter',s(true));e.addEventListener('pointerleave',s(false));e.addEventListener('focus',s(true));e.addEventListener('blur',s(false))});

/* tukar gambar */
$$('[data-swap]').forEach(box=>{const im=$$('.view img',box),bt=$$('button',box);
 const go=i=>{if(bt[i].getAttribute('aria-pressed')==='true')return;im.forEach(x=>x.classList.remove('was'));const on=im.find(x=>x.classList.contains('on'));on.classList.add('was');on.classList.remove('on');im[i].classList.remove('was');void im[i].offsetWidth;im[i].classList.add('on');bt.forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
 bt.forEach((b,i)=>{b.onclick=()=>go(i);if(box.dataset.swap==='hover')b.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&go(i))})});

/* peta Klang */
{const c=$('.city'),mv=$('.move',c),all=$$('[data-pulse]',c);let cur=null;const Z=2.3;
 const go=n=>{cur=cur===n?null:n;const p=cur&&$(`.pin[data-pulse="${cur}"]`,c);
  if(p){const x=parseFloat(p.style.left),y=parseFloat(p.style.top),t=v=>Math.min(0,Math.max(100-100*Z,50-v*Z));mv.style.transform=`translate(${t(x)}%,${t(y)}%) scale(${Z})`;mv.style.setProperty('--k',1/Z)}else{mv.style.transform='';mv.style.setProperty('--k',1)}
  all.forEach(b=>b.setAttribute('aria-pressed',b.dataset.pulse===cur))};
 all.forEach(b=>b.onclick=()=>go(b.dataset.pulse))}

/* helaian */
$$('.sheets').forEach(u=>{const k=u.dataset.set;u.innerHTML=SETS[k][1].map((n,i)=>`<li><button data-open="${k}:${i+1}"><img src="img/t/${k}-${i+1}.webp" alt="" loading="lazy" width="420" height="594"><span>${n}</span></button></li>`).join('')});
const R=$('.reader'),pane=$('.pane',R),pic=$('img',pane);let set,no,s=1,x=0,y=0,fit=1,pts=new Map,gap=0;
const put=()=>{const W=pane.clientWidth,H=pane.clientHeight,w=pic.naturalWidth*s,h=pic.naturalHeight*s;x=w<=W?(W-w)/2:Math.min(0,Math.max(W-w,x));y=h<=H?(H-h)/2:Math.min(0,Math.max(H-h,y));pic.style.transform=`translate(${x}px,${y}px) scale(${s})`;$('.out',R).disabled=s<=fit*1.01;$('.in',R).disabled=s>=Math.max(2,fit*6)*.99};
const zoom=(f,cx=pane.clientWidth/2,cy=pane.clientHeight/2)=>{const n=Math.min(Math.max(2,fit*6),Math.max(fit,s*f));x=cx-(cx-x)*n/s;y=cy-(cy-y)*n/s;s=n;put()};
const reset=()=>{if(!pic.naturalWidth)return;fit=Math.min(pane.clientWidth/pic.naturalWidth,pane.clientHeight/pic.naturalHeight,1)*.97;s=fit;x=y=0;put()};
function show(k,i){set=k;no=i;const n=SETS[k][1];$('h1',R).textContent=n[i-1];$('header p',R).textContent=SETS[k][0];$('.count',R).textContent=`${i} of ${n.length}`;$('.prev',R).disabled=i<2;$('.next',R).disabled=i>=n.length;pane.classList.add('wait');pic.style.visibility='hidden';pic.alt=`${n[i-1]}. ${SETS[k][0]}`;pic.src=`img/s/${k}-${i}.webp`}
pic.onload=()=>{pane.classList.remove('wait');pic.style.visibility='';reset()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(!b)return;e.preventDefault();const[k,i]=b.dataset.open.split(':');R.showModal();show(k,+i)});
$$('.spot').forEach(g=>g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();g.dispatchEvent(new MouseEvent('click',{bubbles:true}))}}));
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

/* jalur foto: seret dengan tetikus */
{const st=$('.strip');let d=null;st.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;d=[e.clientX,st.scrollLeft];st.setPointerCapture(e.pointerId);st.classList.add('drag')});st.addEventListener('pointermove',e=>{if(d)st.scrollLeft=d[1]-(e.clientX-d[0])});for(const t of['pointerup','pointercancel'])st.addEventListener(t,()=>{d=null;st.classList.remove('drag')})}

/* menu ikut bahagian */
{const L=$$('.bar nav a'),o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)L.forEach(a=>a.hash==='#'+e.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-45% 0px -50% 0px'});$$('main>section,footer.end').forEach(t=>o.observe(t))}

/* footer: cahaya ikut penunjuk, atau ikut skrol di telefon */
{const f=$('.end');let used=false;const set=(x,y)=>{f.style.setProperty('--x',x+'%');f.style.setProperty('--y',y+'%')};
 const at=e=>{const r=f.getBoundingClientRect();used=true;set((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100)};
 f.addEventListener('pointermove',at);f.addEventListener('pointerdown',at);
 if(!still)addEventListener('scroll',()=>{if(used&&matchMedia('(hover:hover)').matches)return;const r=f.getBoundingClientRect();if(r.top>innerHeight)return;const k=Math.min(1,Math.max(0,(innerHeight-r.top)/r.height));set(18+k*58,88-k*44)},{passive:true})}
{const b=$('[data-copy]');b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied'}catch{b.textContent='Press and hold the address to copy'}setTimeout(()=>b.textContent='Copy email',2200)}}
