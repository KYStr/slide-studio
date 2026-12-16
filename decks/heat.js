const epa=['US EPA / What Are Heat Islands?','https://www.epa.gov/heatislands/what-are-heat-islands']
const methods=['US EPA / Measuring Heat Islands','https://www.epa.gov/heatislands/measuring-heat-islands']
const places=['NASA/JPL-Caltech / ECOSTRESS, June 2019','https://science.nasa.gov/science-research/earth-science/weather-atmosphere/nasas-ecostress-maps-european-heat-wave-from-space/']
const maps=['NASA Earth Observatory / Robert Simmon, Landsat','https://science.nasa.gov/earth/earth-observatory/new-york-city-temperature-and-vegetation-6800/']
const phx=['NASA/JPL-Caltech / Phoenix, ECOSTRESS, June 2024','https://science.nasa.gov/photojournal/nasas-ecostress-maps-burn-risk-across-phoenix-streets/']
const ziter=['Ziter et al. / PNAS (2019)','https://pmc.ncbi.nlm.nih.gov/articles/PMC6462107/']
const reply=['Ziter et al. / Reply to Drescher (2019)','https://www.pnas.org/doi/pdf/10.1073/pnas.1918746116#page=1']
const study=['City of Phoenix & Arizona State University / Cool Pavement, Phase I (2021), p. 8','https://www.phoenix.gov/content/dam/phoenix/streetssite/documents/cool-pavement/CoolPavement_Phase1_Sept2021.pdf#page=8']
const h=(headline,subtitle)=>`<h2>${headline}</h2><p class="ht-k">${subtitle}</p>`
const wrap=html=>`<div class="ht-body">${html}</div>`
const bar=(label,low,high,color)=>`<div class="ht-line" data-read="${label}　${low.toFixed(1)} – ${high.toFixed(1)} °C"><div class="ht-name">${label}</div><div class="ht-plot"><b style="left:${low/4*100}%;width:${(high-low)/4*100}%;background:${color}"></b>${[low,high].map(v=>`<span style="left:${v/4*100}%">${v.toFixed(1)}</span>`).join('')}</div></div>`

