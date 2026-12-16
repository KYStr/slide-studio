
const draft = en => en
  ? 'Our book club meets this Saturday at 2 pm in Room 203. We’ll start with an introduction to the author and then discuss our favorite passages in small groups. We have 20 seats. Please fill out the form on the staff portal by Friday at noon. Bring your book and a pen.'
  : '本週六下午兩點，公司讀書會將在 203 會議室舉行。活動先由主持人介紹作者，再分組討論各自喜歡的段落。這次開放 20 個名額，請在週五中午前到員工入口網站填表報名。參加的同事請記得帶書和筆。'
const heading = en => en ? 'Book club announcement' : '讀書會活動說明'
const improved = en => en ? 'Sign up by noon on Friday' : '週五中午前，報名讀書會'
const page = (title, content, style='') => `<div class="lPage ${style}"><h2>${title}</h2>${content}</div>`
const choices = arr => arr.map((item,i)=>`<button type="button" class="lChoice" aria-pressed="false" data-idx="${i}"><b>${'ABC'[i]}</b>${item}</button>`).join('')
const check = (answers, right) => (el,en) => {
  const buttons = [...el.querySelectorAll('.lChoice')], reply=el.querySelector('.lReply')
  buttons.forEach((btn,i)=>btn.onclick=()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
    reply.textContent=answers[i][en?1:0]
    reply.style.color=i===right?'#173db6':'#ac3018'
  })
  return ()=>buttons.forEach(btn=>btn.onclick=null)
}

const practiceTitles = ['', '']
const prompts = [
 ['只用下方公司公告。分別列出報名期限、活動時間、地點與報名方式，再寫一句招募文案。找不到的資訊請標「待確認」。','Use only the notice below. List the deadline, meeting time, venue and how to sign up. Mark missing facts as unknown. Draft one invitation.'],
 ['請為還沒報名的同事整理一頁大綱。提三個含動作和期限的標題，下方列報名方式和活動資訊。把活動流程留在講稿。','Outline a slide for coworkers who have yet to sign up. Suggest three titles with an action and deadline. Add sign-up and meeting details. Keep the agenda in the script.'],
 ['根據原公告寫兩句口語講稿，先說讀書會做什麼，再邀同事報名。保留報名期限與入口，不新增承諾。','Write two spoken sentences based on the notice. Describe the activity, then invite coworkers to sign up. Include the deadline and sign-up method. Make no new promises.']
]
const promptBox=(n,en)=>`<div class="lAsk"><p>${prompts[n][en?1:0]}</p><button type="button" class="lBtn" data-prompt="${n}">${en?'Copy both':'連同公告複製'}</button></div>`
function mountPrompt(el,en){
 const btn=el.querySelector('.lAsk button'), ask=prompts[+btn.dataset.prompt][en?1:0]+'\n\n'+draft(en)
 btn.onclick=async()=>{
   try{await navigator.clipboard.writeText(ask);btn.textContent=en?'Copied':'已複製'}
   catch{
     const field=document.createElement('textarea')
     field.style.cssText='position:absolute;inset:28px;width:calc(100% - 56px);height:calc(100% - 56px);font:26px/1.45 sans-serif;background:white;color:#111;z-index:10;padding:32px'
     field.readOnly=true;field.value=ask;field.setAttribute('aria-label',en?'Copy text, then press Escape':'複製文字後按 Esc 關閉')
     field.onblur=()=>field.remove();field.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();field.blur();btn.focus()}}
     el.append(field);field.select();field.focus()
   }
 }
 const check=el.querySelector('.lReveal')
 if(check)check.onclick=()=>{el.querySelector('.lError').toggleAttribute('data-revealed');const show=el.querySelector('.lError').hasAttribute('data-revealed');check.textContent=show?(en?'Hide answer':'收起答案'):(en?'Check source':'對照原文');check.setAttribute('aria-expanded',String(show))
   const comment=el.querySelector('.lComment')
   comment.dataset.hint??=comment.textContent
   comment.textContent=show?(en?'“Please fill out the form on the staff portal by Friday at noon.”':'原文「請在週五中午前到員工入口網站填表報名。」'):comment.dataset.hint}
 return ()=>{btn.onclick=null;if(check)check.onclick=null}
}

