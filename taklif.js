// Zakovat: animatsion taklifnoma (Oltin teleshou). Sahifadagi Telegram tugmasi yoniga o'zi qo'shiladi.
(()=>{
const FN='https://tdqxrkbvizgwkmooixgt.supabase.co/functions/v1/taklif',$=i=>document.getElementById(i);
const css=document.createElement('style');css.textContent=`#tk{position:fixed;inset:0;z-index:100;overflow:auto;background:#050b18f5;color:#fff;font:600 15px Arial;text-align:center}#tk>div{max-width:520px;margin:auto;padding:12px}#tk canvas{width:100%;max-width:400px;border-radius:18px;border:2px solid #d3a83a}#tk input,#tk select,#tk button,.tkb{font:inherit;margin:3px;padding:10px 12px;border-radius:12px;border:1px solid #3d5a80;background:#10213d;color:#fff;cursor:pointer}#tk input,#tk select{width:calc(50% - 10px);box-sizing:border-box}#k_fmt{display:flex;gap:6px}#k_fmt button{flex:1}#k_fmt small{display:block;font-weight:400;opacity:.75;font-size:11px}#tk #k_fmt .on,#tk .go,.tkb{background:linear-gradient(#f8e08f,#d3a83a);color:#2b1b00;border:0;font-weight:900}`;document.head.append(css);
const link=()=>location.pathname.endsWith('havolalarim.html')?R.u:location.origin+location.pathname+'?code='+code;
let qr,raf,t0,dest,ac;
const val=i=>$(i).value.trim();
const MONTHS='yanvar,fevral,mart,aprel,may,iyun,iyul,avgust,sentabr,oktabr,noyabr,dekabr'.split(',');
const when=()=>{const v=$('k_time').value;if(!v)return'';const d=new Date(v),z=n=>String(n).padStart(2,'0');return `${d.getDate()}-${MONTHS[d.getMonth()]}, ${z(d.getHours())}:${z(d.getMinutes())}`};
const caption=()=>['🔥 ONLINE ZAKOVAT!',[val('k_cls'),val('k_sub')].filter(Boolean).join(' · ')&&'📚 '+[val('k_cls'),val('k_sub')].filter(Boolean).join(' · '),val('k_test')&&'🎯 '+val('k_test'),when()&&'⏰ '+when(),'👉 '+link(),'Kel, bilimingni sina!'].filter(Boolean).join('\n');
function frame(x,t){
 const W=720,ease=k=>1-Math.pow(1-Math.min(1,Math.max(0,k)),3),g=x.createRadialGradient(360,250,40,360,360,560);g.addColorStop(0,'#3a2a6e');g.addColorStop(1,'#050b18');x.fillStyle=g;x.fillRect(0,0,W,W);
 for(let i=0;i<70;i++){x.globalAlpha=.3+.7*Math.abs(Math.sin(t*2+i));x.fillStyle='#fff';x.fillRect((i*137)%W,(i*91+t*12)%W,2.5,2.5)}x.globalAlpha=1;x.textAlign='center';
 const txt=(s,y,size,col,dx=0)=>{x.font=`900 ${size}px Arial`;x.fillStyle=col;x.fillText(s,360+dx,y,660)};
 const s=Math.min(3,t/2|0),k=ease((t-s*2)/.7),slide=(1-k)*700;
 if(s==0){x.save();x.translate(360,270);x.scale(k,k);x.rotate(t*3);const col=['#e5484d','#f5a524','#30a46c','#3e63dd'];for(let i=0;i<12;i++){x.beginPath();x.moveTo(0,0);x.arc(0,0,190,i*Math.PI/6,(i+1)*Math.PI/6);x.fillStyle=col[i%4];x.fill()}x.lineWidth=18;x.strokeStyle='#f0c75e';x.beginPath();x.arc(0,0,194,0,7);x.stroke();x.restore();
  txt('ONLINE',540,70,'#fff',-slide);txt('ZAKOVAT!',630,100,'#ffe08a',slide)}
 if(s==1){txt('📚',200,110,'#fff');txt([val('k_cls'),val('k_sub')].filter(Boolean).join(' · ')||'Bilimlar bellashuvi',340,58,'#fff',-slide);x.fillStyle='#f0c75e';x.fillRect(360-240*k,385,480*k,8);txt(val('k_test')||'Zakovat Show',480,52,'#ffe08a',slide)}
 if(s==2){x.save();x.translate(360,220);x.scale(1+.06*Math.sin(t*12),1+.06*Math.sin(t*12));txt('⏰',50,150,'#fff',-360);x.restore();txt('O‘YIN VAQTI',400,44,'#9fd4ff',slide);txt(when()||'Hozir qo‘shiling!',500,54,'#ffe08a',-slide)}
 if(s==3){txt('Skanerlang yoki havolani bosing',80,32,'#fff');x.fillStyle='#fff';x.fillRect(180,110,360,360);if(qr)x.drawImage(qr,200,130,320,320);if(/code=(\d{6})/.test(link()))txt('Kod: '+RegExp.$1,540,54,'#ffe08a');txt('Kel, bilimingni sina!',630,52,'#fff',slide)
  for(let i=0;i<50;i++){const cx=(i*149)%W,cy=((t-6)*260+i*53)%W;if(cx>165&&cx<545&&cy>95&&cy<485)continue;x.fillStyle=`hsl(${i*47},90%,62%)`;x.fillRect(cx,cy,9,16)}}
}
function loop(){const c=$('k_cv');if(!c)return;frame(c.getContext('2d'),((performance.now()-t0)/1000)%8);raf=requestAnimationFrame(loop)}
function music(){ac=ac||new AudioContext();ac.resume();dest=ac.createMediaStreamDestination();
 [392,523,659,784,659,784,880,1047,523,659,784,1047,784,988,1175,1568].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.48;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.45);o.connect(g).connect(dest);o.start(t);o.stop(t+.5)})}
const MIME=()=>['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m));
// MP4 yozib bo'lmaydigan brauzerda afisha rasmi beriladi
async function make(){
 const c=$('k_cv'),type=MIME(),gif=fmt=='gif';
 if(!type||fmt=='photo'){cancelAnimationFrame(raf);frame(c.getContext('2d'),7.5);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));loop();return new File([b],'taklifnoma.jpg',{type:'image/jpeg'})}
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
 <input id="k_cls" placeholder="Sinf" maxlength="20"><input id="k_sub" placeholder="Fan" maxlength="30"><input id="k_test" placeholder="Test nomi" maxlength="60"><input id="k_time" type="datetime-local" aria-label="O‘yin vaqti">
 <div><select id="k_grp"><option value="">Guruhlar yuklanmoqda…</option></select><button id="k_link">➕ Guruh ulash</button></div>
 <div id="k_fmt"><button data-f="video" class="on">🎬 Video<small>musiqali</small></button><button data-f="gif">🎞 GIF<small>ovozsiz, yengil</small></button><button data-f="photo">🖼 Rasm<small>eng yengil</small></button></div><div id="k_how"></div><button class="go" id="k_send">🚀 Guruhga yuborish</button><button id="k_share">📱 O‘zim ulashaman</button><p id="k_st"></p></div>`;
 document.body.append(d);$('k_cls').value=p[1]||'';$('k_sub').value=p[2]||'';$('k_test').value=p[3]||(src==='Zakovat Shtab'?'':src);
 const h=document.createElement('div');new QRCode(h,{text:link(),width:320,height:320});qr=h.querySelector('canvas');t0=performance.now();loop();groups();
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
