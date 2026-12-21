import path from 'node:path'
import {readFile,writeFile,copyFile} from 'node:fs/promises'
import {fromHtml} from 'hast-util-from-html'
import {visit} from 'unist-util-visit'

// N'indexer que les articles rendus du lot public. Aucun texte Markdown brut.
export async function buildDesk(output,pages,episodes){
  const results=[]
  for(const [filename,{fm}] of pages){
    const slug=filename.toLowerCase().replace(/\.md$/,'')
    const html=await readFile(path.join(output,slug+'.html'),'utf8')
    const fragment=html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1]||''
    const words=[]
    visit(fromHtml(fragment,{fragment:true}),node=>{
      if(node.type==='element'&&['style','script','template'].includes(node.tagName))return 'skip'
      if(node.type==='text')words.push(node.value)
    })
    const episode=episodes.find(e=>e.slug===slug)
    results.push({slug,title:String(fm.title||slug),code:String(fm.code||''),cb:episode?.cb||String(fm.ancre_documentaire||''),
      episode:!!episode,body:words.join(' ').replace(/\s+/g,' ').trim()})
  }
  await writeFile(path.join(output,'campagne.json'),JSON.stringify(results))
  for(const file of ['campagne.css','campagne.js'])await copyFile('publication/'+file,path.join(output,file))
}
