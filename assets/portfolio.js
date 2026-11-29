/* =========================================================
   ملف إنجازي: يجمع أعمال الطالب من كل الدروس والمشاريع والاختبار
   ========================================================= */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const MODE=(window.SITE&&window.SITE.mode)||'guided';
const TITLES={1:'آداب التعامل مع الوالدين',2:'أغلى من الذهب',3:'الصداقة',4:'ثمرة القراءة',5:'أفضل النعم',6:'خير جليس',7:'بناء المستقبل في عصر الآلة',8:'حرفتك بين يديك',9:'مستقبل مصر في الزراعة',10:'مشروع الوحدة الأولى',11:'مشروع الوحدة الثانية',12:'مشروع الوحدة الثالثة',13:'رحلة القطار (الربط والمراجعة)',14:'الاختبار النهائي',15:'صحيفة رحلة التعلم المعكوس (النشاط الختامي)'};
const ICON={1:'👨‍👩‍👦',2:'🥈',3:'🤝',4:'🍎',5:'🧠',6:'📚',7:'🤖',8:'🛠️',9:'🌾'};
const STEPN={'warmup-vote':'تصويت التهيئة','video-stop':'وقفة الفيديو','video-done':'إنهاء الفيديو',box:'صندوق مراقبة الفهم',activity:'نشاط',exit:'التقويم الختامي',harvest:'ثمرة قراءتي',project:'المشروع',journey:'رحلة القطار',exam:'الاختبار النهائي','final-wall':'ما نشرناه على الجدار','final-news':'استخراج مهارات خبر','final-comment':'تعليقي على مجموعة أخرى'};
const SKIP=new Set(['final-role','final-vote','journey-agree','exam-start','activity-try','sos-open','explain-open','video-hint','wall-react','video-done']);

function summarize(d){ if(!d) return ''; if(typeof d!=='object') return String(d);
  if(d.answer!=null) return (d.q?'س: '+String(d.q).replace(/<[^>]+>/g,'')+' — ':'')+'ج: '+d.answer;
  if(d.answers) return d.answers.map(a=>typeof a==='string'?a:((a.q?a.q.slice(0,70)+'… ':'')+'← '+(a.a??'')+(a.ok===true?' ✔':a.ok===false?' ✖':''))).join('\n');
  if(d.text) return d.text;
  const parts=[];
  if(d.picks) d.picks.forEach(p=>p.value&&parts.push(String(p.label).replace(/<[^>]+>/g,'')+' '+p.value));
  if(d.fields) d.fields.forEach(f=>f.value&&parts.push(String(f.label).replace(/<[^>]+>/g,'')+': '+f.value));
  if(d.rows) d.rows.forEach(r=>parts.push(r.join(' | ')));
  if(d.after) parts.push(d.after);
  if(d.placed) parts.push(d.placed.map(p=>p.card+' ← '+(p.to||'')).join('، '));
  if(d.why) parts.push('التبرير: '+d.why);
  if(d.card) parts.push(d.card+(d.reason?' — '+d.reason:''));
  if(d.choice!=null&&d.label) parts.push(d.label);
  return parts.join('\n'); }
function files(d){ const f=(d&&d.files)||[]; if(!f.length) return ''; return `<span class="pf-files">📎 ${f.map(x=>({video:'فيديو',photo:'صورة',audio:'تسجيل'}[x.kind]||'ملف')).join('، ')}${f.some(x=>x.via==='whatsapp')?' (أُرسلت للباحثة)':''}</span>`; }

