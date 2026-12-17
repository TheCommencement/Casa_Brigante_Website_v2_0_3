(() => {
'use strict';
const api='https://ukwpjydngjndtszfiktk.supabase.co/rest/v1/';
const apikey='sb_publishable_2uGkC3jV7BRjp-9zZKWpwg_PMYP5dnx';
async function request(path,data){
 const result=await fetch(api+path,{headers:{apikey,...(data?{'Content-Type':'application/json',Prefer:'return=minimal'}:{})},method:data?'POST':'GET',body:data?JSON.stringify(data):undefined,cache:'no-store',signal:AbortSignal.timeout(15000)});
 if(!result.ok)throw Error('Request failed');
 if(!data)return result.json();
}
for(const form of document.querySelectorAll('.cb-form')){
 const submit=form.querySelector('button'),status=form.querySelector('[role=status]'),review=form.dataset.book;
 submit.disabled=false;
 form.onsubmit=async e=>{
  e.preventDefault();
  if(submit.disabled)return;
  const input=new FormData(form);
  const topics=form.dataset.topic?[form.dataset.topic]:input.getAll('topics');
  if(!review&&!topics.length){status.textContent='Choose at least one type of update.';return}
  const data=review?{book:review,byline:input.get('byline').trim(),body:input.get('body').trim(),consent:input.has('consent')}:{email:input.get('email').trim().toLowerCase(),topics,consent:true};
  if(review&&(!data.byline||data.body.length<12)){status.textContent='Add your display name and at least 12 characters of review text.';return}
  if(!review&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)){status.textContent='Enter a complete email address.';return}
  submit.disabled=true;
  status.textContent='Sending…';
  try{
   await request(review?'casa_reviews':'casa_updates',data);
   form.reset();
   status.textContent=review?'Thank you. Your review is waiting for approval.':'You’re on the list. Your preferences have been saved.';
   submit.hidden=true;
   form.addEventListener('input',()=>{submit.hidden=false;submit.disabled=false;status.textContent=''},{once:true});
  }catch{status.textContent='Couldn’t confirm your submission. Please try again or contact Casa through Inquiries.';submit.disabled=false}
 };
}
const list=document.querySelector('[data-reviews]');
if(list){
 request('casa_reviews?select=byline,body&book=eq.'+encodeURIComponent(list.dataset.reviews)+'&order=created_at.desc&limit=12').then(rows=>{
  if(!rows.length)list.textContent='Finished the book? Share what stayed with you.';
  rows.forEach(({body,byline})=>{
   const quote=document.createElement('blockquote'),name=document.createElement('cite');
   quote.textContent=body;name.textContent=byline;quote.append(name);list.append(quote);
  });
 }).catch(()=>{list.textContent='Reviews are temporarily unavailable.'});
}
const mood=document.querySelector('#mood');
if(mood){
 const update=()=>document.querySelectorAll('.cb-choice').forEach((c,i)=>c.hidden=mood.value!==String(i));
 mood.onchange=update;update();
}
const pair=document.querySelector('.cb-pair');
if(pair){
 const inputs=[...pair.querySelectorAll('input')],button=document.querySelector('.cb-checkout');
 function choose(){
  const picks=inputs.filter(x=>x.checked);
  inputs.forEach(x=>x.disabled=!x.checked&&picks.length>=2);
  button.setAttribute('aria-disabled',String(picks.length!==2));
  if(picks.length===2){
   const url=new URL(button.dataset.payment);
   url.searchParams.set('client_reference_id','signed_'+picks.map(x=>x.value).join('__'));
   button.href=url.href;
  }else button.removeAttribute('href');
  pair.querySelector('[role=status]').textContent=picks.length===2?picks.map(x=>x.parentElement.textContent.trim()).join(' + '):picks.length?'Choose one more title.':'Select two titles to continue.';
 }
 pair.onchange=choose;window.addEventListener('pageshow',choose);choose();
}
if(!document.querySelector('.drop-shot')||!window.HTMLDialogElement)return;
const dialog=document.createElement('dialog');
dialog.className='cb-view';dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-label','Product photos');
dialog.innerHTML='<div class="cb-view-bar"><button type="button" data-back aria-label="Previous photo">‹</button><span aria-live="polite"></span><button type="button" data-next aria-label="Next photo">›</button><button type="button" data-zoom>Zoom in</button><button type="button" data-close>Close</button></div><div class="cb-pan"><div class="drop-gallery"></div></div>';
let group=[],current=0,origin;
const pan=dialog.querySelector('.cb-pan'),stage=pan.firstChild,zoom=dialog.querySelector('[data-zoom]');
function scale(on){
 pan.classList.toggle('magnify',on);zoom.textContent=on?'Zoom out':'Zoom in';
 pan.scrollLeft=(pan.scrollWidth-pan.clientWidth)/2;pan.scrollTop=(pan.scrollHeight-pan.clientHeight)/2;
}
function display(index){
 current=(index+group.length)%group.length;
 const source=group[current],copy=source.cloneNode(true);
 copy.querySelectorAll('button').forEach(b=>b.remove());
 copy.querySelectorAll('img').forEach(i=>i.loading='eager');
 stage.className=source.parentElement.className;
 stage.replaceChildren(copy);
 copy.dispatchEvent(new CustomEvent('casa:photo',{bubbles:true}));
 dialog.querySelector('.cb-view-bar span').textContent=(current+1)+' / '+group.length;
 scale(false);
}
dialog.querySelector('[data-back]').onclick=()=>display(current-1);
dialog.querySelector('[data-next]').onclick=()=>display(current+1);
dialog.querySelector('[data-close]').onclick=()=>dialog.close();
zoom.onclick=()=>scale(!pan.classList.contains('magnify'));
dialog.onkeydown=e=>{if(!pan.classList.contains('magnify')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();display(current+(e.key==='ArrowRight'?1:-1))}};
dialog.onclose=()=>{stage.replaceChildren();dialog.remove();origin?.focus({preventScroll:true})};
for(const fig of document.querySelectorAll('.drop-shot')){
 const open=document.createElement('button');open.className='cb-expand';open.type='button';
 open.setAttribute('aria-label','Enlarge '+fig.closest('article').querySelector('h3')?.textContent+' '+fig.querySelector('figcaption').textContent);
 open.onclick=()=>{
  origin=open;group=[...fig.parentElement.querySelectorAll('figure')];
  fig.closest('article').append(dialog);dialog.showModal();display(group.indexOf(fig));
 };
 fig.append(open);
}
})();