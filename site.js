(function(){
var $=function(s){return document.querySelector(s)};
var SL={d2:'project-character',d3:'project-story',d4:'project-aigc',d5:'project-ads',d6:'works',d7:'articles',d8:'skills'},chat={open:function(){},close:function(){}};
function where(){var h=location.hash.slice(1).split('?')[0].replace(/^demo-(?=character|story|aigc|ads)/,'project-');h={demos:'works',methods:'skills'}[h]||h;for(var k in SL)if(SL[k]==h)return k;return h=='chat'?'chat':''}
function sync(){var w=where();document.querySelectorAll('dialog[open]').forEach(function(d){if(d.id!=w)d.close()});if(w=='chat')chat.open();else chat.close();
 if(w&&w!='chat'){var d=document.getElementById(w);if(!d.open){d.showModal();d.querySelector('article').focus({preventScroll:true})}d.scrollTop=0;var c=d.querySelector('[aria-current]');c.parentNode.scrollLeft=c.offsetLeft-c.parentNode.clientWidth/2+c.offsetWidth/2}}
function go(w){var u='#'+(SL[w]||w),s=history.state&&history.state.in;if(where()){history.replaceState({in:s},'',u)}else history.pushState({in:1},'',u);sync()}
function home(){history.replaceState(null,'',location.pathname+location.search);sync()}
function leave(){if(history.state&&history.state.in)history.back();else home()}
addEventListener('popstate',sync);
document.querySelectorAll('[data-d]').forEach(function(x){x.onclick=function(){go(x.dataset.d)}});
document.querySelectorAll('.x').forEach(function(x){x.onclick=leave});
document.querySelectorAll('dialog').forEach(function(d){d.addEventListener('cancel',function(e){e.preventDefault();leave()})});
var DEMO={
 chat:function(i){var c=[['你们约好周六在旧书店见面。这一轮没有找出来。','约定？我们说过什么吗？','关键记忆没有进入上下文。先查这段约定有没有写入，再看检索为什么没召回。'],['你们约好周六在旧书店见面。','尊敬的顾客，已为您查询到周六到店的预约。','约定想起来了，可他把老朋友当成了顾客。要查角色卡里的关系，和提示词对口吻的约束。'],['你们约好周六在旧书店见面。','记得。周六，旧书店。我会给你留个靠窗的位置。','时间和地点都对，说话也像他。']][i];$('#mem').textContent=c[0];$('#mem').className=i?'':'off';$('#say').textContent=c[1];$('#why').textContent=c[2]},
 beat:function(i){var c=[['信封没有邮戳。她把它翻过来，背面的火漆上压着一枚小小的月牙。','多给一个线索，先不解释。'],['她刚摸到封口，哥哥一把按住了她的手。“这封信，你答应过我不拆的。”','让另一个人物阻止她。'],['她拆开信，只读了第一行就愣住了。那是她自己的笔迹，落款却是明天。','揭开一个和预期相反的事实。'],['她撕开信封，冲到站台边，举起信纸大喊：“停车！他还活着！”','把情绪推到最高点，让人物立刻行动。'],['她的手停在封口，直到末班车开走。那封信，她没拆。','停在答案揭晓之前。']][i];$('#story').textContent=c[0];$('#bwhy').textContent=c[1];document.querySelectorAll('.lv i').forEach(function(e,k){e.style.height=[36,58,76,100,24][k]+'%';e.className=k==i?'on':''})},
 img:function(i,fixed){var ok=i==3||fixed,V=[['浅灰','橙色'],['USB-C','Micro USB'],['含充电线','没有充电线']];document.querySelectorAll('[data-c]').forEach(function(e,k){var b=!ok&&k==i;e.textContent=V[k][b?1:0];e.className=b?'bad':''});
  $('#pb').setAttribute('fill',!ok&&i==0?'#f08a4b':'#aeb2bd');$('#port').innerHTML=!ok&&i==1?'<path d="M218 206h36l-6 16h-24z" fill="#33363f"/>':'<rect x="216" y="206" width="40" height="15" rx="7.5" fill="#33363f"/>';$('#cable').style.display=!ok&&i==2?'none':'';
  var m=$('#mark'),R=[[70,40,220,220],[204,194,64,40],[300,72,90,174]][i];m.style.display=ok?'none':'';if(R)['x','y','width','height'].forEach(function(a,k){m.setAttribute(a,R[k])});
  $('#iwhy').textContent=ok?'颜色、接口和配件都对得上，交给美工和运营核验。':'只改蓝框里的部分，构图和其他细节都不动。';$('#fix').hidden=ok;$('#fix').onclick=function(){DEMO.img(i,true)}},
 ad:function(i){var c=[[2.8,4,700,560,28,'可以小幅加预算','数据已同步，可售库存核准通过。由运营来执行。'],[2.7,3.2,390,360,20,'先观察','归因收入还可能变动，等数据回刷完再决定。'],[3.6,5.2,840,0,0,'拦下，不给加投建议','组合商品的可售库存还没核准。回报再高，也不能放行。']][i],b=document.querySelectorAll('.bars i');b[0].style.height=c[0]/5.2*100+'%';b[1].style.height=c[1]/5.2*100+'%';$('#roi').textContent='每花 1 元，带回 '+c[0].toFixed(1)+' 元，现在是 '+c[1].toFixed(1)+' 元';$('#book').textContent=c[2]+' 件';$('#avail').textContent=c[3]?c[3]+' 件':'未核准';$('#days').textContent=c[4]?c[4]+' 天':'算不出来';$('#vt').textContent=c[5];$('#vp').textContent=c[6];$('.verdict').className='verdict'+(i==2?' stop':'')}};
document.querySelectorAll('.tabs').forEach(function(g){var B=[].slice.call(g.children),f=function(i){B.forEach(function(b,k){b.setAttribute('aria-pressed',k==i)});DEMO[g.dataset.t](i)};B.forEach(function(b,i){b.onclick=function(){f(i)};if(b.getAttribute('aria-pressed')=='true')f(i)})});
var secs=[].slice.call(document.querySelectorAll('main>section')),links=[].slice.call(document.querySelectorAll('nav a:not(.cv)')),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
links.forEach(function(l,i){l.onclick=function(e){e.preventDefault();if(where())home();secs[i].scrollIntoView({behavior:calm?'auto':'smooth'})}});
var cur=-1;
/* 点机器人聊天 */
var busy=0;(function(){var R=document.documentElement,box=document.getElementById('chat'),log=document.getElementById('log'),q=document.getElementById('q'),ask=document.createElement('div'),send=box.querySelector('form button'),bot=document.querySelector('.bot'),hist=[];
var QA={"best": ["他最拿得出手的结果是什么？", "广告与库存决策 Agent，已在内部使用。他是项目负责人，产品设计由他主导。\n· 核对一次数据：约 30 分钟缩短到 5 分钟内，对账一致率 98% 以上\n· 找出一个错误出在哪：1.5 天缩短到 2 小时\n· 关键数字都能查到出处，库存没核准，加投建议会被拦下\n如果更看重赚钱：彩云小梦的角色语音包首月卖出 1.2 万份，定价和购买流程由他主导，销量是团队成果。", ["test", "own", "money"], "成果|成绩|结果|数据|指标|亮点|业绩"], "own": ["哪些是他自己做的？", "彩云小梦的指标都是团队成果。他负责剧情续写和角色互动的产品设计，主导语音包的规格、定价和购买流程，模型策略是参与。\n智汇这边他是项目负责人，和 7 人产研测团队一起做：商品图流程和决策 Agent 的产品设计由他主导，也负责模型选型和交付。", ["hands", "bug", "jd"], "团队|自己做|亲自|分工|负责|角色是什么|贡献"], "nomodel": ["哪些事他不让模型做？", "算数、取数，还有花钱的决定。\n早期让模型自己写 SQL，取数不稳定，指标也容易算错。他改成固定 SQL 和 API 取数、程序算指标，模型只负责听懂问题、分析原因、提建议。库存没核准时，广告回报再好，规则也会拦下加投建议。", ["bug", "test", "game"], "SQL|sql|规则|幻觉|不让模型|边界|Agent|agent|库存|广告"], "bug": ["模型答错了，他怎么查？", "一段一段查，先找到从哪一步开始错的。\n· 决策 Agent：用 Trace / Span 分段看取数、平台处理、模型执行和结果校验。定位一个 Bad Case 从 1.5 天缩短到 2 小时。\n· AI 角色出戏：先看关键记忆有没有被召回。没召回就查检索策略，召回了还跑偏，就查角色卡和提示词。", ["test", "cost", "own"], "出错|排查|答错|Bad|bad|出戏|记忆|RAG|rag|召回|OOC"], "test": ["改了一版，怎么知道没变差？", "同一批真实案例，新旧两版各跑一遍，对比结果。\n他把真实的 Bad Case 做成回归集，比如广告回报下降的案例。用大模型打分时，会先拿人工评审的结果校准它，再信它的分数。", ["cost", "bug", "jd"], "评测|评估|测试|回归|上线|灰度|变差|Judge|judge"], "cost": ["选模型和控成本，他怎么做？", "便宜的先试，贵的只用在定稿。\n做商品图时，先用成本较低的 FLUX 试场景和氛围，美工选定构图后，才用 Seedream 精修。画错了只重画那一处，不整张重来。\n他选模型主要比三样：生成质量、首字延迟和调用成本。在 AI 应用平台里，他还设计了 Token 成本监控。", ["nomodel", "money", "hands"], "成本|选型|选模型|便宜|贵|Token|token|FLUX|Seedream|商品图|图片|多模态|延迟"], "money": ["他做过能赚钱的功能吗？", "做过。彩云小梦的角色语音包，规格、定价和购买流程都由他主导，首月卖出 1.2 万份。\n另外，他设计了“情感节拍器”，让作者自己定剧情节奏。团队成果里，章节付费解锁率提升了 13 个百分点。", ["own", "bug", "jd"], "商业化|付费|赚钱|收入|定价|语音包|变现|留存|增长|续写|剧情"], "hands": ["他自己能动手做原型吗？", "能。他用 Cursor、Claude Code 和 Codex 接模型 API，独立搭能跑的 MVP。\n网站的“个人作品”里有三个能直接打开：SKU 利润体检（在开源项目上改造）、跨境电商诊断器，还有聊天游戏《军师，你还在吗？》。见微还是设计稿，没有上线。", ["game", "nomodel", "jd"], "代码|动手|原型|技术|开发|Cursor|Codex|作品|见微|MVP"], "game": ["他做的游戏没用大模型，怎么接话？", "《军师，你还在吗？》的对白都是提前写好的。你可以随便打字，程序按关键词猜意思，再结合剧情挑一句接上，没听懂就让她追问一句。\n它不是每句都听得懂，这是没接大模型的代价。一局大约三分钟，“个人作品”里可以直接玩。", ["hands", "money", "contact"], "游戏|军师|互动"], "contact": ["多久能到岗，怎么联系？", "他已离职，人在深圳，随时到岗。\n邮箱 ruopan@zhangruopan.com，电话 15975386509，微信 quartZ0520。简历在网站右上角可以下载。", ["best", "nomodel", "jd"], "联系|到岗|电话|微信|邮箱|薪|离职|入职|面试"]},START=["best", "nomodel", "own", "jd"],JD='贴上岗位要求，逐条对照',jd=false,used={};
ask.id='ask';
function key(s){for(var k in QA)if(QA[k][0]==s)return k;for(k in QA)if(new RegExp(QA[k][3]).test(s))return k}
function offer(l){ask.textContent='';l.concat(START,Object.keys(QA)).filter(function(k,i,a){return !used[k]&&a.indexOf(k)==i}).slice(0,l==START?4:3).forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=k=='jd'?JD:QA[k][0];b.onclick=function(){if(k!='jd')return say(QA[k][0]);jd=true;q.placeholder='把岗位要求粘贴到这里';q.focus()};ask.appendChild(b)});log.appendChild(ask)}
function add(s,c){var p=document.createElement('p');p.textContent=s;if(c)p.className=c;log.appendChild(p);log.scrollTop=log.scrollHeight;return p}
function open(){if(!box.hidden)return;scrollTo({top:0,behavior:'instant'});R.classList.add('talking');box.hidden=false;if(!log.firstChild)add('你好，我是若磐网站上的 AI 助手。想先了解什么，挑一个就行。也可以把岗位要求贴给我，我逐条对照他做过的事。');fit();if(!ask.parentNode)offer(START);if(matchMedia('(hover:hover)').matches)q.focus({preventScroll:true})}
function close(){box.hidden=true;R.classList.remove('talking');bot.focus({preventScroll:true})}
function fit(){var v=window.visualViewport;if(v)box.style.setProperty('--vh',v.height+'px')}
if(window.visualViewport)visualViewport.addEventListener('resize',function(){fit();log.scrollTop=log.scrollHeight});
function say(s){s=s.trim();if(!s||busy)return;busy=1;send.disabled=true;ask.remove();var k=key(s),req=s;if(jd&&s.length>30){req=('这是岗位要求，请逐条对照若磐做过的事：'+s).slice(0,1500);k='jd'}else if(k&&QA[k][0]==s)used[k]=1;if(k=='jd')used.jd=1;jd=false;q.placeholder='输入你想问的';q.value='';add(s.length>140?s.slice(0,140)+'…':s,'me');var p=add('正在想…','wait'),got='',ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},30000);
fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:req,history:hist}),signal:ctl.signal}).then(function(r){if(!r.ok||!r.body)throw 0;var rd=r.body.getReader(),d=new TextDecoder();return(function next(){return rd.read().then(function(x){if(x.done)return;got+=d.decode(x.value,{stream:true});if(got){p.className='';var end=log.scrollHeight-log.scrollTop-log.clientHeight<60;p.textContent=got;if(end)log.scrollTop=log.scrollHeight}return next()})})()}).then(function(){if(!got)throw 0}).catch(function(){p.className='';if(got)p.textContent=got+'\n（连接断了，回答没有说完）';else{var hit=k&&k!='jd'&&QA[k][0]==s;p.textContent=!hit?'现在连不上，没法回答这个问题。可以换个时间再问，或者直接联系他：ruopan@zhangruopan.com，微信 quartZ0520。':QA[k][1]}}).then(function(){clearTimeout(tm);if(got)hist.push({role:'user',content:s},{role:'assistant',content:got});hist=hist.slice(-8);offer(k=='jd'?['own','hands','contact']:k?QA[k][2]:START.slice());busy=0;send.disabled=false;log.scrollTop=log.scrollHeight;if(matchMedia('(hover:hover)').matches)q.focus({preventScroll:true})})}
q.addEventListener('paste',function(e){var x=(e.clipboardData||{getData:function(){return ''}}).getData('text');if(!/\n/.test(x))return;e.preventDefault();q.setRangeText(x.trim().replace(/\s*\n\s*/g,'；'),q.selectionStart,q.selectionEnd,'end');q.value=q.value.slice(0,1500)});
bot.onclick=function(){go('chat')};box.querySelector('[data-close]').onclick=leave;chat.open=open;chat.close=function(){if(!box.hidden)close()};box.querySelector('form').onsubmit=function(e){e.preventDefault();say(q.value)};
addEventListener('keydown',function(e){if(e.key=='Escape'&&!box.hidden)leave()})})();
/* 旧站的链接还能用 */
(function(){var s={contact:6,experience:6,projects:1,'all-work':1}[location.hash.slice(1)];if(where())sync();else if(s)secs[s].scrollIntoView()})();
/* ---------- 形状：每个小方块的目标 [x,y,z,边长,是否蓝色,分组] ---------- */
var sd=7;function R(){sd=(sd*16807)%2147483647;return sd/2147483647}
function solid(f,s,b,keep){var o=[],n=function(i,j,k){return f(i*s,j*s,k*s)},m=Math.ceil(b/s);
 for(var i=-m;i<=m;i++)for(var j=-m;j<=m;j++)for(var k=-m;k<=m;k++)if(n(i,j,k)&&!(n(i+1,j,k)&&n(i-1,j,k)&&n(i,j+1,k)&&n(i,j-1,k)&&n(i,j,k+1)&&n(i,j,k-1))){var q=keep?keep(i*s,j*s,k*s):[1,0];if(q)o.push([i*s,j*s,k*s,s*q[0],q[1],0])}return o}