const temps=[['正午路面','Surface, noon',-12],['午後路面','Surface, afternoon',-10.5],['日間氣溫','Air, daytime',-.3],['正午與午後平均輻射溫度','Mean radiant, noon and afternoon',5.5]]
const compare=(en,celsius)=>temps.map(line=>{
 const v=line[2],w=100*Math.abs(v)/20
 return `<div class="ht-compare"><div>${line[en?1:0]}</div><div class="ht-strip"><b style="width:${w}%;left:${v<0?65-w:65}%;background:${v<0?'#253fdb':'#ee3a12'}"></b></div><strong>${v<0?'−':'+'}${(Math.abs(v)*(celsius?5/9:1)).toFixed(1)} ${celsius?'°C':'°F'}</strong></div>`
}).join('')
export default {
 id:'heat',title:['城市的體溫','Taking a City’s Temperature'],category:['都市氣候研究','Urban climate research'],
 desc:['疊合紐約的地表溫度與植被圖，再用鳳凰城的實驗數據，檢查涼鋪面對行人有什麼影響。','Compare New York’s vegetation and surface temperatures, then examine what a cool pavement trial in Phoenix meant for pedestrians.'],
 color:'#ed4219',
 css:`
.slide.heat{font:400 26px/1.5 Arial,"PingFang TC","Microsoft JhengHei",sans-serif;letter-spacing:normal;color:#141526;background:#fff;overflow:hidden;text-align:left}
.heat .ht-body{position:absolute;inset:59px 73px}
.heat .ht-cover{position:absolute;top:0;bottom:0;right:0;width:631px;background-image:url(assets/heat-europe.jpg);background-size:1700px 1649px;background-position:-12px -47px;background-repeat:no-repeat}
.heat .ht-cover::after{content:"";position:absolute;inset:0;backdrop-filter:blur(20px);background:linear-gradient(0deg,rgba(255,86,12,.18),transparent)}
.heat .ht-cover-type{font:bold 474px/1 Arial,sans-serif;letter-spacing:-.1em;position:absolute;top:118px;right:96px;color:#fff}
.heat h1{font-size:110px;line-height:1.12;font-weight:800;letter-spacing:-.06em;color:#10111d}
.heat h2{font-size:49px;line-height:1.2;font-weight:700;letter-spacing:-.035em;color:#141526}
.heat .ht-k{font-size:25px;line-height:1.45;color:#535364;margin-top:17px}
.heat .ht-data{font-variant-numeric:tabular-nums;letter-spacing:-.06em;line-height:1.03;font-weight:bold}
.heat .ht-orange{color:#db370e}
.heat .ht-small{font-size:20px;line-height:1.5;color:#575866}
.heat .ht-line{display:flex;align-items:center;width:1070px;height:100px;border-bottom:1px solid #cccdd4}
.heat .ht-name{width:185px;font-weight:bold;font-size:26px}
.heat .ht-plot{width:866px;position:relative;height:100%;background:repeating-linear-gradient(to right,#dbdce6 0px,#dbdce6 1px,transparent 1px,transparent 25%);border-right:1px solid #dbdce6}
.heat .ht-plot b{position:absolute;height:15px;bottom:19px}
.heat .ht-plot span{position:absolute;top:7px;transform:translateX(-50%);font-size:29px;background:white;font-weight:bold;line-height:1.36}
.heat .ht-axis{margin:9px 0 0 185px;width:866px;font-size:20px;display:flex;justify-content:space-between;color:#545766}
.heat .ht-side{position:absolute;inset:0 auto 0 74px;width:512px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:26px}
.heat .ht-place{font-size:20px;color:#cc3516;font-weight:bold;letter-spacing:.06em}
.heat .ht-key{position:absolute;right:76px;top:602px;width:540px;display:flex;gap:25px;color:#232535;font-size:19px}
.heat .ht-key div{flex:1;display:flex;justify-content:space-between;flex-wrap:wrap}
.heat .ht-key i{width:100%;display:block;margin-bottom:8px;height:13px;background:linear-gradient(90deg,#071346,#69396d,#bd748c,#f6e6b2)}
.heat .ht-key div+div i{background:linear-gradient(90deg,#fef4de,#b3a360,#72791c,#233b08)}
.heat .ht-pan{position:absolute;right:76px;top:70px;width:540px;height:511px;background:0 -544px/540px auto url(assets/heat-nyc.jpg)}
.heat .ht-pan::after{content:'';background:#babdcc;position:absolute;inset:490px 0 0 190px}
.heat .ht-pan div{position:absolute;inset:0;background:0 0/540px auto url(assets/heat-nyc.jpg);clip-path:inset(0 45% 0 0)}
.heat .ht-pan span{position:absolute;left:55%;top:0;bottom:0;width:3px;background:white;box-shadow:0 0 4px #202432}
.heat input{accent-color:#163de1;width:100%;margin:0;height:30px;cursor:ew-resize}
.heat .ht-btn{font:inherit;font-size:22px;background:transparent;border:1.5px solid #151a21;color:#191b26;border-radius:0;padding:9px 21px;cursor:pointer}
.heat .ht-btn:hover,.heat .ht-btn:focus-visible{color:white;background:#151525}
.heat .ht-compare{display:grid;grid-template-columns:398px 588px 148px;align-items:center;height:78px;border-top:1px solid #d4d5dd;font-size:23px}
.heat .ht-compare strong{text-align:right;font-size:27px;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.heat .ht-strip{position:relative;height:100%}
.heat .ht-strip::before{content:'';position:absolute;left:65%;height:100%;width:1px;background:#151526}
.heat .ht-strip b{position:absolute;top:23px;height:31px;min-width:1px}
.heat .ht-answer{min-height:108px;color:#1738c3;font-size:27px;line-height:1.46;font-weight:bold}
.heat .ht-choice{display:flex;gap:18px;flex-wrap:wrap;margin:30px 0}
.heat .ht-choice .ht-btn[aria-pressed="true"]{background:#151525;color:white}
`,
 slides:[
 {
  html:en=>`<div class="ht-cover" aria-hidden="true"></div><div class="ht-cover-type" aria-hidden="true">°C</div><div style="position:absolute;left:67px;top:${en?211:214}px;width:570px"><h1 style="${en?'font-size:78px;letter-spacing:-.064em':'font-size:108px'}">${en?'Taking a City’s<br>Temperature':'城市的體溫'}</h1><p style="margin-top:34px;font-size:31px;line-height:1.44">${en?'Does a cooler road make<br>walking cooler?':'路面降溫，行人也會覺得涼嗎？'}</p></div>`,
  note:['請大家想想站在晴天的白色廣場，腳下和臉上的感受是否一樣。封面色彩取自 NASA 羅馬地表熱影像，經模糊處理作為裝飾。AI 簡報練習可指定鳳凰城報告第 8 頁，請 AI 整理每個數字的量測對象、時段與單位，再讓學員挑出不能直接比較的數值。','Ask whether the soles of your feet and your face feel the same heat on a bright plaza. The cover uses a blurred crop of NASA’s Rome surface temperature image as artwork. Have AI extract each measurement, time window and unit from page 8 of the Phoenix report. Ask students which numbers they would avoid comparing directly.'],sources:[places,study]
 },
 {
  html:en=>wrap(`${h(en?'Cities retain heat after sunset':'太陽下山後，都市仍在放熱',en?'U.S. urban temperatures above nearby outlying areas, in °C. EPA review of multiple studies.':'美國環保署彙整多項研究，比較都市與周邊地區的溫差（°C）。')}<div style="margin-top:57px">${bar(en?'Daytime':'白天',1*5/9,7*5/9,'#f1471b')}${bar(en?'Nighttime':'夜間',2*5/9,5*5/9,'#3035b4')}<div class="ht-axis" data-visual>${[0,1,2,3,4].map(i=>`<span>${i}</span>`).join('')}</div></div><p style="max-width:1080px;margin-top:58px">${en?'Roofs and streets absorb sunlight and release heat slowly. The gap varies with local climate, urban form and vegetation.':'屋頂與街道白天吸收陽光，入夜後緩慢放熱。各地的氣候、建築密度和植被都會影響溫差。'}</p>`),
  note:['先讓觀眾找出兩條線重疊的地方。這是美國多地的概略範圍，不能當作臺北的預測。原始日間溫差約 1 至 7 °F，夜間約 2 至 5 °F，乘 5/9 換算攝氏溫差。','Ask where the intervals overlap. These broad U.S. ranges do not predict Taipei’s temperature. The EPA gives 1 to 7 °F by day and 2 to 5 °F at night. Multiply differences by 5/9 to convert to °C.'],sources:[epa]
 },
 {
  html:en=>`<div class="ht-side"><div class="ht-place">${en?'NEW YORK':'紐約'} &nbsp; / &nbsp; 2002.08.14</div><h2>${en?'Where is the ground cooler?':'哪裡的地表比較涼？'}</h2><p>${en?'Purple marks cooler surfaces on the left. Dark green marks denser vegetation on the right. Drag left to reveal more vegetation.':'左圖深紫色區域地表較涼，右圖深綠色區域植被較密。往左拖曳滑桿，展開植被圖。'}</p><div style="width:100%"><div class="ht-small" style="display:flex;justify-content:space-between"><span>${en?'← More vegetation':'← 展開植被圖'}</span><span>${en?'More heat map →':'展開地溫圖 →'}</span></div><input type="range" min="0" max="100" value="55" aria-label="${en?'Compare maps':'比對兩張地圖'}"></div><div class="ht-small">${en?'Look for Central Park’s long rectangle in Manhattan.':'找找曼哈頓島上，中央公園的長方形。'}</div></div><div class="ht-pan" role="img" aria-label="${en?'Landsat 7, New York. Central Park appears dark in both maps.':'紐約衛星影像。中央公園在兩圖都呈深色。'}"><div></div><span></span></div><div class="ht-key" data-visual><div><i></i><span>${en?'Cooler':'地表較涼'}</span><span>${en?'Hotter':'較熱'}</span></div><div><i></i><span>${en?'Sparse':'植被稀疏'}</span><span>${en?'Dense':'茂密'}</span></div></div>`,
  mount(el,en){const control=el.querySelector('input'),left=el.querySelector('.ht-pan div'),line=el.querySelector('.ht-pan span');const change=()=>{left.style.clipPath='inset(0 '+(100-control.value)+'% 0 0)';line.style.left=control.value+'%';control.setAttribute('aria-valuetext',en?control.value+'% temperature map, '+(100-control.value)+'% vegetation':'地溫圖占 '+control.value+'%，植被圖占 '+(100-control.value)+'%')};change();control.addEventListener('input',change);return ()=>control.removeEventListener('input',change)},
  note:['對照下方兩條圖例，將滑桿拖到兩端，觀察中央公園的顏色。植被與低溫常在同一位置，但這一天的衛星圖無法單獨證明種樹能讓街上空氣降幾度。','Compare the two legends below the map. Drag to each end and follow Central Park’s color. The maps show co-location. One satellite overpass cannot quantify the effect of tree planting on street air.'],sources:[maps,methods]
 },
 {
  html:en=>wrap(`${h(en?'Street trees cool the air at the block scale':'一個街區要有多少樹蔭？',en?'Madison, Wisconsin. Researchers cycled ten routes with air temperature sensors in summer 2016.':'2016 年夏季，研究人員在美國麥迪遜市騎自行車沿十條路線量測氣溫。')}<div style="display:flex;align-items:center;gap:70px;margin-top:75px"><div><div class="ht-data" style="font-size:188px;color:#2335d1">40%</div><div style="font-size:25px;margin-top:17px">${en?'Tree canopy cover':'樹冠覆蓋率'}</div></div><div style="font-size:29px;line-height:1.54;max-width:611px">${en?'Daytime cooling was more pronounced where trees covered around 40% or more of the area within 60 to 90 meters of each sensor.':'以測點為中心，在半徑 60 到 90 公尺的街區內，樹冠覆蓋率達到約四成以上時，日間降溫更明顯。'}</div></div><p class="ht-small" style="margin-top:63px">${en?'This threshold reflects local conditions. At night, reducing paved surfaces also mattered.':'四成是當地的觀察結果。若目標是降低夜間氣溫，還得考慮減少不透水鋪面。'}</p>`),
  note:['追問半徑和百分比各自代表什麼。研究中的感測器距地面約 1.5 公尺，量的是空氣。討論資源配置時，也要找出缺乏綠蔭、又最需要降溫的街區。','Ask what the radius and percentage measure. Sensors recorded air about 1.5 meters above the ground. Discuss which neighborhoods need cooling most, including places with little canopy today.'],sources:[ziter,reply]
 },
 {
  html:en=>`<div style="position:absolute;right:0;top:0;bottom:0;width:677px;background:url(assets/heat-phoenix.webp) 100% 51%/auto 980px no-repeat" data-read="${en?'Airport at lower right. Surface temperatures in °F range from 120–130 in yellow, 130–140 in red and 140–160 in purple.':'右下方為機場。地表溫度以華氏標示，黃色 120–130°F、紅色 130–140°F、紫色 140–160°F。'}" role="img" aria-label="${en?'Sky Harbor airport at lower right. Purple marks the hottest surfaces.':'機場在右下方，紫色表示高溫地表。'}"><div style="position:absolute;right:3px;bottom:116px;width:231px;height:133px;border:4px solid white;outline:2px solid #171626;border-radius:16px"></div><div style="display:flex;background:#141526;color:white;gap:24px;align-items:center;padding:22px 26px;position:absolute;inset:auto 0 0;font-size:21px"><b>${en?'Surface °F':'地表 °F'}</b>${['120–130','130–140','140–160'].map((v,i)=>`<span><i style="display:inline-block;width:22px;height:15px;margin-right:9px;background:${['#ffea15','#ee2b29','#962399'][i]}"></i>${v}</span>`).join('')}</div></div><div class="ht-side" style="width:477px"><div class="ht-place">${en?'PHOENIX':'鳳凰城'} &nbsp; / &nbsp; 2024.06.19</div><h2>${en?'How hot is the airport?':'機場有多熱？'}</h2><div><div class="ht-data ht-orange" style="font-size:98px">60°C</div><div>${en?'Hot spots on the ground at 1:02 pm':'下午 1 時 02 分，局部地表約達此溫度'}</div></div><div><div class="ht-data" style="font-size:98px">≈&thinsp;41°C</div><div>${en?'Daily high air temperature (106°F)':'當日最高氣溫（106°F）'}</div></div><p class="ht-small">${en?'The numbers refer to different measurements and times.':'量測對象和時間不同，兩者不能直接相減。'}</p></div>`,
  note:['帶大家找出右下角的機場。NASA 圖說同時列出 106°F 和 43°C。核對當日高溫報導後，請學員換算 (106 − 32) × 5/9，約為 41°C。為何約 19°C 的差值不能代表熱島強度？這裡比較的是地表與空氣，還需要市區與郊區同時量到的氣溫。','Find the airport at bottom right. NASA pairs 106°F with 43°C. Check the daily high against local reporting, then compute (106 − 32) × 5/9, about 41°C. Why can’t we call the roughly 19°C gap an urban heat island? It compares ground and air. We need simultaneous urban and outlying air readings.'],sources:[phx,['KJZZ / Arizona Public Media · June 19 high, 106°F','https://www.azpm.org/arizona/2024-07-06/220878-nasa-map-shows-temperatures-up-to-160-degrees-on-phoenix-streets-sidewalks'],methods]
 },
 {
  html:en=>wrap(`${h(en?'Cooler roads, more radiant heat at midday':'正午與午後，涼鋪面上方的輻射熱更高',en?'Phoenix, August–September 2020. Measurements over coated roads minus those over untreated asphalt in three areas. Radiant heat rose at noon and in the afternoon.':'2020 年 8 至 9 月，鳳凰城三個社區的實測平均溫差。以塗層路面減去一般瀝青路面。')}<div class="ht-lines" style="margin-top:43px">${compare(en,true)}</div><div style="display:flex;align-items:center;justify-content:space-between;gap:32px;margin-top:31px"><p class="ht-small" style="max-width:913px">${en?'Mean radiant temperature accounts for radiation reaching a person from all directions, including reflected sunlight.':'平均輻射溫度反映人體從四面八方接收的輻射，包含路面反射的陽光。'}</p><button class="ht-btn" type="button" aria-pressed="false">${en?'Show °F':'改看 °F'}</button></div>`),
  mount(el,en){const btn=el.querySelector('button'),lines=el.querySelector('.ht-lines');let c=true;const swap=()=>{c=!c;btn.setAttribute('aria-pressed',String(!c));lines.innerHTML=compare(en,c);btn.textContent=(en?'Show ':'改看 ')+(c?'°F':'°C')};btn.addEventListener('click',swap);return ()=>btn.removeEventListener('click',swap)},
  note:['先請學員只看前兩列，再讀最後一列。三個社區的炎熱日實測中，塗層路面更涼，反射的陽光卻增加了輻射負荷。四列時段不同，請分開比較各列的處理組和對照組。','Read the first two rows, then the last. On extreme heat days at these sites, reflected sunlight increased the radiant load. Each row compares treatments for its own time window.'],sources:[study]
 },
 {
  html:en=>wrap(`${h(en?'What would you measure at a bus stop?':'如果要改善候車環境，你會量什麼？',en?'A city plans to add shade at a bus stop. Choose the more useful evaluation plan.':'某市準備替公車站加裝遮陽棚。選出較能判斷行人熱暴露是否下降的做法。')}<div class="ht-choice"><button type="button" class="ht-btn" aria-pressed="false">${en?'A. Map pavement temperatures once':'A　完工後拍一張路面熱影像'}</button><button type="button" class="ht-btn" aria-pressed="false">${en?'B. Compare two stops before and after':'B　選兩座站牌，施工前後同步量測'}</button></div><div class="ht-answer" aria-live="polite"></div><div class="ht-method" hidden style="border-top:1px solid #b7bac9;padding-top:28px;margin-top:47px"><p style="font-size:29px;line-height:1.55">${en?'At both stops, measure air temperature, radiant exposure, wind and humidity at passenger height at the same times. Leave one stop unshaded.':'在乘客的高度量氣溫與輻射，並記錄風速和濕度。另一座條件相仿、沒有加裝遮陽棚的站牌，也要在相同時段量測。'}</p></div>`),
  mount(el,en){const choices=[...el.querySelectorAll('button')],answer=el.querySelector('.ht-answer');const choose=ev=>{const i=choices.indexOf(ev.currentTarget);el.querySelector('.ht-method').hidden=false;choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));answer.textContent=i?(en?'B lets you compare how much each stop changed. Repeat on several days to see whether the difference persists.':'選 B 可以比較兩站各自的變化幅度。再多量幾天，看看差異是否持續。'):(en?'A identifies hot pavement. It leaves out the radiation reaching a waiting passenger. Try again.':'A 能看出路面哪裡熱，卻漏掉了候車乘客接收的輻射。再選一次。')};choices.forEach(b=>b.addEventListener('click',choose));return ()=>choices.forEach(b=>b.removeEventListener('click',choose))},
  note:['這是一道模擬政策題。請學員找出兩個站牌可能不同的地方，例如旁邊建築物的陰影。最後回到開場，請大家說出評估行人熱暴露需要哪些資料。','This is a hypothetical policy exercise. Ask what might differ between stops, such as shade cast by neighboring buildings. Return to the opening question and name the measurements needed for pedestrians.'],sources:[study,methods]
 }
 ]
}
