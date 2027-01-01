(()=>{
const articles=[document.querySelector('#pieces article')];
 const opt=document.getElementById('usage-choice'),pref='haws.usage.v1';
 const blocked=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1';
 try{opt.checked=!blocked&&localStorage.getItem(pref)==='yes'}catch{}
 if(blocked){opt.disabled=true;opt.parentElement.append(' Disabled by your browser privacy settings.')}
 const source=new URLSearchParams(location.search).get('utm_source')?.toLowerCase();
 let channel=['instagram','tiktok','email'].includes(source)?source:'other';
 try{
   if(source||!sessionStorage.getItem('haws.source')){
     if(opt.checked)sessionStorage.setItem('haws.source',channel);
   }else if(opt.checked)channel=sessionStorage.getItem('haws.source');
 }catch{}
 function tally(kind,item){
   if(blocked||!opt.checked||!item)return;
   const body=JSON.stringify({kind,item:Number(item),origin:channel});
   fetch('https://ukwpjydngjndtszfiktk.supabase.co/rest/v1/rpc/haws_count',{method:'POST',headers:{'Content-Type':'application/json',apikey:'sb_publishable_2uGkC3jV7BRjp-9zZKWpwg_PMYP5dnx'},body,keepalive:true,referrerPolicy:'no-referrer',credentials:'omit'}).catch(()=>{});
 }
 opt.onchange=()=>{
   try{localStorage.setItem(pref,opt.checked?'yes':'no');if(opt.checked)sessionStorage.setItem('haws.source',channel);else sessionStorage.removeItem('haws.source')}catch{}
   if(opt.checked)tally('view',document.querySelector('#pieces article:not([hidden])')?.dataset.num);
 };
 document.querySelectorAll('.share-piece').forEach(link=>{
   link.onclick=async e=>{
     if(e.metaKey||e.ctrlKey||e.shiftKey||!navigator.clipboard)return;
     e.preventDefault();
     try{await navigator.clipboard.writeText(link.href);link.textContent='Link copied';setTimeout(()=>link.textContent='Copy product link',2300)}
     catch{location.href=link.href}
   };
 });

 function event(name,details={}){if(name==="haws_product_view")tally("view",details.product_id);if(name==="haws_checkout_click")tally("click",details.product_id);window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:name,...details});}
 document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const article=a.closest('#pieces article');if(article&&a.closest('.purchase'))event('haws_checkout_click',{product_id:article.dataset.num.padStart(3,'0'),product_name:article.querySelector('h3').textContent,link_url:a.href});});
 for(const article of articles){
   const gallery=article.querySelector('.media .drop-gallery');
   if(gallery.children.length<2)continue;
   const bar=document.createElement('div');
   bar.className='shop-controls';
   bar.innerHTML='<button aria-label="Previous image">←</button><span aria-live="polite"></span><button aria-label="Next image">→</button>';
   gallery.after(bar);
   const index=()=>Math.round(gallery.scrollLeft/(gallery.clientWidth||1));
   const options=article.querySelectorAll('[data-slide]');
   const views=article.querySelectorAll('[data-view]');
   let chosen=1;
   const go=i=>{gallery.scrollTo({left:gallery.clientWidth*i,behavior:'instant'});update()};
   const update=()=>{
     const i=index(), shot=gallery.children[i];
     if(!shot)return;
     const mode=shot.classList.contains('worn')?'model':shot.classList.contains('texture')?'detail':article.classList.contains('originals')?'original':'piece';
     bar.querySelector('span').textContent=(i+1)+' / '+gallery.children.length;
     if(mode==='piece'||mode==='original'){
       chosen=i;
       const source=shot.querySelector('img'), detail=gallery.querySelector('.detail-zoom img');
       if(source && detail && source.src!==detail.src){detail.src=source.src;detail.alt=source.alt;}
     }
     for(const option of options)option.setAttribute('aria-pressed',String(shot.dataset.color ? shot.dataset.color===option.dataset.color : mode!=='model' && Math.floor((chosen-1)/2)*2===Number(option.dataset.slide)));
     for(const view of views)view.setAttribute('aria-pressed',String(view.dataset.view===mode));
     for(const [ix,f] of [...gallery.children].entries()){
       const b=f.querySelector('.cb-expand');if(b)b.tabIndex=ix===i?0:-1;
     }
   };
   for(const option of options)option.onclick=()=>{
     const current=gallery.children[index()];
     if(!option.dataset.color || !current) return go(1+Number(option.dataset.slide));
     const frames=[...gallery.children];
     const sameView=frames.findIndex(f=>f.dataset.color===option.dataset.color && f.dataset.angle===current.dataset.angle);
     const first=frames.findIndex(f=>f.dataset.color===option.dataset.color);
     if(first>=0) go(sameView>=0?sameView:first);
   };
   for(const view of views)view.onclick=()=>{
      const mode=view.dataset.view;
      article.classList.toggle('originals',mode==='original');
      const frames=[...gallery.children];
      const supplier=frames.findIndex(f=>!f.matches('.worn,.texture'));
      const color=frames[index()]?.dataset.color;
      if(color){
        const target=frames.findIndex(f=>f.dataset.color===color && f.dataset.angle===(mode==='model'?'model':'front'));
        if(target>=0)return go(target);
        return;
      }
      const desired=mode==='model'?frames.findIndex(f=>f.matches('.worn')):mode==='detail'?frames.findIndex(f=>f.matches('.texture')):frames[chosen]&&!frames[chosen].matches('.worn,.texture')?chosen:supplier;
      go(Math.max(0,desired));
   };
   gallery.addEventListener('scroll',update,{passive:true});update();
   const step=d=>{const n=gallery.children.length;if(n)go((index()+d+n)%n)};
   bar.firstChild.onclick=()=>step(-1);bar.lastChild.onclick=()=>step(1);
   gallery.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}});
 }

event('haws_product_view',{product_id:articles[0].dataset.num.padStart(3,'0')});
})();