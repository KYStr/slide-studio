
const study=[['Friberg & Sundström (1997), Preferred swing ratio in jazz as a function of tempo','https://kth.diva-portal.org/smash/get/diva2%3A1246291/DATASET01.pdf']]
const theory=[['Berklee / Swing eighth notes and straight eighth notes','https://www.youtube.com/watch?v=xYWIRQ8mkfI'],['Berklee Online / Talking about grooves','https://online.berklee.edu/takenote/singers-heres-how-to-talk-to-your-band-about-grooves/']]
const record=[['Brett Jordan / Unsplash','https://unsplash.com/photos/black-vinyl-record-on-white-background-aZVuQWEtX5Y']]
const disc=(label='A')=>`<div class="jRecord" aria-hidden="true"><img src="assets/jazz-vinyl.webp" alt=""><span>${label}</span></div>`
const play=(label,rhythm)=>`<button type="button" class="jPlay" data-rhythm="${rhythm}" aria-pressed="false">${label}</button>`
const measure=(subdivision)=>`<div class="jMeasure" data-visual style="--sub:${subdivision*100}%">${[1,2,3,4].map((n,i)=>`<div><b data-tone="${2*i}">${n}</b>${subdivision?`<i data-tone="${2*i+1}">&amp;</i>`:''}</div>`).join('')}<div class="jCursor"></div></div>`
const page=(title,sub,body,bottom)=>`<div class="jBody"><h2>${title}</h2><p>${sub}</p>${body}<div class="jBottom">${bottom}</div><span class="jError" role="status"></span></div>`

