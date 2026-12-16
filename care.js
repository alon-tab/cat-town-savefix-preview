'use strict';
window.CTCARE = function(A){
  const PAL=[['mint','מנטה'],['honey','דבש'],['sage','מרווה'],['sky','תכלת'],['lilac','לילך'],['rose','ורוד']];
  const RARE=[['gold','זהב'],['tiger','נמרי']];
  const NAME={}; for (const [k,n] of PAL.concat(RARE)) NAME[k]=n;
  const ORIG={ catbed:'#e36a54', toys:'#dfa851', wand:'#58add7', post:'#e1bd82', tree:'#c98abf', tower:'#e36a54', rug:'#de6a44', sofa:'#ce6035', armchair:'#8492a0', bed:'#87adb8', closet:'#d08b46', lamp:'#f2dcae', nightstand:'#c98a52', fridge2:'#e3e8e6', kitchen2:'#6f8f84' };
  const $=id=>document.getElementById(id), C=A.coinHTML;
  const PICK=1.2, REC_BASE=0.10, REC_BONUS=0.40, FIX=0.5, PAINT_FEE=0.15;
  const price={ pick:k=>Math.ceil(A.CATALOG[k].cost*PICK), fix:f=>Math.ceil(A.CATALOG[f.type].cost*FIX),
    rec:f=>Math.max(1,Math.round(A.CATALOG[f.type].cost*(REC_BASE+REC_BONUS*A.dur(f)/100))), paint:f=>Math.max(3,Math.round(A.CATALOG[f.type].cost*PAINT_FEE)) };
  const swCss=k=> k==='tiger' ? 'repeating-linear-gradient(115deg,#f09a3e 0 5px,#e07b22 5px 8px,#3b2414 8px 11px)'
    : k==='gold' ? 'linear-gradient(135deg,#fff1a8,#e0b03a 45%,#a8781c 80%,#f3d072)' : (A.PALX[k]||k);
  const st=document.createElement('style'); st.textContent=`
.item .sw{position:absolute;top:7px;left:7px;width:16px;height:16px;border-radius:50%;box-shadow:inset 0 0 0 1.5px rgba(74,59,48,.35),0 1px 2px rgba(74,59,48,.25)}
.item{position:relative}
.item .pal{position:absolute;top:4px;right:4px;border:1px solid var(--line);background:#fffaf0;border-radius:999px;font-size:13px;line-height:1;padding:4px 6px;cursor:pointer}
.item .rare{position:absolute;top:6px;left:26px;font-size:10px;font-weight:700;color:#8a5a00;background:linear-gradient(135deg,#fff1a8,#f3d072);border-radius:999px;padding:1px 6px;box-shadow:0 1px 2px rgba(74,59,48,.2)}
#palSheet{position:fixed;inset:0;z-index:40;display:flex;align-items:flex-end;justify-content:center;background:rgba(58,44,34,.32);animation:palFade .18s ease-out}
#palSheet.hide{display:none}
#palSheet .box{width:min(440px,100%);background:var(--card,#fffaf0);border-radius:22px 22px 0 0;padding:14px 14px 18px;box-shadow:0 -6px 24px rgba(74,59,48,.25);animation:palUp .22s ease-out}
#palSheet h3{margin:2px 4px 2px;font-size:17px;display:flex;align-items:center;gap:8px}
#palSheet h3 .x{margin-inline-start:auto;border:0;background:none;font-size:18px;cursor:pointer}
#palSheet p{margin:0 4px 10px;font-size:12.5px;opacity:.75}
#palSheet .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
#palSheet .sw2{display:flex;flex-direction:column;align-items:center;gap:4px;border:1.5px solid var(--line,#e6d6bf);background:#fff;border-radius:16px;padding:8px 4px 6px;font:inherit;font-size:12px;cursor:pointer;color:inherit}
#palSheet .sw2 .dot{display:block;width:34px;height:34px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(74,59,48,.28),0 2px 4px rgba(74,59,48,.18)}
#palSheet .sw2 b{font-weight:700}
#palSheet .sw2 small{display:flex;align-items:center;gap:3px;font-size:11.5px}
#palSheet .sw2.today{border-color:#5f9a80;background:#f2fbf5}
#palSheet .sw2.today em{font-style:normal;font-size:10px;color:#2e7d5b;font-weight:700}
#palSheet .sw2.cur{opacity:.55;cursor:default}
#palSheet .sw2.poor small{color:#b5523a}
@keyframes palFade{from{opacity:0}} @keyframes palUp{from{transform:translateY(40px)}}
.recFx{position:fixed;z-index:31;pointer-events:none;font-size:34px;margin:-22px 0 0 -22px;animation:recSpin .95s cubic-bezier(.3,1.4,.6,1) forwards}
@keyframes recSpin{0%{transform:scale(.2) rotate(-120deg);opacity:0}35%{transform:scale(1.25) rotate(0);opacity:1}100%{transform:scale(.9) rotate(200deg) translateY(-14px);opacity:0}}
.plusFx{position:fixed;z-index:31;pointer-events:none;font-weight:800;font-size:18px;color:#a8781c;text-shadow:0 1px 0 #fff,0 0 6px #fff;transform:translate(-50%,-50%);animation:plusUp 1.3s ease-out forwards}
@keyframes plusUp{0%{opacity:0;transform:translate(-50%,-30%) scale(.7)}20%{opacity:1;transform:translate(-50%,-70%) scale(1.1)}100%{opacity:0;transform:translate(-50%,-260%) scale(1)}}
.sparkFx{position:fixed;z-index:31;pointer-events:none;font-size:18px;animation:plusUp 1s ease-out forwards}
#toast .durRow{margin-top:6px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap}
#toast .durBar{display:inline-block;width:92px;height:10px;border-radius:6px;background:rgba(255,255,255,.22);overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25)}
#toast .durBar s{display:block;height:100%;border-radius:6px}
#recBtn.sure{background:#fff1e6;border-color:#e08a5a}
`; document.head.appendChild(st);
  function hash(s){ let h=2166136261; for (let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; }
  function today(k){ const S=A.S; if (!S || !A.PAINT.includes(k)) return null;
    const h=hash(k+'|'+(S.day|0)+'|'+(S.uid||''));
    if (h%100<10) return RARE[(h>>>9)%2][0];                    // ~1 day in 10: a rare colour
    const i=(h>>>13)%7; return i===6 ? null : PAL[i][0]; }       // or one of the 6, or the original look
  const cname=k=>k?NAME[k]:'מקורי';
  function shop(grid){
    for (const b of grid.querySelectorAll('.item')){ const k=b.dataset.k; if (!A.PAINT.includes(k)) continue;
      const t=today(k), sw=document.createElement('span'); sw.className='sw'; sw.style.background=swCss(t||ORIG[k]); sw.title='צבע היום: '+cname(t); b.appendChild(sw);
      if (t==='gold'||t==='tiger'){ const r=document.createElement('span'); r.className='rare'; r.textContent='✨ '+cname(t); b.appendChild(r); }
      const p=document.createElement('span'); p.className='pal'; p.textContent='🎨'; p.setAttribute('role','button'); p.setAttribute('aria-label','בחירת צבע'); p.onclick=e=>{ e.stopPropagation(); openPal(k,null); }; b.appendChild(p); }
  }
  let sheet=null;
  function openPal(k,f){
    if (!sheet){ sheet=document.createElement('div'); sheet.id='palSheet'; sheet.className='hide'; document.body.appendChild(sheet);
      sheet.addEventListener('click',e=>{ if (e.target===sheet || e.target.closest('.x')) sheet.classList.add('hide'); }); }
    const S=A.S, d=A.CATALOG[k], t=today(k), opts=[];
    if (f){ for (const c of [null].concat(PAL.map(p=>p[0]))) opts.push({c, cost:price.paint(f), cur:(f.c||null)===c}); }
    else { opts.push({c:t, cost:d.cost, today:true}); for (const c of [null].concat(PAL.map(p=>p[0]))) if (c!==t) opts.push({c, cost:price.pick(k)}); }
    sheet.innerHTML=`<div class="box" role="dialog" aria-label="צבעים"><h3>${f?'🖌️ צביעה מחדש':'🎨 בוחרים צבע'} · ${d.icon} ${A.esc(d.name)}<button class="x" type="button" aria-label="סגור">✕</button></h3>
      <p>${f?`צבע חדש לפריט שלכם · ${price.paint(f)} ${C}`:`צבע היום במחיר רגיל · צבע לבחירה +20% · מדי פעם מופיע צבע נדיר ✨`}</p>
      <div class="grid">${opts.map((o,i)=>`<button type="button" class="sw2 ${o.today?'today':''} ${o.cur?'cur':''} ${S.coins<o.cost?'poor':''}" data-i="${i}"><span class="dot" style="background:${swCss(o.c||ORIG[k])}"></span><b>${cname(o.c)}</b>${o.today?'<em>צבע היום</em>':''}<small>${o.cur?'✓ עכשיו':`<bdi dir="ltr">${o.cost}</bdi> ${C}`}</small></button>`).join('')}</div></div>`;
    sheet.querySelectorAll('.sw2').forEach(b=>b.onclick=()=>{ const o=opts[+b.dataset.i]; if (o.cur) return;
      if (S.coins<o.cost){ A.toast(`חסרים ${Math.ceil(o.cost-S.coins)} ${A.CURRENCY} 😺`); return; }
      sheet.classList.add('hide');
      if (f) repaint(f,o.c,o.cost); else { const nf=A.buyItem(k,o.c,o.cost); if (nf && o.c) A.toast(`${d.icon} ${d.name} ב${cname(o.c)} בבית! גררו למקום, ובסוף ✓`); } });
    sheet.classList.remove('hide');
  }
  function repaint(f,c,cost){ const S=A.S, d=A.CATALOG[f.type]; S.coins-=cost; if (c) f.c=c; else delete f.c; A.refresh(f); A.landed(f); A.sfx.pop();
    const q=scr(f); for (let i=0;i<5;i++) fx('sparkFx', q[0]+(i-2)*14, q[1]-8-(i%2)*10, '✨', i*70);
    A.toast(`🖌️ ${d.name} נצבע${c?' ב'+cname(c):' בחזרה למקורי'} · −${cost} ${A.CURRENCY}`); A.save(); A.hud(); A.selectFurn(f.id); }
  const fixB=$('fixBtn'), recB=$('recBtn'), paintB=$('paintBtn'); let cur=null, sureT=0;
  function chips(f){ cur=f.id; const w=A.WEAR[f.type], v=A.dur(f), L=A.life&&A.life(), pl=A.PLANT&&A.PLANT[f.type];
    fixB.classList.toggle('hide', !w || v>=90 || (pl && (!L || v<=0)));
    if (pl && L){ fixB.innerHTML=`💧 <bdi dir="ltr">${L.WATER_COST}</bdi>`; fixB.title=`השקיה וגיזום: +${L.WATER_ADD}% · עכשיו ${Math.round(v)}%`; }   // 0.5.7: plants are watered & trimmed, not repaired
    else { fixB.innerHTML=`🔧 <bdi dir="ltr">${price.fix(f)}</bdi>`; fixB.title=`תיקון ל-100% (חצי מחיר) · עכשיו ${Math.round(v)}%`; }
    recB.classList.toggle('hide', !w); recB.classList.remove('sure'); clearTimeout(sureT); recB.innerHTML=`♻️ <bdi dir="ltr">+${price.rec(f)}</bdi>`; recB.title='פנה למחזור';
    paintB.classList.toggle('hide', !A.PAINT.includes(f.type)); }
  fixB.onclick=()=>{ const S=A.S, f=A.F(cur); if (!f) return; if (A.PLANT&&A.PLANT[f.type]){ const L=A.life&&A.life(); if (L && L.water(f)){ const q=scr(f); for (let i=0;i<4;i++) fx('sparkFx',q[0]+(i-1.5)*14,q[1]-(i%2)*12,'💧',i*90); A.selectFurn(f.id); } return; } const c=price.fix(f), d=A.CATALOG[f.type];
    if (S.coins<c){ A.toast(`לתיקון חסרים ${Math.ceil(c-S.coins)} ${A.CURRENCY} 😺`); return; }
    S.coins-=c; f.d=100; A.landed(f); A.sfx.pop(); const q=scr(f); for (let i=0;i<4;i++) fx('sparkFx',q[0]+(i-1.5)*16,q[1]-(i%2)*12,'✨',i*80);
    A.toast(`🔧 ${d.name} תוקן — כמו חדש (100%) · −${c} ${A.CURRENCY}`); A.tickMsg(`🔧 ${d.icon} ${d.name} תוקן`); A.save(); A.hud(); A.selectFurn(f.id); };
  recB.onclick=()=>{ const f=A.F(cur); if (!f) return;
    if (!recB.classList.contains('sure')){ recB.classList.add('sure'); recB.innerHTML=`♻️ פנה למחזור? <bdi dir="ltr">+${price.rec(f)}</bdi>`; clearTimeout(sureT); sureT=setTimeout(()=>{ if (A.F(cur)) chips(A.F(cur)); },2600); return; }
    recycle(f); };
  paintB.onclick=()=>{ const f=A.F(cur); if (f) openPal(f.type,f); };
  function recycle(f){ const S=A.S, d=A.CATALOG[f.type], pay=price.rec(f), v=Math.round(A.dur(f)), q=scr(f);
    A.remove(f); A.selectFurn(null); S.coins+=pay;
    fx('recFx',q[0],q[1],'♻️',0); fx('plusFx',q[0],q[1]-20,'+'+pay,120);
    coinBurst(q[0],q[1],Math.min(9,3+Math.round(pay/4)));
    A.toast(`♻️ ${d.name} פונה למחזור (${v}%) · +${pay} ${A.CURRENCY}`); A.tickMsg(`♻️ ${d.icon} ${d.name} פונה למחזור: +${pay}`); A.save(); A.renderShop(); }
  function scr(f){ const d=A.CD(f), r=A.cv.getBoundingClientRect(), p=A.P(f.x+d.w/2,f.y+d.h/2,Math.min(0.9,(d.H||0.3)*0.6)); return [r.left+p[0], r.top+p[1]]; }
  function fx(cls,x,y,txt,delay){ setTimeout(()=>{ const e=document.createElement('div'); e.className=cls; e.textContent=txt; e.style.left=x+'px'; e.style.top=y+'px'; document.body.appendChild(e); setTimeout(()=>e.remove(),1400); }, delay||0); }
  function coinBurst(x,y,n){ const tg=$('coins').getBoundingClientRect(), tx=tg.left+tg.width/2, ty=tg.top+tg.height/2;
    for (let i=0;i<n;i++) setTimeout(()=>{ const e=document.createElement('i'); e.className='coin'; e.setAttribute('aria-hidden','true');
      Object.assign(e.style,{position:'fixed',zIndex:30,width:'20px',height:'20px',margin:'-10px 0 0 -10px',left:x+'px',top:y+'px',pointerEvents:'none'}); document.body.appendChild(e);
      const a=(i/n)*Math.PI*2+0.4, ox=Math.cos(a)*(26+12*(i%2)), oy=Math.sin(a)*18-34;
      const an=e.animate([{transform:'translate(0,0) scale(.4)',opacity:0},{transform:`translate(${ox}px,${oy}px) scale(1.15)`,opacity:1,offset:.28},{transform:`translate(${ox}px,${oy+6}px) scale(1)`,offset:.45},{transform:`translate(${tx-x}px,${ty-y}px) scale(.7)`,opacity:1}],{duration:1050,easing:'cubic-bezier(.4,0,.6,1)'});
      an.onfinish=()=>{ e.remove(); const s=$('coinStat'); if (s){ s.classList.remove('bump'); void s.offsetWidth; s.classList.add('bump'); } A.sfx.coin(); if (i===n-1) A.hud(); };
    }, i*85); }
  function info(f){ if (!A.WEAR[f.type]) return; const v=A.dur(f), t=$('toast'), txt=t.textContent, m=txt.indexOf(' · עמידות'); if (m<0) return;
    const row=document.createElement('div'); row.className='durRow';
    row.innerHTML=`עמידות <span class="durBar"><s style="width:${Math.max(3,v).toFixed(0)}%;background:${v<=0?'#d0533a':v<40?'#f0973f':'#6cc08f'}"></s></span> <b dir="ltr">${Math.round(v)}%</b>${A.PLANT&&A.PLANT[f.type] ? (v<=0?' · 🥀 יבש — אפשר ♻️ להחליף':v<40?' · נובל, צריך 💧':v<70?' · צמא':' · רענן') : (v<=0?' · 💔 שבור — החתולים מתעלמים ממנו':v<40?' · מרופט':' · במצב טוב')}`;
    const rest=txt.slice(m).replace(/^ · עמידות \d+%/,'');
    t.textContent=txt.slice(0,m)+rest; t.appendChild(row); }
  function wore(f,was){ const d=A.CATALOG[f.type];
    if (f.d<=0 && was>0) A.tickMsg(`💔 ${d.name} נשבר — החתולים כבר לא משתמשים בו. לחיצה ארוכה: 🔧 תיקון או ♻️ מחזור`);
    else if (f.d<40 && was>=40) A.tickMsg(`${d.icon} ${d.name} כבר מרופט (${Math.round(f.d)}%) — אפשר לתקן בלחיצה ארוכה 🔧`); }
  function rng(s){ return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }
  function pattern(g,f){ // rare colours: tiger stripes / a gold sheen + glints, painted only on the item's own pixels
    const T=g.getTransform(), k=T.a, W=g.canvas.width, H=g.canvas.height, R=rng(f.id*97+7);
    g.save(); g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation='source-atop';
    if (f.c==='tiger'){ g.strokeStyle='rgba(52,30,14,.78)'; g.lineCap='round'; const sp=A.HW*k*0.34;
      for (let x=-H; x<W+H; x+=sp*(0.8+R()*0.5)){ g.lineWidth=A.HW*k*(0.07+R()*0.06); g.beginPath(); g.moveTo(x,0);
        for (let y=0;y<=H;y+=A.HW*k*0.3) g.lineTo(x+y*0.45+Math.sin(y*0.05+x)*A.HW*k*0.08, y); g.stroke(); } }
    else if (f.c==='gold'){ const gr=g.createLinearGradient(0,0,W,H); gr.addColorStop(0,'rgba(255,255,255,0)'); gr.addColorStop(0.42,'rgba(255,248,210,.0)'); gr.addColorStop(0.5,'rgba(255,250,220,.55)'); gr.addColorStop(0.58,'rgba(255,248,210,0)'); gr.addColorStop(1,'rgba(120,80,10,.18)');
      g.fillStyle=gr; g.fillRect(0,0,W,H);
      g.fillStyle='rgba(255,255,240,.95)'; for (let i=0;i<5;i++){ const x=W*(0.2+R()*0.6), y=H*(0.2+R()*0.6), s=A.HW*k*(0.07+R()*0.06); g.beginPath(); g.moveTo(x,y-s*2); g.lineTo(x+s*0.45,y-s*0.45); g.lineTo(x+s*2,y); g.lineTo(x+s*0.45,y+s*0.45); g.lineTo(x,y+s*2); g.lineTo(x-s*0.45,y+s*0.45); g.lineTo(x-s*2,y); g.lineTo(x-s*0.45,y-s*0.45); g.closePath(); g.fill(); } }
    g.restore(); }
  function frayPts(f){ const d=A.CATALOG[f.type], x=f.x, y=f.y, cx=x+d.w/2, cy=y+d.h/2, ring=(ox,oy,r,z,n,a0)=>{ const o=[]; for (let i=0;i<n;i++){ const a=(a0||0)+i/n*Math.PI*2; o.push([ox+Math.cos(a)*r, oy+Math.sin(a)*r, z]); } return o; };
    switch(f.type){
      case 'catbed': return ring(cx,cy+0.04,0.4,0.15,7,0.3);
      case 'toys': return ring(cx,cy,0.24,0.27,6,0.5);
      case 'box': return [[x+0.14,cy,0.37],[x+0.86,cy,0.37],[cx,y+0.88,0.37],[cx+0.2,y+0.88,0.2],[x+0.86,y+0.4,0.18],[cx-0.25,y+0.88,0.3]];
      case 'post': { const o=[]; for (let i=0;i<7;i++){ const a=i*2.1; o.push([cx+Math.cos(a)*0.11, cy+Math.sin(a)*0.11, 0.2+i*0.1]); } return o; }
      case 'tree': case 'tower': { const o=[], top=f.type==='tower'?1.7:1.3, mid=f.type==='tower'?0.8:0.6; for (let i=0;i<5;i++){ const a=i*2.4; o.push([cx-0.12+Math.cos(a)*0.09, cy-0.1+Math.sin(a)*0.09, 0.2+i*(top-0.4)/5]); o.push([cx+0.14+Math.cos(a+1)*0.08, cy+0.12+Math.sin(a+1)*0.08, 0.15+i*(mid-0.3)/5]); }
        return o.concat(ring(cx+0.05,cy+0.05,0.32,mid-0.03,4,0.8)); }
      case 'wand': return [[cx+0.24,cy+0.14,0.3],[cx+0.2,cy+0.2,0.25],[cx-0.1,cy+0.08,0.07]];
    } return []; }
  function worn(g,f,broken){
    const d=A.CATALOG[f.type], T=g.getTransform(), k=T.a, W=g.canvas.width, H=g.canvas.height, R=rng(f.id*131+(broken?5:1)), hw=A.HW;
    g.save(); g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation='source-atop';
    g.fillStyle=broken?'rgba(120,108,96,.36)':'rgba(140,122,104,.26)'; g.fillRect(0,0,W,H);
    for (let i=0;i<(broken?9:6);i++){ g.fillStyle=`rgba(${70+R()*30|0},${50+R()*20|0},${30+R()*15|0},${(0.12+R()*0.14).toFixed(2)})`; g.beginPath(); g.ellipse(W*(0.15+R()*0.7),H*(0.25+R()*0.6),hw*k*(0.12+R()*0.2),hw*k*(0.06+R()*0.1),R()*3,0,7); g.fill(); }
    g.strokeStyle='rgba(60,36,18,.55)'; g.lineCap='round';
    for (let i=0;i<(broken?8:5);i++){ const x0=W*(0.2+R()*0.6), y0=H*(0.3+R()*0.55), L=hw*k*(0.18+R()*0.25); g.lineWidth=k*(0.8+R()*0.7); g.beginPath(); g.moveTo(x0,y0); g.lineTo(x0+L*0.7,y0+L*(R()-0.5)*0.6); g.moveTo(x0+2*k,y0+3*k); g.lineTo(x0+L*0.6,y0+3*k+L*(R()-0.5)*0.6); g.stroke(); }
    if (broken){ // a torn crack with a dark hole
      g.strokeStyle='rgba(40,24,12,.75)'; g.lineWidth=k*1.4; g.lineJoin='round'; g.beginPath(); let x=W*(0.4+R()*0.2), y=H*(0.5+R()*0.12); g.moveTo(x,y);
      for (let i=0;i<5;i++){ x+=(i%2?1:-1)*hw*k*(0.06+R()*0.06); y+=hw*k*(0.08+R()*0.05); g.lineTo(x,y); } g.stroke();
      g.fillStyle='rgba(40,24,12,.7)'; g.beginPath(); g.ellipse(W*(0.4+R()*0.2),H*(0.55+R()*0.15),hw*k*0.16,hw*k*0.09,0.3,0,7); g.fill(); }
    g.restore();
    const fib=[shadeL(A.PALX[f.c]||ORIG[f.type]||'#dfa851'), '#f6e3b8', '#d9a766'];
    for (const p of frayPts(f)){ const q=A.P(p[0],p[1],p[2]); const n=broken?5:3;
      for (let j=0;j<n;j++){ const a=-Math.PI/2+(R()-0.5)*2.8, L=hw*(0.06+R()*(broken?0.1:0.06)); g.strokeStyle=fib[j%3]; g.lineWidth=Math.max(0.7,hw*0.022);
        g.beginPath(); g.moveTo(q[0],q[1]); g.quadraticCurveTo(q[0]+Math.cos(a)*L*0.6+(R()-0.5)*hw*0.08, q[1]+Math.sin(a)*L*0.6, q[0]+Math.cos(a)*L, q[1]+Math.sin(a)*L+hw*0.04); g.stroke(); } }
    wornExtra(g,f,broken,R);
    if (broken){ const cx=f.x+d.w/2, cy=f.y+d.h/2; for (let i=0;i<6;i++){ const a=R()*7, r=0.32+R()*0.2, q=A.P(cx+Math.cos(a)*r, cy+Math.sin(a)*r, 0.01);
      g.fillStyle=i%2?'#c99459':fib[0]; g.beginPath(); g.ellipse(q[0],q[1],hw*0.06,hw*0.03,a,0,7); g.fill(); } }
  }
  function shadeL(c){ return A.shade(c,0.78); }
  function front(cx,cy,r,z){ let best=null, by=-1e9; for (const [dx,dy] of [[r,0],[-r,0],[0,r],[0,-r]]){ const q=A.P(cx+dx,cy+dy,z); if (q[1]>by){ by=q[1]; best=[cx+dx,cy+dy,dx,dy]; } } return best; }
  function patch(g,cx,cy,r,z,col){ const fr=front(cx,cy,r,z), hw=A.HW, q=A.P(fr[0],fr[1],z), s=hw*0.16;
    g.save(); g.translate(q[0],q[1]); g.rotate(-0.18); g.fillStyle=A.shade(col,0.82); g.fillRect(-s,-s*0.7,s*2,s*1.4);
    g.strokeStyle='rgba(255,246,220,.9)'; g.lineWidth=Math.max(0.8,hw*0.025); g.setLineDash([hw*0.05,hw*0.04]); g.strokeRect(-s+1,-s*0.7+1,s*2-2,s*1.4-2); g.setLineDash([]); g.restore(); }
  function wornExtra(g,f,broken,R){ const d=A.CATALOG[f.type], x=f.x, y=f.y, cx=x+d.w/2, cy=y+d.h/2, hw=A.HW, K=A.PALX[f.c];
    switch(f.type){
      case 'toys': { const fr=front(cx,cy,0.22,0.26), a=A.P(fr[0],fr[1],0.27), e=A.P(fr[0]+fr[2]*1.6+0.12,fr[1]+fr[3]*1.6+0.12,0.02);
        g.strokeStyle='#e8484c'; g.lineWidth=Math.max(1,hw*0.035); g.beginPath(); g.moveTo(a[0],a[1]); g.bezierCurveTo(a[0]+hw*0.25,a[1]+hw*0.05,e[0]-hw*0.3,e[1]-hw*0.2,e[0],e[1]); g.stroke();
        g.fillStyle='#fb5559'; g.beginPath(); g.arc(e[0],e[1]-hw*0.05,hw*0.08,0,7); g.fill(); g.strokeStyle='rgba(255,255,226,.55)'; g.lineWidth=1; g.beginPath(); g.arc(e[0],e[1]-hw*0.05,hw*0.05,0.3,2.4); g.stroke(); break; }
      case 'catbed': patch(g,cx,cy+0.04,0.4,0.08,K||'#e36a54'); if (broken) patch(g,cx+0.12,cy+0.1,0.38,0.11,'#ffdbb0'); break;
      case 'tree': case 'tower': { const mid=f.type==='tower'?0.8:0.6; patch(g,cx+0.05,cy+0.05,0.32,mid-0.03,K||(f.type==='tower'?'#adca93':'#c98abf')); break; }
      case 'post': { g.strokeStyle='rgba(255,240,205,.85)'; g.lineWidth=Math.max(0.8,hw*0.022);
        for (let i=0;i<(broken?14:9);i++){ const z=0.18+R()*0.7, fr=front(cx,cy,0.11,z), q=A.P(fr[0],fr[1],z), L=hw*(0.1+R()*0.12); g.beginPath(); g.moveTo(q[0]-L/2,q[1]+(R()-0.5)*2); g.lineTo(q[0]+L/2,q[1]+(R()-0.5)*4); g.stroke(); } break; }
      case 'box': { const fr=front(cx,cy,0.36,0.38), a=A.P(fr[0]-fr[3]*0.5,fr[1]+fr[2]*0.5,0.38), b=A.P(fr[0]+fr[3]*0.1,fr[1]-fr[2]*0.1,0.38), c=A.P(fr[0]-fr[3]*0.25+fr[2]*0.5,fr[1]+fr[2]*0.25+fr[3]*0.5,0.62);
        g.fillStyle='#d4914a'; g.strokeStyle='rgba(74,40,20,.55)'; g.lineWidth=1; g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.lineTo(c[0],c[1]); g.closePath(); g.fill(); g.stroke(); break; }
      case 'wand': { for (let i=0;i<(broken?3:1);i++){ const q=A.P(cx+0.3-R()*0.6,cy+0.3+R()*0.15,0.01); g.fillStyle=['#ffc732','#fb5559',K||'#58add7'][i%3]; g.beginPath(); g.ellipse(q[0],q[1],hw*0.18,hw*0.05,R()*3,0,7); g.fill(); } break; }
    } }
  function deco(g,f){ if (f.c==='tiger'||f.c==='gold') pattern(g,f); const w=A.WEAR[f.type]; if (w && !(A.PLANT&&A.PLANT[f.type])){ const v=A.dur(f); if (v<40) worn(g,f,v<=0); } }
  function rug(g,f,x,y,w,h){ if (f.c!=='tiger' && f.c!=='gold') return; const R=rng(f.id*31+3); g.save(); g.beginPath(); if (g.roundRect) g.roundRect(x,y,w,h,0.25); else g.rect(x,y,w,h); g.clip();
    if (f.c==='tiger'){ g.strokeStyle='rgba(52,30,14,.75)'; g.lineCap='round'; for (let s=-h; s<w+h; s+=0.22+R()*0.12){ g.lineWidth=0.05+R()*0.05; g.beginPath(); g.moveTo(x+s,y); g.quadraticCurveTo(x+s+h*0.25+(R()-0.5)*0.2,y+h/2,x+s+h*0.45,y+h); g.stroke(); } }
    else { const gr=g.createLinearGradient(x,y,x+w,y+h); gr.addColorStop(0.4,'rgba(255,250,220,0)'); gr.addColorStop(0.5,'rgba(255,250,220,.5)'); gr.addColorStop(0.6,'rgba(255,250,220,0)'); g.fillStyle=gr; g.fillRect(x,y,w,h);
      g.fillStyle='rgba(255,255,240,.9)'; for (let i=0;i<6;i++){ const px=x+w*(0.15+R()*0.7), py=y+h*(0.15+R()*0.7), s=0.05; g.beginPath(); g.moveTo(px,py-s*2); g.lineTo(px+s*0.4,py-s*0.4); g.lineTo(px+s*2,py); g.lineTo(px+s*0.4,py+s*0.4); g.lineTo(px,py+s*2); g.lineTo(px-s*0.4,py+s*0.4); g.lineTo(px-s*2,py); g.lineTo(px-s*0.4,py-s*0.4); g.fill(); } }
    g.restore(); }
  return { today, shop, chips, info, wore, deco, rug, openPal, price, recycle, cname, PAL, RARE };
};
