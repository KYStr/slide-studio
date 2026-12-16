
const money = amount => amount.toLocaleString('en-US')
const row = [
 {name:['原味可頌','Plain croissant'], price:75, qty:8, cost:25},
 {name:['杏仁可頌','Almond croissant'], price:95, qty:7, cost:44},
 {name:['鹽奶油捲','Salted butter roll'], price:50, qty:10, cost:18}
]
const margin=(item,qty=item.qty)=>item.price*qty-item.cost*10
const bars=(en,net=false)=>`<div class="bBars">${row.map(d=>{
 const amount=net?margin(d):d.price*d.qty
 const best=amount===Math.max(...row.map(t=>net?margin(t):t.price*t.qty))
 return `<div class="bLine ${best?'bBest':''}"><span>${d.name[+en]}</span><i aria-hidden="true" style="width:${amount/(net?400:700)*100}%"></i><b>${money(amount)}</b></div>`
}).join('')}</div>`
const body=(title,sub,text,foot)=>`<div class="bBody"><h2>${title}</h2><p>${sub}</p>${text}<div class="bFoot">${foot}</div></div>`
const decision=(qty,en)=>{
 const amt=margin(row[1],qty), diff=amt-margin(row[0])
 return `<strong>${en?'NT$ ':''}${amt}${en?'':' 元'}</strong><p>${en?`Almond croissants earn NT$${Math.abs(diff)} ${diff>0?'more':'less'} than plain ones. Bake ${diff>0?'almond':'plain'} croissants.`:`杏仁可頌比原味${diff>0?'多':'少'}留 ${Math.abs(diff)} 元，這盤烤${diff>0?'杏仁':'原味'}較划算。`}</p>`
}
export default {
 id:'bakery',title:['最後一盤，烤什麼？','The last tray'],
 category:['門市營運','Retail operations'],color:'#9b471c',
 desc:['以一家麵包店的模擬訂單，試算剩下的烤盤該留給哪一種麵包。','Which pastry deserves the last tray? Test a small bakery’s options with simulated sales.'],
 css:`
 .slide.bakery{background:#faf1dc;color:#3d2217;text-align:left;font-family:Georgia,"Noto Serif TC","Songti TC","PMingLiU",serif;letter-spacing:0;overflow:hidden;line-height:1.35}
 .bakery .bPhoto{position:absolute;inset:0 0 0 auto;width:51%;height:100%;display:block;object-fit:cover;object-position:50% 61%}
 .bakery .bIntro{position:absolute;inset:0 auto 0 0;width:49%;padding:67px 46px 57px 68px;display:flex;flex-direction:column;justify-content:space-between}
 .bakery .bIntro h1{font-weight:600;font-size:106px;line-height:1.23;letter-spacing:-.07em}
 .bakery .bIntro h1 em{font-size:118px;font-weight:400;line-height:1.05}
 .bakery .bIntro span{font-weight:600;color:#8e411d;letter-spacing:.09em;font-size:24px}
 .bakery .bIntro p{font-size:30px;line-height:1.47;letter-spacing:-.02em;max-width:490px}
 .bakery .bBody{position:absolute;inset:0;padding:66px 80px 60px}
 .bakery h2{font-size:53px;font-weight:600;letter-spacing:-.035em;line-height:1.28}
 .bakery .bBody>p{font-size:28px;font-weight:500;margin-top:18px;line-height:1.44}
 .bakery .bFoot{position:absolute;bottom:59px;left:80px;right:80px;font-size:28px;font-weight:600;color:#854120;line-height:1.43}
 .bakery table{width:100%;font-size:33px;text-align:right;border-collapse:collapse;margin-top:64px;font-variant-numeric:lining-nums tabular-nums}
 .bakery table th{font-size:26px;font-weight:600;padding-bottom:18px}
 .bakery table th:first-child,.bakery table td:first-child{text-align:left}
 .bakery td{height:86px;border-top:1px solid #97634199}
 .bakery tbody tr:last-child td{border-bottom:1px solid #97634199}
 .bakery .bBars{position:absolute;left:80px;top:240px;width:1110px}
 .bakery .bLine{font-size:31px;height:98px;display:grid;align-items:center;grid-template-columns:326px 1fr 112px;font-variant-numeric:lining-nums tabular-nums}
 .bakery .bLine i{background:#caac7f;height:45px;transform-origin:left}
 .bakery .bLine b{text-align:right;font-size:44px;font-weight:500}
 .bakery .bBest i{background:#9e421b}
 .bakery .bBest b,.bakery .bBest span{color:#85330d;font-weight:700}
 .bakery .bMath{position:absolute;inset:0;padding:68px 80px;background:#412519;color:#fff3db}
 .bakery .bMath>p{font-size:30px;line-height:1.5;margin-top:24px}
 .bakery .bEquation{display:flex;justify-content:space-between;align-items:center;margin-top:99px;letter-spacing:-.03em}
 .bakery .bEquation b{font-size:120px;line-height:1.1;font-weight:400;display:inline-block;letter-spacing:-.045em}
 .bakery .bEquation span{font-size:89px;font-weight:400;padding-bottom:58px}
 .bakery .bEquation small{display:block;font-size:28px;font-weight:400;letter-spacing:0;margin-top:24px}
 .bakery .bMath .bFoot{color:#f6c898}
 .bakery .bBench{position:absolute;left:80px;top:264px;display:grid;grid-template-columns:500px 490px;gap:112px}
 .bakery .bBench strong{display:block;font-size:84px;line-height:1.2;font-variant-numeric:lining-nums tabular-nums;letter-spacing:-.05em;font-weight:500}
 .bakery .bResult{color:#8d3918}
 .bakery .bResult p{font-size:30px;line-height:1.43;margin-top:24px;font-weight:500}
 .bakery .bBox input{accent-color:#8d3918;height:48px;width:100%;margin:20px 0 0;cursor:pointer;touch-action:pan-y}
 .bakery .bBox input:focus-visible{outline:3px solid #8d3918}
 .bakery .bBox div{font-size:26px;display:flex;justify-content:space-between}
 .bakery .bClose{position:absolute;inset:0 auto 0 0;width:41%;height:100%;object-fit:cover;object-position:center}
 .bakery .bEnd{position:absolute;left:598px;right:73px;top:93px}
 .bakery .bEnd h2{font-size:52px;line-height:1.31}
 .bakery .bEnd p{font-size:32px;line-height:1.55;margin-top:56px;font-weight:500}
 .bakery .bEnd p:last-child{color:#893813;margin-top:29px}
 @keyframes bakery-extend{from{transform:scaleX(.1)}to{transform:scaleX(1)}}
 @media(prefers-reduced-motion:no-preference){.bakery .bLine i{animation:bakery-extend .56s cubic-bezier(.25,1,.25,1)}}
 `,
 slides:[
 {
   html:en=>`<img class="bPhoto" src="assets/bakery-1747459707225-65744d0ae6be.webp" alt="${en?'Butter croissants on a baking tray':'烤盤上剛出爐的原味可頌'}"><div class="bIntro"><span>${en?'A BAKERY CASE STUDY':'麵包店經營模擬'}</span><h1>${en?'<em>The last<br>tray</em>':'最後一盤<br>烤什麼？'}</h1><p>${en?'Which pastry gets the final slot?':'打烊前，三款麵包只能再烤一款。'}</p></div>`,
   note:['原味可頌、杏仁可頌、鹽奶油捲，最後一盤你選哪一種？請大家先憑直覺投票。這是一家虛構的小店，三款麵包的價格、銷量與成本均為教學假設。','Take a vote before showing the figures. Plain croissants, almond croissants or salted butter rolls? This is a fictional shop. All prices, volumes and costs are teaching assumptions.'],
   sources:[['arh Lee / Unsplash','https://unsplash.com/photos/freshly-baked-croissants-sit-on-a-tray-7Yl_Qhxfgok']]
 },
 {
   html:en=>body(en?'One tray holds ten pastries':'最後一盤固定烤 10 個',en?'Each batch uses the same oven time. The figures are estimates for this evening in NT$.':'三款麵包占用烤箱的時間相同。以下為今晚的模擬數據，金額以新台幣計。',`<table><thead><tr>${(en?['Pastry','Price each','Cost per item baked','Units sold (est.)']:['品項','單價（元）','每個變動成本（元）','預估售出（個）']).map(v=>`<th>${v}</th>`).join('')}</tr></thead><tbody>${row.map(d=>`<tr><td>${d.name[+en]}</td><td>${d.price}</td><td>${d.cost}</td><td>${d.qty}</td></tr>`).join('')}</tbody></table>`,en?'All ten pastries incur costs. Unsold items earn nothing.':'每個出爐的麵包都要付成本，打烊後剩下的麵包沒有收入。'),
   note:['讓聽眾先找出哪款單價最高、哪款能賣完。假設變動成本包含隨產量增加的所有支出，當班薪資和租金固定。','Ask which pastry commands the highest price and which will sell out. Unit cost covers all costs that vary with production. Scheduled wages and rent are fixed.']
 },
 {
   html:en=>body(en?'Almond croissants lead on revenue':'杏仁可頌的預估營收最高',en?'Expected revenue per tray in NT$ equals price times units sold.':'每盤預估營收（元）等於單價乘上售出數量。',bars(en),en?'Seven at NT$95 bring in NT$665. What does the batch cost?':'杏仁可頌一個 95 元，賣 7 個能收 665 元。這一盤要花多少成本？'),
   note:['點出杏仁可頌雖然賣得最少，營收仍最高。接著請大家用紙筆算成本，看看有人乘上 7 還是 10。','Almond croissants sell the fewest units but bring in the most revenue. Ask the group to compute the cost. Watch for anyone who multiplies by seven.']
 },
 {
   html:en=>`<div class="bMath"><h2>${en?'Three unsold pastries still cost money':'有 3 個沒賣掉，仍要算進整盤成本'}</h2><p>${en?'For almond croissants, subtract the cost of all ten from sales of seven.':'每個杏仁可頌的變動成本是 44 元。烤了 10 個，整盤就要 440 元。'}</p><div class="bEquation"><b>665<small>${en?'Revenue, NT$95 × 7':'營收，95 元 × 7 個'}</small></b><span>−</span><b>440<small>${en?'Cost, NT$44 × 10':'成本，44 元 × 10 個'}</small></b><span>=</span><b style="color:#ffcc88">225<small>${en?'Contribution in NT$':'整盤貢獻，元'}</small></b></div><div class="bFoot">${en?'The remaining NT$225 helps cover fixed costs such as rent.':'這 225 元可以用來支付租金等固定成本。'}</div></div>`,
   note:['請大家試算其他兩款。如果只漏算 3 個沒賣掉的杏仁可頌，會把這盤貢獻高估 132 元，誤以為它能留下 357 元，超過原味的 350 元。','Calculate the other two trays. If we omit only the three unsold almond croissants, we overstate contribution by NT$132. The apparent NT$357 would beat the correctly costed plain tray at NT$350.']
 },
 {
   html:en=>body(en?'Plain croissants leave the most per tray':'算入成本後，原味可頌每盤留下最多',en?'Contribution per tray in NT$ equals sales less variable costs for ten pastries.':'每盤貢獻（元）等於預估營收減去整盤的變動成本。',bars(en,true),en?'Plain croissants leave NT$350, just NT$30 more than the rolls.':'原味可頌這一盤留下 350 元，只比鹽奶油捲多 30 元。'),
   note:['用畫面外的口算做驗證。原味可頌是 600 減 250，鹽奶油捲是 500 減 180。如果原味少賣一個，排名會怎麼變？原味降到 275 元，鹽奶油捲以 320 元勝出。','Verify the two totals aloud. Plain croissants earn 600 less 250, rolls earn 500 less 180. What if we sell one fewer plain croissant? The plain tray drops to NT$275. Salted butter rolls win at NT$320.']
 },
 {
   html:en=>body(en?'When do almond croissants win?':'杏仁可頌要賣幾個，才值得改烤？',en?'Drag to change almond sales. Keep the plain croissant forecast at eight sales and NT$350.':'拖曳滑桿改變杏仁可頌的銷量。原味可頌維持賣出 8 個、留下 350 元的預估。',`<div class="bBench"><div class="bBox"><strong>${en?'7 sold':'售出 7 個'}</strong><input type="range" min="0" max="10" step="1" value="7" aria-label="${en?'Almond croissants sold':'杏仁可頌售出數量'}"><div><span>0</span><span>10</span></div></div><div class="bResult" role="status">${decision(7,en)}</div></div>`,en?'Almond contribution per tray is NT$95 × pastries sold − NT$440.':'杏仁可頌每盤貢獻 = 95 元 × 售出數量 − 440 元。'),
   note:['請大家先猜分界點。移到 8 個時只剩 320 元，和鹽奶油捲打平。移到 9 個時能留下 415 元，超過原味 65 元。','Ask for a prediction first. Eight sales leave NT$320, a tie with butter rolls. Nine leave NT$415, beating plain croissants by NT$65.'],
   mount(el,en){const input=el.querySelector('input'),qty=el.querySelector('.bBox strong'),result=el.querySelector('.bResult')
     input.oninput=()=>{const n=Number(input.value);qty.textContent=en?n+' sold':'售出 '+n+' 個';result.innerHTML=decision(n,en)}
     return ()=>input.oninput=null
   }
 },
 {
   html:en=>`<img class="bClose" alt="${en?'Fresh croissants in the oven':'烤箱裡的可頌'}" src="assets/bakery-1731406499714-039ee423348e.webp"><div class="bEnd"><h2>${en?'Go with plain croissants':'今晚烤原味可頌'}</h2><p>${en?'The current forecast leaves NT$350. Check almond preorders before the tray goes in.':'照目前預估，原味可頌能留下 350 元。送進烤箱前，再確認杏仁可頌的預訂量。'}</p><p>${en?'Switch if at least nine almond croissants are preordered. With pickup, they leave at least NT$415.':'杏仁可頌若有 9 個預訂，就改烤杏仁。只要如期取貨，至少能留下 415 元。'}</p></div>`,
   note:['前提是原味銷量預估與各項成本不變。打烊時記下實售數和剩餘量，隔天再檢查預估偏差。','The decision assumes the plain croissant forecast and costs hold. Record sales and leftovers at closing and revisit the estimates tomorrow.'],
   sources:[['Claudio Springolo / Unsplash','https://unsplash.com/photos/a-bunch-of-croissants-that-are-on-a-tray-8iOEA-31YaU']]
 }
 ]
}
