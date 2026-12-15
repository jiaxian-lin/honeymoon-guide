'use strict';
const $=id=>document.getElementById(id), detail=$('detail'), mobile=()=>matchMedia('(max-width:760px)').matches;
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('beijing27:'+k)??'null')??d}catch{return d}};
const save=(k,x)=>{try{localStorage.setItem('beijing27:'+k,JSON.stringify(x))}catch{}};
const link=(title,url)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+title+' ↗</a>';
const amap=(name,word=name)=>link(name,'https://uri.amap.com/search?keyword='+encodeURIComponent(word)+'&city=北京&callnative=1');
const find=id=>id==='xmn'?link('高德地图','https://ditu.amap.com/place/B0FFFPD37M'):amap('高德地图',POI[id][5]||POI[id][0]);
const refs=keys=>'<div class="article-sources">'+keys.map(k=>link(k,sources[k])).join('')+'</div>';
const h=t=>'<h3 class="section-title">'+t+'</h3>', p=t=>'<div class="text-block"><p>'+t+'</p></div>',note=t=>'<aside class="note">'+t+'</aside>';
const card=(a,b,c='')=>'<div class="box"><strong>'+a+'</strong><p>'+b+'</p>'+c+'</div>';
const tab=(id,t)=>'<a class="shortcut" href="#'+id+'">'+t+' →</a>';
const checklist=[
 ['酒店留房','选择 12 月 30 日入住、1 月 3 日退房。确认三位成人各一张床，备注 31 日凌晨两点左右抵店，要求保留至到店。'],
 ['12 月 24 日起 · 天安门广场','在“天安门广场预约参观”预约 31 日白天时段，提前 1–7 天办理。留意对应安检口。'],
 ['12 月 24 日 20:00 · 故宫','在“故宫博物院”小程序抢 31 日下午票，最早 11:00 进。实名填写三人信息，珍宝馆与钟表馆另外选。'],
 ['海淀两园与天坛','圆明园买含西洋楼的通票。颐和园买大门票，佛香阁看外景。天坛买含祈年殿的联票。清华和北大仅校外合影。'],
 ['1 月 2 日 · 雍和宫与长城','查“雍和宫游客信众服务”假日公告。慕田峪选门票、往返摆渡、封闭缆车双程，预约往返车。'],
 ['提前两三天 · 最后核对','核对两段航班与航站楼、雍和宫交通管制、跨年地铁末班车、山区风力和缆车公告。'],
 ['证件与电量','身份证原件、银行卡、手机充电器、符合乘机规定的充电宝、耳机。把酒店地址、车牌和订单截图另存。'],
 ['北京冬季穿搭','保暖内层、抓绒、防风羽绒服、保暖裤、厚袜、防滑鞋。帽子盖耳，带围巾、手套、润唇膏和保温杯。']
];
const flights=[['pek','12.31 · 00:30','首都机场 T3 到达','12 月 30 日 21:30 厦门高崎 T4 起飞，跨夜抵京。已过机场线常规末班车时间。'],['hotel','预计 02:00','崇文门 · 首晚入住','跟指示牌到出租车候车区或网约车指定区，三个人同乘。行李多时先确认后备厢空间。','夜间打车'],['cao','01.03 · 07:30 出门','草桥换乘','从崇文门乘 5 号线到宋家庄，换 10 号线经角门东方向到草桥。跟大兴机场线标识走，另留换乘时间。','地铁 5 → 10 号线'],['pkx','目标 09:15 抵达','大兴机场出发','草桥至大兴机场普通票按 35 元/人预留。11:55 大兴起飞，14:55 抵达高崎 T4。若打车，前一晚约好车并预留堵车时间。','大兴机场线']];
const sections=[
 {id:'overview',nav:'全程地图与行程',title:'全程地图与行程 · 北京跨年',k:'THE BIG PICTURE',heading:'三个人去北京，\n在鼓楼下迎新年。',intro:'从厦门飞到北京，沿中轴线走进故宫，在昆明湖边等日落，再一起登上慕田峪。五天四晚，三个白天逛北京。',tags:['12.30 — 01.03','3 人 · 5 天 4 晚','地铁＋步行'],map:true,group:'旅程总览'},
 ...days.map((d,i)=>({...d,map:true,k:'DAY 0'+(i+1)+'   /   '+d.date+'  '+d.week,group:'每日行程'})),
 {id:'flights',nav:'航班与机场接送',title:'厦门往返 · 两座机场',k:'ARRIVAL & DEPARTURE',heading:'首都机场进，\n大兴机场出。',intro:'去程跨夜，回程换机场。以下按航班截图安排，出发前以实际出票信息为准。',tags:['厦门 XMN','首都 PEK','大兴 PKX'],map:true,group:'出行准备',stops:flights,color:'#a2753b',links:['首都机场线','北京地铁'],tip:'首晚要订 12 月 30 日。24 小时前台不保证订单整夜保留，订完务必告知凌晨到店时间。'},
 {id:'prepare',nav:'预约与行李清单',title:'预约日历与行李清单',k:'BEFORE YOU GO',heading:'先约故宫，再定游园顺序。',intro:'按顺序勾选。进度保存在这个浏览器里，换设备不会同步。',group:'出行准备'},
 {id:'stay',nav:'住宿与房价',title:'住在地铁旁 · 三家三床房',k:'WHERE TO STAY',heading:'住四晚，每人一张床。',intro:'12 月 30 日入住，1 月 3 日退房。按 3 成人、1 间、4 晚查价。三家均标有窗、独卫及 24 小时前台，距离为平台标注。',group:'旅行手记'},
 {id:'traffic',nav:'逐段交通与导航',title:'五天交通与换乘',k:'GETTING AROUND',heading:'从崇文门出发。',intro:'按崇文门速8精选酒店规划。用时为估算，含通常步行和换乘，不含景点排队。点高德按当时路况重新规划，节日管制和出入口以现场为准。',group:'旅行手记'},
 {id:'food',nav:'北京吃什么',title:'三天的北京味道',k:'AT THE TABLE',heading:'铜锅涮肉，烤鸭和胡同小吃。',intro:'午餐快一点，日落前的时间留给景点。正餐安排在当晚散步的地方，三个人一起点菜。',group:'旅行手记'},
 {id:'cost',nav:'开销总览',title:'开销总览 · 三人分摊',k:'TRAVEL BUDGET',heading:'这一趟，每个人花多少？',intro:'房费与包车三人平摊，其余按人计算。输入实际价格即可重算，修改仅保存在本机。',group:'旅行手记'}
];
let current,filter=0,base=load('transportBase','online'),map,layer,marks={},tileTimer,offlineReason='',selection='',generation=0;
const routeColor=i=>days[i-1]?.color||'#a2753b';
function overview(){return tab('traffic','五天逐段交通与导航')+'<div class="overview-days">'+days.map((d,i)=>`<a class="day" href="#${d.id}" style="--day:${d.color}"><span>${d.date}　${d.week} <em>0${i+1} ↗</em></span><strong>${d.title}</strong><small>${d.stops.slice(d.ticket?0:1).map(s=>POI[s[0]][0]).join(' → ')}</small></a>`).join('')+'</div>'+h('先记住这三件事')+p('12 月 24 日 20:00 约故宫。首晚从 30 日起订。回厦门要去大兴机场。')+tab('prepare','预约清单')+tab('cost','预算估算')+refs(['路线灵感'])}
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
 return c.id==='day2'&&i===4?'<details class="bypass"><summary>跳过鸟巢，直接回酒店</summary>'+travelCard(c,'skip',inline)+'</details>'+item:item
}
function timeline(c){return ticket(c)+(c.id==='flights'?tab('departure','12.30 去程详情')+tab('return','01.03 返程详情'):'')+c.stops.map(([id,time,name,desc,mode],i)=> (i?connections(c,i-1):'')+`<section class="point"><button class="stop" data-place="${id}" aria-pressed="false"><span class="stop-number">${i+1}</span><span><b>${time}</b><strong>${name}</strong><small>${desc}</small></span></button><div class="mini">${find(id)}${visits[id]?'　'+navLink(visits[id]):''}</div></section>`).join('')+(itinerary[c.id].length===c.stops.length?connections(c,c.stops.length-1):'')+note(c.tip)+refs(c.links)+(c.ticket?tab('stay','酒店与电话')+tab('flights','机场接送'):tab('traffic','分段交通')+tab('food','附近吃什么'))}
function prepare(){return '<div class="meter" id="progress"></div>'+checklist.map(([name,desc],i)=>(i===6?h('收拾行李'):'')+`<label class="task"><input type="checkbox" data-task="${i}" ${load('task'+i,false)?'checked':''}><span><strong>${name}</strong><small>${desc}</small></span></label>`).join('')+note('如果 31 日故宫票没约到，12 月 25 日 20:00 改约 1 月 1 日，同步调整广场日期，把两园换到 31 日。节假日以官方新公告为准。')+refs(['广场预约','故宫订票','圆明园','颐和园','雍和宫','天坛','长城缆车'])}
function stay(){return note('2026 年 12 月 15 日 Trip.com 含税报价快照，尚未预订。优惠、取消条款与余房可能变化。')+hotels.map(([id,name,cost,no,type,addr,dist,tel,cut,why],i)=>card(name,`<b>¥${cost} / 四晚</b>　人均 ¥${Math.round(cost/3)}<br>${type}　·　${dist}<br>${addr}　<a href="tel:${tel}">${tel}</a><br>${why}<br>查询时显示 ${cut} 前可免费取消。`,find(id)+'　'+link('同日期查房','https://www.trip.com/hotels/detail/?cityId=1&hotelId='+no+'&checkIn=2026-12-30&checkOut=2027-01-03&adult=3&children=0&crn=1&curr=CNY')+'　'+tab('cost-'+i,'按这家算预算'))).join('')+h('给酒店的晚到备注')+p('您好，我们三位成人订了 12 月 30 日起的四晚，航班 31 日凌晨才落地，预计凌晨两点左右到店。麻烦确认整晚留房，并备注晚到，谢谢。')}
function traffic(){return days.map((c,j)=>`<details class="ride-day" ${j===0?'open':''}><summary>${c.date}　${c.nav}</summary>${itinerary[c.id].map((_,i)=>connections(c,i,false)).join('')}${c.id==='day3'?note(visits.wall.hint):''}${tab(c.id,'查看当天地图')}</details>`).join('')+h('导航与地图')+p('路程按地图估算。高德会重新选路，车站出口以站内标识为准。街道图实线按公开道路或轨道绘制。虚线表示站内衔接、部分景区动线、安检区或航班，仅供参考。')+refs(['北京地铁','站间信息','崇文门出口','天坛东门出口','雍和宫出口','前门出站','大兴机场线','首都机场出租车','景区摆渡车'])+p(link('© OpenStreetMap 贡献者 · ODbL','https://www.openstreetmap.org/copyright')+'　'+link('FOSSGIS / OSRM','https://routing.openstreetmap.de/about.html'))+h('包车询价时可以直接发')+note('1 月 2 日三位成人，预计 11:10 从雍和宫附近出发，去慕田峪长城游客中心，约 15:30 返程，送至前门大街南侧珠市口站附近。请报全程含高速费、停车费和等候费的价格，说明超时收费、节假日加价、取消条件和上下车位置。')+p('包车预算合计 540–900 元，尚未取得报价。若改乘旅游专线，需重新排天坛和雍和宫，先确认末班返程。')+refs(['北京地铁','慕田峪游览'])+tab('flights','两座机场的走法')}
function food(){return card('12.31　银锭桥边涮羊肉','出故宫前先垫点简餐。傍晚在银锭桥附近吃铜锅涮肉，先点手切羊肉、白菜、冻豆腐和烧饼，蘸麻酱。想换口味就去烟袋斜街吃炙子烤肉。',amap('鸦儿李记','鸦儿李记涮肉银锭桥店')+'　'+amap('烤肉季','烤肉季饭庄烟袋斜街店'))+card('01.01　西苑午饭，回城吃热菜','北大西门拍完照，在西苑附近找炸酱面或饺子。若去鸟巢，晚餐可在奥体附近吃羊蝎子。若直接回酒店，崇文门附近吃家常菜更省路。',amap('西苑炸酱面')+'　'+amap('懂羊帝','懂羊帝羊蝎子小关店')+'　'+amap('崇文门京菜'))+card('01.02　前门吃烤鸭','上午随身带水和简餐。返城后先查四季民福等位，三人可以先点一只烤鸭、一道素菜，按食量加菜。排队太久就去鲜鱼口，尝试炒肝、包子、豌豆黄。',amap('四季民福','四季民福烤鸭店前门店')+'　'+amap('天兴居','天兴居鲜鱼口店'))+note('每天每人预留 120–180 元。跨年酒水和纪念品另算。以上是顺路备选，节日营业时间、等位规则和价格以门店为准。')+refs(['北京餐馆'])}
const fields=[['room','四晚房费 · 三人合计',1392],['car','长城包车 · 三人合计',720],['meal','三天餐饮 · 每人',450],['ride','机场与市内交通 · 每人',185],['flight','往返机票 · 每人',0],['other','其他费用 · 每人',0]];
const budget={...Object.fromEntries(fields.map(([k,,v])=>[k,v])),...load('cost',{})};
function cost(){
 return '<div class="bill" aria-live="polite" id="bill"></div><label class="choose">住宿方案<select id="pick">'+hotels.map((a,i)=>'<option value="'+i+'">'+a[1]+'</option>').join('')+'<option value="-1">手动填写房费</option></select></label><div class="cash">'+fields.map(([k,n])=>`<label>${n}<input id="cash-${k}" type="number" step="1" min="0" max="999999" inputmode="numeric" value="${Number(budget[k])||0}"></label>`).join('')+'</div><button id="reset">恢复参考预算</button>'+note('默认以房价快照和各项预留区间的中间值计算。机票未计入，请填实际出票价。餐饮每人 360–540 元，市内及机场交通每人 135–235 元，长城往返包车共 540–900 元。')+h('成人门票明细 · 每人 355 元')+p('故宫 40 ＋ 珍宝馆 10 ＋ 钟表馆 10 ＋ 景山 2 ＋ 圆明园通票 25 ＋ 颐和园 20 ＋ 天坛联票 28 ＋ 雍和宫 25 ＋ 慕田峪 195。长城已含往返摆渡和封闭缆车。两馆可选，均按成人全票预留。')+tab('stay','对比三家酒店')
}
function sum(){
 const {room,car,ride,meal,flight,other}=budget,total=room+car+(355+ride+meal+flight+other)*3;
 $('pick').value=hotels.findIndex(a=>a[2]===room);
 $('bill').innerHTML='<span>预计每人　'+(flight?'含机票':'未含机票')+'</span><strong>¥ '+Math.round(total/3).toLocaleString()+'</strong><span>三人合计 ¥ '+Math.round(total).toLocaleString()+'　·　含门票 ¥ 1,065</span>';save('cost',budget)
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
  if(focused)groups=[activeLeg==='skip'?skipNest:groups[+activeLeg]];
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
  const dashed=sketch||s.key.startsWith('~');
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
 let id=location.hash.slice(1);if(/^cost-[012]$/.test(id)){budget.room=hotels[+id.at(-1)][2];history.replaceState(null,'','#cost');id='cost'}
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
function progress(){const n=detail.querySelectorAll('input:checked').length;$('progress').innerHTML='<progress max="8" value="'+n+'"></progress> 已完成 '+n+' / 8'}
let last='';sections.forEach((c,i)=>{if(last!==c.group){last=c.group;$('chapter-nav').insertAdjacentHTML('beforeend','<div class="nav-group">'+last+'</div>')}
 $('chapter-nav').insertAdjacentHTML('beforeend',`<button class="chapter-link" data-chapter="${c.id}"><span class="nav-number">${c.date||('0'+(i+1)).slice(-2)}</span>${c.nav}</button>`)});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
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
 if(t.id==='pick'){if(+t.value===-1){$('cash-room').focus();return}budget.room=hotels[+t.value][2];$('cash-room').value=budget.room;sum()}
});
detail.addEventListener('input',e=>{if(e.target.id.startsWith('cash-')){const t=e.target;let v=Math.max(0,Math.min(999999,+t.value));if(v!==+t.value)t.value=v;budget[t.id.slice(5)]=v;sum()}});
addEventListener('hashchange',render);
addEventListener('keydown',e=>{if(e.key==='Escape'&&mobile())menu(false)});
matchMedia('(max-width:760px)').addEventListener('change',()=>menu(!mobile()));
let oldSize='';new ResizeObserver(()=>{const size=$('map').clientWidth;if(size&&size!==oldSize){oldSize=size;if(map&&current.map)fit()}}).observe($('map-panel'));
menu(!mobile());render();
