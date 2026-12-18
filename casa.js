(() => {
'use strict';
const books=[{"path":"book-a-song-she-wrote.html","title":"A Song She Wrote","art":"assets/images/a-song-she-wrote.jpg"},{"path":"book-loyal-2-the-lie.html","title":"Loyal 2 the Lie","art":"assets/images/loyal-2-the-lie.jpg"},{"path":"book-when-love-was-enough.html","title":"When Love Was Enough","art":"assets/images/when-love-was-enough.jpg"},{"path":"book-octobers-change.html","title":"October's Change","art":"assets/images/octobers-change.jpg"},{"path":"book-bury-me-in-tucson.html","title":"Bury Me in Tucson","art":"assets/images/bury-me-in-tucson.jpg"}];
const $=s=>document.querySelector(s);
const current=books.find(b=>location.pathname.endsWith('/'+b.path));
const key=p=>'casa.preview.1.'+p;
function get(p){try{return JSON.parse(localStorage.getItem(key(p)))||{}}catch{return {}}}
function put(p,data){try{if(data)localStorage.setItem(key(p),JSON.stringify(data));else localStorage.removeItem(key(p));return true}catch{return false}}
function update(b,data){return put(b.path,{...get(b.path),...data,date:Date.now()})}
const shelf=$('#saved-shelf');
function render(){
 if(!shelf)return;
 const saved=books.filter(b=>get(b.path).saved).sort((a,b)=>get(b.path).date-get(a.path).date);
 shelf.replaceChildren();
 if(!saved.length){shelf.innerHTML='<p>No saved previews yet. Choose a title in Literature and select “Save to library.”</p>';return}
 const grid=document.createElement('div');grid.className='cb-grid';shelf.append(grid);
 for(const book of saved){
 const card=document.createElement('div');
 const link=document.createElement('a');link.href=book.path==='book-loyal-2-the-lie.html'?'loyal-reader.html':book.path==='book-octobers-change.html'?'october-reader.html':book.path+'#read';
 const img=new Image();img.src=book.art;img.alt='';
 const title=document.createElement('strong');title.textContent=book.title;
 const status=document.createElement('span');status.textContent=get(book.path).progress>0?'Resume preview':'Read preview';
 link.append(img,title,status);
 const remove=document.createElement('button');remove.textContent='Remove';remove.setAttribute('aria-label','Remove '+book.title);
 remove.onclick=()=>{if(put(book.path,null))render()};
 card.append(link,remove);grid.append(card);
 }
}
render();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.menu-toggle[aria-expanded="true"]')){$('.menu-toggle').click();$('.menu-toggle').focus()}});
if(!current){window.addEventListener('pageshow',render);window.addEventListener('storage',render);return}
const save=$('[data-save]'),read=$('[data-read]');
function label(){save.textContent=get(current.path).saved?'Remove from library':'Save to library';save.setAttribute('aria-pressed',String(!!get(current.path).saved))}
label();save.hidden=false;
save.onclick=()=>{const ok=get(current.path).saved?put(current.path,null):update(current,{saved:true});if(ok)label();else save.textContent='Browser storage unavailable'};
window.addEventListener('pageshow',label);
if(current.path==='book-loyal-2-the-lie.html'){if(location.hash==='#read')location.replace('loyal-reader.html');return}
if(current.path==='book-octobers-change.html'){if(location.hash==='#read')location.replace('october-reader.html');return}
if(!window.HTMLDialogElement)return;
const dlg=document.createElement('dialog');dlg.className='cb-reader';dlg.setAttribute('aria-label',current.title+' preview');
dlg.innerHTML='<div class="cb-tools"><button aria-label="Smaller text">A−</button><button aria-label="Larger text">A+</button><button>Font</button><button>Light</button><button>Close</button></div><div class="cb-scroll" tabindex="0"><article><h2></h2></article></div>';
document.body.append(dlg);
const sc=dlg.querySelector('.cb-scroll'),article=dlg.querySelector('article'),buttons=dlg.querySelectorAll('button');
article.firstChild.textContent=current.title+' · '+$('.chapter-label').textContent;
for(const p of document.querySelectorAll('.chapter-text p'))article.append(p.cloneNode(true));
const note=document.createElement('p');note.textContent='End of preview';article.append(note);
const pref=get('settings');let size=Number(pref.size)||20,light=!!pref.light,sans=!!pref.sans;
function progress(){return Math.max(0,Math.min(1,sc.scrollTop/Math.max(1,sc.scrollHeight-sc.clientHeight)))}
function style(pos){
 size=Math.max(16,Math.min(34,size));article.style.fontSize=size+'px';dlg.classList.toggle('paper',light);dlg.classList.toggle('sans',sans);
 buttons[3].textContent=light?'Dark':'Light';sc.scrollTop=pos*(sc.scrollHeight-sc.clientHeight);
 put('settings',{size,light,sans})
}
function open(){if(dlg.open)return;dlg.showModal();style(get(current.path).progress||0);sc.focus({preventScroll:true});}
function bookmark(){if(dlg.open&&get(current.path).saved)update(current,{progress:progress()})}
buttons[0].onclick=()=>{size-=2;style(progress())};buttons[1].onclick=()=>{size+=2;style(progress())};
buttons[2].onclick=()=>{sans=!sans;style(progress())};buttons[3].onclick=()=>{light=!light;style(progress())};
buttons[4].onclick=()=>{bookmark();dlg.close()};
dlg.oncancel=bookmark;dlg.onclose=()=>{if(location.hash==='#read')history.replaceState(null,'',location.pathname+location.search);read.focus()};
let timer;sc.onscroll=()=>{clearTimeout(timer);timer=setTimeout(bookmark,300)};
window.addEventListener('pagehide',bookmark);
read.onclick=e=>{e.preventDefault();open()};
if(location.hash==='#read')open();
})();