import {attachReader, smallScreen} from './reader.js'
import lesson from './decks/lesson.js'
import orbit from './decks/orbit.js'
import jazz from './decks/jazz.js'
import bakery from './decks/bakery.js'
import museum from './decks/museum.js'
import heat from './decks/heat.js'
import fold from './decks/fold.js'
import tea from './decks/tea.js'
import race from './decks/race.js'

const decks=[lesson,orbit,race,tea,fold,bakery,heat,museum,jazz]
const fan=[fold,orbit,race,museum,heat,tea,bakery,lesson,jazz]
const $=(q,r=document)=>r.querySelector(q), $$=(q,r=document)=>Array.from(r.querySelectorAll(q))
const home=$('#home'), viewer=$('#viewer')
let en=new URL(location.href).searchParams.get('lang')==='en', list=false, sel=0, deck, page=0, notes=false, index=false
let initialScroll=0, returnFocus, timer, cleanups=[], active=()=>{}
const pick=pair=>pair[+en], s=(a,b)=>en?b:a, num=n=>String(n).padStart(2,'0')
const paths={
 right:'M3 12H21 M13 4L21 12L13 20',left:'M21 12H3 M11 4L3 12L11 20', up:'M12 21V3 M4 11L12 3L20 11',
 launch:'M4 20L20 4 M5 4H20V19',down:'M12 3V21 M4 13L12 21L20 13',
 list:'M3 5H21M3 12H21M3 19H21',grid:'M3 3H9V9H3Z M15 3H21V9H15Z M3 15H9V21H3Z M15 15H21V21H15Z',
 x:'M4 4L20 20M20 4L4 20', full:'M3 9V3H9 M15 3H21V9 M21 15V21H15 M9 21H3V15',
 shrink:'M9 3V9H3 M21 9H15V3 M15 21V15H21 M3 15H9V21',
 note:'M4 3H20V16L15 21H4Z M15 21V16H20 M8 8H16M8 12H14',
 play:'M6 3L21 12L6 21Z',link:'M10 14L14 10 M9 8L12 5A5 5 0 0 1 19 12L16 15 M15 16L12 19A5 5 0 0 1 5 12L8 9'
}
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
const tool=(key,label,id=key,extra='')=>`<button type="button" class="tool" data-do="${id}" title="${label}" aria-label="${label}" ${extra}>${icon(key)}</button>`
const lang=()=>`<button data-do="lang" class="language" aria-label="${s('Switch to English','切換到繁體中文')}"><span class="${en?'':'isOn'}">中</span><i></i><span class="${en?'isOn':''}">EN</span></button>`
const art=(d,i=0)=>`<div class="sheet" data-id="${d.id}" data-i="${i}"><div class="slide ${d.id}">${d.slides[i].html(en)}</div></div>`
const css=document.createElement('style')
css.textContent=decks.map(d=>d.css).join('\n')
document.head.append(css)
const resize=new ResizeObserver(entries=>entries.forEach(({target:t,contentRect:b})=>{
 if(b.width && t.firstElementChild)t.firstElementChild.style.transform='scale('+b.width/1280+')'
}))
function scaleAll(r,preview=true){
 for(const el of $$('.sheet',r)){
  if(preview)el.inert=true
  el.firstElementChild.style.transform='scale('+el.clientWidth/1280+')'
  resize.observe(el)
 }
}
function clearArea(el){
 for(const box of $$('.sheet',el))resize.unobserve(box)
}
function mount(el,d,i){
 const cleanup=d.slides[i].mount?.(el,en)
 return typeof cleanup==='function'?cleanup:()=>{}
}
// Retain each exercise within this viewing session. Audio always needs a fresh gesture.
const exercises=new Map()
function remember(){
 const canvas=$('.stage .slide',viewer)
 if(!canvas)return
 const key=canvas.classList[1]+'/'+canvas.parentNode.dataset.i
 const buttons=$$('button',canvas)
 exercises.set(key,{
  ranges:$$('input[type=range]',canvas).map(i=>i.value),
  chosen:buttons.flatMap((b,i)=>b.matches('[aria-pressed=true],[aria-expanded=true]')&&!b.matches('.jPlay,[data-sample],.lTry button')?[i]:[])
 })
}
function restore(canvas,key){
 const state=exercises.get(key)
 if(!state)return
 $$('input[type=range]',canvas).forEach((range,i)=>{
  if(state.ranges[i]!==undefined&&range.value!==state.ranges[i]){
   range.value=state.ranges[i];range.dispatchEvent(new Event('input',{bubbles:true}))
  }
 })
 const buttons=$$('button',canvas)
 for(const i of state.chosen)if(buttons[i]?.matches('[aria-pressed=false],[aria-expanded=false]'))buttons[i].click()
}
function langSwitch(){
 en=!en
 const url=new URL(location.href)
 if(en)url.searchParams.set('lang','en')
 else url.searchParams.delete('lang')
 history.replaceState(history.state,'',url)
 const sc=scrollY
 render()
 if(viewer.open)display()
 else scrollTo({top:sc,behavior:'instant'})
}
function render(){
 document.documentElement.lang=s('zh-Hant','en')
 document.title='KYStr / '+s('簡報作品集','Slide portfolio')
 clearArea(home)
 cleanups.splice(0).forEach(f=>f())
 home.innerHTML=`
 <header class="mast wrap" id="top">
   <a href="#top" class="logo"><img alt="" width="37" height="32" src="mark.svg">KYStr</a>
   <nav><a href="#work">${s('簡報作品','Work')}</a><a href="#class">${s('教學設計','Teaching')}</a>${lang()}</nav>
 </header>
 <main>
 <section class="hero wrap">
  <div class="intro">
   <div class="eyebrow"><i></i>AI &amp; PRESENTATION DESIGN</div>
   <h1>${s('簡報作品集','Slide portfolio')}<b>.</b></h1>
   <p>${s('我是 KYStr，教了七年程式。這九套雙語簡報，每頁都附上我會怎麼教、怎麼問。','I’m KYStr. After seven years teaching code, here’s how I teach presentations with AI. Explore nine bilingual decks with teaching notes.')}</p>
   <div class="links"><a href="#lesson/1" class="primary">${icon('play')}${s('看 AI 簡報試教','Watch a sample lesson')}</a><a href="#work" class="under">${s('全部作品','All decks')}${icon('down')}</a></div>
  </div>
  <div class="preview">
    <div class="fan" aria-label="${s('精選簡報','Featured slides')}">${fan.map((d,i)=>`<a class="leaf" data-k="${i}" href="#${d.id}/1" aria-label="${pick(d.title)}">${art(d)}</a>`).join('')}</div>
    <div class="carousel">${tool('left',s('上一套','Previous deck'),'back')}<div id="featureName" aria-live="polite"></div>${tool('right',s('下一套','Next deck'),'forward')}</div>
  </div>
 </section>
 <section id="work" class="wrap">
 <div class="catalogHead"><h2>${s('全部作品','All presentations')} <sup>09</sup></h2>
 <div class="views">${tool('grid',s('網格','Grid'),'grid',`aria-pressed="${!list}"`)}${tool('list',s('清單','List'),'list',`aria-pressed="${list}"`)}</div></div>
 <div class="catalog ${list?'rows':''}">${decks.map((d,i)=>`
  <a class="project" href="#${d.id}/1" aria-label="${pick(d.title)}">
    <div class="cover">${art(d)}<span class="playCircle">${icon('play')}</span></div>
    <div class="caption"><div class="label"><span>${num(i+1)}</span><h3>${pick(d.title)}</h3></div>${icon('launch')}</div>
    <div class="sub">${pick(d.category)}<i>/</i>${d.slides.length} ${s('頁','slides')}</div>
    <p>${pick(d.desc)}</p>
  </a>`).join('')}</div>
 </section>
 <section class="workshop wrap" id="class">
 <div class="workIntro"><div class="eyebrow"><i></i>WORKSHOP &nbsp; / &nbsp; 60 MIN</div>
 <h2>${s('一段公告，<br>怎麼變成一頁簡報？','How do you turn a staff notice into one slide?')}</h2>
 <p>${s('我會邀請大學生和上班族兩人一組，拿同一段讀書會公告，做出一頁招募簡報和一段口頭邀請。完成後，和同伴交換作品。','In this workshop, university students and working adults work in pairs. Turn a book club notice into a recruitment slide and a spoken invitation. Then trade drafts.')}</p>
 <a class="under" href="#lesson/3">${s('試試找出 AI 的錯誤','Spot the AI error')}${icon('launch')}</a></div>
 <div class="syllabus">${[
 ['00–10','核對 AI 初稿','Check the AI draft','把原文貼進 ChatGPT，請它列出時間、地點與報名方式，逐項對回原句。哪個時間被寫錯了？','Ask ChatGPT to pull out dates, the venue and sign-up instructions. Check each against the notice. Which time changed?'],
 ['10–25','把聽眾的任務寫成標題','Give the audience a task','請 AI 提三個標題，讓同伴只看標題就說出要做什麼、什麼時候做。','Ask for three titles. Can your partner tell what to do and when by reading the title alone?'],
 ['25–40','設計閱讀順序','Design the reading order','在 PowerPoint 裡放大報名期限，把活動時間和地點排在一起。縮小畫面，再請同伴說出第一眼看到什麼。','Emphasize the deadline in PowerPoint and group the event details. Zoom out and ask what your partner sees first.'],
 ['40–50','對著同伴試講','Rehearse with a partner','請 AI 草擬一段邀請，自己念一次，刪掉照著畫面讀的部分。用同伴的提問補上缺漏。','Ask AI for a short invitation. Read it aloud, cut what’s already on the slide and answer your partner’s questions.'],
 ['50–60','交件與回饋','Give specific feedback','繳交原文、投影片和講稿。我會指出一處具體修改，例如「週五和週六同樣大，請把報名日放進標題，再讓同伴看一次。」','Submit the original, slide and script. A sample critique might read, “Friday and Saturday look equally important. Put the deadline in the title and retest it.”']
 ].map(([time,zh,eng,a,b],i)=>`<details ${i===0?'open':''}><summary><small>${time}</small>${s(zh,eng)}<span></span></summary><p>${s(a,b)}</p></details>`).join('')}</div>
 </section></main>
 <footer class="wrap"><span>KYStr &nbsp; © 2026</span><span>${s('教學示範作品，製作過程使用生成式 AI。','Teaching samples produced with generative AI.')}</span><a href="#top">${s('回頂端','Back to top')} ${icon('up')}</a></footer>`
 scaleAll(home)
 setFeature(sel)
 const stage=$('.fan')
 stage.onpointermove=e=>{
  if(e.pointerType!=='mouse')return
  const b=stage.getBoundingClientRect()
  stage.style.setProperty('--tilt',((e.clientX-b.left)/b.width-.5)*-10+'deg')
  stage.style.setProperty('--lift',((e.clientY-b.top)/b.height-.5)*8+'deg')
 }
 stage.onpointerleave=()=>{stage.style.removeProperty('--tilt');stage.style.removeProperty('--lift')}
 swipe(stage,dir=>setFeature(sel+dir))
 for(const a of $$('.project')){
  let stop=()=>{}
  const d=decks.find(x=>x.id===$('.sheet',a).dataset.id)
  a.onmouseenter=()=>{stop();stop=mount($('.slide',a),d,0)}
  a.onmouseleave=()=>{stop();stop=()=>{}}
  cleanups.push(()=>stop())
 }
}
function setFeature(k){
 sel=(k+fan.length)%fan.length
 $$('.leaf').forEach((el,i)=>{
  const n=(i-sel+13)%9-4
  el.dataset.pos=n
  el.style.zIndex=5-Math.abs(n)
  el.tabIndex=n===0?0:-1
  el.setAttribute('aria-hidden',n!==0)
 })
 const d=fan[sel]
 $('#featureName').innerHTML=`<a href="#${d.id}/1"><b>${num(sel+1)}</b> <span>/ 09</span> ${pick(d.title)}</a>`
}
function swipe(el,cb){
 let init, dragged=false
 el.addEventListener('touchstart',e=>{
  dragged=false
  init=e.touches.length===1&&!e.target.closest('input,button,select,textarea,[role=slider],[data-interactive]')?e.touches[0]:null
 },{passive:true})
 el.addEventListener('touchend',e=>{
  if(!init)return
  const dx=init.clientX-e.changedTouches[0].clientX,dy=init.clientY-e.changedTouches[0].clientY
  if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.5){dragged=true;cb(Math.sign(dx))}
  init=null
 },{passive:true})
 el.addEventListener('click',e=>{if(dragged){e.preventDefault();dragged=false}},true)
}

