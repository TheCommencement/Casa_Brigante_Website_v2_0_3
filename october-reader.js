(async()=>{
'use strict';
const $=s=>document.querySelector(s),{api,slug}=window.casaEdition,full=new URLSearchParams(location.search).get('edition')==='full',main=$('main'),pages=$('#pages'),end=$('#end'),panel=$('#panel'),mark=$('#mark'),nav=$('#chapters'),pref=$('#preferences');
const loyal=slug==='loyal-2-the-lie',song=slug==='a-song-she-wrote',love=slug==='when-love-was-enough',local=loyal?'casa.loyal.sample':song?'casa.song.sample':love?'casa.love.sample':'casa.october.sample',shelf='casa.preview.1.book-'+slug+'.html';
function get(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{tell('Storage unavailable on this device.')}}
let initial=true,timer,toast,busy=false,ready=false,chain=Promise.resolve(),seq=1,marks=[],rows=[],settings=get('casa.october.type');
function tell(s){clearTimeout(toast);$('#notice').textContent=s;toast=setTimeout(()=>$('#notice').textContent='',3200)}
function current(){
 let lo=0,hi=pages.children.length;
 const y=main.getBoundingClientRect().top+35;
 while(lo<hi){const mid=(lo+hi)>>1;if(pages.children[mid].getBoundingClientRect().top<=y)lo=mid+1;else hi=mid}
 return Math.max(0,lo-1)
}
function jump(n){main.scrollTop=n&&pages.children[n]?main.scrollTop+pages.children[n].getBoundingClientRect().top-main.getBoundingClientRect().top-20:0;paint()}
function paint(){const pct=Math.round(100*(main.scrollHeight<=main.clientHeight?1:main.scrollTop/Math.max(1,main.scrollHeight-main.clientHeight)));$('#percent').textContent=(full?'':'Preview · ')+Math.min(100,Math.max(0,pct))+'%';const active=marks.some(m=>m[0]===seq&&m[1]===current());mark.setAttribute('aria-pressed',String(active));mark.textContent=active?'Marked':'Bookmark'}
function save(){clearTimeout(timer);if(!ready||busy)return;const state={edition:slug,seq,para:current(),marks:marks.slice()};
 if(!full){put(local,{...state,ratio:main.scrollTop/Math.max(1,main.scrollHeight-main.clientHeight)});const item=get(shelf);if(item.saved)put(shelf,{...item,date:Date.now(),progress:main.scrollTop/Math.max(1,main.scrollHeight-main.clientHeight)});return}
 chain=chain.then(()=>api('casa_reading?on_conflict=owner_id,edition',state)).catch(()=>tell('Progress did not sync. Check your connection.'));return chain}
function type(){const root=document.documentElement;settings.size=Math.min(34,Math.max(16,Number(settings.size)||21));root.dataset.tone=settings.tone||'ink';root.style.setProperty('--size',settings.size+'px');root.style.setProperty('--font',settings.sans?'system-ui,sans-serif':'Georgia,serif');$('#size').textContent=settings.size+' px';for(const b of pref.querySelectorAll('[data-tone]'))b.setAttribute('aria-pressed',String(root.dataset.tone===b.dataset.tone));$('#sans').setAttribute('aria-pressed',String(!!settings.sans));$('#serif').setAttribute('aria-pressed',String(!settings.sans))}
pref.onclick=e=>{const b=e.target.closest('button');if(!b)return;const pos=current();if(b.dataset.tone)settings.tone=b.dataset.tone;else if(['sans','serif'].includes(b.id))settings.sans=b.id==='sans';else settings.size+=b.id==='bigger'?2:-2;type();put('casa.october.type',settings);jump(pos)};
function button(parent,label,action){const b=document.createElement('button');b.textContent=label;b.onclick=action;parent.append(b)}
function link(label,url){const a=document.createElement('a');a.textContent=label;a.href=url;end.append(a)}
function chapter(n){if(loyal)return n===0?'Opening pages':n>30?'Back matter':'Chapter '+n;if(song)return n===0?'Opening pages':n>13?'Back matter':'Chapter '+n;if(love)return n===0?'Opening pages':n>29?'Back matter':'Chapter '+n;return n===0?'Opening pages':n===29?'Five years later':'Chapter '+n}
async function open(n,pos=0){
 if(busy)return;busy=true;clearTimeout(timer);if(panel.open)panel.close();
 try{
 const row=rows.find(r=>r.seq===n);if(!row)throw Error();
 const paras=full?(await api('casa_chapters?select=paragraphs&edition=eq.'+slug+'&seq=eq.'+n))[0].paragraphs:[...$('#sample').content.querySelectorAll('p')].map(p=>p.textContent);
 seq=n;$('#part').textContent=full?chapter(n):'Chapter One · Preview';$('h1').textContent=row.title;pages.replaceChildren();end.replaceChildren();
 for(const line of paras){const p=document.createElement(line==='___'?'hr':'p');if(line!=='___')p.textContent=line;pages.append(p)}
 if(full){document.querySelector('header a').href='library.html';document.querySelector('header a').textContent='‹ Library';document.querySelector('header a').setAttribute('aria-label','Back to My Library')}
 if(!full){end.textContent='End of preview';end.append(document.createElement('br'));link('Explore editions','book-'+slug+'.html');button(end,get(shelf).saved?'View My Library':'Save preview',()=>{put(shelf,{...get(shelf),saved:true,title:document.querySelector('header strong').textContent,date:Date.now()});save();location.href='library.html'})}
 else{if(n>0)button(end,'Previous',()=>open(n-1));if(n<rows.length-1)button(end,'Next · '+rows[n+1].title,()=>open(n+1));else link('My Library','library.html')}
 main.focus({preventScroll:true});jump(pos);if(initial&&!full){main.scrollTop=(state.ratio??get(shelf).progress??0)*(main.scrollHeight-main.clientHeight);paint()}initial=false;ready=true
 }catch{if(!ready){document.querySelector('footer').hidden=true;$('#settings').hidden=true;$('#part').textContent='My Library';$('h1').textContent='Sign in to read';link('Open My Library','library.html')}else tell('Unable to open this chapter. Please retry.')}
 finally{busy=false}if(ready)save()}
function menu(list){$('#heading').textContent=list?'Contents':'Reading settings';nav.hidden=!list;pref.hidden=list;if(list){nav.replaceChildren();for(const r of rows)button(nav,(full?chapter(r.seq)+' · ':'Preview · ')+r.title,()=>open(r.seq));if(marks.length){const h=document.createElement('h3');h.textContent='Bookmarks';nav.append(h);for(const [n,p] of marks)button(nav,chapter(n)+' · Paragraph '+(p+1),()=>open(n,p))}}panel.showModal()}
$('#settings').onclick=()=>menu(false);$('#contents').onclick=()=>menu(true);
mark.onclick=()=>{if(!ready)return;const p=current(),i=marks.findIndex(m=>m[0]===seq&&m[1]===p);if(i>=0)marks.splice(i,1);else{if(marks.length>=150)return tell('Remove a bookmark first.');marks.push([seq,p])}paint();save();tell(i>=0?'Bookmark removed':'Saved in Chapters')};
main.onscroll=()=>{if(!ready||busy)return;paint();clearTimeout(timer);timer=setTimeout(save,450)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
window.addEventListener('pagehide',()=>{save();if(full){pages.replaceChildren();ready=false}});window.addEventListener('pageshow',e=>{if(full&&e.persisted)location.reload()});
type();let state=full?{}:get(local);
if(full){try{rows=await api('casa_chapters?select=seq,title&edition=eq.'+slug+'&order=seq.asc');state=(await api('casa_reading?select=seq,para,marks&edition=eq.'+slug))[0]||{}}catch{rows=[]}}
else rows=[{seq:1,title:loyal?'Ugly Florida Boy':song?'Pizza Time':love?'Ain’t Nobody Savin’ Me':'Reclamation Mode'}];
marks=Array.isArray(state.marks)?state.marks.filter(m=>Array.isArray(m)&&m.every(Number.isInteger)):[];
await open(state.seq??(full?0:1),state.para||0)
})();