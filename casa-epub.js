// Build the EPUB only from the signed-in buyer's RLS-protected chapters.
function makeBook(rows,cover,slug,license){
 const loyal=slug==='loyal-2-the-lie',song=slug==='a-song-she-wrote',love=slug==='when-love-was-enough';
 if(rows.length!==(loyal?35:song?18:love?34:30)||rows.some((r,i)=>r.seq!==i||!Array.isArray(r.paragraphs)||!r.paragraphs.length))throw Error('Incomplete edition');
 const enc=new TextEncoder(),parts=[],central=[];
 let offset=0;
 function header(...fields){
  const bytes=[];
  for(let [v,n] of fields)for(let i=0;i<n;i++)bytes.push((v>>>(8*i))&255);
  return Uint8Array.from(bytes)
 }
 function add(path,value){
  const name=enc.encode(path),data=typeof value==='string'?enc.encode(value):value;
  let crc=-1;
  for(const b of data){crc^=b;for(let j=0;j<8;j++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
  const fields=[[20,2],[0,2],[0,2],[0,2],[33,2],[~crc,4],[data.length,4],[data.length,4],[name.length,2],[0,2]];
  const local=header([0x04034b50,4],...fields);
  parts.push(local,name,data);
  central.push(header([0x02014b50,4],[20,2],...fields,[0,2],[0,2],[0,2],[0,4],[offset,4]),name);
  offset+=local.length+name.length+data.length
 }
 add('mimetype','application/epub+zip');
 add('META-INF/container.xml','<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="book.opf" media-type="application/oebps-package+xml"/></rootfiles></container>');
 const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const title=loyal?'Loyal 2 the Lie':song?'A Song She Wrote':love?'When Love Was Enough':'October’s Change';
 const page=(name,body)=>'<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="en" lang="en"><head><title>'+name+'</title><style>p{margin:0;text-indent:1.2em}h1+p,hr+p{text-indent:0}h1{font-size:1.45em;margin:2em 0 1em}hr{width:20%;margin:1.5em auto}img{max-width:100%}</style></head><body>'+body+'</body></html>';
 if(cover[0]!==255||cover[1]!==216)throw Error('Cover unavailable');
 if(!/^CB-[0-9A-F]{8}$/.test(license||''))throw Error('License unavailable');
 add('cover.jpg',cover);
 add('front.xhtml',page(title,'<img src="cover.jpg" alt="'+title+' by Aries Briganté"/>'));
 add('title.xhtml',page(title,'<h1>'+title+'</h1><p>Aries Briganté</p><p>TFG Publications</p>'));
 add('license.xhtml',page('Copyright','<h1>Copyright</h1><p>Copyright © Aries Briganté. All rights reserved.</p><hr/><p>This Library Edition is licensed for the purchaser’s personal use. Unauthorized reproduction, redistribution, resale, or commercial distribution is prohibited.</p><p>Issued by Casa Briganté.</p><p>Unique License ID: '+license+'</p>'));
 const items=['front','title','license','nav'];
 let toc='';
 for(const row of rows){
  const id='s'+row.seq,name=esc(row.title);items.push(id);
  toc+='<li><a href="'+id+'.xhtml">'+name+'</a></li>';
  add(id+'.xhtml',page(name,'<h1>'+name+'</h1>'+row.paragraphs.map(p=>p==='___'?'<hr/>':'<p>'+esc(p)+'</p>').join('')))
 }
 add('nav.xhtml',page('Contents','<nav epub:type="toc"><h1>Contents</h1><ol>'+toc+'</ol></nav>'));
 add('book.opf','<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="uid">https://thecasabrigante.com/book-'+slug+'.html</dc:identifier><dc:title>'+title+'</dc:title><dc:creator>Aries Briganté</dc:creator><dc:language>en</dc:language><dc:publisher>TFG Publications</dc:publisher><dc:rights>Licensed for personal use. License ID '+license+'</dc:rights><meta property="dcterms:modified">2026-12-17T00:00:00Z</meta></metadata><manifest><item id="cover" href="cover.jpg" media-type="image/jpeg" properties="cover-image"/>'+items.map(id=>'<item id="'+id+'" href="'+id+'.xhtml" media-type="application/xhtml+xml"'+(id==='nav'?' properties="nav"':'')+'/>').join('')+'</manifest><spine>'+items.map(id=>'<itemref idref="'+id+'"/>').join('')+'</spine></package>');
 const n=central.length/2;
 return new Blob([...parts,...central,header([0x06054b50,4],[0,4],[n,2],[n,2],[central.reduce((a,b)=>a+b.length,0),4],[offset,4],[0,2])],{type:'application/epub+zip'})
}
export async function downloadBook(api,slug,valid){
 const license=await api('rpc/issue_casa_license',{p_edition:slug});
 const rows=await api('casa_chapters?select=seq,title,paragraphs&edition=eq.'+slug+'&order=seq.asc');
 const response=await fetch('assets/images/'+slug+'.jpg');
 const file=makeBook(rows,new Uint8Array(await response.arrayBuffer()),slug,license);
 if(!valid())return;
 const a=document.createElement('a');a.download=slug+'.epub';a.href=URL.createObjectURL(file);
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
