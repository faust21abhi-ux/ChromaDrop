
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
  button.classList.add('active');
  const filter=button.dataset.filter;
  document.querySelectorAll('.piece').forEach(piece=>piece.hidden=filter!=='all'&&piece.dataset.kind!==filter);
}));
document.getElementById('contactForm').addEventListener('submit',event=>{
  event.preventDefault();
  document.getElementById('formNote').textContent='Thanks! This demo form is ready to connect to your email or store platform.';
});

// Short, automatically advancing featured-art slideshow.
(()=>{
 const slides=[...document.querySelectorAll('.cd-slide')];
 const dots=[...document.querySelectorAll('.cd-slide-dot')];
 const number=document.getElementById('cdSlideNumber');
 const frame=document.querySelector('.cd-slideshow');
 if(!slides.length||!frame)return;
 let current=0,timer;
 function show(index){current=(index+slides.length)%slides.length;slides.forEach((el,i)=>{el.classList.toggle('active',i===current);el.setAttribute('aria-hidden',i===current?'false':'true')});dots.forEach((el,i)=>el.classList.toggle('active',i===current));if(number)number.textContent=String(current+1).padStart(2,'0')}
 function start(){clearInterval(timer);timer=setInterval(()=>show(current+1),4200)}
 document.getElementById('cdPrev')?.addEventListener('click',()=>{show(current-1);start()});
 document.getElementById('cdNext')?.addEventListener('click',()=>{show(current+1);start()});
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>{show(i);start()}));
 frame.addEventListener('mouseenter',()=>clearInterval(timer));frame.addEventListener('mouseleave',start);
 frame.addEventListener('focusin',()=>clearInterval(timer));frame.addEventListener('focusout',start);
 show(0);start();
})();


/* ---- Additional page and checkout behavior ---- */


(()=>{
 const overlay=document.getElementById('cdOverlay');
 const detail=document.getElementById('cdDetail');
 const checkout=document.getElementById('cdCheckout');
 const success=document.getElementById('cdSuccess');
 let selected=null;
 const items=[
  {title:'Sunset in Motion',desc:'An expressive abstract acrylic study, full of warm movement and unexpected color.',price:180,type:'Painting · Original study',cls:'a1'},
  {title:'Blue Frequency',desc:'A cool-toned fine art print with a calm, atmospheric presence.',price:95,type:'Photography · Fine art print',cls:'a2'},
  {title:'Soft Geometry',desc:'A mixed-media composition exploring shape, balance, and organic form.',price:240,type:'Painting · Mixed media',cls:'a3'},
  {title:'Lavender Hour',desc:'A dreamy color-study print with soft contrast and a quiet mood.',price:110,type:'Photography · Art print',cls:'a4'},
  {title:'Golden Drift',desc:'A bold original canvas work with sculptural shapes and sunlit tones.',price:320,type:'Painting · Original canvas',cls:'a5'},
  {title:'Quiet Shapes',desc:'A limited-edition photographic study with a serene, modern palette.',price:125,type:'Photography · Limited edition',cls:'a6'}
 ];
 function show(which){
  detail.style.display=which==='detail'?'grid':'none';
  checkout.classList.toggle('show',which==='checkout');
  success.classList.toggle('show',which==='success');
 }
 function openItem(item){
  selected=item;
  document.getElementById('cdTitle').textContent=item.title;
  document.getElementById('cdDescription').textContent=item.desc;
  document.getElementById('cdPrice').textContent='$'+item.price;
  document.getElementById('cdType').textContent=item.type.toUpperCase();
  document.getElementById('cdSummaryName').textContent=item.title;
  document.getElementById('cdSummaryPrice').textContent='$'+item.price;
  const art=document.getElementById('cdDetailArt');art.className='cd-art-preview '+item.cls;
  document.getElementById('cdCheckoutArt').className='cd-checkout-art '+item.cls;
  show('detail');overlay.classList.add('open');document.body.classList.add('cd-lock');
 }
 function close(){overlay.classList.remove('open');document.body.classList.remove('cd-lock');}
 document.querySelectorAll('.piece').forEach((piece,i)=>{
  piece.setAttribute('tabindex','0');piece.setAttribute('role','button');
  piece.setAttribute('aria-label','View '+items[i].title+' details');
  piece.addEventListener('click',()=>openItem(items[i]));
  piece.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openItem(items[i]);}});
 });
 document.getElementById('cdProceed').addEventListener('click',()=>{
  show('checkout');document.getElementById('cdCheckoutArt').style.animation='none';
  requestAnimationFrame(()=>{document.getElementById('cdCheckoutArt').style.animation='';});
 });
 document.getElementById('cdBack').addEventListener('click',close);
 document.getElementById('cdReturn').addEventListener('click',()=>show('detail'));
 document.getElementById('cdClose').addEventListener('click',close);
 overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.classList.contains('open'))close();});
 document.getElementById('cdDemoForm').addEventListener('submit',e=>{
  e.preventDefault();
  const name=new FormData(e.currentTarget).get('name');
  document.getElementById('cdSuccessText').textContent='Thanks, '+name+'! Your '+selected.title+' sample order is complete.';
  show('success');
 });
 document.getElementById('cdDone').addEventListener('click',close);
})();
