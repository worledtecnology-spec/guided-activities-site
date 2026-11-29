/* رسالة الترحيب للطلاب (الصفحة الرئيسة) */
(function(){
'use strict';
const HTML=`
<div class="wl-card">
 <button class="wl-x" aria-label="إغلاق">✕</button>
 <div class="wl-hero"><span class="wl-owl">🦉</span><div><h2>أهلًا بكم يا أبطال الصف الثالث الإعدادي في عالم «القراءة التشاركية التفاعلية»!</h2>
 <p>يسعدني أن أرحب بكم في منصتكم الرقمية الخاصة، حيث نتحول معًا من قارئين تقليديين إلى باحثين، ومفكرين، ومبدعين يتشاركون المعرفة بمتعة وذكاء.</p></div></div>
 <h3>كيف سننطلق معًا في رحلتنا القرائية؟ (نظام التعلم المعكوس)</h3>
 <div class="wl-steps">
  <div class="wl-st s1"><b>🏠 في المنزل (قبل الحصة)</b><p>ستجد في انتظارك فيديو تفاعليًّا بصوتي يمهد لك الدرس بأسلوب شائق، تتخلله ثلاث وقفات ذكية للتفكير والاكتشاف. وتذكّر أن نظام المنصة مصمم لمساعدتك خطوة بخطوة؛ فلن تنتقل إلى مرحلة جديدة إلا بعد إتمام المرحلة السابقة بنجاح.</p></div>
  <div class="wl-st s2"><b>🤝 أثناء التفاعل والأنشطة</b><p>ستخوض مع مجموعتك تحديات ممتعة ما بين الأنشطة الموجهة والأنشطة الحرة؛ ستفتح «صندوق كشف اللغز» لمراقبة فهمك، وتستخدم «مصفاة الوعي»، وتستعين بـ«المكتبة الرقمية»، و«المساعد الذكي»، وأكواد «QR» الإثرائية.</p></div>
  <div class="wl-st s3"><b>🍎 في نهاية كل محطة</b><p>لا تنسَ أن تقطف ثمرة تعلمك وتعلّقها بيدك على «شجرة ثمرة القراءة» الثابتة في منصتنا، وتشارك زملاءك بالتصويت الإيجابي والتعليقات البناءة.</p></div>
 </div>
 <div class="wl-calm"><b>💚 رسالة طمأنة لك يا بطل:</b> المنصة مصممة لتكون سهلة وممتعة؛ فإذا واجهتك أي صعوبة تقنية أو ضعف في الإنترنت، يمكنك تحميل الصور والملخصات على جهازك، أو الضغط على «كارت المساعدة»، أو التواصل معي مباشرة عبر (واتساب / ماسنجر) في أي وقت دون أي حرج.</div>
 <div class="wl-go"><a class="btn" href="content.html">هيا بنا نبدأ المغامرة! 🚀</a><a class="b b-ghost" href="instructions.html">📘 دليل المتعلم</a></div>
</div>`;
function open(){ let m=document.querySelector('.wl-modal'); if(!m){ m=document.createElement('div'); m.className='wl-modal'; m.innerHTML=HTML; document.body.appendChild(m);
  m.addEventListener('click',e=>{ if(e.target===m||e.target.closest('.wl-x')) m.classList.remove('on'); }); }
  requestAnimationFrame(()=>m.classList.add('on')); }
window.FLWelcome=open;
document.addEventListener('click',e=>{ if(e.target.closest('.wl-open')){ e.preventDefault(); open(); } });
(async function(){ if(!window.FLDB) return; await FLDB.ready();
  const t=setInterval(()=>{ const u=FLDB.user(); if(!u) return; clearInterval(t);
    if(u.role==='admin') return; const k='fl_welcome_'+u.uid; try{ if(!localStorage.getItem(k)){ localStorage.setItem(k,'1'); setTimeout(open,400); } }catch(e){} },300); })();
})();
