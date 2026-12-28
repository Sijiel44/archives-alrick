(()=>{
'use strict'
const $=s=>document.getElementById(s),limit=48*1024*1024
const decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b)
async function word(buf){
 const v=new DataView(buf),u=i=>v.getUint32(i,true),w=i=>v.getUint16(i,true)
 let e=buf.byteLength-22
 while(e>=Math.max(0,buf.byteLength-65557)&&u(e)!==0x06054b50)e--
 if(e<0||u(e)!==0x06054b50)throw Error()
 let p=u(e+16)
 for(let j=0;j<w(e+10);j++){
 if(u(p)!==0x02014b50)throw Error()
 const name=decode(buf.slice(p+46,p+46+w(p+28)))
 if(name==='word/document.xml'){
 const offset=u(p+42),start=offset+30+w(offset+26)+w(offset+28),size=u(p+24),method=w(p+10)
 if(size>limit||u(offset)!==0x04034b50||![0,8].includes(method)||w(p+8)&1)throw Error()
 let raw=new Uint8Array(buf,start,u(p+20))
 if(method===8){
 const reader=new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader()
 const out=new Uint8Array(size);let n=0
 for(;;){const {done,value}=await reader.read();if(done)break;if(n+value.length>size){await reader.cancel();throw Error()}out.set(value,n);n+=value.length}
 if(n!==size)throw Error()
 raw=out
 }
 if(raw.length!==size)throw Error()
 const xml=decode(raw)
 if(/<!DOCTYPE|<!ENTITY/i.test(xml))throw Error()
 const doc=new DOMParser().parseFromString(xml,'application/xml')
 if(doc.querySelector('parsererror'))throw Error()
 const ns=doc.documentElement.namespaceURI,ps=[]
 for(const para of doc.getElementsByTagNameNS(ns,'p')){
 let s=''
 for(const item of para.getElementsByTagNameNS(ns,'*')){
 if(item.localName==='t')s+=item.textContent
 else if(item.localName==='tab')s+='\t'
 else if(['br','cr'].includes(item.localName))s+='\n'
 }
 if(s.trim())ps.push(s)
 }
 return ps
 }
 p+=46+w(p+28)+w(p+30)+w(p+32)
 }
 throw Error()
}
const fold=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/œ/g,'oe')
let books=[],pages=[],page=0,found=[],hit=-1,timer
const key='orin.integrale.v1'
function show(i,line=-1,scroll=true){
 if(!pages[i])return
 page=i
 const {b,start,end}=pages[i],doc=books[b]
 $('book').value=b
 $('chap').replaceChildren(...doc.pages.map(k=>new Option(pages[k].label,k)))
 $('chap').value=i
 $('pos').textContent='Page '+(i+1)+' / '+pages.length
 $('prev').disabled=!i;$('next').disabled=$('more').disabled=i===pages.length-1
 const box=$('text');box.replaceChildren()
 for(let j=start;j<end;j++){
 const node=document.createElement(j===line?'mark':/^chapitre\b/i.test(doc.ps[j])?'h2':'p')
 node.textContent=doc.ps[j];box.append(node)
 }
 try{localStorage.setItem(key,JSON.stringify([doc.id,start]))}catch{}
 if(scroll)(box.querySelector('mark')||$('desk')).scrollIntoView({block:line<0?'start':'center'})
}
$('files').onchange=async()=>{
 const files=Array.from($('files').files).sort((a,b)=>a.name.localeCompare(b.name,'fr',{numeric:true}))
 if(!files.length)return
 clearTimeout(timer);books=[];pages=[];found=[];hit=-1;$('query').value='';$('hits').textContent=''
 $('text').replaceChildren();$('desk').hidden=$('foot').hidden=true;$('files').disabled=true
 let total=0,failed=[],saved
 try{saved=JSON.parse(localStorage.getItem(key))}catch{}
 let resume=0
 for(const file of files){
 try{
 $('status').textContent='Ouverture de '+file.name
 if(file.size>limit)throw Error()
 const buf=await file.arrayBuffer()
 const ps=/\.docx$/i.test(file.name)?await word(buf):decode(buf).split(/\r?\n/).filter(s=>s.trim())
 const len=ps.reduce((n,s)=>n+s.length,0)
 if(!len||total+len>32000000)throw Error()
 total+=len
 const id=file.size+'-'+file.lastModified+'-'+file.name.length,b=books.length,doc={id,ps,pages:[],name:file.name}
 books.push(doc)
 let chars=0
 for(let j=0;j<ps.length;j++){
 const title=/^\s*(chapitre\s+|#{1,3}\s+|livre\s+|volume\s+)/i.test(ps[j])
 if(!j||chars>=3800||title){
 const k=pages.length;doc.pages.push(k);pages.push({b,start:j,end:j,label:(doc.pages.length)+' · '+ps[j].slice(0,85)});chars=0
 if(saved?.[0]===id&&saved[1]===j)resume=k
 }
 pages.at(-1).end=j+1;chars+=ps[j].length
 }
 }catch{failed.push(file.name)}
 }
 $('files').disabled=false;$('files').value=''
 $('status').textContent=books.length+' document(s) · '+total.toLocaleString('fr')+' caractères'+(failed.length?' · Non lus (format ou taille) : '+failed.join(', '):'')
 if(!books.length)return
 $('book').replaceChildren(...books.map((b,i)=>new Option(b.name,i)))
 $('desk').hidden=$('foot').hidden=false;show(resume,-1,false)
}
$('book').onchange=()=>show(books[+$('book').value].pages[0])
$('chap').onchange=()=>show(+$('chap').value)
$('prev').onclick=()=>show(page-1);$('more').onclick=$('next').onclick=()=>show(page+1)
$('forget').onclick=()=>{try{localStorage.removeItem(key);$('status').textContent='Repère effacé. La prochaine page créera un nouveau repère.'}catch{}}
function move(d){
 if(!found.length)return
 hit=(hit+d+found.length)%found.length
 $('hits').textContent=(hit+1)+' / '+found.length+' passages correspondants'
 show(...found[hit])
}
$('query').oninput=()=>{
 clearTimeout(timer);found=[];hit=-1;$('hits').textContent=''
 const q=fold($('query').value.trim())
 if(!q){show(page,-1,false);return}
 timer=setTimeout(()=>{
 pages.forEach(({b,start,end},k)=>{for(let j=start;j<end;j++)if(fold(books[b].ps[j]).includes(q))found.push([k,j])})
 $('hits').textContent=found.length+' passages correspondants'
 },230)
}
$('nextHit').onclick=()=>move(1);$('prevHit').onclick=()=>move(hit<0?0:-1)
$('query').onkeydown=e=>{if(e.key==='Enter')move(1)}
})()