function robot(s,duo){s=s||.04;var o=[],P=Math.pow,A=Math.abs,
 el=function(cx,cy,cz,a,b,c,e){return function(x,y,z){return P(A(x-cx)/a,e)+P(A(y-cy)/b,e)+P(A(z-cz)/c,e)<1}},
 cap=function(a,b,q){var d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=d[0]*d[0]+d[1]*d[1]+d[2]*d[2];return function(x,y,z){var u=Math.max(0,Math.min(1,((x-a[0])*d[0]+(y-a[1])*d[1]+(z-a[2])*d[2])/l));return Math.hypot(x-a[0]-u*d[0],y-a[1]-u*d[1],z-a[2]-u*d[2])<q}},
 head0=el(0,.5,0,1,.74,.8,2.7),head=function(x,y,z){return z<.6&&head0(x,y,z)},body=el(0,-.64,0,.5,.5,.42,2.3),f1=el(-.25,-1.2,.07,.21,.15,.3,2.4),f2=el(.25,-1.2,.07,.21,.15,.3,2.4),arm=cap([-.56,-.46,.02],[-.74,-.9,.1],.125),
 ear=function(x,y,z){return A(x)<1.07&&A(x)>.8&&Math.hypot(y-.48,z)<.23},wave=cap([.5,-.46,.06],[1.04,-.2,.3],.125),cap2=cap([.5,-.48,.06],[1,-.86,.1],.13),hand=el(1.12,-.1,.34,.18,.18,.18,2);
 solid(function(x,y,z){return head(x,y,z)||body(x,y,z)||f1(x,y,z)||f2(x,y,z)||arm(x,y,z)||ear(x,y,z)},s,1.5).forEach(function(v){var x=v[0],y=v[1],z=v[2];
  if(z>.3&&P(A(x)/.76,3.2)+P(A(y-.48)/.46,3.2)<1){var e=P(A(A(x)-.31)/.125,2.6)+P(A(y-.5)/.225,2.6)<1;v[4]=e?1:-1;v[5]=e?2:0}
  else if(A(x)>.99&&Math.hypot(y-.48,z)<.24)v[4]=1;o.push(v)});
 solid(function(x,y,z){return duo?cap2(x,y,z):wave(x,y,z)||hand(x,y,z)},s,1.5).forEach(function(v){v[5]=duo?0:1;o.push(v)});
 o.forEach(function(v){v[3]*=1.065;v[6]=1.5;if(duo)v[5]=0});return o}
