'use strict';
const $=id=>document.getElementById(id), detail=$('detail'), mobile=()=>matchMedia('(max-width:760px)').matches;
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('beijing27:'+k)??'null')??d}catch{return d}};
const save=(k,x)=>{try{localStorage.setItem('beijing27:'+k,JSON.stringify(x))}catch{}};
const link=(title,url)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+title+' ↗</a>';
const amap=(name,word=name)=>link(name,'https://uri.amap.com/search?keyword='+encodeURIComponent(word)+'&city=北京&callnative=1');
const find=id=>id==='zz'?link('高德定位南门',sources.大厦南门):id==='xmn'?link('高德地图','https://ditu.amap.com/place/B0FFFPD37M'):amap('高德地图',POI[id][5]||POI[id][0]);
const refs=keys=>'<div class="article-sources">'+keys.map(k=>link(k,sources[k])).join('')+'</div>';
const h=t=>'<h3 class="section-title">'+t+'</h3>', p=t=>'<div class="text-block"><p>'+t+'</p></div>',note=t=>'<aside class="note">'+t+'</aside>';
const card=(a,b,c='')=>'<div class="box"><strong>'+a+'</strong><p>'+b+'</p>'+c+'</div>';
const tab=(id,t)=>'<a class="shortcut" href="#'+id+'">'+t+' →</a>';
const flights=[['pek','12.31 · 00:30','首都机场 T3 到达','12 月 30 日 21:30 厦门高崎 T4 起飞，跨夜抵京。已过机场线常规末班车时间。'],['hotel','预计 02:00','崇文门速8 · 首晚入住',lodging.name+'，'+lodging.address+'。下车前检查三个人的行李和证件。','夜间打车'],['cao','01.03 · 07:30 出门','草桥换乘','从崇文门乘 5 号线到宋家庄，换 10 号线经角门东方向到草桥。跟大兴机场线标识走，另留换乘时间。','地铁 5 → 10 号线'],['pkx','目标 09:15 抵达','大兴机场出发','草桥至大兴机场普通票按 35 元/人预留。11:55 大兴起飞，14:55 抵达高崎 T4。若打车，前一晚约好车并预留堵车时间。','大兴机场线']];
const sections=[
 {id:'overview',nav:'全程地图与行程',title:'全程地图与行程 · 北京跨年',k:'THE BIG PICTURE',heading:'三个人去北京，\n在昆明湖边看岁末日落。',intro:'从厦门飞到北京，先到致真大厦，再游海淀两园。元旦登慕田峪，1 月 2 日沿中轴线走进故宫，傍晚逛什刹海。五天四晚，三个白天逛北京。',tags:['12.30 — 01.03','3 人 · 5 天 4 晚','地铁＋步行'],map:true,group:'旅程总览'},
 ...days.map((d,i)=>({...d,map:true,k:'DAY 0'+(i+1)+'   /   '+d.date+'  '+d.week,group:'每日行程'})),
 {id:'flights',nav:'航班与机场接送',title:'厦门往返 · 两座机场',k:'ARRIVAL & DEPARTURE',heading:'首都机场进，\n大兴机场出。',intro:'去程跨夜，回程换机场。以下按航班截图安排，出发前以实际出票信息为准。',tags:['厦门 XMN','首都 PEK','大兴 PKX'],map:true,group:'出行准备',stops:flights,color:'#a2753b',links:['首都机场线','北京地铁'],tip:'首晚为 12 月 30 日。出发前致电速8前台，确认留房至 31 日凌晨约 02:00。'},
 {id:'prepare',nav:'景点预约与行李',title:'预约日历与购票入口',k:'BEFORE YOU GO',heading:'12 月 26 日，记得约故宫。',intro:'三人同行，先备好姓名和证件信息。在微信里搜索下方官方名称，只在官方页面填资料。买完检查日期、时段和三个人的订单状态。',group:'出行准备'},
 {id:'stay',nav:'住宿 · 崇文门速8',title:'四晚住在崇文门',k:'OUR HOTEL',heading:lodging.name,intro:'12 月 30 日至 1 月 3 日，三人连住四晚。每天从这里出发，晚上回同一家酒店。',group:'旅行手记'},
 {id:'traffic',nav:'逐段交通与导航',title:'五天交通与换乘',k:'GETTING AROUND',heading:'从崇文门出发。',intro:'按崇文门速8精选酒店规划。用时为估算，含通常步行和换乘，不含景点排队。点高德按当时路况重新规划，节日管制和出入口以现场为准。',group:'旅行手记'},
 {id:'food',nav:'每天吃什么',title:'五天沿途吃什么',k:'AT THE TABLE',heading:'铜锅涮肉，烤鸭和胡同小吃。',intro:'点日期看三人怎么点、排多久就换店。红色按钮用店名和商圈搜小红书，出发前可再看近期菜单和排队情况。',group:'旅行手记'},
 {id:'cost',nav:'开销总览',title:'开销总览 · 三人分摊',k:'TRAVEL BUDGET',heading:'这一趟，每个人花多少？',intro:'房费和怀柔往返交通由三人平摊，其余按人计算。输入实际价格即可重算，修改仅保存在本机。',group:'旅行手记'}
];
let current,filter=0,base=load('transportBase','online'),map,layer,marks={},tileTimer,offlineReason='',selection='',generation=0;
const routeColor=i=>days[i-1]?.color||'#a2753b';
function overview(){return '<a class="stay-link" href="#stay"><small>四晚住宿　12.30 — 01.03</small><strong>'+lodging.name+' ↗</strong><span>西花市大街 130 号 · 导航与前台电话</span></a>'+tab('prepare','景点预约与购票入口')+tab('traffic','五天逐段交通与导航')+tab('food','每天吃什么 · 小红书探店')+'<div class="overview-days">'+days.map((d,i)=>`<a class="day" href="#${d.id}" style="--day:${d.color}"><span>${d.date}　${d.week} <em>0${i+1} ↗</em></span><strong>${d.title}</strong><small>${d.stops.slice(d.ticket?0:1).map(s=>POI[s[0]][0]).join(' → ')}</small></a>`).join('')+'</div>'+h('先记住这三件事')+p('12 月 26 日 20:00 约故宫。30 日出发前确认凌晨留房。回厦门要去大兴机场。')+tab('cost','预算估算')+refs(['路线灵感'])}
function ticket(c){
 if(!c.ticket)return '';
 const [from,org,depart,to,dst,arrive,when]=c.ticket;
 return `<div class="ticket" style="--accent:${c.color}">
  <div><span>${org}</span><b>${depart}</b><small>${from}</small></div>
  <div><span>约 3 小时</span><b>✈</b><small>${when}抵达</small></div>
  <div><span>${dst}</span><b>${arrive}</b><small>${to}</small></div>
  <footer>按航班截图规划，实际以出票和航司通知为准。</footer></div>`;
}
function connections(c,i,inline=true){
 const item=travelCard(c,i,inline);
 if(c.stops[i+1]?.[0]==='yan')return '<details class="bypass"><summary>15:30 还没出发？跳过雁栖湖，直接去怀柔汽车站</summary>'+travelCard(c,'skip',inline)+'</details>'+item;
 return c.stops[i+1]?.[0]==='nest'?'<details class="bypass"><summary>跳过鸟巢，直接回酒店</summary>'+travelCard(c,'skip',inline)+'</details>'+item:item
}
function timeline(c){return ticket(c)+(c.id==='flights'?tab('departure','12.30 去程详情')+tab('return','01.03 返程详情'):'')+c.stops.map(([id,time,name,desc,mode],i)=> (i?connections(c,i-1):'')+`<section class="point"><button class="stop" data-place="${id}" aria-pressed="false"><span class="stop-number">${i+1}</span><span><b>${time}</b><strong>${name}</strong><small>${desc}</small></span></button><div class="mini">${find(id)}${id==='hotel'?'　<a href="#stay">住宿与电话 →</a>':''}${visits[id]?'　'+navLink(visits[id]):''}</div>${bookingInline(id)}${foodStop(c.id,id)}</section>`).join('')+(itinerary[c.id].length===c.stops.length?connections(c,c.stops.length-1):'')+note(c.tip)+refs(c.links)+(c.ticket?tab('stay','酒店与电话')+tab('flights','机场接送'):tab('traffic','分段交通')+tab('food','附近吃什么'))}
function hotelFood(){
 const nearby=[
  ['赶早 · 南城香',foodSearch.early,foodPlaces.early[5]],
  ['慢慢吃 · 清真煎饼',foodSearch.jian,foodPlaces.jian[5]],
  ['面食 · 炸酱面大王',foodSearch.lao,foodPlaces.lao[5]],
  ['铜锅 · 鸽儿李记','鸽儿李记 花市店','鸽儿李记花市店'],
  ['烤鸭 · 便宜坊','便宜坊烤鸭 哈德门店','便宜坊烤鸭店哈德门店']
 ];
 return card('西花市大街 · 酒店附近吃什么','从酒店 130 号出门，赶早去 126 号吃南城香。有时间就往 80 号走，找绿门院里的煎饼。两家早餐都按人均 15 元预留。晚上想吃铜锅可去 80-3 号，烤鸭可选哈德门店，先问等位。',nearby.map(([label,q,place])=>'<div class="nearby-meal"><b>'+label+'</b>'+link('小红书搜店',redSearch(q))+amap('高德',place)+'</div>').join(''))
}
function stay(){
 const {address,phone,listing,reference}=lodging;
 const quote=budget.room===reference;
 return `<section class="stay-base">
 <strong>${address}</strong>
 <div class="stay-actions">${amap('高德定位酒店',lodging.mapName)}<a href="tel:${phone}">前台 ${phone}</a>${link('酒店资料',listing)}</div>
 <div class="stay-dates"><div>首晚<b>12.30</b>周三</div><div>预计到店<b>12.31</b>凌晨 02:00</div><div>计划退房<b>01.03</b>早上 07:30</div></div>
 </section>`+
 note('首晚按 12 月 30 日算。出发前请前台确认能保留房间至次日凌晨。航班延误时，再通知前台新的到店时间。')+
 h('凌晨从首都机场到酒店')+
 p('12 月 31 日 00:30 抵达首都机场 T3，取行李后去 B1 出租车候车区。三人同车，给司机看上方店名和地址。预计车程 40–65 分钟，另留时间等车。')+
 tab('departure','去程与夜间打车')+tab('return','退房后去大兴机场')+
 h('崇文门站 C 口 · 地铁 2、5 号线')+
 card('酒店 → 地铁站',startWalk.hint+' 步行约 '+distLabel(startWalk)+'。',navLink(startWalk))+
 card('地铁站 → 酒店',endWalk.hint,navLink(endWalk))+
 hotelFood()+tab('food','每日餐饮安排')+
 h('四晚住宿预算')+
 p(`${quote?'12 月 15 日查询的三人间参考价':'本机填写的四晚房费'}合计 <b>¥${budget.room.toLocaleString('zh-CN')}</b>，三人平摊每人约 ¥${Math.round(budget.room/3)}，每人每晚约 ¥${Math.round(budget.room/12)}。房型、床型和实付金额以订单为准。`)+
 tab('cost','填写实际房费并平摊')+
 h('给前台的晚到备注')+p('您好，我们三位成人从 12 月 30 日起住四晚。飞机 31 日凌晨才落地，预计凌晨两点左右到店。请帮忙备注晚到，并确认能保留房间到我们抵达，谢谢。')
}
function traffic(){return days.map((c,j)=>`<details class="ride-day" ${j===0?'open':''}><summary>${c.date}　${c.nav}</summary>${itinerary[c.id].map((_,i)=>connections(c,i,false)).join('')}${c.stops.some(([id])=>id==='wall')?note(visits.wall.hint):''}${tab(c.id,'查看当天地图')}</details>`).join('')+h('导航与地图')+p('路程按地图估算。高德会重新选路，车站出口以站内标识为准。街道图实线按公开道路或轨道绘制。虚线表示慕巴士与 916 快的大致走向、站内衔接、部分景区动线、安检区或航班。公交行驶路线与停靠站以当天运营为准。')+refs(['北京地铁','站间信息','崇文门出口','天坛东门出口','雍和宫出口','前门出站','大兴机场线','首都机场出租车','景区摆渡车'])+p(link('© OpenStreetMap 贡献者 · ODbL','https://www.openstreetmap.org/copyright')+'　'+link('FOSSGIS / OSRM','https://routing.openstreetmap.de/about.html'))+h('1 月 1 日 · 向慕巴士确认单程票')+note('我们三位成人想订 1 月 1 日中午 12:00 从东直门去慕田峪的单程票，下山自行去雁栖湖。请问有三个座位吗？在哪里集合？单程票能否享受免费摆渡？门票和往返封闭缆车需要自行预订吗？')+p('<a href="tel:4006603560">慕巴士客服 400-660-3560</a> · 当日开班与余位待确认。')+refs(['慕巴士午后班','复班公告','慕田峪游览','雁栖湖公园','916快车时刻','北京公交'])+tab('flights','两座机场的走法')}
const foodNames={departure:'厦门高崎 T4',day1:'西苑与奥林匹克公园',day2:'东直门与簋街',day3:'崇文门、故宫与鼓楼',return:'崇文门退房'};
const mealTotal=id=>foodPlan[id].reduce((sum,[,,first])=>sum+foodPlaces[first][1],0);
function mealPlace(key,i){
 const [name,price,where,order,source,keyword,post,notes=[]]=foodPlaces[key];
 const links=[link(keyword?'小红书搜店':'小红书搜攻略',redSearch(foodSearch[key]))];
 if(keyword)links.push(key==='t4'?link('高德找店','https://uri.amap.com/search?keyword='+encodeURIComponent(keyword)+'&city=厦门&callnative=1'):amap('高德找店',keyword));
 if(source)links.push(link('门店资料',source));
 const refs=notes.map(([id,title])=>'<div>'+link('搜标题 · '+title,redSearch(title))+link('原帖','https://www.xiaohongshu.com/explore/'+id)+'</div>').join('');
 return `<article class="dish">
 <div class="dish-title"><span>${i?(key==='duck'?'加预算换烤鸭':'备选'):'首选'}</span><strong>${name}</strong></div>
 <div class="dish-price">${['t4','early','gui','jiao','grab','pack','lao','under','lei','jing'].includes(key)?'预留':'参考'} ¥${price} / 人　·　三人 ¥${price*3}</div>
 <small>${where}</small><p>${order}</p>
 ${post?'<p class="meal-source">'+post+'</p>':''}
 ${links.length?'<div class="stay-actions meal-links">'+links.join('')+'</div>':''}
 ${notes.length?'<details class="meal-notes"><summary>小红书笔记 · '+notes.length+' 篇</summary><small>原帖可能要求扫码或登录，也可以按标题搜索。</small>'+refs+'</details>':''}</article>`
}
function foodStop(id,stop){
 const meal=foodPlan[id]?.find(m=>m[0]===stop);
 if(!meal)return '';
 const [_,time,...choices]=meal;
 return '<details class="meal-short"><summary>'+time+' · '+foodPlaces[choices[0]][0].split(' · ')[0]+'</summary>'+choices.map(mealPlace).join('')+'</details>'
}
const mealPicks={
 departure:'高崎 T4 吃完晚饭再登机',
 day1:'南城香 · 西苑炸酱面 · 鸟巢美食街',
 day2:'南城香 · 集合前简餐 · 簋街卤煮',
 day3:'西花市煎饼 · 自带午餐 · 后海涮肉',
 return:'崇文门早餐或大兴机场包子'
};
function food(){
 const total=days.reduce((sum,d)=>sum+mealTotal(d.id),0);
 const withDuck=total-foodPlaces.gui[1]+foodPlaces.duck[1];
 const bothSwaps=withDuck-foodPlaces.pot[1]+foodPlaces.drum[1];
 return note('按首选合计约 ¥'+total+' / 人，三人 ¥'+total*3+'，含出发晚餐和返程早餐。备选只替换同一餐。「参考」取门店资料或食客实付，「预留」为估算。元旦营业时间、等位和价格以门店为准。')+
 '<nav class="meal-dates" aria-label="按日期看美食">'+days.map(d=>'<button data-meal-day="'+d.id+'"><b>'+d.date+'</b><span>'+mealPicks[d.id]+'</span><strong>¥'+mealTotal(d.id)+' ›</strong></button>').join('')+'</nav>'+
 h('三顿最值得留时间的饭')+
 p('12.31 在西苑吃炸酱面，排队超 10 分钟就去同楼美食城。元旦下长城回东直门，先分一碗卤煮尝味，不吃内脏就去来福士吃虾仁水饺。1 月 2 日先到后海问涮肉等位，超半小时就去鼓楼吃炒肝配包子。')+
 p('想吃烤鸭又想省钱，元旦回城够早就去四季民福，1 月 2 日晚餐换成姚记。这样全程约 ¥'+bothSwaps+' / 人，三人约 ¥'+bothSwaps*3+'。')+
 days.map(d=>`<section id="meals-${d.id}" class="meal-day"  style="--day:${d.color}"><header><b>${d.date}　${foodNames[d.id]}</b><span>首选约 ¥${mealTotal(d.id)} / 人</span></header>`+
 foodPlan[d.id].map(([stop,time,...choices])=>'<h4>'+time+'</h4>'+choices.map(mealPlace).join('')).join('')+
 tab(d.id,'查看当天行程')+'</section>').join('')+
 h('怎么选店')+p('小红书搜索可能混入同名分店，先对照卡片上的门牌和商场。笔记里的实付与排队时长仅供参考，元旦出发前再确认营业和取号时间。')+
 p('如果把簋街晚餐换成四季民福，全程每人约 ¥'+withDuck+'。当前餐饮预算为每人 ¥'+budget.meal+'，记得留出饮料和零食的钱。')+tab('cost','调整餐饮预算')+tab('stay','返回酒店资料')
}
const fields=[['room','速8 四晚房费 · 三人合计',lodging.reference],['busOut','慕巴士单程 · 三人合计',120],['lakeRides','怀柔打车 · 三人合计',115],['busBack','916 快 · 三人合计',36],['shuttle','长城往返摆渡 · 每人',15],['meal','全程餐饮 · 每人',450],['ride','机场与市内交通 · 每人',185],['flight','往返机票 · 每人',0],['other','其他费用 · 每人',0]];
const budget={...Object.fromEntries(fields.map(([k,,v])=>[k,v])),...load('cost',{})};
// 旧版选过其他酒店的报价仅用于旧版对比，保留自行填写的其余预算。
if(!load('stayVersion',false)&&[1547,1838].includes(budget.room))budget.room=lodging.reference;
function cost(){
 return '<div class="bill" aria-live="polite" id="bill"></div><div class="cash">'+fields.map(([k,n])=>`<label>${n}<input id="cash-${k}" type="number" step="1" min="0" max="999999" inputmode="numeric" value="${Number(budget[k])||0}"></label>`).join('')+'</div><button id="reset">恢复参考预算</button>'+note('速8 四晚按 12 月 15 日的参考价 ¥1,392 估算，可填入实际总价。机票默认填 0，请按每人往返票价填写。餐饮每人预留 360–540 元，市内及机场交通每人 135–235 元。')+h('怀柔往返 · 三人约 246–296 元')+p('慕巴士单程 120 元＋长城到湖边打车约 60–90 元＋湖边到车站打车约 30–50 元＋916 快预留 36 元。两段打车默认取中间值 115 元。跳过湖边时，改填长城到车站的实际车费。市区地铁和景区门票另计。')+h('成人门票与缆车 · 每人 340 元，摆渡另计')+p('故宫 40 ＋ 珍宝馆 10 ＋ 钟表馆 10 ＋ 景山 2 ＋ 圆明园通票 25 ＋ 颐和园 20 ＋ 天坛联票 28 ＋ 雍和宫 25 ＋ 慕田峪门票及往返封闭缆车 180。往返摆渡另预留 15 元，确认赠送后可将上方摆渡费改为 0。两馆可选，均按成人全票预留。')+tab('food','查看每一餐的花费')+tab('stay','查看崇文门速8住宿安排')
}
function sum(){
 const {room,busOut,lakeRides,busBack,shuttle,ride,meal,flight,other}=budget,tickets=340+shuttle,total=room+busOut+lakeRides+busBack+(tickets+ride+meal+flight+other)*3;
 $('bill').innerHTML='<span>预计每人　'+(flight?'含机票':'未含机票')+'</span><strong>¥ '+Math.round(total/3).toLocaleString()+'</strong><span>三人合计 ¥ '+Math.round(total).toLocaleString()+'　·　门票及景区交通 ¥ '+(tickets*3).toLocaleString()+'</span>';save('cost',budget);save('stayVersion',1)
}
const art='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(atlas());
const coord=id=>base!=='offline'?POI[id].slice(3,5):[-POI[id][2],POI[id][1]];
function routes(){return current.id==='overview'?(filter?[days[filter-1]]:days):[current]}
function setStatus(msg){
 $('map-badge').querySelector('span').textContent=!current.map?'旅行手记':base==='online'?'在线地图':base==='lines'?'交通线路':'手绘路线';
 $('map-note').textContent=msg|| (base!=='offline'?'路线供参考 · 实时走法请点行程里的高德导航':'手绘示意 · 不按比例 · 点标记查看安排');
 $('retry-map').hidden=!offlineReason;
 $('basemap-select').value=base;
}
function fallback(n){
 if(generation!==n||!current.map||base!=='online')return;
 base='lines';offlineReason='底图暂不可用，已保留道路和轨道线';makeMap()
}
function makeMap(){
 clearTimeout(tileTimer);const n=++generation;
 if(map){map.remove();map=null}
 if(!current.map)return;
 const real=base!=='offline';
 map=L.map('map',{crs:real?L.CRS.EPSG3857:L.CRS.Simple,attributionControl:true,zoomControl:false,zoomSnap:0.05,zoomDelta:.5,minZoom:real?2:-2.6,maxZoom:real?18:2.5,maxBounds:real?undefined:[[-1100,-380],[380,1120]],maxBoundsViscosity:1});
 map.setView(real?[39.95,116.4]:[-330,350],real?10:0,{animate:false});map.attributionControl.setPrefix(false);L.control.zoom({position:'bottomright',zoomInTitle:'放大',zoomOutTitle:'缩小'}).addTo(map);
 if(!real){L.imageOverlay(art,[[-1120,-400],[400,1150]],{interactive:false}).addTo(map)}
 layer=L.layerGroup().addTo(map);
 map.on('moveend zoomend',labels);
 draw();setStatus(offlineReason);
 if(real)map.attributionControl.addAttribution('© <a href="https://osm.org/copyright">OpenStreetMap</a> · <a href="https://routing.openstreetmap.de/about.html">OSRM</a>');
 if(base==='online'){
   if(!navigator.onLine||!L.maplibreGL)return fallback(n);
   setStatus('正在加载街道图…');tileTimer=setTimeout(()=>fallback(n),14000);
   try{
    const bg=L.maplibreGL({style:'https://tiles.openfreemap.org/styles/liberty',interactive:false,attributionControl:false}).addTo(map);
    const gl=bg.getMaplibreMap();let err=0;
    gl.on('error',()=>{if(++err>5)fallback(n)});
    gl.on('idle',()=>{if(n===generation){clearTimeout(tileTimer);setStatus();err=0}});
    gl.on('webglcontextlost',()=>fallback(n));
    map.attributionControl.addAttribution('<a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://openmaptiles.org/">OpenMapTiles</a>');
   }catch{fallback(n)}
 }
}
function fit(cityOnly=false){
 if(!map||!current.map||!$('map').clientWidth)return;
 map.invalidateSize({animate:false});
 const all=current.id==='overview'&&!filter;
 let ends=activeLeg!==null?[]:Object.keys(marks).filter(id=>!cityOnly||id!=='xmn').map(coord);
 if(base!=='offline')for(const {s,xy} of displayed)if(!cityOnly||s.type!=='plane')ends.push(...xy);
 if(base==='offline'&&all)ends=[[-5,0],[-690,680]];
 const w=$('map').clientWidth,high=$('map').clientHeight;
 const above=Math.min(current.id==='overview'?106:86,high*.28);
 map.fitBounds(ends,{paddingTopLeft:[Math.min(w*.105,60),above],paddingBottomRight:[Math.min(w*.105,60),Math.min(marks.xmn||marks.pkx?110:82,high*.26)],maxZoom:base==='offline'?.65:15,animate:false});
 labels()
}
function labels(){
 if(!map)return;
 const boxes=[],w=$('map').clientWidth,h=$('map').clientHeight;
 const items=Object.entries(marks).map(([id,m])=>({id,m,v:map.latLngToContainerPoint(m.getLatLng()),el:m.getElement()})).filter(o=>o.el);
 items.sort((a,b)=>(b.id===selection)-(a.id===selection));
 for(const {id,v,el} of items){
   const crowded=boxes.some(b=>Math.abs(v.x-b.x)<23&&Math.abs(v.y-b.y)<24);
   el.style.visibility=crowded?'hidden':'';if(!crowded)boxes.push({x:v.x,y:v.y,l:v.x-14,t:v.y-14,r:v.x+14,b:v.y+14});
 }
 for(const {id,v,el} of items){
   const tag=el.querySelector('span');tag.style.visibility='hidden';
   if(el.style.visibility==='hidden')continue;
   const a=tag.offsetWidth/2, b=tag.offsetHeight/2;
   for(const [x,y] of [[0,15+b],[a+16,0],[-a-16,0],[0,-16-b]]){
    let l=v.x+x-a,r=l+2*a,t=v.y+y-b,bot=t+2*b;
    if(l<2||r>w-2||t<4||bot>h-4||boxes.some(k=>l<k.r&&r>k.l&&t<k.b&&bot>k.t))continue;
    tag.style.transform='translate(calc(-50% + '+x+'px),calc(-50% + '+y+'px))';tag.style.visibility='visible';boxes.push({l,r,t,b:bot});break;
   }
 }
}
let activeLeg=null,displayed=[];
function clearFocus(){
 activeLeg=null;
 detail.querySelectorAll('[data-leg]').forEach(b=>b.setAttribute('aria-pressed','false'));
}
function focusRoute(key){
 view('map');
 if(base==='offline'){base='lines';makeMap()}
 activeLeg=key;
 detail.querySelectorAll('[data-leg]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.leg===key));
 draw()
}
function plotTransport(combined){
 const used=new Set(),stations=new Map(),segments=[];
 displayed=[];
 const focused=activeLeg!==null, sketch=base==='offline';
 const add=(s,xy)=>{
  if(combined&&s.type==='plane')return;
  used.add(s.type);displayed.push({s,xy});
  if(!sketch&&s.type==='rail'&&!combined){
   for(const [name,pos] of [[s.from,xy[0]],[s.to,xy.at(-1)]]){
    if(!stations.has(name))stations.set(name,{pos,lines:new Set()});
    stations.get(name).lines.add(s.title)
   }
  }
  segments.push({s,xy})
 };
 for(const d of routes()){
  let groups=itinerary[d.id];
  if(focused)groups=[activeLeg==='skip'?bypassFor(d.id):groups[+activeLeg]];
  groups.forEach((group,i)=>{
   if(sketch){
    const a=coord(d.stops[i][0]),b=coord(d.stops[i+1]?.[0]||'hotel');
    const major=group.steps.find(s=>s.type!=='walk')||group.steps[0];
    add({...major,hint:group.steps.map(s=>s.title+' '+s.from+' → '+s.to).join(' · ')},[a,b])
   }else group.steps.forEach((s,j)=>{
    const xy=trace(s);
    if(j){
     const prev=trace(group.steps[j-1]).at(-1);
     if(map.distance(prev,xy[0])>20)L.polyline([prev,xy[0]],{color:'#49695d',weight:3,dashArray:'2 5',interactive:false}).addTo(layer)
    }
    add(s,xy)
   })
  });
  if(!sketch&&!focused&&(d.id==='return'||d.id==='flights'))L.polyline([paths.m10.at(-1),paths.air[0]],{color:'#49695d',weight:3,dashArray:'2 5',interactive:false}).addTo(layer);
  if(!sketch&&!focused)for(const [k] of d.stops)if(visits[k])add(visits[k],trace(visits[k]))
 }
 for(const under of [true,false])for(const {s,xy} of segments){
  const dashed=sketch||s.key.startsWith('~')||s.type==='coach'||s.type==='bus';
  const line=L.polyline(xy,{interactive:!under,color:under?'#fffff6':modes[s.type][1],weight:under?8:focused?5:4,opacity:under?.85:.94,dashArray:dashed?'6 6':null}).addTo(layer);
  if(!under){
   const name=s.title+' · '+s.from+' → '+s.to;
   line.bindPopup('<div class="location-popup"><strong>'+name+'</strong><p>'+s.hint+'</p>'+distLabel(s)+' '+navLink(s)+'</div>',{maxWidth:230});
   if(!mobile())line.bindTooltip(name,{sticky:true})
  }
 }
 for(const [name,{pos,lines}] of stations){
  if(focused&&(name===segments[0].s.from||name===segments.at(-1).s.to))continue;
  const swap=lines.size>1||name==='草桥',title=name+' · '+[...lines].join(' / ');
  L.circleMarker(pos,{radius:swap?6:4,weight:2,color:'#683f89',fillColor:'#fff',fillOpacity:1}).addTo(layer)
    .bindTooltip(swap||focused?name:title,{permanent:swap||focused,direction:'top',className:'rail-label',offset:[0,-6]}).bindPopup(title)
 }
 $('legend').innerHTML=[...used].map(k=>'<i style="color:'+modes[k][1]+'"></i>'+modes[k][0]).join(' ');
 $('route-status').textContent=sketch?'手绘示意 · 不按比例':focused?segments.map(({s})=>s.title).join(' → '):'点线路看走法 · 虚线为示意';
 if(focused){
  for(const [key,name,pos,color] of [['起',segments[0].s.from,segments[0].xy[0],'#254c56'],['终',segments.at(-1).s.to,segments.at(-1).xy.at(-1),'#ab4935']]){
   marks[key]=L.marker(pos,{title:name,alt:name,icon:L.divIcon({className:'pin',iconSize:[24,24],html:`<b style="background:${color}">${key}</b><span>${name}</span>`})}).addTo(layer).bindPopup(name)
  }
  $('fit-route').textContent='返回当天';
  $('map-scope').textContent=segments[0].s.from+' → '+segments.at(-1).s.to
 }
}

function draw(){
 marks={};layer.clearLayers();selection='';
 const all=current.id==='overview',combined=all&&!filter;
 $('map-scope').textContent=all?(filter?'DAY 0'+filter:'北京全景'):current.date||'机场接送';
 $('fit-route').textContent=all?'⌖ 居中':'⌖ 当天范围';
 $('whole-route').textContent='全程';
 $('whole-route').hidden=all;
 $('day-filter').innerHTML=all?Array.from({length:days.length+1},(_,i)=>i).map(i=>`<button data-filter="${i}" aria-pressed="${filter===i}" style="--d:${i?routeColor(i):'#294f51'}">${i?days[i-1].date:'全部'}</button>`).join(''):'';
 $('city-route').hidden=!(routes().length===1&&routes()[0].ticket);
 plotTransport(combined);
 if(all&&filter)$('route-status').innerHTML=tab(days[filter-1].id,days[filter-1].date+' 行程详情');
 for(const d of routes())d.stops.forEach(([id,time,name,desc],i)=>{
   if(activeLeg!==null)return;
   if(marks[id]||(combined&&id==='xmn'))return;
   const key=combined?(id==='hotel'?'宿':String(days.indexOf(d)+1)):i+1;
   const color=id==='hotel'?'#254c56':d.color;
   let m=marks[id]=L.marker(coord(id),{title:name,alt:name,icon:L.divIcon({className:'pin',iconSize:[24,24],html:`<b style="background:${color}">${key}</b><span>${POI[id][0]}</span>`})}).addTo(layer);
   const go=all?'<a href="#'+d.id+'">查看当天路线 →</a>':'';
   m.bindPopup('<div class="location-popup"><strong>'+name+'</strong><small>'+(d.date||'')+' '+time+'</small><p>'+desc+'</p>'+find(id)+go+'</div>',{maxWidth:226,autoPanPaddingTopLeft:[12,70],autoPanPaddingBottomRight:[15,40]});
   m.on('click',()=>highlight(id,true));m.getElement().setAttribute('aria-label',name)
 });
 fit();
}
function highlight(id,click){
 if(!click&&activeLeg!==null){clearFocus();draw()}
 if(!marks[id])return;selection=id;
 document.querySelectorAll('.stop').forEach(x=>{const on=x.dataset.place===id;x.classList.toggle('active',on);x.setAttribute('aria-pressed',on);if(on&&click&&!mobile())x.scrollIntoView({block:'nearest'})});
 if(!click){view('map');map.invalidateSize();map.setView(coord(id),Math.max(map.getZoom(),base!=='offline'?15:.9),{animate:false});marks[id].openPopup()}
 labels()
}
function view(which){
 $('chapter-layout').classList.toggle('mobile-detail',which==='detail');
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===which));
 if(which==='map'&&map){map.invalidateSize();if(!map.getCenter||map.getZoom()===undefined)fit();else labels()}
}
function menu(open){
 document.body.classList.toggle('drawer-open',open&&mobile());$('scrim').hidden=!(open&&mobile());
 if(!mobile())document.body.classList.toggle('sidebar-collapsed',!open);
 $('menu-toggle').setAttribute('aria-expanded',open);$('menu-toggle').setAttribute('aria-label',open?'收起目录':'展开目录')
}
function go(id){if(location.hash==='#'+id)render();else location.hash=id}
function render(){
 clearFocus();
 let id=location.hash.slice(1);if(/^cost-[012]$/.test(id)){history.replaceState(null,'','#cost');id='cost'}
 current=sections.find(s=>s.id===id)||sections[0];filter=0;
 const c=current,i=sections.indexOf(c),all=c.id==='overview';
 if(mobile())menu(false);
 $('chapter-title').textContent=c.title;$('chapter-kicker').textContent=c.k;$('chapter-count').textContent=String(i+1).padStart(2,'0')+' / '+sections.length;
 document.title=c.title+' · 北京跨年自由行攻略';
 $('mobile-tabs').hidden=!c.map;$('chapter-layout').classList.toggle('article-mode',!c.map);$('chapter-layout').classList.remove('mobile-detail');
 $('previous').disabled=!i;$('next').disabled=i===sections.length-1;$('footer-label').textContent=c.date?c.date+' · 每日行程':'北京跨年自由行攻略';
 document.querySelectorAll('[data-chapter]').forEach(b=>{let on=b.dataset.chapter===c.id;b.classList.toggle('active',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 const fn={overview,prepare,traffic,stay,food,cost}[c.id];
 detail.innerHTML=`<span class="eyebrow">${all?'BEIJING / 2026 — 2027':c.date?'DAILY ITINERARY':'TRAVEL NOTES'}</span><h2>${c.heading.replace('\n','<br>')}</h2><p class="intro">${c.intro}</p>${c.tags?'<div class="chips">'+c.tags.map(s=>'<span class="chip">'+s+'</span>').join('')+'</div>':''}${fn?fn():timeline(c)}`;
 detail.scrollTop=0;
 if(c.id==='cost')sum();if(c.id==='prepare')progress();
 makeMap();view('map');if(!c.map)setStatus()
}
function progress(){
 const total=detail.querySelectorAll('input[data-task]').length,n=detail.querySelectorAll('input[data-task]:checked').length;
 $('progress').innerHTML='<progress max="'+total+'" value="'+n+'"></progress> 已完成 '+n+' / '+total
}
let last='';sections.forEach((c,i)=>{if(last!==c.group){last=c.group;$('chapter-nav').insertAdjacentHTML('beforeend','<div class="nav-group">'+last+'</div>')}
 $('chapter-nav').insertAdjacentHTML('beforeend',`<button class="chapter-link" data-chapter="${c.id}"><span class="nav-number">${c.date||('0'+(i+1)).slice(-2)}</span>${c.nav}</button>`)});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.copyWx)copySearchName(b);
 if(d.mealDay)$('meals-'+d.mealDay).scrollIntoView({block:'start'});
 if(d.chapter)go(d.chapter);
 if(d.view)view(d.view);
 if(d.filter!==undefined){filter=+d.filter;draw()}
 if(d.leg!==undefined)focusRoute(d.leg);
 if(d.place)highlight(d.place,false);
 if(b.id==='menu-toggle')menu(b.getAttribute('aria-expanded')!=='true');
 if(b.id==='scrim')menu(false);
 if(b.id==='previous'||b.id==='next')go(sections[sections.indexOf(current)+(b.id==='next'?1:-1)].id);
 if(b.id==='city-route'){map.closePopup();clearFocus();draw();fit(true)}
 if(b.id==='fit-route'){map.closePopup();clearFocus();draw()}
 if(b.id==='whole-route')go('overview');
 if(b.id==='retry-map'){base='online';offlineReason='';makeMap()}
 if(b.id==='reset'){fields.forEach(([k,,v])=>budget[k]=v);render()}
});
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.id==='basemap-select'){base=t.value;clearFocus();save('transportBase',base);offlineReason='';makeMap()}
 if(t.dataset.task!==undefined){save('task'+t.dataset.task,t.checked);progress()}
});
detail.addEventListener('input',e=>{if(e.target.id.startsWith('cash-')){const t=e.target;let v=Math.max(0,Math.min(999999,+t.value));if(v!==+t.value)t.value=v;budget[t.id.slice(5)]=v;sum()}});
addEventListener('hashchange',render);
addEventListener('keydown',e=>{if(e.key==='Escape'&&mobile())menu(false)});
matchMedia('(max-width:760px)').addEventListener('change',()=>menu(!mobile()));
let oldSize='';new ResizeObserver(()=>{const size=$('map').clientWidth;if(size&&size!==oldSize){oldSize=size;if(map&&current.map)fit()}}).observe($('map-panel'));
menu(!mobile());render();
