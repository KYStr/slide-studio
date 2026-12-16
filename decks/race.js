const study=['Kraemer et al. (2021), section 4.3, Echelon configurations with 4 riders','https://link.springer.com/article/10.1007/s42452-021-04233-z']
const coaching=['Cycling BC, Coach Workbook, p. 141','https://cyclingbc.net/wp-content/uploads/2020/09/NCCP-Resouce_ST-Theory.v2020.pdf#page=141']
const rotation=['Canadian Cycling Magazine, Pacelines and echelons','https://cyclingmagazine.ca/skills/beating-the-wind-with-your-friends-pacelines-and-echelons/']
const photos={
  6:['Mathias Reding / Unsplash','https://unsplash.com/photos/a-group-of-bicyclists-racing-on-a-road-zs7ez7c8TQk'],
  0:['Alexandre Daoust / Unsplash','https://unsplash.com/photos/cyclists-racing-in-a-peloton-on-a-sunny-day-AMx6Reg3X7Q'],
  4:['Quino Al / Unsplash','https://unsplash.com/photos/group-of-men-on-cycling-race-GPm3boXMtYQ']
}
const photo=(n,alt)=>`<img class="rPhoto" src="assets/race-${n}.jpg" alt="${alt}">`
const page=(en,cls,html)=>`<div class="rPage ${cls}" lang="${en?'en':'zh-Hant'}">${html}</div>`
const css=`
@font-face{font-family:Velo;src:url("assets/race-display.woff2") format('woff2');font-weight:900;font-display:swap}
@font-face{font-family:VeloHan;src:url("assets/race-han.woff2") format('woff2');font-weight:900;font-display:swap}
.slide.race{--lime:#d6ff0a;--coal:#171915;--cream:#f5f4ee;background:var(--lime);color:var(--coal);overflow:hidden;font-family:Arial,"Noto Sans TC","Microsoft JhengHei",sans-serif;text-align:left}
.race .rPage{position:absolute;inset:0;isolation:isolate;overflow:hidden;padding:58px 68px}
.race .rPage .rPhoto{object-fit:cover;display:block;filter:grayscale(1) contrast(1.14)}
.race .rPage h1,.race .rPage h2,.race .rDisplay{font-family:Velo,VeloHan,Impact,"Arial Black","Microsoft JhengHei",sans-serif;font-weight:900;text-transform:uppercase;line-height:1;letter-spacing:-.025em}
.race .rPage h2{font-size:62px;line-height:1.15}
.race .rPage[lang="en"] h2{font-size:73px}
.race .rPage p{font-size:29px;font-weight:500;line-height:1.54;text-wrap:pretty}
.race .rPage .rCaption{font-size:22px;font-weight:500;line-height:1.45}
.race .rPage .rLabel{font-size:24px;letter-spacing:.045em;font-weight:800;text-transform:uppercase}
.race .rBlack{color:var(--cream);background:var(--coal)}
.race .rBlack h2,.race .rBlack .rLabel{color:var(--lime)}
.race .rPage button{font:inherit;font-weight:700;font-size:25px;cursor:pointer;padding:17px 23px;background:transparent;color:inherit;border:2px solid currentColor;border-radius:0}
.race .rPage button[aria-pressed="true"]{color:var(--lime);background:var(--coal);border-color:var(--coal)}
.race .rBlack button[aria-pressed="true"]{color:var(--coal);background:var(--lime);border-color:var(--lime)}
.race .rPage button:hover{outline:2px dashed var(--coal);outline-offset:4px}
.race .rPage button:focus-visible{outline:4px solid var(--coal);outline-offset:5px}
.race .rBlack button:is(:hover,:focus-visible){outline-color:var(--lime)}
.race [data-spot]{cursor:pointer}
.race [data-spot]:hover>circle{stroke:var(--lime);stroke-width:4}
.race [data-spot].wrong>circle{fill:#a9320b;stroke:#ffb08c;stroke-dasharray:none}
.race [data-spot] .placed,.race [data-spot].correct>text{display:none}
.race [data-spot].correct .placed{display:block}
.race [data-spot].correct>circle{stroke:var(--lime);stroke-dasharray:none}
.race .rCover .rPhoto{position:absolute;top:0;right:0;width:801px;height:100%;clip-path:polygon(25.15% 0,100% 0,100% 100%,0 100%);object-position:25% center}
.race .rCover .rLabel{position:absolute;top:62px;left:70px}
.race .rCover h1{position:absolute;top:159px;left:74px;font-size:184px;line-height:1.025;letter-spacing:-.035em;transform:skewX(-12deg);-webkit-text-stroke:2px currentColor}
.race .rCover[lang=en] h1{top:140px;left:70px;font-size:199px;line-height:.83;letter-spacing:-.034em;-webkit-text-stroke:0}
.race .rCover p{position:absolute;left:67px;bottom:64px;font-weight:700}
.race .rIntro .rPhoto{position:absolute;left:0;bottom:0;width:705px;height:519px;object-position:32% center}
.race .rIntro article{position:absolute;top:252px;left:769px;width:437px}
.race .rIntro p+p{margin-top:36px}
.race .rIntro .rDisplay{font-size:39px;color:var(--lime);letter-spacing:.01em;margin-bottom:27px}
.race .rBoard{width:580px;height:465px;position:absolute;left:69px;top:179px;display:flex;justify-content:center}
.race .rBoard svg{width:100%;height:100%;display:block}
.race .rFlow{stroke-dasharray:23 13;animation:raceWind 1.1s linear infinite}
.race .rRider,.race .rWind{transition:transform .44s cubic-bezier(.2,.72,.27,1)}
@keyframes raceWind{to{stroke-dashoffset:-72}}
@media(prefers-reduced-motion:reduce){.race .rFlow{animation:none}.race .rRider,.race .rWind{transition:none}}
.race .rTest .rBtns button{padding-inline:15px}
.race .rTest article{position:absolute;left:705px;top:219px;width:509px}
.race .rTest article .rLabel{display:block;margin-top:41px}
.race .rBtns{display:flex;gap:12px;margin-top:19px}
.race .rTest .rCaption{margin-top:27px}
.race .rSplit .rBoard{left:620px;width:590px}
.race .rSplit article{width:457px;position:absolute;left:74px;top:226px}
.race .rSplit article p+p{margin-top:30px}
.race .rStats .rCaption{margin-top:25px}
.race .rStats .rChart{position:absolute;top:259px;left:67px;width:1118px}
.race .rStats .rRow{display:grid;align-items:center;grid-template-columns:322px 1fr;min-height:131px;border-top:2px solid #111;font-size:29px;font-weight:700}
.race .rRow .rBar{height:64px;position:relative;background:var(--coal)}
.race .rRow .rDisplay{position:absolute;left:calc(100% + 23px);font-size:70px;line-height:.85;white-space:nowrap;top:-1px}
.race .rStats .rCaveat{position:absolute;left:68px;bottom:78px;width:1120px}
.race .rQuiz article{position:absolute;top:198px;left:705px;width:480px}
.race .rQuiz .rFeedback{font-size:25px;margin-top:38px}
.race .rQuiz .rBtns{margin-top:39px}
.race .rQuiz .rBoard{width:582px}
.race .rClose .rPhoto{position:absolute;width:100%;height:353px;left:0;top:0;object-position:50% 29%}
.race .rClose article{position:absolute;top:406px;left:68px;width:1140px}
.race .rClose p{margin-top:26px;max-width:1110px}
`
const lime='#d6ff0a',coal='#171915'
const rider=(x,y,n,accent=false,exposed=false)=>`<g class="rRider" data-n="${n}" style="transform:translate(${x}px,${y}px)">
  <path d="M0 -35V36M-16 -13Q0 -25 16 -13" stroke="${exposed?'white':coal}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M-17 -14L-13 6L-7 13H7L14 6L17 -14" fill="none" stroke="${accent?lime:'#e0ded4'}" stroke-width="6" stroke-linecap="round"/>
  <rect x="-12" y="-9" width="24" height="36" rx="9" fill="${exposed?'#fb8054':accent?lime:'white'}"/>
  <circle cx="0" cy="-14" r="10" fill="${exposed?'#fb8054':accent?lime:'white'}" stroke="#30322d" stroke-width="2"/>
  <text x="0" y="14" fill="#141512" font-size="19" text-anchor="middle" font-weight="900">${n}</text>
</g>`
const coord=(wind,i)=>[300+(i-1.5)*wind*82,111+87*i]
// Riders face up the page. Positive wind comes from the rider's left.
const arrow=(wind)=>`<g class="rWind" style="transform:translate(${300-wind*170}px,35px) rotate(${-wind*43}deg)">
  ${[-32,0,32].map(x=>`<g transform="translate(${x},-10)" stroke="${lime}" fill="none" stroke-width="5"><path class="rFlow" d="M0 0V43"/><path d="M-10 32L0 44L10 32"/></g>`).join('')}</g>`
