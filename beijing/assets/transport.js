// 顺序与每天的行程点对应。最后一段为回程。~ 表示园内动线示意，- 表示反向。
const modes={rail:['地铁','#7950a0','bus'],walk:['步行','#187652','walk'],car:['打车','#176a96','car'],coach:['慕巴士','#ae4831'],bus:['916 快','#275c77','bus'],plane:['航班','#a07221'],park:['景区接驳','#a07221']};
const step=(type,key,from,to,hint,title)=>({type,key,from,to,hint,title:title||modes[type][0]});
const foot=(...a)=>step('walk',...a),taxi=(...a)=>step('car',...a);
const metro=(key,from,to,title,hint)=>step('rail',key,from,to,hint,title);
const leg=(time,...steps)=>({time,steps});
const startWalk=foot('cw','崇文门速8','崇文门站','西花市大街向西，右转沿崇文门外大街向北，从 C 口进站。约 6–9 分钟。');
const endWalk=foot('-cw','崇文门站','崇文门速8','C 口出，沿崇文门外大街往南，左转进西花市大街，到 130 号。');
const homeRail=metro('-m2','前门','崇文门','2 号线','下一站为崇文门，坐 1 站下车。');
const viaWest=taxi('station','颐和园新建宫门','西苑站','出园后到新建宫门路允许上车处，三人同车到西苑地铁站。预留 10–20 分钟。');
const itinerary={
 departure:[leg('3 小时',step('plane','~out','厦门高崎 T4','北京首都 T3','21:30 起飞，次日 00:30 抵达。航线为示意。')),
 leg('40–65 分钟',taxi('night','首都机场 T3','崇文门速8','取行李后到 B1 出租车候车区排队。三人同车，目的地选速8精选酒店（北京崇文门同仁医院店），西花市大街 130 号。车程不含排队。'))],
 day1:[
 leg('约 50–65 分钟',startWalk,metro('hotelToHx','崇文门','惠新西街南口','5 号线','往天通苑北方向坐 9 站，在惠新西街南口换 10 号线。'),metro('hxToXtc','惠新西街南口','西土城','10 号线','往安贞门方向坐 5 站，经北土城、健德门、牡丹园到西土城。A 西北口出。'),foot('~zzWalk','西土城站 A 口','致真大厦南门','沿知春路北侧往西约 150 米，步行约 3–5 分钟。约了人先确认楼座及具体入口。')),
 leg('约 20–35 分钟',taxi('zzYuan','致真大厦南门','圆明园长春园东门','09:40 左右从知春路允许上车的地点叫车。三人同车，定位中关村北大街一侧的长春园东门，进园后按西洋楼指示走。')),
 leg('5–10 分钟',foot('qh','圆明园南门','清华大学西门','从绮春园宫门出，沿清华西路往东走到校门外。')),
 leg('20–25 分钟',foot('bd','清华大学西门','北京大学西门','沿清华西路向西接海淀三山五园绿道，转颐和园路往南，绕到北大西门。不要穿校园。')),
 leg('60–75 分钟含午餐',taxi('west','北京大学西门','西苑站','在颐和园路可上车处叫车，到西苑站附近吃午饭，留约 35 分钟。'),taxi('gate','西苑站','颐和园北如意门','约 13:20 再出发，定位北如意门，入园后先往石舫方向。')),
 leg('65–90 分钟 · 可选',viaWest,metro('m4','西苑','海淀黄庄','4 号线','往天宫院方向坐 4 站，换 10 号线。'),metro('m10n','海淀黄庄','北土城','10 号线','往知春里方向坐 6 站，换 8 号线。'),metro('m8b','北土城','奥体中心','8 号线','往朱辛庄方向坐 1 站。'),foot('stadium','奥体中心站','鸟巢西侧','跟随奥林匹克公园指示向北，沿景观大道走约 15 分钟，在场馆间拍外景。')),
 leg('50–65 分钟',foot('-stadium','鸟巢西侧','奥体中心站','图示为从鸟巢直接南返。若去 E 口美食街或新奥，饭后从奥林匹克公园站坐 8 号线往瀛海，经奥体中心至前门换 2 号线，无需南行折返。'),metro('m8n','奥体中心','前门','8 号线','往瀛海方向坐 10 站，在前门站内换乘。'),homeRail,endWalk)],
 day2:[
 leg('20–30 分钟',startWalk,metro('m5s','崇文门','天坛东门','5 号线','往宋家庄方向坐 2 站，经磁器口到天坛东门，A 口出。')),
 leg('35–45 分钟',metro('m5n','天坛东门','雍和宫','5 号线','回到天坛东门站 A 口，往天通苑北方向坐 8 站，F 口出。'),foot('lama','雍和宫站 F 口','雍和宫入口','沿雍和宫大街向南步行约 5 分钟到牌楼。')),
 leg('20–30 分钟',foot('toLamaMetro','雍和宫入口','雍和宫站 C 口','出牌楼后沿雍和宫大街向北，到 2 号线入口，预留安检时间。'),metro('lamaEast','雍和宫','东直门','2 号线','往东直门方向坐 1 站，C 口出。11:30 前找到慕巴士集合点，按订单通知候车。')),
 leg('12:00–约 13:30',step('coach','muRoad','东直门 C 口','慕田峪景区停车场','11:50 前集合，三人只买去程，参考每人 40 元。上车说明返程自理，确认摆渡票和下车点。节日堵车先取消湖边散步。')),
 leg('40–50 分钟 · 可选',taxi('yanTaxi','慕田峪景区停车场','雁栖湖公园','15:30 以前能坐上车、预计 16:30 前能抵达再去。三人一车约 60–90 元，目的地选雁栖湖公园，别选雁栖湖站。')),
 leg('20–30 分钟',taxi('huaiTaxi','雁栖湖公园','怀柔汽车站','16:50 左右开始叫车，17:00 离开。三人一车约 30–50 元，目的地选怀柔汽车站 916 快上车点。')),
 leg('约 1.5–2.5 小时',step('bus','huaiRoad','怀柔汽车站','东直门枢纽站','认准 916 快，往东直门枢纽站方向坐到终点。争取 18:00 前上车，每人预留 12 元。使用公交码时上下车都刷码。'),foot('toDinner','东直门枢纽站','簋街东段','沿东直门内大街向西走约 20 分钟。晚点或太冷就从枢纽直接进 2 号线。')),
 leg('35–45 分钟',foot('fromDinner','簋街东段','东直门站','饭后沿东直门内大街向东返回地铁站，约 10 分钟。'),metro('eastHome','东直门','崇文门','2 号线','往东四十条方向坐 5 站，经朝阳门、建国门、北京站，到崇文门下车。'),endWalk)],
 day3:[
 leg('25–35 分钟',startWalk,metro('m2','崇文门','前门','2 号线','下一站为前门，坐 1 站下车。'),foot('~square','前门站','天安门广场','优先看 C 口指示，步行至预约对应的安检口。另留排队时间，遇封口听现场引导。')),
 leg('20–30 分钟',foot('~gatewalk','天安门广场','故宫午门','从广场北侧按指引走地下通道，过金水桥，穿天安门、端门至午门。管控时按现场分流。')),
 leg('5–10 分钟',foot('palace','神武门','景山公园南门','出故宫向北，走过街通道到景山南门。')),
 leg('30–35 分钟',foot('lakeside','景山西门','银锭桥','沿景山西街北行，经景山后街转地安门内大街，过地安门路口，沿前海东沿到桥边。')),
 leg('10–15 分钟',foot('tower','银锭桥','鼓楼','过桥走烟袋斜街，到地安门外大街后左转向北看鼓楼。')),
 leg('35–50 分钟',foot('to8','鼓楼','什刹海站','沿地安门外大街往南走约 7 分钟。若已过末班车，走到允许上车的路段叫车回酒店。'),metro('m8','什刹海','前门','8 号线','往瀛海方向坐 5 站，在前门站内换乘。'),homeRail,endWalk)],
 return:[
 leg('50–70 分钟',startWalk,metro('m5a','崇文门','宋家庄','5 号线','往宋家庄方向坐 5 站到终点，换 10 号线。'),metro('m10','宋家庄','草桥','10 号线','往石榴庄方向坐 5 站，经大红门、角门东、角门西到草桥。跟大兴机场线指示换乘，预留 10–15 分钟。')),
 leg('预留 35 分钟',metro('air','草桥','大兴机场','大兴机场线','往大兴机场方向坐 2 站，经大兴新城。普通票每人 35 元，另计市内地铁费。下车按国内出发指示上楼。')),
 leg('3 小时',step('plane','~back','北京大兴','厦门高崎 T4','11:55 起飞，14:55 抵达。航线为示意。'))]
};
itinerary.flights=[itinerary.departure[1],...itinerary.return.slice(0,2)];
const skipNest=leg('约 75–95 分钟',viaWest,metro('m4back','西苑','宣武门','4 号线','往天宫院方向坐 15 站，在宣武门换 2 号线。'),metro('m2back','宣武门','崇文门','2 号线','往和平门方向坐 3 站，经前门到崇文门。'),endWalk);
const skipLake=leg('约 35–50 分钟',taxi('directTaxi','慕田峪景区停车场','怀柔汽车站','若 15:30 还在山上、叫不到车或天气不佳，下山后直接打车去怀柔汽车站，接下方 916 快回东直门。按实际车费修改预算。'));
const bypassFor=id=>id==='day2'?skipLake:skipNest;
const visits={
 palace:foot('~palace','午门','神武门','沿中轴线由南向北游览。'),
 hill:foot('~hill','景山南门','景山西门','上万春亭后沿西侧步道下山。'),
 yuan:foot('~yuan','长春园东门','绮春园宫门','西洋楼遗址游览后向南出园。'),
 yi:foot('~yi','北如意门','新建宫门','经石舫、长廊、十七孔桥出园。'),
 temple:foot('tiantan','天坛东门站','祈年殿','从 A 口步行进东门，游完原路返回。'),
 wall:step('park','~wall','景区停车场','慕田峪长城','先到游客中心，步行至摆渡站，坐摆渡车至检票区，再乘封闭缆车。下山原路返回。')
};

