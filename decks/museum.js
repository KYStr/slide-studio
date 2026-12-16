const credits = {
  1:['Wsky Ago','a-black-and-white-photo-of-rain-drops-on-a-window-rrd-KVjmlfo'],
  2:['Jorgen Hendriksen','a-black-and-white-photo-of-rain-drops-on-a-window-Em_mcb3Ah5M'],
  3:['Garvit Nama','a-window-with-rain-drops-on-it-OlIkdS2oSGw'],
  5:['Orian Lev Ari','a-blurry-picture-of-a-tree-and-a-bench-in-the-rain-5xtbw-uNSik'],
  6:['Miguel Lindo','ripples-spread-in-a-puddle-on-dark-cobblestones-Cl2TG7m-lvg'],
  7:['Kenny','raindrops-creating-ripples-on-a-wet-asphalt-surface-drpw5QpAeMg']
}
const credit=i=>[[credits[i][0]+' / Unsplash','https://unsplash.com/photos/'+credits[i][1]]]
const photo=(i,alt)=>`<img class="mPhoto" src="assets/museum-${i}.jpg" alt="${alt}">`
const room=(en,n)=>`<div class="mRoom">${en?'Gallery '+n:'第'+['','一','二','三'][n]+'展間'}</div>`
const css=`
@font-face{font-family:RainMincho;src:url("assets/museum-serif.woff2") format('woff2');font-weight:400;font-display:swap}
.slide.museum{background:#e7eae7;color:#263435;font-family:Georgia,"Times New Roman",RainMincho,"Songti TC","PMingLiU",serif;font-weight:400;overflow:hidden;text-align:left}
.museum .mPage{position:absolute;inset:0;isolation:isolate}
.museum .mPage h1,.museum .mPage h2{font:inherit;font-weight:400;text-wrap:balance}
.museum .mPage h2{font-size:61px;line-height:1.2;letter-spacing:.02em}
.museum .mPage p{font-size:28px;line-height:1.68;letter-spacing:.025em;font-weight:400;text-wrap:pretty}
.museum .mPage[lang=en] p{line-height:1.46;letter-spacing:0}
.museum .mPage[lang=en] h2{letter-spacing:-.045em}
.museum .mPhoto{display:block;width:100%;height:100%;object-fit:cover}
.museum .mFront{background:#283641;color:#f0f2ed}
.museum .mFront .mPhoto{position:absolute;inset:0;z-index:-2;object-position:50% 59%}
.museum .mFront:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(26,51,64,.40),rgba(21,37,47,.34) 35%,rgba(13,28,41,.44))}
.museum .mFront .mHeading{position:absolute;top:245px;width:100%;text-align:center;text-shadow:0 3px 15px #0b192b6b}
.museum .mFront h1{font-size:106px;letter-spacing:.24em;padding-left:.24em;line-height:1.27}
.museum .mFront[lang=en] h1{letter-spacing:-.035em;padding:0;font-size:119px}
.museum .mFront p{font-size:32px;letter-spacing:.17em;padding-left:.17em;margin-top:21px;font-style:italic}
.museum .mFront .mTag{position:absolute;bottom:54px;width:100%;text-align:center;font-size:22px;letter-spacing:.17em}
.museum .mRoom{font-size:23px;letter-spacing:.13em;margin-bottom:34px}
.museum .mEntry .mPhoto{position:absolute;left:78px;top:98px;width:515px;height:518px;object-position:20% center;filter:grayscale(.63) saturate(.73)}
.museum .mEntry article{position:absolute;left:680px;top:135px;width:525px}
.museum .mEntry article p{margin-top:40px}
.museum .mAudio .mPhoto{position:absolute;top:0;right:0;width:593px;filter:grayscale(1);object-position:47% 50%}
.museum .mAudio article{position:absolute;top:84px;left:77px;width:527px}
.museum .mAudio p{margin-top:42px}
.museum .mSamples{display:flex;gap:22px;margin-top:56px}
.museum .mPage button{cursor:pointer;background:transparent;color:inherit;font:inherit;font-size:26px;padding:13px 22px;border:1px solid #687070;border-radius:0}
.museum .mPage button:hover{outline:2px solid #25373d;outline-offset:4px}
.museum .mPage button[aria-pressed=true]{color:#f5f4eb;background:#25373d}
.museum .mPage button:focus-visible{outline:3px solid #36747d;outline-offset:4px}
.museum .mAudio .mCaption{margin-top:18px;font-size:22px;line-height:1.5}
.museum .mDark{background:#151e24;color:#e4e6df}
.museum .mDark article{position:absolute;top:155px;left:730px;width:465px}
.museum .mDark article p{margin-top:38px}
.museum .mDark .mCaption{font-size:22px;line-height:1.5;color:#bdcdd0}
.museum .mDark .mPuddle{position:absolute;inset:0 auto 0 0;overflow:hidden;width:641px;cursor:crosshair;background:#273f51;border:0;padding:0;display:block}
.museum .mDark .mPuddle:hover{background:#273f51}
.museum .mPuddle .mPhoto{filter:grayscale(.77);mix-blend-mode:luminosity}
.museum .mPuddle:focus-visible{outline-offset:-6px;outline:3px solid white}
.museum .mRipple{position:absolute;pointer-events:none;border:3px solid #e6ede6;border-radius:50%;width:194px;height:112px;transform:translate(-50%,-50%);animation:museumRip 2.4s ease-out both}
@keyframes museumRip{from{opacity:.88;transform:translate(-50%,-50%) scale(.06)}to{opacity:0;transform:translate(-50%,-50%) scale(2.25);border-width:1px}}
@media(prefers-reduced-motion:reduce){.museum .mRipple{animation:none}}
.museum .mWindow{background:#e0e4e4;color:#1f2f3d;text-align:center;padding-top:98px}
.museum .mWindow .mPhoto{position:absolute;inset:0;z-index:-2;object-position:50% 42%;opacity:.57;filter:grayscale(1)}
.museum .mWindow:before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at center,#edf1f1d6,transparent);z-index:-1}
.museum .mWindow p{width:860px;margin:50px auto;text-wrap:balance}
.museum .mWindow blockquote{font-size:49px;line-height:1.48;letter-spacing:.02em;margin:87px 40px 0}
.museum .mWindow small{display:block;margin-top:22px;font-size:21px;letter-spacing:.075em}
.museum .mReturn .mPhoto{position:absolute;top:70px;right:100px;width:464px;height:580px;filter:grayscale(.98)}
.museum .mReturn article{position:absolute;left:93px;top:139px;width:531px}
.museum .mReturn p{margin-top:39px}
.museum .mPilot{background:#28393f;color:#f2f1eb;padding:85px 93px}
.museum .mPilot h2{margin-bottom:66px}
.museum .mPilot p{display:grid;grid-template-columns:274px auto;align-content:center;border-top:1px solid #8ca0a3;min-height:122px;gap:28px;padding:18px 0}
.museum .mPilot p span:first-child{font-style:italic;letter-spacing:.04em;color:#b5cccd}
`
function listen(el,en){
  const samples=Array.from(el.querySelectorAll('button[data-sample]'))
  const caption=el.querySelector('.mCaption')
  let ctx, end
  function stop(){
    clearTimeout(end)
    if(ctx){ctx.close().catch(()=>{});ctx=undefined}
    samples.forEach(b=>{b.setAttribute('aria-pressed','false');b.textContent=b.textContent.replace('■','▷')})
  }
  const play=async event=>{
    const btn=event.currentTarget
    const tin=btn.dataset.sample==='tin', active=btn.getAttribute('aria-pressed')==='true'
    stop()
    if(active)return
    caption.textContent=tin?(en?'Metal rings briefly after each drop.':'雨滴落在鐵皮上，撞擊後還有一小段餘音。'):(en?'Each drop makes a short, soft tap.':'落在傘布上的雨滴，聲音短而輕。')
    if(!window.AudioContext){caption.textContent=en?'Audio unavailable. Metal rings, fabric makes a short tap.':'聲音無法播放。鐵皮有餘音，傘布短而輕。';return}
    const sound=ctx=new AudioContext()
    btn.setAttribute('aria-pressed','true')
    btn.textContent=btn.textContent.replace('▷','■')
    try{await sound.resume()}catch{if(ctx===sound){stop();caption.textContent=en?'Playback paused. Try again.':'無法播放，請再試一次。'}return}
    if(sound!==ctx)return
    const master=sound.createGain()
    master.gain.value=.26
    master.connect(sound.destination)
    const attack=sound.currentTime+.025
    const buf=sound.createBuffer(1,Math.floor(sound.sampleRate*.12),sound.sampleRate)
    const noise=buf.getChannelData(0)
    for(let i=0;i<noise.length;i++)noise[i]=2*Math.random()-1
    const onsets=[0,.32,.51,.84,1.31,1.71,1.87,1.98,2.47,2.85,3.47,3.81,4.05,4.51]
    onsets.forEach((offset,i)=>{
      const t=attack+offset
      const hit=sound.createBufferSource(),env=sound.createGain(),band=sound.createBiquadFilter()
      hit.buffer=buf
      band.type='bandpass'
      band.frequency.value=(tin?3650:890)+(i%4)*150
      band.Q.value=tin?1.6:.6
      env.gain.setValueAtTime(.8,t)
      env.gain.exponentialRampToValueAtTime(.001,t+.086)
      hit.connect(band).connect(env).connect(master)
      hit.start(t)
      if(tin)for(const [freq,amplitude] of [[1060,.24],[1701,.11],[2476,.056]]){
        const osc=sound.createOscillator(),g=sound.createGain()
        osc.frequency.value=freq+(i%4)*24
        g.gain.setValueAtTime(amplitude,t)
        g.gain.exponentialRampToValueAtTime(.0001,t+.29)
        osc.connect(g).connect(master)
        osc.start(t)
        osc.stop(t+.31)
      }
    })
    end=setTimeout(stop,5100)
  }
  samples.forEach(b=>b.addEventListener('click',play))
  return ()=>{stop();samples.forEach(b=>b.removeEventListener('click',play))}
}
function ripple(el,en){
  let next=.38
  const status=el.querySelector('.mPosition')
  const pane=el.querySelector('.mPuddle')
  const timers=new Set()
  function drop(e){
    const box=pane.getBoundingClientRect()
    const x=e.detail?(e.clientX-box.left)/box.width:next
    next=x<.5?.62:.38
    status.textContent=x<.5?(en?'Ripple on the left':'水紋從左側散開'):(en?'Ripple on the right':'水紋從右側散開')
    const y=e.detail?(e.clientY-box.top)/box.height:.5
    const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
    for(let i=0;i<(reduce?1:3);i++){
      const ring=document.createElement('span')
      ring.className='mRipple'
      ring.style.cssText=`left:${100*x}%;top:${100*y}%;animation-delay:${i*.22}s`
      pane.appendChild(ring)
      const timer=setTimeout(()=>{ring.remove();timers.delete(timer)},reduce?800:2900)
      timers.add(timer)
    }
  }
  pane.addEventListener('click',drop)
  return ()=>{pane.removeEventListener('click',drop);timers.forEach(clearTimeout);pane.querySelectorAll('.mRipple').forEach(r=>r.remove())}
}
const page=(en,cls,content)=>`<div lang="${en?'en':'zh-Hant'}" class="mPage ${cls}">${content}</div>`
export default {
  id:'museum',title:['雨的博物館','Museum of Rain'],category:['策展提案','Exhibition proposal'],color:'#415963',
  desc:['一場虛構展覽，邀請觀眾聽雨、踩出漣漪，寫下想起的地方。','An imagined exhibition where visitors hear rain, make ripples and write about a place they remember.'],
  css, slides:[
    {
      html:en=>page(en,'mFront',`${photo(3,'')}<div class="mHeading"><h1>${en?'Museum of Rain':'雨的博物館'}</h1>
        <p>${en?'A sound and light exhibition':'Museum of Rain'}</p></div>
        <div class="mTag">${en?'Exhibition concept':'聲光展覽構想'}</div>`),
      note:['先留三秒安靜，再問觀眾，上一次被雨困住時，你躲在哪裡？這是一場構想中的展覽，照片是各展間的氛圍參考。','Leave three seconds of silence. Ask where people took shelter the last time rain caught them. The photographs suggest a mood for a proposed exhibition.'],
      sources:credit(3)
    },
    {
      html:en=>page(en,'mEntry',`${photo(5,en?'Rain in front of a garden':'庭園前的細雨')}<article>
        <div class="mRoom">${en?'Entrance':'入口'}</div><h2>${en?'Where does rain take you?':'雨聲讓你想起哪裡？'}</h2>
        <p>${en?'A visitor steps inside and hears rain striking a roof. There is no picture yet.':'觀眾推門進來，先聽見雨打在屋頂上。眼前還沒有畫面。'}</p>
        <p>${en?'We leave the first wall blank so that each visitor can picture a familiar place.':'我們把入口的第一面牆留白，讓每個人先想起自己熟悉的地方。'}</p>
        </article>`),
      note:['邀請大家說出腦中浮現的一個地點。有人想到家裡的陽台，有人想到車站。下一間展室會揭曉聲音的來源。','Collect a few place names. One listener might picture a balcony, another a station. The first gallery reveals what the rain is striking.'],
      sources:credit(5)
    },
    {
      html:en=>page(en,'mAudio',`${photo(1,en?'Raindrops on glass':'玻璃上的雨滴')}<article>${room(en,1)}
        <h2>${en?'Under the eaves':'簷下'}</h2>
        <p>${en?'Two speakers play the same rhythm. Walk from the metal roof to the umbrella and listen for the sound that lingers.':'兩座喇叭播放同一段落雨的節奏。從鐵皮屋簷走到傘下，哪裡的雨聲拖得比較長？'}</p>
        <div class="mSamples"><button type="button" data-sample="tin" aria-pressed="false">▷　${en?'Metal roof':'鐵皮屋簷'}</button>
        <button type="button" data-sample="cloth" aria-pressed="false">▷　${en?'Umbrella':'傘布'}</button></div>
        <p class="mCaption" aria-live="polite">${en?'Play a five-second synthesized sample. Tap again to stop.':'點選試聽五秒合成音效，再按一次可停止。'}</p></article>`),
      mount:listen,
      note:['先播兩段合成音效，請觀眾模仿最後一滴的聲音。正式展出時，會以兩種材質的實地錄音替換，並附上聲音描述。','Play both sketches. Ask visitors to imitate the final drop. For the installation, replace the sketches with field recordings and provide written sound descriptions.'],
      sources:credit(1)
    },
    {
      html:en=>page(en,'mDark',`<button type="button" class="mPuddle" aria-label="${en?'Make ripples':'點出一圈漣漪'}">${photo(6,'')}</button><article>${room(en,2)}
        <h2>${en?'A shallow puddle':'淺水窪'}</h2>
        <p>${en?'A projector casts a pool of light on a dry floor. Every footstep sends a ripple toward the next visitor.':'投影機在乾燥的地面映出一灘水。觀眾每走一步，就有一圈漣漪朝身旁的人散開。'}</p>
        <p class="mCaption">${en?'Tap the photograph in two places. Watch the circles meet.':'在照片上連點兩處，看看兩圈水紋在哪裡相遇。'}</p><div class="mPosition" role="status" style="margin-top:16px;font-size:20px"></div></article>`),
      mount:ripple,
      note:['請兩位觀眾各選一個落點，再依序點擊照片。展場另設手部感應區，坐著也能觸發相同的投影。','Ask two people to choose different points on the picture. The proposed installation also includes a hand sensor so seated visitors can trigger the projection.'],
      sources:credit(6)
    },
    {
      html:en=>page(en,'mWindow',`${photo(2,'')}${room(en,3)}<h2>${en?'A window into the past':'記憶之窗'}</h2>
        <p>${en?'The rain fades. Visitors pick up a translucent card and finish a sentence about a place they remember.':'雨聲慢慢遠去。觀眾拿起一張半透明的卡片，寫下記憶裡的那個地方。'}</p>
        <blockquote>${en?'“When it rains, I’m back at the school gate.”':'「一下雨，我就回到放學時的校門口。」'}</blockquote>
        <small>${en?'Sample card':'示範卡片'}</small>`),
      note:['把「一下雨，我就回到……」交給觀眾續寫。留下一段安靜的時間，也可以只在心裡想。','Offer the prompt “When it rains, I’m back at…” and allow a quiet pause. People can keep their answers to themselves.'],
      sources:credit(2)
    },
    {
      html:en=>page(en,'mReturn',`${photo(7,en?'Two buildings reflected in rainwater':'積水中的建築倒影')}<article><div class="mRoom">${en?'Exit':'出口'}</div>
        <h2>${en?'A wall of places':'一面寫滿地名的牆'}</h2>
        <p>${en?'Visitors can take their cards home or hang them anonymously by the exit.':'觀眾可以帶走自己的卡片，也可以匿名掛在出口的窗邊。'}</p>
        <p>${en?'Light passes through the cards. On the blank wall at the entrance, the first visitors’ words appear.':'光穿過卡片，把字投在入口那面原本空白的牆上。下一位進來的人，會先讀到別人的雨天。'}</p></article>`),
      note:['首批觀眾面對留白。隨著展覽進行，後來的人會看見先前觀眾留下的地名。卡片由本人決定是否展示，展期結束後不留存。','The first visitors see a blank wall. Later visitors encounter names of places left by others. Display is optional, and cards are discarded when the exhibition ends.'],
      sources:credit(7)
    },
    {
      html:en=>page(en,'mPilot',`<div class="mRoom">${en?'Proposed pilot':'試展計畫'}</div>
        <h2>${en?'Can visitors find the puddle on their own?':'觀眾能自己找到水窪嗎？'}</h2>
        <p><span>${en?'Set up':'搭建'}</span><span>${en?'Test one corner with two speakers and a projected puddle.':'用兩座喇叭和一台投影機，在轉角搭出簷下與水窪。'}</span></p>
        <p><span>${en?'Observe':'觀察'}</span><span>${en?'Invite six visitors in one at a time. Note where they stop and whether they find the puddle on their own.':'邀請六位觀眾逐一入場，記下他們在哪裡停步、能否自行找到水窪。'}</span></p>
        <p><span>${en?'Adjust':'調整'}</span><span>${en?'If people miss the turn, move the light closer and repeat the walk with new visitors.':'若有人錯過轉角，把投影光往入口移，再邀請新觀眾試走。'}</span></p>`),
      note:['請策展團隊決定是否先借用場地進行這項小規模測試。六人是試展規劃的人數，目的在找出動線問題。正式展場另備視覺指引。','Ask the team to reserve a corner for a small pilot. Six is the proposed group size for finding navigation issues. The full exhibition will also have visual directions.']
    }
  ]
}