// Short synthetic notes. Intervals are scheduled against the audio clock.
// The display reads from that same clock, so a slow frame cannot alter the music.
function tone(ctx,t,pitch,len,level,timbre='sine'){
  const amp=ctx.createGain(),osc=ctx.createOscillator()
  osc.type=timbre
  osc.frequency.value=440*Math.pow(2,(pitch-69)/12)
  amp.gain.setValueAtTime(.0001,t)
  amp.gain.exponentialRampToValueAtTime(level,t+.008)
  amp.gain.exponentialRampToValueAtTime(.0001,t+len)
  osc.connect(amp).connect(ctx.destination)
  osc.start(t)
  osc.stop(t+len+.012)
}
function phrase(ctx,start,beat,part,feel,band=false){
  const bass=[45,48,50,54,43,47,50,52]
  const solo=[72,76,79,81,78,74,72,69,71,74,76,79,78,74,71,69]
  const chord=[[55,60,64,71],[54,60,64,71],[55,59,64,69],[55,59,64,69]]
  const t=start+beat*.6
  const k=beat%8
  tone(ctx,t,bass[k],.55,.23,'triangle')
  tone(ctx,t,bass[k]+12,.35,.055)
  if(band&&!(k%2))chord[k/2].forEach(pitch=>tone(ctx,t,pitch,.8,.045))
  if(feel===0)return
  for(const [i,x] of [[0,0],[1,part]]){
    const when=t+x*.6
    const p=band?solo[k*2+i]:76
    tone(ctx,when,p,.28,i?.112:.14)
    tone(ctx,when,p+12,.15,.034)
    tone(ctx,when,p+19,.067,.017)
  }
}
function mount(el,en){
  const players=[...el.querySelectorAll('.jPlay')],steps=[...el.querySelectorAll('[data-tone]')]
  const cursor=el.querySelector('.jCursor'),range=el.querySelector('input')
  const heard=new Set()
  let attempts=0
  const shuffled=Math.random()<.5?'a':'b'
  const guess=[...el.querySelectorAll('[data-answer]')]
  let ctx=null,current=null,frame=0,seq=0
  const stop=()=>{
    ++seq
    if(ctx&&ctx.state!=='closed')ctx.close().catch(()=>{})
    ctx=null
    cancelAnimationFrame(frame)
    if(current){current.textContent=current.dataset.original;current.setAttribute('aria-pressed','false');current=null}
    steps.forEach(t=>t.classList.remove('jOn'))
    if(cursor)cursor.style.visibility='hidden'
  }
  const fire=async btn=>{
    const again=btn===current
    stop()
    if(again)return
    const token=seq,kind=btn.dataset.rhythm
    const swing=kind==='swing'||kind===shuffled||kind==='band'
    const ratio=kind==='live'?+range.value/100:swing?2/3:.5
    current=btn
    btn.dataset.original=btn.textContent
    btn.textContent=(en?'Stop':'停止')+(guess.length?' '+kind.toUpperCase():'')
    btn.setAttribute('aria-pressed','true')
    try{
      const API=window.AudioContext||window.webkitAudioContext
      ctx=new API()
      if(ctx.state==='suspended')await ctx.resume()
      if(seq!==token)return
      const start=ctx.currentTime+.045,count=kind==='band'?16:8
      for(let b=0;b<count;b++)phrase(ctx,start,b,ratio,kind==='pulse'?0:1,kind==='band')
      const tick=()=>{
        if(seq!==token||!ctx)return
        if(!el.isConnected){stop();return}
        const b=(ctx.currentTime-start)/.6
        if(b>=1&&guess.length&&!heard.has(kind)){
          heard.add(kind)
          const feedback=el.querySelector('.jFeedback')
          if(!attempts)feedback.textContent=heard.size===2?(en?'Compare the gaps. Which offbeat is later?':'比較兩段的間隔。哪段的第二個音比較晚？'):(en?'Now listen to ':'接著請聽 ')+(kind==='a'?'B':'A')
        }
        if(b>=count){stop();return}
        if(b>=0){
          const index=Math.floor(b%4)*2+(kind!=='pulse'&&b%1>=ratio?1:0)
          steps.forEach(t=>t.classList.toggle('jOn',+t.dataset.tone===index))
          if(cursor){cursor.style.visibility='visible';cursor.style.left=(b%4)*25+'%'}
        }
        frame=requestAnimationFrame(tick)
      }
      tick()
    }catch{
      if(token!==seq)return
      stop()
      el.querySelector('.jError').textContent=en?'Audio unavailable. Try a different browser.':'無法播放，請換瀏覽器試聽。'
    }
  }
  players.forEach(btn=>btn.onclick=()=>fire(btn))
  if(range)range.oninput=()=>{
    stop()
    el.querySelector('.jMeasure').style.setProperty('--sub',range.value+'%')
    el.querySelector('.jRead').textContent=range.value+'%'
  }
  guess.forEach(btn=>btn.onclick=()=>{
    const yes=btn.dataset.answer===shuffled
    const answer=shuffled.toUpperCase()
    const reply=el.querySelector('.jFeedback')
    if(heard.size<2){
      const missing=['a','b'].filter(k=>!heard.has(k)).map(k=>k.toUpperCase()).join(en?' and ':' 和 ')
      reply.textContent=en?'Listen to one full beat of '+missing+' first.':'請先聽完 '+missing+' 的第一拍，再作答。'
      return
    }
    attempts++
    if(!yes&&attempts===1){
      reply.textContent=en?'Replay both. Which high note falls closer to the next bass note?':'再聽一次。哪一段的第二個高音，離下一個低音更近？'
      return
    }
    reply.textContent=en?(yes?'Correct. ':'Listen again. ')+answer+' plays its second note two thirds into each beat.':(yes?'答對了。':'再聽一次。')+answer+' 的第二個音落在這一拍走到三分之二時。'
  })
  const hidden=()=>{if(document.hidden)stop()}
  document.addEventListener('visibilitychange',hidden)
  return ()=>{stop();players.concat(guess).forEach(btn=>btn.onclick=null);if(range)range.oninput=null;document.removeEventListener('visibilitychange',hidden)}
}
export default {
 id:'jazz',title:['聽見搖擺','Hearing swing'],category:['音樂聽辨','Ear training'],
 desc:['同樣每分鐘 100 拍，第二個音晚一點會怎樣？拖動拍點，試聽原創樂句，再做一次盲聽。','At 100 beats per minute, what changes when the second note lands later? Move the offbeat, hear an original riff and take a listening test.'],
 color:'#2145f2',
 css:`
 .slide.jazz{background:#091947;color:#f1f5ff;line-height:1.25;font-family:Arial,"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;text-align:left;overflow:hidden;letter-spacing:0;--jlime:#d9ff48}
 .jazz .jCover{position:absolute;inset:0;background:#2346ee;isolation:isolate;padding:59px 71px 66px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
 .jazz .jCover h1{position:relative;left:-12px;line-height:.86;font:italic 900 205px/.86 "Arial Black",Arial,sans-serif;letter-spacing:-.076em;transform:skewX(-5deg) scaleY(1.39);transform-origin:left center;color:var(--jlime);-webkit-text-stroke:5px}
 .jazz .jCover p{font-weight:800;font-size:61px;letter-spacing:-.05em}
 .jazz .jCover small{font-size:27px;font-weight:700;letter-spacing:.07em}
 .jazz .jRecord{position:absolute;right:-217px;top:-103px;width:872px;height:872px;isolation:isolate;z-index:-1;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center;background:#050b1b}
 .jazz .jRecord img{position:absolute;inset:-6%;width:112%;height:112%;mix-blend-mode:screen;object-fit:cover;filter:contrast(1.05) brightness(1.3)}
 .jazz .jRecord span{isolation:isolate;background:var(--jlime);width:50%;height:50%;border-radius:100%;color:#0e225c;font:bold italic 54px/1 Arial;display:flex;align-items:center;justify-content:center;padding-bottom:20%;position:relative}
 .jazz .jRecord span::after{content:"";position:absolute;top:48%;width:4%;height:4%;border-radius:50%;background:#060a14}
 .jazz .jBody{position:absolute;inset:0;padding:65px 78px;isolation:isolate}
 .jazz .jBody h2{font-size:62px;font-weight:900;line-height:1.2;letter-spacing:-.046em}
 .jazz .jBody>p{font-size:32px;line-height:1.43;margin-top:23px;letter-spacing:-.012em;color:#c4d5ff}
 .jazz .jMeasure{width:1088px;display:grid;grid-template-columns:repeat(4,1fr);position:absolute;top:267px;left:96px;height:162px;background:#163482}
 .jazz .jMeasure>div:not(.jCursor){border-left:2px solid #8dacff;position:relative}
 .jazz .jMeasure b{font-size:112px;letter-spacing:-.09em;line-height:1;position:absolute;bottom:25px;left:18px;font-weight:800;color:#fff}
 .jazz .jMeasure i{font-size:62px;font-style:italic;position:absolute;bottom:27px;left:var(--sub);padding-left:8px;border-left:2px dotted var(--jlime);color:var(--jlime)}
 .jazz .jMeasure .jOn{color:#081c51;background:#dbff4a}
 .jazz .jCursor{height:calc(100% + 40px);top:-20px;width:4px;background:#fff;position:absolute;visibility:hidden}
 .jazz .jBottom{display:flex;align-items:center;gap:36px;position:absolute;left:78px;right:78px;bottom:70px}
 .jazz .jBottom span{font-size:27px;line-height:1.38;font-weight:500;color:#e3ebff}
 .jazz button{display:flex;justify-content:center;align-items:center;width:268px;height:91px;font-family:inherit;font-size:32px;font-weight:800;background:var(--jlime);color:#061746;border:0;border-radius:0;cursor:pointer;flex-shrink:0}
 .jazz button:hover{background:white;color:#001546}
 .jazz button:focus-visible,.jazz input:focus-visible{outline:4px solid #fff;outline-offset:6px}
 .jazz .jPlay::before{content:"";width:0;height:0;margin-right:18px;border-top:13px solid transparent;border-bottom:13px solid transparent;border-left:21px solid currentColor}
 .jazz .jPlay[aria-pressed=true]::before{border:0;background:currentColor;width:23px;height:23px}
 .jazz .jError{position:absolute;bottom:21px;font-size:23px;left:78px}
 .jazz .jFader{display:flex;align-items:center;gap:19px;width:800px}
 .jazz .jFader input{width:540px;height:54px;cursor:pointer;accent-color:var(--jlime);touch-action:pan-y}
 .jazz .jFader .jRead{font-size:55px;color:var(--jlime);letter-spacing:-.045em;font-weight:800}
 .jazz .jBlind{display:grid;grid-template-columns:1fr 1fr;gap:29px;margin-top:72px}
 .jazz .jBlind button{width:100%;height:149px;font-size:69px}
 .jazz .jBlind button[data-answer]{height:84px;background:transparent;color:#fff;border:2px solid #97acff;font-size:31px}
 .jazz .jBlind button[data-answer]:hover{color:var(--jlime);border-color:var(--jlime)}
 .jazz .jFeedback{font-size:32px;line-height:1.4;font-weight:700;color:var(--jlime)}
 .jazz .jLast{position:absolute;inset:0;isolation:isolate;background:#2445ec}
 .jazz .jLast .jRecord{right:-179px;top:6px;width:729px;height:729px}
 .jazz .jLast .jBody{width:855px}
 .jazz .jLast h2{font-size:67px;margin-top:31px}
 .jazz .jLast .jBody p{margin-top:57px;color:white;font-size:36px;line-height:1.5;max-width:620px}
 .jazz .jLast .jBottom{bottom:102px}
 @keyframes jazzSpin{to{transform:rotate(360deg)}}
 @media(prefers-reduced-motion:no-preference){.jazz .jRecord{animation:jazzSpin 22s linear infinite}}
 @media(prefers-reduced-motion:reduce){.jazz .jCursor{display:none}}
 `,
 slides:[
  {
   html:en=>`<div class="jCover">${disc()}<small>${en?'JAZZ LISTENING SESSION':'爵士節奏聽辨課'}　/　100 BPM</small><h1>SWING</h1><p>${en?'Hearing swing':'聽見搖擺'}</p></div>`,
   note:['請大家把手放在膝上。下一頁開始可以按鍵試聽。整堂課使用同一個速度，聲音由瀏覽器即時合成。','Rest a hand on your knee. The next slide starts the listening exercises. Every example uses the same tempo and an original, browser-generated arrangement.'],
   sources:record
  },
  {
   html:en=>page(en?'Tap along with the bass':'先跟著低音打拍子',en?'Tap once for each low note. Four beats make one bar in this exercise.':'每聽到一個低音，就用手拍一下膝蓋。這裡每四拍是一小節。',measure(0),play(en?'Play bass':'播放低音','pulse')+`<span>${en?'At 100 beats per minute, a beat lasts 0.6 seconds.':'每分鐘 100 拍，兩次拍膝蓋相隔 0.6 秒。'}</span>`),
   note:['先念一、二、三、四，再按播放。兩小節後音樂會停，請大家試著靠自己繼續數四拍。','Count to four before starting the loop. After two bars the audio stops. Ask learners to continue tapping for another four beats.'],
   mount
  },
  {
   html:en=>page(en?'Split each beat in half':'把一拍平分成兩個八分音符',en?'Count “one and two and.” The high notes land at equal intervals.':'高音在數字和「&」各響一次。試著唸「一、和、二、和」，每個音間隔一樣長。',measure(.5),play(en?'Straight':'聽平分節奏','straight')+`<span>${en?'The second note starts 0.3 seconds into each beat.':'每拍的第二個音在 0.3 秒時進來。'}</span>`),
   note:['請一半的人輕拍數字，另一半唸出「和」。留意兩組人的聲音交錯得是否平均。','Have half the group tap on the numbers while the others say “and.” Listen for even spacing between the two groups.'],
   sources:theory,mount
  },
  {
   html:en=>page(en?'Delay the second note':'讓第二個音晚一點進來',en?'Keep the bass steady. This time the second note falls two thirds of the way through each beat.':'低音維持原速。每一拍走到三分之二時，再唱出「和」。',measure(2/3),play(en?'Swing':'聽搖擺節奏','swing')+`<span>${en?'Each beat now has a 0.4-second gap followed by a 0.2-second gap.':'兩次高音之間先等 0.4 秒，再等 0.2 秒就到下一拍。'}</span>`),
   note:['用相同速度交替播放前後兩頁。請大家用口語形容差異。這裡的二比一是練習用的比例，實際演奏可以不同。','Alternate between this example and the last one at the same tempo. Ask for a description in everyday language. Two to one is a practice ratio and performers vary it.'],
   sources:theory.concat(study),mount
  },
  {
   html:en=>page(en?'How late should the offbeat fall?':'第二個音可以再晚多少？',en?'Move the slider, then press play. The percentage shows how much of each beat passes before the second note.':'先拖滑桿，再按試聽。百分比代表一拍走了多少，第二個音才響起。',measure(.6),play(en?'Listen':'試聽','live')+`<label class="jFader"><span data-visual>50%</span><input type="range" aria-label="${en?'Offbeat position as a percentage of one beat':'第二個音在一拍內的位置百分比'}" min="50" max="75" step="1" value="60"><span data-visual>75%</span><span aria-live="polite" class="jRead">60%</span></label>`),
   note:['分別聽 50%、60% 和 75%，請學員描述最喜歡哪個位置。Friberg 與 Sundström 分析四位爵士鼓手的錄音，發現長短比例會隨曲速與演奏者而變。','Compare 50%, 60% and 75%. Ask which feels best. Friberg and Sundström studied recordings of four jazz drummers and found variation across tempos and performers.'],
   sources:study,mount
  },
  {
   html:en=>page(en?'Which take has the later offbeat?':'哪段的第二個音比較晚？',en?'Play both takes. Keep tapping the bass and listen for the higher notes.':'先後播放 A 和 B。手跟著低音打拍子，耳朵聽高音落在哪裡。',`<div class="jBlind">${play('A','a')}${play('B','b')}<button type="button" data-answer="a">${en?'Choose A':'選 A'}</button><button type="button" data-answer="b">${en?'Choose B':'選 B'}</button></div>`,`<div class="jFeedback" role="status">${en?'Choose a take after listening.':'聽完再選答案。'}</div>`),
   note:['每次重新進入這頁都隨機安排兩段的順序。若選錯，讓學員只聽高音和下一個低音之間的空隙，較短的那段就是答案。','The order changes at random when you open this page. If learners need a hint, ask which second note lands closer to the next bass note.'],
   mount
  },
  {
   html:en=>`<div class="jLast">${disc('B')}${page(en?'Play with the trio':'和三重奏合拍',en?'Tap with the bass for two bars. Keep tapping for two more bars and sing “and” between beats.':'前兩小節，跟著低音拍膝蓋。後兩小節，手繼續打拍子，嘴巴跟著旋律唱出拍子之間的「和」。','',play(en?'Play trio':'播放合奏','band')+`<span>${en?'Four bars at 100 BPM':'四小節，速度 100 BPM'}</span>`)}</div>`,
   note:['這段原創旋律加入和弦伴奏。重播時，請學員換個角色，用手只拍第二個音。最後關掉聲音，試著互相示範平分與搖擺的差別。','The original melody now has chord accompaniment. On the second pass tap only the offbeats. Turn off the sound and demonstrate straight and swung timing to a partner.'],
   sources:record,mount
  }
 ]
}