const lesson = {
 id:'lesson',title:['一頁只講一件事','One idea per slide'],
 category:['簡報教學','Presentation workshop'],
 desc:['用 ChatGPT 查核公告與整理大綱，進 PowerPoint 做出一張能讓同事知道怎麼報名的投影片。','Check an AI draft against a staff notice, then build and rehearse a sign-up slide with ChatGPT and PowerPoint.'],
 color:'#ed361a',
 css:`
 .slide.lesson{background:#f6f3e9;color:#141413;font-family:Arial,"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;letter-spacing:0;line-height:1.3;text-align:left;overflow:hidden}
 .lesson .lPage{position:absolute;inset:0;padding:63px 73px}
 .lesson .lCover{display:flex;flex-direction:column;justify-content:space-between;position:absolute;inset:0;padding:63px 76px 62px;isolation:isolate}
 .lesson .lCover h1{font-size:151px;font-weight:900;letter-spacing:-.067em;line-height:1.07;-webkit-text-stroke:2px}
 .lesson .lCover .lOne{position:absolute;right:86px;top:-14px;font:bold 863px/.85 Arial;letter-spacing:-.01em;transform:scaleX(1.16);transform-origin:right center;color:#ee391c;z-index:-1}
 .lesson .lCover .lRing{position:absolute;top:61px;right:68px;width:432px;height:591px;z-index:-1;transform:rotate(14deg);border:10px solid #234ed9;border-radius:58% 42% 48% 52%/55% 42% 58% 45%}
 .lesson .lRing::after{content:"";position:absolute;inset:-5px 0 1px 5px;border:5px solid #234ed9;border-top-color:transparent;border-radius:55% 45% 50% 50%/57% 46% 54% 43%;transform:rotate(-7deg)}
 .lesson .lCover .lKicker{font-size:26px;font-weight:800;letter-spacing:.04em}
 .lesson .lCover .lSub{font-size:29px;font-weight:700;letter-spacing:-.02em}
 .lesson h2{font-size:60px;line-height:1.2;letter-spacing:-.05em;font-weight:850}
 .lesson .lPrompt{font-size:31px;line-height:1.45;margin-top:23px;letter-spacing:-.015em;max-width:1100px}
 .lesson .lBefore{position:absolute;inset:215px 73px auto;background:white;padding:40px 55px 43px;min-height:344px;box-shadow:0 13px 26px #4129010c}
 .lesson .lBefore h3{font-size:39px;line-height:1.2;text-align:center;margin:0 0 24px}
 .lesson .lBefore p{font-size:30px;line-height:1.68;color:#494842;letter-spacing:.003em}
 .lesson .lComment{font-size:29px;font-weight:700;color:#193dbd;position:absolute;bottom:55px;left:73px;right:73px}
 .lesson .lBtn,.lesson .lChoice{appearance:none;border-radius:0;border:0;padding:0;display:flex;align-items:center;background:transparent;cursor:pointer;color:inherit;font-family:inherit;text-align:left}
 .lesson .lChoice{border-top:2px solid #141413;gap:36px;width:100%;height:102px;font-size:39px;font-weight:700;letter-spacing:-.03em;transition:color .2s,background .2s}
 .lesson .lChoice:last-child{border-bottom:2px solid #141413}
 .lesson .lChoice b{font-size:33px;margin-left:9px;min-width:40px;letter-spacing:0}
 .lesson .lChoice[aria-pressed=true]{color:#fff;background:#193dbd;border-color:#193dbd}
 .lesson .lChoice:hover[aria-pressed=false]{color:#193dbd;background:#153bb90c}
 .lesson .lChoice:focus-visible,.lesson .lBtn:focus-visible{outline:5px dashed #f34c27;outline-offset:3px;z-index:2;position:relative}
 .lesson .lOptions{margin-top:46px}
 .lesson .lReply{position:absolute;left:73px;right:73px;bottom:42px;min-height:88px;font-size:29px;color:#193dbd;line-height:1.47;font-weight:600}
 .lesson .lStep{display:flex;align-items:baseline;gap:38px;margin-top:41px}
 .lesson .lStep span{font-size:28px;font-weight:700;width:156px}
 .lesson .lStep strong{font-size:55px;letter-spacing:-.035em;line-height:1.2;display:inline-block}
 .lesson .lStep del{text-decoration-thickness:5px;text-decoration-color:#e83311;color:#64645e}
 .lesson .lStep em{font-style:normal;color:#193dbd;text-decoration:underline;text-underline-offset:11px;text-decoration-thickness:5px}
 .lesson .lStepFinal{margin-top:50px;align-items:baseline}
 .lesson .lStepFinal strong{font-size:68px;font-weight:900;letter-spacing:-.055em}
 .lesson .lX{position:absolute;inset:0;padding:58px 72px;background:#fff}
 .lesson .lX .lBtn{font-size:27px;font-weight:700;color:white;background:#173db6;position:absolute;right:72px;top:48px;padding:15px 25px;min-height:70px}
 .lesson .lX h2{font-size:30px;letter-spacing:0;margin-top:9px}
 .lesson .lX h3{font-size:78px;letter-spacing:-.06em;line-height:1.17;font-weight:900;position:absolute;left:72px;top:222px;right:50px}
 .lesson .lX p{font-size:39px;font-weight:600;line-height:1.55;position:absolute;top:433px;left:72px;width:1120px}
 .lesson .lX p b{color:#d62f14;display:block;letter-spacing:-.035em;font-size:49px}
 .lesson .lX .lOld h3{font-size:44px;letter-spacing:0;font-weight:700;text-align:center;right:72px;top:197px}
 .lesson .lX .lOld p{top:307px;font-size:32px;font-weight:400;line-height:1.55;color:#494842}
 .lesson .lX>div{position:absolute;inset:0;pointer-events:none}
 .lesson .lX [hidden]{display:none}
 .lesson .lExercise{background:#173db6;color:#fff}
 .lesson .lExercise p{font-size:36px;margin-top:48px;line-height:1.57;max-width:1114px;letter-spacing:-.02em}
 .lesson .lExercise .lTask{position:absolute;bottom:65px;left:73px;right:73px;font-size:31px;font-weight:700}

 .lesson .lBlind{font-size:53px;line-height:1.32;margin-top:48px;max-width:1100px;overflow-wrap:anywhere;color:#ffdf75}
 .lesson .lTry .lBtn{margin-left:auto}
 .lesson .lTry{display:flex;gap:16px;align-items:center;margin-top:24px}
 .lesson .lTry input{font:600 33px/1.2 Arial,"Noto Sans TC","Microsoft JhengHei",sans-serif;background:white;color:#171715;letter-spacing:-.02em;border:0;border-radius:0;height:86px;min-width:0;flex:1;padding:0 20px}
 .lesson .lTry input:focus-visible{outline:4px solid #ffcb41;outline-offset:4px}
 .lesson .lTry .lBtn{height:86px;font-weight:700;font-size:28px;padding:0 24px;justify-content:center;background:#ffd857;color:#171715;min-width:227px}
 .lesson .lTry .lBtn:focus-visible{outline-color:#fff}
 .lesson .lTask [role=status]{display:block}
 .lesson .lFinal{background:#f6f3e9}
 .lesson .lFinal p{font-size:32px;margin-top:28px}
 .lesson .lPoster{background:#e73719;color:white;margin-top:46px;padding:41px 46px 46px}
 .lesson .lPoster strong{font-weight:850;font-size:65px;letter-spacing:-.05em;line-height:1.15}
 .lesson .lPoster p{font-size:37px;margin-top:24px;line-height:1.35}
 .lesson .lFinal .lComment{font-size:28px;bottom:60px}

 .lesson .lAsk{position:relative;margin-top:42px;padding:30px 265px 30px 32px;background:#fff;color:#171715;font-weight:600;min-height:152px;display:flex;align-items:center}
 .lesson .lAsk p{font-size:28px;line-height:1.45}
 .lesson .lAsk .lBtn,.lesson .lReveal{color:white;background:#173db6;padding:16px 20px;font-size:26px;font-weight:700;min-height:68px}
 .lesson .lAsk .lBtn{position:absolute;right:32px;top:50%;transform:translateY(-50%)}
 .lesson .lSample{font-size:36px;line-height:1.46;font-weight:700;margin-top:32px;letter-spacing:-.018em}
 .lesson .lError{max-width:890px}
 .lesson .lSample strong{font-weight:800;color:#173db6}
 .lesson .lExample{font-size:25px;color:#173db6;margin-bottom:12px;display:block}
 .lesson .lSample .lReveal{position:absolute;right:73px;bottom:155px}
 .lesson .lError[data-revealed] del{text-decoration:line-through 5px #df2c11}
 .lesson .lError ins,.lesson .lError:not([data-revealed]) del{text-decoration:none}
 .lesson .lError ins{color:#193dbd;display:none;margin-left:20px}
 .lesson .lError[data-revealed] ins{display:inline}
 .lesson .lSample + .lComment{font-size:26px}
 @keyframes lesson-swipe{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
 @keyframes lesson-up{from{transform:translateY(18px);opacity:.2}to{transform:translateY(0);opacity:1}}
 @media(prefers-reduced-motion:no-preference){.lesson .lRing{animation:lesson-swipe .68s ease-out}.lesson .lX>div:not([hidden]){animation:lesson-up .3s ease-out}.lesson .lStepFinal{animation:lesson-up .38s ease-out}}
 `,
 slides:[
  {
   html:en=>`<div class="lCover"><div class="lKicker">${en?'AI SLIDE WORKSHOP':'AI 簡報實作課'}</div><h1 style="font-size:${en?136:151}px">${en?'One idea<br>per slide':'一頁只講<br>一件事'}</h1><div class="lSub">${en?'A workshop with ChatGPT and PowerPoint':'用 ChatGPT 和 PowerPoint 改寫招募簡報'}</div><span aria-hidden="true" class="lOne">1</span><span aria-hidden="true" class="lRing"></span></div>`,
   note:['請學員想一張自己最近做過的投影片。下課前，每個人都要能把那一頁的目的說成一句話。示範約六分鐘，使用虛構的公司公告。','Ask everyone to picture a recent slide. By the end, each learner should be able to state its purpose in one sentence. Allow six minutes. All office notices are fictional.']
  },
  {
   html:en=>page(en?'What should readers do next?':'看完這張公告，同事要做什麼？',`<p class="lPrompt">${en?'Give yourself five seconds to find the action and its deadline.':'給自己五秒，找出該做的事和截止時間。'}</p><div class="lBefore"><h3>${heading(en)}</h3><p>${draft(en)}</p></div><div class="lComment">${en?'Which did you notice first, the meeting time or the sign-up deadline?':'你先看到的是活動時間，還是報名期限？'}</div>`),
   note:['先讓大家安靜看五秒，再請一位同事回答。若有人回答週六下午兩點，追問那是活動時間，還是報名期限。','After five seconds, take one answer. If someone says Saturday at 2 pm, ask which event happens then.']
  },

  {
   html:en=>page(en?'Check both dates in the AI draft':'用原公告核對 ChatGPT 草稿',`${promptBox(0,en)}<div class="lSample"><span class="lExample">${en?'Practice draft with a deliberate error':'練習用草稿，內含一處錯誤'}</span><div class="lError">${en?'Sign up by <del>Saturday noon</del><ins>Friday noon</ins>.<br>We meet Saturday at 2 pm.':'請在<del>週六中午</del><ins>週五中午</ins>前報名。<br>本週六下午兩點開讀書會。'}</div><button type="button" class="lBtn lReveal" aria-expanded="false">${en?'Check source':'對照原文'}</button></div><div class="lComment" role="status">${en?'Compare each date with its source sentence before using the draft.':'把報名和開會分兩行核對。每個時間都要能在公告中找到原句。'}</div>`),
   note:['複製提示詞和範例公告，貼到 ChatGPT。實際回覆可能不同，這裡刻意放入錯誤讓大家練習。按「對照原文」後，請學員回到上一頁指出原句。','Paste the prompt and sample notice into ChatGPT. Results will vary. This exercise deliberately changes a date. Reveal the correction and ask learners to locate the original phrase on the previous slide.'],
   mount:mountPrompt
  },
  {
   html:en=>page(en?'Ask ChatGPT for a one-slide outline':'請 ChatGPT 依聽眾需求整理大綱',`${promptBox(1,en)}<div class="lSample"><span class="lExample">${en?'One possible outline':'大綱示例，擇一標題'}</span>${en?'<strong>Title</strong>　Sign up for book club by noon on Friday<br><strong>Details</strong>　Staff portal, Saturday at 2 pm, Room 203, 20 seats':'<strong>標題</strong>　週五中午前，報名讀書會<br><strong>說明</strong>　員工入口網站報名，週六下午兩點，203 會議室，限 20 人'}</div><div class="lComment">${en?'If you remove a detail, can someone still decide whether and how to sign up?':'逐句問自己，少了這句，同事還能決定要不要參加、該去哪裡報名嗎？'}</div>`),
   note:['把大綱投影出來。若 AI 多寫了作者介紹或分組流程，請學員判斷哪一段讀者可以等到報名後再看。','Project the outline. If the answer includes an author biography or group instructions, ask which details readers can wait to learn.'],
   mount:mountPrompt
  },
  {
   html:en=>page(en?'What belongs in the headline?':'哪一句最適合當標題？',`<p class="lPrompt">${en?'You want new members to sign up. Choose a headline to see feedback.':'今天的目標是招募新成員。選一個標題，看看它能幫上什麼忙。'}</p><div class="lOptions">${choices(en?['Book club announcement','Sign up for book club by noon on Friday','Bring your book and a pen on Saturday']:['讀書會活動說明','週五中午前，報名讀書會','週六請帶書和筆'])}</div><div class="lReply" role="status">${en?'Choose A, B or C.':'請點選 A、B 或 C。'}</div>`),
   note:['請大家先投票，再點選得票最多的答案。若換成已報名的同事，哪個標題更有用？引導大家發現 C 也有合適的讀者。','Take a vote before clicking. Which option would you send to someone who already signed up? Let learners discover when C would be useful.'],
   mount:check([['A 說明了主題，但同事還得讀內文才知道要報名。再選一次。','A names the topic. Readers still have to hunt for the action. Try again.'],['B 把報名和期限放在一起。想參加的人一眼就知道何時要行動。','B pairs the action with its deadline. Readers know exactly when to act.'],['C 適合提醒已經報名的人。想一想，還沒報名的人需要知道什麼？','C helps confirmed attendees. What do prospective members need first?']],1)
  },
  {
   html:en=>page(en?'Rewrite the title in PowerPoint':'在 PowerPoint 重寫標題',`<div class="lStep" style="margin-top:78px"><span>${en?'Topic':'原標題'}</span><strong><del>${heading(en)}</del></strong></div><div class="lStep"><span>${en?'Action':'加上動作'}</span><strong><em>${en?'Sign up':'報名'}</em>${en?' for book club':'讀書會'}</strong></div><div class="lStep lStepFinal"><span>${en?'Deadline':'補上期限'}</span><strong>${en?'Sign up <em>by noon on Friday</em>':'<em>週五中午前</em>，報名讀書會'}</strong></div><div class="lComment">${en?'Select both text boxes. In the Arrange group, choose Align and then Align Left.':'選取標題與說明文字方塊，在「排列」裡點「對齊」，再選「靠左對齊」。'}</div>`),
   sources:[['Microsoft Support / Align or arrange objects','https://support.microsoft.com/en-us/office/graphics-visuals/align-or-arrange-objects']],
   note:['示範在簡報軟體裡直接改寫標題框。先問「聽眾要做什麼」，再問「晚到什麼時候就來不及」。下一頁會把「讀書會招募」獨立放在上方。多餘的活動流程移到備忘稿或行前信。','Edit the title box live. Ask what readers need to do, then ask how late is too late. The next slide puts “Book club” above the headline. Move the agenda to speaker notes or a welcome email.']
  },
  {
   html:en=>`<div class="lX"><h2>${en?'Book club':'讀書會招募'}</h2><button class="lBtn" type="button">${en?'View original':'看原稿'}</button><div class="lNew"><h3>${improved(en)}</h3><p><b>${en?'Use the sign-up form on the staff portal.':'請到員工入口網站填寫報名表'}</b>${en?'Saturday at 2 pm, Room 203. We have 20 seats.':'週六下午兩點在 203 會議室舉行，限額 20 人。'}</p></div><div class="lOld" hidden><h3>${heading(en)}</h3><p>${draft(en)}</p></div></div>`,
   note:['點右上角來回對照。示範將標題和說明靠左對齊，放大報名期限，僅把報名入口改成強調色。問同事哪些資訊還在，哪些可以等到報名後再說。','Toggle the two versions. Demonstrate left alignment and a larger headline, then apply one accent color to the sign-up instruction. Ask which details can wait until after registration.'],
   mount(el,en){const btn=el.querySelector('.lBtn'),old=el.querySelector('.lOld'),newer=el.querySelector('.lNew')
    btn.onclick=()=>{old.hidden=!old.hidden;newer.hidden=!old.hidden;btn.textContent=old.hidden?(en?'View original':'看原稿'):(en?'View revision':'看改稿')}
    return ()=>btn.onclick=null}
  },

  {
   html:en=>page(en?'Rehearse with a partner':'請 ChatGPT 寫講稿，再找同事試講',`${promptBox(2,en)}<div class="lSample"><span class="lExample">${en?'Sample script':'講稿示例'}</span>${en?'“On Saturday we’ll discuss our favorite passages in small groups. Join us by signing up on the staff portal by noon on Friday.”':'「這週六，我們會分組聊聊書裡最喜歡的段落。想一起讀的同事，記得在週五中午前到員工入口網站報名。」'}</div><div class="lComment">${en?'Hide the slide. Ask your partner where to sign up and when registration closes.':'講完關掉畫面，請搭檔說出報名入口和期限。少答一項，就把那句改短再試。'}</div>`),
   note:['兩人一組試講，聽者不能偷看投影片。若聽者只記得週六，讓講者把報名期限放在句尾，重讀一次。','Work in pairs with the screen hidden. If the listener remembers only Saturday, move the deadline to the end of the sentence and try again.'],
   mount:mountPrompt
  },
  {
   html:en=>page(en?'Try rewriting a room change notice':'換你改稿，新人培訓換教室',`<p>${en?'New hires usually train in Room 101. Our team is fixing the projector there, so this Friday’s session moves to Room 305. We still start at 3 pm. The company turns five this year.':'新人培訓平常在 101 教室上課。因為投影機維修，本週五的課改到 305 教室，下午三點照常開始。今年剛好是公司成立五週年。'}</p><div class="lBlind" hidden></div><div class="lTask"><span role="status">${en?'Write a headline in 30 seconds, then hide the notice.':'限時 30 秒。寫一個標題，讓新人不會走錯教室。'}</span><div class="lTry"><input type="text" maxlength="${en?52:25}" autocomplete="off" aria-label="${en?'Your headline':'練習標題'}" placeholder="${en?'Type your headline':'在這裡寫下你的標題'}"><button type="button" class="lBtn" aria-pressed="false">${en?'Hide notice':'遮住公告'}</button></div></div>`,'lExercise'),
   mount(el,en){
     const input=el.querySelector('.lTry input'),btn=el.querySelector('.lTry button'),notice=el.querySelector('.lExercise p'),task=el.querySelector('.lTask span')
     const original=task.textContent,headline=el.querySelector('.lBlind')
     input.value=practiceTitles[+en]
     input.oninput=()=>{practiceTitles[+en]=input.value;task.textContent=original}
     input.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();input.blur()}else if(e.key==='Enter'&&!e.isComposing){e.preventDefault();btn.click()}e.stopPropagation()}
     btn.onclick=()=>{
       if(!input.value.trim()){task.textContent=en?'Write a headline before hiding the notice.':'請先寫下標題，再遮住公告。';input.focus();return}
       const hide=!notice.hidden
       notice.hidden=hide
       input.hidden=hide
       headline.hidden=!hide
       headline.textContent=hide?input.value.trim():''
       if(hide)btn.focus({preventScroll:true})
       btn.setAttribute('aria-pressed',String(hide))
       btn.textContent=hide?(en?'Show notice':'顯示公告'):(en?'Hide notice':'遮住公告')
       task.textContent=hide?(en?'Ask a partner to name the day and room from your headline.':'只看這一句，請搭檔說出星期幾、哪間教室。'):original
     }
     return ()=>{input.oninput=null;input.onkeydown=null;btn.onclick=null}
   },
   note:['讓學員兩人一組，各自寫一句標題再互換。讀者只看對方的標題，直接說出星期幾、要去哪一間教室。','Allow 30 seconds for writing. In pairs, swap headlines and ask your partner to identify the day and room from the headline alone.']
  },
  {
   html:en=>page(en?'Can you find the right room?':'只讀標題，新人找得到教室嗎？',`<p>${en?'Here is one possible edit.':'其中一種改法'}</p><div class="lPoster"><strong>${en?'Friday training moves to Room 305':'本週五新人培訓改到 305 教室'}</strong><p>${en?'We still start at 3 pm. The projector in Room 101 needs repair.':'下午三點照常開始，原教室 101 正在維修投影機。'}</p></div><div class="lComment">${en?'Cover the details. Can your partner name the day and room?':'遮住內文，請同事說出星期幾和地點。若有人答錯，就再改一次標題。'}</div>`,'lFinal'),
   note:['接受任何能說清楚星期五和 305 教室的版本。五週年消息留給另一張投影片。最後請每人拿出自己的投影片，圈出唯一想讓觀眾記住的那句話。','Accept any version that identifies Friday and Room 305. Save the anniversary for another slide. Close by asking everyone to circle the one sentence they want people to remember on their own slide.']
  }
 ]
}
export default lesson

