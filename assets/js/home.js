/* Home page: research gallery, publication list, study reader, section switching.
   The studies come from _data/publications.yaml (one source), embedded by index.md. */
const icons={
 external:'<path d="M5 19 19 5M6 5h13v13"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
 cap:'<path d="m1 9 11-6 11 6-11 6zM5 12v5q7 6 14 0v-5M23 9v8"/>',
 badge:'<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M7.5 18c1.2-3.2 7.8-3.2 9 0"/>',
 github:'<path fill="currentColor" stroke="none" d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.67-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.69.08-.67.08-.67 1.1.08 1.68 1.14 1.68 1.14.98 1.68 2.57 1.2 3.2.92.1-.71.39-1.2.7-1.47-2.44-.28-5-1.22-5-5.43 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.51 0c2.1-1.43 3.02-1.13 3.02-1.13.61 1.51.23 2.63.12 2.91a4.25 4.25 0 0 1 1.13 2.95c0 4.22-2.57 5.15-5.02 5.42.4.35.75 1 .75 2.04v3.01c0 .3.2.64.76.53A11 11 0 0 0 12 1"/>',
 linkedin:'<rect x="2" y="2" width="20" height="20" rx="2" fill="currentColor" stroke="none"/><path stroke="var(--bg)" stroke-width="2.5" stroke-linecap="butt" d="M7 10v8M7 6v2M11.5 10v8M11.5 14c0-4.4 6-5.2 6 0v4"/>',
 rows:'<path d="M8 5h13M8 12h13M8 19h13" stroke-width="2"/><path d="M3 5h.1M3 12h.1M3 19h.1" stroke-width="3"/>',
 grid:'<g fill="currentColor" stroke="none"><rect x="2" y="2" width="8.5" height="8.5" rx="1.4"/><rect x="13.5" y="2" width="8.5" height="8.5" rx="1.4"/><rect x="2" y="13.5" width="8.5" height="8.5" rx="1.4"/><rect x="13.5" y="13.5" width="8.5" height="8.5" rx="1.4"/></g>',
 list:'<path d="M3 5h18M3 12h18M3 19h18" stroke-width="2.4"/>',
 right:'<path d="M3 12h18l-7-7M21 12l-7 7"/>',
 close:'<path d="M5 5l14 14M5 19 19 5"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1"/>',
 download:'<path d="M3 16v5h18v-5M12 2v14l-6-6M12 16l6-6"/>',
 check:'<path d="m4 12 5 5L20 6"/>'
}
function icon(name){
 return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7" aria-hidden="true">${icons[name]}</svg>`
}
document.querySelectorAll('i[data-icon]').forEach(el=>el.replaceWith(document.createRange().createContextualFragment(icon(el.dataset.icon))))

// Research is shown as a list. Set this to true to bring back the gallery (it needs a cover image per study).
const SHOW_GALLERY=false

const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')

// One record per study, read from the data embedded in the page.
const projects=JSON.parse(document.getElementById('studies-data').textContent).map(r=>{
 const equal=r['equal-contribution']||[]
 return {
  id:r.id,
  title:r['short-title']||r.title,
  summary:r.summary||'',
  finding:r.finding||'',
  publication:r.title,
  year:r.year,
  journal:r.venue,
  volume:r.volume,   // optional
  pages:r.pages,     // optional
  doi:r.doi,
  url:r.url,
  pdf:r.pdf?'/'+String(r.pdf).replace(/^\/+/,''):'',
  code:r.code||'',
  citations:typeof r.citations==='number'?r.citations:null,
  figure:r.figure||'',
  authors:r.authors.map(name=>equal.includes(name)?name+'*':name)
 }
})

const papersEl=document.querySelector('#papers')
const dialog=document.querySelector('dialog')
const nav=document.querySelector('nav')
const views=document.querySelector('.views')
const switchView=views.querySelector('.switch-view')
const sections=document.querySelector('#sections')
const pages=document.querySelectorAll('[data-page]')
const fmtAuthors=names=>names.map(name=>name.startsWith('Atharva')?`<strong>${esc(name)}</strong>`:esc(name)).join(', ')
function metadata(p){
 return `${esc(p.journal)}<span aria-hidden="true"> · </span>${p.year}`
}
function links(p){
  return `<div class="links">
  <a href="${esc(p.url)}" target="_blank" rel="noopener">Paper ${icon('external')}</a>
  ${p.pdf?`<a href="${esc(p.pdf)}" target="_blank" rel="noopener">PDF ${icon('external')}</a>`:''}
  ${p.code?`<a href="${esc(p.code)}" target="_blank" rel="noopener">Code ${icon('external')}</a>`:''}
  ${p.doi?`<span class="cites" data-doi="${esc(p.doi)}" title="Citation count from OpenAlex. Google Scholar may show a higher number." ${p.citations!==null?'':'hidden'}>${p.citations!==null?'Cited by '+p.citations:''}</span>`:''}
 </div>`
}
// Citation counts: fetched live when the page opens (OpenAlex first, then Crossref),
// remembered in this browser for 12 hours so the page stays quick. If both are unreachable,
// the optional "citations:" number in the data file is shown instead, or nothing.
const CITE_TTL=12*60*60*1000
async function citedBy(doi){
 const key='cites:'+doi
 try{
  const saved=JSON.parse(localStorage.getItem(key)||'null')
  if(saved&&Date.now()-saved.t<CITE_TTL)return saved.n
 }catch{}
 let n=null
 try{
  const res=await fetch('https://api.openalex.org/works/doi:'+doi+'?select=cited_by_count')
  if(res.ok){const data=await res.json();if(typeof data.cited_by_count==='number')n=data.cited_by_count}
 }catch{}
 if(n===null){
  try{
   const res=await fetch('https://api.crossref.org/works/'+doi)
   if(res.ok){const data=await res.json();const c=data.message&&data.message['is-referenced-by-count'];if(typeof c==='number')n=c}
  }catch{}
 }
 if(n!==null){try{localStorage.setItem(key,JSON.stringify({n,t:Date.now()}))}catch{}}
 return n
}
function showCitations(){
 papersEl.querySelectorAll('.cites[data-doi]').forEach(async el=>{
  const n=await citedBy(el.dataset.doi)
  if(n===null||!el.isConnected)return
  el.textContent='Cited by '+n.toLocaleString('en-US')
  el.hidden=false
 })
}

