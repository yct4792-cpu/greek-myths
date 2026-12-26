{
/* ---------- 1. words of the page in both languages ---------- */
let L=0;                                   // 0 English, 1 Chinese
const W={
h1:['Greek myths, all connected','希腊神话全关系'],
tabs:[['Overview','总览'],['Map','关系图'],['Family trees','家谱'],['Stories','故事'],['People','人物'],['Versions','不同说法'],['Sources','来源']],
hero:['In Greek myth, everyone is connected','希腊神话里，人人都有关系'],
heroP:['Tap any name to see that person’s parents, lovers, children and enemies, and the stories behind each tie.','点任何一个名字，就能看到父母、爱人、子女、仇敌，以及每段关系背后的故事。'],
nums:[['people','人物'],['ties','条关系'],['stories','个故事'],['family trees','份家谱']],
ages:['The whole story, from first to last','从头到尾，全部故事'],
agesP:['The myths have an order. Start at the top, or begin with the part you know.','神话有先后顺序。可以从头读起，也可以从熟悉的部分开始。'],
most:['Who is tied to the most people','谁的关系最多'],
mostP:['Parents, partners, children, helpers and enemies, counted together. Tap a name.','父母、伴侣、子女、帮手与仇敌合计。点名字查看。'],
seg:[['One person','看一个人'],['Everyone','看所有人'],['Link two people','两人关系']],
find:['Find a person','查找人物'],findS:['Search the stories','搜索故事'],
par:['Parents','父母'],or:['or','或'],sib:['Brothers and sisters','兄弟姐妹'],nopar:['No parents named here','此处未记载父母'],
alone:['Children with a partner not shown here, or with none','与此处未列出的伴侣所生，或独自所生'],
kids:['Children','子女'],ties:['Friends, helpers and enemies','朋友、帮手与仇敌'],inst:['Stories','故事'],other:['Other versions','其他说法'],
open:['Read more','查看详情'],onmap:['Show on the map','在关系图中查看'],read:['read','已读'],
all:['All','全部'],close:['Close','关闭'],back:['Back','返回'],prev:['Previous','上一个'],next:['Next','下一个'],
vs:['Where the ancient writers differ','古人说法不一之处'],cast:['People in this story','故事中的人物'],src:['Read the ancient text','阅读古代原典'],
srcP:['These open English translations on other sites.','以下链接会打开其他网站上的英文译文。'],more:['Videos and articles','视频与文章'],
yt:['Find videos on YouTube','在 YouTube 查找视频'],wk:['Look it up on Wikipedia','在维基百科查找'],bl:['Find videos on Bilibili','在哔哩哔哩查找视频'],
hint:['Oldest at the top. Drag to move, pinch or use + to zoom, tap a circle.','越早的人物越靠上。拖动移动，双指或按 + 放大，点圆圈查看。'],
lines:[['Family','亲子'],['Love','婚恋'],['Conflict','冲突'],['Help','帮助']],
from:['First person','第一个人'],to:['Second person','第二个人'],
linkP:['Choose two people to see the shortest chain of ties between them.','选择两个人，看看他们之间最短的关系链。'],nolink:['No chain found.','没有找到关系链。'],
trees:['Twelve families','十二个家族'],treesP:['Each tree runs from the oldest ancestor down. A pink name is a partner.','每份家谱从最早的祖先往下排。粉红色的名字是伴侣。'],
again:['shown above','见上文'],
stT:['Stories','故事'],pT:['People','人物'],noneF:['Nothing matches. Try another spelling.','没有找到，请换个写法。'],
vT:['Where the versions differ','不同说法'],vP:['There was never one official book of Greek myth. Poets and cities told the same story in different ways. These are the main places where they disagree.','希腊神话从来没有一本“官方”版本。诗人与城邦各有讲法。以下是主要的分歧之处。'],
vPar:['Who were the parents?','父母究竟是谁？'],vSt:['How did the story go?','故事究竟怎样？'],usual:['Used on this page','本页采用'],
sT:['Sources, and what is left out','来源与未收录内容'],
};
const t=k=>W[k][L];
const KIND={pr:['First gods','原始神'],ti:['Titans','泰坦'],ol:['Olympians','奥林匹斯神'],go:['Other gods','其他神'],ny:['Nymphs','仙女'],he:['Heroes','英雄'],ro:['Kings, queens and heirs','王室成员'],mo:['Mortals','凡人'],mb:['Monsters and strange beings','怪物与异类']};
const CPL={m:['Married','夫妻'],l:['Lovers','恋人'],f:['Taken by force or trick','强占或诱骗'],v:['Love that was not returned','单方面的爱'],c:['Had children together','共同生育子女']};
const TIE={k:[['Killed','杀死'],['Killed by','被其杀死']],h:[['Helped','帮助'],['Helped by','受其帮助']],t:[['Raised or taught','抚养或教导'],['Raised or taught by','受其抚养或教导']],p:[['Punished','惩罚'],['Punished by','被其惩罚']],e:[['Opposed','对抗'],['Opposed by','遭其对抗']],b:[['Betrayed','背叛'],['Betrayed by','被其背叛']],r:[['Companion of','同伴'],['Companion of','同伴']],g:[['Related to','亲属'],['Related to','亲属']]};
const CYC={dawn:[['The beginning','开天辟地'],['Out of nothing come the gods, three wars for the throne, and the first people.','从虚空到诸神、三次王位之争，以及最初的人类。'],'sickle'],
gods:[['The Olympians','奥林匹斯诸神'],['How each of the great gods was born, quarrelled, stole, loved and won a place.','各位大神如何出生、争吵、偷窃、相爱并赢得一席之地。'],'bolt'],
loves:[['Loves and punishments','爱与惩罚'],['What happens to people when gods want them, or when they think that they are as good as gods.','当神看上凡人，或凡人自以为不输于神时，会发生什么。'],'heart'],
heroes:[['The age of heroes','英雄时代'],['Perseus, Heracles, Jason and Theseus, and the women who made it possible.','珀耳修斯、赫拉克勒斯、伊阿宋、忒修斯，以及成就他们的女子。'],'club'],
thebes:[['The house of Thebes','忒拜王族'],['From the dragon’s teeth to Oedipus, Antigone and a necklace that ruins everyone.','从龙牙到俄狄浦斯、安提戈涅，以及毁掉所有人的项链。'],'necklace'],
troy:[['The Trojan War','特洛伊战争'],['A curse, a wedding, an apple, ten years of war and one wooden horse.','一个诅咒、一场婚礼、一个苹果、十年战争和一匹木马。'],'woodhorse'],
home:[['The journeys home','归途'],['Agamemnon’s bath, Odysseus’ ten years at sea, and the road to Rome.','阿伽门农的浴室、奥德修斯十年漂泊，以及通往罗马之路。'],'ship']};
const TREES=[
[['The first gods','最初的神'],['chaos'],['aphrodite','muses','cronus','rhea','iapetus','typhon','pontus','metis','clymene','dione','doris','helios','leto','boreas','erichthonius','cecrops']],
[['Zeus and his family','宙斯一家'],['cronus'],[],k=>'ol go ti'.includes(k)||k=='mb'],
[['Sea gods and monsters','海神与怪物'],['pontus','typhon'],['achilles']],
[['Prometheus to Jason','从普罗米修斯到伊阿宋'],['iapetus'],[]],
[['The children of the Sun','太阳神的后代'],['helios'],[]],
[['Io to Heracles','从伊俄到赫拉克勒斯'],['io'],['agenor']],
[['Europa, Crete and Thebes','欧罗巴、克里特与忒拜'],['agenor'],[]],
[['The kings of Athens','雅典诸王'],['cecrops','erichthonius'],[]],
[['Tantalus to Orestes','从坦塔罗斯到俄瑞斯忒斯'],['tantalus'],[]],
[['Sparta, Calydon and Ithaca','斯巴达、卡吕冬与伊塔刻'],['leda','icarius','oeneus','autolycus'],['hyllus','iphigenia','electra','chrysothemis','orestes']],
[['Achilles and Ajax','阿喀琉斯与埃阿斯'],['aegina'],[]],
[['The royal house of Troy','特洛伊王族'],['electra_p'],[]]];

/* ---------- 2. small helpers ---------- */
const $=s=>document.querySelector(s),main=$('#main'),dlg=$('#dlg'),body=$('#d-body'),foot=$('#d-foot');
const P=PEOPLE,S=Object.fromEntries(STORIES.map((s,i)=>[s.id,Object.assign(s,{n:i})])),ids=Object.keys(P);
const nm=id=>P[id].n[L],cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const draw=k=>'<svg viewBox="0 0 32 32" aria-hidden="true">'+ICONS[k].split('|').map(p=>`<path class="${p[0]}" d="${p.slice(2)}"/>`).join('')+'</svg>';
const md=id=>`<span class="md ${P[id].k} k-${P[id].k}">${draw(P[id].i)}</span>`;
const pp=(id,note='')=>`<button class="pp" data-p="${id}">${md(id)}<span>${nm(id)}${note?`<small><br>${note}</small>`:''}</span></button>`;
const line=(id,a,b,cls='')=>`<button class="line" data-p="${id}">${md(id)}<span><span class="tag ${cls}">${a}</span><b> ${nm(id)}</b>${b?`<i>${b}</i>`:''}</span></button>`;
const store={get(k,d){try{return JSON.parse(localStorage.getItem('gm-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('gm-'+k,JSON.stringify(v))}catch{}}};
let seen=new Set(store.get('read',[]));
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const hay=Object.fromEntries(ids.map(i=>[i,norm([...P[i].n,P[i].g,P[i].m,...P[i].r].join(' '))]));
const lookup=q=>{q=norm(q.trim());if(!q)return[];const nz=i=>norm(P[i].n[0]+' '+P[i].n[1]+' '+P[i].m);
 return ids.filter(i=>hay[i].includes(q)).sort((a,b)=>(nz(b).startsWith(q)||P[b].n[1].startsWith(q))-(nz(a).startsWith(q)||P[a].n[1].startsWith(q))||nz(b).includes(q)-nz(a).includes(q)||deg[b]-deg[a])};

/* ---------- 3. who is tied to whom ---------- */
const parents={},kidsOf={},alt={},cpl={},tie={},inS={},adj={},deg={};
for(const i of ids){kidsOf[i]=[];alt[i]=[];cpl[i]=[];tie[i]=[];inS[i]=[];adj[i]=[]}
const join=(a,b,type,x,w)=>{adj[a].push({to:b,type,x,w,dir:1});adj[b].push({to:a,type,x,w,dir:0})};
for(const [ps,c] of FAMILY){parents[c]=ps;for(const p of ps){kidsOf[p].push(c);join(p,c,'fam',null,1)}}
for(const o of OTHER)alt[o[1]].push(o);
for(const u of COUPLES){cpl[u[0]].push([u[1],u]);cpl[u[1]].push([u[0],u]);join(u[0],u[1],'cpl',u,1.05)}
for(const r of TIES){tie[r[0]].push([r[1],r,0]);tie[r[1]].push([r[0],r,1]);join(r[0],r[1],'tie',r,1.25)}
for(const s of STORIES)for(const p of s.p)inS[p].push(s);
for(const i of ids)deg[i]=new Set(adj[i].map(a=>a.to)).size;
const nTies=FAMILY.reduce((n,f)=>n+f[0].length,0)+COUPLES.length+TIES.length;
const sibs=i=>{const m=new Map();for(const p of parents[i]||[])for(const c of kidsOf[p])if(c!=i)m.set(c,(m.get(c)||0)+1);const full=(parents[i]||[]).length;return [...m].map(([c,n])=>[c,n==full&&(parents[c]||[]).length==full]).sort((a,b)=>b[1]-a[1])};

/* the family view: used on the map tab and in every person's card */
function family(i,mid){
 const ps=parents[i]||[],sb=sibs(i),done=new Set();let h='<div class="ego">';
 h+=`<p class="cap">${ps.length?t('par'):t('nopar')}</p>`;
 if(ps.length)h+=`<div class="gen">${ps.map(p=>pp(p)).join('')}</div>`;
 h+='<div class="stem"></div>'+(mid||`<div class="gen">${md(i)}</div>`);
 if(alt[i].length)h+=alt[i].map(o=>`<p class="alt">${cap(t('or'))}${L?'：':': '}${o[0].map(p=>`<button class="nm" data-p="${p}">${nm(p)}</button>`).join(L?'与':' and ')}${L?'。':'. '}${o[2+L]}${L?'。':'.'}</p>`).join('');
 let b='';
 const order='mclfv',list=cpl[i].slice().sort((x,y)=>order.indexOf(x[1][2])-order.indexOf(y[1][2]));
 for(const [o,u] of list){const ch=kidsOf[i].filter(c=>parents[c].includes(o));ch.forEach(c=>done.add(c));
  b+=`<div class="br"><button data-p="${o}"><span>${md(o)}</span><span><span class="tag t-${u[2]}">${CPL[u[2]][L]}</span><b>${nm(o)}</b></span></button>${u[3+L]?`<p class="note">${u[3+L]}</p>`:''}${ch.length?`<div class="kids">${ch.map(c=>pp(c)).join('')}</div>`:''}</div>`}
 const rest=kidsOf[i].filter(c=>!done.has(c));
 if(rest.length)b+=`<div class="br"><p class="tag">${list.length?t('alone'):t('kids')}</p><div class="kids">${rest.map(c=>pp(c)).join('')}</div></div>`;
 if(b)h+=`<div class="brs">${b}</div>`;
 h+='</div>';
 if(sb.length)h+=`<h3 class="sec">${t('sib')}</h3><div class="gen" style="justify-content:flex-start">${sb.slice(0,12).map(([c])=>pp(c)).join('')}${sb.length>12?`<button class="more" data-more>+ ${sb.length-12}</button><template>${sb.slice(12).map(([c])=>pp(c)).join('')}</template>`:''}</div>`;
 return h}
function tiesOf(i){if(!tie[i].length)return'';
 const o='gtrhbpek';return `<h3 class="sec">${t('ties')}</h3>`+tie[i].slice().sort((a,b)=>o.indexOf(b[1][2])-o.indexOf(a[1][2])).map(([x,r,d])=>line(x,TIE[r[2]][d][L],r[3+L],'t-'+r[2])).join('')}
const storyRow=s=>`<button class="st" data-s="${s.id}"><span class="shard">${draw(P[s.p[0]].i)}</span><span><h3>${s.t[L]}</h3><p>${s.h[L]}${seen.has(s.id)?` <em>${t('read')}</em>`:''}</p></span></button>`;

/* ---------- 4. the pop-up card: people and stories, with a way back ---------- */
let trail=[];
const at=()=>trail[trail.length-1];
const link=(q,site)=>({yt:'https://www.youtube.com/results?search_query=',wk:L?'https://zh.wikipedia.org/w/index.php?search=':'https://en.wikipedia.org/w/index.php?search=',bl:'https://search.bilibili.com/all?keyword='})[site]+encodeURIComponent(q);
const outs=(title)=>`<h3 class="sec">${t('more')}</h3><div class="srcs">${(L?['wk','bl','yt']:['yt','wk']).map(k=>`<a target="_blank" rel="noopener" href="${link(k=='wk'?title:title+(L?' 希腊神话':' Greek mythology'),k)}">${t(k)}</a>`).join('')}</div>`;
function rich(s){return s.replace(/\{(\w+)(?::([^}]*))?\}/g,(m,id,x)=>`<button class="nm" data-p="${id}">${x||nm(id).replace(/（.*?）/,'').replace(/ (son of Hellen|of the winds|the Pleiad|of Corinth|of Thebes|of Athens|of Troy|of Lycia|the Amazon|of the Lapiths|wife of Athamas|of Dardania)$/,'')}</button>`)}
function show(){
 const [k,id]=at().k;$('#d-back').textContent=trail.length>1?'‹ '+t('back'):'';$('#d-back').disabled=trail.length<2;$('#d-x').textContent=t('close');
 if(k=='p'){const p=P[id];
  body.innerHTML=`<div class="sh who k-${p.k} ${p.k}">${md(id)}<div><h2 id="d-title">${nm(id)}</h2><p class="g"><span lang="el">${p.g}</span> · ${p.n[1-L]}${p.m&&p.m!=p.n[0]?` · ${L?'罗马名':'Roman'} ${p.m}`:''}</p><p>${p.r[L]}</p></div></div>
  <div class="sb"><div class="tx"><p>${p.a[L]}</p></div><div class="acts"><button class="btn" data-map="${id}">${t('onmap')}</button></div>
  ${inS[id].length?`<h3 class="sec">${t('inst')}</h3>${inS[id].map(storyRow).join('')}`:''}<h3 class="sec">${L?'家族与爱情':'Family and loves'}</h3>${family(id)}${tiesOf(id)}${outs(p.n[L].replace(/（.*?）/,''))}</div>`;foot.innerHTML=''}
 else{const s=S[id],a=STORIES[s.n-1],z=STORIES[s.n+1];seen.add(id);store.set('read',[...seen]);
  body.innerHTML=`<div class="sh"><span class="big">${draw(P[s.p[0]].i)}</span><h2 id="d-title">${s.t[L]}</h2><p>${s.h[L]}</p></div>
  <div class="sb"><div class="tx">${(L?s.z:s.e).map(x=>`<p>${rich(x)}</p>`).join('')}</div>
  ${s.v.length?`<div class="vs"><h3>${t('vs')}</h3>${s.v.map(v=>`<p>${v[L]}</p>`).join('')}</div>`:''}
  <h3 class="sec">${t('cast')}</h3><div class="gen" style="justify-content:flex-start">${s.p.map(p=>pp(p)).join('')}</div>
  <h3 class="sec">${t('src')}</h3><p class="sub small">${t('srcP')}</p><div class="srcs">${s.s.map(x=>`<a target="_blank" rel="noopener" href="${x[2]}">${x[L]}</a>`).join('')}</div>${outs(s.t[L])}</div>`;
  foot.innerHTML=`<button ${a?`data-go="${a.id}"`:'disabled'}><small>${t('prev')}</small>${a?a.t[L]:''}</button><button ${z?`data-go="${z.id}"`:'disabled'}><small>${t('next')}</small>${z?z.t[L]:''}</button>`}
 body.scrollTop=at().y||0;try{history.replaceState(null,'','#'+k+'-'+id.replace('_','-'))}catch{}}
function open(k,id){if(trail.length)at().y=body.scrollTop;const c=at();if(c&&c.k[0]==k&&c.k[1]==id)return;trail.push({k:[k,id]});show();if(!dlg.open){dlg.showModal()}body.focus({preventScroll:true})}
$('#d-back').onclick=()=>{if(trail.length>1){trail.pop();show();body.focus({preventScroll:true})}};
$('#d-x').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target==dlg)dlg.close()};
dlg.onclose=()=>{const y=main.scrollTop;trail=[];body.innerHTML='';try{history.replaceState(null,'','#'+TABS[tab])}catch{}if(tab==0||tab==3){render();main.scrollTop=y}};

/* ---------- 5. the tabs ---------- */
const TABS=['overview','map','trees','stories','people','versions','sources'];
let tab=0,mode=0,who='zeus',a='achilles',z='medusa',tree=0,cyc='',kind='',stop=()=>{};
const V=[
function overview(){
 const top=ids.slice().sort((x,y)=>deg[y]-deg[x]).slice(0,10),n=[ids.length,nTies,STORIES.length,TREES.length];
 main.innerHTML=`<section class="hero"><div class="words"><h2>${t('hero')}</h2><p>${t('heroP')}</p></div>${SHIP(innerWidth>=900)}</section><div class="key"></div>
 <dl class="nums">${W.nums.map((w,i)=>`<div><dt>${w[L]}</dt><dd>${n[i]}</dd></div>`).join('')}</dl>
 <section class="band"><h2>${t('ages')}</h2><p class="sub">${t('agesP')}</p><div class="ages">${Object.entries(CYC).map(([k,c])=>`<button class="age" data-c="${k}"><span class="shard">${draw(c[2])}</span><span><b>${c[0][L]}</b><small>${c[1][L]}</small></span><span>${STORIES.filter(s=>s.c==k).length}</span></button>`).join('')}</div></section>
 <section class="band"><h2>${t('most')}</h2><p class="sub">${t('mostP')}</p><div class="bars">${top.map(i=>`<button data-p="${i}">${nm(i)}<span><i style="width:${deg[i]/deg[top[0]]*84}%"></i>${deg[i]}</span></button>`).join('')}</div></section>`},
function map(){
 const seg=`<div class="seg" role="group">${W.seg.map((w,i)=>`<button data-m="${i}" aria-pressed="${mode==i}">${w[L]}</button>`).join('')}</div>`;
 if(mode==1)return big(seg);
 if(mode==0){
  main.innerHTML=`<section class="band">${seg}<div style="height:12px"></div><div class="find" id="f1"></div><div style="height:22px"></div>${family(who,`<button class="me" data-p="${who}" data-self>${md(who)}<b>${nm(who)}</b><span>${P[who].r[L]}</span><span class="btn">${t('open')}</span></button>`)}${tiesOf(who)}</section>`;
  picker('#f1',t('find'),'',i=>{who=i;render();main.scrollTop=0})}
 else{
  main.innerHTML=`<section class="band">${seg}<p class="sub" style="margin:14px 0">${t('linkP')}</p><div class="two"><div><label for="f1-i">${t('from')}</label><div class="find" id="f1"></div></div><div><label for="f2-i">${t('to')}</label><div class="find" id="f2"></div></div></div>
  <div class="row" style="margin-top:12px">${[['achilles','medusa'],['helen','heracles'],['odysseus','zeus'],['oedipus','europa'],['medea','minotaur'],['prometheus','achilles']].map(([x,y])=>`<button class="chip" data-two="${x},${y}">${nm(x)} – ${nm(y)}</button>`).join('')}</div><div class="chain">${chain(a,z)}</div></section>`;
  picker('#f1','',nm(a),i=>{a=i;render()});picker('#f2','',nm(z),i=>{z=i;render()})}},
function trees(){
 const T=TREES[tree];
 main.innerHTML=`<section class="band"><h2>${t('trees')}</h2><p class="sub">${t('treesP')}</p><div class="row" style="margin-top:14px">${TREES.map((x,i)=>`<button class="chip" data-t="${i}" aria-pressed="${i==tree}">${x[0][L]}</button>`).join('')}</div>${plant(T)}</section>`;
 main.querySelector('.chip[aria-pressed=true]').scrollIntoView({block:'nearest',inline:'center'})},
function stories(){
 main.innerHTML=`<section class="band"><h2>${t('stT')}</h2><div class="find" style="margin-top:14px"><input type="search" id="q" aria-label="${t('findS')}" placeholder="${t('findS')}"></div>
 <div class="row" style="margin-top:12px"><button class="chip" data-f="" aria-pressed="${!cyc}">${t('all')}</button>${Object.entries(CYC).map(([k,c])=>`<button class="chip" data-f="${k}" aria-pressed="${cyc==k}">${c[0][L]}</button>`).join('')}</div><div id="out" style="margin-top:22px"></div></section>`;
 const q=$('#q'),go=()=>{const x=norm(q.value.trim());const hit=s=>(!cyc||s.c==cyc)&&(!x||norm([...s.t,...s.h,...s.p.flatMap(p=>P[p].n),L?s.z.join(''):s.e.join(' ')].join(' ')).includes(x));
  $('#out').innerHTML=Object.entries(CYC).map(([k,c])=>{const l=STORIES.filter(s=>s.c==k&&hit(s));return l.length?`<div class="cyc"><h3>${c[0][L]}</h3><p>${c[1][L]}</p><div class="sts">${l.map(storyRow).join('')}</div></div>`:''}).join('')||`<p class="sub">${t('noneF')}</p>`};
 q.oninput=go;go()},
function people(){
 main.innerHTML=`<section class="band"><h2>${t('pT')}</h2><div class="find" style="margin-top:14px"><input type="search" id="q" aria-label="${t('find')}" placeholder="${t('find')}"></div>
 <div class="row" style="margin-top:12px"><button class="chip" data-k="" aria-pressed="${!kind}">${t('all')}</button>${Object.entries(KIND).map(([k,c])=>`<button class="chip k-${k}" data-k="${k}" aria-pressed="${kind==k}"><span class="dot"></span>${c[L]}</button>`).join('')}</div><div id="out"></div></section>`;
 const q=$('#q'),coll=new Intl.Collator(L?'zh-Hans-u-co-pinyin':'en'),go=()=>{const l=(q.value.trim()?lookup(q.value):ids.slice().sort((x,y)=>coll.compare(nm(x),nm(y)))).filter(i=>!kind||P[i].k==kind);
  $('#out').innerHTML=l.length?`<div class="ppl">${l.map(i=>`<button class="line" data-p="${i}">${md(i)}<span><b>${nm(i)}</b><i>${P[i].r[L]}</i></span></button>`).join('')}</div>`:`<p class="sub">${t('noneF')}</p>`};
 q.oninput=go;go()},
function versions(){
 const by={};for(const o of OTHER)(by[o[1]]??=[]).push(o);const and=L?'与':' and ';
 main.innerHTML=`<section class="band"><h2>${t('vT')}</h2><p class="sub">${t('vP')}</p><h3 class="sec">${t('vPar')}</h3><div class="ppl">${Object.entries(by).map(([c,l])=>`<button class="line" data-p="${c}">${md(c)}<span><b>${nm(c)}</b><i>${parents[c]?`${t('usual')}${L?'：':': '}${parents[c].map(nm).join(and)}`:t('nopar')}</i>${l.map(o=>`<i>${cap(t('or'))}${L?'：':': '}${o[0].map(nm).join(and)}${L?'（':' ('}${o[2+L]}${L?'）':')'}</i>`).join('')}</span></button>`).join('')}</div>
 <h3 class="sec">${t('vSt')}</h3><div class="sts">${STORIES.filter(s=>s.v.length).map(s=>`<button class="st" data-s="${s.id}"><span class="shard">${draw(P[s.p[0]].i)}</span><span><h3>${s.t[L]}</h3>${s.v.map(v=>`<p>${v[L]}</p>`).join('')}</span></button>`).join('')}</div></section>`},
function sources(){
 const by=new Map();for(const s of STORIES)for(const x of s.s){const w=x[L].replace(/^(Homer, (?:Iliad|Odyssey)|Ovid, Metamorphoses|Apollonius, Argonautica|Quintus of Smyrna|Virgil, Aeneid|Homeric Hymn|Apollodorus, Library|Callimachus, Hymn).*/,'$1').replace(/^(.*?》).*/,'$1').replace(/ [E\d][\d.–, -]*$/,'').replace(/ E?\.?\d.*$/,'');if(!by.has(w))by.set(w,x[2])}
 main.innerHTML=`<section class="band"><h2>${t('sT')}</h2>${NOTES[L].map(p=>`<p class="sub">${p}</p>`).join('')}<h3 class="sec">${L?'所用古代著作':'Ancient works used'}</h3><div class="srcs" style="max-width:720px">${[...by].map(([w,u])=>`<a target="_blank" rel="noopener" href="${u}">${w}</a>`).join('')}</div></section>`}];
const NOTES=[[
'The stories are retold here in new words. The families and the main events were compared with English translations of 36 sections from 18 ancient works, above all Hesiod’s Theogony, Homer, Ovid and the Library of Apollodorus. The other references were not opened one by one. Under each story you can open the passages it rests on.',
'Where the ancient writers disagree, the most widely told version is used and the main differences are named under the story and in the Versions tab.',
'Some well-known stories survive mainly in Roman writers: Narcissus, Arachne, Pygmalion, Baucis and Philemon, Pyramus and Thisbe, Psyche, and most of Aeneas and Dido. The Greek names are used for them here too.',
'Several of these stories contain rape, incest and the killing of children. They are told plainly and without detail.',
'Left out: most of the fifty Nereids and three thousand Ocean nymphs, the smaller river gods, the full lists of Argonauts, suitors and warriors at Troy, many local kings, and most of the Orphic myths. The Roman gods appear only by name.',
'The small drawings and the ship were made for this page. The ship follows an old vase-painting subject, Odysseus and the Sirens.'],[
'故事均以自己的文字重新讲述。家族关系与主要事件对照了18部古代著作中36个部分的英文译本，主要是赫西俄德《神谱》、荷马、奥维德与阿波罗多洛斯《书藏》；其余引文没有逐条打开核对。每个故事下方可打开所依据的段落。',
'古代作家说法不一时，采用流传最广的版本，主要差异列在故事下方和“不同说法”一栏。',
'有些著名故事主要由罗马作家保存：那耳喀索斯、阿剌克涅、皮格马利翁、包喀斯与菲勒蒙、皮剌摩斯与提斯柏、普绪刻，以及埃涅阿斯与狄多的大部分情节。这里同样使用希腊名字。',
'其中一些故事涉及强暴、乱伦与杀害儿童，这里如实讲述，不作细节描写。',
'未收录：五十位海仙女与三千海洋仙女中的大多数、较小的河神、阿耳戈英雄、求婚者与特洛伊战士的完整名单、许多地方国王，以及大部分俄耳甫斯教神话。罗马诸神只列出名字。',
'小图与船均为本页绘制。船的题材取自古代瓶画“奥德修斯与塞壬”。']];

/* search box with suggestions */
function picker(sel,ph,val,pick){const f=$(sel);f.innerHTML=`<input type="search" id="${sel.slice(1)}-i" autocomplete="off" aria-label="${ph||t('find')}" placeholder="${ph||t('find')}"><div class="sug" hidden></div>`;
 const q=f.firstChild,s=f.lastChild;q.value=val;
 const go=()=>{const l=lookup(q.value).slice(0,7);s.hidden=!l.length;s.innerHTML=l.map(i=>`<button data-i="${i}">${md(i)}<span><b>${nm(i)}</b><small>${P[i].r[L]}</small></span></button>`).join('')};
 q.onfocus=()=>q.select();q.oninput=go;q.onkeydown=e=>{if(e.key=='Enter'){const l=lookup(q.value);if(l[0]){q.blur();pick(l[0])}}if(e.key=='Escape')s.hidden=true};
 q.onblur=()=>setTimeout(()=>s.hidden=true,200);
 s.onpointerdown=e=>e.preventDefault();s.onclick=e=>{const b=e.target.closest('[data-i]');if(b){e.stopPropagation();pick(b.dataset.i)}}}

/* shortest chain between two people */
function chain(a,z){const D={[a]:0},B={},Q=new Set([a]);
 while(Q.size){let u,m=1e9;for(const q of Q)if(D[q]<m){m=D[q];u=q}Q.delete(u);if(u==z)break;
  for(const e of adj[u]){const d=D[u]+e.w;if(d<(D[e.to]??1e9)-1e-9){D[e.to]=d;B[e.to]=[u,e];Q.add(e.to)}}}
 if(a!=z&&!B[z])return`<p>${t('nolink')}</p>`;
 const st=[];for(let c=z;c!=a;){const [u,e]=B[c];st.unshift([c,e]);c=u}
 const one=i=>`<button class="line" data-p="${i}">${md(i)}<span><b>${nm(i)}</b><i>${P[i].r[L]}</i></span></button>`;
 let from=a;return one(a)+st.map(([c,e])=>{let x,k='--fam',s='';
  if(e.type=='fam')x=e.dir?(L?`${nm(from)} 是 ${nm(c)} 的父母`:`${nm(from)} is a parent of ${nm(c)}`):(L?`${nm(from)} 是 ${nm(c)} 的子女`:`${nm(from)} is a child of ${nm(c)}`);
  if(e.type=='cpl'){k='--love';x=CPL[e.x[2]][L]+(e.x[3+L]?(L?'：':': ')+e.x[3+L]:'')}
  if(e.type=='tie'){k='htr'.includes(e.x[2])?'--help':e.x[2]=='g'?'--fam':'--war';const lab=TIE[e.x[2]][e.dir?0:1][L];x=`<b>${lab}</b> ${nm(c)}${L?'：':': '}${e.x[3+L]}`;s=`<br><button class="nm" data-s="${e.x[5]}">${S[e.x[5]].t[L]}</button>`}
  from=c;return`<div class="link" style="--c:var(${k})">${x}${s}</div>${one(c)}`}).join('')}

/* family trees */
function plant([,roots,cut,ok=()=>1]){const done=new Set();
 const node=(i,how='')=>{const again=done.has(i),stopH=again||cut.includes(i);done.add(i);
  const mates=again?[]:cpl[i].filter(([o,u])=>kidsOf[i].some(c=>parents[c].includes(o))||u[2]=='m');
  let ch=stopH?[]:kidsOf[i].filter(c=>ok(P[c].k)).map(c=>[c,'']);
  if(!stopH)for(const [o,r,d] of tie[i])if(r[2]=='g'&&!d&&/^(Grand|Great)/.test(r[3])&&!done.has(o))ch.push([o,/^Great/.test(r[3])?(L?'曾孙':'Great-grandchild'):(L?'孙辈':'Grandchild')]);
  const multi=mates.length>1,note=how||(multi?'':'');
  const by=c=>{if(!multi)return'';const o=(parents[c]||[]).find(p=>p!=i);return o?(L?`与${nm(o)}所生`:`With ${nm(o)}`):''};
  ch=ch.filter(([c])=>!done.has(c));const kid=ch.map(([c,h])=>done.has(c)?'':node(c,h||by(c))).filter(Boolean),sub=kid.length?`<ul${kid.length==1?' class="one"':''}>${kid.join('')}</ul>`:'';
  return`<li><div class="tn"><button data-p="${i}">${md(i)}<span><b>${nm(i)}</b><small>${[how,P[i].r[L],again?t('again'):''].map(cap).filter(Boolean).join(L?'。':'. ')}</small></span></button></div>${mates.length?`<div class="wed">${mates.map(([o])=>`<button data-p="${o}">${nm(o)}</button>`).join(L?'、':', ')}</div>`:''}${sub}</li>`};
 return roots.map(r=>`<ul class="tree">${node(r)}</ul>`).join('')}

/* ---------- 6. the big map of everyone ---------- */
let view=null,sel=null,on=[1,1,1,1];
function big(seg){
 const LC=['--fam','--love','--war','--help'];
 main.innerHTML=`<div class="mapwrap"><div class="mapctl">${seg}<div class="row">${W.lines.map((w,i)=>`<button class="chip" data-l="${i}" aria-pressed="${!!on[i]}"><span class="ln${i==2?" w":""}" style="--c:var(${LC[i]})"></span>${w[L]}</button>`).join('')}</div></div><div class="cv"><canvas id="cv" role="img" aria-label="${t('hint')}"></canvas><p class="hint">${t('hint')}</p><div class="zoom"><button id="zi" aria-label="${L?'放大':'Zoom in'}">+</button><button id="zo" aria-label="${L?'缩小':'Zoom out'}">−</button></div><div id="pick"></div></div></div>`;
 const c=$('#cv'),x=c.getContext('2d');let w,h,dpr,raf=0,col={};
 const R=i=>9+Math.min(15,Math.sqrt(deg[i])*2.6);
 const E=[];for(const [ps,k] of FAMILY)for(const p of ps)E.push([p,k,0]);for(const u of COUPLES)E.push([u[0],u[1],1]);for(const r of TIES)E.push([r[0],r[1],'htr'.includes(r[2])?3:r[2]=='g'?0:2]);
 const big_=ids.slice().sort((p,q)=>deg[p]-deg[q]);
 const css=()=>{const probe=document.createElement('i');main.append(probe);const g=v=>{probe.style.color=`var(${v})`;return getComputedStyle(probe).color};col={bg:g('--bg'),ink:g('--ink'),card:g('--card')};for(const k in KIND)col[k]=g('--'+k);LC.forEach((v,i)=>col[i]=g(v));probe.remove()};
 const near=i=>new Set([i,...adj[i].map(e=>e.to)]);
 const X=i=>P[i].x*view.k+view.x,Y=i=>P[i].y*view.k+view.y;
 const paths={};const icon=i=>paths[P[i].i]??=ICONS[P[i].i].split('|').map(p=>[p[0],new Path2D(p.slice(2))]);
 function paint(){raf=0;if(!view||!w)return;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);const N=sel&&near(sel),k=view.k;x.lineCap='round';
  for(const [p,q,l] of E){if(!on[l])continue;const hot=N&&(p==sel||q==sel);if(N&&!hot)x.globalAlpha=.07;else x.globalAlpha=hot?1:l==0?.55:.28;
   const x1=X(p),y1=Y(p),x2=X(q),y2=Y(q);if(Math.max(x1,x2)<0||Math.min(x1,x2)>w||Math.max(y1,y2)<0||Math.min(y1,y2)>h)continue;
   x.strokeStyle=col[l];x.lineWidth=hot?2.6:l==0?1.8:1.2;x.setLineDash(l==2?[5,4]:[]);x.beginPath();x.moveTo(x1,y1);
   if(l==0){const m=(y1+y2)/2;x.bezierCurveTo(x1,m,x2,m,x2,y2)}else x.lineTo(x2,y2);x.stroke()}
  x.setLineDash([]);const lab=[];
  for(const i of big_){const px=X(i),py=Y(i),r=Math.max(3.2,R(i)*k);if(px<-60||px>w+60||py<-40||py>h+40)continue;const dim=N&&!N.has(i);x.globalAlpha=dim?.16:1;
   x.fillStyle=col[P[i].k];x.beginPath();x.arc(px,py,r,0,7);x.fill();if(i==sel){x.lineWidth=4;x.strokeStyle=col.ink;x.stroke()}
   if(r>9){const s=r*1.25/32;x.save();x.translate(px-16*s,py-16*s);x.scale(s,s);x.lineWidth=2.6;x.lineJoin='round';const fg='ol go'.includes(P[i].k)?'#1a120e':'#fff';for(const [t_,p] of icon(i)){if(t_=='l'){x.strokeStyle=fg;x.stroke(p)}else{x.fillStyle=t_=='k'?col[P[i].k]:fg;x.fill(p)}}x.restore()}
   if(!dim)lab.push([i,px,py,r])}
  // names: the best connected first, and only where there is room
  x.globalAlpha=1;x.textAlign='center';x.textBaseline='top';const box=[];const fs=Math.max(13,Math.min(17,11+k*4));x.font=`700 ${fs}px ${getComputedStyle(document.body).fontFamily}`;x.lineWidth=4;x.lineJoin='round';
  lab.sort((p,q)=>(q[0]==sel)-(p[0]==sel)||deg[q[0]]-deg[p[0]]);
  for(const [i,px,py,r] of lab){const s=nm(i).replace(/（.*?）/,''),tw=x.measureText(s).width/2+3,b=[px-tw,py+r+1,px+tw,py+r+fs+4];if(b[2]<0||b[0]>w||box.some(o=>b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1]))continue;box.push(b);x.strokeStyle=col.bg;x.strokeText(s,px,b[1]+1);x.fillStyle=col.ink;x.fillText(s,px,b[1]+1)}}
 const draw_=()=>{raf||=requestAnimationFrame(paint)};
 const xs=ids.map(i=>P[i].x),ys=ids.map(i=>P[i].y),B=[Math.min(...xs)-50,Math.min(...ys)-40,Math.max(...xs)+50,Math.max(...ys)+50];
 const min=()=>Math.min(w/(B[2]-B[0]),h/(B[3]-B[1]));
 const hold=()=>{const k=view.k=Math.min(3,Math.max(min(),view.k));const lim=(v,s,a0,b0)=>{const lo=s*.6-b0*k,hi=s*.4-a0*k;return Math.min(hi,Math.max(lo,v))};view.x=lim(view.x,w,B[0],B[2]);view.y=lim(view.y,h,B[1],B[3])};
 const zoom=(f,cx=w/2,cy=h/2)=>{const k=Math.min(3,Math.max(min(),view.k*f)),g=k/view.k;view.x=cx-(cx-view.x)*g;view.y=cy-(cy-view.y)*g;view.k=k;hold();draw_()};
 const centre=(i,k)=>{view.k=k;view.x=w/2-P[i].x*k;view.y=h*.4-P[i].y*k;hold()};
 function card(){$('#pick').innerHTML=sel?`<div class="pick">${md(sel)}<span><b>${nm(sel)}</b><small>${P[sel].r[L]}</small></span><button class="btn" data-p="${sel}">${t('open')}</button></div>`:'';if(sel)main.querySelector('.hint').hidden=true}
 const size=()=>{const r=c.getBoundingClientRect();if(!r.width)return;w=r.width;h=r.height;dpr=Math.min(3,devicePixelRatio||1);c.width=w*dpr;c.height=h*dpr;if(!view){view={k:1,x:0,y:0};if(sel)centre(sel,.95);else if(w<700)centre('zeus',.72);else{view.k=Math.max(min(),w/(B[2]-B[0]));view.x=w/2-(B[0]+B[2])/2*view.k;view.y=-B[1]*view.k;hold()}}else hold();css();draw_()};
 const ro=new ResizeObserver(size);ro.observe(c);
 const mq=matchMedia('(prefers-color-scheme:dark)'),th=()=>{css();draw_()};mq.addEventListener('change',th);const mo=new MutationObserver(th);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 document.fonts?.ready.then(draw_);
 stop=()=>{ro.disconnect();mo.disconnect();mq.removeEventListener('change',th);cancelAnimationFrame(raf)};
 const pt=new Map();let moved=0;
 const loc=e=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 c.onpointerdown=e=>{main.querySelector('.hint').hidden=true;c.setPointerCapture(e.pointerId);pt.set(e.pointerId,loc(e));if(pt.size==1)moved=0};
 c.onpointermove=e=>{if(!pt.has(e.pointerId))return;const o=pt.get(e.pointerId),n=loc(e);
  if(pt.size==1){view.x+=n[0]-o[0];view.y+=n[1]-o[1];moved+=Math.hypot(n[0]-o[0],n[1]-o[1]);hold();draw_()}
  else if(pt.size==2){const q=[...pt].find(([k])=>k!=e.pointerId)[1],d0=Math.hypot(o[0]-q[0],o[1]-q[1]),d1=Math.hypot(n[0]-q[0],n[1]-q[1]);moved=99;view.x+=(n[0]-o[0])/2;view.y+=(n[1]-o[1])/2;if(d0>8)zoom(d1/d0,(n[0]+q[0])/2,(n[1]+q[1])/2)}
  pt.set(e.pointerId,n)};
 const up=e=>{if(!pt.delete(e.pointerId)||e.type!='pointerup'||pt.size||moved>8)return;const [mx,my]=loc(e);let best=null,bd=26;for(const i of ids){const d=Math.hypot(X(i)-mx,Y(i)-my)-Math.max(3,R(i)*view.k)*.6;if(d<bd){bd=d;best=i}}sel=best;card();draw_()};
 c.onpointerup=c.onpointercancel=up;
 c.onwheel=e=>{e.preventDefault();const [mx,my]=loc(e);zoom(Math.exp(-e.deltaY*.0016),mx,my)};
 $('#zi').onclick=()=>zoom(1.5);$('#zo').onclick=()=>zoom(1/1.5);
 main.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{const i=+b.dataset.l;on[i]=+!on[i];b.setAttribute('aria-pressed',!!on[i]);draw_()});
 card()}

