const institute='https://www.tbrs.gov.tw/ws.php?id='
const flavor=['農業部茶改場 / Taiwan Tea Flavor Wheels',institute+'4487']
const method=['農業部茶改場 / Sensory evaluation',institute+'4824']
const baozhong=['農業部茶改場 / Wenshan Baozhong',institute+'3781']
const beauty=['農業部茶改場 / Oriental Beauty',institute+'3787']
const license=(ver,sa=true)=>['CC BY'+(sa?'-SA':'')+' '+ver+' / resized, cropped for display','https://creativecommons.org/licenses/by'+(sa?'-sa':'')+'/'+ver+'/']
const field=[['陳思妤 / 竹山八卦茶園','https://commons.wikimedia.org/wiki/File:%E7%AB%B9%E5%B1%B1%E5%85%AB%E5%8D%A6%E8%8C%B6%E5%9C%92.tif'],license('4.0',false)]
const hills=[['Bernard Gagnon / Tea plantation, Pinglin','https://commons.wikimedia.org/wiki/File:Tea_plantation,_Pinglin.jpg'],license('3.0')]
const cup=[['Pancrat / Thé baozhong feuilles infusion','https://commons.wikimedia.org/wiki/File:Th%C3%A9_baozhong_feuilles_infusion.jpg'],license('3.0')]
const leaf=[['TeaShop.by / Dongfang Meiren','https://commons.wikimedia.org/wiki/File:Dun-fan-mey-zhen-teashopby.jpg'],license('4.0')]
const shot=(photo,alt,style='')=>`<img class="te-photo" src="assets/tea-${photo}.webp" alt="${alt}" style="${style}">`
const row=(label,value)=>`<div class="te-row"><span>${label}</span><strong>${value}</strong></div>`
const side=(kicker,title,body,extra='',style='')=>`<div class="te-side" style="${style}"><div class="te-top">${kicker}</div><h2>${title}</h2><p>${body}</p>${extra}</div>`
const types=[
 [['淡黃帶綠','Pale yellow-green'],['橙紅','Amber-red'],['金黃','Gold']],
 [['白花','White blossoms'],['蜂蜜','Honey'],['熟果','Ripe fruit'],['青草','Fresh grass']],
 [['滑順','Silky'],['醇厚','Full-bodied'],['微澀','Slightly drying']]
]
const groups=[['水色','Color'],['香氣','Aroma'],['口感','Texture']]
const card=(en,choices)=>choices.every(x=>x!==null)
 ? (en?`The tea is ${types[0][choices[0]][1].toLowerCase()}. It smells of ${types[1][choices[1]][1].toLowerCase()} and feels ${types[2][choices[2]][1].toLowerCase()}.`:`茶湯${types[0][choices[0]][0]}，聞起來像${types[1][choices[1]][0]}，入口${types[2][choices[2]][0]}。`)
 : (en?'Choose one detail in each row to write a tasting note.':'每行選一個詞，組成一句品飲筆記。')
