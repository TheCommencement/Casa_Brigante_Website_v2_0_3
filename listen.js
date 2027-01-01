/* Supabase publishable browser identifier. Access is enforced by Postgres and Storage RLS. */
(()=>{
'use strict';
const root='https://ukwpjydngjndtszfiktk.supabase.co',pub='sb_publishable_2uGkC3jV7BRjp-9zZKWpwg_PMYP5dnx';
const $=s=>document.querySelector(s),host=$('[data-audio-section]');
if(!host)return;
const section=host.dataset.audioSection;
let member=false,teardown=()=>{},revision=0,refreshTimer;
const eastern=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hourCycle:'h23',hour:'2-digit',minute:'2-digit'});
function nextReleaseCheck(){
 clearTimeout(refreshTimer);
 if(!member)return;
 const [h,m]=eastern.format(new Date()).split(':').map(Number);
 // Recheck the Eastern clock hourly for daylight saving changes.
 let minutes=(360-h*60-m+1440)%1440||1440;
 refreshTimer=setTimeout(()=>{
   if(minutes<=60)refreshLibrary();else nextReleaseCheck();
 },Math.min(60,minutes)*60000-new Date().getSeconds()*1000+2000);
}
function refreshLibrary(){
 if(!member)return;
 if(document.body.classList.contains('listening')){
   clearTimeout(refreshTimer);
   refreshTimer=setTimeout(refreshLibrary,60000);
   return;
 }
 mount(true);
}
document.addEventListener('visibilitychange',()=>{if(member&&!document.hidden)refreshLibrary()});
async function request(route,opt={}){
 const headers=new Headers(opt.headers);headers.set('apikey',pub);
 if(member){const t=await window.casaEdition?.token();if(!t)throw Error('Sign in again');headers.set('Authorization','Bearer '+t)}
 const r=await fetch(root+route,{...opt,headers,cache:'no-store',referrerPolicy:'no-referrer'});
 if(!r.ok)throw Error('Media unavailable');return r.json()
}
const filters={affirmations:'section=eq.affirmations&order=publish_at.desc',originals:'section=eq.originals&series=eq.A%20Pimp%27s%20Funeral&order=season.asc,sequence_no.asc,publish_at.asc',library:'order=publish_at.desc'};
async function mount(background=false){
const version=++revision;
nextReleaseCheck();
let tracks;
const columns='id,title,description,section,object_path,publish_at,kind,sequence_no,season'+(member?',recipient,waveform,approved':'');
try{tracks=await request('/rest/v1/casa_releases?select='+columns+'&kind=neq.epub&'+(member?'section=eq.affirmations&approved=is.true&order=publish_at.desc':filters[section])+'&limit='+(member?400:100))}catch{if(version!==revision)return;if(member){clearTimeout(refreshTimer);refreshTimer=setTimeout(refreshLibrary,60000)}if(member&&!host.querySelector('.listen-items')){host.hidden=false;host.textContent='The recordings could not load. Refresh to try again.'}return}
if(version!==revision)return;
if(background&&document.body.classList.contains('listening')){
 clearTimeout(refreshTimer);refreshTimer=setTimeout(refreshLibrary,60000);return;
}
teardown();teardown=()=>{};
const local=id=>'casa.audio.'+id;
function state(id){try{return JSON.parse(localStorage.getItem(local(id)))||{}}catch{return {}}}
if(section==='library'&&!member)tracks=tracks.filter(x=>state(x.id).played).sort((x,y)=>state(y.id).played-state(x.id).played);
if(!tracks.length){host.replaceChildren();host.hidden=!member;if(member){const p=document.createElement('p');p.textContent='The first recording opens at 6 in the morning, Eastern, on its release day.';host.append(p)}return}
host.hidden=false;

host.innerHTML='<h2></h2><div class="listen-items"></div><div class="listen-deck" hidden><div class="listen-top"><img width="58" height="58" alt=""><div><strong></strong><small aria-live="polite"></small></div><button data-expand aria-label="Expand or minimize player">Expand</button><button data-exit aria-label="Close audio">×</button></div><canvas class="listen-wave" width="900" height="90" aria-hidden="true" hidden></canvas><div class="listen-controls"><button data-prev aria-label="Back fifteen seconds">−15</button><button data-play>Play</button><button data-next aria-label="Forward fifteen seconds">+15</button><input type="range" min="0" max="1000" value="0" aria-label="Playback position"><output>0:00</output><select aria-label="Playback speed"><option value=".75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></div><div class="listen-extra"><label>Sleep timer <select aria-label="Sleep timer"><option value="0">Off</option><option value="10">10 min</option><option value="20">20 min</option><option value="30">30 min</option></select></label><label><input type="checkbox"> Play next</label></div></div>';
host.querySelector('h2').textContent=member?'I’m Glad That You’re Here.':section==='library'?'Continue listening':section==='affirmations'?'I’m Glad That You’re Here.':'Listen';
const deck=host.querySelector('.listen-deck'),wave=host.querySelector('.listen-wave'),items=$('.listen-items'),audio=new Audio(),play=$('[data-play]'),status=$('.listen-top small'),seek=$('.listen-controls input'),speed=$('.listen-controls select'),sleep=$('.listen-extra select'),auto=$('.listen-extra input');
document.body.append(deck);audio.preload='metadata';
let idx=-1,generation=0,timer,last=0,ready=false;
function paint(){
 const bars=tracks[idx]?.waveform;wave.hidden=!Array.isArray(bars);if(wave.hidden)return;
 const ctx=wave.getContext('2d'),p=audio.currentTime/audio.duration||0,step=wave.width/bars.length;ctx.clearRect(0,0,wave.width,wave.height);
 bars.forEach((v,i)=>{const h=Math.max(3,Math.min(1,Number(v)||0)*84);ctx.fillStyle=i/bars.length<p?'#dcbd72':'#7b5b2e';ctx.fillRect(i*step,(wave.height-h)/2,step*.5,h)})
}
const time=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
function save(){if(ready&&idx>=0&&Number.isFinite(audio.duration))try{localStorage.setItem(local(tracks[idx].id),JSON.stringify({played:Date.now(),seconds:audio.ended?0:audio.currentTime}))}catch{}}
const yieldToPreview=()=>audio.pause();document.addEventListener('casa-preview-start',yieldToPreview);
teardown=()=>{generation++;save();ready=false;window.removeEventListener('pagehide',save);audio.pause();audio.removeAttribute('src');audio.load();
if('mediaSession' in navigator)try{navigator.mediaSession.metadata=null;for(const name of ['play','pause','seekbackward','seekforward'])navigator.mediaSession.setActionHandler(name,null)}catch{}clearTimeout(timer);deck.remove();document.body.classList.remove('listening');document.removeEventListener('casa-preview-start',yieldToPreview)};
function start(){document.dispatchEvent(new Event('casa-library-start'));audio.play().catch(()=>status.textContent='Tap Play to listen.')}
async function select(i){
 save();ready=false;audio.pause();const ticket=++generation;idx=i;const track=tracks[i];deck.hidden=false;document.body.classList.add('listening');
 $('.listen-top strong').textContent=track.title;status.textContent='Loading…';seek.value=0;play.disabled=true;paint();
 const art=track.section==='originals'?'assets/images/a-pimps-funeral-poster.webp':'assets/brand/CB_Header_Icon_v2_gold.png';$('.listen-top img').src=art;
 try{
 const path=track.object_path.split('/').map(encodeURIComponent).join('/');
 const result=await request('/storage/v1/object/sign/casa-media/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({expiresIn:1800})});
 if(ticket!==generation)return;
 if(!result.signedURL?.startsWith('/object/sign/casa-media/'))throw Error();
 audio.src=root+'/storage/v1'+result.signedURL;
 audio.onloadedmetadata=()=>{if(ticket!==generation)return;const pos=state(track.id).seconds||0;if(pos>0&&pos<audio.duration-1)audio.currentTime=pos;audio.playbackRate=Number(speed.value);ready=true;paint();save()};
 play.disabled=false;start();
 if('mediaSession' in navigator&&window.MediaMetadata)navigator.mediaSession.metadata=new MediaMetadata({title:track.title,artist:'Aries Briganté',album:'Casa Briganté',artwork:[{src:new URL(art,location.href).href}]});
 }catch{if(ticket===generation)status.textContent='Recording unavailable. Select it again to retry.'}
}
tracks.forEach((t,i)=>{const b=document.createElement('button');const ahead=member&&new Date(t.publish_at)>new Date();const prefix=t.kind==='episode'?'S'+(t.season||1)+' · E'+(t.sequence_no||1):new Date(t.publish_at).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'America/New_York'});b.textContent=prefix+'   /   '+t.title+(t.recipient?'   /   For you':'')+(ahead?'   /   Scheduled':'');b.onclick=()=>select(i);items.append(b)});
audio.onplaying=()=>{play.textContent='Pause';status.textContent='Aries Briganté'};
audio.onpause=()=>{play.textContent='Play';save()};
audio.onerror=()=>{status.textContent='Select the recording again to reconnect.'};
audio.ontimeupdate=()=>{if(!ready||!Number.isFinite(audio.duration))return;paint();seek.value=1000*audio.currentTime/audio.duration;deck.querySelector('output').textContent=time(audio.currentTime)+' / '+time(audio.duration);if(Date.now()-last>10000){last=Date.now();save()}};
audio.onended=()=>{save();if(auto.checked&&tracks[idx+1]&&tracks[idx+1].section===tracks[idx].section)select(idx+1)};
const skip=d=>{if(ready)audio.currentTime=Math.max(0,Math.min(audio.duration,audio.currentTime+d))};
$('[data-prev]').onclick=()=>skip(-15);$('[data-next]').onclick=()=>skip(15);play.onclick=()=>audio.paused?start():audio.pause();
seek.oninput=()=>{if(ready)audio.currentTime=audio.duration*seek.value/1000};
speed.onchange=()=>audio.playbackRate=Number(speed.value);
sleep.onchange=()=>{clearTimeout(timer);if(Number(sleep.value))timer=setTimeout(()=>{audio.pause();sleep.value='0'},Number(sleep.value)*60000)};
$('[data-expand]').onclick=e=>{e.target.textContent=deck.classList.toggle('full')?'Minimize':'Expand'};
$('[data-exit]').onclick=()=>{generation++;audio.pause();save();ready=false;clearTimeout(timer);sleep.value='0';deck.hidden=true;document.body.classList.remove('listening')};
window.addEventListener('pagehide',save);
if('mediaSession' in navigator)for(const [name,fn] of Object.entries({play:start,pause:()=>audio.pause(),seekbackward:()=>skip(-15),seekforward:()=>skip(15)}))try{navigator.mediaSession.setActionHandler(name,fn)}catch{}
}
document.addEventListener('casa-member',()=>{member=true;mount()});
document.addEventListener('casa-signed-out',()=>{if(member){revision++;clearTimeout(refreshTimer);member=false;host.hidden=true;host.replaceChildren();teardown();teardown=()=>{}}});
mount();
})();