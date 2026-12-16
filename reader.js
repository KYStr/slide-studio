// The projected slide remains visible above a reflowed, touch-sized reading panel.
// Maintain a single source of truth for each control, including during slider drags.
export const smallScreen=matchMedia('(max-width:760px) and (orientation:portrait)')
export function attachReader(slide,panel,en){
 const cache=new WeakMap()
 const copy=(node)=>{
  if(node.nodeType===3){
   if(!node.data.trim()&&(!node.previousSibling||!node.nextSibling))return null
   let t=cache.get(node)
   if(!t){t=document.createTextNode(node.data);cache.set(node,t)}
   if(t.data!==node.data)t.data=node.data
   return t
  }
  if(node.nodeType!==1||node.matches('[aria-hidden=true], [hidden], canvas, style, textarea, .lOne, .o-glass, .o-bg, .jRecord, .o-shot, .rBoard, [data-visual]'))return null
  const style=getComputedStyle(node)
  if(style.display==='none'||style.visibility==='hidden')return null
  const tag=node.localName
  if(tag==='svg'||tag==='img')return null
  let c=cache.get(node)
  if(!c){
   c=document.createElement(['button','input','br','table','tbody','thead','tr','td','th','strong','b','em','ins','del','sup','sub','small','li','ol','ul','p'].includes(tag)?tag:/^h[1234]$/.test(tag)?'h4':style.display==='inline'?'span':'div')
   cache.set(node,c)
   if(tag==='button')c.onclick=()=>{
    node.click()
    if(node.closest('.lTry')&&node.getAttribute('aria-pressed')==='true')c.focus({preventScroll:true})
    if(slide.contains(document.activeElement)&&document.activeElement.matches('input'))cache.get(document.activeElement)?.focus()
   }
   if(tag==='input'){
    for(const a of ['type','min','max','step','maxlength','placeholder','autocomplete'])if(node.hasAttribute(a))c.setAttribute(a,node.getAttribute(a))
    if(node.type==='text')c.onkeydown=e=>{
     if(e.key==='Enter'&&!e.isComposing){
      e.preventDefault()
      node.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',cancelable:true}))
      if(node.hidden)cache.get(node.nextElementSibling)?.focus({preventScroll:true})
     }
    }
    c.oninput=()=>{node.value=c.value;node.dispatchEvent(new Event('input',{bubbles:true}))}
    c.onchange=()=>node.dispatchEvent(new Event('change',{bubbles:true}))
   }
  }
  for(const a of ['aria-label','aria-pressed','aria-expanded','disabled','role','aria-live','aria-valuetext']){
   if(node.hasAttribute(a))c.setAttribute(a,node.getAttribute(a))
   else if(c.hasAttribute(a))c.removeAttribute(a)
  }
  if(node.matches('[data-read]')){
   c.textContent=node.getAttribute('data-read')
   return c
  }
  if(tag==='input'){
   if(c.value!==node.value)c.value=node.value
  }else if(tag==='button'){
   const label=node.innerText.trim().replace(/\s+/g,' ')||node.getAttribute('aria-label')||''
   if(label!==c.textContent)c.textContent=label
  }else if(tag!=='br'){
   syncChildren(node,c)
   if(node.hasAttribute('data-min'))c.append(' – ')
   if(node.matches('.jRead'))c.prepend(en?'Current position · ':'目前位置　')
   if(node.matches('.te-group'))c.className='wordGroup'
   if(node.matches('.lNew b,.bEquation small'))c.className='textLine'
   if(node.matches('.bLine,.ht-key,.ht-side>div>div.ht-small,.o-row,.bBox>div'))c.className='valueLine'
   if(node.matches('.bEquation b'))c.className='amountLine'
   if(!c.childNodes.length)return null
  }
  return c
 }
 function syncChildren(node,c){
  const items=[...node.childNodes].map(copy).filter(Boolean)
  const keep=new Set(items)
  for(const old of [...c.childNodes])if(!keep.has(old))old.remove()
  items.forEach((v,i)=>{if(c.childNodes[i]!==v)c.insertBefore(v,c.childNodes[i]||null)})
 }
 let frame
 const sync=()=>{frame=null;if(smallScreen.matches)syncChildren(slide,panel)}
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(sync)}
 const observer=new MutationObserver(records=>{
  if(records.some(r=>!r.target.closest?.('svg,canvas,[data-visual]')))schedule()
 })
 function adapt(){
  observer.disconnect()
  slide.removeEventListener('input',schedule)
  if(!smallScreen.matches){panel.replaceChildren();return}
  sync()
  slide.addEventListener('input',schedule)
  observer.observe(slide,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-live','aria-label','aria-pressed','aria-expanded','aria-valuetext','hidden','disabled','data-revealed','data-read','class']})
 }
 smallScreen.addEventListener('change',adapt)
 adapt()
 return ()=>{cancelAnimationFrame(frame);observer.disconnect();smallScreen.removeEventListener('change',adapt);slide.removeEventListener('input',schedule)}
}
