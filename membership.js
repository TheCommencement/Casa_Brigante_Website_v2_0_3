/* Affirmations membership in My Library. Access is enforced by Postgres and Storage RLS, never by this file. */
(()=>{
'use strict';
const room=document.querySelector('#membership');if(!room)return;
const root='https://ukwpjydngjndtszfiktk.supabase.co',pub='sb_publishable_2uGkC3jV7BRjp-9zZKWpwg_PMYP5dnx';
const billing='https://billing.stripe.com/p/login/3cI00kdY6eL65NlfZL5gc00';
const names={daily:'Daily',personal:'Personal',signature:'Signature'},status=room.querySelector('[data-status]'),links=room.querySelector('[data-links]'),desk=document.querySelector('#recording-desk');
const welcome=new URLSearchParams(location.search).get('member')==='welcome',hint=document.querySelector('#digital-editions [data-hint]');
if(welcome&&hint)hint.textContent='Thank you. Enter the email you used at checkout, then request a code to open your recordings.';
const day=v=>new Date(v).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'America/New_York'});
const call=(name,data={})=>window.casaEdition.api('rpc/'+name,data);
let run=0,timer;
function retry(){
 const btn=document.createElement('button');btn.type='button';btn.className='text-link';
 btn.textContent='Check membership again';
 btn.onclick=()=>{clearTimeout(timer);open(0,++run,true)};
 links.append(btn);
}
function link(href,text){const a=document.createElement('a');a.className='text-link';a.href=href;a.textContent=text;if(!href.startsWith('affirmations'))a.rel='noopener noreferrer';links.append(a)}
async function open(attempt=0,ticket=++run,checking=welcome){
 let m;try{m=await call('claim_casa_membership')}catch{if(ticket===run){room.hidden=false;links.replaceChildren();status.textContent='Your membership could not load. Try again or sign out and request a new code.';retry()}return}
 if(ticket!==run)return;
 room.hidden=false;links.replaceChildren();
 if(m.active){
  status.textContent=(names[m.tier]||'Member')+' membership. Open through '+day(m.ends_at)+'.';link(billing,'Manage billing');
  if(welcome)history.replaceState(null,'',location.pathname);
 }else if(m.owner)status.textContent='You are signed in as the house. Scheduled recordings show below before members can hear them.';
 else if(checking&&attempt<20){status.textContent='Checking for payment confirmation…';timer=setTimeout(()=>open(attempt+1,ticket,true),3000)}
 else if(checking){retry();status.textContent='No payment found for this email yet. If you used another email at checkout, sign out and use that one. If you were charged, contact Casa before paying again.';link('inquiries.html#order-help','Contact Casa')}
 else if(m.tier){retry();status.textContent='Your '+names[m.tier]+' membership has ended.';link('affirmations.html#memberships','See the memberships');link(billing,'Billing history')}
 else {status.textContent='Already subscribed? Use your checkout email. If you just paid, check again before paying twice.';retry();link('inquiries.html#order-help','Get help')}
 if(m.active||m.owner){
   document.dispatchEvent(new Event('casa-member'));
   if(welcome||document.activeElement?.closest('#digital-editions'))room.scrollIntoView({block:'start'});
 }
 if(m.owner)openDesk();
}
document.addEventListener('casa-signed-in',()=>{clearTimeout(timer);open()});
document.addEventListener('casa-signed-out',()=>{run++;clearTimeout(timer);room.hidden=true;desk.hidden=true;desk.querySelector('[data-rows]').replaceChildren();desk.querySelector('[data-schedule]').replaceChildren()});

