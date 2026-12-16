// An orthographic paper model. Every facet is rigid and hinged to both neighbors.
const radians = a => Math.PI * a / 180
let instance = 0
const trig = ['AMSI, The trigonometric ratios','https://amsi.org.au/ESA_Senior_Years/SeniorTopic2/2d/2d_2content_1.html']
const creases = ['British Origami Society, Valley & Mountain folds','https://www.britishorigami.org/cp-resource/valley-mountain-folds/']
const cos = a => Math.cos(radians(a))
const sin = a => Math.sin(radians(a))
const length = a => (24*cos(a)).toFixed(1)
const unit = a => (3*cos(a)).toFixed(2)
const sheet = (angle, w=750, depth=390, yaw=24, elevation=41, marks=false) => {
  const id='pleat'+(++instance)
  const rise=w/8*sin(angle), pitch=w/8*cos(angle)
  const project=(i, y)=>{
    const x=(i-4)*pitch, z=(i%2-.5)*rise
    return [400+x*cos(yaw)-y*sin(yaw), 314-(x*sin(yaw)+y*cos(yaw))*sin(elevation)-z*cos(elevation)]
  }
  const fg = i=>project(i,-depth/2)
  const bg = i=>project(i,depth/2)
  const paths=[], defs=[]
  // The leftmost face is nearest the camera at positive yaw.
  for (let j=0;j<8;j++) {
    const i=yaw>=0?7-j:j
    const [a,b,c,d]=[fg(i),fg(i+1),bg(i+1),bg(i)]
    const v=[b[0]-a[0],b[1]-a[1]], k=[d[0]-a[0],d[1]-a[1]]
    const norm=Math.max(0.01, k[0]*k[0]+k[1]*k[1])
    const dot=(v[0]*k[0]+v[1]*k[1])/norm
    const end=[b[0]-dot*k[0],b[1]-dot*k[1]]
    const color = (amount)=> {
      const t=sin(angle)*amount
      return `rgb(${Math.round(251-179*t)},${Math.round(253-155*t)},${Math.round(255-80*t)})`
    }
    const values = i%2 ? [0.47,0.64,1] : [.25,.035,0]
    const gid=id+'g'+i
    defs.push(`<linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="${a[0]}" y1="${a[1]}" x2="${end[0]}" y2="${end[1]}">${values.map((u,n)=>`<stop offset="${n/2}" stop-color="${color(u)}"/>`).join('')}</linearGradient>`)
    paths.push(`<polygon points="${[a,b,c,d].join(' ')}" fill="url(#${gid})" stroke="url(#${gid})" stroke-width="1.1"/><path d="M${a} L${b}" stroke="white" stroke-width="1.6"/>`)
  }
  if(marks){
    for(let i=1;i<8;i++) paths.push(`<path d="M${fg(i)} L${bg(i)}" stroke="${i%2?'#153bee':'#ec6428'}" stroke-width="3" stroke-dasharray="${i%2?'16 6 4 6':'9 7'}"/>`)
  }
  return `<svg class="pleat" viewBox="0 0 800 628" aria-hidden="true"><defs>${defs.join('')}</defs>${paths.join('')}</svg>`
}
function profile(a, showAngles=false){
  const d=680/8, x=d*cos(a), h=d*sin(a), radius=Math.min(35,x*.8)
  const y=110+h/2
  const path=Array.from({length:9},(_,i)=>[360+(i-4)*x,y-i%2*h])
  return `<svg viewBox="0 0 720 238" aria-hidden="true"><path d="M20 ${y}H700" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".55" stroke-dasharray="5 7"/>
    <polyline fill="none" stroke="currentColor" stroke-width="6" points="${path.join(' ')}"/>
    ${showAngles ? `<path d="M${360-3*x} ${y-h}V${y}" stroke="#d34219" stroke-width="2.5" stroke-dasharray="4 3" fill="none"/>
      <path d="M${360-4*x} ${y}h${x}" stroke="#ed5422" stroke-width="6" fill="none"/>
      <path d="M${360-4*x+radius} ${y}a${radius} ${radius} 0 0 0 ${radius*(cos(a)-1)} ${-radius*sin(a)}" fill="none" stroke="#ff6736" stroke-width="4"/>
      <text x="${360-4*x+29}" y="${y+24}" fill="#dc4314" font-size="24">θ</text>` : ''}
    <path fill="none" stroke="currentColor" stroke-width="2" d="M${360-4*x} 182v20m0-10h${8*x}m0-10v20"/>
    <text x="360" y="230" fill="currentColor" text-anchor="middle" font-size="26">${length(a)} cm</text>
  </svg>`
}
const range=(en,initial,lo,hi)=>`<div class="fDial"><div><span>${en?'Panel tilt':'紙面傾角'} θ</span><output>${initial}°</output></div><input type="range" min="${lo}" max="${hi}" step="1" value="${initial}" aria-label="${en?'Panel tilt in degrees':'紙面傾角（度）'}"/><div><small data-min>${lo}°</small><small>${hi}°</small></div></div>`
function mountSlider(el){
  const slider=el.querySelector('input')
  const update=()=>{
    const angle=+slider.value
    el.querySelector('output').textContent=angle+'°'
    el.querySelector('.fLength').textContent=length(angle)
    if(el.querySelector('.fModel')) el.querySelector('.fModel').innerHTML=sheet(angle,700,350,17-Math.max(0,angle-58)*.58,45)
    if(el.querySelector('.fProfile')) el.querySelector('.fProfile').innerHTML=profile(angle,true)
    if(el.querySelector('.fUnit')) el.querySelector('.fUnit').textContent=unit(angle)
  }
  slider.addEventListener('input',update)
  return ()=>slider.removeEventListener('input',update)
}
const css=`
.slide.fold{color:#fff;background:#153fe9;font-family:Arial,"Noto Sans TC","Microsoft JhengHei",sans-serif;font-weight:500;overflow:hidden;text-align:left}
.fold .fPage{position:absolute;inset:0;padding:68px 74px;isolation:isolate}
.fold .fLight{background:#edf2ff;color:#0b31ce}
.fold .fPage h1{font-size:136px;line-height:1.08;letter-spacing:-.08em;font-weight:700}
.fold .fPage h2{font-size:58px;letter-spacing:-.045em;line-height:1.19;font-weight:650}
.fold .fPage p{font-size:29px;line-height:1.48;text-wrap:pretty}
.fold .fPage .fTiny{font-size:20px;letter-spacing:.03em;font-weight:500}
.fold .fHero{background:radial-gradient(ellipse 60% 90% at 63% 10%,#3157fa,transparent),#103aec}
.fold .fHero h1{position:absolute;left:68px;top:167px}
.fold .fHero .fLatin{font-size:126px;line-height:.94}
.fold .fHero p{position:absolute;left:74px;bottom:70px;font-size:29px}
.fold .fHero .fSmall{position:absolute;left:76px;top:62px;font-size:20px;letter-spacing:.18em}
.fold .fSculpt{width:785px;position:absolute;left:463px;top:46px;filter:drop-shadow(-9px 40px 22px #061b903b)}
.fold .pleat{display:block;width:100%;overflow:visible}
.fold .fPaper{position:absolute;width:657px;height:279px;left:71px;top:262px;background:white;box-shadow:10px 16px 30px #1a38bd20;display:flex}
.fold .fPaper span{flex:1;border-right:3px dashed #f3733d;color:#1238d4;text-align:center;padding-top:120px;font-size:26px}
.fold .fPaper span:nth-child(odd){border-right-color:#1238d4;border-right-style:dotted}
.fold .fPaper span:last-child{border:none}
.fold .fPaper:after{content:"24 cm";display:block;text-align:center;position:absolute;width:100%;bottom:-70px;border-top:2px solid;padding-top:12px;font-size:24px}
.fold .fSteps{position:absolute;right:70px;top:236px;width:402px}
.fold .fSteps p{margin:0 0 34px}
.fold .fCompare{display:flex;gap:78px;margin-top:24px}
.fold .fCompare>div{width:524px}
.fold .fCompare .pleat{height:350px;filter:drop-shadow(2px 25px 15px #0a299530)}
.fold .fCompare b{font-size:38px;display:block;margin:26px 0 8px}
.fold .fCompare p{font-size:26px}
.fold .fModel{position:absolute;width:753px;left:16px;top:112px;filter:drop-shadow(-6px 29px 20px #02177c40)}
.fold .fRead{position:absolute;right:76px;top:240px;width:399px}
.fold .fRead strong{display:block;font-size:49px;line-height:1.3;font-weight:400;font-variant-numeric:tabular-nums}
.fold .fRead .fLength{font-size:121px;letter-spacing:-.07em;margin-right:15px}
.fold .fDial{width:100%;margin-top:48px;font-size:28px}
.fold .fDial div{display:flex;align-items:baseline;justify-content:space-between}
.fold .fDial output{font-size:43px}
.fold .fDial small{font-size:20px;font-variant-numeric:tabular-nums}
.fold .fDial input{width:100%;height:52px;margin:6px 0 0;cursor:ew-resize;appearance:none;background:transparent;touch-action:none}
.fold .fDial input::-webkit-slider-runnable-track{height:5px;background:currentColor}
.fold .fDial input::-webkit-slider-thumb{appearance:none;width:36px;height:36px;border-radius:50%;border:4px solid white;background:#ff602c;margin-top:-16px;box-shadow:0 2px 5px #0b31ce33}
.fold .fDial input::-moz-range-thumb{width:28px;height:28px;border-radius:50%;border:4px solid white;background:#ff602c}
.fold .fDial input::-moz-range-track{height:5px;background:currentColor}
.fold .fDial input{color:inherit}
.fold .fDial input:focus-visible,.fold button:focus-visible{outline:3px solid currentColor;outline-offset:5px}
.fold .fProfile{position:absolute;left:54px;top:196px;width:738px}
.fold .fTrig{position:absolute;left:74px;top:504px;width:687px}
.fold .fTrig strong{font-size:43px;font-weight:500;display:block;margin-bottom:18px;font-variant-numeric:tabular-nums}
.fold .fQuestion{font-size:180px;line-height:1.15;letter-spacing:-.07em;position:absolute;top:202px;left:64px}
.fold .fAnswers{position:absolute;top:266px;right:70px;display:flex;gap:14px}
.fold .fAnswers button{font:500 32px Arial,sans-serif;border:2px solid currentColor;padding:25px 30px;color:white;background:none;cursor:pointer}
.fold .fAnswers button[aria-pressed=true],.fold .fAnswers button:hover{background:white;color:#143fe9;border-color:white}
.fold .fResponse{position:absolute;top:473px;left:75px;right:80px;border-top:1px solid currentColor;padding-top:30px}
.fold .fLast .pleat{position:absolute;width:810px;left:469px;top:99px;filter:drop-shadow(6px 26px 18px #173ac339)}
.fold .fLast p{margin-top:76px;width:454px}
.fold .fLast p+p{margin-top:32px}
.fold .fLast strong{display:block;font-size:73px;font-weight:500;margin-top:28px;letter-spacing:-.05em}
`
export default {
  id:'fold',title:['摺紙幾何','Paper folds'],category:['互動數學','Interactive geometry'],color:'#153fe9',
  desc:['摺起一張 24 公分的紙，觀察傾角如何改變兩端距離。','Fold a 24 cm sheet and see how the angle changes its span.'],
  css,
  slides:[
    {
      html:en=>`<div class="fPage fHero"><span class="fSmall">${en?'GEOMETRY':'PAPER FOLDS'}</span>
        <h1 class="${en?'fLatin':''}">${en?'Paper<br>folds':'摺紙<br>幾何'}</h1>
        <p>${en?'How far apart are the ends?':'紙摺起來後，兩端相距多遠？'}</p>
        <div class="fSculpt">${sheet(44,878,470,30,45)}</div></div>`,
      note:['請大家拿一張紙，兩手各捏一端。先猜猜看，摺出四座山之後，兩手的距離會剩多少？','Hold a sheet by its ends. How far apart will your hands be once you fold four ridges?'],
      mount(el){
        const stage=el.querySelector('.fSculpt')
        if(!stage||matchMedia('(prefers-reduced-motion: reduce)').matches)return
        let frame,start
        function tick(t){
          start??=t
          const phase=Math.min(1,(t-start)/5000)
          const s=Math.sin(phase*Math.PI)**2
          if(el.isConnected)stage.innerHTML=sheet(44+16*s,878,470,30-11*s,45+6*s)
          if(phase<1 && el.isConnected) frame=requestAnimationFrame(tick)
        }
        frame=requestAnimationFrame(tick)
        return ()=>cancelAnimationFrame(frame)
      }
    },
    {
      html:en=>`<div class="fPage fLight"><h2>${en?'Seven creases make eight equal panels':'七條摺線，把紙分成八等份'}</h2>
        <div class="fPaper">${Array.from({length:8},(_,i)=>`<span>${i+1}</span>`).join('')}</div>
        <div class="fSteps"><p>${en?'Cut a strip 24 cm long. Mark the top and bottom edges every 3 cm.':'剪一張長 24 公分的紙。在上下兩邊每隔 3 公分做一個記號。'}</p>
        <p>${en?'Join each pair of marks. Fold the blue lines into ridges and the orange lines into valleys.':'連起上下對應的記號。藍線摺成山峰，橘線摺成山谷。'}</p></div></div>`,
      note:['請學員用手指由左往右數格子，再數內側的線。為什麼兩個答案差一？','Count the panels, then count the interior lines. Why do the two counts differ by one?'],
      sources:[creases]
    },
    {
      html:en=>`<div class="fPage"><h2>${en?'What does a crease look like from the side?':'從側面看，摺痕朝哪裡？'}</h2>
        <div class="fCompare">${[true,false].map(peak=>`<div>${twoPanels(peak)}
        <b>${peak?(en?'Mountain fold':'山摺'):(en?'Valley fold':'谷摺')}</b>
        <p>${peak?(en?'The crease rises above both edges.':'中間的摺痕比兩邊高。'):(en?'The crease dips below both edges.':'中間的摺痕比兩邊低。')}</p></div>`).join('')}</div></div>`,
      note:['請學員把手中的山摺翻面，看看它變成什麼。回到原來那一面，依序交替摺出四座山峰和三個山谷。','Turn a mountain fold over. What do you see now? Return to the original side and alternate folds to make four peaks and three valleys.'],
      sources:[creases]
    },
    {
      html:en=>`<div class="fPage"><h2>${en?'Drag the slider to fold the paper':'拖動滑桿，讓紙面立起來'}</h2><div class="fModel">${sheet(36,700,350,17,45)}</div>
        <div class="fRead"><p>${en?'Distance between ends':'兩端距離'}</p><strong><span class="fLength">${length(36)}</span>cm</strong>${range(en,36,0,80)}</div></div>`,
      mount:mountSlider,
      note:['把滑桿移到 0°，再慢慢拉到 60°。請大家指出哪個長度始終不變。每格紙面一直是 3 公分，縮短的是它在桌面上的投影。','Start at 0° and move slowly to 60°. Ask which length stays fixed. Each panel still measures 3 cm along the paper, even as its horizontal projection shrinks.'],
      sources:[trig]
    },
    {
      html:en=>`<div class="fPage fLight"><h2>${en?'Each panel spans 3 cos θ centimetres':'每一格的水平寬度是 3 cos θ 公分'}</h2>
        <div class="fProfile">${profile(45,true)}</div><div class="fTrig"><strong>8 × <span class="fUnit">${unit(45)}</span> ≈ <span class="fLength">${length(45)}</span> cm</strong>
        <p>${en?'Multiply one panel’s horizontal span by eight.':'把一格的水平寬度乘以八，就是兩端距離。'}</p></div>
        <div class="fRead"><p>${en?'θ is the angle between a panel and the table. Each panel has the same tilt.':'θ 是每一格紙面與桌面的夾角。這裡每格的傾角都一樣。'}</p>${range(en,45,20,70)}</div></div>`,
      mount:mountSlider,
      note:['想像從第一座山的頂點垂直往下畫線。斜邊長 3 公分，乘上餘弦就得到鄰邊。畫面上的單格及總寬分別由未取整的值計算。','Drop a vertical line from the first peak. The 3 cm panel is the hypotenuse. Its adjacent side is 3 times the cosine. The two displayed lengths round independently.'],
      sources:[trig]
    },
    {
      html:en=>`<div class="fPage"><h2>${en?'How far apart are the ends at 60°?':'每格傾斜 60° 時，兩端相距多遠？'}</h2>
        <div class="fQuestion">60°</div>
        <div class="fAnswers">${[3,12,24].map(v=>`<button type="button" aria-pressed="false" data-v="${v}">${v} cm</button>`).join('')}</div>
        <p class="fResponse" aria-live="polite">${en?'Choose a distance. Each panel is still 3 cm long, and cos 60° = ½.':'請選一個答案。每格紙面長 3 公分，cos 60° 等於一半。'}</p></div>`,
      mount(el,en){
        const buttons=[...el.querySelectorAll('button[data-v]')]
        const choose=event=>{
          const {v}=event.currentTarget.dataset
          const feedback={
            3:['3 公分是一格紙面的長度。每格的水平寬度是 1.5 公分，八格加起來呢？','3 cm is the length of one panel. Each spans 1.5 cm horizontally. How much do eight span?'],
            12:['答對了。每格的水平寬度是 1.5 公分，八格共 12 公分，剛好是原長的一半。','Exactly. Eight spans of 1.5 cm add up to 12 cm, half the original length.'],
            24:['24 公分是把紙攤平時的長度。每格傾斜 60° 後，水平寬度會剩一半。再試一次。','24 cm is the flat length. Tilting each panel to 60° halves its horizontal span. Try again.']
          }
          buttons.forEach(b=>b.setAttribute('aria-pressed',String(event.currentTarget===b)))
          el.querySelector('.fResponse').textContent=feedback[v][+en]
        }
        buttons.forEach(b=>b.addEventListener('click',choose))
        return ()=>buttons.forEach(b=>b.removeEventListener('click',choose))
      },
      note:['先讓每個人獨立選答案，再讓兩人一組用自己的話說明「一半」從哪裡來。','Let everyone vote individually. Then ask pairs to explain where the factor of one half comes from.'],
      sources:[trig]
    },
    {
      html:en=>`<div class="fPage fLight fLast"><h2>${en?'Can you fold the paper to half its length?':'換你動手，把紙摺到原長的一半'}</h2>${sheet(60,878,420,17,49)}
        <p>${en?'Mark two points on the table, 12&nbsp;cm apart. Set one end of the paper on each mark.':'在桌上標出相距 12 公分的兩點，把紙的兩端放在記號上。'}</p>
        <p>${en?'Keep the valleys on the table and the peaks level. What shape do you see under each peak?':'谷底貼桌，山峰一樣高。從側面看，每座山底下是什麼形狀？'}</p><strong>24 cos 60°<br>= 12 cm</strong></div>`,
      note:['確認所有谷底都貼著桌面，而且相鄰谷底等距。每座山的兩腰各 3 公分，底邊長 1.5 × 2，也等於 3 公分，所以是正三角形。','Check that all valleys touch the table and are evenly spaced. Each peak has two 3 cm sides. Its base is twice 1.5 cm, so all three sides are equal.'],
      sources:[trig]
    }
  ]
}
function twoPanels(peak){
  const y=peak?472:234,mid=peak?226:480
  return `<svg class="pleat" viewBox="0 0 800 628" aria-hidden="true">
    <polygon points="88,${y} 362,${mid} 428,${mid-176} 154,${y-176}" fill="${peak?'#fbfdff':'#879fdc'}"/>
    <polygon points="362,${mid} 636,${y} 702,${y-176} 428,${mid-176}" fill="${peak?'#8da6eb':'#fff'}"/>
    <path d="M88 ${y}L362 ${mid}L636 ${y}" stroke="white" stroke-width="4" fill="none"/>
    <path d="M362 ${mid}l66-176" stroke="${peak?'#153bee':'#ec6428'}" stroke-dasharray="10 7" stroke-width="5"/>
  </svg>`
}