function bubble(){var o=[],s=.084,W=17,H=10,q=5,In=function(x,y){if(y<-H){return y>=-H-7&&x>=-11&&x<=-11+(H+7+y)}var a=Math.abs(x),b=Math.abs(y);if(a>W||b>H)return false;var u=a-(W-q),v=b-(H-q);return !(u>0&&v>0&&u*u+v*v>(q+.4)*(q+.4))};
 for(var x=-W;x<=W;x++)for(var y=-H-7;y<=H;y++)if(In(x,y))for(var z=-2;z<=2;z++)if(Math.abs(z)==2||!(In(x+1,y)&&In(x-1,y)&&In(x,y+1)&&In(x,y-1)))o.push([x*s,(y+3)*s,z*s,s,0,0]);
 [-9,0,9].forEach(function(c,i){for(var x=-3;x<=3;x++)for(var y=-3;y<=3;y++)if(x*x+y*y<11)for(var z=3;z<=5;z++)if(z==5||x*x+y*y>4)o.push([(x+c)*s,(y+3)*s,z*s,s,1,i+1])});return o}
/* 机器人和人手牵手，中间一颗蓝色的心 */
function pals(){var s=.056,K=.78,D=.79,o=[],P=Math.pow,A=Math.abs,
 el=function(cx,cy,cz,a,b,c,e){return function(x,y,z){return P(A(x-cx)/a,e)+P(A(y-cy)/b,e)+P(A(z-cz)/c,e)<1}},
 cap=function(a,b,q){var d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=d[0]*d[0]+d[1]*d[1]+d[2]*d[2];return function(x,y,z){var u=Math.max(0,Math.min(1,((x-a[0])*d[0]+(y-a[1])*d[1]+(z-a[2])*d[2])/l));return Math.hypot(x-a[0]-u*d[0],y-a[1]-u*d[1],z-a[2]-u*d[2])<q}},
 face=el(0,.42,0,.62,.62,.58,2.3),hair=el(0,.5,-.05,.71,.7,.68,2.3),cut=function(x,y,z){return hair(x,y,z)&&(y>.66+.1*Math.sin(x*7+1)||z<-.02)&&y>.02},
 torso=el(0,-.6,0,.4,.44,.3,3),l1=cap([-.19,-.95,0],[-.19,-1.22,0],.16),l2=cap([.19,-.95,0],[.19,-1.22,0],.16),f1=el(-.19,-1.27,.09,.18,.1,.27,2.6),f2=el(.19,-1.27,.09,.18,.1,.27,2.6),
 a1=cap([-.4,-.42,.04],[-1,-.86,.1],.12),a2=cap([.4,-.42,.04],[.62,-.9,.1],.12);
 robot(s,true).forEach(function(v){v[0]-=D/K;o.push(v)});
 solid(function(x,y,z){return face(x,y,z)||cut(x,y,z)||torso(x,y,z)||l1(x,y,z)||l2(x,y,z)||f1(x,y,z)||f2(x,y,z)||a1(x,y,z)||a2(x,y,z)},s,1.5).forEach(function(v){var x=v[0],y=v[1],z=v[2],c=0,b=.95;
  if(y>-.16){b=1.5;if(cut(x,y,z))b=.42;else if(z>.3&&P((A(x)-.23)/.065,2)+P((y-.42)/.11,2)<1)c=-1;else if(z>.3&&A(x)<.13&&A(y-.17-x*x*4)<.03)c=-1}
  else if(y<-1.17)b=1.5;else if(y<-.93&&A(x)<.4)b=.55;else if(y<-.76&&A(x)>.5)b=1.5;
  v[3]*=1.065;v[4]=c;v[6]=b;v[0]+=D/K;o.push(v)});
 o.forEach(function(v){v[0]*=K;v[1]=v[1]*K-.2;v[2]*=K;v[3]*=K});
 solid(function(x,y,z){var u=x/.36,w=(y+.03)/.36,q=u*u+w*w-1;return A(z)<.13&&q*q*q-u*u*w*w*w<0},.042,.6).forEach(function(v){v[1]+=1.02;v[4]=1;v[5]=1;v[3]*=1.065;o.push(v)});return o}
/* 一摞货箱，前面挂一把蓝色的锁 */
function bars(){var o=[],s=.062,H=[13,22,30,40,9];H.forEach(function(h,b){for(var y=0;y<h;y++)for(var i=0;i<6;i++)for(var k=0;k<6;k++){var e=(i==0||i==5)+(k==0||k==5)+(y==0||y==h-1);
 if(b<4?e>0:e>1)o.push([(b-2)*.52+(i-2.5)*s,y*s-1.2,(k-2.5)*s,s,b==4?1:0,b+1])}});return o}
function tiles(){var o=[],s=.05;for(var r=0;r<5;r++)for(var c=0;c<5;c++)for(var i=0;i<9;i++)for(var j=0;j<9;j++)for(var k=0;k<2;k++){var bad=r==1&&c==3;o.push([(c-2)*.52+(i-4)*s,(2-r)*.52+(j-4)*s,k*s+(bad?.42:0),s,bad?1:0,bad?1:0])}return o}
function locked(){var o=[],s=.0625,n=8,A=Math.abs;
 [[-.57,-.6],[.57,-.6],[0,.53]].forEach(function(c){for(var x=-n;x<=n;x++)for(var y=-n;y<=n;y++)for(var z=-n;z<=n;z++)if(A(x)==n||A(y)==n||A(z)==n)o.push([c[0]+x*s,c[1]+y*s,z*s-.12,s,0,0,A(x)<=1&&(A(z)==n||A(y)==n)?1.5:null])});
 solid(function(x,y,z){if(A(z)>.17)return false;var u=Math.max(0,A(x)-.36),w=Math.max(0,A(y+.16)-.26);if(u*u+w*w<.13*.13)return true;if(y<.2)return false;var q=y<.4?A(x):Math.hypot(x,y-.4);return q<.38&&q>.22&&A(z)<.1},.046,1).forEach(function(v){var x=v[0],y=v[1],z=v[2];v[4]=z>.13&&(Math.hypot(x,y+.08)<.105||(A(x)<.05&&y<-.08&&y>-.34))?-1:1;v[1]-=.32;v[2]+=.8;v[3]*=1.065;v[5]=1;o.push(v)});return o}
/* 放大镜，镜片里是 AI */
function lens(){var o=[],A=Math.abs,cx=-.22,cy=.24,F=[[0,1,1,0,0,1,1,1],[1,0,0,1,0,0,1,0],[1,1,1,1,0,0,1,0],[1,0,0,1,0,0,1,0],[1,0,0,1,0,1,1,1]];
 solid(function(x,y,z){x-=cx;y-=cy;return Math.hypot(Math.hypot(x,y)-.95,z)<.14},.046,1.5).forEach(function(v){v[6]=1.5;o.push(v)});
 solid(function(x,y,z){x-=cx;y-=cy;var u=(x-y)*.7071,w=(x+y)*.7071;return u>1.06&&u<1.98&&Math.hypot(w,z)<(u<1.24?.1:.17)},.046,1.75).forEach(function(v){var u=(v[0]-cx-v[1]+cy)*.7071;v[4]=u<1.24?0:1;v[6]=1;o.push(v)});
 F.forEach(function(row,r){row.forEach(function(on,c){if(on)for(var i=0;i<3;i++)for(var j=0;j<3;j++)for(var k=0;k<3;k++)o.push([cx+(c-3.5)*.147+(i-1)*.049,cy+(2-r)*.147+(j-1)*.049,(k-1)*.049,.049,1,0,1])})});
 o.forEach(function(v){v[3]*=1.065});return o}
/* 一页稿纸和一支蓝色的笔 */
function page(){var o=[],s=.05,W=14,H=19;
 for(var x=-W;x<=W;x++)for(var y=-H;y<=H;y++)for(var z=0;z<2;z++){if(x>W-6&&y>H-6&&x-W+6+y-H+6>6)continue;o.push([x*s-.2,y*s,z*s-.15,s,0,0,1.5])}
 [[13,7,1],[8,10,0],[4,9,0],[0,10,0],[-4,8,0],[-8,4,0]].forEach(function(l){for(var x=-10;x<=l[1]-(l[0]>10?2:0);x++)for(var h=0;h<(l[2]?2:1);h++)o.push([x*s-.2,(l[0]-h)*s,2*s-.15,s,l[2]?1:-1,0,1])});
 var d=[.5,.8,.33],m=Math.hypot(d[0],d[1],d[2]),p=[.14,-.4,.02];d=d.map(function(v){return v/m});
 solid(function(x,y,z){x-=p[0];y-=p[1];z-=p[2];var u=x*d[0]+y*d[1]+z*d[2];if(u<0||u>1.75)return false;return Math.hypot(x-u*d[0],y-u*d[1],z-u*d[2])<(u<.36?.015+u*.42:.165)},.036,1.9).forEach(function(v){var u=(v[0]-p[0])*d[0]+(v[1]-p[1])*d[1]+(v[2]-p[2])*d[2];v[4]=u<.1?-1:u<.36?0:u<1.5?1:0;v[6]=u<.36||u>1.58?1.5:.7;v[5]=1;o.push(v)});
 o.forEach(function(v){v[3]*=1.065});return o}
