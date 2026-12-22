"use strict";
const $=k=>document.getElementById(k),ui=$('ui'),feed=$('log'),dock=$('dock'),pop=$('pop'),detail=$('detail');
const icons={
 chat:'<path d="M20 16.8a9.8 9.8 0 0 0 2-5.6C22 6.6 17.7 3 12 3S2 6.6 2 11.2c0 2.7 1.6 5.2 4.1 6.7L5.3 21l3.9-1.8c1 .2 1.9.3 2.8.3 3.4 0 6.3-1.1 8-2.7Z"/><path d="M8 11h.1M12 11h.1M16 11h.1" stroke-width="2.2"/>',
 people:'<circle cx="9" cy="7.5" r="3.7"/><path d="M2.5 20v-2.1c0-3.3 3.4-5 6.5-5s6.5 1.7 6.5 5V20H2.5ZM15.6 4.2a3.7 3.7 0 0 1 0 6.8m2.3 2.5c2.4 1 3.6 2.4 3.6 4.5v2H19"/>',
 album:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.1" cy="8.3" r="1.8"/><path d="m3 17 4-4 3 3 5.5-6 5.5 6.5"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5.5 5.5"/>',
 add:'<path d="M12 4v16M4 12h16"/>', close:'<path d="m5 5 14 14M19 5 5 19"/>',
 menu:'<path d="M3.5 5.5h17m-17 6.5h17m-17 6.5h17"/>',
 right:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m15 4-8 8 8 8"/>',more:'<g fill="currentColor" stroke="none"><circle cx="4.9" cy="12" r="1.75"/><circle cx="12" cy="12" r="1.75"/><circle cx="19.1" cy="12" r="1.75"/></g>',
 down:'<path d="M12 3v17m-7-7 7 7 7-7"/>',send:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
 face:'<circle cx="12" cy="12" r="9.75"/><path d="M8 14c2 4 6 4 8 0"/><path d="M8.4 9h.1m6.9 0h.1" stroke-width="2.4"/>',
 history:'<path d="M3 9a9.25 9.25 0 1 1 .6 8M2.8 3v6h5.8M12 6.5v6l4 2.2"/>',
 folder:'<path d="M2.3 7c0-1.6 1-2.6 2.6-2.6H10l2.5 3h6.6c1.7 0 2.6.9 2.6 2.5v7.5c0 1.6-.9 2.5-2.6 2.5H4.9c-1.6 0-2.6-.9-2.6-2.5V7Z"/>',
 clipboard:'<path d="M15 5h3.5A1.5 1.5 0 0 1 20 6.5v14a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 20.5v-14A1.5 1.5 0 0 1 5.5 5H9"/><rect x="9" y="2" width="6" height="5" rx="1.5"/><path d="M8 12h8m-8 4h5"/>',
 clock:'<circle cx="12" cy="12" r="9.6"/><path d="M12 6v6l4 2"/>',
 book:'<path d="M5 3h14v18H5Z M9 7h6m-6 4h6"/>',
 forward:'<path d="m3 5 9 7-9 7zM12 5l9 7-9 7z"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>'
};
function el(par,tag,css='',text){
 const n=document.createElement(tag);if(css)n.className=css;if(text!=null)n.textContent=text;if(par)par.appendChild(n);return n
}
function icon(par,which){
 const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.innerHTML=icons[which];par.append(svg);return svg
}
function button(par,txt,fn,css='',key=''){
 const b=el(par,'button',css,txt);b.type='button';if(key)b.dataset.key=key;
 b.onclick=()=>{if(b.isConnected&&!b.disabled)fn()};return b
}
function ib(par,ic,title,fn,css='icon',key=''){
 const b=button(par,'',fn,css,key);b.title=title;b.setAttribute('aria-label',title);icon(b,ic);return b
}
function avatar(p,id){
 const a=el(p,'span','avatar '+id);a.setAttribute('aria-hidden','true');
 if(id==='z')a.textContent='😎';
 if(id==='guide')a.textContent='课';
 if(id==='files')icon(a,'folder');
 if(id==='group')['🍳','🥟','🍉','🥑'].forEach((i,j)=>{el(a,'span','piece',i).style.background=['#fff0ba','#e3eff9','#ffe7e9','#dbf0d1'][j]});
 return a
}
const people={q:'乔宁',z:'阿哲',guide:'恋爱速成课',group:'今晚吃啥 (4)',files:'文件传输助手',me:'我'};
const photos={rain:'雨夜的便利店，橘猫躲在透明伞下',box:'橘猫坐在便利店门口的纸箱里',me:'我的头像',q:'乔宁的头像'};
const date=t=>({kind:'date',txt:t}),sys=t=>({kind:'sys',txt:t}),mine=(txt,quote)=>({id:'me',txt,quote}),theirs=(txt,quote)=>({id:'q',txt,quote}),friend=txt=>({id:'z',txt}),picture=(id,img)=>({id,img});
const names=['晴天','老板'];
const christen=['叫晴天吧。整条街就它那块儿没下雨','叫老板，咱俩给它打了半小时的伞'];
const home=['夯。南北通透，下楼就是便利店','拉完了。一下雨还得咱俩去撑伞'];
const offers=['想约我啊？那你得先取个号。','有空。怎么，想我了？'];
const firstLine='周六晚上有空吗？';
const note='（发完别解释，等对方害羞）';
const namesEnd=[['当面交代','一号贵宾','最佳助攻','那你早点睡'],['原作者见面会','这段没排过','同班同学','提前杀青']];
const routes=['制造稀缺','反客为主'];
function startLines(){return [date('两个月前　22:18'),sys('你已添加了乔宁，现在可以开始聊天了。'),mine('刚才便利店那张，给你发原图'),picture('me','rain'),theirs('哈哈哈哈 你看它这表情'),theirs('咱俩淋透了，它一根毛都没湿'),theirs('给它起个名呗')]}
function secondLines(){
 const n=S.cat;return [theirs(n+' 哈哈哈哈'),theirs('以后路过记得拍给我看呀'),date('上周五　18:43'),mine(n+(n==='老板'?'换办公室了':'搬新家了')),picture('me','box'),theirs('第八张了'),theirs('从夯到拉，你给它这套房排哪档？')]
}
function todayLines(){
 const x=S.home===1?[theirs('那我倒是有点盼着下雨了'),theirs('我说猫啊')]:[theirs('房子一般'),theirs('每周绕两站路给我拍猫的人，夯')];
 return [...x,date('今天　21:16'),{kind:'new',txt:'以下为新消息'},theirs(firstLine)]
}
function pastFriend(){return [date('今天　20:54'),mine('两个月了，每次都是我找她'),mine('再这么下去我都快成宠物博主了'),friend('你喜欢的是她还是猫'),mine('她啊'),friend('那你倒是约啊'),friend('给你看个我花了 9 块 9 买的课')]}
function friendGuide(){return [date('今天　21:17'),mine('她第一次主动找我了！！'),mine('她问我周六晚上有没有空'),friend('稳住'),friend('你别跟上次一样，直接把一周排班表甩过去'),friend('第三课，忙一点才显得抢手'),friend('挑一句，包出大结果')]}
function crashA(){return [theirs('行，那我不插队了'),theirs('本来多了张周六脱口秀的票，想问你去不去'),theirs('我问下一个吧')]}
function crashB(withdraw){return [...(withdraw?[theirs('晚啦，看完了')]:[]),theirs('（乔宁按要求害羞了三秒。）'),theirs('接下来我自由发挥，还是你有词给我？')]}
function lines(){return S.route===0?['别问别人。有人排队是假的，等你约我是真的。',S.cat+'说，给它撑过伞的终身免排队，包接送。','你先问问别人吧，没人我再调一下档期。']:['上句抄的。这句纯手搓，周六我想见你。','（男主发现括号也发了，申请改演默剧。）','你接得这么熟练，咱俩买的不会是同一门课吧？']}
function echoes(){return [
 {source:'乔宁　从夯到拉，你给它这套房排哪档？',text:'从夯到拉，我刚才那句能排哪档？',index:0},
 {source:'我　[图片] 雨夜的便利店',text:S.route===0?'请出示本店会员证。给它撑过伞的，免排队。':'（男主掏出一把伞。女主愿意往里挪挪吗？）',index:1}
]}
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
function tailFor(i){
 if(S.tries.at(-1)?.special===0)return ['两个月了，她记得的也不全是猫。','她把话术和你分开打了分。'][S.route];
 if(S.route===1&&S.tries.at(-1)?.special===1)return '那天等雨停的人，原来只有你。';
 return [['这回你终于有理由走正门了。','两个月前那张照片，成了周六的接头暗号。','你给别人的周末腾出了一个好位置。','课上教了怎么让她等，没教她不等了怎么办。'],['她约了你本人。军师没拿到入场券。','你们头一次没按教程走，倒是接上了。','同一门课，两个等对方先开口的人。','她替你写好了收尾，还挺体面。']][S.route][i]}
