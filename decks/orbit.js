// Observatory lesson. NASA image credits and research links travel with each slide.
const deep=['NASA, ESA, CSA, STScI / SMACS 0723, NIRCam','https://science.nasa.gov/asset/webb/webbs-first-deep-field-nircam-image/']
const jades=['NASA, ESA, CSA, STScI, B. Robertson, B. Johnson, S. Tacchella, P. Cargile / JADES, NIRCam','https://science.nasa.gov/asset/webb/jades-gs-z14-0-pullout-nircam/']
const chart=['NASA, ESA, CSA, STScI, B. Robertson, B. Johnson, S. Tacchella, P. Cargile / NIRSpec','https://science.nasa.gov/asset/webb/galaxy-jades-gs-z14-0-spectrum-nirspec/']
const webb=['NASA / JADES team, 2024','https://science.nasa.gov/blogs/webb/2024/05/30/nasas-james-webb-space-telescope-finds-most-distant-known-galaxy/']
const paper=['Carniani et al., Nature (2024)','https://www.nature.com/articles/s41586-024-07860-9']
const eso=['ESO / Oxygen in JADES-GS-z14-0 (2025)','https://www.eso.org/public/news/eso2507/']
const alma=['Schouws et al. / ALMA (2025), pp. 1, 3, 8','https://www.eso.org/public/archives/releases/sciencepapers/eso2507/eso2507b.pdf']
const near=['NASA / Webb instruments','https://science.nasa.gov/mission/webb/science-overview/science-explainers/webbs-scientific-instruments/']
const zsrc=['UCLA / Redshift','https://www.astro.ucla.edu/~wright/cosmology_faq']
const hydrogen=['MNRAS / Establishing an analogue population for the most distant galaxies','https://academic.oup.com/mnras/article/439/3/2474/1089970']
const bg=(img='field',alpha=.25)=>`<div class="o-bg" style="background-image:url(assets/orbit-${img}.webp);opacity:${alpha}"></div>`
const button=(name)=>`<button type="button" class="o-act">${name}</button>`
const wave=(z,phase=0)=>Array.from({length:561},(_,k)=>`${k?'L':'M'}${2*k},${(58-49*Math.sin(4*Math.PI*k/(34*(z+1))-phase)).toFixed(1)}`).join(' ')
function toggle(el,on,off) {
  const b=el.querySelector('.o-act')
  b.setAttribute('aria-expanded','false')
  const go=()=>{
    const shows=el.querySelector('.o-show').classList.toggle('o-on')
    b.setAttribute('aria-expanded',String(shows))
    b.textContent=shows?off:on
  }
  b.addEventListener('click',go)
  return ()=>b.removeEventListener('click',go)
}
export default {
 id:'orbit',title:['追光至宇宙黎明','Light from Cosmic Dawn'],category:['互動天文學','Interactive astronomy'],
 desc:['放大韋伯的深空影像，拉動紅移滑桿，讀出一個星系在宇宙中出現的年代。','Magnify a Webb deep field and adjust the redshift to see how astronomers date a distant galaxy.'],
 color:'#07080e',
 css:`
.slide.orbit{background:#050609;color:#f7f6f2;font-family:"Helvetica Neue",Arial,"PingFang TC","Microsoft JhengHei",sans-serif;overflow:hidden;text-align:left;line-height:1.24;letter-spacing:normal;font-weight:400}
.orbit .o-bg{position:absolute;inset:0;background-size:cover;background-position:center;pointer-events:none}
.orbit .o-cinema{position:absolute;inset:0;background:linear-gradient(0deg,rgba(4,5,11,.89),transparent 64%),linear-gradient(90deg,rgba(0,0,0,.5),transparent 84%)}
.orbit .o-hero{position:absolute;bottom:76px;left:76px}
.orbit h1{color:white;font-size:101px;font-weight:300;line-height:1.09;letter-spacing:.08em}
.orbit h2{font-weight:400;font-size:50px;line-height:1.26;letter-spacing:-.02em;color:white}
.orbit .o-hero p{font-size:26px;letter-spacing:.12em;color:#e8e9ee;margin-top:30px}
.orbit .o-side{position:absolute;top:0;bottom:0;left:76px;width:472px;display:flex;justify-content:center;align-items:flex-start;flex-direction:column;gap:31px}
.orbit .o-side p,.orbit .o-detail{font-size:26px;line-height:1.65;color:#d7d9df;text-wrap:pretty}
.orbit .o-meta{font-size:19px;color:#ffce97;letter-spacing:.09em;font-weight:500}
.orbit .o-act{font:inherit;font-size:23px;padding:12px 3px 10px;color:#ffd5ad;background:transparent;border:0;border-bottom:1px solid currentColor;cursor:pointer;letter-spacing:.03em}
.orbit .o-act:hover,.orbit .o-act:focus-visible{color:#fff}
.orbit .o-shot{position:absolute;right:0;top:0;width:685px;height:720px;background:center/cover url(assets/orbit-deep.webp);overflow:hidden;cursor:crosshair;touch-action:none}
.orbit .o-shot:focus-visible{outline:5px solid #ffd5ad;outline-offset:-6px}
.orbit .o-glass{width:254px;height:254px;position:absolute;left:49%;top:47%;transform:translate(-50%,-50%);background-image:url(assets/orbit-deep.webp);background-size:2258px auto;background-position:49.4% 45.7%;border:2px solid #fff;border-radius:50%;box-shadow:0 0 0 2px #141418,0 0 0 700px #03030a55;pointer-events:none}
.orbit .o-pair{position:absolute;top:34px;right:30px;width:668px;height:653px;background:center/contain no-repeat url(assets/orbit-field.webp)}
.orbit .o-pair img{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .6s}
.orbit .o-pair.o-on img{opacity:1}
.orbit .o-lab{position:absolute;inset:62px 80px}
.orbit .o-lab .o-detail{margin-top:15px;font-size:25px}
.orbit .o-wave{display:block;width:100%;height:116px;margin:48px 0 42px;filter:drop-shadow(0 0 9px #ffa06562)}
.orbit .o-row{display:flex;justify-content:space-between;align-items:baseline;font-size:23px}
.orbit .o-row output{font-size:38px;color:#ffcc9d;font-variant-numeric:tabular-nums}
.orbit .o-control{width:100%;margin:20px 0 7px;accent-color:#ffc593;height:28px;cursor:ew-resize}
.orbit .o-sub{font-size:20px;color:#c1c4cd}
.orbit .o-range{position:relative;width:1040px;height:104px;margin-left:31px;border-bottom:1px solid #676875}
.orbit .o-range span{position:absolute;transform:translateX(-50%);top:116px;color:#d6d9e2;font-size:20px}
.orbit .o-range i{position:absolute;bottom:0;width:1px;height:9px;background:#676875}
.orbit .o-range em{position:absolute;background:#baacfb9e;height:26px;bottom:23px}
.orbit .o-range b{position:absolute;bottom:15px;height:42px;background:#ffc486;width:4px}
.orbit .o-reveal{visibility:hidden;opacity:0;transform:translateY(12px);transition:opacity .45s,transform .45s}
.orbit .o-reveal.o-on{visibility:visible;opacity:1;transform:none}
@keyframes o-flight{from{transform:scale(1.01)}to{transform:scale(1.125)}}
@media(prefers-reduced-motion:no-preference){.orbit .o-fly .o-bg{animation:o-flight 34s ease-in-out infinite alternate;transform-origin:45% 41%}}
@media(prefers-reduced-motion:reduce){.orbit .o-reveal,.orbit .o-pair img{transition:none}}
`,
 slides:[
 {
  html:en=>`<div class="o-fly">${bg('deep',1)}</div><div class="o-cinema"></div><div class="o-hero"><h1 style="${en?'letter-spacing:-.045em;font-size:97px':''}">${en?'Light from Cosmic Dawn':'追光至宇宙黎明'}</h1><p>${en?'How Webb finds the earliest galaxies':'韋伯望遠鏡如何找到早期星系'}</p></div>`,
  note:['先給觀眾五秒看星空。問大家，單看亮度，能判斷哪一點光最早出發嗎？這是韋伯首張深空照，後面要研究的個案在另一片天區。若帶領 AI 簡報實作，請學員把兩篇觀測論文交給 AI，要求依年份列出測量方法和誤差，再逐項與原文核對。','Give the audience five seconds to look. Can brightness alone tell us which light left first? This is Webb’s first deep field. Our case study comes from another patch of sky. For an AI slide workshop, ask students to have AI extract the method and uncertainty for each year, then check each against the two papers.'],sources:[deep,webb,paper,alma]
 },
 {
  html:en=>`<div class="o-side"><div class="o-meta">SMACS 0723 &nbsp; / &nbsp; NIRCam</div><h2>${en?'Why do galaxies<br>look stretched?':'星系怎麼彎了？'}</h2><p>${en?'A massive cluster in front bends light from galaxies behind it. Look for long arcs around the bright center.':'前方星系團的引力讓後方星系的光轉彎。沿著中央亮區四周找找看，有些星系的影像拉成了弧線。'}</p><div class="o-sub">${en?'Drag, tap or focus the image and use the arrow keys to move the lens.':'拖曳或輕觸照片。也可以按 Tab 選取，再用方向鍵移動放大鏡。'}</div></div><div class="o-shot" data-interactive tabindex="0" role="img" aria-label="${en?'SMACS 0723. Move the lens with the arrow keys.':'SMACS 0723 星系團。用方向鍵移動放大鏡。'}"><div class="o-glass"></div></div>`,
  mount(el){
   const shot=el.querySelector('.o-shot'),glass=el.querySelector('.o-glass')
   let x=.49,y=.47
   const position=(u,v)=>{
    x=Math.min(1,Math.max(0,u));y=Math.min(1,Math.max(0,v))
    glass.style.left=100*x+'%';glass.style.top=100*y+'%'
    glass.style.backgroundPosition=`${125-(1129+2192*(x-.5))}px ${125-2304*y}px`
   }
   const move=ev=>{
    const b=shot.getBoundingClientRect()
    position((ev.clientX-b.left)/b.width,(ev.clientY-b.top)/b.height)
   }
   const key=e=>{
    const step={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
    if(!step)return
    e.preventDefault();e.stopPropagation()
    position(x+step[0]*.045,y+step[1]*.045)
   }
   position(x,y)
   shot.onpointermove=shot.onpointerdown=move
   shot.onkeydown=key
   return ()=>{shot.onpointermove=shot.onpointerdown=shot.onkeydown=null}
  },
  note:['這種現象叫重力透鏡。請觀眾找到亮星右下方的細長弧線，再問形狀和亮度能不能直接告訴我們星系的年代。','Introduce gravitational lensing. Trace a thin arc below and to the right of the bright star. Ask whether its shape or brightness gives us a date.'],sources:[deep,['NASA / Gravitational lensing in SMACS 0723','https://science.nasa.gov/missions/webb/nasas-webb-delivers-deepest-infrared-image-of-universe-yet/']]
 },
 {
  html:en=>`<div class="o-side"><div class="o-meta">JADES &nbsp; / &nbsp; NIRCam</div><h2>${en?'A faint red neighbor':'兩點光，隔多遠？'}</h2><p>${en?'In another field, a red source sits just 0.4 arcseconds from a foreground galaxy. New images through narrower filters hint that the red source lies far behind it.':'換到另一片天區，紅色光點與前景星系的角距離只有 0.4 角秒。韋伯改用較窄的濾鏡拍攝，影像顯示紅點可能遠在後方。'}</p>${button(en?'Locate the red source':'找出這個紅點')}</div><div class="o-show o-pair"><img src="assets/orbit-jades.webp" alt="JADES-GS-z14-0"></div>`,
  mount:(el,en)=>toggle(el,en?'Locate the red source':'找出這個紅點',en?'Return to the field':'回到原圖'),
  note:['先讓觀眾試找，再點按揭示目標。圖中的色彩對應不同紅外線波段。相鄰只表示視線方向接近，測距還需要光譜。','Let the audience search before opening the inset. Colors encode infrared filters. The objects line up in our sky, but we need spectra to judge their separation in depth.'],sources:[jades,webb,paper]
 },
 {
  html:en=>`${bg('field',.13)}<div class="o-lab"><h2>${en?'Expansion stretches light waves':'宇宙膨脹，光的波長也拉長'}</h2><p class="o-detail">${en?'For hydrogen’s Lyman-alpha break, multiply 121.6 nm by (1 + z) to get the observed wavelength.':'以氫的萊曼 α 特徵為例，把原本的 121.6 奈米乘以（1＋紅移 z），就能算出觀測波長。'}</p>
  <svg class="o-wave" viewBox="0 0 1120 116" aria-hidden="true"><path fill="none" stroke="#ffc78f" stroke-width="3.5" d="${wave(14.32)}"/></svg>
  <div class="o-row"><label>${en?'Redshift':'紅移'}&nbsp; <output class="o-z">z = 14.32</output></label><label>${en?'Observed wavelength':'觀測波長'}&nbsp; <output class="o-lambda">1.863 µm</output></label></div>
  <input class="o-control" aria-label="${en?'Redshift':'紅移'}" type="range" min="0" max="16" step=".01" value="14.32">
  <div class="o-row o-sub" data-visual><span>0</span><span>${en?'Drag to change the redshift':'拖曳滑桿，改變紅移'}</span><span>16</span></div>
  <div class="o-row" style="margin-top:23px"><p class="o-detail" style="max-width:855px;line-height:1.43">${en?'At z = 14.32, Webb can see this ultraviolet feature in the near infrared.':'當 z = 14.32，原本在紫外光的特徵落到近紅外線區，韋伯就能看見它。'}</p>${button(en?'Play demo':'播放示範')}</div></div>`,
  mount(el,en){
   const slider=el.querySelector('input'),line=el.querySelector('path'),z=el.querySelector('.o-z'),w=el.querySelector('.o-lambda'),button=el.querySelector('.o-act')
   let frame=0
   const update=(phase=0)=>{const v=+slider.value;line.setAttribute('d',wave(v,phase));z.textContent='z = '+v.toFixed(2);w.textContent=((1+v)*.1216).toFixed(3)+' µm'}
   const stop=()=>{
    cancelAnimationFrame(frame);frame=0
    button.textContent=en?'Play demo':'播放示範'
   }
   const change=()=>{stop();update()}
   const play=()=>{
    if(frame){stop();return}
    const start=performance.now(),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
    button.textContent=en?'Stop demo':'停止示範'
    let last=-1
    const animate=now=>{
     const t=Math.max(0,Math.min((now-start)/7400,1))
     const progress=reduced?Math.floor(t*4)/4:t
     if(last!==progress){
       slider.value=(14.32*(1-Math.cos(progress*Math.PI))/2).toFixed(2)
       update(reduced?0:progress*6*Math.PI)
       last=progress
     }
     if(t===1)stop()
     else frame=requestAnimationFrame(animate)
    }
    frame=requestAnimationFrame(animate)
   }
   button.addEventListener('click',play);slider.addEventListener('input',change);update()
   return ()=>{stop();button.removeEventListener('click',play);slider.removeEventListener('input',change)}
  },
  note:['把滑桿推到 0，再到 1。請學員先預測波長再讀數。波形為等比例示意，橘色方便追蹤，並不代表眼睛看得到紅外線。','Move the slider to 0, then 1. Have students predict the wavelength before reading it. The wave illustrates relative spacing. Orange makes the line visible to us.'],sources:[zsrc,hydrogen,near,['NASA / Cosmological redshift','https://science.nasa.gov/mission/webb/science-overview/science-explainers/spectroscopy-101-beyond-temperature-and-composition/']]
 },
 {
  html:en=>`<div style="background:#000;position:absolute;inset:0"></div><div class="o-side" style="width:383px;left:63px"><div class="o-meta">2024 &nbsp; / &nbsp; NIRSpec</div><h2>${en?'A break in<br>the spectrum':'光譜的斷點'}</h2><p>${en?'Hydrogen removes much of the light on the short side of the break. After almost ten hours of exposure, Webb measured a sharp rise near 1.86 µm.':'氫氣吸收或散射了斷點短波側的大部分光。韋伯累積近十小時曝光，在約 1.86 微米處看見亮度突然上升。'}</p><div style="font-size:46px;color:#ffca94">z = 14.32</div></div><img src="assets/orbit-spectrum.webp" alt="${en?'Webb spectrum, observed brightness as a function of wavelength':'韋伯實測光譜，橫軸為波長，縱軸為亮度'}" style="position:absolute;left:466px;top:131px;width:796px">`,
  note:['指著圖面由右向左讀。亮度在紅線附近驟降，短波端的雜訊使個別尖峰不宜單獨解讀。這次估計的不確定度是上加 0.08、下減 0.20。','Read from right to left. Brightness drops around the red marker. Isolated spikes on the noisy short side need care. The reported uncertainty on z was +0.08 and −0.20.'],sources:[chart,paper,webb,hydrogen]
 },
 {
  html:en=>`${bg('field',.11)}<div class="o-lab"><h2>${en?'Oxygen narrows the redshift estimate':'氧的訊號讓測量更精準'}</h2><p class="o-detail">${en?'A 2025 study reported an ionized oxygen line in ALMA observations of the same galaxy.':'2025 年發表的研究指出，ALMA 在同一個星系偵測到游離氧的發射線。'}</p>
  <div class="o-row" style="margin:78px 32px 0"><span style="color:#c8bdff">Webb &nbsp; 14.12 – 14.40</span><span style="color:#ffc486">ALMA &nbsp; 14.1793 ± 0.0007</span></div>
  <div class="o-range" data-visual role="img" aria-label="${en?'ALMA estimate within the Webb interval':'ALMA 估計值落在韋伯區間內'}"><em style="left:6.25%;width:87.5%"></em><b style="left:24.5625%;width:0.4375%"></b>${[14.1,14.18,14.26,14.34,14.42].map((v,i)=>`<i style="left:${25*i}%"></i><span style="left:${25*i}%">${v.toFixed(2)}</span>`).join('')}</div>
  <p class="o-detail" style="margin-top:101px">${en?'The narrow orange interval sits inside Webb’s wider estimate. Both observations place the galaxy within the first 300 million years after the Big Bang.':'橘色的紅移區間落在紫色區間裡。兩次觀測都指向同一個時期，當時宇宙還不到三億歲。'}</p></div>`,
  note:['邀請學員找出橘色窄線。韋伯用光譜斷點估計紅移，ALMA 以特定的氧發射線縮小範圍。圖中顯示兩篇研究各自報告的紅移不確定區間。把紅移換算成當時的宇宙年齡，還需要一個描述宇宙如何膨脹的模型。','Ask students to find the orange interval. Webb used the break. ALMA resolved a specific oxygen line. The plot shows each study’s reported redshift interval. Converting redshift into cosmic age requires a model of cosmic expansion.'],sources:[jades,alma,paper,eso]
 },
 {
  html:en=>`<div style="position:absolute;right:0;inset-block:0;width:690px;background:center 59% / 152% auto no-repeat url(assets/orbit-detail.webp);mask-image:linear-gradient(to right,transparent,#000 22%)"></div><div class="o-side" style="width:611px"><div class="o-meta">JADES-GS-z14-0</div><h2>${en?'Why does oxygen matter?':'這麼早就有氧，代表什麼？'}</h2><p>${en?'The light traveled for about 13.4 billion years. What had already happened inside the galaxy when that light left?':'這束光走了約 134 億年才抵達地球。它離開星系時，裡面已經發生過什麼事？'}</p>${button(en?'Reveal the inference':'揭曉推論')}<p class="o-reveal o-show" style="color:#ffd5ad">${en?'Stars had already formed and made oxygen. Some of that oxygen had spread into the galaxy’s gas.':'恆星已經誕生，在內部製造了氧，還把一部分氧釋放到星系的氣體中。'}</p></div>`,
  mount:(el,en)=>toggle(el,en?'Reveal the inference':'揭曉推論',en?'Hide the answer':'收起答案'),
  note:['請觀眾指出哪個是實際量測、哪個是推論。望遠鏡量到氧的發射線，恆星演化的知識才告訴我們先前發生了什麼。','Ask which part is observed and which is inferred. The emission line is evidence. Stellar evolution helps us reconstruct what came before it.'],sources:[jades,eso,alma]
 }
 ]
}

