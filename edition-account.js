(()=>{
'use strict';
const root='https://ukwpjydngjndtszfiktk.supabase.co',apikey='sb_publishable_2uGkC3jV7BRjp-9zZKWpwg_PMYP5dnx',slug=document.body.dataset.edition||'octobers-change',key='casa.reader.auth.1';
let session=null,refreshing;
try{session=JSON.parse(sessionStorage.getItem(key))}catch{}
function persist(s){session=s?{access_token:s.access_token,refresh_token:s.refresh_token,expires_at:s.expires_at,user:s.user.id,email:s.user.email}:null;
 try{if(session)sessionStorage.setItem(key,JSON.stringify(session));else sessionStorage.removeItem(key)}catch{}}
async function request(path,data,token){
 const headers={apikey};if(token)headers.Authorization='Bearer '+token;
 if(data){headers['Content-Type']='application/json';if(!path.includes('rpc/'))headers.Prefer='resolution=merge-duplicates,return=minimal'}
 const r=await fetch(root+path,{method:data?'POST':'GET',headers,body:data?JSON.stringify(data):undefined,cache:'no-store',referrerPolicy:'no-referrer',keepalive:!!data,signal:AbortSignal.timeout(15000)});
 if(!r.ok)throw Error('Request failed');const raw=await r.text();return raw?JSON.parse(raw):null
}
async function fresh(){
 if(!session)throw Error('Login needed');
 if(session.expires_at*1000<Date.now()+60000){
 const old=session;
 refreshing??=request('/auth/v1/token?grant_type=refresh_token',{refresh_token:session.refresh_token}).then(s=>{if(session===old)persist(s)}).finally(()=>refreshing=null);
 await refreshing}
 return session.access_token
}
async function api(path,data){return request('/rest/v1/'+path,data,await fresh())}
window.casaEdition={api,slug,signedIn:()=>!!session,token:fresh};
const host=document.querySelector('#digital-editions');if(!host)return;
let poll=0;
const readers={'loyal-2-the-lie':'loyal-reader.html','a-song-she-wrote':'song-reader.html','octobers-change':'october-reader.html','when-love-was-enough':'when-love-reader.html'};
const params=new URLSearchParams(location.search),paidParam=params.get('paid'),paid=paidParam==='1'?'octobers-change':paidParam==='digital-collection'?'digital-collection':paidParam&&Object.hasOwn(readers,paidParam)?paidParam:null;
async function init(){
 const catalog=request('/rest/v1/casa_editions?select=slug,title,cents,checkout&order=slug.asc').catch(()=>null);
 host.hidden=false;
 const hint=host.querySelector('[data-hint]'),send=host.querySelector('[data-request]'),status=host.querySelector('[role=status]'),form=host.querySelector('form'),out=host.querySelector('[data-out]'),list=host.querySelector('[data-books]'),code=form.elements.code,mail=form.elements.email,submit=form.querySelector('button[type=submit]');
 const pending='casa.pending.email';
 if(paid)hint.textContent=(paid==='digital-collection'?'Library Edition Collection':paid==='loyal-2-the-lie'?'Loyal 2 the Lie':paid==='a-song-she-wrote'?'A Song She Wrote':paid==='octobers-change'?'October’s Change':'When Love Was Enough')+(paid==='digital-collection'?' · Enter your checkout email to unlock all four novels.':' · Enter your checkout email to read online or download your EPUB.');
 function clearPending(){try{sessionStorage.removeItem(pending)}catch{}}
 try{const p=JSON.parse(sessionStorage.getItem(pending));if(p&&Date.now()-p.time<3600000)mail.value=p.email;else clearPending()}catch{}
 function focusLogin(){if(!session&&['#sign-in','#digital-editions'].includes(location.hash)){host.scrollIntoView({block:'center'});(mail.value?code:mail).focus({preventScroll:true})}}
 window.addEventListener('hashchange',focusLogin);focusLogin();
 function toggle(on){form.hidden=hint.hidden=on;out.hidden=!on;host.querySelector('h2').textContent=on?'Library Editions':'Library sign-in'}
 out.onclick=()=>{document.dispatchEvent(new Event('casa-signed-out'));clearTimeout(poll);list.replaceChildren();const t=session?.access_token;persist(null);clearPending();toggle(false);form.reset();mail.value='';code.value='';status.textContent='Signed out.';if(t)request('/auth/v1/logout?scope=local',{},t).catch(()=>{})};
 function busy(value){submit.disabled=send.disabled=mail.readOnly=code.readOnly=value}
 send.onclick=async()=>{
 if(!mail.reportValidity()||send.disabled)return;
 const email=mail.value.trim();busy(true);status.textContent='Sending your code…';
 let sent=false;try{await request('/auth/v1/otp',{email,create_user:true});try{sessionStorage.setItem(pending,JSON.stringify({email,time:Date.now()}))}catch{}
 code.value='';status.textContent='Check your email. Enter the newest code above.';send.textContent='Send a new code';sent=true;}
 catch{status.textContent='Could not send a code. Wait a minute and try again.'}finally{busy(false);if(sent)code.focus()}
 };
 form.onsubmit=async e=>{
 e.preventDefault();if(submit.disabled)return;
 const token=code.value.replace(/\s/g,'');
 if(!/^\d{6,10}$/.test(token)){status.textContent='Enter the numbers from your latest email, or select “Email me a code”.';code.focus();return}
 busy(true);status.textContent='Verifying…';
 try{persist(await request('/auth/v1/verify',{email:mail.value.trim(),token,type:'email'}));clearPending();code.value='';await show()}
 catch{status.textContent=session?'Signed in. Refresh to reload your library.':'Check the email and newest code. If it expired, request a new one.'}finally{busy(false)}
 };
 function renderBook(book,owned,user){
 const card=document.createElement('article'),title=document.createElement('h4'),action=document.createElement('a');
 title.className='shelf-title';title.textContent=book.title;card.append(title,action);action.className='text-link';
 if(owned){
  action.href=readers[book.slug]+'?edition=full';action.textContent='Read online';
  const download=document.createElement('button'),message=document.createElement('p'),kindle=document.createElement('a');
  download.type='button';download.textContent='Download EPUB';message.setAttribute('role','status');
  kindle.href='https://www.amazon.com/sendtokindle';kindle.target='_blank';kindle.rel='noopener noreferrer';kindle.textContent='Send to Kindle';kindle.className='text-link';
  download.onclick=async()=>{
   if(!card.isConnected||session?.user!==user)return;
   download.disabled=true;message.textContent='Preparing your EPUB…';
   try{
    const {downloadBook}=await import('./casa-epub.js?v=5');
    await downloadBook(api,book.slug,()=>session?.user===user&&card.isConnected);
    message.textContent='Check your downloads for the EPUB. To read on Kindle, upload it using Send to Kindle.'
   }catch{message.textContent='Download failed. Refresh and try again.'}finally{download.disabled=false}
  };
  card.append(download,kindle,message)
 }else{
  const u=new URL(book.checkout);if(u.origin!=='https://buy.stripe.com')return;
  if(session.email)u.searchParams.set('locked_prefilled_email',session.email);
  action.href=u.href;action.textContent='Buy the Library Edition · $'+(book.cents/100).toFixed(2)
 }
 list.append(card)
 }
 async function show(attempt=0){
 if(!session)return;
 const user=session.user;toggle(true);if(!attempt)document.dispatchEvent(new Event('casa-signed-in'));
 const books=await catalog;if(session?.user!==user)return;
 if(!books){status.textContent='Refresh to load your library.';return}
 const owned=await api('rpc/claim_casa_books',{});
 if(session?.user!==user||!Array.isArray(owned))return;
 const waiting=paid==='digital-collection'?["octobers-change","when-love-was-enough","a-song-she-wrote","loyal-2-the-lie"].some(s=>!owned.includes(s)):paid&&!owned.includes(paid);
 if(!attempt||!waiting){
  list.replaceChildren();
  for(const mine of [true,false]){
   if(waiting&&!mine)continue;
   const group=books.filter(b=>Object.hasOwn(readers,b.slug)&&owned.includes(b.slug)===mine);
   if(!group.length)continue;
   const heading=document.createElement('h3');heading.className='eyebrow';heading.textContent=mine?'Purchased books':'Available to buy';list.append(heading);
   for(const book of group)renderBook(book,mine,user);
  }
 }
 if(waiting){
  status.textContent='Checking for payment confirmation…';
  if(attempt<8)poll=setTimeout(()=>show(attempt+1).catch(()=>{status.textContent='Refresh to check again.'}),3000);
  else status.textContent='If you used another email at checkout, sign out and use that email. If you were charged, contact Casa before paying again.';
  return
 }
 if(paid){history.replaceState(null,'',location.pathname);hint.textContent='Use your checkout email to access your books.'}
 status.textContent=owned.length?'Your books are saved here.':'Each purchase includes online reading and a Kindle-compatible EPUB.'
 }
 try{await show()}catch{status.textContent='Please sign out and sign in again.'}
}
init().catch(()=>{});
})();