function postLines(i){const special=S.tries.at(-1)?.special;const a=i===3?(S.route===0?['她回了我一个嗯','嗯？','嗯','完了，课里没有嗯']:['她把自己写下班了','你说啥了','一句重话','第九课是道歉。这课不收你钱']):special===0?['她给我俩打了个分','从夯到拉？','我夯','那我呢','你想听真话吗']:special===1&&S.route===1?['你还记得便利店那场雨吗','记得啊，我说雨停了你还不走','乔宁早知道雨停了','合着我才是那个多余的天气预报']: [['阿哲，约上了','你看，我就说取号这招有用','我跟她说排队是假的','……这段你别写进课评'],['约上了，靠的是'+S.cat,'猫都能接单了？','她还留着那天的照片','你俩的合照？','也算吧。两个人都不在画面里'],['她跟下一个约上了','兄弟，好消息','啥','我问了，七天无理由还能退课'],['她说她喜欢本人说话','那我呢','她说下次别让你来','行，我这个号先下线'],['她要跟我当面演','演什么','不知道，咱们学到的那页用完了','你等会儿，我找找有没有进阶班'],['你俩买的同一门课','啊？她也花了九块九？','嗯','早说啊','？','我这还有个双人拼团的券']][S.route*3+i];
 return [date('今天　21:22'),...a.map((txt,j)=>j%2?friend(txt):mine(txt))]
}
let S, pending=null, clock=0, fast=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||false;
const isMobile=()=>window.innerWidth<=770;
const old=()=>S.phase==='name'||S.phase==='rank'||(pending?.next==='rank')||(pending?.next==='tonight');
function reset(){
 clearTimeout(clock);pending=null;hide();
 S={phase:'name',story:'q',room:'q',cat:'',home:null,route:null,withdrawn:false,skipped:false,now:false,asked:false,
 h:{q:startLines(),z:[date('两个月前　21:55'),mine('我在便利店门口躲雨'),friend('我看见你了，替猫撑伞那个是你吗'),mine('嗯，我旁边那个女生没带伞'),friend('那你倒是分她一半啊')],guide:[date('上周三　20:00'),{id:'guide',txt:'第一课　开场白怎么说'},{id:'guide',txt:'找到你们都感兴趣的话题。注意，同一只猫不建议连续使用八周。'}],group:[date('昨天　19:08'),{id:'group',txt:'老地方？'},mine('可以，给我留个位。'),{id:'group',txt:'靠窗那排，到了喊我'}],files:[date('周一　09:30'),mine('周末记得拿快递')]},
 lastHints:false, draft:'',echo:null,tries:[],drafts:0,mismatches:0,replays:0,done:false,post:false,base:null,newMsg:false,unread:{}};
 ui.classList.remove('showList');$('search').value='';redraw();
}
function openModal(title,kind=''){
 detail.replaceChildren();$('popTitle').textContent=title;pop.className=kind;if(!pop.open)pop.showModal();pop.scrollTop=0;
}
function hide(){if(pop.open)pop.close()}
function photo(img){
 openModal(photos[img],'picture');
 const b=button(detail,'',hide,'art zoomed '+img);b.setAttribute('aria-label','收起大图')
}
function addRow(p,m,appear=false){
 if(m.kind){const c=el(p,'div','center '+(m.kind==='new'?'unread':m.kind),m.txt);return c}
 const row=el(p,'div','bubbleRow'+(m.id==='me'?' self':'')+(appear?' lift':''));
 const a=button(row,'',()=>profile(m.id),'profileBtn');a.title=people[m.id];a.setAttribute('aria-label','查看'+people[m.id]+'的头像');avatar(a,m.id);
 const c=el(row,'div','stack');
 if(m.img){const b=button(c,'',()=>photo(m.img),'photo art '+m.img);b.setAttribute('aria-label','放大照片，'+photos[m.img])}
 else{el(c,'div','bubble',m.txt)}
 if(m.quote){
  const x=el(c,'div','quoted');
  if(m.quote==='我　[图片] 雨夜的便利店'){el(x,'span','','我　');el(x,'span','art rain thumb')}else x.textContent=m.quote
 }
 return row
}
function profile(id){
 if(id==='me'||id==='q'){photo(id);return}
 openModal(people[id]);const box=el(detail,'div','card');
 option(box,people[id],'查看聊天记录',()=>openRoom(id),null,id);
}
const lastMsg=id=>[...S.h[id]].reverse().find(m=>m.id)||{};
function when(id){
 if(id==='q'){if(S.now)return S.post||S.tries.length?'21:20':S.asked?'21:18':'21:16';return S.h.q.some(m=>m.img==='box')?'上周五':'22:18'}
 if(id==='z')return S.post?'21:22':S.asked?'21:17':S.now?'20:54':'21:55';
 return {group:'昨天',guide:'周三',files:'周一'}[id]
}
function showList(){
 $('search').value='';buildList();if(isMobile())ui.classList.add('showList');else $('search').focus();
}
function buildList(){
 const list=$('chats'),term=$('search').value.trim().toLowerCase();list.replaceChildren();
 let order=S.story==='z'?['z','q']:['q','z'];order=order.concat(['group','guide','files']);
 for(const id of order){
  const label=people[id],m=lastMsg(id),text=m.img?'[图片]':m.txt||'';
  if(term&&!label.toLowerCase().includes(term)&&!text.toLowerCase().includes(term))continue;
  const b=button(list,'',()=>openRoom(id),'chatrow'+(S.room===id?' live':''),'room-'+id);
  const wrap=el(b,'span','cwrap');avatar(wrap,id);
  if(S.unread[id])el(wrap,'span','red',Math.min(S.unread[id],99));
  const c=el(b,'div','chatinfo'),r=el(c,'div','nameline');
  el(r,'span','chatname cut',label);el(r,'time','',when(id));
  el(c,'div','preview cut',id==='q'&&S.draft&&S.phase==='rescue'?'[草稿] '+S.draft:text);
 }
 if(!list.childElementCount)el(list,'p','hintText','没有找到相关会话')
}
function openRoom(id){
 hide();ui.classList.remove('showList');$('search').value='';S.room=id;S.unread[id]=0;redraw()
}
function goLatest(){feed.scrollTop=feed.scrollHeight;S.newMsg=false;$('bottom').hidden=true}
function near(){return feed.scrollHeight-feed.clientHeight-feed.scrollTop<55}
function follow(){
 if(near()){S.newMsg=false;$('bottom').hidden=true}
 else $('bottom').hidden=false
}
function paintTitle(){
 const isTyping=!!(pending&&pending.id===S.room&&pending.list[0]?.id===pending.id&&!fast);
 $('name').textContent=isTyping?'对方正在输入…':people[S.room];
 $('skip').hidden=!old()||S.room!==S.story;
}
function redraw(){
 buildList();paintTitle();feed.replaceChildren();for(const m of S.h[S.room])addRow(feed,m);drawDock();goLatest()
}
function append(id,m,show=true){
 S.h[id].push(m);
 if(S.room===id){
  const canFollow=near();addRow(feed,m,show);if(canFollow)goLatest();else{S.newMsg=true;follow()}
 }
 if((S.room!==id||ui.classList.contains('showList'))&&m.id&&m.id!=='me')S.unread[id]=(S.unread[id]||0)+1;
}
function duration(m){
 if(m?.wait)return m.wait+520;
 if(!m||m.kind)return 410;
 if(m.id==='me')return 570;
 return m.img?680:Math.min(1480,460+Array.from(m.txt||'').length*47)
}
function play(id,list,next,finish){
 clearTimeout(clock);
 S.phase='waiting';S.story=id;pending={id,list:[...list],next,finish};openRoom(id);
 if(fast){flush();return}
 function step(){
  if(!pending)return;
  if(!pending.list.length){finishPlay();return}
  paintTitle();
  clock=setTimeout(()=>{if(!pending)return;const m=pending.list.shift();append(id,m);buildList();step()},duration(pending.list[0]));
 }
 step()
}
function finishPlay(){
 if(!pending)return;
 const d=pending;pending=null;clearTimeout(clock);S.phase=d.next;
 if(d.finish)d.finish();
 const can=near();paintTitle();drawDock();buildList();if(can)goLatest();else follow()
}
function flush(){
 clearTimeout(clock);if(!pending)return;
 for(const m of pending.list)append(pending.id,m,false);
 finishPlay();goLatest()
}
function named(i){
 S.cat=names[i];S.h.q.push(mine(christen[i]));play('q',secondLines(),'rank')
}
function enterToday(){S.now=true;S.h.z.push(...pastFriend())}
function ranked(i){
 S.home=i;S.h.q.push(mine(home[i]));play('q',todayLines(),'tonight',enterToday)
}
function jump(){
 if(!old())return;clearTimeout(clock);pending=null;hide();S.skipped=true;
 if(!S.cat)S.cat=names[0];if(S.home===null)S.home=0;
 S.h.q=[...startLines(),mine(christen[names.indexOf(S.cat)]),...secondLines(),mine(home[S.home]),...todayLines()];
 S.phase='tonight';S.story='q';enterToday();openRoom('q')
}
function consult(){
 S.asked=true;S.h.q=S.h.q.filter(m=>m.kind!=='new');const a=friendGuide();S.h.z.push(...a.slice(0,3));play('z',a.slice(3),'advice')
}
function loadReply(i){
 S.route=i;S.story='q';S.phase='draft';openRoom('q')
}
function changeReply(){
 S.misses=0;S.route=null;S.story='z';S.phase='advice';openRoom('z')
}
function crashReady(){
 S.base={q:S.h.q.slice(),z:S.h.z.slice()};S.lastHints=false
}
function deliver(){
 if(S.phase!=='draft')return;
 if(S.route===0){S.h.q.push(mine(offers[0]));{const c=crashA();c[0].wait=1500;play('q',c,'rescue',crashReady)}}
 else{
  S.h.q.push(mine(offers[1]+note));S.phase='recall';redraw()
 }
}
function recall(withdraw){
 S.withdrawn=withdraw;
 if(withdraw)S.h.q.splice(-1,1,sys('你撤回了一条消息'));
 const c=crashB(withdraw);c[0].wait=1300;play('q',c,'rescue',crashReady)
}
function settle(i,line='',match='备选句'){
 if(S.phase!=='rescue')return;
 hide();const msg=line.trim()||lines()[i];
 const echo=S.echo!==null&&line.trim()?echoes()[S.echo]:null;
 const special=echo&&msg===echo.text?S.echo:(i===0&&/从夯到拉|能排哪档|这句.{0,3}打几分/.test(msg)?0:null);
 S.tries.push({index:i,method:match,special});S.misses=0;S.said=msg;S.h.q.push(mine(msg,echo?.source));S.draft='';S.echo=null;S.lastHints=false;
 const out=endings(i,msg,special),got=match==='自写'&&special===null?catchLine(i,msg):'';
 if(got)out[0].txt==='这句顺耳多了'?out[0]=theirs(got):out.unshift(theirs(got));
 if(out[0])out[0]={...out[0],wait:950};play('q',out,'result')
}
function again(){
 if(!S.base)return;
 S.replays++;S.misses=0;S.h.q=S.base.q.slice();S.h.z=S.base.z.slice();S.echo=null;S.draft='';S.post=false;S.done=false;S.lastHints=false;
 S.story='q';S.phase='rescue';openRoom('q')
}
const latest=()=>S.tries[S.tries.length-1]?.index;
function post(){
 if(S.post){openRoom('z');return}
 S.post=true;const a=postLines(latest());S.h.z.push(...a.slice(0,2));play('z',a.slice(2),'result')
}
function stop(){
 S.done=true;S.story=S.room;S.phase='done';redraw()
}
// 返回 0/1/2 三种补救方向，3 为拒绝或说重话，-1 为没听懂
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
// 没听懂时，由乔宁在聊天里追问，不弹窗打断
function nudge(s,times){
 const t=s.normalize('NFKC').replace(/\s/g,''),A=S.route===0;
 if(times>1)return A?['算了，我直接问吧','这票你到底要不要？']:['你是不是词都忘光了','给你看提词器，挑一句'];
 if(/^[哈啊嘿嘻hH\u{1F600}-\u{1F64F}\u{1F900}-\u{1F9FF}]+$/u.test(t))return A?['笑完了？','票还在我手上呢']:['笑完了？','该你接词了'];
 if(/^(在吗?|你?在不在|hi|hello|嗨|喂|你好)[?？!！]*$/i.test(t))return A?['在','票也还在','说重点']:['在呢','一直在台上站着'];
 if(/^[?？!！.。…]+$/.test(t))return A?['你打问号？','该打问号的是我']:['标点也算台词啊','再给点字'];
 return A?['嗯？','我在说脱口秀的票，你在说哪出']:['嗯？','这句剧本里没有吧']
}
// 自己写的话里提到了什么，她先接住那一点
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
function submitCustom(){
 if(!S.draft.trim()||S.phase!=='rescue'||pop.open)return;S.drafts++;
 const msg=S.draft.trim(),guessId=guess(msg);
 if(S.echo!==null&&msg===echoes()[S.echo].text){settle(echoes()[S.echo].index,msg,'引用旧消息');return}
 if(guessId!==-1){settle(guessId,msg,'自写');return}
 S.mismatches++;S.misses=(S.misses||0)+1;const n=S.misses;
 S.h.q.push(mine(msg));S.draft='';S.echo=null;
 play('q',nudge(msg,n).map(x=>theirs(x)),'rescue',()=>{if(n>1){S.lastHints=true;S.misses=0}})
}
function echoMenu(){
 openModal('引用旧消息');
 el(detail,'p','copy',S.draft.trim()?'选一条会替换当前草稿，发送前还能改。':'挑一条你们的旧消息，看看这次能不能用上。');
 const box=el(detail,'div','card');
 echoes().forEach((e,i)=>option(box,e.source,e.text,()=>{hide();S.echo=i;S.draft=e.text;drawDock();goLatest()},null,null,'echo'+i));
 const f=el(detail,'div','footPair');button(f,'取消',hide,'soft','noecho')
}
function pickEmoji(){
 openModal('表情');const row=el(detail,'div','emojis');
 ['😂','🥺','🥹','😅','🤔','😎','🫠','😭','🙃','😳','🤡','😼','🐈','☔','🌧️','🙋','🙏','❤️'].forEach(v=>button(row,v,()=>{hide();const t=$('compose');if(t&&t.value.length+v.length<=t.maxLength){const at=t.selectionStart??t.value.length;t.setRangeText(v,at,t.selectionEnd??at,'end');t.oninput();t.focus()}},''))
}
function promptBar(text){
 const line=el(dock,'div','tools');
 if(S.phase==='rescue'&&!S.lastHints&&S.story===S.room)ib(line,'face','表情',pickEmoji,'icon','faces');
 ib(line,'album','聊天相册',album,'icon','album');
 ib(line,'history','查看前情',historyModal,'icon','earlier');
 const cap=el(line,'div','caption');
 if(text)el(cap,'span','',text);
 if(old()&&S.story===S.room){button(cap,'跳到今晚',jump,'smallLink phoneOnly','skip-mobile')}
 return line
}
function picker(labels,func,key='reply'){
 const choices=el(dock,'div','choices');
 labels.forEach((t,i)=>{const b=button(choices,'',()=>func(i),'choice',key+i);el(b,'span','',t);icon(b,'right')})
}
function cue(txt,id,fn,key){
 const b=button(dock,'',fn,'cue',key);if(id)avatar(b,id);el(b,'span','',txt);icon(b,'right');return b
}
function endButtons(){
 const b=el(dock,'div','footPair');
 if(!S.done)button(b,'就到这里',stop,'soft','finish');
 else button(b,'本轮记录',stats,'soft','stats');
 button(b,'换句话回',again,'soft','again');
 if(!S.post&&!S.done)button(b,'告诉阿哲',post,'filled','post');
 else if(S.done)button(b,'重新开始',confirmReset,'filled','restart');
 else button(b,S.room==='z'?'回看聊天':'回到阿哲',()=>openRoom(S.room==='z'?'q':'z'),'filled','look')
}
function drawDock(){
 dock.replaceChildren();const k=S.phase;dock.scrollTop=0;
 if(S.room!==S.story){
  promptBar('聊天记录');
  if(S.room==='q'&&S.post&&k==='result'){endButtons();return}
  cue('回到'+people[S.story]+'的聊天',S.story,()=>openRoom(S.story),'resume');return
 }
 if(k==='waiting'){
  const wait=el(dock,'div','kick');el(wait,'span','dot','···');button(wait,'直接看完本段',flush,'smallLink','flush');
  if(old())button(wait,'跳到今晚',jump,'smallLink phoneOnly','jumpwaiting');return
 }
 if(k==='name'){
  promptBar('给猫起个名');picker(christen,named,'cat');return
 }
 if(k==='rank'){
  promptBar('给新家打个分');picker(home,ranked,'rank');return
 }
 if(k==='tonight'){
  promptBar('喜欢她两个月了，第一次等到她先开口');
  cue('问问阿哲怎么回','z',consult,'consult');return
 }
 if(k==='advice'){
  promptBar('点一句，填到和乔宁的聊天框');
  picker(offers,loadReply,'route');return
 }
 if(k==='draft'){
  promptBar('阿哲发来的恋爱速成课');
  el(dock,'div','draft',offers[S.route]);const r=el(dock,'div','sendbar');
  button(r,'换一句',changeReply,'smallLink','change');button(r,'发送',deliver,'btnSend','send');return
 }
 if(k==='recall'){
  promptBar('你把括号里的备注也发出去了');
  const row=el(dock,'div','footPair');button(row,'装作没看见',()=>recall(false),'soft','leave');
  button(row,'撤回这条消息',()=>recall(true),'filled','recall');return
 }
 if(k==='rescue'&&S.lastHints){
  const l=promptBar('');button(l.querySelector('.caption'),'自己写一句',()=>{S.lastHints=false;drawDock();goLatest();$('compose').focus()},'smallLink','write');
  picker(lines(),i=>settle(i),'pick');return
 }
 if(k==='rescue'){
  promptBar(S.misses?'她没听懂，换个说法':'这次没有军师，自己圆回来');
  const p=el(dock,'div','replyPad');const c=el(p,'div','cmdline');
  const t=el(c,'textarea');t.placeholder='自己回一句…';t.rows=1;t.maxLength=120;t.id='compose';t.setAttribute('aria-label','自己写一句');t.autocomplete='off';t.value=S.draft;
  if(S.echo!==null){
   const ref=el(p,'div','reference');el(ref,'span','cut',echoes()[S.echo].source);
   ib(ref,'close','取消引用',()=>{S.echo=null;drawDock();goLatest()},'icon','removeEcho');
  }
  const r=el(p,'div','sendbar');
  const b=button(r,'',()=>{S.lastHints=true;drawDock();goLatest()},'contained','presets');icon(b,'chat');el(b,'span','','看看备选句');
  button(r,'引用旧消息',echoMenu,'contained','echo');
  const n=el(r,'span','mini');const send=button(r,'发送',submitCustom,'btnSend','sendCustom');
  t.oninput=()=>{S.draft=t.value;send.disabled=!S.draft.trim();n.textContent=S.draft.length>90?S.draft.length+' / 120':'';t.style.height='auto';t.style.height=Math.min(92,t.scrollHeight)+'px'};
  t.oninput();if(!isMobile()&&!pop.open&&!$('cover'))t.focus({preventScroll:true});
  t.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();if(!e.repeat)submitCustom()}};return
 }
 if(k==='result'){
  const i=latest(),h=el(dock,'h2','resultTitle');el(h,'small','','本局结尾');el(h,'span','',namesEnd[S.route][i]);const sv=button(h,'',shareCard,'save','share');icon(sv,'album');el(sv,'span','','存成图片');
  el(dock,'p','summary',tailFor(i));endButtons();return
 }
 if(k==='done'){
  const h=el(dock,'h2','resultTitle');el(h,'small','','聊天结束');el(h,'span','',namesEnd[S.route][latest()]);const sv=button(h,'',shareCard,'save','share');icon(sv,'album');el(sv,'span','','存成图片');endButtons()
 }
}
function option(parent,title,caption,fn,ic,id,key){
 const b=button(parent,'',fn,'option',key);if(ic)icon(b,ic);if(id)avatar(b,id);
 const s=el(b,'span','',title);if(caption)el(s,'small','',caption);
 icon(b,'right');return b
}
function contacts(){
 openModal('聊天');const p=el(detail,'div','card');
 ['q','z','group','guide','files'].forEach(id=>option(p,people[id],id===S.story?'当前剧情':'',()=>openRoom(id),null,id))
}
function album(){
 openModal('聊天相册');const row=el(detail,'div','album');
 const ids=[...new Set(S.h.q.filter(m=>m.img).map(m=>m.img))];
 ids.forEach(img=>{const b=button(row,'',()=>photo(img),'art '+img);b.setAttribute('aria-label',photos[img])});
 el(detail,'p','help','乔宁和你的聊天照片，共 '+ids.length+' 张。')
}
function historyModal(){
 openModal('查看前情');const box=el(detail,'div','card');
 for(const id of ['q','z'])S.h[id].forEach((m,j)=>{if(m.kind!=='date')return;const f=S.h[id].slice(j+1).find(y=>y.id);const s=f?.img?'[图片]':f?.txt||'';option(box,m.txt+' · '+people[id],s,()=>{openRoom(id);const row=feed.children[j];if(row)feed.scrollTop=Math.max(0,row.offsetTop-12);follow()},null,id)});
 el(detail,'p','help','跳转只用来回看，不会改变已经发出的消息。')
}
function stats(){
 openModal('本轮试玩记录');
 const box=el(detail,'dl','card');const r=(k,v)=>{el(box,'dt','',k);el(box,'dd','',v)};
 const q=S.tries,ix=q.map(t=>t.index),n=new Set(ix).size;
 r('开场',S.skipped?'跳到今晚':S.now?'走完前情':'前情中');r('猫的名字',S.cat||'未起名');
 r('纸箱新家',S.home===null?'还没看到':S.home?'拉完了':'夯');r('教程路线',S.route===null?'未选':routes[S.route]);
 if(S.route===1)r('撤回消息',S.withdrawn?'已撤回':S.phase==='draft'||S.phase==='recall'?'待选择':'未撤回');
 r('首次补救',q[0]?.method||'未完成');r('自写或引用尝试',S.drafts+' 次');r('她没听懂',S.mismatches+' 次');
 r('首个结局',n?namesEnd[S.route][ix[0]]:'未到达');r('点击换句',S.replays+' 次');r('达成不同结局',n+' 个');r('实际换过方向',n>1?'是':'否');r('主动点结束',S.done?'是':'否');
 if(n)el(detail,'p','help',ix.map(i=>namesEnd[S.route][i]).join(' → '));
 el(detail,'p','help','记录不包含你的自写原话。内容仅在本页临时保留，刷新或重开会清空。');
 const row=el(detail,'div','footPair');button(row,'回到聊天',hide,'filled','closeStats')
}
function confirmReset(){
 openModal('重新开始？');
 el(detail,'p','copy','聊天、草稿和本轮记录会一起清空。');
 const row=el(detail,'div','footPair');
 button(row,'取消',hide,'soft','cancel');button(row,'确认重开',reset,'filled','confirm')
}
function info(){
 openModal('军师，你还在吗？');
 el(detail,'p','copy','两个月前，你和乔宁在便利店门口躲雨。店里只剩一把伞，最后却撑在了一只橘猫头顶。\n\n后来，每次你想找她聊天，都得先去找那只猫。');
 el(detail,'p','help','《舔狗模拟器》离线试玩 03。角色和经历均为虚构，头像与猫照为生成素材。聊天不连接真实账号，不外发消息。');
 el(detail,'p','help','点下方的回复推进剧情。遇到意外后可以自己写、选备选句，或引用旧消息。程序按本地关键词匹配预写回复，可能接不准。没听懂时，乔宁会再问你一句。请勿输入真实隐私。');
 const row=el(detail,'div','footPair');button(row,'知道了',hide,'filled')
}
function menu(){
 openModal('聊天信息');
 const p=el(detail,'div','card');option(p,'军师，你还在吗？','离线互动故事 · 玩法说明',info,'book');
 if(old())option(p,'跳到今晚','未选的旧对白会按第一项补齐',jump,'forward',null,'jump');
 if(S.story!==S.room||ui.classList.contains('showList'))option(p,'回到当前剧情',people[S.story],()=>openRoom(S.story),'chat');
 option(p,'查看前情','按时间回看聊天',historyModal,'history');option(p,'聊天相册','',album,'album');
 const b=el(detail,'div','card');
 const t=button(b,'',()=>{fast=!fast;if(fast&&pending)flush();menu()},'option','speed');t.setAttribute('role','switch');t.setAttribute('aria-checked',String(fast));icon(t,'clock');el(t,'span','','消息立即显示');el(t,'i','bool'+(fast?' on':''));
 option(b,'本轮试玩记录','',stats,'clipboard');
 if(S.base&&S.tries.length&&!pending)option(b,'回到翻车那一刻','重试补救，保留已看过的结局',()=>{hide();again()},'history');
 option(b,'重新开始','',confirmReset,'forward',null,'restart').classList.add('danger');
 el(detail,'p','help','当前为虚构聊天。消息只存在本页，刷新即清空。');
}
function cover(){
 const c=el(document.body,'section','cover');c.id='cover';c.setAttribute('aria-label','封面');ui.inert=true;
 el(c,'div','art rain');const b=el(c,'div','coverBox');
 el(b,'h1','','军师，你还在吗？');
 el(b,'p','','你喜欢她两个月了，每次都是你先开口。今晚，她第一次主动找你。');
 el(b,'p','','你兄弟花 9 块 9 买了门恋爱课，非要教你怎么回。');
 const go=f=>{c.remove();ui.inert=false;f&&f();redraw()};
 const x=el(b,'div','coverBtns');button(x,'从头开始',()=>go(),'go','start');button(x,'直接到今晚',()=>go(jump),'late','startTonight');
 el(b,'small','','虚构的互动聊天，大约三分钟。你写的话只留在这一页，不会发给任何人。');
 b.tabIndex=-1;b.style.outline='none';b.focus()
}
// 把最后这段聊天画成一张图
function shareCard(){
 const url=getComputedStyle(document.documentElement).getPropertyValue('--atlas').match(/url\(["']?(.*?)["']?\)/)[1],im=new Image();
 im.onload=()=>{
  const W=1080,P=52,AV=92,F='"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif',c=document.createElement('canvas');let g=c.getContext('2d');
  const all=S.h.q,from=S.base.q.length,rows=[...S.base.q.slice(-(S.route===0?4:3)),...all.slice(from)].filter(m=>m.kind!=='date'),w0=im.width/2,h0=im.height/2,at={q:[0,0],me:[1,0],rain:[0,1],box:[1,1]};
  const wrap=(s,max,font)=>{g.font=font;const o=[];let l='';for(const ch of s){if(ch==='\n'||g.measureText(l+ch).width>max){o.push(l);l=ch==='\n'?'':ch}else l+=ch}o.push(l);return o};
  const pic=(k,x,y,s,q)=>{g.save();g.beginPath();g.roundRect(x,y,s,s,q);g.clip();g.drawImage(im,at[k][0]*w0,at[k][1]*h0,w0,h0,x,y,s,s);g.restore()};
  const bf='42px '+F,L=rows.map(m=>m.img?{m,h:360}:m.kind?{m,l:wrap(m.txt,800,'30px '+F),h:62}:(()=>{const l=wrap(m.txt,650,bf);return{m,l,h:l.length*62+44,w:Math.max(...l.map(v=>(g.font=bf,g.measureText(v).width)))+58}})());
  const end=namesEnd[S.route][latest()],tail=wrap(tailFor(latest()),W-2*P,'36px '+F),body=L.reduce((a,v)=>a+v.h+34,0),H=170+body+250+tail.length*54;
  c.width=W;c.height=H;g=c.getContext('2d');g.fillStyle='#ededed';g.fillRect(0,0,W,H);g.textBaseline='middle';
  g.fillStyle='#191919';g.font='600 46px '+F;g.textAlign='center';g.fillText('乔宁',W/2,70);g.fillStyle='#d9d9d9';g.fillRect(0,128,W,2);
  let y=166;
  for(const v of L){const me=v.m.id==='me';
   if(v.m.kind){g.fillStyle='#8d8d8d';g.font='30px '+F;g.textAlign='center';v.l.forEach((s,k)=>g.fillText(s,W/2,y+30+k*42))}
   else{pic(v.m.id,me?W-P-AV:P,y,AV,12);
    if(v.m.img)pic(v.m.img,me?W-P-AV-28-360:P+AV+28,y,360,14);
    else{const x=me?W-P-AV-28-v.w:P+AV+28;g.fillStyle=me?'#95ec69':'#fff';g.beginPath();g.roundRect(x,y,v.w,v.h,12);g.fill();g.beginPath();const e=me?x+v.w:x,d=me?14:-14;g.moveTo(e,y+30);g.lineTo(e+d,y+45);g.lineTo(e,y+60);g.fill();g.fillStyle='#191919';g.font=bf;g.textAlign='left';v.l.forEach((s,k)=>g.fillText(s,x+29,y+53+k*62))}}
   y+=v.h+34}
  y+=16;g.fillStyle='#fff';g.fillRect(0,y,W,H-y);g.textAlign='left';g.fillStyle='#07a553';g.font='32px '+F;g.fillText('本局结尾',P,y+54);g.fillStyle='#191919';g.font='600 50px '+F;g.fillText(end,P+154,y+52);
  g.fillStyle='#55595a';g.font='36px '+F;tail.forEach((s,k)=>g.fillText(s,P,y+122+k*54));g.fillStyle='#999';g.font='28px '+F;g.fillText('《军师，你还在吗？》　虚构互动聊天',P,H-44);
  const d=c.toDataURL('image/png');openModal('存成图片');const n=el(detail,'img','shotImg');n.src=d;n.alt='这一局的聊天截图，结尾是'+end;
  el(detail,'p','help','手机上长按图片保存。图里有你自己写的话，发之前看一眼。');
  const f=el(detail,'div','footPair'),a=el(f,'a','filled dl','下载图片');a.href=d;a.download='军师你还在吗_'+end+'.png'
 };
 im.src=url
}
function layout(){
 const rail=$('rail');
 const a=button(rail,'',()=>photo('me'),'meTop');a.setAttribute('aria-label','我的头像');avatar(a,'me');
 ib(rail,'chat','回到当前剧情',()=>openRoom(S.story),'railOn');
 ib(rail,'people','选择会话',contacts,'');ib(rail,'album','聊天相册',album,'');
 ib(rail,'menu','试玩菜单',menu,'push');
 icon($('back'),'back');icon($('listBack'),'back');icon($('listMenu'),'more');icon($('more'),'more');icon($('closePop'),'close');icon($('newChat'),'add');icon($('glass'),'search');icon($('skip'),'right');icon($('bottom'),'down');
 $('back').onclick=showList;$('listBack').onclick=()=>openRoom(S.story);
 $('search').oninput=buildList;$('newChat').onclick=contacts;$('sideStats').onclick=stats;$('more').onclick=menu;$('listMenu').onclick=menu;
 $('skip').onclick=jump;$('bottom').onclick=goLatest;$('closePop').onclick=hide;
 pop.addEventListener('click',e=>{if(e.target===pop){const r=pop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)hide()}});
 feed.onscroll=follow;window.addEventListener('resize',()=>{if(!isMobile())ui.classList.remove('showList');if(!S.newMsg){goLatest();requestAnimationFrame(()=>{if(!S.newMsg)goLatest()})}});
 const vv=window.visualViewport;
 if(vv)vv.onresize=()=>{if(isMobile()&&vv.scale===1){document.body.style.height=vv.height+'px';if(!S.newMsg||document.activeElement===$('compose'))goLatest()}else document.body.style.removeProperty('height')};
}
layout();reset();cover();
