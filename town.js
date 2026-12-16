"use strict";
window.CTTOWN=function(A){
  const S=()=>A.S, $=id=>document.getElementById(id), esc=A.esc;
  const ct=()=>window.__ct||{}, R8=()=>{ try{ return ct().r8&&ct().r8(); }catch(e){ return null; } }, CP=()=>{ try{ return ct().camp&&ct().camp(); }catch(e){ return null; } };
  const VT=()=>{ try{ return A.vetm&&A.vetm(); }catch(e){ return null; } };
  const gt=()=>{ const s=S(); return s.day+s.time/24; };
  const nm=c=>A.catName(c), G=(c,m,f)=>A.look(c).g==='f'?f:m, has=(c,t)=>A.has(c,t), lkOf=c=>A.look(c).look;
  const cl=(v,a,b)=>Math.max(a,Math.min(b,v)), coins=()=>Math.floor(S().coins), CO=A.coinHTML;
  const story=()=>!!S().camp, lv=()=>S().camp?(S().camp.lv||1):99;
  const LONG=['longgrey','longmix','persian','mainecoon'];
  const OPEN_LV=6;   // the groomer and Esther's request open at story level 6 (plan); free play: from the start
  function st(){ const s=S(); if (!s.tw || typeof s.tw!=='object' || Array.isArray(s.tw)) s.tw={}; const t=s.tw;
    if (!t.pan || typeof t.pan!=='object') t.pan={}; for (const k of ['wet','prem','treat','sand']) t.pan[k]=Math.max(0,(+t.pan[k])|0);
    if (!t.gr || typeof t.gr!=='object') t.gr={}; if (!t.es || typeof t.es!=='object') t.es={f:0,n:0}; if (t.g && typeof t.g!=='object') t.g=null; return t; }
  const pan=()=>st().pan;
  if (!$('twCss')){ const sc=document.createElement('style'); sc.id='twCss'; sc.textContent=`
#twShop,#twGr{position:fixed;inset:0;z-index:66;background:#fffaf3;direction:rtl;color:#4a3426;display:flex;flex-direction:column;font-size:14px}
#twShop .hd,#twGr .hd{display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 6px}
#twShop h2,#twGr h2{flex:1;margin:0;font-size:18px}.twX{border:0;background:#efe4d6;border-radius:50%;width:40px;height:40px;font-size:17px;flex:none;color:#4a3426}
.twCo{display:flex;align-items:center;gap:4px;font-weight:800;background:#fff3d6;border-radius:14px;padding:4px 10px;font-size:15px}.twCo .coin{width:16px;height:16px}
.twBody{flex:1;overflow:auto;padding:0 12px 12px}
.twWho{display:flex;gap:9px;align-items:flex-start;margin:4px 0 8px}.twWho .av{width:50px;height:50px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:28px;flex:none;box-shadow:0 2px 6px rgba(60,35,15,.18);overflow:hidden;position:relative}.twWho .av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.twWho .bub{flex:1;background:#fff;border-radius:16px 4px 16px 16px;padding:7px 10px;font-size:13.5px;line-height:1.38;box-shadow:0 2px 8px rgba(60,35,15,.12)}.twWho .bub b{display:block;font-size:12px;color:#b0603a}
.twList{background:#fff;border:2px dashed #ecd2b4;border-radius:16px;padding:7px 9px;margin:0 0 8px}.twList h4{margin:0 0 5px;font-size:13.5px}.twList .chips{display:flex;flex-wrap:wrap;gap:6px}
.twList button{border:0;background:#fff1e3;border-radius:14px;min-height:40px;padding:4px 10px;font:inherit;font-size:13px;color:#4a3426;display:flex;align-items:center;gap:5px}.twList button b{color:#e07a3a;font-size:16px}.twList p{margin:0;font-size:12.5px;color:#6b8f55}
.twDeal{background:linear-gradient(90deg,#fff1a8,#ffe0b5);border-radius:14px;padding:6px 10px;margin:0 0 8px;font-size:13px;font-weight:700}
.twTabs{display:flex;gap:6px;margin:0 0 8px;position:sticky;top:0;background:#fffaf3;padding:2px 0 4px;z-index:1}.twTabs button{flex:1;border:0;border-radius:14px;min-height:42px;font:inherit;font-weight:700;font-size:13.5px;background:#f1e6d8;color:#7a5a44}.twTabs button.on{background:#e8925a;color:#fff}
.twGrid{display:grid;grid-template-columns:1fr;gap:7px}.twIt{display:flex;align-items:center;gap:9px;background:#fff;border:2px solid #f0dcc6;border-radius:16px;padding:7px 9px}.twIt.in{border-color:#e8925a;background:#fff7ef}
.twIt>span{font-size:28px;width:36px;text-align:center;flex:none}.twIt .tx{flex:1;min-width:0}.twIt .tx b{display:block;font-size:14px}.twIt .tx small{display:block;font-size:11.5px;color:#8a6c55;line-height:1.3}.twIt .pr{display:flex;align-items:center;gap:3px;font-weight:800;font-size:13.5px;margin-top:2px}.twIt .pr s{font-weight:400;color:#b49a86;font-size:12px}.twIt .pr .coin{width:14px;height:14px}
.twQ{display:flex;align-items:center;gap:4px;flex:none}.twQ button{width:42px;height:42px;border-radius:50%;border:0;font-size:20px;font-weight:800;background:#f1e6d8;color:#7a5a44}.twQ button.p{background:#e8925a;color:#fff}.twQ i{font-style:normal;min-width:18px;text-align:center;font-weight:800}
.twPan{margin:9px 0 4px;font-size:12.5px;color:#7a5a44;background:#f6efe5;border-radius:12px;padding:6px 9px;line-height:1.5}
.twQuizB{display:block;width:100%;margin:6px 0 0;border:2px solid #b9d39f;background:#f2fbea;border-radius:16px;min-height:46px;font:inherit;font-weight:700;color:#3d6b2a}
.twFoot{display:flex;align-items:center;gap:10px;padding:9px 12px calc(env(safe-area-inset-bottom,0px) + 10px);background:#fff;box-shadow:0 -4px 14px rgba(60,35,15,.12)}.twFoot .sum{flex:1;font-size:13.5px}.twFoot .sum b{font-size:16px}
.twGo{border:0;border-radius:16px;min-height:48px;padding:0 18px;font:inherit;font-weight:800;font-size:15px;background:#e8925a;color:#fff;box-shadow:0 3px 0 #c26a36}.twGo:disabled{opacity:.45}.twGh{border:0;border-radius:16px;min-height:44px;padding:0 14px;font:inherit;font-weight:700;background:#f1e6d8;color:#7a5a44}
#twQz{position:fixed;inset:0;z-index:67;background:rgba(40,25,15,.45);display:flex;align-items:flex-end;justify-content:center;direction:rtl}#twQz .in{background:#fffaf3;width:100%;max-width:560px;border-radius:22px 22px 0 0;padding:14px 14px calc(env(safe-area-inset-bottom,0px) + 16px);color:#4a3426}
#twQz h3{margin:0 0 4px;font-size:16px}#twQz .bags{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0}#twQz .bags button{border:2px solid #f0dcc6;background:#fff;border-radius:16px;padding:8px 5px;font:inherit;font-size:12px;color:#4a3426;min-height:110px;display:flex;flex-direction:column;align-items:center;gap:4px}
#twQz .bags button span{font-size:30px}#twQz .bags button.ok{border-color:#6cc086;background:#f2fbf2}#twQz .bags button.no{border-color:#e8a08a;background:#fff3ef}#twQz p{margin:6px 0;font-size:13.5px;line-height:1.4}
#twGr{background:linear-gradient(#fbe9f0 0,#fbe9f0 300px,#fffaf3 300px)}#twGr .twBody{display:flex;flex-direction:column;align-items:center}#twGr .twBody>*{width:min(100%,520px)}
.twMet{display:flex;gap:8px;font-size:11.5px;margin:2px 0 6px}.twMet div{flex:1}.twMet i{display:block;height:7px;border-radius:4px;background:#efe4d4;overflow:hidden;margin-top:2px}.twMet i b{display:block;height:100%;border-radius:4px;transition:width .3s}
.twTab{position:relative;height:190px;margin:2px 0 6px}.twTab .tbl{position:absolute;left:8%;right:8%;bottom:10px;height:30px;background:#d9c6e6;border-radius:10px;box-shadow:0 9px 0 #b9a3c9}
.twTab canvas{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);width:150px;height:150px;border-radius:50%;background:radial-gradient(#fff 55%,#f6e7f0);box-shadow:0 6px 14px rgba(90,50,80,.22),inset 0 0 0 4px #fff;-webkit-mask-image:radial-gradient(circle,#000 62%,rgba(0,0,0,.85) 66%,transparent 71%);mask-image:radial-gradient(circle,#000 62%,rgba(0,0,0,.85) 66%,transparent 71%)}.twTab .mk{position:absolute;transform:translate(-50%,-50%);border:0;background:rgba(255,255,255,.75);border-radius:50%;width:46px;height:46px;font-size:24px;box-shadow:0 2px 6px rgba(60,35,15,.25);animation:twPing 1s infinite}
.twTab .mk.done{animation:none;opacity:.35}.twTab .fx{position:absolute;inset:0;pointer-events:none;font-size:26px;text-align:center}@keyframes twPing{50%{box-shadow:0 0 0 7px rgba(232,146,90,.45),0 2px 6px rgba(60,35,15,.25)}}
.twSv{display:grid;grid-template-columns:1fr 1fr;gap:8px}.twSv button{border:2px solid #f0dcc6;background:#fff;border-radius:16px;min-height:60px;padding:6px 8px;font:inherit;text-align:right;color:#4a3426;display:flex;gap:7px;align-items:center;line-height:1.2}
.twSv button>span{font-size:24px}.twSv button b{display:block;font-size:13.5px}.twSv button small{display:block;font-size:11px;color:#8a6c55}.twSv button.done{border-color:#6cc086;background:#f2fbf2}.twSv button.done:disabled{opacity:1}.twSv button:disabled{opacity:.45}
.twHold{width:96px;height:96px;border-radius:50%;border:0;font:inherit;font-weight:700;font-size:13px;color:#4a3426;background:conic-gradient(#7aa8d8 calc(var(--p,0)*1%),#e3edf7 0);display:grid;place-items:center;margin:4px auto;touch-action:none;user-select:none;-webkit-user-select:none}.twHold span{width:80px;height:80px;border-radius:50%;background:#fff;display:grid;place-items:center;line-height:1.2}
.twPaws{display:flex;gap:10px;justify-content:center;margin:4px 0}.twPaws button{width:56px;height:56px;border-radius:50%;border:2px solid #f0dcc6;background:#fff;font-size:26px}.twPaws button.done{opacity:.35}
.twBA{display:flex;gap:12px;justify-content:center;align-items:flex-end;margin:6px 0}.twBA figure{margin:0;text-align:center;font-size:12px;font-weight:700}.twBA canvas{width:96px;height:96px;display:block;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(60,35,15,.15)}.twBA .bf canvas{filter:saturate(.55) brightness(.9) contrast(.95)}.twBA figure{position:relative}.twBA .sp{position:absolute;top:-6px;left:-4px;font-size:22px}
.twRow{display:flex;gap:8px;justify-content:center;margin:8px 0}
#twGuB{position:fixed;right:12px;bottom:calc(var(--bar,76px) + env(safe-area-inset-bottom,0px) + 68px);z-index:5;display:flex;align-items:center;gap:5px;border:0;border-radius:22px;padding:6px 12px 6px 10px;font:inherit;font-weight:800;font-size:13.5px;color:#5a3a20;background:linear-gradient(180deg,#ffe9b0,#f6c86a);box-shadow:0 3px 0 #c9953b,0 6px 12px rgba(60,35,15,.25);direction:rtl}
#twGuB i{font-style:normal;font-size:19px}#twGuB.want{animation:twGlow 1.6s ease-in-out infinite}@keyframes twGlow{50%{box-shadow:0 3px 0 #c9953b,0 0 0 6px rgba(246,200,106,.55),0 6px 12px rgba(60,35,15,.25)}}@media (prefers-reduced-motion:reduce){#twGuB.want{animation:none}}
body.onScreen #twGuB,body.tutOn #twGuB,body:has(.sheet.open) #twGuB,body:has(#c8ring) #twGuB,body:has(#vtIn) #twGuB,body:has(#twGu) #twGuB,body:has(#c8bs.on) #twGuB,body:has(#c8cs.on) #twGuB{display:none}
#twGu{position:fixed;inset-inline:0;bottom:0;z-index:64;background:#fffaf3;border-radius:22px 22px 0 0;box-shadow:0 -6px 24px rgba(60,35,15,.25);padding:12px 14px calc(env(safe-area-inset-bottom,0px) + 12px);max-width:560px;margin:0 auto;direction:rtl;color:#4a3426;font-size:14px;max-height:78vh;overflow:auto}
#twGu h3{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:16px}#twGu h3 canvas{width:42px;height:42px;flex:none}#twGu h3 span{flex:1}
#twGu .chk{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0}#twGu .chk button{border:2px solid #f0dcc6;background:#fff;border-radius:16px;min-height:54px;padding:6px 8px;font:inherit;font-size:13.5px;text-align:right;color:#4a3426;display:flex;gap:7px;align-items:center}
#twGu .chk button>span:first-child{font-size:22px;flex:none}#twGu .chk button b{font-size:13.5px}#twGu .chk button small{font-size:11.5px;color:#8a6c55}#twGu .chk button.done{border-color:#6cc086;background:#f2fbf2}#twGu .tw{background:#fff3e6;border-radius:14px;padding:8px 10px;margin:6px 0}#twGu .tw p{margin:0 0 6px;font-weight:700}#twGu .tw button{display:block;width:100%;margin:5px 0 0;border:0;border-radius:14px;min-height:44px;font:inherit;font-size:13.5px;background:#fff;box-shadow:inset 0 0 0 2px #f0dcc6;color:#4a3426;text-align:right;padding:4px 10px}
#twGu .note{font-size:12.5px;color:#7a5a44;margin:4px 0}
.twNew{position:absolute;top:1px;left:2px;transform:rotate(-8deg);background:#e8925a;color:#fff;font-style:normal;font-size:10px;font-weight:800;border-radius:8px;padding:0 6px;line-height:16px;white-space:nowrap;box-shadow:0 1px 3px rgba(60,35,15,.3)}
.twCard .bar{height:6px;border-radius:4px;background:#efe4d4;overflow:hidden;margin:4px 0}.twCard .bar i{display:block;height:100%;background:#e3a94a;border-radius:4px}
`; document.head.appendChild(sc); }
  function face(cv,c){ const g=cv.getContext('2d'), S0=cv.width, look=lkOf(c); try{ const r=R8(); if (r&&r.face&&r.face(g,look,S0)) return; }catch(e){}
    try{ const K=A.LOOK[look]; g.clearRect(0,0,S0,S0); A.catHead(g,K,look,S0/2,S0*0.59,S0*0.295/(K.wide?1.12:1)/(K.fluffy?1.15:1),false,1.2,0,null); }catch(e){} }
  function trust(c){ const C=S().camp; if (C && C.tr && C.tr[c.id]!=null && has(c,'shy')) return cl(C.tr[c.id],0,100); const r=R8(); const l=r&&r.lvOf?r.lvOf(c):3; return cl(22+l*9,0,100); }
  const popup=o=>{ const P=CP(); if (P&&P.popup){ P.popup(o); return true; } A.toast(o.t+(o.x?' · '+o.x:''),3600); return false; };
  const busyUI=()=>!!($('cpCard')||$('cpSay')||$('cpLet')||$('cpPanel')||$('cpMap')||$('twShop')||$('twGr')||$('twGu')||$('vtIn')||$('vtMap')||$('vtVet')||$('c8ring'));
  let s0=null;   // the game the open screens belong to
  const PAN={ wet:{i:'🥫',n:'מזון רטוב',q:6,p:9,u:'פחיות',d:'ארוחה עם הרבה מים. מצוין לחתולים שלא שותים מספיק'},
    prem:{i:'🛍️',n:'יבש איכותי',q:20,p:18,u:'מנות',d:'בשר ראשון ברשימת הרכיבים. כל ארוחה משמחת קצת יותר'},
    treat:{i:'🍗',n:'חטיפים',q:10,p:6,u:'חטיפים',d:'לאימון, למנשא ולמצמוץ איטי. רק כמה ביום'},
    sand:{i:'🪣',n:'חול מתגבש בלי ריח',q:10,p:8,u:'החלפות',d:'גושים קטנים, ארגז נקי יותר זמן. חתולים לא אוהבים בושם'} };
  const TABS=[['food','🥫 אוכל',['p:wet','p:prem','p:treat','f:food','f:water','f:fountain']],['toys','🧶 צעצועים',['f:toys','f:wand','f:post','f:catnip','f:melissa','f:tree']],
    ['home','🛏️ לבית',['f:catbed','f:box','f:carrier','f:rug','f:tower','f:shelves']],['lit','🚽 חול',['p:sand','f:litter','f:litterx']]];
  const DEALS=['wand','toys','catbed','post','tree','fountain','catnip','tower'];
  const deal=()=>{ const w=Math.floor((S().day||0)/7), h=A.hash?A.hash(w*7+3,(S().uid||'').length):((w*2654435761)>>>0)/4294967295; return DEALS[Math.floor(h*DEALS.length)%DEALS.length]; };
  function info(key){ const [t,k]=key.split(':'); if (t==='p'){ const p=PAN[k]; return {i:p.i,n:`${p.n} (${p.q} ${p.u})`,d:p.d,base:p.p}; }
    const c=A.CATALOG[k]; if (!c || !c.cost) return null; return {i:c.ico||c.icon,n:c.name,d:c.desc||'',base:c.cost}; }
  function price(key){ const it=info(key); if (!it) return 0; let p=it.base; if (key==='f:'+deal()) p*=0.8; if (st().disc) p*=0.9; return Math.max(1,Math.round(p)); }
  function needs(){ const s=S(), n=s.cats.length, P=pan(), L=[], cnt=t=>s.furn.filter(f=>f.type===t).length;
    if (!cnt('carrier')) L.push(['f:carrier','אין מנשא בבית']);
    const lit=cnt('litter')+2*cnt('litterx'), nl=1+Math.floor(n/3); if (lit<nl) L.push(['f:litter',`ארגזי חול ${lit}/${nl}`]);
    if (!cnt('post') && !cnt('tree') && !cnt('tower')) L.push(['f:post','אין איפה לגרד']);
    const worn=s.furn.find(f=>(f.type==='toys'||f.type==='wand') && A.dur(f)<35); if (worn) L.push(['f:'+worn.type,'הצעצועים שחוקים']); else if (!cnt('toys') && !cnt('wand')) L.push(['f:toys','אין צעצועים']);
    const nb=Math.ceil(n/4); if (cnt('food')<nb) L.push(['f:food',`קערות אוכל ${cnt('food')}/${nb}`]);
    if (P.wet+P.prem<=2) L.push(['p:wet','המזווה כמעט ריק']); if (!P.sand) L.push(['p:sand','אין חול בלי ריח']);
    if (st().g && !P.treat) L.push(['p:treat','חטיפים למוצי']);
    return L.slice(0,5); }
  const SHOPTIP=['קוראים תווית: מה שכתוב ראשון ברשימה הוא מה שיש הכי הרבה. אצל חתול זה צריך להיות בשר.','מזון רטוב מוסיף מים. חתולים במקור מדבריים ושותים מעט.',
    'קערת מים רחוק מהאוכל ומהארגז. חתולים אוהבים לשתות במקום אחר.','צעצוע יקר לא מחליף עשר דקות משחק איתכם. השרביט הכי טוב כשמישהו מחזיק אותו.','ארגז אחד לכל חתול, ועוד אחד. ובלי בושם בחול.'];
  let CART={}, TAB='food', SHOPN=0;
  function shop(){ const s=S(); if (!s) return; closeAll(); s0=s; seen('shop'); CART={}; SHOPN++; ensureDest();
    const el=document.createElement('div'); el.id='twShop'; el.setAttribute('role','dialog'); el.setAttribute('aria-label','חנות החיות של השכונה'); document.body.appendChild(el);
    if (!st().shopT){ st().shopT=1; } renderShop(); A.sfx&&A.sfx.click&&A.sfx.click(); }
  function renderShop(){ const el=$('twShop'); if (!el) return; const P=pan(), dk=deal(), L=needs(), keys=TABS.find(t=>t[0]===TAB)[2].filter(k=>info(k));
    const tot=Object.keys(CART).reduce((a,k)=>a+price(k)*CART[k],0), n=Object.values(CART).reduce((a,b)=>a+b,0), tip=SHOPTIP[(SHOPN+(S().day|0))%SHOPTIP.length];
    const quizToday=st().qd===(S().day|0);
    el.innerHTML=`<div class="hd"><button type="button" class="twX" data-x aria-label="יציאה מהחנות">✕</button><h2>🛒 חנות החיות</h2><span class="twCo">${CO}${coins()}</span></div>
    <div class="twBody">
      <div class="twWho"><div class="av" aria-hidden="true">👩‍🦰</div><div class="bub"><b>שולה מהחנות</b>${esc(tip)}</div></div>
      <div class="twList"><h4>📝 מה חסר בבית</h4>${L.length?`<div class="chips">${L.map(([k,why])=>{ const it=info(k); return it?`<button type="button" data-add="${k}" aria-label="להוסיף: ${esc(it.n)}"><b>+</b>${it.i} ${esc(why)}</button>`:''; }).join('')}</div>`:'<p>✔ הבית מסודר. אין מה לקנות בדחיפות</p>'}</div>
      <div class="twDeal">🌟 מבצע השבוע: ${esc(A.CATALOG[dk]?A.CATALOG[dk].name:dk)} ב־20% הנחה${st().disc?' · 🏷️ כרטיס מועדון: 10% על הכל':''}</div>
      <div class="twTabs" role="tablist">${TABS.map(t=>`<button type="button" role="tab" data-tab="${t[0]}" class="${t[0]===TAB?'on':''}" aria-selected="${t[0]===TAB}">${t[1]}</button>`).join('')}</div>
      <div class="twGrid">${keys.map(k=>{ const it=info(k), q=CART[k]||0, p=price(k); return `<div class="twIt${q?' in':''}"><span aria-hidden="true">${it.i}</span><div class="tx"><b>${esc(it.n)}</b><small>${esc(it.d)}</small><div class="pr">${CO}${p}${p<it.base?` <s>${it.base}</s>`:''}${k==='f:'+dk?' 🌟':''}</div></div>
        <div class="twQ">${q?`<button type="button" data-m="${k}" aria-label="להוריד אחד">−</button><i>${q}</i>`:''}<button type="button" class="p" data-add="${k}" aria-label="להוסיף לסל: ${esc(it.n)}">+</button></div></div>`; }).join('')}</div>
      <div class="twPan">🥫 במזווה: רטוב ${P.wet} · יבש איכותי ${P.prem} · חטיפים ${P.treat} · חול בלי ריח ${P.sand}<br><small>כשממלאים קערות, החתולים אוכלים קודם מהמזווה. חטיפים עוזרים להכניס למנשא.</small></div>
      <button type="button" class="twQuizB" data-quiz ${quizToday?'disabled':''}>🏷️ לקרוא תווית${quizToday?': כבר היום, מחר עוד אחת':st().disc?': חידון יומי, פרס חטיפים':': תשובה נכונה = כרטיס מועדון'}</button>
    </div>
    <div class="twFoot"><div class="sum">🧺 ${n?`${n} בסל · <b>${tot}</b> כפונים`:'הסל ריק'}${n&&tot>coins()?` · <span style="color:#b5523a">חסרים ${tot-coins()}</span>`:''}</div><button type="button" class="twGo" data-buy ${!n||tot>coins()?'disabled':''}>💳 לקופה</button></div>`;
    el.querySelector('[data-x]').onclick=()=>{ if (Object.keys(CART).length){ CART={}; } el.remove(); A.hud(); };
    el.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{ TAB=b.dataset.tab; renderShop(); });
    el.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{ const k=b.dataset.add; CART[k]=(CART[k]||0)+1; const t=TABS.find(x=>x[2].includes(k)); if (b.closest('.twList') && t) TAB=t[0]; A.sfx&&A.sfx.pop&&A.sfx.pop(); renderShop(); });
    el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{ const k=b.dataset.m; CART[k]=(CART[k]||0)-1; if (CART[k]<=0) delete CART[k]; renderShop(); });
    el.querySelector('[data-buy]').onclick=checkout;
    const qb=el.querySelector('[data-quiz]'); if (qb) qb.onclick=quiz; }
  function checkout(){ const s=S(), keys=Object.keys(CART); if (!keys.length) return; const tot=keys.reduce((a,k)=>a+price(k)*CART[k],0); if (tot>s.coins){ A.toast('חסרים כפונים'); return; }
    const P=pan(), got=[], back=[]; let refund=0, first=null; const fd=A.frontDoor&&A.frontDoor();
    s.coins-=tot;
    for (const k of keys){ const [t,id]=k.split(':'), q=CART[k];
      if (t==='p'){ P[id]+=PAN[id].q*q; got.push(PAN[id].i+(q>1?'×'+q:'')); continue; }
      for (let i=0;i<q;i++){ const f=ct().addItem&&ct().addItem(id,fd?fd.x:null,fd?fd.y:null); if (f){ if (!first) first=f; got.push(A.CATALOG[id].icon); } else { refund+=price(k); back.push(A.CATALOG[id].name); } } }
    if (refund){ s.coins+=refund; }
    st().buys=(st().buys||0)+1; CART={}; const el=$('twShop'); if (el) el.remove();
    A.sprDirty(); A.moved&&A.moved(); A.sfx&&A.sfx.coin&&A.sfx.coin(); A.save(); A.hud();
    A.toast(`🛍️ הקניות בבית: ${got.join(' ')}${back.length?` · אין מקום ל${back.join(', ')}, הכסף חזר (${refund})`:''}`,3800);
    if (first) A.glideXY(first.x+.5,first.y+.5,0,2.4,0.42);
    const P2=CP(); if (P2&&P2.log) P2.log('🛒',`קניות בחנות החיות: ${tot} כפונים`); }
  const QZ=[
    {q:'איזה שק אוכל הכי טוב לחתול?',o:[['🌽','תירס, סויה, עוף',0],['🍗','עוף, הודו, ביצה',1],['🍬','עוף, סוכר, צבע מאכל',0]],ok:'נכון! חתולים טורפים: בשר צריך להיות ראשון ברשימה, בלי סוכר ובלי צבעים.',no:'מה שכתוב ראשון ברשימה הוא מה שיש הכי הרבה. אצל חתולים זה צריך להיות בשר.'},
    {q:'איזה חול לקנות?',o:[['🌸','חול בניחוח לבנדר',0],['🪣','חול מתגבש בלי ריח',1],['🏜️','חול מהגינה',0]],ok:'נכון! לחתול יש אף רגיש בהרבה משלנו. ריח חזק יכול להרחיק אותו מהארגז.',no:'בושם בחול מרחיק חתולים מהארגז. בלי ריח, מתגבש, ונקי.'},
    {q:'מה החתול שותה?',o:[['🥛','חלב פרה בצלוחית',0],['🧃','מיץ',0],['💧','מים טריים, רחוק מהאוכל',1]],ok:'נכון! רוב החתולים הבוגרים לא מעכלים חלב. מים טריים, ועדיף רחוק מהאוכל או מזרקה.',no:'חלב פרה עושה לרוב החתולים בעיות בבטן. מים טריים, תמיד.'},
    {q:'איזה צעצוע אפשר להשאיר לבד עם החתולים?',o:[['🧶','חוט צמר ארוך',0],['🔔','כדור עם פעמון',1],['➰','גומיות שיער',0]],ok:'נכון! חוטים, גומיות וסרטים רק במשחק יחד ואז מחביאים. חוט שנבלע מסוכן מאוד.',no:'חוט או גומייה שנבלעים מסוכנים מאוד. משחקים בהם רק יחד, ומחביאים אחרי.'},
    {q:'כמה חטיפים ביום?',o:[['🛍️','שקית שלמה',0],['🍗','כמה בודדים, כפרס',1],['😺','כל פעם שמבקש',0]],ok:'נכון! חטיפים הם מעט מהאוכל של היום. מצוין לאימון, למנשא ולמצמוץ.',no:'יותר מדי חטיפים זה משקל עודף. כמה בודדים ביום, כפרס.'} ];
  function quiz(){ const t=st(), d=S().day|0; if (t.qd===d) return; const Q=QZ[(t.qn||0)%QZ.length]; let e=$('twQz'); if (e) e.remove();
    e=document.createElement('div'); e.id='twQz'; e.setAttribute('role','dialog'); e.setAttribute('aria-label','לקרוא תווית');
    e.innerHTML=`<div class="in"><h3>🏷️ לקרוא תווית</h3><p>${esc(Q.q)}</p><div class="bags">${Q.o.map((o,i)=>`<button type="button" data-o="${i}"><span aria-hidden="true">${o[0]}</span>${esc(o[1])}</button>`).join('')}</div><p id="twQr" aria-live="polite"></p><div class="twRow"><button type="button" class="twGh" data-c>סגירה</button></div></div>`;
    document.body.appendChild(e); const close=()=>{ e.remove(); renderShop(); }; e.querySelector('[data-c]').onclick=close; e.addEventListener('click',ev=>{ if (ev.target===e) close(); });
    e.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{ if (t.qd===d) return; const o=Q.o[+b.dataset.o]; t.qd=d; t.qn=(t.qn||0)+1; const r=$('twQr');
      e.querySelectorAll('[data-o]').forEach(x=>{ if (Q.o[+x.dataset.o][2]) x.classList.add('ok'); }); if (!o[2]) b.classList.add('no');
      if (o[2]){ let pz=''; if (!t.disc){ t.disc=1; pz='🏷️ קיבלתם כרטיס מועדון: 10% הנחה על הכל, לתמיד.'; } else { pan().treat+=2; pz='🍗 שולה הוסיפה 2 חטיפים במתנה.'; } r.textContent=Q.ok+' '+pz; A.sfx&&A.sfx.coin&&A.sfx.coin(); }
      else r.textContent=Q.no+' מחר שאלה חדשה.';
      A.save(); }); }
  const PREV=new Map();
  function serve(c){ const P=pan(); if (!c) return; if (P.wet>0 && (c.needs.water<60 || !P.prem)){ P.wet--; c.needs.water=Math.min(100,c.needs.water+15); }
    else if (P.prem>0){ P.prem--; c.needs.fun=Math.min(100,c.needs.fun+5); A.addHeart(c); } else return;
    if (Math.random()<0.25) A.say(c,'😋',{meow:false}); }
  function pantryTick(){ const s=S(), P=pan();
    for (const f of s.furn){ if (f.type==='food'){ const k='s'+f.id, p=PREV.get(k); if (p!=null && f.stock<p){ for (let i=0;i<p-f.stock && i<3;i++){ const c=s.cats.find(x=>x.act&&x.act.fid===f.id&&x.act.type==='eat'); serve(c); } } PREV.set(k,f.stock); }
      else if (f.type==='litter'||f.type==='litterx'){ const k='d'+f.id, p=PREV.get(k), d=f.dirt||0; let nd=d;
        if (p!=null){ if (d>p && P.sand>0){ nd=p+(d-p)*0.7; f.dirt=nd; } else if (p>=0.3 && d<p-0.25 && d<0.1 && P.sand>0) P.sand--; }
        PREV.set(k,nd); } } }
  const treats=()=>pan().treat, useTreat=()=>{ const P=pan(); if (P.treat>0){ P.treat--; return true; } return false; };
  const grOpen=()=>!story() || lv()>=OPEN_LV;
  const isLong=c=>LONG.includes(lkOf(c)), isSph=c=>lkOf(c)==='sphynx';
  const SV={ b:{i:'🪮',n:'הברשה וקשרים',p:8}, n:{i:'✂️',n:'ציפורניים',p:6}, w:{i:'🛁',n:'רחצה',p:12} };
  const GDEST={ t:'מספרה', n:'המספרה של חנה', to:'למספרה של חנה', ic:'✂️', pos:[50,11], go:'🗺️ יוצאים למספרה של חנה',
    cost:(c,T)=>T&&T.gs?T.gs.sum:0,
    tipGo:'בדרך: המנשא מכוסה בשמיכה שמריחה מהבית. קול רגוע, בלי מוזיקה רועשת.',
    tipBack:'בבית: פותחים את הדלת ונותנים לצאת לבד. אחרי מספרה החתול מריח אחרת לשאר החבורה, אז לפעמים יש קצת לחישות. זה עובר.',
    screen:(c,T,api)=>grScreen(c,T,api), fin:(c,T,cost)=>grFin(c,T,cost) };
  let DREG=null; function ensureDest(){ const V=VT(); if (V && V.dest && DREG!==V){ V.dest('groom',GDEST); DREG=V; } return V; }
  function stressK(c){ let k=1; if (has(c,'shy')) k*=1.5; if (has(c,'pampered')) k*=0.6; if (has(c,'sleepy')) k*=0.8; if (has(c,'playful')) k*=1.2; if (has(c,'climber')) k*=1.1; return k*(1.2-0.5*trust(c)/100); }
  function bathOk(c,gs){ if (isSph(c)) return [true,'ספינקס צריך רחצה: אין פרווה שתספוג את השומן של העור.'];
    if ((has(c,'pampered')||has(c,'sleepy')) && trust(c)>=50 && gs.stress<45) return [true,`${nm(c)} ${G(c,'רגוע','רגועה')} מספיק לרחצה קצרה במים פושרים. לא חובה: חתולים מנקים את עצמם.`];
    return [false,`לא היום: ${nm(c)} לא ${G(c,'אוהב','אוהבת')} מים. חתולים מנקים את עצמם, ורחצה רק כשבאמת צריך.`]; }
  function groomPick(){ const s=S(); if (grOpen()) seen('groom'); if (!grOpen()){ A.toast(`✂️ המספרה של חנה נפתחת בשלב ${OPEN_LV}`); return; } const V=ensureDest();
    if (!V){ A.toast('✂️ המספרה עוד נטענת, רגע'); return; } if (V.busy()){ A.toast('🧳 כבר יש חתול במנשא. קודם מסיימים את הנסיעה הזאת'); return; }
    const g=st().g, cs=s.cats.filter(c=>!(g&&g.id===c.id)).sort((a,b)=>(isLong(b)*40+(100-(b.g8==null?60:b.g8)))-(isLong(a)*40+(100-(a.g8==null?60:a.g8)))).slice(0,6);
    popup({i:'✂️',t:'המספרה של חנה',x:'את מי לוקחים לטיפוח? (במנשא, כמו לד״ר מאיה) ארוכי שיער צריכים את זה הכי הרבה. אפשר גם בבית, לאט: טיפוח בעיגול של החתול.',
      b:cs.map(c=>[`${isLong(c)?'🪮':isSph(c)?'🛁':'✂️'} ${nm(c)} · ✨${Math.round(c.g8==null?60:c.g8)}`,()=>{ setTimeout(()=>{ const V2=ensureDest(); if (V2) V2.trip(c,'groom'); },60); }]).concat([['לא עכשיו']])}); }
  function grScreen(c,T,api){ closeAll(true); s0=S(); const gs=T.gs={ sum:0, done:{}, stress:T.stress, g0:c.g8==null?60:c.g8, k:stressK(c), pz:0 };
    const el=document.createElement('div'); el.id='twGr'; el.setAttribute('role','dialog'); el.setAttribute('aria-label','המספרה של חנה'); document.body.appendChild(el);
    const sayH=t=>{ const b=el.querySelector('#twHs'); if (b) b.textContent=t; };
    let mode='menu', knots=[], paws=0, holdT=0;
    const kn=isSph(c)?0:isLong(c)?3:1;
    function upd(){ const sb=el.querySelector('#twSb'), cb=el.querySelector('#twCb'); if (sb) sb.style.width=gs.stress+'%'; if (cb){ const g=coatNow(); cb.style.width=g+'%'; } const sm=el.querySelector('#twSum'); if (sm) sm.innerHTML=`${CO}${gs.sum}`; }
    function coatNow(){ let g=gs.g0; if (gs.done.b) g=Math.max(g,100); if (gs.done.w) g=Math.max(g,isSph(c)?100:95); if (gs.done.n) g=Math.min(100,g+5); return Math.round(g); }
    const tooMuch=()=>gs.stress>=85;
    function addS(n){ gs.stress=cl(gs.stress+n*gs.k,0,100); upd(); if (tooMuch() && !gs.stop){ gs.stop=1; sayH(`עוצרים כאן. ${nm(c)} ${G(c,'התאמץ','התאמצה')} מספיק להיום, ועדיף לסיים ברגע טוב. את השאר בבית או בפעם הבאה.`); } }
    function draw(){ el.innerHTML=`<div class="hd"><h2>✂️ המספרה של חנה</h2><span class="twCo">${CO}${coins()}</span></div><div class="twBody">
      <div class="twWho"><div class="av" aria-hidden="true">💇‍♀️</div><div class="bub"><b>חנה</b><span id="twHs"></span></div></div>
      <div class="twMet"><div>😰 לחץ<i><b id="twSb" style="background:#e8925a;width:${gs.stress}%"></b></i></div><div>✨ פרווה<i><b id="twCb" style="background:#c98abf;width:${coatNow()}%"></b></i></div></div>
      <div class="twTab"><div class="tbl"></div><canvas width="300" height="300" aria-label="${esc(nm(c))} על שולחן הטיפוח"></canvas><div class="fx" id="twFx"></div></div>
      <div id="twCtl"></div></div>
      <div class="twFoot"><div class="sum">לתשלום: <b id="twSum">${CO}${gs.sum}</b></div><button type="button" class="twGo" data-home>🧳 הביתה</button></div>`;
      face(el.querySelector('canvas'),c); el.querySelector('[data-home]').onclick=finishUp; ctl(); upd(); }
    function ctl(){ const box=el.querySelector('#twCtl'); if (!box) return; const fx=el.querySelector('#twFx'); el.querySelectorAll('.twTab .mk').forEach(m=>m.remove()); if (fx) fx.textContent='';
      if (mode==='menu'){ const [bok,bwhy]=bathOk(c,gs), cn=k=>coins()>=gs.sum+SV[k].p;
        const row=(k,dis,sub)=>`<button type="button" data-sv="${k}" class="${gs.done[k]?'done':''}" ${dis||gs.done[k]?'disabled':''}><span aria-hidden="true">${SV[k].i}</span><span><b>${SV[k].n}${gs.done[k]?' ✔':''}</b><small>${esc(sub)} · ${SV[k].p} כפונים</small></span></button>`;
        box.innerHTML=`<div class="twSv">${row('b',kn===0||tooMuch()||!cn('b'),kn===0?'אין פרווה לסרק':kn>1?'ארוך שיער: יש קשרים':'סירוק עדין')}${row('n',tooMuch()||!cn('n'),'4 כפות, לאט')}${row('w',!bok||tooMuch()||!cn('w'),bok?'מים פושרים, קצר':'לא היום')}
          <button type="button" data-sv="z"><span aria-hidden="true">😌</span><span><b>הפסקה</b><small>מצמוץ איטי וליטוף · חינם</small></span></button></div>`;
        box.querySelectorAll('[data-sv]').forEach(b=>b.onclick=()=>pick(b.dataset.sv));
        if (!gs.said){ gs.said=1; sayH(`שלום ${nm(c)}! קודם ${G(c,'נותנים לו','נותנים לה')} לרחרח את השולחן. ${isSph(c)?'ספינקס? אז רחצה ונגוב אוזניים.':isLong(c)?'פרווה ארוכה: נחפש קשרים בעדינות.':'פרווה קצרה: סירוק עדין וציפורניים.'} ${bok&&!isSph(c)?'':bwhy}`); } }
      else if (mode==='b'){ box.innerHTML=`<p style="text-align:center;margin:4px 0">נוגעים בכל 🧶 כדי לפרום קשר. בעדינות, מהקצה פנימה.</p><div class="twRow"><button type="button" class="twGh" data-back>חזרה</button></div>`; box.querySelector('[data-back]').onclick=()=>{ mode='menu'; ctl(); };
        const tab=el.querySelector('.twTab'), P=[[-38,-34],[40,-12],[2,40],[-44,30],[42,44]]; knots=[]; for (let i=0;i<kn;i++){ const m=document.createElement('button'); m.type='button'; m.className='mk'; m.textContent='🧶'; m.setAttribute('aria-label','קשר בפרווה'); m.style.left=`calc(50% + ${P[i][0]}px)`; m.style.top=(89+P[i][1])+'px';
          m.onclick=()=>{ if (m.classList.contains('done')) return; m.classList.add('done'); m.textContent='✨'; knots.push(i); addS(isLong(c)?6:4); A.sfx&&A.sfx.pop&&A.sfx.pop();
            if (knots.length>=kn){ gs.done.b=1; gs.sum+=SV.b.p; sayH(isLong(c)?'כל הקשרים בחוץ. קשרים כואבים כי הם מושכים את העור: ארוכי שיער צריכים הברשה כל יום, כמה דקות.':'מבריק. חתול קצר שיער מסתדר עם סירוק פעם בשבוע, ובעונת נשירה יותר.'); mode='menu'; setTimeout(ctl,500); upd(); } else sayH(`עוד ${kn-knots.length}. לאט, ${nm(c)} ${G(c,'מרגיש','מרגישה')} כל משיכה.`); };
          tab.appendChild(m); } }
      else if (mode==='n'){ box.innerHTML=`<p style="text-align:center;margin:4px 0">כף אחרי כף: לוחצים קלות על הכרית, הציפורן יוצאת, וגוזזים רק את הקצה השקוף.</p><div class="twPaws">${[0,1,2,3].map(i=>`<button type="button" data-p="${i}" aria-label="כף ${i+1}" class="${i<paws?'done':''}">🐾</button>`).join('')}</div><div class="twRow"><button type="button" class="twGh" data-back>חזרה</button></div>`;
        box.querySelector('[data-back]').onclick=()=>{ mode='menu'; ctl(); };
        box.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{ if (b.classList.contains('done')) return; b.classList.add('done'); paws++; addS(4); A.sfx&&A.sfx.tick&&A.sfx.tick();
          if (paws>=4 || (gs.stress>=70 && paws>=2)){ gs.done.n=1; gs.sum+=SV.n.p; sayH(paws>=4?'כל הכפות. גוזזים רק את הקצה השקוף, אף פעם לא את החלק הוורוד. עמוד גירוד עושה את השאר.':'שתי כפות היום מספיק. את השאר בבית, כף אחת ביום עם חטיף.'); mode='menu'; setTimeout(ctl,400); upd(); } }); }
      else if (mode==='w'){ box.innerHTML=`<p style="text-align:center;margin:4px 0">מים פושרים, בלי ראש. לוחצים ומחזיקים בעדינות 2 שניות.</p><button type="button" class="twHold" style="--p:0"><span>🛁<br>להחזיק</span></button><div class="twRow"><button type="button" class="twGh" data-back>חזרה</button></div>`;
        box.querySelector('[data-back]').onclick=()=>{ mode='menu'; ctl(); }; const h=box.querySelector('.twHold'); let t0=0, raf=0;
        const stop=()=>{ cancelAnimationFrame(raf); if (!t0) return; const d=(performance.now()-t0)/1000; t0=0; if (d<1.9){ h.style.setProperty('--p',0); sayH('מהר מדי. מים זה מפחיד, אז לאט ובקול רגוע.'); } };
        h.onpointerdown=e=>{ e.preventDefault(); t0=performance.now(); if (fx) fx.textContent='🫧 🫧 🫧'; const step=()=>{ if (!t0) return; const d=(performance.now()-t0)/1000; h.style.setProperty('--p',cl(d/2*100,0,100)); if (d>=2){ t0=0;
            gs.done.w=1; gs.sum+=SV.w.p; addS(isSph(c)?6:14); gs.bath=1; sayH(isSph(c)?'נקייה ורכה. מייבשים מיד במגבת חמה: ספינקס מתקררת מהר.':'קצר ומוצלח. מייבשים במגבת, בחדר חם, ולא משאירים רטוב.'); if (fx) fx.textContent='🧺'; mode='menu'; setTimeout(ctl,600); upd(); return; } raf=requestAnimationFrame(step); }; raf=requestAnimationFrame(step); };
        h.onpointerup=stop; h.onpointerleave=stop; h.onpointercancel=stop; } }
    function pick(k){ if (k==='z'){ const t=performance.now(); if (t-gs.pz<3000){ sayH('עוד רגע של שקט…'); return; } gs.pz=t; gs.stress=cl(gs.stress-15,0,100); if (gs.stop && gs.stress<70){ gs.stop=0; } sayH(`${nm(c)} ${G(c,'מצמץ','מצמצה')} בחזרה. נשימה. ממשיכים רק אם ${G(c,'הוא','היא')} רגוע${G(c,'','ה')}.`); upd(); ctl(); return; }
      if (tooMuch()){ sayH(`עוצרים כאן להיום. ${nm(c)} ${G(c,'צריך','צריכה')} הפסקה: 😌, או הביתה.`); ctl(); return; } if (gs.done[k]) return; if (coins()<gs.sum+SV[k].p){ A.toast('חסרים כפונים'); return; } mode=k; ctl(); }
    function finishUp(){ T.stress=gs.stress; T.sulkAdd=(gs.stress>60?0.1:0)+(gs.bath&&!isSph(c)?0.1:0); const any=gs.done.b||gs.done.n||gs.done.w;
      if (!any){ el.remove(); A.toast(`🗺️ רק ביקור היכרות: ${nm(c)} ${G(c,'הכיר','הכירה')} את חנה. בחינם`,2600); api.home(); return; }
      const box=el.querySelector('#twCtl'); box.innerHTML=`<div class="twBA"><figure class="bf"><canvas width="192" height="192"></canvas>לפני</figure><figure><canvas width="192" height="192"></canvas><span class="sp" aria-hidden="true">✨</span>אחרי</figure></div><div class="twRow"><button type="button" class="twGo" data-ok>🧳 הביתה (${gs.sum} כפונים)</button></div>`;
      box.querySelectorAll('canvas').forEach(cv=>face(cv,c)); el.querySelector('[data-home]').remove(); sayH(`הנה ${G(c,'הוא','היא')}! ${gs.done.b?'בלי קשרים, ':''}${gs.done.n?'ציפורניים קצרות, ':''}${gs.done.w?'נקי'+G(c,'','ה')+' ורכ'+G(c,'','ה')+', ':''}ומגיע${G(c,'','ה')} חטיף.`);
      box.querySelector('[data-ok]').onclick=()=>{ el.remove(); api.home(); }; }
    draw(); }
  function grFin(c,T,cost){ const t=st(), gs=T&&T.gs?T.gs:{done:{b:!isSph(c),n:1,w:isSph(c)}}; const d=gs.done, now=gt(); if (!d.b && !d.n && !d.w) return;   // only a get-to-know visit
    let g=c.g8==null?60:c.g8; if (d.b||d.w) g=100; if (d.n) g=Math.min(100,g+5); c.g8=g; c.gl8=c.gl8||{}; if (d.b) c.gl8.b=now; if (d.n) c.gl8.n=now; if (d.w) c.gl8.w=now;
    if (d.b||d.w) t.gr[c.id]=+(now+3).toFixed(3); t.grN=(t.grN||0)+1;
    try{ const r=R8(); if (r&&r.xp) r.xp(c,2); }catch(e){}
    const C=S().camp; if (C && C.du && C.du[c.id]!=null && d.b && isLong(c)) C.du[c.id]=now;
    if (C && d.w && isSph(c)){ C.du=C.du||{}; C.du[c.id]=now; }   // 0.9.2-alpha.5: a bath at Hana's is the sphynx bath duty too   // a long-hair brushing duty counts, like at home
    A.addHeart(c); setTimeout(()=>A.addHeart(c),250);
    A.toast(`✨ ${nm(c)} ${G(c,'חזר','חזרה')} מהמספרה ${d.b||d.w?G(c,'מבריק','מבריקה'):G(c,'מטופח','מטופחת')}${d.b||d.w?'. הפרווה נשארת יפה 3 ימים':''}`,3000);
    const P=CP(); if (P&&P.log) P.log('✂️',`${nm(c)} במספרה של חנה${cost?` (${cost})`:''}`); try{ A.buildCard(); }catch(e){} }
  const esOpen=()=>!story() || lv()>=OPEN_LV;
  const gcat=()=>{ const g=st().g; if (!g) return null; const c=S().cats[g.id]; return c && c.gst ? c : null; };
  let ADD=false;
  const blocks=()=>!!st().g && !ADD;
  const guestIn=()=>{ const c=gcat(); return c?nm(c):''; };
  const LIST=[['f','🥣','האוכל של מוצי','מהשקית של אסתר'],['w','💧','מים טריים','קערה נקייה'],['l','🧹','ארגז נקי','כל הארגזים'],['p','🧶','לשבת איתו','משחק וליטוף']];
  const TWIST={ hide:{p:'מוצי נכנס מתחת למיטה ולא יוצא 🙈',o:[['😌 להשאיר לו מחבוא ושקט',10,'נכון. בבית זר חתול צריך מחבוא. הוא יוצא כשהוא מוכן, ואז מקבל חטיף.'],['🔦 להוציא אותו החוצה',-4,'אסתר כתבה ברשימה: לא מושכים. נותנים לו לצאת לבד, עם שקט ואוכל קרוב.']]},
    food:{p:'מוצי לא נגע באוכל של הבוקר',o:[['🌡️ לחמם מעט את הרטוב, כמו אצל אסתר',10,'מצוין. ריח חזק יותר פותח תיאבון. ואם חתול לא אוכל יממה שלמה, מתקשרים לוטרינר.'],['🔁 להחליף לאוכל אחר',2,'החלפה פתאומית יכולה לעשות בטן רגישה. עדיף מה שהוא רגיל אליו.'],['⏳ לחכות לערב ולבדוק',5,'אפשר לחכות כמה שעות. אם לא אוכל עד מחר, לוטרינר.']]} };
  function esther(talk){ const g=st().g, t=st(), es=t.es; if (esOpen()) seen('esther');
    if (g){ popup({i:'👵',who:'esther',t:'אסתר בטלפון',x:`איך מוצי? אני חוזרת ${g.t1-gt()>1?'מחרתיים':'מחר'}. תודה שאתם שומרים עליו ${'💛'.repeat(Math.max(1,es.f||0))}`,b:[['📝 הרשימה של אסתר',()=>{ setTimeout(panel,80); }],['👍']]}); return; }
    if (!esOpen()){ if (talk) talk(); else A.toast('👵 אסתר לא בבית'); return; }
    if ((es.next||0)>gt()){ popup({i:'👵',who:'esther',t:'אסתר',x:`${es.n?'מוצי עוד מדבר עליכם. ':''}אני כאן למטה אם תצטרכו משהו.${es.f?' '+'💛'.repeat(es.f):''}`,b:(talk?[['💬 לדבר',()=>{ setTimeout(talk,80); }]]:[]).concat([['👋']])}); return; }
    offer(talk); }
  function offer(talk){ const s=S(), t=st(), es=t.es; es.asked=1; const P=CP(), cap=P&&P._t&&P._t.cap?P._t.cap():A.MAXC; const full=s.cats.length>=Math.min(cap,A.MAXC);
    popup({i:'👵',who:'esther',t:'אסתר צריכה עזרה',x:`אני נוסעת לבת שלי בחיפה ליומיים, ובדיוק צובעים אצלי בבית. ריח של צבע זה לא בשביל חתול. תוכלו לשמור על מוצי אצלכם? השארתי רשימה.${full?' (הבית מלא עכשיו: אין מקום לאורח)':''}`,
      b:(full?[]:[['🐾 בטח, נשמור עליו',()=>{ setTimeout(accept,80); }]]).concat([['לא הפעם',()=>{ es.next=gt()+2; A.toast('👵 אסתר: אין בעיה, אמצא מישהו. תודה!'); }]]).concat(talk?[['💬 לדבר',()=>{ setTimeout(talk,80); }]]:[])}); }
  function accept(){ const s=S(), t=st(), es=t.es; if (t.g) return; const have=s.cats.map(c=>c.lk!=null?c.lk:c.id); const lk=[7,5,11,0].find(k=>!have.includes(k)); const L=lk==null?7:lk;
    ADD=true; let c=null; try{ c=A.addCat(L,'מוצי'); }finally{ ADD=false; } if (!c){ A.toast('אין מקום בבית לאורח עכשיו'); return; }
    c.gst=1; c.g8=75; c.b8={x:10,d:s.day,t:0}; for (const k in c.needs) c.needs[k]=Math.max(c.needs[k],70);
    const now=gt(); t.g={ id:c.id, lk:L, t0:+now.toFixed(3), t1:+(now+2).toFixed(3), d:0, ok:{}, com:45, tot:0, tw:'hide', twd:0 }; es.n=(es.n||0)+1;
    hideGuest(c); const P=CP(); if (P&&P.log) P.log('👵',`מוצי של אסתר אצלנו ליומיים`);
    popup({i:'🐾',who:'esther',t:'מוצי הגיע לביקור',x:'הנה הוא, עם האוכל שלו והשמיכה שלו. בבוקר רטוב, בערב יבש, ומים טריים. הוא קצת ביישן בהתחלה. (טיפ: בדרך כלל עדיף שמטפל יבוא לבית של החתול. הפעם יש צבע בבית, אז מוצי אצלכם: חדר שקט, מחבוא והאוכל שלו.)',b:[['📝 לרשימה',()=>{ setTimeout(panel,80); }],['👍']]});
    A.cats&&A.cats(); A.save(); A.hud(); hud(); }
  function hideGuest(c){ const s=S(); let best=null, bd=1e9; for (const f of s.furn){ if (!['bed','sofa','armchair','closet','box','catbed'].includes(f.type)) continue; const d=Math.hypot(f.x-c.x,f.y-c.y); if (d<bd){ bd=d; best=f; } }
    if (!best) return; const x=best.x+0.5+(best.type==='bed'?0.5:0), y=best.y+0.5, sp=A.walk(Math.floor(x),Math.floor(y))?[x,y]:null; if (sp){ try{ A.startAct(c,{type:'floor',x:sp[0],y:sp[1],z:0,pace:'brisk'}); }catch(e){} }
    setTimeout(()=>{ if (gcat()===c) A.say(c,'🙈',{force:true,meow:false}); },1200); }
  function dayEnd(g){ const n=Object.keys(g.ok).length; g.tot+=n; g.com=cl(g.com+(n>=3?4:n>=2?0:-14)+(g.twd===0?-3:0),0,100); }
  function check(k){ const g=st().g, c=gcat(); if (!g||!c||g.ok[k]) return; g.ok[k]=1; g.com=cl(g.com+6,0,100);
    if (k==='f'){ c.needs.food=Math.max(c.needs.food,88); A.say(c,'😋',{force:true,meow:false}); }
    else if (k==='w'){ c.needs.water=100; }
    else if (k==='l'){ let n=0; for (const f of S().furn) if ((f.type==='litter'||f.type==='litterx') && (f.dirt||0)>0){ f.dirt=0; n++; } A.toast(n?`🧹 ${n} ארגזים נקיים`:'🧹 הארגזים כבר נקיים'); }
    else if (k==='p'){ c.needs.fun=Math.min(100,c.needs.fun+25); A.addHeart(c); if (useTreat()){ g.com=cl(g.com+3,0,100); A.toast('🍗 מוצי קיבל חטיף מהחנות'); } try{ const r=R8(); if (r&&r.xp) r.xp(c,2); }catch(e){} }
    A.sfx&&A.sfx.pop&&A.sfx.pop(); A.save(); panel(true); hud(); }
  function twist(i){ const g=st().g; if (!g||g.twd) return; const T=TWIST[g.tw], o=T.o[i]; g.twd=o[1]>=5?1:0; g.com=cl(g.com+o[1],0,100); if (o[1]<5){ g.twLast=i; }
    if (g.tw==='hide' && i===0){ const c=gcat(); if (c) setTimeout(()=>{ if (gcat()===c){ try{ A.endAct(c,0.5); }catch(e){} A.say(c,'😺',{force:true,meow:false}); } },4000); }
    const el=$('twGu'); const tp=el&&el.querySelector('.tw'); if (tp) tp.innerHTML=`<p>${esc(T.p)}</p><div class="note">${o[1]>=5?'✔':'💡'} ${esc(o[2])}</div>${o[1]<5?'<button type="button" data-again>לנסות דרך אחרת</button>':''}`;
    const ag=tp&&tp.querySelector('[data-again]'); if (ag) ag.onclick=()=>{ panel(true); }; A.save(); hud(); }
  function panel(keep){ const g=st().g, c=gcat(); let el=$('twGu'); if (!g||!c){ if (el) el.remove(); return; } if (el && !keep){ el.remove(); el=null; }
    if (!el){ el=document.createElement('div'); el.id='twGu'; el.setAttribute('role','dialog'); el.setAttribute('aria-label','הרשימה של אסתר'); document.body.appendChild(el); }
    const day=Math.min(2,g.d+1), T=TWIST[g.tw];
    el.innerHTML=`<h3><canvas width="84" height="84"></canvas><span>📝 הרשימה של אסתר <small style="font-weight:400;color:#8a6c55">· יום ${day}/2</small></span><button type="button" class="twGh" data-x style="min-height:36px">סגירה</button></h3>
      <div class="twMet"><div>💛 מוצי מרגיש בבית<i><b style="background:#e3a94a;width:${g.com}%"></b></i></div></div>
      <div class="chk">${LIST.map(([k,i,n,s])=>`<button type="button" data-k="${k}" class="${g.ok[k]?'done':''}" ${g.ok[k]?'disabled':''}><span aria-hidden="true">${g.ok[k]?'✔':i}</span><span><b>${n}</b><br><small>${s}</small></span></button>`).join('')}</div>
      ${T&&!g.twd?`<div class="tw"><p>${esc(T.p)}</p>${T.o.map((o,i)=>(g.twLast===i?'':`<button type="button" data-t="${i}">${esc(o[0])}</button>`)).join('')}</div>`:''}
      <div class="note">כל יום: 4 נגיעות ברשימה. מחר משהו קטן משתנה. אסתר חוזרת בעוד ${Math.max(0,Math.ceil((g.t1-gt())*24))} שעות משחק.</div>`;
    face(el.querySelector('canvas'),c); el.querySelector('[data-x]').onclick=()=>{ el.remove(); hud(); }; if (!keep) try{ A.glideXY(c.x,c.y,c.z||0,2.6,0.26); }catch(e){}
    el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>check(b.dataset.k)); el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>twist(+b.dataset.t)); }
  function hud(){ const s=S(); let b=$('twGuB'); const g=s&&st().g, c=g&&gcat();
    if (!c || A.inScreen()){ if (b) b.remove(); return; }
    if (!b){ b=document.createElement('button'); b.id='twGuB'; b.type='button'; b.onclick=()=>panel(); document.body.appendChild(b); }
    const n=Object.keys(g.ok).length, t=`<i aria-hidden="true">🐾</i>מוצי ${n}/4`; if (b.dataset.h!==t){ b.dataset.h=t; b.innerHTML=t; b.setAttribute('aria-label',`מוצי של אסתר: ${n} מתוך 4 ברשימה של היום`); } b.classList.toggle('want', n<2); }
  function leave(early){ const s=S(), t=st(), g=t.g, c=gcat(); if (!g) return; if (!early) dayEnd(g);
    const id=g.id, com=g.com, tot=g.tot, es=t.es;
    if (c && id===s.cats.length-1){ try{ const r=R8(); if (r&&r.ringClose) r.ringClose(); }catch(e){} try{ if (A.selCat===id){ A.closeSheet('catCard'); A.setSel(null); } }catch(e){}
      s.cats.pop(); if (Array.isArray(s.names)) s.names.length=Math.min(s.names.length,s.cats.length);
      const V=s.vet; if (V) for (const k of ['fam','last','sulk']) if (V[k]) delete V[k][id];
      const C=s.camp; if (C){ for (const k of ['du','tr','trT']) if (C[k]) delete C[k][id]; for (const k of ['met','vacd']) if (Array.isArray(C[k])) C[k]=C[k].filter(x=>x!==id); for (const k of ['hide','sickId','sph','nightC']) if (C[k]===id) C[k]=null; }
      const E=s.ev; if (E){ if (E.sick) delete E.sick[id]; if (E.st) delete E.st[id]; if (Array.isArray(E.fr)) E.fr=E.fr.filter(k=>!String(k).split('-').includes(String(id))); }
      if (s.lang) for (const k in s.lang) if (s.lang[k]===id) delete s.lang[k];
      delete t.gr[id]; }
    else if (c){ c.gst=0; }   // cannot happen (newcomers wait while he stays); never leave a broken list behind
    t.g=null; es.next=gt()+(early?3:2.5); const el=$('twGu'); if (el) el.remove(); hud(); A.cats&&A.cats(); A.sprDirty();
    const P=CP(); if (early){ s.coins+=10; if (P&&P.log) P.log('👵','אסתר חזרה מוקדם'); popup({i:'👵',who:'esther',t:'אסתר חזרה קצת מוקדם',x:'הצבע כבר יבש, אז באתי לקחת אותו. מוצי קצת התגעגע הביתה, וזה בסדר גמור. בפעם הבאה אכין רשימה קצרה יותר. הנה 10 כפונים על הטרחה.',b:[['💛 תודה, אסתר']]}); }
    else { const pay=20+6*tot+(com>=70?10:0); s.coins+=pay; es.f=Math.min(5,(es.f||0)+(com>=70?2:com>=40?1:0)); let gift='';
      if (com>=55){ const GI=['catbed','toys','wand']; const k=GI[(es.n||0)%GI.length]; const fd=A.frontDoor&&A.frontDoor(); const f=ct().addItem&&ct().addItem(k,fd?fd.x:null,fd?fd.y:null); if (f){ gift=` ומתנה: ${A.CATALOG[k].icon} ${A.CATALOG[k].name}`; A.sprDirty(); } else { pan().treat+=10; gift=' ושקית חטיפים'; } }
      if (P&&P.log) P.log('👵',`מוצי חזר לאסתר · +${pay}`);
      popup({i:'🎁',who:'esther',vid:'esther-08',t:'אסתר חזרה מחיפה',x:`"אפיתי עוגיות, ולחתולים הבאתי משהו קטן." קיבלתם ${pay} כפונים${gift}. ${com>=70?'מוצי חזר רגוע ומרוצה':'מוצי חזר בשלום'}. חברות עם אסתר: ${'💛'.repeat(Math.max(1,es.f||0))}`,b:[['תודה ❤️']]}); }
    A.save(); A.hud(); }
  const seen=k=>{ const t=st(); t.seen=t.seen||{}; t.seen[k]=1; };
  function mapDecor(el){ const t=st(), sn=t.seen||{}; for (const k of ['shop','groom','esther']){ if (sn[k]) continue; if (k==='esther' && !esOpen()) continue; const b=el.querySelector(`[data-p="${k}"]`); if (b && !b.querySelector('.twNew')){ const e=document.createElement('em'); e.className='twNew'; e.textContent='חדש'; b.appendChild(e); } } }
  function card(c){ const t=st(), g=t.g;
    if (g && g.id===c.id && c.gst){ const n=Object.keys(g.ok).length; return `<div class="cpDuty twCard"><b>🐾 אורח של אסתר · יום ${Math.min(2,g.d+1)}/2</b><small>היום ברשימה: ${n}/4 · מרגיש בבית:</small><div class="bar"><i style="width:${g.com}%"></i></div><button type="button" data-tw="list">📝 הרשימה של אסתר</button></div>`; }
    if (!grOpen()) return ''; const sh=t.gr[c.id]&&t.gr[c.id]>gt();
    return `<div class="cpDuty twCard"><b>✂️ המספרה של חנה</b><small>${sh?`✨ מבריק${G(c,'','ה')} מהמספרה עוד ${Math.max(1,Math.ceil(t.gr[c.id]-gt()))} ימים`:isLong(c)?'ארוך שיער: הברשה בבית כל יום, ומספרה מדי פעם':isSph(c)?'ספינקס: רחצה מדי פעם':'סירוק וציפורניים'}</small><button type="button" data-tw="groom">✂️ למספרה במנשא</button></div>`; }
  function wire(c){ document.querySelectorAll('#catCard [data-tw]').forEach(b=>b.onclick=()=>{ const k=b.dataset.tw; if (k==='list'){ A.closeSheet('catCard'); panel(); return; }
      const V=ensureDest(); if (!V){ A.toast('✂️ המספרה עוד נטענת, רגע'); return; } V.trip(c,'groom'); }); }
  let acc=0, acc2=0;
  function closeAll(keepGu){ for (const id of ['twShop','twQz','twGr'].concat(keepGu?[]:['twGu'])){ const e=$(id); if (e) e.remove(); } }
  function tick(dt){ const s=S(); if (!s) return; if (s0 && s0!==s){ s0=null; closeAll(); }
    acc+=dt; if (acc<0.25) return; const d=acc; acc=0; const t=st(); ensureDest();
    pantryTick();
    for (const id in t.gr){ const c=s.cats[id]; if (!c || gt()>t.gr[id]){ delete t.gr[id]; continue; } if ((c.g8==null?60:c.g8)<85) c.g8=85; }
    acc2+=d; if (acc2<1) return; acc2=0;
    const g=t.g; if (g){ const c=gcat(); if (!c){ t.g=null; hud(); return; }
      const dd=Math.floor(gt()-g.t0); if (dd>g.d && dd<2){ dayEnd(g); g.d=dd; g.ok={}; g.tw='food'; g.twd=0; delete g.twLast; if (g.com<15){ if (!busyUI() && !(VT()&&VT().busy())) leave(true); } else { A.toast('📝 יום חדש עם מוצי: הרשימה של אסתר מחכה',2800); if ($('twGu')) panel(true); } hud(); A.save(); }
      if (A.catHappy(c)<15){ g.low=(g.low||0)+1; if (g.low>40){ g.low=0; g.com=cl(g.com-8,0,100); } } else g.low=0;
      if (gt()>=g.t1 && !busyUI() && !A.inScreen() && !(VT()&&VT().busy())) leave(false);
      else if (g.com<10 && gt()-g.t0>0.5 && !busyUI() && !A.inScreen() && !(VT()&&VT().busy())) leave(true);
      hud(); }
    else if (esOpen() && !t.es.asked && !A.inScreen() && !busyUI() && (story()? (s.camp.lv>=OPEN_LV && s.camp.intro) : (s.day>=2)) && Math.random()<0.02){ offer(null); } }
  function start(){ closeAll(); s0=S(); PREV.clear(); acc=acc2=0; if (!S()) return; const t=st(); if (t.g && !gcat()) t.g=null; ensureDest(); hud(); }

  return { start, tick, card, wire, blocks, guestIn, shop, groomPick, esther, treats, useTreat, hud, mapDecor,
    _t:{ st, needs, price, deal, CART:()=>CART, checkout, quiz, QZ, panel, check, twist, accept, offer, leave, gcat, grFin, stressK, bathOk, PREV, serve, dest:GDEST,
      endStay:()=>{ const g=st().g; if (g) g.t1=gt()-0.001; }, setDay:(n)=>{ const g=st().g; if (g) g.t0=gt()-n-0.001; } } };
};