function open(id,n){
 const d=decks.find(d=>d.id===id)
 if(!d)return closeViewer()
 if(!viewer.open){
  initialScroll=scrollY;returnFocus=document.activeElement;notes=smallScreen.matches
  document.body.classList.add('watching')
  viewer.showModal()
 }
 deck=d
 page=Math.max(0,Math.min(d.slides.length-1,(parseInt(n)||1)-1))
 index=false
 display()
}
function closeViewer(){
 if(!viewer.open)return
 active();active=()=>{}
 clearArea(viewer)
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 exercises.clear()
 viewer.close();viewer.innerHTML=''
 document.body.classList.remove('watching')
 document.title='KYStr / '+s('簡報作品集','Slide portfolio')
 notes=false;index=false;deck=null
 scrollTo({top:initialScroll,behavior:'instant'})
 returnFocus?.focus({preventScroll:true})
}
function exit(){
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 if(history.state?.played)history.back()
 else {history.replaceState({},'',location.pathname+location.search+'#work');closeViewer();$('#work').scrollIntoView()}
}
function change(i){
 if(i<0||i>=deck.slides.length)return
 history.replaceState(history.state,'','#'+deck.id+'/'+(i+1))
 index=false
 page=i;display()
}
function display(){
 remember()
 active();active=()=>{}
 clearArea(viewer)
 const focusBefore=document.activeElement?.dataset?.do
 const d=deck,slide=d.slides[page],n=d.slides.length
 document.title=pick(d.title)+' / KYStr'
 viewer.className=(notes&&!index?'noted ':'')+(index?'overview ':'')+(document.fullscreenElement?'wide':'')
 viewer.innerHTML=`
   <div class="viewerHead">
    <button aria-label="${s('返回作品集','Back to portfolio')}" class="toWorks" data-do="exit">${icon('left')}<span>${s('作品集','Portfolio')}</span></button>
    <div id="deckTitle">${pick(d.title)}</div>
    <div class="viewerBtns">${lang()}${tool('link',s('複製本頁連結','Copy slide link'),'copy')}${tool('x',s('關閉','Close'),'exit')}</div>
   </div>
   ${index?`<div class="film">${d.slides.map((slide,i)=>`<a href="#${d.id}/${i+1}" data-page="${i}" aria-current="${page===i}">${art(d,i)}<span>${num(i+1)}</span></a>`).join('')}</div>`:`<div class="stage">${art(d,page)}</div>`}
   ${!index?`<aside><section class="reader" aria-label="${s('投影片閱讀與操作','Slide text and controls')}"></section><h2>${s('講者筆記','Speaker notes')}</h2><p>${pick(slide.note)}</p>${slide.sources?.length?`<h3>${s('資料與素材來源','Sources and credits')}</h3>${slide.sources.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${Array.isArray(label)?pick(label):label} ${icon('launch')}</a>`).join('')}`:''}<div class="about"><h3>${s('關於這套簡報','About this deck')}</h3><p>${pick(d.desc)}</p></div></aside>`:''}
   <div class="control">
    <div>${tool('grid',s('縮圖總覽','Slide overview'),'index',`aria-pressed="${index}"`)}
     <button class="notesBtn" data-do="notes" aria-pressed="${notes&&!index}">${icon('note')} ${s('講者筆記','Notes')}${slide.sources?.length?'<i></i>':''}</button></div>
    <div class="pager">
     ${tool('left',s('上一頁','Previous'),'prev',page===0?'disabled':'')}
     <span aria-live="polite">${num(page+1)} <em>/ ${num(n)}</em></span>
     ${tool('right',page===n-1?s('下一套簡報','Next presentation'):s('下一頁','Next slide'),'next')}
    </div>
    <div>${page===n-1?`<button class="nextDeck" data-do="next">${s('下一套','Next deck')} ${icon('launch')}</button>`:`<span class="hint">${s('方向鍵翻頁','Use arrow keys')}</span>`}
    ${tool(document.fullscreenElement?'shrink':'full',s('全螢幕','Fullscreen'),'full')}</div>
    <div class="progress"><span style="width:${100*(page+1)/n}%"></span></div>
   </div><output id="status"></output>`
 if(index){
  scaleAll(viewer)
  $('.film [aria-current=true]').focus({preventScroll:true})
  $('.film [aria-current=true]').scrollIntoView({block:'nearest'})
 }else{
  scaleAll(viewer,false)
  const canvas=$('.stage .slide')
  const stop=mount(canvas,d,page)
  restore(canvas,d.id+'/'+page)
  const disconnect=attachReader(canvas,$('.reader',viewer),en)
  active=()=>{disconnect();stop()}
  swipe($('.stage'),dir=>change(page+dir))
  const focus=focusBefore&&$('[data-do="'+focusBefore+'"]',viewer)
  if(focus&&!focus.disabled)focus.focus({preventScroll:true})
  else viewer.focus({preventScroll:true})
 }
}
function navigate(){
 const [id,n]=location.hash.slice(1).split('/')
 open(id,n)
}
function toast(text){
 const el=$('#status')
 el.textContent=text;el.classList.add('shown')
 clearTimeout(timer)
 timer=setTimeout(()=>el.classList.remove('shown'),2000)
}
function next(){
 if(page<deck.slides.length-1)return change(page+1)
 const d=decks[(decks.indexOf(deck)+1)%decks.length]
 history.replaceState(history.state,'','#'+d.id+'/1');open(d.id,1)
}
const actions={
 lang:langSwitch,back:()=>setFeature(sel-1),forward:()=>setFeature(sel+1),
 grid:()=>setView(false),list:()=>setView(true),
 prev:()=>change(page-1),next,exit,
 notes:()=>{
  if(index){notes=true;index=false;display();return}
  notes=!notes
  viewer.classList.toggle('noted',notes)
  $('.notesBtn',viewer).setAttribute('aria-pressed',String(notes))
 },
 index:()=>{index=!index;display()},
 full:async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch{viewer.classList.toggle('theater')}
 },
 copy:async()=>{try{await navigator.clipboard.writeText(location.href);toast(s('已複製本頁連結','Slide link copied'))}catch{toast(location.href)}}
}
function setView(rows){
 list=rows
 $('.catalog').classList.toggle('rows',list)
 $('.views [data-do="grid"]').setAttribute('aria-pressed',!rows)
 $('.views [data-do="list"]').setAttribute('aria-pressed',rows)
}
document.addEventListener('click',e=>{
 if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 const control=e.target.closest('[data-do]')
 if(control&&!control.closest('.slide')&&actions[control.dataset.do])return actions[control.dataset.do]()
 const thumbnail=e.target.closest('.film a[data-page]')
 if(thumbnail){e.preventDefault();return change(+thumbnail.dataset.page)}
 const a=e.target.closest('#home a[href^="#"]')
 if(a&&decks.some(d=>a.hash.startsWith('#'+d.id+'/'))){
  e.preventDefault()
  history.pushState({played:true},'',a.hash)
  navigate()
 }
})
document.addEventListener('fullscreenchange',()=>{
 viewer.classList.toggle('wide',!!document.fullscreenElement)
 const b=$('[data-do=full]',viewer)
 if(b)b.innerHTML=icon(document.fullscreenElement?'shrink':'full')
})
viewer.addEventListener('cancel',e=>{e.preventDefault();if(index){index=false;display()}else exit()})
window.addEventListener('keydown',e=>{
 if(!viewer.open||e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.target.closest('input,textarea,select,[contenteditable=true],[role=slider]')){
  if(e.key==='Escape'){e.preventDefault();e.target.blur()}
  if(!['PageDown','PageUp'].includes(e.key))return
 }
 if(e.key===' '&&e.target.closest('button,a'))return
 const keys={ArrowRight:()=>change(page+1),ArrowLeft:actions.prev,PageDown:()=>change(page+1),PageUp:actions.prev,' ':()=>change(page+1),Home:()=>change(0),End:()=>change(deck.slides.length-1),n:actions.notes,f:actions.full,g:actions.index}
 if(Object.hasOwn(keys,e.key)){e.preventDefault();keys[e.key]()}
})
smallScreen.addEventListener('change',e=>{
 if(viewer.open&&!index&&notes!==e.matches)actions.notes()
})
window.addEventListener('hashchange',navigate)
render()
navigate()
if(!viewer.open&&['#class','#work'].includes(location.hash))$(location.hash).scrollIntoView()
