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
var busy=0;(function(){var R=document.documentElement,box=document.getElementById('chat'),log=document.getElementById('log'),q=document.getElementById('q'),ask=document.getElementById('ask'),send=box.querySelector('form button'),bot=document.querySelector('.bot'),hist=[];
var QS=['他做过哪些 AI 产品？','角色聊着聊着出戏，怎么查？','哪些是他做的，哪些是团队的？','怎么联系他？'],
OFF=['他有三年 AI 产品经验。在彩云小梦做剧情续写和 AI 角色互动，在智汇主导商品图工作流和广告库存决策 Agent。关掉聊天往下滑，每个项目都有详细案例。','先看关键记忆有没有被召回。没召回，就查检索策略。召回了还是跑偏，就查角色卡和提示词的约束。','彩云小梦的指标都是团队成果。他负责剧情续写和角色互动的产品设计，主导语音包的定价和购买流程，参与模型策略。智汇的两个项目，他是项目负责人，和 7 人产研测团队一起做。','邮箱 ruopan@zhangruopan.com，电话 15975386509，微信 quartZ0520。'];
function add(s,c){var p=document.createElement('p');p.textContent=s;if(c)p.className=c;log.appendChild(p);log.scrollTop=log.scrollHeight;return p}
function open(){if(!box.hidden)return;scrollTo({top:0,behavior:'instant'});R.classList.add('talking');box.hidden=false;if(!log.firstChild)add('你好，我是若磐网站上的 AI 助手。他的项目、做法、分工，都可以问我。');fit();q.focus({preventScroll:true})}
function close(){box.hidden=true;R.classList.remove('talking');bot.focus({preventScroll:true})}
function fit(){var v=window.visualViewport;if(v)box.style.setProperty('--vh',v.height+'px')}
if(window.visualViewport)visualViewport.addEventListener('resize',function(){fit();log.scrollTop=log.scrollHeight});
function say(s){s=s.trim();if(!s||busy)return;busy=1;send.disabled=true;ask.hidden=true;ask.style.display='none';q.value='';add(s,'me');var p=add('正在想…','wait'),got='',ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},30000);
fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:s,history:hist}),signal:ctl.signal}).then(function(r){if(!r.ok||!r.body)throw 0;var rd=r.body.getReader(),d=new TextDecoder();return(function next(){return rd.read().then(function(x){if(x.done)return;got+=d.decode(x.value,{stream:true});if(got){p.className='';var end=log.scrollHeight-log.scrollTop-log.clientHeight<60;p.textContent=got;if(end)log.scrollTop=log.scrollHeight}return next()})})()}).then(function(){if(!got)throw 0}).catch(function(){p.className='';if(got)p.textContent=got+'\n（连接断了，回答没有说完）';else{var i=QS.indexOf(s);p.textContent=i<0?'现在连不上，没法回答这个问题。可以换个时间再问，或者直接联系他：ruopan@zhangruopan.com，微信 quartZ0520。':OFF[i];if(i<0)got=''}}).then(function(){clearTimeout(tm);if(got)hist.push({role:'user',content:s},{role:'assistant',content:got});hist=hist.slice(-8);busy=0;send.disabled=false;log.scrollTop=log.scrollHeight;if(matchMedia('(hover:hover)').matches)q.focus({preventScroll:true})})}
QS.forEach(function(s){var b=document.createElement('button');b.type='button';b.textContent=s;b.onclick=function(){say(s)};ask.appendChild(b)});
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
