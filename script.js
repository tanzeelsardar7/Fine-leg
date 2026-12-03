
(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var root=document.documentElement,drawer={inert:true},lb=$('#lb'),sw=$('#sw'),M=null,H=[],V='home',K={},ST={},PRE=null,CT=null,SP={},tt;
var BR='<span class="logo"><svg class="i"><use href="#ball"/></svg></span>Cricket Scorer';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function val(s){return $(s).value.trim()}
function ov(b){return Math.floor(b/6)+'.'+b%6}
function today(){return new Date().toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})}
function buzz(){try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}
function tst(m){var t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('show')},1500)}
/* theme */
function isDark(){var t=root.getAttribute('data-theme');return t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches}
try{var s0=localStorage.getItem('theme');if(s0==='light'||s0==='dark')root.setAttribute('data-theme',s0)}catch(e){}
function sync(){document.querySelector('meta[name=theme-color]').setAttribute('content',isDark()?'#0A2621':'#0B5A43');sw.setAttribute('aria-checked',isDark())}
function tgl(){var n=isDark()?'light':'dark';root.setAttribute('data-theme',n);sync();buzz();try{localStorage.setItem('theme',n)}catch(e){}}
$('#themeBtn').onclick=tgl;sw.onclick=tgl;sync();
/* views */
function hs(){var Mm=rd('cs_m'),Tm=rd('cs_t'),mine={},r=0,w=0,n=0;Object.keys(Tm).forEach(function(k){if(Tm[k].my)mine[k]=1});var any=Object.keys(mine).length;Object.keys(Mm).forEach(function(id){var x=Mm[id],hit=!any;(x.I||[]).forEach(function(I){if(!any||mine[tk(x.t[I.t])]){hit=1;I.bats.forEach(function(p){r+=p.r})}if(!any||mine[tk(x.t[1-I.t])]){hit=1;I.bw.forEach(function(p){w+=p.w})}});if(hit)n++});$('#hr').textContent=r;$('#hw').textContent=w;$('#hm').textContent=n}
function show(v,t){acHide();V=v;$$('.v').forEach(function(e){e.classList.toggle('on',e.id==='v-'+v)});var h=v==='home';if(h)hs();
$('#ttl').innerHTML=h?BR:vsT(t);fit();setTimeout(fitAll,30);if(v!=='score')closeDr();$('#mnBtn').style.display=v==='score'?'':'none';$('#lb use').setAttribute('href','#back');lb.setAttribute('aria-label','Back');lb.style.visibility=h?'hidden':'visible';
var e=$('#v-'+v);if(e)e.scrollTop=0;var nv=$('.nav'),mp={home:'Home',his:'Match History',stt:'Player Stats'};nv.style.display=['setup','open','score','brk','res'].indexOf(v)>=0?'none':'flex';$$('.nav button').forEach(function(x){var on=x.dataset.go===mp[v];x.classList.toggle('on',on);if(on)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')})}
function home(){show('home')}
drawer.inert=true;
function setMenu(o){document.body.classList.toggle('open',o);drawer.inert=!o;lb.setAttribute('aria-expanded',o);if(o){var a=drawer.querySelector('a');a&&a.focus()}else lb.focus({preventScroll:true})}

document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!drawer.inert)setMenu(false)});
/* dialogs */
function dlg(h,f){$('#sh').innerHTML=h;$('#md').classList.add('on');arw($('#sh'));if(f)setTimeout(function(){var i=$('#sh input');i&&!i.hasAttribute('data-ac')&&i.focus()},80)}
function cls(){acHide();K.lock=0;$('#md').classList.remove('on')}
$('#sh').addEventListener('click',function(e){var b=e.target.closest('[data-k]');if(b&&K[b.dataset.k]){buzz();K[b.dataset.k](b)}});
$('#md').addEventListener('click',function(e){if(e.target.id==='md'&&!K.lock)cls()});
function ask(t,s,yes,lbl){K.y=function(){cls();yes()};K.n=cls;dlg('<h3>'+t+'</h3><p class="sub">'+s+'</p><div class="two"><button class="btn g" data-k="n">Cancel</button><button class="btn" data-k="y">'+lbl+'</button></div>')}
function pick(t,vals,cb,sub){K.cx=cls;K.p=function(b){cls();cb(+b.dataset.v)};dlg('<div class="ctr"><h3>'+t+'</h3>'+(sub?'<p class="sub">'+sub+'</p>':'')+'<div class="pk">'+vals.map(function(v){return '<button data-k="p" data-v="'+v+'">'+v+'</button>'}).join('')+'</div></div><div class="cx"><button class="tx" data-k="cx">Cancel</button></div>')}
function num(t,cb){K.cx=cls;K.p=function(){var v=parseInt($('#nv').value,10);if(!(v>=0&&v<=99)){$('#ne').textContent='Enter a number from 0 to 99';return}cls();cb(v)};dlg('<h3>'+t+'</h3><input class="in" id="nv" type="number" inputmode="numeric" min="0" max="99" style="margin-top:10px"><div class="er" id="ne"></div><button class="btn" data-k="p" style="margin-top:6px">Add runs</button><div class="cx"><button class="tx" data-k="cx">Cancel</button></div>',1)}
/* sound */
function spk(t,six){try{var s=window.speechSynthesis;if(!s)return;s.cancel();var u=new SpeechSynthesisUtterance(six?'Sixxx! What a shot!':t);u.rate=six?.85:1;u.pitch=six?1.3:1;s.speak(u)}catch(e){}}
function clap(){try{var c=new(window.AudioContext||window.webkitAudioContext)(),n=Math.floor(c.sampleRate*.06),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);
for(var k=0;k<110;k++){var s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();s.buffer=b;f.type='bandpass';f.frequency.value=1200+Math.random()*2600;g.gain.value=(.2+Math.random()*.5)*Math.sin(Math.PI*(k+4)/118);s.connect(f);f.connect(g);g.connect(c.destination);s.start(c.currentTime+k*.04+Math.random()*.04)}}catch(e){}}
function confetti(){var cs=['#F4B03F','#2FBF8F','#2E7DF6','#7C4DDB','#D64545'];for(var i=0;i<44;i++){var d=document.createElement('i');d.className='cf';d.style.cssText='left:'+Math.random()*100+'%;background:'+cs[i%5]+';animation-duration:'+(2.6+Math.random()*2.4)+'s;animation-delay:'+Math.random()*1.2+'s';document.body.appendChild(d);(function(x){setTimeout(function(){x.remove()},7500)})(d)}}
/* storage */
function save(){try{var s=JSON.parse(localStorage.getItem('cs_m')||'{}');s[M.id]=M;localStorage.setItem('cs_m',JSON.stringify(s))}catch(e){}}
window.addEventListener('pagehide',function(){if(M)save()});document.addEventListener('visibilitychange',function(){if(document.hidden&&M)save()});try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
/* setup */
function lab(){var b=$$('#tw button');b[0].textContent=val('#ta')||'Team A';b[1].textContent=val('#tb')||'Team B'}
$('#ta').oninput=lab;$('#tb').oninput=lab;
$$('.seg').forEach(function(g){g.onclick=function(e){var b=e.target.closest('button');if(!b)return;buzz();$$('#'+g.id+' button').forEach(function(x){x.classList.toggle('on',x===b)})}});
function openSetup(pre){PRE=pre||null;['#ta','#tb','#gr','#ov'].forEach(function(s){$(s).value=''});if(pre){$('#ta').value=pre.a;$('#tb').value=pre.b;$('#ov').value=pre.o}['#ta','#tb','#ov'].forEach(function(s){$(s).readOnly=!!pre});var T=rd('cs_t');fill('dl-t',Object.keys(T).map(function(k){return T[k].n}));var G=rd('cs_g');fill('dl-g',Object.keys(G).map(function(k){return G[k]}));$$('.seg button').forEach(function(b){b.classList.remove('on')});$('#bls').checked=true;$('#blw').style.display='block';$('#blv').dataset.m='';autoBl();lab();$('#er1').textContent='';$('#dt').textContent='Date: '+today();show('setup',pre?'Tournament match':'New match')}
$('#go1').onclick=function(){var a=val('#ta'),b=val('#tb'),g=val('#gr'),o=parseInt($('#ov').value,10),bl=$('#bls').checked?parseInt($('#blv').value,10):0,tw=$('#tw .on'),el=$('#el .on'),e='';
if(!a)e='Enter the Team A name';else if(!b)e='Enter the Team B name';else if(a.toLowerCase()===b.toLowerCase())e='Team names must be different';else if(!tw)e='Choose who won the toss';else if(!el)e='Choose what the toss winner elected';else if(!g)e='Enter the ground';else if(!(o>=1&&o<=50))e='Overs must be between 1 and 50';else if(bl!==0&&!(bl>=1&&bl<=o))e='Bowler limit must be between 1 and '+o;
if(e){$('#er1').textContent=e;return}
var t=+tw.dataset.v,bt=el.dataset.v==='bat'?t:1-t;
M={id:''+Date.now(),t:[a,b],g:g,d:today(),o:o,bl:bl,tw:t,el:el.dataset.v,bt:[bt,1-bt],inn:0,I:[],st:'open',res:''};if(PRE){M.tid=PRE.tid;M.fi=PRE.fi}addTeam(a);addTeam(b);var G=rd('cs_g');G[tk(g)]=g;wr('cs_g',G);save();if(PRE){var R=rd('cs_tr');if(R[PRE.tid]){R[PRE.tid].fx[PRE.fi].mid=M.id;wr('cs_tr',R)}}H=[];openers(0)};
function openers(i){var bt=M.bt[i];fill('dl-bat',pl(M.t[bt]));fill('dl-bow',pl(M.t[1-bt]));['#o1','#o2','#o3'].forEach(function(s){$(s).value=''});$('#er2').textContent='';
$('#ob').innerHTML='<b>'+esc(M.t[bt])+'</b> batting, <b>'+esc(M.t[1-bt])+'</b> bowling. '+M.o+' overs'+(i?'. Target '+(M.I[0].r+1)+' runs':'');show('open',i?'2nd innings':'1st innings')}
function mb(n){return{n:n,r:0,b:0,f:0,s:0,o:''}}
$('#go2').onclick=function(){var n=[val('#o1'),val('#o2'),val('#o3')];
if(!n[0]||!n[1]||!n[2]){$('#er2').textContent='Enter all three names';return}
if(n[0].toLowerCase()===n[1].toLowerCase()){$('#er2').textContent='Striker and non-striker must be different';return}
addPl(M.t[M.bt[M.inn]],n[0]);addPl(M.t[M.bt[M.inn]],n[1]);addPl(M.t[1-M.bt[M.inn]],n[2]);M.I[M.inn]={t:M.bt[M.inn],r:0,w:0,b:0,x:0,bats:[mb(n[0]),mb(n[1])],bw:[{n:n[2],b:0,r:0,w:0}],sl:[0,1],st:0,cb:0,lb:-1,pend:-1,nb:false,ov:[]};
M.st='score';H=[];save();render()};
/* scoring screen */
var ANI=0,LS={};
function dg(c,an){var k=M.id+'-'+M.inn,p=LS[k]||'',h='';LS[k]=c;for(var i=0;i<c.length;i++){var j=p.length-(c.length-i),up=an&&p&&(j<0||p.charAt(j)!==c.charAt(i));h+='<i'+(up?' class="up"':'')+'>'+c.charAt(i)+'</i>'}return h}
function render(){var an=ANI;ANI=0;var I=M.I[M.inn],bw=I.bw[I.cb],busy=I.nb||I.pend>=0,tg=I.fh?'<div class="nd"><b>FREE HIT</b> · only a run out can dismiss the batsman</div>':'',t3=[['CRR',I.b?(I.r*6/I.b).toFixed(2):'0.00'],['Extras',I.x],['P’ship',(I.pr||0)+' ('+(I.pb||0)+')'],['Balls left',M.o*6-I.b]],crr=I.b?(I.r*6/I.b).toFixed(2):'0.00';
var tgb='';if(M.inn){var T=M.I[0].r+1,nd=T-I.r,lf=M.o*6-I.b;t3=[['CRR',crr],['RRR',lf>0&&nd>0?(nd*6/lf).toFixed(2):'-'],['Extras',I.x],['P’ship',(I.pr||0)+' ('+(I.pb||0)+')']];tgb='<div class="tgb"><div><small>Target</small> <b>'+T+'</b></div><span>Need <b>'+Math.max(nd,0)+'</b> off <b>'+lf+'</b> balls</span></div>'}
var rows=I.sl.map(function(ix,k){var p=I.bats[ix];return '<tr'+(I.st==k?' class="on"':'')+'><td>'+esc(p.n)+'</td><td>'+p.r+'</td><td>'+p.b+'</td><td>'+p.f+'</td><td>'+p.s+'</td><td>'+(p.b?(p.r*100/p.b).toFixed(1):'0.0')+'</td></tr>'}).join('');
var os=I.ov.map(function(c,i){return '<span class="ch '+c.c+(an&&i===I.ov.length-1?' nw':'')+'">'+c.l+'</span>'}).join(''),tot=I.ov.reduce(function(s,c){return s+c.r},0),hol='',ex=0,ct=0;I.ov.forEach(function(c){if(/^(Wd|Nb)/.test(c.l))ex++;if(!/^P\d/.test(c.l))ct++});for(var q=ct;q<6+ex;q++)hol+='<span class="ch eh"></span>';
var P=[[0,'Dot'],[1,'Single'],[2,'Double'],[3,'Three'],[4,'Four'],[6,'Six']],X=[['wd','s-wd','Wide'],['nb','s-nb','No ball'],['by','s-by','Bye'],['lb','s-lb','Leg bye']];
$('#v-score').innerHTML='<div class="sc2"><div class="gh"><b>'+esc(M.t[I.t])+'</b><span class="pl">'+(M.inn?'2nd':'1st')+' Innings</span><button class="ub" data-a="un" aria-label="Undo last ball"><svg class="i"><use href="#undo"/></svg></button></div><div class="gm"><div class="gs">'+dg(I.r+'/'+I.w,an)+'</div><div class="ovb">'+ov(I.b)+' / '+M.o+' ov</div>'+tgb+'</div>'+tg+'<div class="gt">'+t3.map(function(x){return '<div data-l="'+x[0]+'"><small>'+x[0]+'</small><b>'+x[1]+'</b></div>'}).join('')+'</div></div>'+
'<div class="cd bt"><table><colgroup><col><col class="w2"><col class="w2"><col class="w3"><col class="w3"><col class="w4"></colgroup><tr><th><span class="hl">Batsman</span><button class="mini" data-a="sw" aria-label="Swap batsmen">⇄ Swap</button></th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr>'+rows+'</table></div>'+
'<div class="cd bw"><table><colgroup><col><col class="w5"><col class="w2"><col class="w2"><col class="w3"><col class="w4"></colgroup><tr><th><span class="hl">Bowler</span><button class="mini" data-a="cb" aria-label="Change bowler">⇄ Change</button></th><th>O</th><th>M</th><th>R</th><th>W</th><th>ER</th></tr><tr><td>'+esc(bw.n)+'</td><td>'+ov(bw.b)+'</td><td>'+(bw.m||0)+'</td><td>'+bw.r+'</td><td>'+bw.w+'</td><td>'+(bw.b?(bw.r*6/bw.b).toFixed(1):'0.0')+'</td></tr></table>'+
'<div class="oh">'+(I.nb&&I.pend<0?'<span>Over '+(I.b/6)+' complete · '+tot+' run'+(tot==1?'':'s')+'</span><button class="nbb" data-a="nbw">Next Bowler</button>':'<span>This over</span>'+(os?'<b>= '+tot+' Run'+(tot==1?'':'s')+'</b>':''))+'</div><div class="ov" id="ovs">'+os+hol+'</div></div>'+
'<div class="ctl">'+
'<div class="pad'+(busy?' off':'')+'">'+P.map(function(p){return '<button class="pb p'+p[0]+'" data-a="r" data-n="'+p[0]+'">'+p[0]+'<small>'+p[1]+'</small></button>'}).join('')+'<button class="pb pc" data-a="cu">&hellip;<small>Custom</small></button></div>'+
'<div class="ext'+(busy?' off':'')+'">'+X.map(function(x){return '<button class="eb" data-a="'+x[0]+'"><span><svg class="i2"><use href="#'+x[1]+'"/></svg></span>'+x[2]+'</button>'}).join('')+'</div><button class="wk'+(busy?' off':'')+'" data-a="out">OUT<small>Wicket</small></button></div>';
show('score',M.t[0]+' vs '+M.t[1]);var ovs=$('#ovs');if(ovs)ovs.scrollLeft=ovs.scrollWidth;if(I.pend>=0)askBat()}
$('#v-score').addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a;buzz();
if(a==='r')ball('r',+b.dataset.n);
else if(a==='cu')cust();
else if(a==='wd')pick('Wide – Extra Runs?',[0,1,2,3,4],function(n){ball('wd',n)},'1 penalty run already added.<br>Additional runs?');
else if(a==='nb')pick('No Ball – Bat Runs?',[0,1,2,3,4,6],function(n){ball('nb',n)},'1 penalty run already added.<br>Runs off the bat?');
else if(a==='lb')pick('Leg Byes',[1,2,3,4],function(n){ball('lb',n)},'How many leg byes were run?');
else if(a==='by')pick('Byes',[1,2,3,4],function(n){ball('by',n)},'How many byes were run?');
else if(a==='pn')num('Penalty runs',function(n){ball('pn',n)});
else if(a==='out')wkt();
else if(a==='un')ask('Undo last ball?','This removes the most recent ball.',function(){undo()},'Undo');
else if(a==='nbw')nextBowler();else if(a==='sw'){var J=M.I[M.inn];if(J.pend<0){J.st^=1;save();$('#v-score').classList.add('na');render()}}else if(a==='cb'){var J2=M.I[M.inn];if(J2.pend>=0)return;if(J2.nb)nextBowler();else chBowler()}});
function snap(){H.push(JSON.stringify(M));if(H.length>60)H.shift()}
function undo(){if(!H.length){tst('Nothing to undo');return}M=JSON.parse(H.pop());save();render()}
function ball(k,n,o){ANI=1;$('#v-score').classList.remove('na');var I=M.I[M.inn],w=I.bw[I.cb],b=I.bats[I.sl[I.st]],L=0,sw=0,l,c='',r=0,s='',r0=w.r;snap();
if(k==='r'){I.r+=n;w.r+=n;b.r+=n;b.b++;w.b++;L=1;sw=n%2;r=n;l=''+n;c=n==4?'f':n==6?'s':'';if(n==4)b.f++;if(n==6)b.s++;s=n==6?'Six':n==4?'Four':n==0?'Dot ball':n==1?'One run':n+' runs'}
else if(k==='wd'){I.r+=n+1;w.r+=n+1;I.x+=n+1;sw=n%2;r=n+1;l='Wd'+(n?'+'+n:'');c='x';s='Wide'+(n?' plus '+n:'')}
else if(k==='nb'){I.r+=n+1;w.r+=n+1;b.r+=n;b.b++;I.x++;sw=n%2;r=n+1;if(n==4)b.f++;if(n==6)b.s++;l='Nb'+(n?'+'+n:'');c='x';s='No ball'+(n?' plus '+n:'')}
else if(k==='by'||k==='lb'){I.r+=n;I.x+=n;b.b++;w.b++;L=1;sw=n%2;r=n;l=(k=='by'?'B':'Lb')+n;c='x';s=(k=='by'?'Bye ':'Leg bye ')+n}
else if(k==='pn'){I.r+=n;I.x+=n;r=n;l='P'+n;c='x';s='Penalty '+n+' runs'}
else{var d=I.bats[I.sl[o.who]],dl=o.dl||'',q=o.n||0;d.o=o.t;if(o.h!=='Run out')w.w++;if(dl){I.r+=q+1;w.r+=q+1;r=q+1;if(dl==='wd')I.x+=q+1;else{I.x++;b.r+=q;b.b++}}else{I.r+=q;w.r+=q;b.r+=q;r=q;b.b++;w.b++;L=1}sw=q%2;I.w++;I.pend=o.who;l=(dl==='wd'?'Wd':dl==='nb'?'Nb':'')+'W'+(q?'+'+q:'');c='w';s='Wicket! '+o.h+(q?' after '+q+' run'+(q>1?'s':''):'')}
if(L)I.b++;I.pr=(I.pr||0)+r;if(L)I.pb=(I.pb||0)+1;if(k==='out'){I.pr=0;I.pb=0}I.ov.push({l:l,c:c,r:r});(I.lg=I.lg||[]).push({k:k,l:l,c:c,r:r,L:L,b:I.b,bw:w.n,bt:b.n,p:[I.bats[I.sl[0]].n,I.bats[I.sl[1]].n],d:k==='out'?I.bats[I.sl[o.who]].n:'',h:k==='out'?o.h:''});if(sw)I.st^=1;
I.or=(I.or||0)+w.r-r0;if(L&&I.b%6===0){I.nb=true;I.lb=I.cb;I.st^=1;if(!I.or)w.m=(w.m||0)+1;I.or=0}var nbf=k==='nb'||(o&&o.dl==='nb'),kp=k==='wd'||k==='pn'||(o&&o.dl==='wd');I.fh=nbf?true:kp?!!I.fh:false;
spk(s,k==='r'&&n==6);
if(I.w>=10||I.b>=M.o*6||(M.inn&&I.r>M.I[0].r)){endInn();return}
save();render()}
function wkt(){var I=M.I[M.inn],hs=I.fh?['Run out']:['Bowled','Caught','LBW','Run out','Stumped','Hit wicket'],W={h:hs[0],w:I.st,f:'',dl:'',n:0};
function keep(){var f=$('#fn');if(f)W.f=f.value}
function draw(){var fl=W.h=='Caught'?'Catcher':W.h=='Run out'?'Thrower or fielder (optional)':'Wicketkeeper (optional)';
dlg('<h3>Wicket</h3><div class="fl">How out?</div><div class="chips">'+hs.map(function(h){return '<button data-k="h" data-v="'+h+'"'+(W.h==h?' class="on"':'')+'>'+h+'</button>'}).join('')+'</div>'+
(W.h=='Run out'?'<div class="fl">Who is out?</div><div class="chips">'+I.sl.map(function(ix,k){return '<button data-k="w" data-v="'+k+'"'+(W.w==k?' class="on"':'')+'>'+esc(I.bats[ix].n)+'</button>'}).join('')+'</div>':'')+
(W.h=='Run out'||W.h=='Stumped'?'<div class="fl">Delivery</div><div class="chips">'+[['','Legal'],['wd','Wide']].concat(W.h=='Run out'?[['nb','No ball']]:[]).map(function(x){return '<button data-k="dv" data-v="'+x[0]+'"'+(W.dl==x[0]?' class="on"':'')+'>'+x[1]+'</button>'}).join('')+'</div>':'')+(W.h=='Run out'?'<div class="fl">Runs completed</div><div class="chips">'+[0,1,2,3].map(function(x){return '<button data-k="rn" data-v="'+x+'"'+(W.n==x?' class="on"':'')+'>'+x+'</button>'}).join('')+'</div>':'')+(['Caught','Run out','Stumped'].indexOf(W.h)>=0?'<div class="fl">'+fl+'</div><input class="in" id="fn" maxlength="200" value="'+esc(W.f)+'">':'')+
'<div class="er" id="we"></div><button class="btn" data-k="wo" style="margin-top:6px">Confirm out</button><div class="cx"><button class="tx" data-k="cx">Cancel</button></div>')}
K.cx=cls;K.h=function(b){keep();W.h=b.dataset.v;if(W.h!='Run out'){W.w=I.st;W.n=0}if(W.h!='Run out'&&W.h!='Stumped')W.dl='';if(W.h=='Stumped'&&W.dl=='nb')W.dl='';draw()};K.dv=function(b){keep();W.dl=b.dataset.v;draw()};K.rn=function(b){keep();W.n=+b.dataset.v;draw()};
K.w=function(b){keep();W.w=+b.dataset.v;draw()};
K.wo=function(){keep();var f=W.f.trim(),bn=I.bw[I.cb].n;if(W.h=='Caught'&&!f){$('#we').textContent='Enter the catcher’s name';return}
var t={'Bowled':'b '+bn,'Caught':'c '+f+' b '+bn,'LBW':'lbw b '+bn,'Run out':'run out'+(f?' ('+f+')':''),'Stumped':'st '+(f?f+' ':'')+'b '+bn,'Hit wicket':'hit wicket b '+bn}[W.h];
cls();ball('out',0,{h:W.h,who:W.w,t:t,dl:W.dl,n:W.n})};
draw()}
function askBat(){var I=M.I[M.inn],d=I.bats[I.sl[I.pend]];K.lock=1;var av=pl(M.t[I.t]).filter(function(p){return !I.bats.some(function(q){return q.n.toLowerCase()===p.toLowerCase()})});fill('dl-bat',av);K.ac=function(b){$('#nbn').value=b.dataset.v;K.ab()};
K.ab=function(){var n=val('#nbn'),e='';if(!n)e='Enter the new batsman’s name';else if(I.bats.some(function(p){return p.n.toLowerCase()===n.toLowerCase()}))e='That name is already used. Enter a different name';
if(e){$('#nbe').textContent=e;return}addPl(M.t[I.t],n);I.bats.push(mb(n));I.sl[I.pend]=I.bats.length-1;I.pend=-1;cls();save();render()};
K.au=function(){cls();undo()};
dlg('<h3>Select next batsman</h3><p class="sub">'+esc(d.n)+' is out: '+esc(d.o)+'</p>'+'<input class="in" id="nbn" data-ac="dl-bat" maxlength="200" placeholder="Batsman name" style="margin-top:12px"><div class="er" id="nbe"></div><div class="two"><button class="btn g" data-k="au">Undo wicket</button><button class="btn" data-k="ab">Add batsman</button></div>',1)}
function nextBowler(){var I=M.I[M.inn],lim=M.bl?M.bl*6:1e9;fill('dl-bow',pl(M.t[1-I.t]).filter(function(p){return !I.bw.some(function(q){return q.n.toLowerCase()===p.toLowerCase()})}));
function use(i){I.cb=i;I.nb=false;I.ov=[];cls();save();render()}
K.sb=function(b){use(+b.dataset.v)};
K.ad=function(){var n=val('#bn');if(!n){$('#be').textContent='Enter the bowler’s name';return}
for(var i=0;i<I.bw.length;i++)if(I.bw[i].n.toLowerCase()===n.toLowerCase()){if(i===I.lb||I.bw[i].b>=lim){$('#be').textContent='This bowler cannot bowl the next over';return}use(i);return}
addPl(M.t[1-I.t],n);I.bw.push({n:n,b:0,r:0,w:0});use(I.bw.length-1)};
dlg('<h3>Over '+(I.b/6)+' complete</h3><p class="sub">Select the next bowler.'+(M.bl?' Maximum '+M.bl+' over'+(M.bl==1?'':'s')+' each.':'')+'</p>'+
I.bw.map(function(p,i){return '<div class="brow"><div><b>'+esc(p.n)+'</b><div class="sub">'+ov(p.b)+' ov, '+p.r+' runs, '+p.w+' wkts</div></div><button class="sel" data-k="sb" data-v="'+i+'"'+(i===I.lb||p.b>=lim?' disabled':'')+'>Select</button></div>'}).join('')+
'<div class="fl">Or enter a new bowler</div><input class="in" id="bn" data-ac="dl-bow" maxlength="200" placeholder="Bowler name"><div class="er" id="be"></div><button class="btn" data-k="ad" style="margin-top:6px">Add and continue</button>')}
function chBowler(){var I=M.I[M.inn],lim=M.bl?M.bl*6:1e9;fill('dl-bow',pl(M.t[1-I.t]).filter(function(p){return !I.bw.some(function(q){return q.n.toLowerCase()===p.toLowerCase()})}));
function sw(i){var o=I.cb,ob=I.bw[o];I.cb=i;if(!(ob.b||ob.r||ob.w||ob.m)){I.bw.splice(o,1);if(I.cb>o)I.cb--;if(I.lb>o)I.lb--}cls();save();$('#v-score').classList.add('na');render()}
K.cs=function(b){sw(+b.dataset.v)};K.cx=cls;
K.ca=function(){var n=val('#bn');if(!n){$('#be').textContent='Enter the bowler’s name';return}
for(var i=0;i<I.bw.length;i++)if(I.bw[i].n.toLowerCase()===n.toLowerCase()){if(i===I.cb){cls();return}if(i===I.lb||I.bw[i].b>=lim){$('#be').textContent='This bowler cannot bowl this over';return}sw(i);return}
addPl(M.t[1-I.t],n);I.bw.push({n:n,b:0,r:0,w:0});sw(I.bw.length-1)};
dlg('<h3>Change bowler</h3><p class="sub">Balls already bowled stay with the current bowler. The new bowler finishes this over.</p>'+
I.bw.map(function(p,i){return '<div class="brow"><div><b>'+esc(p.n)+(i===I.cb?' (current)':'')+'</b><div class="sub">'+ov(p.b)+' ov, '+p.r+' runs, '+p.w+' wkts</div></div><button class="sel" data-k="cs" data-v="'+i+'"'+(i===I.cb||i===I.lb||p.b>=lim?' disabled':'')+'>Select</button></div>'}).join('')+
'<div class="fl">Or enter a new bowler</div><input class="in" id="bn" data-ac="dl-bow" maxlength="200" placeholder="Bowler name"><div class="er" id="be"></div><button class="btn" data-k="ca" style="margin-top:6px">Change and continue</button><div class="cx"><button class="tx" data-k="cx">Cancel</button></div>')}
/* innings, result */
function endInn(){var I=M.I[M.inn];I.nb=false;I.pend=-1;if(M.inn===0){M.st='break';save();showBrk()}else finish()}
function showBrk(){var a=M.I[0];$('#v-brk').innerHTML='<div class="cd tc"><div class="sub">'+esc(M.t[a.t])+' innings</div><div class="big2">'+a.r+'/'+a.w+'</div><div class="sub">'+ov(a.b)+' overs</div></div><div class="note" style="margin-top:12px"><b>'+esc(M.t[M.bt[1]])+'</b> need <b>'+(a.r+1)+'</b> runs from '+M.o+' over'+(M.o==1?'':'s')+' to win</div><button class="btn" id="go3">Start 2nd innings</button><button class="btn g" id="un1">Undo last ball</button>';show('brk','Innings break')}
$('#v-brk').onclick=function(e){if(e.target.closest('#go3')){M.inn=1;M.st='open';save();openers(1)}else if(e.target.closest('#un1'))ask('Undo last ball?','The innings will reopen at the last ball.',undo,'Undo')};
function finish(){var a=M.I[0],b=M.I[1],r;
if(b.r>a.r){var k=10-b.w;r=M.t[b.t]+' won by '+k+' wicket'+(k==1?'':'s')}else if(b.r<a.r){var d=a.r-b.r;r=M.t[a.t]+' won by '+d+' run'+(d==1?'':'s')}else r='Match tied';
M.st='done';M.res=r;M.w=b.r>a.r?M.t[b.t]:b.r<a.r?M.t[a.t]:'';save();
$('#v-res').innerHTML='<div class="cd tc"><div class="tro"><svg class="i"><use href="#cup"/></svg></div><div class="sub">Match complete</div><h2 class="rs">'+esc(r)+'</h2>'+[a,b].map(function(I){return '<div class="rl"><span>'+esc(M.t[I.t])+'</span><b>'+I.r+'/'+I.w+' <i>('+ov(I.b)+')</i></b></div>'}).join('')+'</div><button class="btn" id="go4">Back to home</button><button class="btn g" id="un2" style="margin-top:10px">Undo last ball</button>'+(M.tid?'<button class="btn g" id="go5" style="margin-top:10px">Back to tournament</button>':'');
show('res','Result');confetti();clap();spk(r)}
$('#v-res').onclick=function(e){if(e.target.closest('#go4'))home();else if(e.target.closest('#go5'))trd(M.tid);else if(e.target.closest('#un2'))ask('Undo last ball?','The result will be reopened.',undo,'Undo')};
/* resume list */
function lst(){try{ST=JSON.parse(localStorage.getItem('cs_m')||'{}')}catch(e){ST={}}
var a=Object.keys(ST).map(function(k){return ST[k]}).filter(function(m){return m.st!=='done'}).sort(function(x,y){return y.id-x.id});
$('#v-lst').innerHTML=a.length?a.map(rcard).join(''):'<div class="note">No matches in progress. Start a new match to begin scoring.</div><button class="btn" data-id="new">Start Match</button>';show('lst','Resume match')}
$('#v-lst').onclick=function(e){var b=e.target.closest('[data-id]');if(!b)return;var id=b.dataset.id;if(id==='new'){openSetup();return}
M=ST[id];H=[];resume()};
/* data: teams, tournaments, history, stats */
function rd(k){try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return {}}}
function wr(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function tk(n){return String(n).trim().toLowerCase()}
function addTeam(n){var T=rd('cs_t'),k=tk(n);if(!T[k]){T[k]={n:n.trim(),c:'',p:[]};wr('cs_t',T)}}
function addPl(t,n){var T=rd('cs_t'),k=tk(t);if(!T[k])T[k]={n:t,c:'',p:[]};if(!T[k].p.some(function(x){return tk(x)===tk(n)}))T[k].p.push(n.trim());wr('cs_t',T)}
function pl(t){var x=rd('cs_t')[tk(t)];return x?x.p:[]}
function fill(id,a){$('#'+id).innerHTML=a.map(function(x){return '<option value="'+esc(x)+'">'}).join('')}
function resume(){if(M.st==='score')render();else if(M.st==='break')showBrk();else openers(M.inn)}
function teams(){var T=rd('cs_t'),a=Object.keys(T).map(function(k){return T[k]}).sort(function(x,y){return x.n.localeCompare(y.n)});
$('#v-teams').innerHTML=(a.length?a.map(function(t){return '<button class="li" data-t="'+esc(tk(t.n))+'"><b>'+esc(t.n)+'</b><span class="sub">'+t.p.length+' player'+(t.p.length==1?'':'s')+', Captain: '+(t.c?esc(t.c):'not set')+(t.my?' · My team':'')+'</span></button>'}).join(''):'<div class="note">No teams yet. Teams are saved automatically when you start a match, or add one now.</div>')+'<button class="btn" id="nt">Add team</button>';show('teams','Teams')}
$('#v-teams').onclick=function(e){var b=e.target.closest('[data-t]');if(b)teamDet(b.dataset.t);else if(e.target.closest('#nt'))newTeam()};
function newTeam(){K.mt=function(b){$$('#mt button').forEach(function(x){x.classList.toggle('on',x===b)})};K.nt=function(){var n=val('#tn'),c=val('#tc'),T=rd('cs_t'),e='';if(!n)e='Enter the team name';else if(!c)e='Enter the captain’s name';else if(T[tk(n)])e='This team already exists';if(e){$('#te').textContent=e;return}T[tk(n)]={n:n,c:c,p:[c],my:$('#mt .on').dataset.v==='1'};wr('cs_t',T);cls();teamDet(tk(n))};
dlg('<h3>Add team</h3><div class="fl">Team name</div><input class="in" id="tn" maxlength="200"><div class="fl">Captain (one per team)</div><input class="in" id="tc" maxlength="200"><div class="fl">Is this your team?</div><div class="seg" id="mt"><button data-k="mt" data-v="1">My team</button><button data-k="mt" data-v="0" class="on">Other team</button></div><div class="er" id="te"></div><button class="btn" data-k="nt" style="margin-top:6px">Save team</button>',1)}
function teamDet(k){CT=k;var t=rd('cs_t')[k];if(!t){teams();return}
$('#v-team').innerHTML='<div class="note">Captain: <b>'+(t.c?esc(t.c):'not set')+'</b></div><div class="brow"><div><b>My team</b><div class="sub">Player Stats count only your team’s players</div></div><button class="sm" id="mine">'+(t.my?'On ✓':'Off')+'</button></div><div class="fl">Add player</div><div class="two"><input class="in" id="np" maxlength="200" placeholder="Player name" style="flex:1"><button class="sm" id="ap" style="padding:0 20px">Add</button></div><div class="er" id="pe"></div><div class="cd">'+(t.p.length?t.p.map(function(p,i){var c=tk(p)===tk(t.c);return '<div class="brow"><div><b>'+esc(p)+'</b>'+(c?'<span class="cap">C</span>':'')+'</div>'+(c?'':'<button class="sm" data-cp="'+i+'">Captain</button>')+'<button class="sm dg" data-rp="'+i+'">Remove</button></div>'}).join(''):'<div class="sub" style="padding:12px">No players yet</div>')+'</div><button class="btn g dg" id="dt2">Delete team</button>';show('team',t.n)}
$('#v-team').onclick=function(e){var T=rd('cs_t'),t=T[CT],b;if(!t)return;
if(e.target.closest('#ap')){var n=val('#np');if(!n){$('#pe').textContent='Enter the player name';return}if(t.p.some(function(x){return tk(x)===tk(n)})){$('#pe').textContent='This player is already in the team';return}t.p.push(n);wr('cs_t',T);teamDet(CT)}
else if(e.target.closest('#mine')){t.my=!t.my;wr('cs_t',T);teamDet(CT)}
else if(b=e.target.closest('[data-cp]')){t.c=t.p[+b.dataset.cp];wr('cs_t',T);teamDet(CT)}
else if(b=e.target.closest('[data-rp]')){var i=+b.dataset.rp;ask('Remove player?',esc(t.p[i])+' will be removed from '+esc(t.n)+'. Past match records are kept.',function(){if(tk(t.p[i])===tk(t.c))t.c='';t.p.splice(i,1);wr('cs_t',T);teamDet(CT)},'Remove')}
else if(e.target.closest('#dt2'))ask('Delete team?','Saved players of '+esc(t.n)+' will be removed. Past matches stay in history.',function(){delete T[CT];wr('cs_t',T);teams()},'Delete')};
function trn(){var R=rd('cs_tr'),Mm=rd('cs_m'),a=Object.keys(R).map(function(k){return R[k]}).sort(function(x,y){return y.id-x.id});
$('#v-trn').innerHTML=(a.length?a.map(function(t){var d=t.fx.filter(function(f){return f.mid&&Mm[f.mid]&&Mm[f.mid].st==='done'}).length;return '<button class="li" data-tr="'+t.id+'"><b>'+esc(t.n)+'</b><span class="sub">'+t.tm.length+' teams, '+t.o+' overs, '+d+' of '+t.fx.length+' matches played</span></button>'}).join(''):'<div class="note">No tournaments yet. Create one with your saved teams.</div>')+'<button class="btn" id="nr">New tournament</button>';show('trn','Tournaments')}
$('#v-trn').onclick=function(e){var b=e.target.closest('[data-tr]');if(b)trd(b.dataset.tr);else if(e.target.closest('#nr'))newTr()};
function newTr(){var T=rd('cs_t'),ks=Object.keys(T),S={},F={};
if(ks.length<2){K.n=cls;K.at=function(){cls();teams()};dlg('<h3>Add teams first</h3><p class="sub">A tournament needs at least two saved teams. Teams are saved when you start a match or add them in Add Team.</p><div class="two"><button class="btn g" data-k="n">Close</button><button class="btn" data-k="at">Add team</button></div>');return}
function keep(){F.n=($('#rn')||{}).value;F.o=($('#ro')||{}).value}
function draw(){dlg('<h3>New tournament</h3><div class="fl">Name</div><input class="in" id="rn" maxlength="200" value="'+esc(F.n||'')+'"><div class="fl">Overs per match (1 to 50)</div><input class="in" id="ro" type="number" inputmode="numeric" value="'+esc(F.o||'')+'"><div class="fl">Select teams (2 or more)</div><div class="chips">'+ks.map(function(k){return '<button data-k="tm" data-v="'+esc(k)+'"'+(S[k]?' class="on"':'')+'>'+esc(T[k].n)+'</button>'}).join('')+'</div><div class="er" id="re"></div><button class="btn" data-k="mk" style="margin-top:6px">Create fixtures</button>')}
K.tm=function(b){keep();S[b.dataset.v]=!S[b.dataset.v];draw()};
K.mk=function(){keep();var n=(F.n||'').trim(),o=parseInt(F.o,10),tm=ks.filter(function(k){return S[k]}),e='';
if(!n)e='Enter the tournament name';else if(!(o>=1&&o<=50))e='Overs must be between 1 and 50';else if(tm.length<2)e='Select at least two teams';if(e){$('#re').textContent=e;return}
var fx=[];for(var i=0;i<tm.length;i++)for(var j=i+1;j<tm.length;j++)fx.push({a:T[tm[i]].n,b:T[tm[j]].n,mid:''});
var R=rd('cs_tr'),id=''+Date.now();R[id]={id:id,n:n,o:o,tm:tm.map(function(k){return T[k].n}),fx:fx};wr('cs_tr',R);cls();trd(id)};
draw()}
function trd(id){CT=id;var R=rd('cs_tr'),t=R[id];if(!t){trn();return}var Mm=rd('cs_m'),P={};t.tm.forEach(function(n){P[n]={n:n,p:0,w:0,l:0,t:0}});
t.fx.forEach(function(f){var m=f.mid&&Mm[f.mid];if(m&&m.st==='done'){var A=P[f.a],B=P[f.b];A.p++;B.p++;m.I.forEach(function(I,k){var X=P[m.t[I.t]],O=m.I[1-k],Q=function(Z){return Z.w>=10?m.o*6:Z.b};if(X){X.rf=(X.rf||0)+I.r;X.bf=(X.bf||0)+Q(I);X.ra=(X.ra||0)+O.r;X.ba=(X.ba||0)+Q(O)}});if(!m.w){A.t++;B.t++}else if(m.w===f.a){A.w++;B.l++}else{B.w++;A.l++}}});
var rows=Object.keys(P).map(function(k){var x=P[k];x.pt=x.w*2+x.t;x.nr=x.bf&&x.ba?x.rf*6/x.bf-x.ra*6/x.ba:0;return x}).sort(function(a,b){return b.pt-a.pt||b.w-a.w||b.nr-a.nr});
$('#v-trd').innerHTML='<div class="cd"><table><tr><th>Team</th><th>P</th><th>W</th><th>L</th><th>T</th><th>Pts</th><th>NRR</th></tr>'+rows.map(function(x){return '<tr><td>'+esc(x.n)+'</td><td>'+x.p+'</td><td>'+x.w+'</td><td>'+x.l+'</td><td>'+x.t+'</td><td><b>'+x.pt+'</b></td><td>'+(x.nr>=0?'+':'')+x.nr.toFixed(2)+'</td></tr>'}).join('')+'</table></div><div class="fl">Fixtures, '+t.o+' overs each. Win 2 points, tie 1</div>'+
t.fx.map(function(f,i){var m=f.mid&&Mm[f.mid],done=m&&m.st==='done',bt=!m?'<button class="sm" data-fs="'+i+'">Start</button>':done?'<button class="sm" data-hm="'+f.mid+'">Scorecard</button>':'<button class="sm" data-fr="'+i+'">Resume</button>';
return '<div class="cd" style="padding:10px 14px"><div class="brow" style="border:0;padding:4px 0"><div><b>'+esc(f.a)+' vs '+esc(f.b)+'</b>'+(done?'<div class="sub">'+esc(m.res)+'</div>':'')+'</div>'+bt+'</div></div>'}).join('')+'<button class="btn g dg" id="dtr">Delete tournament</button>';show('trd',t.n)}
$('#v-trd').onclick=function(e){var R=rd('cs_tr'),t=R[CT],b;if(!t)return;
if(b=e.target.closest('[data-fs]')){var f=t.fx[+b.dataset.fs];openSetup({a:f.a,b:f.b,o:t.o,tid:CT,fi:+b.dataset.fs})}
else if(b=e.target.closest('[data-fr]')){M=rd('cs_m')[t.fx[+b.dataset.fr].mid];H=[];resume()}
else if(b=e.target.closest('[data-hm]'))hid(b.dataset.hm);
else if(e.target.closest('#dtr'))ask('Delete tournament?','Its fixtures and table will be removed. Played matches stay in history.',function(){delete R[CT];wr('cs_tr',R);trn()},'Delete')};
function ini(t){return t.replace(/[^A-Za-z0-9\u00C0-\uFFFF]/g,'').slice(0,2).toUpperCase()}
function mcard(m){var i=m.res.indexOf(' won by '),w=i>0?esc(ini(m.w||m.res.slice(0,i)))+' Won':esc(m.res),by=i>0?'by '+esc(m.res.slice(i+8)):'';
return '<button class="mc" data-hm="'+m.id+'"><div class="mh">'+esc(m.g)+' · '+esc(m.d)+' · '+m.o+' overs</div><div class="mb"><div class="ms">'+m.I.map(function(I){return '<div class="mr"><span class="mi">'+esc(ini(m.t[I.t]))+'</span><span class="mn">'+esc(m.t[I.t])+'</span><b>'+I.r+'/'+I.w+'</b><small>'+ov(I.b)+'</small></div>'}).join('')+'</div><div class="mv"><b>'+w+'</b><span>'+by+'</span></div></div></button>'}
function rcard(m){var I=m.I[m.inn],w,by,ns=m.st==='open'&&!m.inn;
if(m.st==='score'&&I){w='<i class="lvd"></i>Live';by=m.inn?'Need '+Math.max(m.I[0].r+1-I.r,0)+' off '+(m.o*6-I.b)+' balls':'1st innings'}
else if(m.st==='break'||(m.st==='open'&&m.inn)){w='Innings break';by='Target '+(m.I[0].r+1)}
else{w='Not started';by='Waiting for openers'}
return '<button class="mc" data-id="'+m.id+'"><div class="mh">'+esc(m.g)+' · '+esc(m.d)+' · '+m.o+' overs</div><div class="mb"><div class="ms">'+[0,1].map(function(k){var x=null;m.I.forEach(function(q){if(q.t===k)x=q});return '<div class="mr"><span class="mi">'+esc(ini(m.t[k]))+'</span><span class="mn">'+esc(m.t[k])+'</span>'+(x&&!ns?'<b>'+x.r+'/'+x.w+'</b><small>'+ov(x.b)+'</small>':'<small>Yet to bat</small>')+'</div>'}).join('')+'</div><div class="mv"><b>'+w+'</b><span>'+by+'</span></div></div></button>'}
function his(){var Mm=rd('cs_m'),a=Object.keys(Mm).map(function(k){return Mm[k]}).filter(function(m){return m.st==='done'}).sort(function(x,y){return y.id-x.id});
$('#v-his').innerHTML=a.length?'<button class="btn g" id="pdfb" style="margin-top:4px">Download PDF · all matches</button>'+a.map(function(m){return mcard(m)}).join(''):'<div class="note">Finished matches will appear here.</div>';show('his','Scorebook')}
$('#v-his').onclick=function(e){if(e.target.closest('#pdfb')){pdf();return}var b=e.target.closest('[data-hm]');if(b)hid(b.dataset.hm)};
function hid(id){var m=rd('cs_m')[id];if(!m)return;var h='<div class="cd tc" style="margin-top:2px"><div class="sub">'+esc(m.g)+', '+esc(m.d)+'</div><h2 class="rs" style="margin:6px 0 0">'+esc(m.res)+'</h2></div>';
m.I.forEach(function(I){h+='<div class="fl">'+esc(m.t[I.t])+', '+I.r+'/'+I.w+' ('+ov(I.b)+' ov), extras '+I.x+'</div><div class="cd"><table><tr><th>Batsman</th><th>R</th><th>B</th><th>4s</th><th>6s</th></tr>'+I.bats.map(function(p){return '<tr><td>'+esc(p.n)+'<div class="sub">'+(p.o?esc(p.o):'not out')+'</div></td><td>'+p.r+'</td><td>'+p.b+'</td><td>'+p.f+'</td><td>'+p.s+'</td></tr>'}).join('')+'</table></div><div class="cd"><table><tr><th>Bowler</th><th>O</th><th>R</th><th>W</th><th>ER</th></tr>'+I.bw.map(function(p){return '<tr><td>'+esc(p.n)+'</td><td>'+ov(p.b)+'</td><td>'+p.r+'</td><td>'+p.w+'</td><td>'+(p.b?(p.r*6/p.b).toFixed(1):'0.0')+'</td></tr>'}).join('')+'</table></div>'});
$('#v-hid').innerHTML=h;show('hid',m.t[0]+' vs '+m.t[1])}
function pp(P,n){var k=tk(n);return P[k]||(P[k]={n:n,m:{},i:0,r:0,b:0,f:0,s:0,no:0,hs:0,hn:0,h5:0,bb:0,br:0,w:0,bw:-1,bR:0})}
function stt(tab){tab=tab||'bat';var Mm=rd('cs_m'),P={},Tm=rd('cs_t'),mine={};Object.keys(Tm).forEach(function(k){if(Tm[k].my)mine[k]=1});var any=Object.keys(mine).length;
Object.keys(Mm).forEach(function(id){Mm[id].I.forEach(function(I){var ib=!any||mine[tk(Mm[id].t[I.t])],iw=!any||mine[tk(Mm[id].t[1-I.t])];
if(ib)I.bats.forEach(function(p){var x=pp(P,p.n);x.m[id]=1;x.i++;x.r+=p.r;x.b+=p.b;x.f+=p.f;x.s+=p.s;if(!p.o)x.no++;if(p.r>=50)x.h5++;if(p.r>x.hs||(p.r===x.hs&&!p.o&&!x.hn)){x.hs=p.r;x.hn=!p.o}});
if(iw)I.bw.forEach(function(p){var x=pp(P,p.n);x.m[id]=1;x.bb+=p.b;x.br+=p.r;x.w+=p.w;if(p.w>x.bw||(p.w===x.bw&&p.r<x.bR)){x.bw=p.w;x.bR=p.r}})})});SP=P;
var a=Object.keys(P).map(function(k){return P[k]}),h,note='<p class="sub" style="margin:8px 4px 0">'+(any?'Showing only your team: '+Object.keys(mine).map(function(k){return esc(Tm[k].n)}).join(', '):'Showing all teams. Mark your team in Teams to see only your players.')+'</p>';
if(tab==='bat'){a=a.filter(function(x){return x.i}).sort(function(x,y){return y.r-x.r});h='<tr><th>Player</th><th>M</th><th>R</th><th>HS</th><th>Avg</th><th>SR</th></tr>'+a.map(function(x){var o=x.i-x.no;return '<tr data-p="'+esc(tk(x.n))+'"><td>'+esc(x.n)+'</td><td>'+Object.keys(x.m).length+'</td><td><b>'+x.r+'</b></td><td>'+x.hs+(x.hn?'*':'')+'</td><td>'+(o?(x.r/o).toFixed(1):'-')+'</td><td>'+(x.b?(x.r*100/x.b).toFixed(0):'-')+'</td></tr>'}).join('')}
else{a=a.filter(function(x){return x.bb}).sort(function(x,y){return y.w-x.w||x.br/x.bb-y.br/y.bb});h='<tr><th>Player</th><th>O</th><th>R</th><th>W</th><th>Best</th><th>ER</th></tr>'+a.map(function(x){return '<tr data-p="'+esc(tk(x.n))+'"><td>'+esc(x.n)+'</td><td>'+ov(x.bb)+'</td><td>'+x.br+'</td><td><b>'+x.w+'</b></td><td>'+x.bw+'/'+x.bR+'</td><td>'+(x.br*6/x.bb).toFixed(1)+'</td></tr>'}).join('')}
$('#v-stt').innerHTML='<div class="seg"><button data-t="bat"'+(tab==='bat'?' class="on"':'')+'>Batting</button><button data-t="bowl"'+(tab==='bowl'?' class="on"':'')+'>Bowling</button></div>'+note+(a.length?'<div class="cd"><table>'+h+'</table></div><p class="sub" style="margin:10px 4px">Tap a player for full details.</p>':'<div class="note" style="margin-top:12px">Player stats appear here once you score a match.</div>');show('stt','Player stats')}
$('#v-stt').onclick=function(e){var g=e.target.closest('[data-t]');if(g){stt(g.dataset.t);return}var r=e.target.closest('[data-p]');if(!r)return;var x=SP[r.dataset.p],o=x.i-x.no,n=Object.keys(x.m).length;
function L(a,b){return '<div class="brow"><div>'+a+'</div><b>'+b+'</b></div>'}
K.n=cls;dlg('<h3>'+esc(x.n)+'</h3><div class="sub">'+n+' match'+(n==1?'':'es')+'</div><div class="fl">Batting</div>'+L('Innings',x.i)+L('Runs',x.r)+L('Balls faced',x.b)+L('Highest score',x.i?x.hs+(x.hn?'*':''):'-')+L('Average',o?(x.r/o).toFixed(1):'-')+L('Strike rate',x.b?(x.r*100/x.b).toFixed(1):'-')+L('Fours / Sixes',x.f+' / '+x.s)+L('Fifties or more',x.h5)+'<div class="fl">Bowling</div>'+L('Overs',ov(x.bb))+L('Runs conceded',x.br)+L('Wickets',x.w)+L('Best figures',x.bw<0?'-':x.bw+'/'+x.bR)+L('Economy',x.bb?(x.br*6/x.bb).toFixed(1):'-')+'<button class="btn g" data-k="n">Close</button>')};
/* suggestions: solid custom list instead of the native popup */
var acIn=null;
function acShow(inp,all){inp.autocomplete='off';var dl=$('#'+inp.getAttribute('data-ac'));if(!dl)return;var q=all?'':inp.value.trim().toLowerCase();
var pr=[].slice.call(((inp.closest&&inp.closest('[id^=v-],#sh'))||document).querySelectorAll('input[data-ac="'+inp.getAttribute('data-ac')+'"]')).filter(function(x){return x!==inp&&x.value.trim()}).map(function(x){return x.value.trim().toLowerCase()});
var o=[].slice.call(dl.options).map(function(x){return x.value}).filter(function(v){var l=v.toLowerCase();return pr.indexOf(l)<0&&(!q||(l.indexOf(q)>=0&&l!==q))});
if(!o.length){acHide();if(all)tst('No other saved names to show');return}
var r=inp.getBoundingClientRect(),a=$('#ac'),bl=innerHeight-r.bottom;
a.innerHTML=o.map(function(v){return '<button type="button" data-v="'+esc(v)+'">'+esc(v)+'</button>'}).join('');
a.style.left=r.left+'px';a.style.width=r.width+'px';
if(bl>=150||bl>=r.top){a.style.top=(r.bottom+4)+'px';a.style.bottom='auto';a.style.maxHeight=Math.max(90,Math.min(220,bl-14))+'px'}
else{a.style.bottom=(innerHeight-r.top+4)+'px';a.style.top='auto';a.style.maxHeight=Math.max(90,Math.min(220,r.top-14))+'px'}
a.classList.add('on');acIn=inp}
function acHide(){var a=$('#ac');if(a)a.classList.remove('on');acIn=null}
document.addEventListener('focusin',function(e){var t=e.target;if(t.matches&&t.matches('input[data-ac]'))acHide()});
document.addEventListener('input',function(e){var t=e.target;if(t.matches&&t.matches('input[data-ac]'))acShow(t)});
document.addEventListener('pointerdown',function(e){if(e.target.closest&&e.target.closest('#ac'))e.preventDefault();else if(!(e.target.matches&&e.target.matches('input[data-ac]'))&&!(e.target.closest&&e.target.closest('.chv')))acHide()},true);
window.addEventListener('scroll',function(e){if(!(e.target.closest&&e.target.closest('#ac')))acHide()},true);
$('#ac').addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!acIn)return;var i=acIn;i.value=b.dataset.v;i.dispatchEvent(new Event('input',{bubbles:true}));acHide();buzz()});
function bk(){var d={v:1,m:rd('cs_m'),t:rd('cs_t'),r:rd('cs_tr'),g:rd('cs_g')},a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d)],{type:'application/json'}));a.download='cricket-scorer-backup-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();tst('Backup saved')}
$('#rf').onchange=function(){var f=this.files[0],me=this;if(!f)return;var fr=new FileReader();fr.onload=function(){try{var d=JSON.parse(fr.result);if(!d||typeof d.m!=='object')throw 0;wr('cs_m',Object.assign(rd('cs_m'),d.m));wr('cs_t',Object.assign(rd('cs_t'),d.t||{}));wr('cs_tr',Object.assign(rd('cs_tr'),d.r||{}));wr('cs_g',Object.assign(rd('cs_g'),d.g||{}));tst('Backup restored');home()}catch(e){tst('Not a valid backup file')}me.value=''};fr.readAsText(f)};
function cust(){var T='r';K.cx=cls;K.tp=function(b){T=b.dataset.v;$$('#sh [data-k=tp]').forEach(function(x){x.classList.toggle('on',x===b)})};
K.p=function(){var v=parseInt($('#nv').value,10);if(!(v>=0&&v<=99)||(T==='pn'&&v<1)){$('#ne').textContent=T==='pn'?'Enter penalty runs from 1 to 99':'Enter a number from 0 to 99';return}cls();ball(T,v)};
dlg('<h3>Custom runs</h3><div class="chips" style="margin-top:10px"><button class="on" data-k="tp" data-v="r">Off the bat</button><button data-k="tp" data-v="pn">Penalty</button></div><input class="in" id="nv" type="number" inputmode="numeric" min="0" max="99" style="margin-top:12px"><div class="er" id="ne"></div><button class="btn" data-k="p" style="margin-top:6px">Add runs</button><div class="cx"><button class="tx" data-k="cx">Cancel</button></div>',1)}
function arw(r){[].slice.call((r||document).querySelectorAll('input[data-ac]')).forEach(function(i){if(i.parentNode.className==='fw')return;var w=document.createElement('span'),b=document.createElement('button');w.className='fw';i.parentNode.insertBefore(w,i);w.appendChild(i);i.style.paddingRight='46px';b.type='button';b.className='chv';b.setAttribute('aria-label','Show saved names');b.innerHTML='<svg class="i"><use href="#chev"/></svg>';w.appendChild(b)})}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.chv');if(!b)return;var i=b.previousSibling;if(i.readOnly)return;if(acIn===i){acHide();return}var dl=$('#'+i.getAttribute('data-ac'));if(!dl||!dl.options.length){tst('No saved names yet');return}i.blur();buzz();setTimeout(function(){acShow(i,true)},70)});
function autoBl(){var o=parseInt($('#ov').value,10),v=$('#blv');if(!v.dataset.m)v.value=o>=1?Math.ceil(o/5):''}
$('#ov').addEventListener('input',autoBl);
$('#blv').addEventListener('input',function(){this.dataset.m=this.value?'1':''});
$('#bls').addEventListener('change',function(){$('#blw').style.display=this.checked?'block':'none'});
$('#setBtn').onclick=function(){buzz();go('Settings')};
function vsT(t){t=t||'';var i=t.indexOf(' vs ');if(i<0)return esc(t);return '<div class="tv"><span class="n1">'+esc(t.slice(0,i))+'</span><div class="r2"><i class="vs">vs</i><span class="n2">'+esc(t.slice(i+4))+'</span></div></div>'}
function fit(){var e=$('#ttl'),k=[].slice.call(e.querySelectorAll('.n1,.n2'));if(!k.length)k=[e];k.forEach(function(n){n.style.fontSize='';var f=parseFloat(getComputedStyle(n).fontSize)||16;while(n.scrollWidth>n.clientWidth+1&&f>8){f-=.5;n.style.fontSize=f+'px'}})}
window.addEventListener('resize',fit);
var NA='<p class="sub">Ball-by-ball data is not available for matches scored before this update.</p>';
function xv(I){var a={wd:0,nb:0,by:0,lb:0,pn:0};(I.lg||[]).forEach(function(g){if(g.k==='wd')a.wd+=g.r;else if(g.k==='nb')a.nb++;else if(g.k==='by')a.by+=g.r;else if(g.k==='lb')a.lb+=g.r;else if(g.k==='pn')a.pn+=g.r;else if(g.k==='out'){if(/^Wd/.test(g.l))a.wd+=g.r;else if(/^Nb/.test(g.l))a.nb++}});return a}
function xtT(I){var a=xv(I),d=(I.lg||[]).length;return '<table class="dt">'+(d?[['Wides',a.wd],['No balls',a.nb],['Byes',a.by],['Leg byes',a.lb],['Penalty',a.pn]].map(function(x){return '<tr><td>'+x[0]+'</td><td>'+x[1]+'</td></tr>'}).join(''):'')+'<tr><th>Total extras</th><th>'+I.x+'</th></tr></table>'}
function psL(I){var L=I.lg||[],o=[],r=0,bl=0;L.forEach(function(g){r+=g.r;if(g.L)bl++;if(g.k==='out'){o.push({p:g.p,r:r,b:bl});r=0;bl=0}});if(I.bats&&I.sl&&(r||bl||I.w<10))o.push({p:[I.bats[I.sl[0]].n,I.bats[I.sl[1]].n],r:r,b:bl,cur:1});return o}
function psT(I){if(!(I.lg||[]).length)return NA;return '<table class="dt">'+psL(I).map(function(x,i){return '<tr><td>'+(x.cur?'Current':'Wkt '+(i+1))+'<div class="sub">'+esc(x.p[0])+' &amp; '+esc(x.p[1])+'</div></td><td><b>'+x.r+'</b> ('+x.b+')</td></tr>'}).join('')+'</table>'}
function fwT(I){var L=I.lg||[],t=0,o=[];if(!L.length)return NA;L.forEach(function(g){t+=g.r;if(g.k==='out')o.push('<tr><td>'+(o.length+1)+'-'+t+'</td><td>'+esc(g.d)+'<div class="sub">'+esc(g.h)+'</div></td><td>'+Math.floor(g.b/6)+'.'+g.b%6+' ov</td></tr>')});return o.length?'<table class="dt"><tr><th>Score</th><th>Batsman</th><th>Over</th></tr>'+o.join('')+'</table>':'<p class="sub">No wickets yet.</p>'}
function ovT(I){var L=I.lg||[],G={},ks=[];if(!L.length)return NA;L.forEach(function(g){var n=g.L?Math.ceil(g.b/6):Math.floor(g.b/6)+1;if(!G[n]){G[n]={c:[],r:0,bw:g.bw};ks.push(n)}G[n].c.push(g);G[n].r+=g.r});return '<table class="dt">'+ks.map(function(n){var o=G[n];return '<tr><td><b>Ov '+n+'</b><div class="sub">'+esc(o.bw)+'</div></td><td class="oc">'+o.c.map(function(g){return '<span class="ch '+g.c+'">'+esc(g.l)+'</span>'}).join('')+'</td><td><b>'+o.r+'</b></td></tr>'}).join('')+'</table>'}
function btT(I){return '<table class="dt"><tr><th>Batsman</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr>'+I.bats.map(function(p){return '<tr><td>'+esc(p.n)+'<div class="sub">'+(p.o?esc(p.o):'not out')+'</div></td><td>'+p.r+'</td><td>'+p.b+'</td><td>'+p.f+'</td><td>'+p.s+'</td><td>'+(p.b?(p.r*100/p.b).toFixed(1):'0.0')+'</td></tr>'}).join('')+'<tr><th>Extras</th><th colspan="5">'+I.x+'</th></tr><tr><th>Total</th><th colspan="5">'+I.r+'/'+I.w+' ('+ov(I.b)+' ov)</th></tr></table>'}
function bwT(I){return '<table class="dt"><tr><th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>ER</th></tr>'+I.bw.map(function(p){return '<tr><td>'+esc(p.n)+'</td><td>'+ov(p.b)+'</td><td>'+(p.m||0)+'</td><td>'+p.r+'</td><td>'+p.w+'</td><td>'+(p.b?(p.r*6/p.b).toFixed(1):'0.0')+'</td></tr>'}).join('')+'</table>'}
function sheet(tab){K.tb=function(b){sheet(b.dataset.v)};K.cx=cls;var T=[['bat','Batting'],['bow','Bowling'],['ov','Overs'],['fw','Wickets']],h='<h3>'+esc(M.t[0])+' vs '+esc(M.t[1])+'</h3><p class="sub">'+esc(M.g)+' · '+esc(M.d)+' · '+M.o+' overs</p><div class="chips" style="margin:10px 0">'+T.map(function(x){return '<button data-k="tb" data-v="'+x[0]+'"'+(tab===x[0]?' class="on"':'')+'>'+x[1]+'</button>'}).join('')+'</div>';
M.I.forEach(function(I){h+='<div class="fl">'+esc(M.t[I.t])+' · '+I.r+'/'+I.w+' ('+ov(I.b)+' ov)</div>'+(tab==='bat'?btT(I):tab==='bow'?bwT(I):tab==='ov'?ovT(I):'<div class="sub">Fall of wickets</div>'+fwT(I)+'<div class="sub">Partnerships</div>'+psT(I)+'<div class="sub">Extras</div>'+xtT(I))});
dlg(h+'<div class="cx"><button class="tx" data-k="cx">Close</button></div>')}
function xtDlg(){K.cx=cls;var I=M.I[M.inn];dlg('<h3>Extras</h3><p class="sub">'+esc(M.t[I.t])+'</p>'+xtT(I)+'<div class="cx"><button class="tx" data-k="cx">Close</button></div>')}
function psDlg(){K.cx=cls;var I=M.I[M.inn];dlg('<h3>Partnerships</h3><p class="sub">'+esc(M.t[I.t])+'</p>'+psT(I)+'<div class="cx"><button class="tx" data-k="cx">Close</button></div>')}
$('#v-score').addEventListener('click',function(e){var d=e.target.closest('[data-l]');if(!d)return;var n=d.getAttribute('data-l');if(n==='Extras')xtDlg();else if(n==='P\u2019ship')psDlg()});
$('#mnBtn').onclick=function(){buzz();openDr()};
function pdf(){var Mm=rd('cs_m'),a=Object.keys(Mm).map(function(k){return Mm[k]}).filter(function(m){return m.st==='done'}).sort(function(x,y){return y.id-x.id});if(!a.length){tst('No completed matches yet');return}
$('#pr').innerHTML='<h1>Cricket Scorer · completed matches</h1>'+a.map(function(m){var o='<section><h2>'+esc(m.t[0])+' vs '+esc(m.t[1])+'</h2><p>'+esc(m.g)+' · '+esc(m.d)+' · '+m.o+' overs<br><b>'+esc(m.res)+'</b></p>';m.I.forEach(function(I){o+='<h3>'+esc(m.t[I.t])+' '+I.r+'/'+I.w+' ('+ov(I.b)+' ov)</h3>'+btT(I)+bwT(I)+'<h4>Fall of wickets</h4>'+fwT(I)+'<h4>Partnerships</h4>'+psT(I)+'<h4>Extras</h4>'+xtT(I)+'<h4>Over by over</h4>'+ovT(I)});return o+'</section>'}).join('');setTimeout(function(){window.print()},200)}
var FR,FS='#v-score .gh>b,#v-score table td:first-child,.mn,.mv b,.li>b';
function fitAll(){[].slice.call(document.querySelectorAll(FS)).forEach(function(e){if(!e.offsetParent)return;e.style.fontSize='';var f=parseFloat(getComputedStyle(e).fontSize)||15;while(e.scrollWidth>e.clientWidth+1&&f>7){f-=.5;e.style.fontSize=f+'px'}})}
new MutationObserver(function(){cancelAnimationFrame(FR);FR=requestAnimationFrame(fitAll)}).observe(document.body,{childList:true,subtree:true});
var DK='bat',DI=0;
function drMenu(){var I=M.I[M.inn],it=[['bat','Batting Scorecard'],['bow','Bowling Scorecard'],['ov','Overs Scorecard'],['fw','Fall of Wickets'],['ps','Partnerships'],['fin','Finish/Declare Innings'],['md','Match Details']];
return '<div class="dtop"><div style="flex:1;min-width:0"><b>'+esc(M.t[I.t])+' · '+(M.inn?'2nd':'1st')+' Innings</b><span>'+I.r+'/'+I.w+' ('+ov(I.b)+' ov)</span></div><button class="dx" data-d="x" aria-label="Close">✕</button></div><div class="dl">'+it.map(function(x,i){return '<button class="di" style="--i:'+i+'" data-m="'+x[0]+'">'+x[1]+'<svg class="i"><use href="#chev"/></svg></button>'}).join('')+'</div>'}
function mdT(){var I=M.I[M.inn];return '<table class="dt">'+[['Match',esc(M.t[0])+' vs '+esc(M.t[1])],['Ground',esc(M.g)],['Date',esc(M.d)],['Overs',M.o],['Bowler limit',M.bl?M.bl+' overs each':'No limit'],['Innings',(M.inn?'2nd':'1st')+' · '+esc(M.t[I.t])+' batting'],['Score',I.r+'/'+I.w+' ('+ov(I.b)+' ov)']].map(function(x){return '<tr><td>'+x[0]+'</td><td style="text-align:right!important">'+x[1]+'</td></tr>'}).join('')+'</table>'}
function drDet(k,i){var I=M.I[i],T={bat:'Batting Scorecard',bow:'Bowling Scorecard',ov:'Overs Scorecard',fw:'Fall of Wickets',ps:'Partnerships',md:'Match Details'};
var h='<div class="dtop"><button class="dx" data-d="b" aria-label="Back">←</button><div style="flex:1;min-width:0"><b>'+T[k]+'</b><span>'+esc(M.t[I.t])+' · '+I.r+'/'+I.w+'</span></div></div><div class="dbody">';
if(k!=='md'&&M.I.length>1)h+='<div class="seg" style="margin-bottom:10px">'+M.I.map(function(x,q){return '<button data-i="'+q+'"'+(q===i?' class="on"':'')+'>'+esc(ini(M.t[x.t]))+' · '+(q?'2nd':'1st')+' innings</button>'}).join('')+'</div>';
return h+(k==='bat'?btT(I):k==='bow'?bwT(I):k==='ov'?ovT(I):k==='fw'?fwT(I):k==='ps'?psT(I)+'<div class="sub">Extras</div>'+xtT(I):mdT())+'</div>'}
function openDr(){var d=$('#ddr');d.querySelector('.dp').innerHTML=drMenu();d.classList.remove('det');d.classList.add('on');$('#dsc').classList.add('on');d.setAttribute('aria-hidden','false')}
function closeDr(){var d=$('#ddr');if(!d||!d.classList.contains('on'))return;d.classList.remove('on');$('#dsc').classList.remove('on');d.setAttribute('aria-hidden','true');setTimeout(function(){d.classList.remove('det')},350)}
$('#dsc').onclick=closeDr;
$('#ddr').addEventListener('click',function(e){var b=e.target.closest('[data-m],[data-d],[data-i]');if(!b)return;buzz();var d=$('#ddr');
if(b.dataset.d==='x')closeDr();else if(b.dataset.d==='b')d.classList.remove('det');
else if(b.dataset.i!==undefined){DI=+b.dataset.i;d.querySelector('.dq').innerHTML=drDet(DK,DI)}
else if(b.dataset.m==='fin'){closeDr();setTimeout(function(){ask(M.inn?'Finish the match?':'Finish this innings?','The innings ends now and the score so far is kept.',function(){endInn()},'Finish')},320)}
else{DK=b.dataset.m;DI=M.inn;d.querySelector('.dq').innerHTML=drDet(DK,DI);d.classList.add('det')}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeDr()});
/* navigation */
function go(n){if(n==='Home')home();else if(n==='Start Match')openSetup();else if(n==='Resume Match')lst();else if(n==='Add Team')teams();else if(n==='Tournaments')trn();else if(n==='Match History')his();else if(n==='Player Stats')stt();else if(n==='Settings')show('set','Settings');else if(n==='PDF')pdf();else if(n==='Backup')bk();else if(n==='Restore')$('#rf').click()}
lb.onclick=function(){buzz();
if(V==='home'){setMenu(true);return}
if(V==='score'||V==='brk')ask('Leave this match?','Your progress is saved. Continue any time from Resume Match.',home,'Leave');
else if(V==='open'){if(M.inn===1){M.inn=0;M.st='break';save();showBrk()}else home()}
else if(V==='setup'&&PRE)trd(PRE.tid);else if(V==='team')teams();else if(V==='trd')trn();else if(V==='hid')his();else home()};
document.addEventListener('click',function(e){var el=e.target.closest('[data-go]');if(!el)return;e.preventDefault();buzz();if(!drawer.inert)setMenu(false);go(el.getAttribute('data-go'))});
/* phone back button: go back one step instead of closing the app */
var gd=0,hb=0;
function guard(){while(gd<20)history.pushState({cs:++gd},'')}
document.addEventListener('pointerdown',function(){if(gd<10)guard()},true);
window.addEventListener('popstate',function(){
if(gd>0)gd--;
if(!drawer.inert){setMenu(false);return}
if($('#ddr').classList.contains('on')){var dd=$('#ddr');if(dd.classList.contains('det'))dd.classList.remove('det');else closeDr();return}
if(acIn){acHide();return}
if($('#md').classList.contains('on')){if(!K.lock)cls();return}
if(V==='home'){var n=Date.now();if(n-hb<2200){var g=gd;gd=0;history.go(-(g+1));return}hb=n;tst('Press back again to exit');return}
lb.onclick()});
arw();show('home');
})();