async function render(){
  const u=FLDB.user(); if(!u) return;
  const root=$('#pf'); root.innerHTML='<p class="muted center" style="padding:30px">⏳ جارٍ تجميع ملف إنجازك…</p>';
  let R=[]; try{ R=await FLDB.myResponses(); }catch(e){ R=[]; }
  const by={}; R.forEach(r=>{ if(SKIP.has(r.step)) return; (by[r.lesson]=by[r.lesson]||[]).push(r); });
  const hv={}; for(let i=1;i<=9;i++){ try{ const x=await FLDB.getHarvest(i); if(x&&x.text) hv[i]=x.text; }catch(e){} }
  const done={}; for(let i=1;i<=14;i++){ try{ const p=await FLDB.getProgress(i); done[i]=p||[]; }catch(e){ done[i]=[]; } }
  const lessonsDone=[1,2,3,4,5,6,7,8,9].filter(i=>(done[i]||[]).includes('harvest')||hv[i]).length;
  const evals=[]; for(let i=1;i<=9;i++){ const ex=(by[i]||[]).filter(r=>r.step==='exit'&&r.data&&r.data.score!=null).pop(); if(ex) evals.push(ex.data.score/(ex.data.of||5)); }
  const avg=evals.length?Math.round(evals.reduce((a,b)=>a+b,0)/evals.length*100):null;
  const exam=(by[14]||[]).filter(r=>r.step==='exam'&&r.data).pop();
  const nFiles=R.reduce((a,r)=>a+((r.data&&r.data.files)||[]).length,0);
  const notes=R.filter(r=>r.teacherNote).length;
  const tabs=[1,2,3,4,5,6,7,8,9,'more'];
  root.innerHTML=`
   <div class="pf-head">
     <div class="pf-id"><span class="pf-av">${esc((u.name||'?').trim()[0]||'?')}</span><div><h2>ملف إنجاز: ${esc(u.name||u.username||'')}</h2>
       <p>${MODE==='free'?'النمط الأول: الأنشطة الحرة':'النمط الثاني: الأنشطة الموجهة'}${u.group?' — المجموعة: '+esc(u.group):''}</p></div></div>
     <div class="pf-stats">
       <div class="pf-st"><b>${AR(lessonsDone)}/${AR(9)}</b><span>دروس مكتملة</span></div>
       <div class="pf-st"><b>${avg==null?'—':AR(avg)+'٪'}</b><span>متوسط التقويم</span></div>
       <div class="pf-st"><b>${exam&&exam.data.total?AR(exam.data.score)+'/'+AR(exam.data.total):'—'}</b><span>الاختبار النهائي</span></div>
       <div class="pf-st"><b>${AR(nFiles)}</b><span>ملفات أرسلتها</span></div>
       <div class="pf-st"><b>${AR(notes)}</b><span>تعليقات المعلمة</span></div>
     </div>
     <button class="b b-main b-sm pf-print">🖨️ طباعة / حفظ PDF</button>
   </div>
   <div class="pf-body">
     <div class="pf-tabs">${tabs.map((t,k)=>`<button data-t="${t}" class="${k?'':'on'}">${t==='more'?'🏆 المشاريع والختام':`<span>${ICON[t]}</span> ${AR(t)}. ${TITLES[t]}`}${t!=='more'&&((done[t]||[]).includes('harvest')||hv[t])?' ✅':''}</button>`).join('')}</div>
     <div class="pf-panels">${tabs.map((t,k)=>`<section class="pf-panel ${k?'':'on'}" data-t="${t}">${t==='more'?morePanel(by):lessonPanel(t,by[t]||[],hv[t])}</section>`).join('')}</div>
   </div>`;
  $$('.pf-tabs button',root).forEach(b=>b.onclick=()=>{ $$('.pf-tabs button',root).forEach(x=>x.classList.toggle('on',x===b)); $$('.pf-panel',root).forEach(p=>p.classList.toggle('on',p.dataset.t===b.dataset.t)); });
  $('.pf-print',root).onclick=()=>window.print(); fit();
}
function card(r,title){ const s=summarize(r.data);
  return `<div class="pf-card"><div class="pf-ch"><b>${title}</b><small>${new Date(r.at).toLocaleDateString('ar-EG')}</small></div>${s?`<p>${esc(s).replace(/\n/g,'<br>')}</p>`:''}${files(r.data)}
    ${r.teacherNote?`<div class="pf-note">👩‍🏫 <b>تعليق المعلمة:</b> ${esc(r.teacherNote)}</div>`:''}</div>`; }
function lessonPanel(n,list,harvest){
  const acts={}; list.filter(r=>r.step==='activity').forEach(r=>acts[r.data&&r.data.n||0]=r);
  const ex=list.filter(r=>r.step==='exit').pop();
  const others=list.filter(r=>['warmup-vote','box','video-stop'].includes(r.step));
  const actCards=Object.keys(acts).sort().map(k=>card(acts[k],`🧩 ${MODE==='free'?'نشاط حر':'نشاط موجّه'} ${AR(k)}: ${esc(acts[k].data.title||'')}`)).join('');
  if(!list.length&&!harvest) return `<div class="pf-empty">📭 لم تبدأ هذا الدرس بعد. <a href="lessons/Lesson${n}_aims.html">ابدأ الدرس ←</a></div>`;
  return `<div class="pf-grid">
    <div class="pf-col"><h3>🍎 ثمرة قراءتي</h3>${harvest?`<div class="pf-harvest">${esc(harvest)}</div>`:'<p class="muted">لم تكتب ثمرة قراءتك بعد.</p>'}
      <h3>📝 التقويم الختامي</h3>${ex&&ex.data&&ex.data.score!=null?`<div class="pf-score"><b>${AR(ex.data.score)} / ${AR(ex.data.of||5)}</b></div>`:'<p class="muted">لم تسلّم التقويم بعد.</p>'}
      ${others.length?`<h3>💡 مشاركاتي الأخرى</h3>${others.map(r=>card(r,STEPN[r.step]||r.step)).join('')}`:''}</div>
    <div class="pf-col"><h3>🧩 أنشطتي</h3>${actCards||'<p class="muted">لم تحفظ أي نشاط بعد.</p>'}</div></div>`;
}
function morePanel(by){
  const items=[10,11,12,13,15,14].map(n=>{ const l=(by[n]||[]); if(!l.length) return `<div class="pf-card"><div class="pf-ch"><b>${TITLES[n]}</b></div><p class="muted">لم يُنجز بعد.</p></div>`;
    return l.map(r=>card(r,TITLES[n]+' — '+(STEPN[r.step]||r.step))).join(''); }).join('');
  return `<div class="pf-more">${items}</div>`;
}
function fit(){ const m=document.querySelector('.pf-main'); if(!m) return; const top=m.getBoundingClientRect().top; m.style.height=Math.max(380,innerHeight-top-4)+'px'; }
addEventListener('resize',fit); setTimeout(fit,50);
(async function start(){
  if(!window.FLDB) return; await FLDB.ready();
  const t=setInterval(()=>{ if(FLDB.user()){ clearInterval(t); render(); } },300);
})();
})();
