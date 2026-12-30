// Zakovat: animatsion taklifnoma (Oltin teleshou). Sahifadagi Telegram tugmasi yoniga o'zi qo'shiladi.
(()=>{
const FN='https://tdqxrkbvizgwkmooixgt.supabase.co/functions/v1/taklif',$=i=>document.getElementById(i);
const css=document.createElement('style');css.textContent=`#tk{position:fixed;inset:0;z-index:100;overflow:auto;background:#050b18f5;color:#fff;font:600 15px Arial;text-align:center}#tk>div{max-width:520px;margin:auto;padding:12px}#tk canvas{width:100%;max-width:400px;border-radius:18px;border:2px solid #d3a83a}#tk input,#tk select,#tk button,.tkb{font:inherit;margin:3px;padding:10px 12px;border-radius:12px;border:1px solid #3d5a80;background:#10213d;color:#fff;cursor:pointer}#tk input,#tk select{width:calc(50% - 10px);box-sizing:border-box}#k_fmt{display:flex;gap:6px}#k_fmt button{flex:1}#k_fmt small{display:block;font-weight:400;opacity:.75;font-size:11px}#tk #k_fmt .on,#tk .go,.tkb{background:linear-gradient(#f8e08f,#d3a83a);color:#2b1b00;border:0;font-weight:900}`;document.head.append(css);
const link=()=>location.pathname.endsWith('havolalarim.html')?R.u:location.origin+location.pathname+'?code='+code;
let qr,raf,t0,dest,ac;
const val=i=>$(i).value.trim();
const MONTHS='yanvar,fevral,mart,aprel,may,iyun,iyul,avgust,sentabr,oktabr,noyabr,dekabr'.split(',');
const when=()=>{const v=$('k_time').value;if(!v)return'';const d=new Date(v),z=n=>String(n).padStart(2,'0');return `${d.getDate()}-${MONTHS[d.getMonth()]}, ${z(d.getHours())}:${z(d.getMinutes())}`};
const caption=()=>['🔥 ONLINE ZAKOVAT!',[val('k_cls'),val('k_sub')].filter(Boolean).join(' · ')&&'📚 '+[val('k_cls'),val('k_sub')].filter(Boolean).join(' · '),val('k_test')&&'🎯 '+val('k_test'),when()&&'⏰ '+when(),'👉 '+link(),'Keling, bilimingizni sinang!'].filter(Boolean).join('\n');
// ---------- sirli savol: tanlangan testdan tasodifiy ----------
let mys='',pool=[],lib=[];
const rpc_=async(f,a)=>{const r=await sb.rpc(f,a);if(r.error)throw r.error;return r.data};
const reroll=()=>{const o=pool.filter(q=>q!=mys);mys=(o.length?o:pool)[Math.random()*(o.length||pool.length)|0]||'';$('k_q').textContent=mys?'❓ '+mys:'Sirli savol yo‘q (testni tanlang)'};
async function pickTest(i){const t=lib[i];pool=[];if(t){$('k_cls').value=t.c;$('k_sub').value=t.s;$('k_test').value=t.t;
  try{const d=await rpc_('lib_get_test',{p_cls:t.c,p_sub:t.s,p_test:t.t});pool=(d.questions||[]).filter(q=>!/data-zq|zq[a-z]-data|\\\(|\$|<img|<math/.test(q.question)).map(q=>new DOMParser().parseFromString(q.question,'text/html').body.textContent.replace(/\s+/g,' ').trim()).filter(s=>s.length>8&&s.length<=150)}catch(e){say(e.message)}}mys='';reroll()}
async function loadTests(title){try{lib=(await rpc_('lib_index')).tests||[];$('k_pick').innerHTML='<option value="">📚 Testni tanlang (sirli savol uchun)</option>'+lib.map((t,i)=>`<option value="${i}">${[t.c,t.s,t.t].join(' · ').replace(/</g,'')}</option>`).join('');
  const i=lib.findIndex(t=>title&&title.includes(t.t));if(i>=0){$('k_pick').value=i;await pickTest(i)}}catch(e){say(e.message)}}
// ---------- kadrlar ----------
const out=k=>1-Math.pow(1-Math.min(1,Math.max(0,k)),3),back=k=>{k=Math.min(1,Math.max(0,k))-1;return 1+k*k*(2.7*k+1.7)};
function text(x,s,y,size,col,sc=1,w=640){if(sc<=0)return;x.save();x.translate(360,y);x.scale(sc,sc);x.font=`900 ${size}px Arial`;x.textAlign='center';
 while(x.measureText(s).width>w&&size>22)x.font=`900 ${size-=2}px Arial`;x.lineJoin='round';x.lineWidth=size/7;x.strokeStyle='#14082e';x.strokeText(s,0,0);x.fillStyle=col;x.fillText(s,0,0);x.restore()}
const gold=(x,a,b)=>{const g=x.createLinearGradient(a,a,b,b);g.addColorStop(0,'#fff6c4');g.addColorStop(.45,'#c98f12');g.addColorStop(.7,'#ffe27a');g.addColorStop(1,'#8a5c06');return g};
function wheel(x,cx,cy,R,t,rot){
 x.save();x.translate(cx,cy);
 x.shadowColor='#ffd84d';x.shadowBlur=45;x.fillStyle=gold(x,-R,R);x.beginPath();x.arc(0,0,R,0,7);x.fill();x.shadowBlur=0;
 x.fillStyle='#1a0f38';x.beginPath();x.arc(0,0,R*.86,0,7);x.fill();
 const col=['#ff4d63','#ffb020','#22b573','#12b5cb','#4f6bff','#a259e6'],n=12,a=Math.PI*2/n;
 x.save();x.rotate(rot);for(let i=0;i<n;i++){x.beginPath();x.moveTo(0,0);x.arc(0,0,R*.83,i*a,(i+1)*a);x.closePath();x.fillStyle=col[i%6];x.fill();x.strokeStyle=gold(x,-R,R);x.lineWidth=4;x.stroke();
  x.save();x.rotate(i*a+a/2);x.fillStyle='#fff';x.font=`900 ${R*.13}px Arial`;x.textAlign='center';x.fillText(i+1,R*.64,R*.045);x.beginPath();x.arc(R*.79,0,R*.016,0,7);x.fill();x.restore()}x.restore();
 const sh=x.createRadialGradient(-R*.3,-R*.35,R*.05,0,0,R*.83);sh.addColorStop(0,'#ffffff55');sh.addColorStop(.45,'#ffffff00');sh.addColorStop(1,'#00000066');x.fillStyle=sh;x.beginPath();x.arc(0,0,R*.83,0,7);x.fill();
 for(let i=0;i<24;i++){const on=(i+(t*7|0))%3==0,p=i*Math.PI/12;x.shadowColor='#fff3a0';x.shadowBlur=on?22:0;x.fillStyle=on?'#fffbe0':'#9a7420';x.beginPath();x.arc(Math.cos(p)*R*.93,Math.sin(p)*R*.93,R*.028,0,7);x.fill()}x.shadowBlur=0;
 x.fillStyle=gold(x,-R*.25,R*.25);x.beginPath();x.arc(0,0,R*.24,0,7);x.fill();x.fillStyle='#1a0f38';x.beginPath();x.arc(0,0,R*.18,0,7);x.fill();x.fillStyle='#ffe27a';x.font=`italic 900 ${R*.23}px Georgia`;x.textAlign='center';x.fillText('Z',0,R*.08);
 x.translate(0,-R*.99);x.rotate(-Math.abs(Math.sin(rot*6))*.28);x.fillStyle=gold(x,-30,30);x.strokeStyle='#1a0f38';x.lineWidth=4;x.beginPath();x.moveTo(-R*.11,-R*.08);x.lineTo(R*.11,-R*.08);x.lineTo(0,R*.21);x.closePath();x.fill();x.stroke();x.restore();
}
function lines(x,s,max){x.font='900 42px Arial';const r=[''];for(const w of s.split(' ')){const n=r[r.length-1]+' '+w;if(x.measureText(n).width>max&&r[r.length-1])r.push(w);else r[r.length-1]=n.trim()}return r.slice(0,6)}
function frame(x,t){
 const g=x.createRadialGradient(360,300,30,360,360,600);g.addColorStop(0,'#4a2a8a');g.addColorStop(.55,'#1c1150');g.addColorStop(1,'#070418');x.fillStyle=g;x.fillRect(0,0,720,720);
 x.save();x.translate(360,330);x.rotate(t*.25);x.fillStyle='#ffd84d12';for(let i=0;i<14;i++){x.rotate(Math.PI/7);x.beginPath();x.moveTo(0,0);x.lineTo(620,-55);x.lineTo(620,55);x.fill()}x.restore();
 for(let i=0;i<60;i++){x.globalAlpha=Math.abs(Math.sin(t*3+i));x.fillStyle='#fff';x.fillRect((i*137)%720,(i*97)%640,3,3)}x.globalAlpha=1;
 const s=t<1?0:t<2.8?(mys?1:0):t<4.6?2:t<6?3:4;
 if(s==0){const z=1+.3*(1-out(t/.35));text(x,'BILIMINGIZGA',250,86,'#fff',z);text(x,'ISHONASIZMI?',370,86,'#ffd84d',z);text(x,'⚡ ONLINE ZAKOVAT ⚡',480,36,'#9fe0ff')}
 if(s==1){const k=t-1;text(x,'🔒 SIRLI SAVOL',100,46,'#ffd84d',back(k/.4));const L=lines(x,mys,560),h=L.length*54+60,y=360-h/2;
  x.fillStyle='#fffdf4';x.strokeStyle=gold(x,0,720);x.lineWidth=8;x.beginPath();x.roundRect(40,y,640,h,30);x.fill();x.stroke();
  x.fillStyle='#1b1440';x.font='900 42px Arial';x.textAlign='center';const shown=Math.floor(out(k/1)*mys.length);let c=0;L.forEach((l,i)=>{x.fillText(l.slice(0,Math.max(0,shown-c)),360,y+68+i*54);c+=l.length+1});
  if(k>1)text(x,'Javobini bilasizmi? 🤔',600,42,'#fff',back((k-1)/.35)*(1+.05*Math.sin(t*16)))}
 if(s==2){const k=t-2.8;wheel(x,360,285,235*back(k/.5),t,11*out(k/1.8));text(x,'ONLINE ZAKOVAT',600,66,'#ffe27a',back((k-.35)/.4));if(k<.25){x.fillStyle=`rgba(255,255,255,${1-k*4})`;x.fillRect(0,0,720,720)}}
 if(s==3){const k=t-4.6,dx=(1-back(k/.45))*720;x.save();x.translate(dx,0);x.fillStyle=gold(x,60,660);x.beginPath();x.roundRect(50,90,620,490,34);x.fill();x.fillStyle='#160d36';x.beginPath();x.roundRect(64,104,592,462,26);x.fill();
  x.fillStyle='#070418';for(const px of [64,656]){x.beginPath();x.arc(px,400,24,0,7);x.fill()}x.setLineDash([12,10]);x.strokeStyle='#ffd84d';x.lineWidth=3;x.beginPath();x.moveTo(96,400);x.lineTo(624,400);x.stroke();x.setLineDash([]);
  text(x,'🎟 TAKLIF CHIPTASI',165,34,'#9fe0ff');text(x,[val('k_cls'),val('k_sub')].filter(Boolean).join(' · ')||'Barcha bilimdonlar',255,56,'#fff',1,550);text(x,val('k_test')||'Zakovat Show',345,48,'#ffd84d',1,550);text(x,'⏰ '+(when()||'Hozir qo‘shiling'),480,46,'#fff',1+.04*Math.sin(t*14),550);x.restore()}
 if(s==4){const k=t-6;text(x,'SKANERLANG YOKI HAVOLANI BOSING',62,34,'#fff');x.shadowColor='#ffd84d';x.shadowBlur=30+15*Math.sin(t*10);x.fillStyle='#fff';x.beginPath();x.roundRect(195,88,330,330,24);x.fill();x.shadowBlur=0;if(qr)x.drawImage(qr,210,103,300,300);
  const m=/code=(\d{6})/.exec(link());if(m)text(x,'KOD: '+m[1],478,48,'#ffd84d');
  if(k<1.2)text(x,String(3-Math.floor(k/.4)),590,110,'#ff7b8a',1.6-.6*out((k%.4)/.3));else{text(x,'QO‘SHILING! 🚀',580,90,'#7dffa8',back((k-1.2)/.3))
   for(let i=0;i<60;i++){const px=(i*149)%720,py=((k-1.2)*420+i*61)%640;if(px>185&&px<535&&py<430)continue;x.fillStyle=`hsl(${i*47},95%,62%)`;x.save();x.translate(px,py);x.rotate(t*6+i);x.fillRect(-5,-8,10,16);x.restore()}}}
 // pastdagi doimiy tasma
 x.fillStyle=gold(x,0,720);x.fillRect(0,646,720,74);x.fillStyle='#1b1440';x.textAlign='center';x.font='900 32px Arial';x.fillText(['📅 '+(when()||'Bugun'),val('k_sub')||'Zakovat'].join('  •  '),360,694,680);
}
function loop(){const c=$('k_cv');if(!c)return;frame(c.getContext('2d'),((performance.now()-t0)/1000)%8);raf=requestAnimationFrame(loop)}
function music(){ac=ac||new AudioContext();ac.resume();dest=ac.createMediaStreamDestination();const t0=ac.currentTime;
 const tone=(f,at,d,type='triangle',v=.22,to)=>{const o=ac.createOscillator(),g=ac.createGain(),t=t0+at;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(dest);o.start(t);o.stop(t+d)};
 const boom=at=>tone(160,at,.7,'sine',.7,38);
 boom(0);tone(220,0,.5,'sawtooth',.12);
 for(const b of [1,1.55,2.1,2.45]){tone(70,b,.18,'sine',.6);tone(62,b+.16,.18,'sine',.45)}
 boom(2.8);tone(200,2.8,1,'sawtooth',.07,1600);for(let i=0,at=2.9;at<4.5;i++){tone(1200,at,.03,'square',.08);at+=.05+i*.006}
 [523,659,784,1047,988,784,1047,1319].forEach((f,i)=>tone(f,4.6+i*.17,.3));
 [6,6.4,6.8].forEach(at=>{tone(880,at,.2,'square',.14);tone(90,at,.2,'sine',.5)});
 boom(7.2);[523,659,784,1047].forEach(f=>tone(f,7.2,.8,'triangle',.18));
}
const MIME=()=>['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m));
// MP4 yozib bo'lmaydigan brauzerda afisha rasmi beriladi
async function make(){
 const c=$('k_cv'),type=MIME(),gif=fmt=='gif';
 if(!type||fmt=='photo'){cancelAnimationFrame(raf);frame(c.getContext('2d'),7.9);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));loop();return new File([b],'taklifnoma.jpg',{type:'image/jpeg'})}
 const st=c.captureStream(gif?20:30);if(!gif){music();dest.stream.getAudioTracks().forEach(a=>st.addTrack(a))}
 const rec=new MediaRecorder(st,{mimeType:type,videoBitsPerSecond:gif?900000:2500000}),parts=[];rec.ondataavailable=e=>parts.push(e.data);
 t0=performance.now();rec.start();for(let i=8;i>0;i--){say(`🎬 Video tayyorlanmoqda… ${i}. Oynani yopmang.`);await new Promise(r=>setTimeout(r,1000))}
 await new Promise(r=>{rec.onstop=r;rec.stop()});return new File([new Blob(parts,{type:'video/mp4'})],'taklifnoma.mp4',{type:'video/mp4'});
}
let fmt='video';
const mb=f=>(f.size/1048576).toFixed(1)+' MB';
const say=t=>{$('k_st').textContent=t};
async function call(body){const s=(await sb.auth.getSession()).data.session;if(!s)throw new Error('Avval platformaga kiring');
 const r=await fetch(FN,{method:'POST',headers:{Authorization:'Bearer '+s.access_token},body}),j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Server funksiyasi topilmadi ('+r.status+')');return j}
const form=o=>{const f=new FormData();for(const k in o)f.append(k,o[k]);return f};
async function groups(){try{const j=await call(form({action:'groups'}));$('k_grp').innerHTML=j.groups.length?j.groups.map(g=>`<option value="${g.chat_id}">${g.title.replace(/</g,'')}</option>`).join(''):'<option value="">Guruh ulanmagan</option>'}catch(e){say(e.message)}}
function open_(){
 const title=(window.document.querySelector('#m h1')?.textContent||'').replace('🧠','').trim();
 let src='';try{src=R.x.title}catch(e){src=title}
 const p=/^([^,·]+)[,·]\s*([^:·]+)[:·]\s*(.+)$/.exec(src)||[];
 const d=document.createElement('div');d.id='tk';d.innerHTML=`<div><button id="k_x">✖ Yopish</button><h2>📣 Taklifnoma</h2><canvas id="k_cv" width="720" height="720"></canvas><br>
 <select id="k_pick" style="width:100%"><option value="">Testlar yuklanmoqda…</option></select><p id="k_q"></p><button id="k_new">🎲 Boshqa savol</button><br>
 <input id="k_cls" placeholder="Sinf" maxlength="20"><input id="k_sub" placeholder="Fan" maxlength="30"><input id="k_test" placeholder="Test nomi" maxlength="60"><input id="k_time" type="datetime-local" aria-label="O‘yin vaqti">
 <div><select id="k_grp"><option value="">Guruhlar yuklanmoqda…</option></select><button id="k_link">➕ Guruh ulash</button></div>
 <div id="k_fmt"><button data-f="video" class="on">🎬 Video<small>musiqali</small></button><button data-f="gif">🎞 GIF<small>ovozsiz, yengil</small></button><button data-f="photo">🖼 Rasm<small>eng yengil</small></button></div><div id="k_how"></div><button class="go" id="k_send">🚀 Guruhga yuborish</button><button id="k_share">📱 O‘zim ulashaman</button><p id="k_st"></p></div>`;
 document.body.append(d);$('k_cls').value=p[1]||'';$('k_sub').value=p[2]||'';$('k_test').value=p[3]||(src==='Zakovat Shtab'?'':src);
 const h=document.createElement('div');new QRCode(h,{text:link(),width:320,height:320});qr=h.querySelector('canvas');t0=performance.now();mys='';pool=[];loop();groups();
 $('k_pick').onchange=e=>pickTest(e.target.value);$('k_new').onclick=()=>{reroll();ready=null;t0=performance.now()-1000};loadTests(src);
 $('k_x').onclick=()=>{cancelAnimationFrame(raf);d.remove()};
 $('k_link').onclick=async()=>{try{const j=await call(form({action:'code'}));
   $('k_how').innerHTML=`<p>1) @zakovatshow_uz_bot ni guruhga qo‘shing.<br>2) Guruhga shu xabarni yuboring:<br><b>/ulash@zakovatshow_uz_bot ${j.code}</b><br>3) <button id="k_chk">✔ Tekshirish</button></p>`;
   $('k_chk').onclick=async()=>{try{const r=await call(form({action:'link'}));say('✅ Ulandi: '+r.title);$('k_how').innerHTML='';groups()}catch(e){say(e.message)}}}catch(e){say(e.message)}};
 fmt='video';let ready;
 d.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{fmt=b.dataset.f;d.querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('on',x==b));ready=null;$('k_share').textContent='📱 O‘zim ulashaman';say(fmt!='photo'&&!MIME()?'Bu brauzer video yoza olmaydi, rasm yuboriladi.':'')});
 $('k_send').onclick=async e=>{if(!val('k_grp'))return say('Avval guruh ulang');const b=e.target;b.disabled=true;
  try{const file=await make();say(`📤 Yuborilmoqda (${mb(file)})…`);await call(form({action:'send',chat:val('k_grp'),caption:caption(),url:link(),kind:fmt,file}));say(`✅ Guruhga yuborildi (${mb(file)})`)}catch(x){say(x.message)}b.disabled=false};
 $('k_share').onclick=async e=>{const b=e.target;b.disabled=true;
  try{if(!ready){ready=await make();b.textContent='📤 Ulashish';say('Tayyor. Tugmani yana bir bosing.')}
   else if(navigator.canShare?.({files:[ready]}))await navigator.share({files:[ready],text:caption()});
   else{const a=document.createElement('a');a.href=URL.createObjectURL(ready);a.download=ready.name;a.click();await navigator.clipboard.writeText(caption());say('Fayl yuklandi, matn nusxalandi. Ikkalasini guruhga qo‘ying.')}}catch(x){if(x.name!='AbortError')say(x.message)}b.disabled=false};
}
new MutationObserver(()=>{const tg=document.querySelector('#tg,#d [data-a=tg]');if(tg&&!tg.parentElement.querySelector('.tkb')){const b=document.createElement('button');b.type='button';b.className='tkb';b.textContent='📣 Taklifnoma';b.onclick=()=>{document.getElementById('d')?.close?.();open_()};tg.after(b)}}).observe(document.body,{childList:true,subtree:true});
})();
