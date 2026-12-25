const $=s=>document.querySelector(s), dlg=$('#modal');
const icons={
 help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.8q-1 .4-1 2M12 17v.1"/>',
 sound:'<path d="M3 9v6h4l5 4V5L7 9ZM16 8q4 4 0 8M19 5q7 7 0 14"/>',
 mute:'<path d="M3 9v6h4l5 4V5L7 9ZM16 9l6 6m0-6-6 6"/>',
 play:'<path d="M6 4q0-2 2-1l13 8q1 1 0 2L8 21q-2 1-2-1Z" fill="currentColor"/>',
 clock:'<circle cx="12" cy="13" r="8.5"/><path d="M10 2h4M12 9v5l3 1M18 6l2-2"/>',
 qr:'<path d="M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h2v2h-2zM21 15v5h-5m5 1h0"/>',
 arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 close:'<path d="M5 5l14 14M5 19 19 5"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5m10-5v5M3 11h18m-13 5h4"/>',
 cam:'<rect x="2" y="6" width="13" height="12" rx="3"/><path d="m15 10 7-4v12l-7-4"/>',
 people:'<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a7 6 0 0 1 14 0v2m0-17a4 4 0 0 1 0 8m2 2q4 1 4 6"/>',
 share:'<path d="M9 8l5-5 5 5M14 3v12M6 9H4v12h16v-8"/>',
 star:'<path d="M12 2l2.7 6.5 7 .7-5.3 4.7 1.8 7L12 17l-6.2 3.9 1.8-7L2.3 9.2l7-.7Z" fill="currentColor"/>'
};
function icon(i){return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+icons[i]+'</svg>'}
function btn(action,txt,cls='',extra=''){return '<button data-do="'+action+'" class="'+cls+'" '+extra+'>'+txt+'</button>'}
const games=[
 ['Desk Freeze','Stretch on green. Freeze when the boss looks your way.','30 sec','Shoulders'],
 ['Inbox Dodge','Tap the clear side to dodge mail. Try a gentle lean with each tap.','20 sec','Upper body'],
 ['Cloud Breather','Unclench your jaw. Follow the circle at a comfortable pace.','45 sec','Breathing'],
 ['Cover for Me','Make it through six checks together, even if you play at different times.','30 sec','Duo']
];
let day=Math.floor(Date.now()/86400000), mode, inviteMask=null, inviteDay=day, mood=0, sound=false, lan='', audio, timer, cleanup=()=>{}, shareCode='', toastTimer;
const camera=new CameraMotionEngine(document.createElement('video'),Object.assign(document.createElement('canvas'),{width:96,height:72}));
camera.video.muted=true;camera.video.playsInline=true;
const localPreview = location.protocol==='http:' && ['localhost','127.0.0.1','[::1]'].includes(location.hostname);
if(localPreview)fetch('./lan').then(r=>r.json()).then(x=>lan=x.url||'').catch(()=>{});
function beep(f=720){
 if(!sound)return;
 try{audio??=new AudioContext();audio.resume();let a=audio.createOscillator(),gain=audio.createGain();a.type='sine';a.frequency.value=f;a.connect(gain);gain.connect(audio.destination);gain.gain.setValueAtTime(.06,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.14);a.start();a.stop(audio.currentTime+.15)}catch{}
}
function notify(text){let t=$('#toast');t.textContent=text;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2800)}
function route(){
 stopGame();dlg.close();
 const hash=location.hash.slice(1).split('.');
 mode=['a','b','c'].includes(hash[0])?hash[0]:'a';
 inviteMask=mode==='c'&&/^\d{5}-\d{1,2}$/.test(hash[1])&&Number(hash[1].slice(6))<=63?Number(hash[1].slice(6)):null;
 inviteDay=inviteMask===null?day:Number(hash[1].slice(0,5));shareCode='';
 document.body.className=mode;
 $('#top').innerHTML='<a class="brand" href="#'+mode+'"><img width="45" height="45" src="logo.svg">Genki<span>Play</span></a><div class="tools">'+btn('help',icon('help')+'<span>How to play</span>','helper','aria-label="How to play"')+btn('sound',icon(sound?'sound':'mute'),'round','aria-label="Toggle sound" aria-pressed="'+sound+'"')+'</div>';
 $('#picker').innerHTML=['单局挑战','状态推荐','好友接力'].map((n,i)=>'<a href="#'+'abc'[i]+'" '+(mode==='abc'[i]?'aria-current="page"':'')+'><b>'+'ABC'[i]+'</b>'+n+'</a>').join('')+btn('qr',icon('qr')+'<span>手机看</span>','qr','aria-label="手机扫码预览"');
 $('#home').innerHTML=mode==='a'?pageA():mode==='b'?pageB():pageC();
 window.scrollTo(0,0);
}
function daily(d=day){return 'Daily break #'+String(1+d%365).padStart(3,'0')}
function pageA(){
 return `<section class="hero"><div class="copy"><div class="badge">${icon('star')}${daily()}</div>
 <h1>Desk Freeze<span>!</span></h1>
 <p>Stretch when the boss looks away.<br>Freeze when they turn around.</p>
 ${btn('play0',icon('play')+'Play now','primary')}
 <div class="meta">${icon('clock')} 30 sec <i></i> ${icon('cam')} Camera optional</div></div>
 <div class="heroArt">${office()}</div></section>
 <div class="row"><h2>More desk breaks</h2>${btn('random','Surprise me '+icon('arrow'),'random')}</div>
 <div class="cards">${[1,2,3].map(i=>btn('play'+i,`<div class="ill t${i}">${tile(i)}<small>${icon(i===3?'people':'clock')}${games[i][2]}</small></div><div class="cardcopy"><div><strong>${games[i][0]}</strong><span>${games[i][3]}</span></div><em>${icon('arrow')}</em></div>`,'card')).join('')}</div>`;
}
function pageB(){
 return `<div class="intro"><div class="eyeline">YOUR DESK BREAK</div><h1>How do you feel<span>?</span></h1><p>Pick a mood for a little movement break.</p></div>
 <div class="moods">${['Stiff','Stressed','Sleepy','Social'].map((m,i)=>btn('mood'+i,avatar(i)+m,'mood m'+i,'aria-pressed="'+(i===mood)+'"')).join('')}</div>
 <section id="rec" aria-live="polite">${recommend()}</section>`;
}
function recommend(){
 const i=[0,2,1,3][mood];
 return `<div><div class="eyeline">YOUR MATCH &nbsp; / &nbsp; ${games[i][2]}</div><h2>${games[i][0]}</h2><p>${games[i][1]}</p></div>${btn('play'+i,'Let’s play '+icon('arrow'),'primary')}`;
}
function track(mask,pending=false){
 return '<div class="track">'+Array.from({length:6},(_,i)=>'<span class="'+(pending?'empty':mask&(1<<i)?'yes':'miss')+'">'+(pending?'·':mask&(1<<i)?'✓':'×')+'</span>').join('')+'</div>';
}
function pageC(){
 const mask=inviteMask??55;
 return `<section class="team"><div class="teamcopy"><div class="eyeline">${icon('people')} Desk freeze &nbsp; / &nbsp; ${daily(inviteDay)}</div><h1>${mask===63?'Can you match me?':'Cover for <span>me?</span>'}</h1>
 <p>${mask===63?'Your teammate got all six. Can you do it too?':'Your teammate missed '+(6-count(mask))+' of 6 checks. Catch what they missed to win together.'}</p>
 <div class="scores"><div><b>${inviteMask===null?'Milo · Demo':'Teammate'}</b>${track(mask)}</div><div><b>You</b>${track(0,true)}</div></div>
 ${btn('play3',icon('play')+'Take my turn','primary')}
 <div class="meta">${icon('clock')}30 sec <i></i> Play anytime · No login</div></div>
 <div class="teamArt">${teamArt()}</div></section>
 <div class="teamfoot">${btn('new','Start a new challenge '+icon('arrow'),'random')}<span>Two players. One score. No need to be online together.</span></div>`;
}
function stopGame(){clearInterval(timer);cleanup();cleanup=()=>{};camera.stop()}
function modal(content,cls=''){
 dlg.className=cls;dlg.innerHTML=btn('close',icon('close'),'close','aria-label="Close"')+content;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
}
function info(type){
 const pages={help:['How to play','Pick a quick seated break. In Desk Freeze, move gently on green and stop on red. A check counts when you move first, then freeze.','Try touch or keyboard, or enable your camera on a supported browser. Play Cover for Me to combine your results with a friend.','Stay comfortable and stop if you feel unwell.'],
 privacy:['Camera & privacy','The camera is optional. This prototype detects changes in the picture on your device. It does not assess your posture or record or upload video.','Closing a game turns off the camera. Shared challenges include only the round number and six check results.','Use touch or keyboard if you prefer.']};
 let [name,...p]=pages[type];modal('<div class="miniLogo"><img src="logo.svg" width="56" alt=""></div><h2 id="title">'+name+'</h2>'+p.map(a=>'<p>'+a+'</p>').join('')+btn('close','Got it','primary'))
}
function start(i,own=false){
 stopGame();let team=i===3&&mode==='c'&&!own, d=team?inviteDay:day;
 const cam=i===0||i===3;
 const touch=cam?'Hold on green. Let go on yellow and stay still on red. You can also use the space bar.':i===1?'Use the left and right buttons or arrow keys.':'Sit comfortably. Follow the pace only if it feels natural.';
 modal('<div class="smallArt t'+i+'">'+tile(i)+'</div><div class="eyeline">'+games[i][2]+' &nbsp; / &nbsp; '+games[i][3]+'</div><h2 id="title">'+games[i][0]+'</h2><p>'+games[i][1]+'</p><p class="hint">'+touch+'</p>'+
 btn('go',icon('play')+(i===2?'Start breathing':cam?'Touch / keyboard':'Start dodging'),'primary')+
 (cam?btn('camera',icon('cam')+' Play with camera','secondary')+'<small id="caminfo">Video stays on your device. Keep movements gentle.</small>':''));
 $('[data-do=go]').onclick=()=>run(i,team,d,false);
 if(cam&&(!isSecureContext||!navigator.mediaDevices)){
  $('[data-do=camera]').remove();$('#caminfo').textContent='Touch mode here. Camera play needs a compatible browser on HTTPS or localhost.'
 }
 else if(cam)$('[data-do=camera]').onclick=async e=>{
  const text=$('#caminfo'), control=e.currentTarget;
  if(!isSecureContext||!navigator.mediaDevices){text.textContent='Camera requires HTTPS or localhost on your computer. Use touch here.';return}
  text.textContent='Waiting for camera permission…';control.disabled=true;
  let ok=await camera.start();
  if(!dlg.open||!text.isConnected){camera.stop();return}
  if(ok)run(i,team,d,true);else{camera.stop();control.disabled=false;text.textContent='Camera unavailable. Allow access or play with touch.'}
 }
}
const count=x=>x.toString(2).split('1').length-1;
function run(i,team,d,cam){
 const dodge=i===1, calm=i===2, rounds=dodge?10:6, length=calm?45:dodge?20:30;
 let t0=performance.now()+2100, mask=0, active=false,last='',step=-1,held=0,moved=false,caught=false,answered=false,side=0;
 modal(`<div class="eyeline" id="title">${games[i][0]} · <b id="secs">${length}s</b></div>
 <div id="cue" aria-live="polite">Ready?</div><div class="field t${i}">${calm?'<div class="orb"></div>':dodge?'<div class="envelope">'+envelopeSvg()+'</div>':freezeScene()}<div id="sensor"></div></div>
 <div class="meter"><div></div></div><div id="feedback"></div>
 ${cam?'<p>Gently wave or stretch, then hold still.</p>':calm?'<p>Breathe at your own pace. No holds.</p>':dodge?'<div class="duokeys"><button id="left">← Left</button><button id="right">Right →</button></div>':'<button id="hold">Hold to move</button>'}
 <div id="score"></div>`,'playing');
 const cue=$('#cue'), field=$('.field'), feedback=$('#feedback'), score=$('#score'), pad=$('#hold'), sensor=$('#sensor');
 function move(v){active=v;field.classList.toggle('moving',v);if(pad)pad.classList.toggle('down',v)}
 function choice(n){
  if(answered||step<0||!dodge)return;answered=true;
  if(n===side)mask|=1<<step;
  feedback.textContent=n===side?'Dodged!':'Oops, that’s the inbox!';
  beep(n===side?800:190);
 }
 if(pad){
  pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);move(true)};
  pad.onlostpointercapture=pad.onpointerup=pad.onpointercancel=()=>move(false);
 }
 if(dodge){$('#left').onclick=()=>choice(-1);$('#right').onclick=()=>choice(1)}
 const key=e=>{
  if(e.code==='Space'&&pad){e.preventDefault();move(e.type==='keydown')}
  if(e.type==='keydown'&&!e.repeat&&dodge){if(e.code==='ArrowLeft')choice(-1);if(e.code==='ArrowRight')choice(1)}
 };
 const cancel=()=>{if(document.hidden){stopGame();start(i,!team);$('.hint').textContent='Game interrupted. Start again when ready.'}};
 document.addEventListener('visibilitychange',cancel);document.addEventListener('keydown',key);document.addEventListener('keyup',key);
 cleanup=()=>{document.removeEventListener('visibilitychange',cancel);document.removeEventListener('keydown',key);document.removeEventListener('keyup',key)};
 const finishStep=()=>{if(!dodge&&!calm&&step>=0&&moved&&!caught)mask|=1<<step};
 const label=(s,cls='',freq=0)=>{if(s===last)return;last=s;cue.textContent=s;field.className='field t'+i+' '+cls+(active?' moving':'');if(freq)beep(freq)};
 timer=setInterval(()=>{
   let t=(performance.now()-t0)/1000;
   if(cam)move(camera.sample().overall>.032);
   if(t<0){label(t< -1?'Ready?':'Get set…');return}
   if(t>=length){finishStep();stopGame();result(i,team,d,mask,cam);return}
   $('#secs').textContent=Math.ceil(length-t)+'s';$('.meter div').style.width=t/length*100+'%';
   if(calm){let time=t%9;label(time<4?'Breathe in':'Breathe out');$('.orb').style.transform='scale('+(1+(time<4?time/4:(9-time)/5)*1.18)+')';feedback.textContent='Breath '+(1+Math.floor(t/9))+' of 5';return}
   let n=Math.floor(t/(dodge?2:5));
   if(n!==step){
    finishStep();step=n;held=0;moved=false;caught=false;answered=false;
    side=Math.sin(d*13+step*127.91)>0?1:-1;
    if(dodge){$('.envelope').style.left=side===1?'25%':'75%';label('Dodge the mail!');feedback.textContent='Choose the empty side.'}
   }
   score.textContent=(dodge?'Mail ':'Check ')+(n+1)+' / '+rounds+'   ·   '+count(mask)+' cleared'+(team&&!(((inviteMask??55)>>n)&1)?'   ·   Cover this one!':'');
   if(dodge)return;
   let x=t%5, red=3.05+.46*Math.sin(d*73+n*41);
   if(x<red-.72){label('Move!','green',645);if(active)held++;if(held>=6)moved=true;feedback.textContent=moved?'Movement detected':cam?'Move gently in view':'Hold the button or space'}
   else if(x<red){label('Get still…','amber',520);feedback.textContent='Stop moving now'}
   else{label('Freeze!','red',290);if(x>red+.20&&active)caught=true;feedback.textContent=caught?'Caught!':moved?'Hold still…':'No movement this round'}
   sensor.style.opacity=active?'1':'0';
 },33)
}
function envelopeSvg(){return picture('-48 -37 96 74',envelope(0,0,1,-8))}
function result(i,team,d,mask,cam){
 const total=count(mask), freeze=i===0||i===3, other=team?inviteMask??55:0, joint=count(mask|other);
 const title=i===2?'A little lighter.':i===1?total+'/10 dodged':team?(joint===6?'Perfect cover!':joint+'/6 together'):total===6?'Corporate ninja!':total===0?'Coffee break?':'Nice moves!';
 shareCode=freeze?'c.'+d+'-'+mask:'';
 modal(`<div class="miniLogo"><img src="logo.svg" width="64" alt=""></div><div class="eyeline">${games[i][0]} · ${cam?'Camera':i===2?'45 seconds':'Touch / keys'}</div>
 <h2 id="title">${title}</h2>${freeze?`<p>You cleared ${total} of 6 checks.</p><div class="scores"><div><b>You</b>${track(mask)}</div>${team?'<div><b>Partner</b>'+track(other)+'</div><div><b>Together</b>'+track(mask|other)+'</div>':''}</div>`:`<p>${i===2?'Five gentle cycles complete.':'You made it through the inbox.'} Take a moment to relax your shoulders.</p>`}
 ${freeze?btn('share',icon('share')+'Invite a friend','primary'):''}
 ${btn('replay','Play again',freeze?'secondary':'primary')}${btn('close','Back to breaks','textbtn')}`);
 $('[data-do=replay]').onclick=()=>start(i,!team)
}
function showQR(share=false){
 let code=share?shareCode:location.hash.slice(1);
 if(!/^[abc]([.]\d{5}-\d{1,2})?$/.test(code))code=mode;
 const root=lan || new URL('./',location.href).href, link=root+'#'+code;
 const offline=localPreview&&!lan;
 const wifi=location.protocol==='http:';
 const detail=share
   ? 'Send your six checks to a friend'+(wifi?' on the same Wi-Fi':'')+'. They can play later.'
   : (wifi?'手机与电脑连接同一 Wi-Fi，使用相机扫码打开。':'用手机相机扫码，直接打开当前方案。');
 modal('<h2 id="title">'+(share?'Cover for me?':'手机预览')+'</h2><p>'+detail+'</p>'+
 (offline?'<p>Local Wi-Fi address unavailable.</p>':'<img class="qrcode" alt="QR code">')+
 '<input id="address" readonly aria-label="Share link"><small>'+(share?'Only the round and score are shared.':'支持触屏试玩。摄像头为可选项，画面仅在设备上处理。')+'</small>'+btn('copy',share?'Copy challenge':'复制链接','primary')+(share?btn('back','Back to score','textbtn'):''));
 if(!offline){
  const qr=qrcode(0,'M');
  qr.addData(link);
  qr.make();
  $('.qrcode').src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(qr.createSvgTag(6,24));
 }
 $('#address').value=link;$('#address').onclick=e=>e.target.select();
 $('[data-do=copy]').onclick=async e=>{
  const text=share?'Can you cover for me? Six checks, 30 seconds. '+link:link;
  try{await navigator.clipboard.writeText(text)}catch{$('#address').select();if(!document.execCommand('copy')){e.target.textContent='Select and copy';return}}
  e.target.textContent=share?'Copied!':'已复制'
 }
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button[data-do]');if(!b)return;
 let a=b.dataset.do;
 if(a==='sound'){sound=!sound;beep();b.innerHTML=icon(sound?'sound':'mute');b.setAttribute('aria-pressed',String(sound));notify(sound?'Sound on':'Sound off')}
 if(a==='close'){stopGame();dlg.close()}
 if(a==='qr')showQR();
 if(a==='share'){
  const nodes=[...dlg.childNodes];showQR(true);$('[data-do=back]').onclick=()=>dlg.replaceChildren(...nodes)
 }
 if(a==='help'||a==='privacy')info(a);
 if(a==='random')start(Math.floor(Math.random()*4));
 if(a==='new')start(3,true);
 if(a.startsWith('play')){let i=+a.slice(-1);if(i===3&&mode!=='c'){location.hash='c'}else start(i)}
 if(a.startsWith('mood')){mood=+a.slice(-1);document.querySelectorAll('.mood').forEach((v,n)=>v.setAttribute('aria-pressed',String(n===mood)));$('#rec').innerHTML=recommend()}
});
dlg.oncancel=stopGame;dlg.onclick=e=>{if(e.target===dlg&&e.clientX!==0){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){stopGame();dlg.close()}}};
window.addEventListener('hashchange',route);window.addEventListener('pagehide',stopGame);route();