/* ---------- 7. drawing the page and listening for taps ---------- */
function render(){stop();stop=()=>{};
 document.documentElement.lang=L?'zh-Hans':'en';$('#h1').textContent=t('h1');$('#l-en').setAttribute('aria-pressed',!L);$('#l-zh').setAttribute('aria-pressed',!!L);
 $('#tabs').innerHTML=W.tabs.map((w,i)=>`<button role="tab" id="t${i}" data-tab="${i}" aria-selected="${i==tab}" tabindex="${i==tab?0:-1}">${w[L]}</button>`).join('');
 V[tab]();const b=$('#t'+tab),bar=$('#tabs');bar.scrollLeft=b.offsetLeft-bar.clientWidth/2+b.offsetWidth/2}
function go(i){tab=i;render();main.scrollTop=0;try{history.replaceState(null,'','#'+TABS[i])}catch{}}
$('#tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b)go(+b.dataset.tab)};
$('#tabs').onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){go((tab+d+TABS.length)%TABS.length);$('#t'+tab).focus()}};
const lang=l=>{const y=main.scrollTop,d=body.scrollTop;L=l;store.set('lang',l);render();main.scrollTop=y;if(dlg.open){show();body.scrollTop=d}};
$('#l-en').onclick=()=>lang(0);$('#l-zh').onclick=()=>lang(1);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.closest('.sug'))return;const d=b.dataset,inMap=tab==1&&mode==0&&main.contains(b);
 if('more' in d){const n=b.nextElementSibling;b.replaceWith(n.content.cloneNode(true));n.remove();return}
 if(d.p){if(inMap&&!('self' in d)){who=d.p;render();main.scrollTop=0}else open('p',d.p)}
 else if(d.s)open('s',d.s);else if(d.go){trail.pop();trail.push({k:['s',d.go]});show()}
 else if(d.map){who=d.map;mode=0;tab=1;dlg.close();go(1)}
 else if(d.m){mode=+d.m;render();main.scrollTop=0}
 else if(d.c){cyc=d.c;go(3)}
 else if(d.t){tree=+d.t;const r=main.querySelector('.row').scrollLeft;render()}
 else if('f' in d){cyc=d.f;const v=$('#q').value,r=b.parentNode.scrollLeft;render();main.querySelector('.row').scrollLeft=r;$('#q').value=v;if(v)$('#q').oninput()}
 else if('k' in d){kind=d.k;const v=$('#q').value,r=b.parentNode.scrollLeft;render();main.querySelector('.row').scrollLeft=r;$('#q').value=v;if(v)$('#q').oninput()}
 else if(d.two){[a,z]=d.two.split(',');render()}});
function route(){const h=location.hash.slice(1),m=/^([ps])-(.+)$/.exec(h);if(m){const id=m[2].replace('-','_');if(m[1]=='p'?P[id]:S[id]){open(m[1],id);return}}const i=TABS.indexOf(h);if(i>=0&&i!=tab)go(i)}
L=store.get('lang',/^zh/i.test(navigator.language)?1:0)?1:0;
render();route();addEventListener('hashchange',route);
}