function plate(p,i){
 if(!p.figure) return `<span class="plate no-figure">${esc(p.journal)}<span>${p.year}</span></span>`
 return `<span class="plate has-figure">
   <img class="figure" src="${esc(p.figure)}" width="1200" height="800" alt="Figure 1 of the paper: ${esc(p.publication)}" ${i>1?'loading="lazy"':''}>
  </span>`
}

function render(layout){
 const gallery=layout==='gallery'
 papersEl.className=layout
 papersEl.innerHTML=projects.map((p,i)=>{
  const label=gallery?p.title:p.publication
  const byline=p.authors.slice(0,p.authors.findIndex(name=>name.startsWith('Atharva'))+1)
  if(byline.length>4) byline.splice(1,byline.length-2,'…')
  return `<article>
   <button class="study" data-index="${i}" aria-label="Read about ${esc(label)}" aria-haspopup="dialog">
    ${gallery?plate(p,i):''}
    <span class="entry">
      <span class="source">${metadata(p)}</span>
      <span class="title">${esc(label)}${icon('right')}</span>
      <span class="summary">${gallery?esc(p.summary):fmtAuthors(byline)+', et al.'}</span>
    </span>
   </button>
   ${gallery?'':links(p)}
  </article>`
 }).join('')
 showCitations()
 views.querySelectorAll('[aria-pressed]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===layout))
 const alternate=gallery?'List':'Gallery'
 switchView.dataset.view=alternate.toLowerCase()
 switchView.setAttribute('aria-label','Switch to '+alternate.toLowerCase()+' view')
 switchView.innerHTML='<span>'+icon(gallery?'rows':'grid')+alternate+'</span>'
}
views.addEventListener('click',e=>{
 const btn=e.target.closest('button')
 if(btn&&btn.getAttribute('aria-pressed')!=='true'){
  render(btn.dataset.view)
  revealStart()
 }
})

// When navigation is pinned, start the new view immediately below it.
function revealStart(){
 const main=sections.parentElement
 if(getComputedStyle(sections).position==='sticky'&&main.getBoundingClientRect().top<0){
  main.scrollIntoView({block:'start',behavior:'instant'})
 }
}
nav.addEventListener('click',e=>{
 const link=e.target.closest('a')
 if(!link||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return
 if(getComputedStyle(sections).position!=='sticky')return
 e.preventDefault()
 if(location.hash!==link.hash)history.pushState(null,'',link.hash)
 showSection()
 revealStart()
})

papersEl.addEventListener('click',e=>{
 const btn=e.target.closest(".study")
 if(!btn)return
 const p=projects[btn.dataset.index]
 dialog.querySelector('.source').innerHTML=metadata(p)
 dialog.querySelector('.reader').innerHTML=`
   <h2 id="paper-title">${esc(p.publication)}</h2>
   ${links(p)}
   <h3>What we found</h3>
   <p>${esc(p.finding)}</p>
   <details><summary>All ${p.authors.length} authors</summary>
     <p>${fmtAuthors(p.authors)}</p>
     ${p.authors.some(name=>name.endsWith('*'))?'<small>* These authors contributed equally.</small>':''}
   </details>`
 dialog.showModal()
 dialog.scrollTop=0
})
dialog.querySelector('.close').onclick=()=>dialog.close()
dialog.addEventListener('click',e=>{
 const r=dialog.getBoundingClientRect()
 if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)) dialog.close()
})

function showSection(){
 let chosen=location.hash.slice(1)
 if(chosen==='writing')chosen='projects'   // old address
 if(!Array.from(pages).some(el=>el.dataset.page===chosen))chosen='research'
 for(const page of pages)page.hidden=page.dataset.page!==chosen
 for(const a of nav.children){
  if(a.hash==='#'+chosen)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 }
 views.hidden=!SHOW_GALLERY||chosen!=='research'
 if(dialog.open)dialog.close()
}
window.addEventListener('hashchange',()=>{
 showSection()
 revealStart()
})
render(SHOW_GALLERY?'gallery':'list')
showSection()
