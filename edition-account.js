(()=>{
'use strict';
const root='https://ukwpjydngjndtszfiktk.supabase.co',apikey='sb_publishable_2uGkC3jV7BRjp-9zZKWpwg_PMYP5dnx',slug='octobers-change',key='casa.reader.auth.1';
let session=null,refreshing;
try{session=JSON.parse(sessionStorage.getItem(key))}catch{}
function persist(s){session=s?{access_token:s.access_token,refresh_token:s.refresh_token,expires_at:s.expires_at,user:s.user.id,email:s.user.email}:null;
 try{if(session)sessionStorage.setItem(key,JSON.stringify(session));else sessionStorage.removeItem(key)}catch{}}
async function request(path,data,token){
 const headers={apikey};if(token)headers.Authorization='Bearer '+token;
 if(data){headers['Content-Type']='application/json';headers.Prefer='resolution=merge-duplicates,return=minimal'}
 const r=await fetch(root+path,{method:data?'POST':'GET',headers,body:data?JSON.stringify(data):undefined,cache:'no-store',referrerPolicy:'no-referrer',keepalive:!!data,signal:AbortSignal.timeout(15000)});
 if(!r.ok)throw Error('Request failed');const raw=await r.text();return raw?JSON.parse(raw):null
}
async function api(path,data){
 if(!session)throw Error('Login needed');
 if(session.expires_at*1000<Date.now()+60000){
 const old=session;
 refreshing??=request('/auth/v1/token?grant_type=refresh_token',{refresh_token:session.refresh_token}).then(s=>{if(session===old)persist(s)}).finally(()=>refreshing=null);
 await refreshing}
 return request('/rest/v1/'+path,data,session.access_token)
}
window.casaEdition={api,slug};
const host=document.querySelector('#digital-editions');const buy=document.querySelector('[data-casa-edition]');if(!host&&!buy)return;
let poll=0;
const link='october-reader.html?edition=full';
async function init(){
 const catalog=request('/rest/v1/casa_editions?select=slug,title,cents,checkout&slug=eq.'+slug).then(rows=>rows[0]).catch(()=>null);
 if(buy){
  const edition=await catalog;
  if(!edition||edition.cents!==999||!edition.checkout?.startsWith('https://buy.stripe.com/'))return;
  for(const el of document.querySelectorAll('[data-casa-edition]')){
   el.href='library.html#sign-in';el.removeAttribute('aria-disabled');el.querySelector('[data-unavailable]').remove()
  }
  return
 }
 host.hidden=false;
 const hint=host.querySelector('[data-hint]'),send=host.querySelector('[data-request]'),status=host.querySelector('[role=status]'),form=host.querySelector('form'),out=host.querySelector('[data-out]'),go=host.querySelector('[data-open]'),code=form.elements.code,mail=form.elements.email,submit=form.querySelector('button[type=submit]');
 const pending='casa.pending.email';
 const files=host.querySelector('[data-files]'),download=host.querySelector('[data-epub]');
 if(download)download.onclick=async()=>{
  const user=session?.user;if(!user||files.hidden)return;
  download.disabled=true;status.textContent='Preparing your EPUB…';
  try{
   const {downloadBook}=await import('./casa-epub.js?v=1');
   await downloadBook(api,slug,()=>session?.user===user&&!files.hidden);
   if(session?.user===user)status.textContent='Look for Octobers-Change.epub in your downloads.'
  }catch{if(session?.user===user)status.textContent='Download failed. Please refresh and try again.'}
  finally{download.disabled=false}
 };
 function clearPending(){try{sessionStorage.removeItem(pending)}catch{}}
 try{const p=JSON.parse(sessionStorage.getItem(pending));if(p&&Date.now()-p.time<3600000)mail.value=p.email;else clearPending()}catch{}
 function focusLogin(){if(!session&&['#sign-in','#digital-editions'].includes(location.hash)){host.scrollIntoView({block:'center'});(mail.value?code:mail).focus({preventScroll:true})}}
 window.addEventListener('hashchange',focusLogin);focusLogin();
 function toggle(on){form.hidden=hint.hidden=on;out.hidden=!on;host.querySelector('h2').textContent=on?'Digital editions':'Reader sign-in'}
 out.onclick=()=>{clearTimeout(poll);if(files)files.hidden=true;const t=session?.access_token;persist(null);clearPending();go.hidden=true;go.removeAttribute('href');toggle(false);form.reset();mail.value='';code.value='';status.textContent='Signed out.';if(t)request('/auth/v1/logout?scope=local',{},t).catch(()=>{})};
 function busy(value){submit.disabled=send.disabled=mail.readOnly=code.readOnly=value}
 send.onclick=async()=>{
 if(!mail.reportValidity()||send.disabled)return;
 const email=mail.value.trim();busy(true);status.textContent='Sending your code…';
 try{await request('/auth/v1/otp',{email,create_user:true});try{sessionStorage.setItem(pending,JSON.stringify({email,time:Date.now()}))}catch{}
 code.value='';status.textContent='Check your email. Enter the newest code above.';send.textContent='Send a new code';code.focus()}
 catch{status.textContent='Could not send a code. Wait a minute and try again.'}finally{busy(false)}
 };
 form.onsubmit=async e=>{
 e.preventDefault();if(submit.disabled)return;
 const token=code.value.replace(/\s/g,'');
 if(!/^\d{6,10}$/.test(token)){status.textContent='Enter the numbers from your latest email, or select “Email me a code”.';code.focus();return}
 busy(true);status.textContent='Verifying…';
 try{persist(await request('/auth/v1/verify',{email:mail.value.trim(),token,type:'email'}));clearPending();code.value='';await show()}
 catch{status.textContent=session?'Signed in. Refresh to reload your library.':'Check the email and newest code. If it expired, request a new one.'}finally{busy(false)}
 };
 async function show(attempt=0){
 if(!session)return;
 toggle(true);const edition=await catalog;if(!session)return;
 if(edition===null){status.textContent='Your library could not load. Refresh to try again.';return}
 if(!edition){status.textContent='You’re signed in. Your saved previews stay on this device. Digital checkout is unavailable.';return}
 const active=session.user;
 const rows=await api('casa_digital_sales?select=edition&edition=eq.'+slug);
 if(session?.user!==active)return;
 if(rows.length){if(files)files.hidden=false;history.replaceState(null,'',location.pathname);go.href=link;go.textContent='Read October’s Change';status.textContent='In your library.'}
 else if(new URLSearchParams(location.search).has('paid')){status.textContent='Checking for payment confirmation…';
 if(attempt<8)poll=setTimeout(()=>show(attempt+1).catch(()=>{status.textContent='Refresh to check your library again.'}),3000);
 else status.textContent='Your payment is still being confirmed. If you were charged, please contact Casa before making another purchase.';
 return}
 else{const u=new URL(edition.checkout);if(u.origin!=='https://buy.stripe.com')return;u.searchParams.set('client_reference_id',session.user);if(session.email)u.searchParams.set('locked_prefilled_email',session.email);go.href=u.href;go.textContent='Buy October’s Change · $'+(edition.cents/100).toFixed(2);status.textContent='One purchase includes online reading and a Kindle-compatible EPUB. Both will appear here after payment.'}
 go.hidden=false;go.style.removeProperty("display")}
 try{await show()}catch{status.textContent='Please sign out and sign in again.'}
}
init().catch(()=>{});
})();