/* Recording desk: shown to the owner only, and refused by the database for everyone else. */
let wired=false;
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function guess(file){
 const m=file.name.replace(/\.[^.]+$/,'').match(/^(\d{1,2})[ _.-]+(.+)$/),now=new Date(),n=m?Number(m[1]):0;
 let title=(m?m[2]:file.name.replace(/\.[^.]+$/,'')).replace(/[_]+/g,' ').replace(/\b(final|master|trap soul|v\d+)\b/gi,'').replace(/\s+/g,' ').trim();
 title=title.replace(/\b(I)(ve|m|ll|d)\b/g,'$1’$2').replace(/\b(Don|Can|Won|Didn|Isn)t\b/g,'$1’t');
 let date='';if(n>=1&&n<=31){const d=new Date(now.getFullYear(),now.getMonth(),n);if(d.getDate()===n&&n>=now.getDate())date=iso(d);else{const x=new Date(now.getFullYear(),now.getMonth()+1,n);if(x.getDate()===n)date=iso(x)}}
 return {title,date}
}
async function bars(file){
 try{const c=new OfflineAudioContext(1,1,8000),a=await c.decodeAudioData(await file.arrayBuffer()),x=a.getChannelData(0),n=Math.ceil(x.length/120);
 return Array.from({length:120},(_,i)=>{let s=0,k=0;for(let j=i*n;j<Math.min(x.length,(i+1)*n);j+=4){s+=x[j]*x[j];k++}return Math.round(Math.min(1,Math.sqrt(s/Math.max(1,k))*3.2)*1000)/1000})}catch{return null}
}
async function send(file){
 const ext=/\.m4a$/i.test(file.name)?'m4a':'mp3',path='affirmations/'+crypto.randomUUID()+'.'+ext,t=await window.casaEdition.token();
 const r=await fetch(root+'/storage/v1/object/casa-media/'+path,{method:'POST',headers:{apikey:pub,Authorization:'Bearer '+t,'Content-Type':ext==='m4a'?'audio/mp4':'audio/mpeg','x-upsert':'false'},body:file});
 if(!r.ok)throw Error('The file did not upload. Check your connection and try again.');return path
}
async function schedule(){
 const box=desk.querySelector('[data-schedule]');let list;
 try{list=await window.casaEdition.api('casa_releases?select=id,title,publish_at,recipient&section=eq.affirmations&approved=is.true&order=publish_at.desc&limit=400')}catch{box.textContent='The schedule could not load.';return}
 box.replaceChildren();if(!list.length){box.textContent='Nothing scheduled yet.';return}
 const ul=document.createElement('ul');
 for(const r of list){const li=document.createElement('li'),s=document.createElement('span'),b=document.createElement('button');
  s.textContent=day(r.publish_at)+' · '+r.title+(r.recipient?' · private':'')+(new Date(r.publish_at)>new Date()?' · scheduled':' · open');
  b.type='button';b.textContent='Take down';b.setAttribute('aria-label','Take down '+r.title);let sure=false;
  b.onclick=async()=>{if(!sure){sure=true;b.textContent='Confirm';return}b.disabled=true;try{await call('casa_take_down_recording',{p_id:r.id});await schedule();document.dispatchEvent(new Event('casa-member'))}catch{b.disabled=false;b.textContent='Try again'}};
  li.append(s,b);ul.append(li)}
 box.append(ul)
}
function row(file){
 const g=guess(file),f=document.createElement('fieldset');f.innerHTML='<legend></legend><label>Title<input name="title" required maxlength="180"></label><label>Opens at 6 in the morning, Eastern, on<input type="date" name="date" required></label><label>Private to one member (optional)<input type="email" name="member" maxlength="254" placeholder="Leave empty for every member"></label><p role="status"></p>';
 f.querySelector('legend').textContent=file.name;f.querySelector('[name=title]').value=g.title;f.querySelector('[name=date]').value=g.date;f.file=file;return f
}
function openDesk(){
 desk.hidden=false;schedule();if(wired)return;wired=true;
 const form=desk.querySelector('form'),pick=form.querySelector('input[type=file]'),rows=form.querySelector('[data-rows]'),go=form.querySelector('button[type=submit]'),note=form.querySelector('[data-note]');
 pick.onchange=()=>{rows.replaceChildren(...[...pick.files].sort((a,b)=>a.name.localeCompare(b.name)).map(row));go.hidden=!pick.files.length;note.textContent=''};
 form.onsubmit=async e=>{
  e.preventDefault();if(go.disabled)return;go.disabled=pick.disabled=true;let bad=0;
  for(const f of [...rows.children]){
   if(f.done)continue;const s=f.querySelector('[role=status]'),v=n=>f.querySelector('[name='+n+']').value.trim();
   try{
    if(f.file.size>50*1024*1024)throw Error('This file is over 50 MB. Save it as an MP3 and try again.');
    s.textContent='Uploading…';f.path??=await send(f.file);s.textContent='Scheduling…';f.bars??=await bars(f.file);
    await call('casa_publish_recording',{p_title:v('title'),p_path:f.path,p_date:v('date'),p_email:v('member')||null,p_waveform:f.bars});
    f.done=true;f.disabled=true;s.textContent='Scheduled for '+day(v('date')+'T12:00:00Z')+'.'
   }catch(x){bad++;s.textContent=x.message==='Request failed'?(v('member')?'That email has no active Personal or Signature member who has signed in here.':'Could not schedule this one. Check the title and date, then try again.'):x.message}
  }
  go.disabled=pick.disabled=false;note.textContent=bad?'Some recordings need another look.':'All set.';if(!bad){go.hidden=true;pick.value=''}
  await schedule();document.dispatchEvent(new Event('casa-member'))
 }
}
if(window.casaEdition?.signedIn())open();
})();