// 景区通行按主要地标示意，广场安检通道由当天分流决定。
const placeXY=k=>POI[k].slice(3,5);
Object.assign(paths,{
 '~zzWalk':[[39.975422,116.346727],placeXY('zz')],
 '~out':[placeXY('xmn'),placeXY('pek')], '~back':[placeXY('pkx'),placeXY('xmn')],
 '~square':[paths.m2.at(-1),[39.8995,116.3897],[39.9011,116.3898],placeXY('square')],
 '~gatewalk':[placeXY('square'),[39.9066,116.3913],[39.9079,116.3913],[39.9119,116.39095]],
 '~palace':[[39.9119,116.39095],placeXY('palace'),paths.palace[0]],
 '~hill':[paths.palace.at(-1),placeXY('hill'),paths.lakeside[0]],
 '~yuan':[paths.zzYuan.at(-1),placeXY('yuan'),[40.0122,116.3027],[40.009,116.3026],[40.004,116.3067],paths.qh[0]],
 '~yi':[paths.gate.at(-1),[39.99674,116.26368],[39.9978,116.265],[39.9958,116.2678],[39.9959,116.2734],[39.9945,116.2741],[39.9902,116.274],placeXY('yi'),paths.station[0]],
 '~wall':[paths.muRoad.at(-1),[40.41643,116.53789],[40.41841,116.54157],[40.42424,116.55085],[40.42955,116.55585],[40.43114,116.55776],[40.434,116.557]]
});
const trace=s=>s.key.startsWith('-')?[...paths[s.key.slice(1)]].reverse():paths[s.key];
const distLabel=s=>{
 const m=meters[s.key.replace(/^-/,'')];
 return !m?'':m<1000?Math.round(m/10)*10+' 米':(m/1000).toFixed(1)+' 公里';
};
// 路线存 WGS84，高德 URI 使用 GCJ-02。
function amapPoint([lat,lon],name){
 const pi=Math.PI,rad=lat*pi/180,x=lon-105,y=lat-35;
 const wave=(n,a,b,c,d)=>2/3*(a*Math.sin(n*pi*b)+c*Math.sin(n*pi*d));
 const common=wave(x,20,6,20,2),r=Math.sqrt(Math.abs(x));
 const dy=-100+2*x+3*y+.2*y*y+.1*x*y+.2*r+common+wave(y,20,1,40,1/3)+wave(y,160,1/12,320,1/30);
 const dx=300+x+2*y+.1*x*x+.1*x*y+.1*r+common+wave(x,20,1,40,1/3)+wave(x,150,1/12,300,1/30);
 const e=.006693421622965943,v=1-e*Math.sin(rad)**2,a=6378245/Math.sqrt(v);
 return [(lon+dx*180/(a*Math.cos(rad)*pi)).toFixed(6),(lat+dy*v*180/(a*(1-e)*pi)).toFixed(6),encodeURIComponent(name)].join(',');
}
function navLink(s){
 if(s.type==='coach')return link('慕巴士班次与票价',sources.慕巴士午后班);
 const mode=modes[s.type][2];if(!mode||(s.key.startsWith('~')&&s.key!=='~zzWalk'))return '';
 const points=trace(s);
 return link('高德'+({bus:'公交',walk:'步行',car:'驾车'})[mode],'https://uri.amap.com/navigation?from='+amapPoint(points[0],s.from)+'&to='+amapPoint(points.at(-1),s.to)+'&mode='+mode+'&city=%E5%8C%97%E4%BA%AC&callnative=1');
}
function travelCard(c,i,inline=true){
 const bypass=i==='skip',group=bypass?bypassFor(c.id):itinerary[c.id][i],home=bypass||i===c.stops.length-1;
 const head=bypass?(c.id==='day2'?'长城直达怀柔汽车站':'不去鸟巢 · 直接回酒店'):home?'回酒店':c.id==='flights'&&i===1?'01.03 退房后':'下一段';
 const key=c.id+'-'+i;
 return `<section class="journey" id="leg-${key}"><header><b>${head}</b><span>${group.time}</span>${inline?'<button data-leg="'+i+'">看路线</button>':''}</header>`+
 group.steps.map(s=>`<div class="hop" style="--route:${modes[s.type][1]}"><div><b>${s.title}</b> ${s.from} → ${s.to}</div><p>${s.hint}</p><small>${distLabel(s)} ${navLink(s)}</small></div>`).join('')+'</section>';
}
