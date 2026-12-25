// 按本次游览范围区分入园、入馆和仅在外面合影。办理状态只写入本机。
const ticketSites={
 慕巴士午后班:sources.慕巴士午后班,复班公告:sources.复班公告,雁栖湖公园:sources.雁栖湖公园,
 '916快车时刻':sources['916快车时刻'],北京公交:sources.北京公交,
 广场预约入口:'https://yuyue2026.tamgw.beijing.gov.cn/web/index.html#/index',
 广场预约提示:sources.广场预约,
 故宫订票指引:'https://ticket.dpm.org.cn/',
 故宫参观须知:'https://www.dpm.org.cn/singles_detail/259831.html',
 畅游公园扫码购票:'https://www.bjgyol.com.cn/',
 市属公园购票说明:'https://english.beijing.gov.cn/12345hotline/faqs/all/202507/t20250722_4155052.html',
 圆明园购票码:'https://www.yuanmingyuanpark.cn/pw/mmp/202004/t20200430_4402176.html',
 圆明园票价:sources.圆明园,
 雍和宫购票码:'https://piao.yonghegong.cn/',
 雍和宫购票说明:'https://www.yonghegong.cn/2017-01/05/content_40043509.htm',
 慕田峪官方订票:'https://www.mutianyugreatwall.com/cnTickets',
 长城购票须知:sources.景区摆渡车,
 清华入校说明:'https://www.tsinghua.edu.cn/zjqh/syxx/xycg.htm',
 北大入校预约:'https://visitor.pku.edu.cn/'
};
const parkChannel={wx:'畅游公园',channel:'微信公众号',links:['畅游公园扫码购票','市属公园购票说明']};
const bookings={
 palace:{name:'故宫博物院',task:'palace270102',date:'01.02 下午',level:'must',tag:'须提前预约',when:'常规 12 月 26 日 20:00 开放',
  wx:'故宫博物院',channel:'微信小程序',links:['故宫订票指引','故宫参观须知'],
  how:'进入购票页，选 1 月 2 日下午场，添加 3 位观众，核对姓名、证件号码和票种后付款。先确保三人都有大门票，珍宝馆、钟表馆按需另选。',
  tip:'不售当日票。下午票最早 11:00 检票，计划 11:30 从午门进。若只约到故宫，可从东侧沿筒子河经阙左门前往午门，跳过广场。'},
 square:{name:'天安门广场',task:'square270102',date:'01.02 上午',level:'must',tag:'免费实名预约',when:'12 月 26 日至 1 月 1 日办理',
  wx:'天安门广场预约参观',channel:'微信小程序',links:['广场预约入口','广场预约提示'],
  how:'选个人预约 → 1 月 2 日上午 → 添加三位参观人 → 按页面提示确认安检口并提交。在预约记录里核对日期、时段和三人信息。',
  tip:'提前 1–7 天办理。你们上午先逛广场，下午再进故宫，按两个行程分别预约。只看广场，不用约天安门城楼。'},
 wall:{name:'慕田峪长城',task:'wall270101',date:'01.01 午后',level:'must',tag:'实名预约购票',when:'现在可查票 · 提前 30 天内',
  links:['慕田峪官方订票','长城购票须知'],
  how:'先问慕巴士能否代订、是否赠送摆渡。自行购票时打开景区官网，选 1 月 1 日日场，填写三人实名信息。核对订单是否包含门票、往返摆渡车、双程封闭式缆车，缺哪项再单买。',
  tip:'去 14 号敌楼选封闭缆车，索道和滑道的票不通用。出发前查风雪停运通知，单程巴士需另订。'},
 lama:{name:'雍和宫',task:'lama270101',date:'01.01 上午',level:'early',tag:'建议提前买',when:'1 月 1 日可选时就买',
  wx:'雍和宫游客信众服务',channel:'微信公众号',links:['雍和宫购票码','雍和宫购票说明'],
  how:'进入预约购票 → 入园日期选 1 月 1 日 → 立即预约 → 选票种和 3 张票，逐人填写实名信息，支付后在订单管理核对。',
  tip:'常规也可在票务处理中心现场买。当天 10:50 要离开去东直门，建议先买好。元旦如有特别安排，以公众号通知为准。'},
 yuan:{name:'圆明园',task:'yuan1231',date:'12.31 上午',level:'early',tag:'建议提前买',when:'建议 12 月 30 日前查票',
  wx:'圆明园遗址公园',channel:'微信公众号',links:['圆明园购票码','圆明园票价'],
  how:'进入公园购票，选 12 月 31 日，买 3 张含西洋楼遗址的通票，支付后核对订单。我们从长春园东门进，去看大水法、海晏堂和黄花阵。',
  tip:'单买大门票不含西洋楼。此次不去正觉寺，无需另约圆明园博物馆。'},
 hill:{...parkChannel,name:'景山公园',task:'hill270102',date:'01.02 下午',level:'flex',tag:'可现场买',when:'可从 12 月 26 日起查票',
  how:'选景山公园 → 1 月 2 日 → 3 张大门票。也可以出故宫后到景山南门现场购票，进园登万春亭。',
  tip:'先确认故宫票再定景山。若故宫换日期，景山一起调整。'},
 yi:{...parkChannel,name:'颐和园',task:'yi1231',date:'12.31 下午',level:'flex',tag:'可现场买',when:'可从 12 月 24 日起查票',
  how:'选颐和园 → 12 月 31 日 → 3 张公园门票。从北如意门进，沿湖走到十七孔桥。',
  tip:'只看佛香阁外景，按本次路线买大门票即可。建议出发前买好。'},
 temple:{...parkChannel,name:'天坛公园',task:'temple270101',date:'01.01 上午',level:'flex',tag:'可现场买',when:'可从 12 月 25 日起查票',
  how:'选天坛公园 → 1 月 1 日 → 3 张联票。若页面分时段，选上午。计划 08:00 从东门进，先去祈年殿。',
  tip:'只买公园大门票进不了祈年殿院落。联票已含祈年殿，提前买好可少排一次队。'},
 qh:{name:'清华西门',tag:'校外合影免约',wx:'清华大学',channel:'微信公众号',links:['清华入校说明'],how:'只在校门外拍照。若想进校，在公众号选“参观清华”，按开放日实名预约，按预约指定校门进出。'},
 bd:{name:'北大西门',tag:'校外合影免约',wx:'参观北大',channel:'微信小程序',links:['北大入校预约'],how:'只在校门外拍照。若想进校，先看开放日，按小程序提示实名预约。两校的入校名额互不通用。'},
 nest:{name:'鸟巢与水立方',tag:'只拍外景',how:'在公共区域拍外景，不买场馆参观票。跨年夜如遇活动封控，按现场指示绕行，或直接回酒店。'},
 lake:{name:'什刹海',tag:'街区免约',how:'沿湖散步、走银锭桥和烟袋斜街，无需景点预约。'},
 drum:{name:'鼓楼',tag:'只拍外景',how:'只拍楼外和街景，无需预约登楼。1 月 2 日晚餐先看银锭桥附近的等位情况。'},
 meet:{name:'慕巴士 · 只订去程',task:'meet270101',date:'01.01 12:00',level:'must',tag:'单程车票',when:'先确认午班与三人余位',
  links:['慕巴士午后班','复班公告'],
  how:'官网公告计划 2027 年 1 月 1 日恢复午班，复班首日先确认实际发车和余位。打开慕巴士官网午后班页面，核对 1 月 1 日东直门 → 慕田峪，选 12:00 出发、单程、成人 3 人。每人参考 40 元。若页面打不开或只显示往返，请致电 <a href="tel:4006603560">400-660-3560</a> 确认单程订法。',
  tip:'11:50 前在东直门地铁站 C 口集合，以订单通知为准。告知工作人员自行返程，并核实摆渡票。'},
 yan:{name:'雁栖湖公园',tag:'免费滨水区',links:['雁栖湖公园'],how:'只走开放的滨水步道。出发前查看冬季公告，若现场限流或关闭，直接回怀柔汽车站。'},
 huai:{name:'怀柔汽车站',tag:'916 快返程',links:['916快车时刻','北京公交'],how:'查北京公交 916 快，起点选怀柔汽车站，终点为东直门枢纽站。节日出发前再次核对末班车。'}
};
function bookingBody(b){
 const channel=b.wx?`<div class="wx-row"><span>${b.channel} · <strong>${b.wx}</strong></span><button data-copy-wx="${b.wx}" aria-label="复制微信搜索名${b.wx}">复制名称</button></div>`:'';
 return channel+'<p>'+b.how+'</p>'+(b.tip?'<p class="ticket-tip">'+b.tip+'</p>':'')+
 (b.links?'<div class="ticket-links">'+b.links.map(k=>link(k,ticketSites[k])).join('')+'</div>':'');
}
function bookingInline(id){
 const b=bookings[id];if(!b)return '';
 return `<details class="ticket-info ${b.level||''}"><summary>${b.tag} · ${b.when||'查看说明'}</summary>${bookingBody(b)}${tab('prepare','全部预约与清单')}</details>`
}
function bookingCard(id){
 const b=bookings[id];
 return `<section class="ticket-info ticket-card ${b.level}"><div class="ticket-top"><span>${b.tag}</span>${b.date}</div><h4>${b.name}</h4><strong class="ticket-when">${b.when}</strong>${bookingBody(b)}
 <label class="ticket-check"><input type="checkbox" data-task="${b.task}" ${load('task'+b.task,false)?'checked':''}>已核对三人${id==='square'?'预约记录':id==='meet'?'单程车票':'门票'}</label></section>`
}
function prepare(){
 const task=(key,name,desc)=>`<label class="task"><input type="checkbox" data-task="${key}" ${load('task'+key,false)?'checked':''}><span><strong>${name}</strong><small>${desc}</small></span></label>`;
 const cards=ids=>'<div class="booking-grid">'+ids.map(bookingCard).join('')+'</div>';
 return `<div class="booking-plan"><strong>现在　</strong>先查慕巴士去程余位，再核对长城门票。<br><strong>12.24　</strong>查 12 月 31 日两园的票。<br><strong>12.25　</strong>查元旦天坛上午联票，确认雍和宫入场安排。<br><strong>12.26　</strong>约 1 月 2 日天安门广场上午场，20:00 抢同日故宫下午票。<br><strong>出发前　</strong>买好两园、天坛和雍和宫的票，复核节日公告。</div>`+
 '<div class="meter" id="progress" aria-live="polite"></div>'+
 h('优先预约')+cards(['palace','square','meet','wall'])+
 note('12 月 31 日先去致真大厦，再游圆明园和颐和园，1 月 1 日逛天坛、雍和宫和慕田峪，1 月 2 日去广场、故宫和景山。若已有旧日期的订单，先核对三人票面日期和退改规则。若 1 月 2 日故宫票没约到，保留广场和景山，午后提前去什刹海。节日安排以官方公告为准。')+
 h('元旦人多，建议先买')+cards(['yuan','lama'])+
 h('通常无需提前预约，可现场购票')+cards(['yi','temple','hill'])+
 h('只逛街区或拍外景')+p('什刹海、烟袋斜街、鼓楼外、簋街和鸟巢、水立方外景，按本次走法无需预约场馆。活动管控以现场为准。')+
 ['qh','bd'].map(k=>'<details class="ticket-info"><summary>'+bookings[k].name+' · 校外免约，入校怎么约</summary>'+bookingBody(bookings[k])+'</details>').join('')+
 h('住宿、到访与行李')+
 task(0,'崇文门速8 · 确认凌晨留房','核对 12 月 30 日起四晚的订单和三人床位。请前台确认留房至 31 日凌晨约 02:00。')+tab('stay','酒店电话与晚到备注')+
 task('zz1231','12 月 31 日 · 致真大厦','计划 09:10 到知春路 7 号南门。若需要入楼，提前联系接待人核对楼座与登记方式。仅到楼外可略过。')+tab('day1','查看致真大厦路线')+
 task('return9160101','1 月 1 日回城','出发前查雁栖湖公园开放情况和 916 快末班时间。下山晚就跳过湖边，直接去怀柔汽车站。')+
 tab('day2','查看长城、雁栖湖与返程路线')+
 task(5,'出发前两三天再核对','复核航站楼、各景点元旦安排、地铁末班车和雍和宫管制。去长城当天早上再查缆车运行。')+
 task(6,'证件与电量','三人带齐预约时使用的证件原件、手机、充电器和符合乘机规定的充电宝。订单和巴士联系方式另存在自己手机上。')+
 task(7,'北京冬季穿搭','保暖内层、抓绒、防风羽绒服、厚袜、防滑鞋、帽子、围巾、手套、润唇膏和保温杯。')+
 note('适用于 2026 年跨年及 2027 年元旦假期。查票日期是提醒，节假日放票和余量以官方页面为准。勾选仅记录本机进度，不会提交预约。')
}
async function copySearchName(button){
 const name=button.dataset.copyWx;
 try{
  await navigator.clipboard.writeText(name);
  button.textContent='已复制';
 }catch{
  const range=document.createRange();range.selectNodeContents(button.previousElementSibling.querySelector('strong'));
  const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);button.textContent='请手动复制'
 }
 setTimeout(()=>button.textContent='复制名称',2500)
}