var S=[robot(),pals(),bars(),tiles(),locked(),lens(),bubble()],N=0;S.forEach(function(a){N=Math.max(N,a.length)});
S=S.map(function(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}var n=a.length;while(a.length<N){var v=a[a.length%n];a.push([v[0]*.8,v[1]*.8,v[2]*.8,0,0,v[5],v[6]])}return a});
var YAW=[-.34,-.16,-.42,-.5,-.4,-.3,-.42],PIT=[.1,.06,.16,.2,.2,.08,.12];
/* ---------- WebGL ---------- */
var cv=document.getElementById('c'),gl=cv.getContext('webgl2',{antialias:true,powerPreference:'high-performance'});
function setCur(){var k=0,m=1e9;secs.forEach(function(e,i){var d=Math.abs(e.getBoundingClientRect().top);if(d<m){m=d;k=i}});if(k!=cur){cur=k;links.forEach(function(l,i){l.setAttribute('aria-current',i==k);if(i==k){var n=l.parentNode;n.scrollLeft=l.offsetLeft-n.clientWidth/2+l.offsetWidth/2}});return true}}
if(!gl){var im=new Image();im.alt='';im.className='flat';cv.replaceWith(im);var sw=function(){im.src='media/shapes/s'+cur+'.webp'};addEventListener('scroll',function(){if(setCur())sw()},{passive:true});setCur();sw();return}
var VS='#version 300 es\nlayout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec4 I;layout(location=3) in vec2 C;uniform mat4 V,P,L;uniform vec2 sh;out vec3 N,W;out vec4 Q;out vec2 K;void main(){vec4 w=V*vec4(I.xyz+p*I.w*.94,1.);W=w.xyz;N=mat3(V)*n;K=C;Q=L*vec4(I.xyz+p*I.w*.94+n*.02,1.);gl_Position=P*w;gl_Position.xy+=sh*gl_Position.w;}',
FS='#version 300 es\nprecision highp float;precision highp sampler2DShadow;in vec3 N,W;in vec4 Q;in vec2 K;uniform sampler2DShadow T;uniform vec3 l;uniform float D,H;out vec4 o;void main(){vec3 n=normalize(N),v=normalize(-W);vec3 q=Q.xyz/Q.w*.5+.5;float s=0.;for(int i=0;i<9;i++)s+=texture(T,vec3(q.xy+vec2(i%3-1,i/3-1)/1100.,q.z-.0025));s=mix(s/9.,1.,.3*H);float d=max(dot(n,l),0.)*s;float sp=pow(max(dot(n,normalize(l+v)),0.),28.)*s;float rim=max(dot(n,normalize(vec3(.9,.15,-.35))),0.);vec3 b=mix(vec3(.40,.41,.44)*(.45+.75*K.y*K.y),vec3(.07,.20,1.),max(K.x,0.));b*=1.+.985*min(K.x,0.);vec3 c=b*(d*1.7+.02+.03*max(n.y,0.)+H*(.05+.05*max(n.z,0.)))+sp*.8*s+rim*vec3(.03,.07,.34)*(1.-.6*max(K.x,0.))+max(K.x,0.)*vec3(.015,.07,.5);c*=smoothstep(D+2.6,D-.9,-W.z);o=vec4(pow(c,vec3(.4545)),1.);}',
VD='#version 300 es\nlayout(location=0) in vec3 p;layout(location=2) in vec4 I;uniform mat4 L;void main(){gl_Position=L*vec4(I.xyz+p*I.w*.94,1.);}',FD='#version 300 es\nprecision lowp float;void main(){}';
function prog(a,b){var p=gl.createProgram();[[gl.VERTEX_SHADER,a],[gl.FRAGMENT_SHADER,b]].forEach(function(x){var s=gl.createShader(x[0]);gl.shaderSource(s,x[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)});gl.linkProgram(p);return p}
var A=prog(VS,FS),B=prog(VD,FD),U={};['V','P','L','sh','T','l','D','H'].forEach(function(k){U[k]=gl.getUniformLocation(A,k)});var UL=gl.getUniformLocation(B,'L');
var g=[];[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].forEach(function(n){var u=[n[1],n[2],n[0]],w=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(function(c){for(var i=0;i<3;i++)g.push((n[i]+c[0]*u[i]+c[1]*w[i])*.5);g.push(n[0],n[1],n[2])})});
gl.bindVertexArray(gl.createVertexArray());
function buf(d,u){var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,u);return b}
buf(new Float32Array(g),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);
var X=new Float32Array(N*6),Ve=new Float32Array(N*3),rnd=new Float32Array(N),rnd2=new Float32Array(N),age=0,ib=buf(X,gl.DYNAMIC_DRAW);
gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.FLOAT,false,24,0);gl.vertexAttribDivisor(2,1);gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,2,gl.FLOAT,false,24,16);gl.vertexAttribDivisor(3,1);
for(var i=0;i<N;i++){rnd[i]=R();var a=R()*6.28,b=R()*2-1,r=calm?1:3+R()*3;X[i*6]=Math.cos(a)*r;X[i*6+1]=b*r;X[i*6+2]=Math.sin(a)*r-1;X[i*6+5]=rnd2[i]=R()}
var SZ=2048,tx=gl.createTexture(),fb=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,SZ,SZ,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE]].forEach(function(p){gl.texParameteri(gl.TEXTURE_2D,p[0],p[1])});
gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tx,0);gl.drawBuffers([gl.NONE]);
gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,1);
/* ---------- 动画 ---------- */
var her=1,mx=0,my=0,sx=0,sy=0,yaw=YAW[0],pit=PIT[0],on=false,wid,hei,shx=0,shy=0,dist=6,LAY,EXT=[[1.38,1.42],[1.52,1.42],[1.4,1.4],[1.45,1.45],[1.3,1.25],[1.45,1.4],[1.55,1.25]],SM=[1,1,0,0,0,1,0],F=2.4,t0=0,time=0;
function size(){var d=Math.min(devicePixelRatio||1,1.75);wid=innerWidth;hei=innerHeight;cv.width=wid*d;cv.height=hei*d;LAY=secs.map(function(e,i){var R=e.getBoundingClientRect(),h=e.firstElementChild,rg=document.createRange();rg.selectNodeContents(h);var hr=rg.getBoundingClientRect(),low=e.querySelector('.reach')||e.querySelector('p:not(.sum)'),wide=e.querySelector('.ov')||low,way=e.querySelector('.way'),hw=EXT[i][0],hh=EXT[i][1],x0,x1,y0,y1,base=0;
  if(wid<=760){x0=8;x1=wid-8;y0=(way||h).getBoundingClientRect().bottom-R.top+14;y1=low.getBoundingClientRect().top-R.top-14}
  else{x0=Math.max(hr.right,low.getBoundingClientRect().right,wide.getBoundingClientRect().right,way?way.getBoundingClientRect().right:0)+wid*.02;x1=wid*.985;y0=70;y1=hei-24;base=Math.max(4.7,8.2*hei/wid)}
  var aw=Math.max(80,x1-x0)/wid*2,ah=Math.max(80,y1-y0)/hei*2,d=Math.max(base,hh*F*2/ah+.6,hw*F*hei/wid*2/aw+.6);
  return[(x0+x1)/wid-1,1-(y0+y1)/hei,d]});var L=LAY[0],b=document.querySelector('.bot').style,H=F/L[2]*hei*1.12,W=F/L[2]*hei*1.16;b.right='auto';b.left=(L[0]+1)/2*wid-W/2*1.04+'px';b.top=(1-L[1])/2*hei-H*.56+'px';b.width=W*1.1+'px';b.height=H*1.2+'px'}