export default {
 id:'tea',title:['一盞臺灣茶','A Cup of Taiwanese Tea'],category:['感官品評課','Sensory workshop'],
 desc:['把文山包種與東方美人放在一起品飲，練習用自己的話寫下茶湯的顏色、香氣與口感。','Taste Wenshan Baozhong alongside Oriental Beauty, then compose a note about color, aroma and texture.'],
 color:'#455d38',
 css:`
@font-face{font-family:Teahouse;src:url("assets/tea-serif.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}
.slide.tea{background:#f6f3e9;color:#203f34;font:400 27px/1.68 Georgia,Teahouse,"Songti TC","PMingLiU",serif;letter-spacing:normal;overflow:hidden;text-align:left}
.tea h1,.tea h2{color:#17392c;font-weight:400;line-height:1.32;letter-spacing:.045em;font-family:inherit}
.tea h1{font-size:88px}
.tea h2{font-size:53px}
.tea p{font-size:26px;line-height:1.75;color:#324e43;text-wrap:pretty}
.tea .te-photo{display:block;position:absolute;top:0;left:0;width:760px;height:720px;object-fit:cover}
.tea .te-side{position:absolute;top:0;bottom:0;left:77px;width:480px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:31px}
.tea .te-top{font-size:21px;letter-spacing:.1em;color:#90482b}
.tea .te-notes{font-size:22px;color:#58675e;line-height:1.6}
.tea .te-row{display:flex;align-items:center;justify-content:space-between;gap:25px;line-height:1.45;border-top:1px solid #a7b0a3;padding:19px 0;font-size:24px}
.tea .te-row strong{font-weight:400;letter-spacing:.01em;font-size:29px}
.tea .te-center{position:absolute;inset:65px 88px;text-align:center}
.tea .te-choice{font:inherit;background:transparent;border:0;padding:5px 15px;cursor:pointer;color:#314e42;font-size:25px;line-height:1.55;letter-spacing:0;border-bottom:1px solid transparent}
.tea .te-choice:hover,.tea .te-choice:focus-visible{border-color:currentColor;color:#983817}
.tea .te-choice[aria-pressed=true]{background:#244637;color:#fff}
.tea .te-group{width:100%;display:flex;align-items:center;gap:24px;padding:16px 0;border-top:1px solid #9eaa9c}
.tea .te-group>span{width:151px;text-align:left;color:#994d30;font-size:24px}
.tea .te-tip{visibility:hidden;opacity:0;transition:opacity 550ms ease}
.tea .te-tip.te-open{visibility:visible;opacity:1}
@media(prefers-reduced-motion:reduce){.tea .te-tip{transition:none}}
`,
 slides:[
 {
  html:en=>`${shot('zhushan',en?'Spring harvest in Zhushan, Nantou':'南投竹山八卦茶園春茶採收','width:776px;filter:saturate(.64) contrast(.92)')}${en?`<div style="position:absolute;left:836px;top:170px;width:411px"><h1 style="font-size:73px;line-height:1.19;letter-spacing:-.025em">A Cup of<br>Taiwanese<br>Tea</h1><p style="margin-top:44px;font-size:25px;color:#915036">A guided tasting</p></div>`:`<div style="position:absolute;inset:0 0 0 776px;display:flex;align-items:center;justify-content:center;gap:40px"><p style="writing-mode:vertical-rl;letter-spacing:.26em;color:#965339;font-size:27px">茶湯的感官品評課</p><h1 style="writing-mode:vertical-rl;letter-spacing:.15em;font-size:96px">一盞臺灣茶</h1></div>`}`,
  note:['先請學員回想最近一次喝茶的經驗。假如不能用「好喝」，會想用什麼詞讓隔壁的人知道杯裡的味道？要把這堂課做成 AI 簡報，可請 AI 將茶改場的風味資料改寫成一題盲飲測驗，學員再檢查題目是否洩漏答案。封面為陳思妤拍攝的竹山茶園，畫面裁切並降低飽和度。','Ask the group to describe a recent cup without using the word “good.” For an AI workshop, turn the official flavor profiles into a blind tasting question with AI. Ask students to check whether its phrasing gives away the answer. The cover shows a harvest in Zhushan, photographed by 陳思妤. The image is cropped and slightly desaturated.'],sources:[flavor,...field]
 },
 {
  html:en=>`${shot('pinglin',en?'Tea fields in Pinglin':'新北市坪林茶園','width:614px;object-position:25% center')}${side(en?'Tasting setup':'開湯之前',en?'Two cups, two teas':'先備好兩只審茶杯',en?'Label the cups A and B. Weigh 3 g of each tea, fill both tasting cups with boiling water and cover.':'替審茶杯標上甲、乙，每杯秤入三公克茶葉。注入沸水至滿杯，蓋上杯蓋，分別計時。',`<div style="width:100%">${row(en?'A　Wenshan Baozhong':'甲　文山包種茶',en?'5 min':'五分鐘')}${row(en?'B　Oriental Beauty':'乙　東方美人茶',en?'5 min 30 s':'五分半鐘')}</div><div class="te-notes">${en?'Pour each tea into its own bowl. Keep the wet leaves in the cups.':'計時結束，各自倒入審茶碗，葉底留在杯裡。'}</div>`,'left:684px;width:524px;gap:23px')}`,
  note:['這裡採茶改場的感官品評方式。文山包種是條形茶，東方美人又稱白毫烏龍，兩者使用不同的品評浸泡時間。這堂課只比較兩份樣品。','These timings follow the Taiwan Tea and Beverage Research Station’s evaluation procedure for strip-shaped tea and white-tip oolong. The class compares only the two samples in front of us.'],sources:[method,baozhong,beauty,...hills]
 },
 {
  html:en=>`${side(en?'Cup A':'甲盞',en?'Wenshan Baozhong':'文山包種茶',en?'Look at the tea against white porcelain. Is there a hint of green in the yellow? Smell the wet leaves and try to name a flower they bring to mind.':'把茶碗放在白色桌面上。茶湯的黃色裡，有沒有一點綠？再聞杯裡的葉底，想想它像哪一種花。',`<div class="te-notes">${en?'Take a small sip. Notice how smoothly it moves across your tongue.':'小口啜飲，感受茶湯滑過舌面的觸感。'}</div>`,'width:470px')}${shot('baozhong',en?'Baozhong tea before and after brewing, with a cup of tea':'包種茶的乾茶、葉底與茶湯','left:601px;top:55px;width:637px;height:610px;object-fit:contain')}`,
  note:['請大家分開描述水色、香氣與口感。茶改場以花香與滑潤描述這款茶，若學員聯想到別的東西，也請他說出對照物。','Ask for separate observations about color, aroma and texture. The published profile mentions flowers and smoothness. Welcome a different impression if the student can name a reference.'],sources:[baozhong,flavor,...cup]
 },
 {
  html:en=>`${shot('meiren',en?'Dry Oriental Beauty leaves':'東方美人茶的乾茶','width:627px;left:38px;object-fit:contain;mix-blend-mode:multiply')}${side(en?'Cup B':'乙盞',en?'Oriental Beauty':'東方美人茶',en?'Notice the amber-red color. Do you smell honey or ripe fruit? Take a sip. Does it feel fuller than Cup A?':'茶湯轉為橙紅色。聞聞看，像蜂蜜還是熟果？啜一口，和甲盞比，口感更醇厚嗎？',`<div class="te-notes">${en?'The young leaves bear marks from tea green leafhoppers. Withering and tossing help develop the aroma.':'茶小綠葉蟬吸食過的嫩芽，經過萎凋與攪拌等製程，發展出特有的香氣。'}</div>`,'left:704px;width:496px')}`,
  note:['提醒學員聞到蜜香和舌頭感受到甜味是兩件事。讓同桌的人各說一種熟果，並具體描述它在什麼成熟程度時最相似。','Distinguish the aroma of honey from sweetness on the tongue. Ask partners to name a specific fruit and describe the stage of ripeness that comes closest.'],sources:[beauty,...leaf]
 },
 {
  html:en=>`<div class="te-center"><h2 style="margin-top:14px;letter-spacing:.015em">${en?'Your tasting note':'寫下一句品飲筆記'}</h2><div style="width:978px;margin:58px auto 40px">${types.map((choices,j)=>`<div class="te-group" role="group" aria-label="${groups[j][+en]}"><span>${groups[j][+en]}</span>${choices.map((pair,i)=>`<button class="te-choice" type="button" aria-pressed="false" data-kind="${j}" data-val="${i}">${pair[+en]}</button>`).join('')}</div>`).join('')}</div><p aria-live="polite" class="te-read" style="max-width:960px;margin:auto;font-size:32px;line-height:1.48">${card(en,[null,null,null])}</p></div>`,
  mount(el,en){const options=[...el.querySelectorAll('button')],state=[null,null,null],read=el.querySelector('.te-read');const choose=e=>{const b=e.currentTarget;state[+b.dataset.kind]=+b.dataset.val;options.forEach(c=>c.setAttribute('aria-pressed',String(state[+c.dataset.kind]===+c.dataset.val)));read.textContent=card(en,state)};options.forEach(b=>b.addEventListener('click',choose));return ()=>options.forEach(b=>b.removeEventListener('click',choose))},
  note:['給學員半分鐘，先各自記錄。選項是用來練習的詞彙，真實品飲可以換成自己的詞。試著只改一個詞，聽聽句子帶給人的印象有何不同。','Allow half a minute of individual work. These are practice words. Invite students to substitute their own and listen for how a single change affects the description.'],sources:[flavor]
 },
 {
  html:en=>`<div class="te-center" style="inset:0;background:#183d30;color:#f6f2dc;padding:89px 88px"><div style="font-size:22px;letter-spacing:.17em;color:#d9ca9e">${en?'Blind tasting':'盲飲練習'}</div><h2 style="color:#fff9e9;font-size:55px;letter-spacing:.015em;margin:45px 0 25px">${en?'Which tea fits this note?':'你猜，是哪一盞？'}</h2><p style="font-size:32px;color:#fff9e9">${en?'“An amber-red cup, ripe fruit on the nose and a full body.”':'「茶湯橙紅，聞到熟果的甜香，入口醇厚。」'}</p><button class="te-choice" type="button" style="margin-top:47px;color:#ebd393;border-bottom:1px solid currentColor" aria-expanded="false">${en?'Show the likely match':'揭曉茶名'}</button><p aria-live="polite" class="te-tip" style="color:#f9efd2;font-size:26px;margin:37px auto 0;max-width:870px">${en?'Amber red and ripe fruit point to Cup B, Oriental Beauty. Now read your note aloud. Can your partner identify the tea?':'橙紅水色和熟果香都指向乙盞的東方美人茶。換你念出筆記，讓同桌的人找出對應的茶湯。'}</p></div>`,
  mount(el,en){const b=el.querySelector('button'),p=el.querySelector('.te-tip');const toggle=()=>{const on=p.classList.toggle('te-open');b.setAttribute('aria-expanded',String(on));b.textContent=on?(en?'Hide the name':'收起答案'):(en?'Show the likely match':'揭曉茶名')};b.addEventListener('click',toggle);return ()=>b.removeEventListener('click',toggle)},
  note:['這道題只比較課堂上的兩款茶。先請學員說出推理依據再揭曉。能讓同桌的人分辨出兩杯，就完成今天的練習。','Limit the exercise to the two teas in class. Ask for the evidence behind each guess before revealing the answer. The goal is a note that helps someone else tell the cups apart.'],sources:[baozhong,beauty,flavor]
 }
 ]
}
