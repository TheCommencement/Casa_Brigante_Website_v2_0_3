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
const host=document.querySelector('#digital-editions');const buy=document.querySelector('#digital-buy');if(!host&&!buy)return;
let poll=0;
const link='october-reader.html?edition=full';
async function init(){
 const [edition]=await request('/rest/v1/casa_editions?select=slug,title,cents,checkout&slug=eq.'+slug);
 if(!edition){
  if(!host||location.hash!=='#sign-in')return;
  host.querySelector('h2').textContent='Reader sign-in';
  host.querySelector('p').textContent='Enter your email to receive a one-time code.';
 }
 if(buy){buy.hidden=false;buy.style.removeProperty("display");buy.textContent='Digital edition · $'+(edition.cents/100).toFixed(2);return}host.hidden=false;
 const retry=host.querySelector('[data-retry]');
 const status=host.querySelector('[role=status]'),form=host.querySelector('form'),out=host.querySelector('[data-out]'),go=host.querySelector('[data-open]'),code=form.elements.code,mail=form.elements.email,submit=form.querySelector('button');
 retry.onclick=()=>{form.reset();code.hidden=true;code.required=false;retry.hidden=true;mail.readOnly=false;submit.textContent='Email me a code';status.textContent='';mail.focus()};
 out.onclick=()=>{clearTimeout(poll);retry.hidden=true;const t=session?.access_token;persist(null);go.hidden=true;go.removeAttribute('href');out.hidden=true;form.hidden=false;form.reset();mail.readOnly=false;code.hidden=true;code.required=false;submit.textContent='Email me a code';status.textContent='Signed out.';if(t)request('/auth/v1/logout?scope=local',{},t).catch(()=>{})};
 async function show(attempt=0){
 if(!session)return;
 form.hidden=true;out.hidden=false;
 if(!edition){status.textContent='You’re signed in. Your saved previews stay on this device. Digital purchases are not yet available.';return}
 const active=session.user;
 const rows=await api('casa_digital_sales?select=edition&edition=eq.'+slug);
 if(session?.user!==active)return;
 if(rows.length){history.replaceState(null,'',location.pathname);go.href=link;go.textContent='Read October’s Change';status.textContent='In your library.'}
 else if(new URLSearchParams(location.search).has('paid')){status.textContent='Checking for payment confirmation…';
 if(attempt<8)poll=setTimeout(()=>show(attempt+1).catch(()=>{status.textContent='Refresh to check your library again.'}),3000);
 else status.textContent='Your payment is still being confirmed. If you were charged, please contact Casa before making another purchase.';
 return}
 else{const u=new URL(edition.checkout);if(u.origin!=='https://buy.stripe.com')return;u.searchParams.set('client_reference_id',session.user);if(session.email)u.searchParams.set('prefilled_email',session.email);go.href=u.href;go.textContent='Buy October’s Change · $'+(edition.cents/100).toFixed(2);status.textContent='One-time purchase. Use your sign-in email at checkout. Your book will appear here.'}
 go.hidden=false;go.style.removeProperty("display")}
 form.onsubmit=async e=>{
 e.preventDefault();submit.disabled=true;
 try{const email=mail.value.trim();
 if(code.hidden){await request('/auth/v1/otp',{email,create_user:true});retry.hidden=false;mail.readOnly=true;code.hidden=false;code.required=true;submit.textContent='Verify code';status.textContent='Enter the code sent to your email.';code.focus()}
 else{persist(await request('/auth/v1/verify',{email,token:code.value.trim(),type:'email'}));code.value='';await show()}
 }catch{status.textContent=code.hidden?'Could not send a code. Please wait a minute and try again.':'Check your code or request a new one.'}finally{submit.disabled=false}};
 try{await show()}catch{status.textContent='Please sign out and sign in again.'}
}
init().catch(()=>{});
})();