function board(en,wind,mode='wind'){
  const last=mode==='edge',test=mode==='quiz'
  const roadLeft=last?141:100,roadRight=last?367:500
  const pts=last?[[192,111],[265,198],[338,285],[338,372]]:Array.from({length:4},(_,i)=>coord(wind,i))
  const scene=test?(en?'Wind blows from the right. Rider one leads.':'風從右前方吹來，1 號領騎。'):last?(en?'Rider four is directly behind rider three at the road edge.':'4 號在道路邊緣，排在 3 號正後方。'):(en?'The riders face up the page. Change the wind to change their formation.':'車手往畫面上方騎，切換風向可改變隊形。')
  return `<div class="rBoard"><svg viewBox="0 0 600 470" role="img" aria-label="${scene}">
    <rect width="600" height="470" fill="#343730"/>
    <path d="M${roadLeft} 0v418M${roadRight} 0v418" stroke="#f5f4ee" stroke-width="3"/>
    <path d="M${roadLeft-8} 0v418M${roadRight+8} 0v418" stroke="#a4a79f" stroke-dasharray="10 9" stroke-width="1"/>
    <path d="M49 251V152M34 170L49 151L64 170" stroke="#fff" fill="none" stroke-width="4"/>
    ${arrow(wind)}
    ${test?`${rider(300,130,1,true)}${[-1,1].map((s,i)=>`<g data-spot="${i}" data-interactive><circle cx="${300+s*86}" cy="266" r="42" stroke="white" stroke-dasharray="5 5" fill="transparent" stroke-width="2"/>
    <text x="${300+s*86}" y="278" fill="white" font-size="34" font-weight="800" text-anchor="middle">${i?'B':'A'}</text>${i?'':'<g class="placed">'+rider(214,266,2,true)+'</g>'}</g>`).join('')}`:
      pts.map(([x,y],i)=>rider(x,y,i+1,last?i===2:i===0,last&&i===3)).join('')}
    ${last?`<g stroke="#fb8054" fill="none" stroke-width="4"><path stroke-dasharray="8 7" d="M343 293l72 83"/><path d="M406 366l22 22m0-22l-22 22"/></g>`:''}
    <text x="300" y="451" text-anchor="middle" fill="white" font-size="20">${en?'Riders face up. The green arrows show the wind.':'車手往上騎，綠色箭頭表示來風方向。'}</text>
  </svg></div>`
}
const direction=(en,w)=>[
  ['右前方來風，後車往左後方排，前車能替他擋風。','With wind from the right, each rider shelters behind and to the left of the rider ahead.'],
  ['正面來風，後車沿著前車的路線跟進，排成一直線。','With a headwind, each rider follows directly behind the next in a straight line.'],
  ['左前方來風，後車往右後方排。這種斜列隊形稱為梯隊。','With wind from the left, riders line up behind and to the right. This diagonal line is an echelon.']
][w+1][+en]
function toggle(el,onChoose){
  const buttons=[...el.querySelectorAll('button[data-value]')]
  const choose=e=>{
    const picked=e.currentTarget
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===picked)))
    onChoose(+picked.dataset.value)
  }
  buttons.forEach(b=>b.addEventListener('click',choose))
  return ()=>buttons.forEach(b=>b.removeEventListener('click',choose))
}
const button=(v,name,selected=false)=>`<button type="button" data-value="${v}" aria-pressed="${selected}">${name}</button>`
export default {
  id:'race',title:['側風戰術','Crosswind tactics'],category:['公路自行車','Road cycling'],color:lime,
  desc:['切換風向，看懂公路車賽裡的斜列隊形，以及掉出隊形的代價。','Change the wind to see how echelons form and why a rider at the edge can lose contact.'],
  css,slides:[
    {
      html:en=>page(en,'rCover',`${photo(6,en?'Cyclists in motion':'疾馳的公路車手')}<div class="rLabel">${en?'Road racing tactics':'公路自行車賽'}</div>
        <h1>${en?'Cross<br>winds':'側風<br>戰術'}</h1><p>${en?'Why riders form a diagonal':'為什麼車隊要排成斜線？'}</p>`),
      note:['回想空拍鏡頭裡的公路車賽。明明前方筆直，為什麼選手卻斜斜地橫跨路面？接下來只看車手位置，猜風從哪裡來。','Picture an aerial view of a race on a straight road. Why do the riders form a diagonal? We will use their positions to infer the direction of the wind.'],
      sources:[photos[6],study]
    },
    {
      html:en=>page(en,'rIntro rBlack',`<h2>${en?'A headwind puts riders in single file':'正面逆風時，跟在前車後方較省力'}</h2>
        ${photo(0,en?'Riders lined up behind each other':'車手一個接一個往前騎')}
        <article><div class="rDisplay">${en?'The paceline':'單列輪車'}</div>
        <p>${en?'The rider in front takes the wind. Those directly behind can ride at the same speed with less air resistance.':'領騎者在最前面迎風。同樣的速度下，跟在正後方的車手受到的空氣阻力較小。'}</p>
        <p>${en?'Teammates take turns at the front so they can share the effort.':'隊友輪流上前領騎，分攤最吃力的工作。'}</p></article>`),
      note:['照片只用來辨認隊形。先從最前方一路點到最後方，請學員猜猜領騎的人退下來之後會回到哪裡。','Use the photograph to identify the formation. Trace the line from front to back. Where does the leader go after a turn at the front?'],
      sources:[photos[0],coaching,rotation]
    },
    {
      html:en=>page(en,'rTest',`<h2>${en?'The wind shifts the sheltered spot':'風向一變，擋風的位置也跟著變'}</h2>
        ${board(en,1)}<article><p class="rAnswer" aria-live="polite">${direction(en,1)}</p>
        <span class="rLabel">${en?'Wind from':'切換來風方向'}</span><div class="rBtns">
        ${button(1,en?'Front left':'左前方',true)}${button(0,en?'Ahead':'正前方')}${button(-1,en?'Front right':'右前方')}</div>
        <p class="rCaption">${en?'Race diagram. Spacing is illustrative.':'此為賽事隊形示意，車距未按比例。'}</p></article>`),
      mount(el,en){
        return toggle(el,w=>{
          el.querySelector('.rAnswer').textContent=direction(en,w)
          el.querySelectorAll('.rRider').forEach((node,i)=>{
            const [x,y]=coord(w,i)
            node.style.transform=`translate(${x}px,${y}px)`
          })
          el.querySelector('.rWind').style.transform=`translate(${300-w*170}px,35px) rotate(${-w*43}deg)`
        })
      },
      note:['先切回正前方，讓大家預測左側來風時，2 號應該出現在畫面哪一邊。再切換風向，確認 2 號相對於 1 號的位置。','Start with a headwind. Ask where rider 2 will appear when the wind comes from the left. Switch the wind and compare rider 2 with rider 1.'],
      sources:[coaching,study]
    },
    {
      html:en=>page(en,'rSplit rBlack',`<h2>${en?'Rider 4 runs out of road':'到了路邊，4 號無法再往右排'}</h2>
        <article><p>${en?'Wind comes from the left. To stay sheltered, rider 4 would need the spot marked with a cross. It lies beyond the road.':'風從左前方吹來。4 號想跟著斜排，避風的位置卻已經落在白線外的叉號處。'}</p>
        <p>${en?'Directly behind rider 3, rider 4 takes more wind and may struggle to keep up.':'4 號只能排在 3 號正後方。少了遮蔽，就得更用力才跟得上。'}</p></article>${board(en,1,'edge')}`),
      note:['用手遮住第四位車手，請大家先在圖上找出延續斜線的位置，再對照道路白線。這是封閉賽道上的戰術示意。','Cover rider 4 and ask the group to extend the diagonal. Compare that point with the road edge. This diagram describes tactics on a closed race course.'],
      sources:[study]
    },
    {
      html:en=>page(en,'rStats',`<h2>${en?'Rider 4 needed about 390 W more':'這組試驗估計，4 號多用約 390 瓦'}</h2>
        <p class="rCaption">${en?'Estimated power at a road speed and wind speed of 40 km/h each, with apparent wind at 50° to the road.':'風洞試驗中，車速與風速都是每小時 40 公里，車手感受到的來風與行進方向夾角為 50°。'}</p>
        <div class="rChart">${[[3,170],[4,560]].map(([n,w])=>`<div class="rRow">
          <span>${en?(n===3?'3 / Sheltered':'4 / At the edge'):(n===3?'3 號　梯隊內':'4 號　路邊')}</span>
          <div class="rBar" style="width:${w/560*72}%"><span class="rDisplay">≈ ${w} W</span></div>
        </div>`).join('')}</div>
        <p class="rCaveat">${en?'The gap depends on wind angle and spacing. These estimates apply to one four-rider formation.':'這是特定四人隊形的推估值。風向或車距改變，功率差也會跟著變。'}</p>`),
      note:['先問哪一條較長，再請學員用 560 減去 170。這兩個數字來自研究第 4.3 節換算的示例，不能當成所有側風路段的固定差距。','Compare the bar lengths first, then subtract 170 from 560. Section 4.3 gives this specific example. Avoid treating the difference as a fixed cost for every crosswind.'],
      sources:[study]
    },
    {
      html:en=>page(en,'rQuiz rBlack',`<h2>${en?'Which spot gives rider 2 more shelter?':'換你判斷，2 號在哪裡較能避風？'}</h2>
        ${board(en,-1,'quiz')}<article><p>${en?'The wind now comes from the right. Where can rider 2 put the leader between them and the wind?':'風改從右前方吹來。2 號要排在哪一側，才能讓 1 號替他擋風？'}</p>
        <div class="rBtns">${button(0,en?'A / Rear left':'A　左後方')}${button(1,en?'B / Rear right':'B　右後方')}</div>
        <p class="rFeedback" aria-live="polite">${en?'Use the diagram to choose A or B.':'依照圖中的位置，選 A 或 B。'}</p></article>`),
      mount(el,en){
        const spots=[...el.querySelectorAll('[data-spot]')]
        const controls=el.querySelectorAll('button[data-value]')
        spots.forEach((spot,i)=>spot.onclick=()=>controls[i].click())
        const stop=toggle(el,b=>{
          spots[0].classList.toggle('correct',b===0)
          spots[1].classList.toggle('wrong',b===1)
          el.querySelector('.rFeedback').textContent=b?(en?'B is on the side the wind comes from. Follow the green arrows past rider 1 and try again.':'B 在迎風側。順著綠色箭頭，想像風經過 1 號後會往哪裡吹，再試一次。'):(en?'A is correct. Rider 1 blocks some of the wind reaching the spot behind and to the left.':'答對了。風從右前方吹向左後方，1 號能替位於 A 的車手擋掉一部分風。')
        })
        return ()=>{stop();spots.forEach(spot=>spot.onclick=null)}
      },
      note:['請學員先用手指出答案，再按下選項。答對後把條件反過來，追問「如果 B 是避風處，風從哪邊吹來？」','Ask learners to point before choosing. Reverse the problem after a correct answer. Which direction would the wind come from if B were sheltered?'],
      sources:[coaching]
    },
    {
      html:en=>page(en,'rClose',`${photo(4,en?'A group of riders rounding a bend':'車群通過彎道')}<article>
        <h2>${en?'Watch the tail of the echelon':'下次看比賽，留意斜線末端的車手'}</h2>
        <p>${en?'On a straight, open stretch, look for flags that reveal the wind. If an echelon reaches the road edge, can the next rider stay in contact?':'車群進入空曠直路時，先看路旁的旗子往哪裡飄。若梯隊已經排到路邊，下一名車手還跟得上嗎？'}</p></article>`),
      note:['彎道也會影響車手位置。要判斷側風，請等車群回到直路，觀察旗幟、隊形，以及末端是否出現缺口。','A bend also changes a rider’s line. Wait for a straight section, compare the flags with the formation and look for a gap at the back.'],
      sources:[photos[4],study,rotation]
    }
  ]
}