function place(k){her+=((SM[cur]?1:0)-her)*k;var l=LAY[cur];shx+=(l[0]-shx)*k;shy+=(l[1]-shy)*k;dist+=(l[2]-dist)*k}
function tgt(v,s,o){var x=v[0],y=v[1],z=v[2],k=v[5];if(!calm){if(s==0&&k==1){var w=.16+.22*Math.sin(time*5)*(Math.sin(time*.8)>-.35?1:0),X0=.58,Y0=-.5,dx=x-X0,dy=y-Y0;x=X0+dx*Math.cos(w)-dy*Math.sin(w);y=Y0+dx*Math.sin(w)+dy*Math.cos(w)}if(s==0&&k==2&&time%3.8<.15)y=.5+(y-.5)*.12;if(s==5){x+=.09*Math.sin(time*1.4);y+=.07*Math.cos(time*1.4)}if(s==6&&k)y+=.2*Math.max(0,Math.sin(time*4-k*.8));if(s==1&&k){var h=1+.09*Math.pow(Math.max(0,Math.sin(time*3.2)),3);x*=h;y=1.02+(y-1.02)*h+.03*Math.sin(time*1.3)}if(s==2)y=(y+1.2)*(1+.13*Math.sin(time*2.2-k*.9))-1.2;if(s==3&&k)z+=.1*Math.sin(time*1.8);if(s==4&&k){var q=time%2.8;if(q<.55)x+=.035*Math.sin(q*46)*(1-q/.55)}}o[0]=x;o[1]=y;o[2]=z}
var o=[0,0,0];
function sim(dt){age+=dt;var s=cur,T=S[s],cy=Math.cos(yaw),syw=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
 /* 鼠标射线，换算到物体坐标 */
 var ax=((sx-shx)*wid/hei)/F,ay=(sy-shy)/F,rot=function(x,y,z){var y1=cp*y+sp*z,z1=-sp*y+cp*z;return[cy*x-syw*z1,y1,syw*x+cy*z1]};
 var O=rot(0,0,dist),D=rot(ax,ay,-1),dl=Math.hypot(D[0],D[1],D[2]);D=[D[0]/dl,D[1]/dl,D[2]/dl];
 for(var i=0;i<N;i++){var v=T[i],a=i*6,b=i*3;tgt(v,s,o);X[a+5]+=((v[6]!=null?v[6]:rnd2[i])-X[a+5])*(calm?1:Math.min(1,dt*5));
  if(calm){X[a]=o[0];X[a+1]=o[1];X[a+2]=o[2];X[a+3]=v[3];X[a+4]=v[4];continue}
  if((SM[s]||s==4&&v[5])&&age>1.7){var e=Math.min(1,dt*16);X[a]+=(o[0]-X[a])*e;X[a+1]+=(o[1]-X[a+1])*e;X[a+2]+=(o[2]-X[a+2])*e;Ve[b]=Ve[b+1]=Ve[b+2]=0;X[a+3]=v[3];X[a+4]=v[4];continue}
  var px=X[a],py=X[a+1],pz=X[a+2],k=14+rnd[i]*42,c=2*Math.sqrt(k)*.82,fx=(o[0]-px)*k-Ve[b]*c,fy=(o[1]-py)*k-Ve[b+1]*c,fz=(o[2]-pz)*k-Ve[b+2]*c;
  if(on&&!SM[s]){var ux=px-O[0],uy=py-O[1],uz=pz-O[2],q=ux*D[0]+uy*D[1]+uz*D[2];ux-=q*D[0];uy-=q*D[1];uz-=q*D[2];var r=Math.hypot(ux,uy,uz)+.001;if(r<.42){var f=(1-r/.42)*(s==0?13:46)/r;fx+=ux*f-D[0]*f*r*.5;fy+=uy*f-D[1]*f*r*.5;fz+=uz*f-D[2]*f*r*.5}}
  Ve[b]+=fx*dt;Ve[b+1]+=fy*dt;Ve[b+2]+=fz*dt;X[a]+=Ve[b]*dt;X[a+1]+=Ve[b+1]*dt;X[a+2]+=Ve[b+2]*dt;X[a+3]+=(v[3]-X[a+3])*Math.min(1,dt*6);X[a+4]+=(v[4]-X[a+4])*Math.min(1,dt*5)}}
function mul(a,b){var r=[];for(var c=0;c<4;c++)for(var w=0;w<4;w++)r.push(a[w]*b[c*4]+a[4+w]*b[c*4+1]+a[8+w]*b[c*4+2]+a[12+w]*b[c*4+3]);return r}
function draw(){var c=Math.cos(yaw),s=Math.sin(yaw),p=Math.cos(pit),q=Math.sin(pit),M=[c,q*s,-p*s,0,0,p,q,0,s,-q*c,p*c,0,0,0,0,1],V=M.slice();V[14]=-dist;
 var l=[-.72,.62,.30],n=Math.hypot(l[0],l[1],l[2]);l=l.map(function(v){return v/n});var u=[l[2],0,-l[0]];n=Math.hypot(u[0],u[2]);u=[u[0]/n,0,u[2]/n];var w=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],e=1/2.6;
 var L=mul([u[0]*e,w[0]*e,-l[0]*e,0,u[1]*e,w[1]*e,-l[1]*e,0,u[2]*e,w[2]*e,-l[2]*e,0,0,0,0,1],M);
 gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferSubData(gl.ARRAY_BUFFER,0,X);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SZ,SZ);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(B);gl.uniformMatrix4fv(UL,false,L);gl.drawArraysInstanced(gl.TRIANGLES,0,36,N);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(A);
 var nr=.5,fr=30;gl.uniformMatrix4fv(U.V,false,V);gl.uniformMatrix4fv(U.P,false,[F*hei/wid,0,0,0,0,F,0,0,0,0,(fr+nr)/(nr-fr),-1,0,0,2*fr*nr/(nr-fr),0]);gl.uniformMatrix4fv(U.L,false,L);gl.uniform2f(U.sh,shx,shy);gl.uniform3fv(U.l,l);gl.uniform1f(U.D,dist);gl.uniform1f(U.H,her);gl.drawArraysInstanced(gl.TRIANGLES,0,36,N)}
function kick(){age=0;for(var i=0;i<N;i++){var a=rnd[i]*6.28*7;Ve[i*3]+=Math.cos(a)*(1+4*rnd[i]);Ve[i*3+1]+=Math.sin(a*1.7)*4*rnd[i];Ve[i*3+2]+=Math.sin(a)*(1+4*rnd[i])}}
function still(){place(1);yaw=YAW[cur];pit=PIT[cur];sim(0);draw()}
function frame(t){if(document.querySelector('dialog[open]')){t0=t;requestAnimationFrame(frame);return}var dt=Math.min(.033,(t-t0)/1000);t0=t;time+=dt;sx+=(mx-sx)*Math.min(1,dt*7);sy+=(my-sy)*Math.min(1,dt*7);
 yaw+=(YAW[cur]+sx*.32+Math.sin(time*.35)*.16-yaw)*Math.min(1,dt*2.6);pit+=(PIT[cur]-sy*.18+(busy?.13*Math.sin(time*7):0)-pit)*Math.min(1,dt*(busy?7:2.6));place(Math.min(1,dt*4));sim(dt);draw();requestAnimationFrame(frame)}
size();setCur();place(1);if(document.fonts)document.fonts.ready.then(function(){size();if(calm)still()});
addEventListener('resize',function(){size();if(calm)still()});
addEventListener('scroll',function(){if(setCur()){if(calm)still();else kick()}},{passive:true});
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth*2-1;my=1-e.clientY/innerHeight*2;on=e.pointerType=='mouse'},{passive:true});
document.documentElement.addEventListener('pointerleave',function(){on=false;mx=my=0});
if(calm)still();else requestAnimationFrame(function(t){t0=t;frame(t)});
window.__v={N:N,step:function(n,x,y){if(x!=null){mx=sx=x;my=sy=y;on=true}for(;n--;){time+=.016;place(.07);yaw+=(YAW[cur]-yaw)*.05;pit+=(PIT[cur]-pit)*.05;sim(.016)}draw()}};
})();
/* ================= 个人作品：拆开看 ================= */
(function(){
var FACTS=[0.0, 0.01, 0.0246, 0.04, 0.060001, 0.0834, 0.1, 0.107, 0.1111, 0.1233, 0.15, 0.1713, 0.1818, 0.2, 0.2018, 0.2143, 0.2344, 0.25, 0.2742, 0.5, 0.63, 0.7037, 0.955556, 0.97, 1.8, 2.2, 2.76, 3.6, 6.0, 6.5, 6.85, 6.95, 7.03, 7.2, 10.0, 10.5, 12.0, 14.93, 15.0, 16.0, 20.0, 21.39, 25.0, 26.45, 29.99, 34.99, 36.26, 39.99, 40.0, 41.0, 43.66, 45.2, 50.0, 62.0, 70.4, 72.0, 135.0, 180.0, 220.055014, 400.0, 466.822274, 567.0, 639.84, 698.4, 900.0, 1018.5, 1300.0, 1548.0, 1600.0, 1619.48, 2011.18, 2246.4, 2257.5, 2399.4, 2655.0, 2740.66, 2780.0, 3000.0, 3276.0, 3327.83, 3329.36, 3587.18, 4018.89, 4048.65, 4074.0, 4385.86, 4600.0, 4615.65, 5255.49, 5398.2, 5850.0, 6327.83, 8630.0, 8800.0, 9030.0, 13104.0, 14000.0, 15996.0, 22800.0, 26991.0, 42987.0],DIAG=[{"n":"深圳 3C 精品大卖","t":329.1,"l":["agent","defer","covered"],"p":[["广告投放",180.4],["客服售后",51.1],["财务对账",52.6]],"cov":["选品与利润核算","ROI 复盘","库存补货"]},{"n":"宁波工贸一体小家电","t":114.5,"l":["defer","agent","covered"],"p":[["库存补货",54.4],["选品与利润核算",28.8],["财务对账",22.3]],"cov":["广告投放"]},{"n":"义乌铺货型小卖","t":16,"l":["agent","defer"],"p":[["数据清洗与批量刊登",7.9],["客服售后",4.4],["规则费率",2.1]],"cov":[]}],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:900px)');
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var row=function(l,x,w,c,n){return '<div><span>'+l+'</span><span class="tr"><i class="'+c+'" style="left:'+x+'%;width:'+w+'%"></i></span><span class="n">'+n+'</span></div>'},rows=function(h){return '<div class="rows">'+h+'</div>'};
/* 与 number_guard.py 相同：抽出金额和百分比，按书写精度或 0.5% 误差去找出处 */
var NUM='\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?',RE=new RegExp('(\\$|USD\\s?|US\\$)?(?<![\\w\\-.,/])([-−])?('+NUM+')(\\s?%|\\s?(?:USD|美元|元|刀))?(?![\\w\\-/]|\\.\\d)','g');
function check(t){var o=[],m;RE.lastIndex=0;while(m=RE.exec(t)){var raw=m[3],post=(m[4]||'').trim(),pct=post=='%';if(!(pct||m[1]||post||/[,.]/.test(raw)))continue;
 var v=Math.abs(+raw.replace(/,/g,'')),dec=(raw.split('.')[1]||'').length,h=.5*Math.pow(10,-dec)+1e-9,near=function(c){return Math.abs(v-c)<=h||c>0&&Math.abs(v-c)/c<=.005};
 o.push({text:m[0].trim(),ok:FACTS.some(function(c){return near(c)||pct&&c<=10&&near(c*100)})})}return o}
/* 游戏里的识别规则，原样搬来 */
var GAME=(function(){var S={route:0,cat:'晴天',home:0,tries:[]},theirs=function(t){return t},picture=function(){return ''},sys=picture,date=picture,firstLine='';
function endings(i,line,special){
 const cat=S.cat,rain=S.home===1;
 if(i===3)return S.route===0?[theirs('嗯'),theirs('那你早点睡'),date('今天　21:41'),sys('你打了四行字，又删光了。')]:[theirs('好的'),theirs('（女主卸了妆，下班。）'),sys('这一次，她没给你留词。')];
 if(special===0||i===0&&/从夯到拉|能排哪档|这句.{0,3}打几分/.test(line))return [theirs('刚才那句？拉完了'),theirs('但那天把伞留给猫，陪我在屋檐下站了半小时的人'),theirs('夯。'),theirs(S.route===0?'两张票我都留着呢。周六把他带来，当面交代一下':'帮我问问那个人，周六能不能跟我单独见个面')];
 if(special===1&&S.route===1)return [theirs('（女主往伞里挪了挪。）'),theirs('那天其实雨早停了'),theirs('我看你还没问我要联系方式，就没提醒你')];
 if(S.route===0){
 if(i===0)return [theirs('这句顺耳多了'),theirs('周六七点，剧场门口'),theirs('还有那八次“刚好路过”'),theirs('你到时候当面交代一下')];
 if(i===1)return [theirs('那我出示一下会员证'),picture('q','rain'),theirs('周六六点，地铁 A 口接我'),theirs('认准了，给'+cat+'撑伞的那个')];
 return [theirs('问到了！'),theirs('他就在剧场附近上班'),theirs('人挺客气的，问要不要跟你说声谢谢')];
 }
 if(i===0)return [theirs('下次也让本人来聊吧'),theirs('我喜欢本人说话'),theirs('周六下午三点，老地方见。'+(rain?'我带伞':'别绕两站路了，我去找你'))];
 if(i===1)return /默剧|无声|不说话/.test(line)?[theirs('（女主缓缓掏出两张默剧票。）'),theirs('等下'),theirs('你怎么知道我周六要带你看这个？？')]:[theirs('（女主翻了翻剧本，发现后面全是白纸。）'),theirs('周六见吧，咱俩当面现编')];
 return [theirs('……你也花了九块九？'),theirs('第八课，怎么让对方主动约你'),theirs('你看我今晚第一句','乔宁　'+firstLine),theirs('我的括号删得多干净')];
}

function guess(s){
 const t=s.normalize('NFKC').replace(/\s/g,''),has=x=>x.test(t),A=S.route===0;
 const yes=has(/不是不|谁说.{0,4}不去|不去才怪|不去是狗|(怎么|哪能|哪会|怎么可能).{0,3}不去|别不|不想错过|不会不/);
 const flat=/^(哦+|噢+|嗯+|切|呵呵|算了|算了吧|算了.{0,2}不说了|随便|都行|无所谓|没意思|行吧|不用|不必|不了|拒绝|睡了|晚安)[。.!！~～]*$/.test(t);
 const stay=has(/别走|别生气|等等|等一下|等下|慢着|回来|别睡/);
 if(!A&&has(/[()（）]/)&&!has(/滚|闭嘴吧?你/))return 1;
 if(!yes&&has(/闭嘴|滚|拉黑|删了你|别烦|烦死|烦不烦|讨厌你|不喜欢你|神经病|有病|爱去不去|爱来不来|不稀罕|谁稀罕|随便你|没空|别联系|别找我|关我.{0,2}事|关你.{0,2}事|无聊|不约|不见|再见|拜拜|走开|^不(去|想去|用|了|要)|我不去|不想去|不感兴趣|没兴趣/)&&!has(/开玩笑|逗你|骗你|瞎说|装的|没有不喜欢|不无聊/))return 3;
 if(flat||has(/没福气|加班|爱信不信|别演了|玩得开心|祝你们/)&&!yes)return A&&has(/祝你们|玩得开心/)?2:3;
 if(A){
  if(has(/(敢|要是|如果|不准|不许|不要|不能).{0,3}(问|找)别人|哪有.{0,3}号|敢找别人|没.{0,3}(取号|排队|这回事)|哪有(人|号)|不是(真|认真)/))return 0;
  const back=has(/别问|别去问|别找|别给别人|别卖|开玩笑|逗你|骗你|瞎说|其实|装的/);
  if(!back&&has(/问别人|问他|你去问|你先问|找别人|约别人|别人去|让.{1,3}去吧|给别人|转给|下一[个位]吧|请下一位|继续排|慢慢排|你排着|排着吧|跟(他|她|别人)去|你去[呗吧]|问问.{0,5}(室友|朋友|同事|哥|弟)|找.{0,4}(室友|朋友|同事)|介绍.{0,6}给你|(室友|同事|朋友).{0,4}(有空|有时间)|调.{0,3}档期/))return 2;
  if(has(/晴天|老板|橘猫|小猫|猫|撑伞|免排|插队|零号|[01一零]号|优先|特权|专属|会员|贵宾|直接进|接你|接您|绿色通道|加塞|包接|vip|第一[个位]|叫到号|取到号|排到|取号|叫号|号|顾客|客户|客官|营业|打烊|开张|本店|窗口|排队|尊贵|\d+人/i))return 1;
  if(yes||stay||back||has(/从夯到拉|能排哪档|我去|去去|想去|会去|肯定去|去[啊呀!！~～]|^去$|带我|票.{0,4}(留|给我|归我|别|我要)|留(给我|着|一张)|给我留|可以[的啊呀!！]?$|我可以|有空|有时间|闲着|^好|好[啊呀的]|行[啊呀的]|我请|请你|请客|转你|钱|乱说|嘴硬|嘴瓢|手滑|口嗨|没.{0,3}(排队|取号|号)|不用(取|排)|朋友教|教我|阿哲|课|网上|抄|抱歉|对不起|错了|重来|重新说|撤回|当我没说|后悔|想你|想见|喜欢|约你|约我|说实话|一起|陪你|几点|哪里?见|在哪见|周六见|求你|姐|不敢了|认真|真的|收回|不好意思|脑子|认输|投降|当然|必须|带上|最爱|爱看|就是我|睡醒|马上|出门|等我|算我|报名|到时候见|冲|安排|没问题|答应|愿意|ok|okk|来[了啦]|机会|原谅|饶|嘴贱|手贱|别闹|怪我|挽回|补救/i))return 0;
  return -1
 }
 const me=has(/我(是|也是)?.{0,3}(抄|买|报|学)|教我|(朋友|老师|军师|兄弟|他|别人)教|军师.{0,5}(开除|下岗|拉黑|不在)|害羞的?是我|我.{0,2}军师/);
 if(!me&&has(/你也(学|报|上|看|买|花|交|有|抄)|报班|报了?课|同一门|同班|同门|同学|同款|同行|哪.{0,3}(课|班|老师)|谁教你|这么会|这么熟|好会|挺会|套路|背过|你怎么知道|班长|第.{1,4}课|进修|练过|专业|高手|大师|军师|老手|经验|你好懂|你来教|拜.{0,2}师|哪学的|道行/))return 2;
 if(has(/编剧|默剧|剧本|台词|递词|接着演|继续演|你演|我演|演技|导演|即兴|自由发挥|随便发挥|下一幕|男主|女主|开机|戏精|杀青|卡[！!]|重拍|再来一条|下一句|下句|忘词|怎么演|演[啊吗吧]?$|排练|对戏|开演|你害羞|三秒|灯光|(这|那|有|没)词/)&&!has(/害羞的?是我/))return 1;
 if(yes||stay||has(/从夯到拉|抄|朋友|阿哲|教我|网上|课|被你?发现|露馅|穿帮|发错|手滑|括号|不是给你|没看[见到]|忘(了|掉|记)|删|尴尬|丢人|社死|丢脸|笨|傻|蠢|紧张|慌|不会(聊天|说话|撩)|对不起|抱歉|错了|手搓|不装|说实话|坦白|承认|认了|本人|自己(写|说)|想你|想见|约你|约我|有空|喜欢|真的|认真|重来|重新|我去|周六|救命|求你|当面|看[见到]了|招了|投降|9.{0,2}9|九块九|老师|兄弟|机会|别笑|笑我|脸.{0,2}红|害羞|不是我|不好意思|脑子|嘴贱|手贱|原谅|饶|放过|怪我|完了|翻车|收回|解释|第一次|没经验|裂开|钻|地缝/))return 0;
 return -1
}

function nudge(s,times){
 const t=s.normalize('NFKC').replace(/\s/g,''),A=S.route===0;
 if(times>1)return A?['算了，我直接问吧','这票你到底要不要？']:['你是不是词都忘光了','给你看提词器，挑一句'];
 if(/^[哈啊嘿嘻hH\u{1F600}-\u{1F64F}\u{1F900}-\u{1F9FF}]+$/u.test(t))return A?['笑完了？','票还在我手上呢']:['笑完了？','该你接词了'];
 if(/^(在吗?|你?在不在|hi|hello|嗨|喂|你好)[?？!！]*$/i.test(t))return A?['在','票也还在','说重点']:['在呢','一直在台上站着'];
 if(/^[?？!！.。…]+$/.test(t))return A?['你打问号？','该打问号的是我']:['标点也算台词啊','再给点字'];
 return A?['嗯？','我在说脱口秀的票，你在说哪出']:['嗯？','这句剧本里没有吧']
}

function catchLine(i,s){
 const R=S.route===0?[[
  [/对不起|抱歉|错了|不敢了/,'道歉收下了'],[/请你|请客|转你|钱/,'票我请，奶茶归你'],[/朋友|阿哲|教我|课|网上|抄/,'我就说，这不像你会说的话'],
  [/重来|重新说|撤回|当我没说/,'行，算你重说了'],[/别走|等等|等一下|等下|回来/,'没走呢'],[/瞎说|乱说|装的|嘴硬|骗你|逗你|开玩笑|没.{0,3}排队/,'我就知道，根本没人排队'],[/几点|哪里?见|在哪见/,'你倒是先答应啊'],[/想你|想见|喜欢/,'……你突然这么直接']
 ],[[/插队|加塞/,'那我可真插了啊'],[/猫/,'搬猫出来是吧']],[]]:[[
  [/紧张|慌|不会(聊天|说话|撩)/,'我也紧张。第一句我改了六遍'],[/笨|傻|蠢|尴尬|丢人|社死|丢脸/,'没事，就我一个观众'],[/朋友|阿哲|教我/,'替我谢谢这位朋友'],
  [/没看[见到]|不是给你|发错|忘|删|手滑/,'晚了，我已经看三遍了'],[/对不起|抱歉|错了/,'不用道歉，挺好笑的'],[/想你|想见|喜欢/,'这句没有括号，我信了']
 ],[],[]];
 const hit=(R[i]||[]).find(x=>x[0].test(s));return hit?hit[1]:''
}

return{guess:guess,reply:function(i,s){var o=endings(i,s,null).filter(Boolean),c=catchLine(i,s);if(c)o.unshift(c);return o.slice(0,3)},nudge:function(s){return nudge(s,1)}}})();
/* 均衡分：和见微设计稿同一条公式。效果占一半，价钱和用时取对数后平分另一半 */
var AA=[['Opus 5.6 最高档',60,10.92,66],['Opus 5.6 高档',59,2.06,18.2],['Fable 5.2 最高档',56,44.22,132],['GPT-6.3 Astra 最高档',55,6.2,22.7],['Sonnet 5.6 高档',54,1,17.6],['GPT-6.2 Sol 高档',47,.76,10.6]];
function bal(){var f=[function(r){return r[1]},function(r){return Math.log(r[2])},function(r){return Math.log(r[3])}].map(function(g,i){var x=AA.map(g),a=Math.min.apply(0,x),b=Math.max.apply(0,x);return function(r){var z=(g(r)-a)/(b-a);return i?1-z:z}});return AA.map(function(r){return Math.round(100*(f[0](r)*.5+f[1](r)*.25+f[2](r)*.25))})}
window.__w={check:check,game:GAME,bal:bal,AA:AA};

function make(id,cfg){var R=document.getElementById(id),st=R.querySelector('.st'),pn=R.querySelector('.pn'),cam=R.querySelector('.cam'),S=[].slice.call(R.querySelectorAll('.sl')),L=[].slice.call(R.querySelectorAll('.lb')),chip=R.querySelector('.chip'),bx=R.querySelector('[data-x]'),bf=R.querySelector('[data-f]'),open=false,cur=-1,n=S.length,mid=(n-1)/2,G={},an,A={};
 function lay(){var H=st.clientHeight,W=st.clientWidth;if(small.matches||!W)return;var k=Math.min(1.12,Math.max(.72,W/800)),gap=open?Math.min(92,(H-250*k)/(n-1)/.866):17;cam.style.setProperty('--w',340*k+'px');cam.style.setProperty('--h',236*k+'px');
  S.forEach(function(e){var i=+e.dataset.i,d=open&&i==cur?-62*k:0;e.style.transform='translate3d('+d+'px,'+d+'px,'+(mid-i)*gap+'px)'});
  var ox=W*.36+288*k*1.414/2,oy=H/2-104*k*.7071*.5;L.forEach(function(b,i){b.style.transform='translate('+(ox+6)+'px,'+(oy-((mid-i)*gap+8)*.866-b.offsetHeight/2)+'px)'});G={x:W*.36,y:function(i){return H/2-((mid-i)*gap+16)*.866}}}
 function panel(i){cur=i;L.forEach(function(b,k){b.setAttribute('aria-pressed',open&&k==i)});S.forEach(function(e){e.classList.toggle('on',open&&+e.dataset.i==i)});
  if(!open){pn.innerHTML=cfg.intro;return}
  var p=cfg.p[i];pn.innerHTML='<h4>'+p[0]+'<small class="w-'+p[1]+'">'+{r:'程序',m:'模型',h:'人',s:'界面'}[p[1]]+'</small></h4><p>'+p[2]+'</p>'+(p[3]||'');if(small.matches)L[i].after(pn);else lay();if(p[4])p[4](pn,A)}
 function set(o){open=o;R.classList.toggle('open',o);bx.textContent=o?'合上':'拆开看';bx.classList.toggle('pri',!o);bf.hidden=!o;bf.classList.toggle('pri',o);if(small.matches&&!o)R.firstElementChild.appendChild(pn);lay();panel(o?n-1:-1);if(small.matches&&o)R.querySelector('.bt').after(pn),L[n-1].after(pn)}
 /* 一个小方块从 from 层往上走，在 stop 层被弹开，或一路走到顶 */
 A.fly=function(text,from,stop,ok,done){if(calm||small.matches){done();return}chip.textContent=text;chip.className='chip';var w=chip.offsetWidth/2,x=G.x,T=function(a,b,s){return 'translate('+(a-w)+'px,'+(b-20)+'px) scale('+(s||1)+')'},a=G.y(from),b=G.y(stop),t=G.y(0);if(an)an.cancel();
  var K=ok?[{transform:T(x,a,.6),opacity:0},{transform:T(x,a),opacity:1,offset:.18},{transform:T(x,b+14),opacity:1,offset:.42},{transform:T(x,b-4),opacity:1,offset:.55},{transform:T(x,t),opacity:1,offset:.88},{transform:T(x,t-20),opacity:0}]
  :[{transform:T(x,a,.6),opacity:0},{transform:T(x,a),opacity:1,offset:.18},{transform:T(x,b+16),opacity:1,offset:.42},{transform:T(x,b+34),opacity:1,offset:.5},{transform:T(x,b+18),opacity:1,offset:.56},{transform:T(x-60,b+30),opacity:1,offset:.8},{transform:T(x-230,b+200)+' rotate(-24deg)',opacity:0}];
  an=chip.animate(K,{duration:2100,easing:'ease-in-out'});setTimeout(function(){chip.className='chip '+(ok?'good':'bad');done()},900)};
 A.go=function(i){if(!open)set(true);panel(i);if(small.matches)pn.scrollIntoView({block:'center'});return pn};
 bx.onclick=function(){set(!open)};bf.onclick=function(){cfg.act(A)};L.forEach(function(b,i){b.onclick=function(){panel(i)}});S.forEach(function(e){e.onclick=function(){if(!open)set(true);else panel(+e.dataset.i)}});
 new ResizeObserver(lay).observe(st);set(false)}
function form(run){return function(pn,A){pn.querySelector('form').onsubmit=function(e){e.preventDefault();run(pn.querySelector('input').value,pn,A)}}}
var F=function(v,l){return '<form class="chk"><input type="text" aria-label="'+l+'" maxlength="60" value="'+v+'"><button>'+(l=='写一句回她的话'?'发给她':'检查')+'</button></form><div class="out" aria-live="polite"></div>'};

/* 1. SKU 利润体检 */
var wf=(function(){var a=0,lo=-3587.18,sp=42987-lo,h='';[['收入',42987],['平台佣金',-4018.89],['达人佣金',-5398.2],['配送费',-8630],['广告',-4600],['退货和仓储',-5300.69],['进货到岸',-18626.4]].forEach(function(w){var b=a+w[1],l=Math.min(a,b);h+=row(w[0],(l-lo)/sp*100,Math.abs(w[1])/sp*100,w[1]>0?'on':'',Math.round(w[1]).toLocaleString('en-US').replace('-','−'));a=b});return h+row('<b>净利润</b>',0,-lo/sp*100,'neg','<b>−3,587</b>')})();
function runNum(t,pn,A){var r=check(t),bad=r.filter(function(x){return !x.ok}),o=pn.querySelector('.out'),q=function(l){return l.map(function(x){return '“'+esc(x.text)+'”'}).join('')};if(!r.length){o.textContent='这句话里没有金额或百分比，不用查。写个带单位或 % 的数字试试。';return}o.textContent='正在查…';A.fly((bad[0]||r[0]).text,3,2,!bad.length,function(){o.innerHTML=bad.length?'<b>拦下。</b>'+q(bad)+'在算好的结果里找不到，这段话退回重写。':'<b>放行。</b>'+q(r)+'有出处。'})}
var bi=0,BAD=['退货率高达 18.5%','每月能多赚 4,980 USD','整体净利率有 6.2%'];
make('w1',{intro:'<p>单看一个平台，看不到这笔亏损。这个工具把账合到一起算，再告诉你亏在哪。</p><p class="q">模拟数据。在开源项目 xianglouw/ecom-agent-skills（MIT）上改造，利润体检是我新增的部分。</p>',
act:function(A){var pn=A.go(2),t=BAD[bi++%3];pn.querySelector('input').value=t;runNum(t,pn,A)},p:[
['看板','s','运营只看这一层：哪个商品在亏，亏在哪一步。每个数字都能点开，看到算式和来自哪一行。'],
['人来批准','h','系统建议把 TikTok 售价从 29.99 调到 34.99，预计每月多赚 2,655 美元，前提是销量不变。','<div class="ok2"><button type="button" class="y" data-y="批准了。系统只记下这个决定，不会自己去改价，还是要人到后台操作。">批准</button><button type="button" data-y="驳回了。谁驳回的、为什么，都会留在记录里。">驳回</button></div><p class="out" aria-live="polite"></p>',function(pn){pn.querySelectorAll('[data-y]').forEach(function(b){b.onclick=function(){pn.querySelector('.out').textContent=b.dataset.y}})}],
['查数字的出处','r','模型写的每个金额和百分比，都要能在算好的结果里找到。你也来编一个试试。',F('退货率高达 18.5%','写一句带数字的话')+'<p class="q">它只查数字有没有出处，不判断整句话说得对不对。</p>',form(runNum)],
['模型写解释','m','模型拿到的是算好的结果，只负责写成人能看懂的话。规则写明：不许自己算新数字。'],
['程序算利润','r','两个平台的账合到一起，一笔一笔减。单位是美元。',rows(wf)],
['对不上的先隔离','r','有 4 行数据对不上：2 行找不到进货价，2 行的编号大小写不同。单独列出来等人确认，不当成 0，也不自动合并。'],
['三处数据','r','亚马逊只看得到自己那本账：这盏台灯每月赚 2,741 美元。同一盏灯在 TikTok 亏了 6,328，亚马逊后台不会告诉你。']]});

/* 2. 军师，你还在吗？ */
var gi=0,SAY=['开玩笑的，票给我留着','我是个笨蛋，对不起','今天月亮好圆','那你问别人吧'],WAY=['听成：想挽回','听成：接着玩梗','听成：让她找别人','听成：说重话'];
function runSay(t,pn,A){t=t.trim();var o=pn.querySelector('.out');if(!t){o.textContent='先写一句再发。';return}var i=GAME.guess(t),l=i<0?GAME.nudge(t):GAME.reply(i,t);o.textContent='…';A.fly(t.length>9?t.slice(0,9)+'…':t,5,i<0?4:3,i>=0,function(){o.innerHTML='<b>'+(i<0?'没听懂，她来追问':WAY[i])+'</b><div class="say">'+l.map(function(x){return '<span>'+esc(x)+'</span>'}).join('')+'</div>'})}
make('w2',{intro:'<p>互动聊天游戏。话说砸了，得靠你自己写一句圆回来。你写什么，决定她怎么接。</p><p class="q">用 Codex 和 Claude 一起做的。对白都是提前写好的。</p>',
act:function(A){var pn=A.go(4),t=SAY[gi++%4];pn.querySelector('input').value=t;runSay(t,pn,A)},p:[
['聊天界面','s','看起来就是一次普通的微信聊天。没有选项框，直接打字。'],
['预写的台词','r','她的每句话都是提前写好的。所以语气稳定，不会突然变成客服，也不花一分模型的钱。'],
['剧情走到哪','r','剧情有两条线，同一句话在两条线里意思不一样。程序记着你走到哪，再决定她怎么接。'],
['没听懂就追问','r','听不懂时不弹窗，也不硬猜，由她在聊天里问回来。连续两次没懂，才给备选句。','<p class="q">拿 44 句全新的话测过，第一次只认对 12 句。补了规则仍会漏，所以才要有这一层。</p>'],
['规则猜意思','r','她刚说：“本来多了张周六脱口秀的票。我问下一个吧。”你怎么回？',F('开玩笑的，票给我留着','写一句回她的话'),form(runSay)],
['你打的字','h','不限制说什么。这是最难的地方，也是好玩的地方。']]});

/* 3. 诊断器 */
var di=1;function co(){var d=DIAG[di],m=d.p[0][1];return '<p style="margin-top:12px"><b>'+d.n+'</b>，先做<b>'+d.p[0][0]+'</b></p>'+rows(d.p.map(function(p,i){return row(p[0],0,p[1]/m*100,i?'':'on',p[1]+' 万')}).join(''))+'<p class="q">单位是每年。'+(d.cov.length?d.cov.join('、')+'已经有工具能用，不建议再建。':'这家没有现成工具能覆盖。')+'</p>'}
make('w3',{intro:'<p>填 3 页信息，算出一家跨境电商该先在哪个环节用 AI、一年能少亏多少。</p><p class="q">示例客户是虚构的，系数是示例假设，可以当场改。</p>',
act:function(A){di=(di+1)%3;A.go(4);A.fly(DIAG[di].t+' 万',4,2,true,function(){})},p:[
['一页报告','s','给老板看的结论：先做哪几件，一年值多少钱，90 天怎么落地。'],
['动钱的要人批','h','改价、预算、采购、补货，这些环节固定成“AI 出建议，人审批”。'],
['核对每个数字','r','方案里的数字，逐个去算好的结果里找。找不到的标红，不让它混进给客户的方案。'],
['模型写成文字','m','模型只把算好的结果写成一段人话。它连不上时，用模板顶上，数字一个不变。'],
['程序算金额','r','同样的输入，每次都得到同样的金额。换一家公司，先做的事就变了。','<div class="co"></div>',function(pn){pn.querySelector('.co').innerHTML=co()}],
['先减掉已有的','r','平台和 ERP 已经能做的，先用起来。这部分不算进价值，也不劝客户重复花钱。'],
['填 3 页','r','公司规模、最痛的地方、数据放在哪。不问用哪家 ERP，问的是数据能不能取出来。']]});

/* 4. 见微 */
var by=1;function rank(){var b=bal(),o=AA.map(function(r,i){return[r,b[i]]}).sort(function(x,y){return by?y[1]-x[1]:y[0][1]-x[0][1]});return rows(o.map(function(e,i){var v=by?e[1]:e[0][1];return row(e[0][0],0,v,i?'':'on','<b>'+v+'</b> <em>$'+e[0][2].toFixed(2)+'</em>')}).join(''))+'<p class="q">'+(by?'均衡分：分数占一半，价钱和用时平分另一半。只在这 6 个里比。':'只看分数排。右边是做一道题的价钱。')+'</p>'}
make('w4',{intro:'<p>AI 选型搜索站。同一个模型，最高档 60 分，一道题 10.92 美元；高档 59 分，只要 2.06 美元。</p><p class="q">设计中，还没上线。分数和价钱来自 <a href="https://artificialanalysis.ai/agents/coding-agents/comparisons/claude-code-vs-codex" target="_blank" rel="noopener">Artificial Analysis 编程榜 v2.1</a>，2026 年 12 月 22 日查看。</p>',
act:function(A){by=1-by;A.go(1);document.querySelector('#w4 [data-f]').textContent=by?'只看分数排一次':'算上价钱和用时';A.fly(by?'算上价钱':'只看分数',4,1,true,function(){})},p:[
['搜索结果','s','想做视频、写代码，直接搜这件事，不用先懂模型的名字。'],
['均衡分','r','榜单只排谁最聪明，但你还要付钱、要等。所以自己算一个分。','<div class="rk"></div>',function(pn){pn.querySelector('.rk').innerHTML=rank()}],
['价钱和用时','r','按做完一道题花多少钱、等多久来比，不比每百万 token 的单价。单价低的，可能要绕很多步。'],
['跑分','r','两个分数差得比误差还小时，不说谁更好。'],
['来源','r','每个数字都带着来源和核对日期。缺一项就不打分，也不推荐。'],
['你要做的事','h','从“我要做什么”开始，不从“有哪些模型”开始。']]});
})();

document.querySelectorAll('[data-to]').forEach(function(b){b.onclick=function(){document.getElementById(b.dataset.to).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}});
