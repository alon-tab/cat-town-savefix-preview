window.CTCAMP=function(A){
  'use strict';
  const $=id=>document.getElementById(id), esc=A.esc, R=a=>Math.random()*a, pick=a=>a[Math.floor(Math.random()*a.length)];
  const HCATS=()=>A.S.cats;   
  const S=()=>A.S, LK=c=>A.look(c).look, CL=lk=>A.CAT_LOOKS[lk], tier=c=>A.tierOf(c.lk!=null?c.lk:c.id);
  let GT=0, HAS=new Set(), acc=0, accH=0;
  const gt=()=>{ const s=S(); return s.day+s.time/24; };
  const nm=c=>A.catName(c), G=(c,m,f)=>A.look(c).g==='f'?f:m;
  const CAP=[9,11,13,15,17,20];
  const cap=()=>Math.max(CAP[S().home]||9, 0);
  const CH={ rachel:{i:'💌',n:'דודה רחל',r:'',v:[1.15,0.95]}, shimoni:{i:'👴',n:'מר שמעוני',r:'בעל הבית',v:[0.75,1.0]}, maya:{i:'👩‍⚕️',n:'ד״ר מאיה',r:'הווטרינרית',v:[1.1,1.0]},
    roni:{i:'🧑‍🦱',n:'רוני',r:'עמותת "חתולי השכונה"',v:[0.95,1.08]}, esther:{i:'👵',n:'אסתר',r:'השכנה מלמטה',v:[1.25,0.92]} };
  const RONI6={ bor:['בטח! יש לי מחסן שלם של מנשאים. קחו כמה שצריך, עם שמיכות. תחזירו כשכולם מסודרים בבית החדש.','roni-17'],
    ret:['תודה שהחזרתם, ועוד נקיים! מחר אחד מהם ייקח גור לווטרינר.','roni-18'], out:['כשהם מסודרים, תחזירו לי את המנשאים? יש חתולים שמחכים להם.','roni-19'],
    arr:['הגעתם! עכשיו לאט. אף אחד לא יוצא מהמנשא לפני שיש לו חדר שקט.','roni-20'], thx:['תודה! מנשא שחוזר נקי יציל מחר עוד חתול.','roni-21'] };
  const DUTY={
    longgrey:{i:'🪮',n:'הברשה',every:2,how:'פרווה ארוכה מסתבכת: הברשה כל יומיים מונעת קשרים וכדורי שיער.'},
    longmix:{i:'🪮',n:'הברשה',every:2,how:'פרווה ארוכה מסתבכת: הברשה כל יומיים מונעת קשרים וכדורי שיער.'},
    british:{i:'⚖️',n:'מנה מדודה ושקילה',every:3,how:'בריטים נוטים להשמין. שוקלים ומודדים מנה כל 3 ימי משחק.'},
    mainecoon:{i:'🌳',n:'עץ גבוה ובדיקת לב',every:5,cost:12,need:['tree','tower'],nn:'מגדל חתולים גבוה',how:'חתול ענק צריך עץ גבוה ויציב וארגז גדול. מיין קון נוטים למחלת לב (HCM), אז בדיקה אצל ד״ר מאיה.'},
    sphynx:{i:'🛁',ni:'🔥',n:'חום ורחצה',every:3,need:['catbed','heater'],nn:'מיטת חתול או תנור חימום',how:'בלי פרווה קר לה: צריך מקום חם. העור שמנוני, אז רחצה עדינה וניקוי אוזניים כל כמה ימים.'},
    persian:{i:'👁️',n:'סירוק וניקוי עיניים',every:1,how:'פרווה ארוכה מאוד ופנים שטוחות: סירוק וניקוי עיניים כל יום, וזהירות מחום.'},
    calicom:{i:'🩺',n:'מעקב וטרינרי',every:4,cost:15,how:'קליקו זכר נולד עם כרומוזום X נוסף (XXY). מעקב קבוע אצל הווטרינרית.'},
  };
  const needOk=d=>!d.need || d.need.some(t=>HAS.has(t));
  function dutyState(c){ const C=S().camp, d=DUTY[LK(c)]; if (!d) return null; const last=C&&C.du?C.du[c.id]:null; const left=last==null?d.every:d.every-(GT-last); return { d, left, late:left<=0, need:needOk(d) }; }
  const HOMEN=['סטודיו קטן','סטודיו מרווח','חדר וסלון','3 חדרים','דירה עם מרפסת','בית עם גינה'];
  const JOURNEY=[['המפתח',0],['השכנה מלמטה',0],['ביקור ראשון במרפאה',0],['שיפוץ לפני הביקורת',0],['חתול ליד הדלת',0],['יום המעבר',1],['מושבת הגינה',1],['ההיכרות',2],['יום אימוץ',2],['חדר החתולים',3],['התחדשות עירונית: מרפסת וקטיו',3],['קיץ על המרפסת',4],['הלילה הארוך',4],['הבית עם הגינה וקטיו בגינה',5]];
  const cnt=t=>S().furn.filter(f=>f.type===t).length;
  const litN=()=>cnt('litter')+2*cnt('litterx');   // 0.9.2-alpha.4: the deluxe covered box counts as two
  const far=(a,b)=>{ const F1=S().furn.filter(f=>f.type===a), F2=S().furn.filter(f=>f.type===b); return F1.length && F2.length && F1.every(x=>F2.every(y=>Math.abs(x.x-y.x)+Math.abs(x.y-y.y)>=3)); };
  const litterRight=()=>{ const L=S().furn.filter(f=>f.type==='litter'||f.type==='litterx'); return L.length>0 && L.some(f=>{ const r=A.roomAt(f.x,f.y); return r==='bath'||r==='service'; }) && far('food','litter') && far('water','litter') && (!cnt('litterx') || (far('food','litterx') && far('water','litterx'))); };
  const C_=()=>S().camp;
  const LV=[null,
    { t:'המפתח', who:'shimoni', get blurb(){ return 'הדירה של רחל: לפגוש את החבורה, לנקות, ולהוציא את מי שמתחבא '+HP().in+'.'; },
      goals:()=>{ const C=C_(); return [
        { i:'👋', t:'להכיר את כל החבורה: נוגעים בכל חתול (ואפשר לתת שם חדש בכרטיס)', h:(C.met||[]).filter(id=>HCATS().some(c=>c.id===id)).length, n:HCATS().length },
        { i:'🧹', t:'לנקות את הבלגן שנשאר בדירה (נוגעים בכל כתם)', h:(C.mess0||0)-(C.mess||[]).length, n:C.mess0||0 },
        { i:'🚽', t:'ארגז החול בשירותים, רחוק מהקערות (לוחצים לחיצה ארוכה ומזיזים)', h:litterRight()?1:0, n:1 },
        { i:'🙈', t:`להוציא את ${C.hide!=null&&S().cats[C.hide]?nm(S().cats[C.hide]):'מי שמתחבא'} ${HP().from} בלי לחץ (נגיעה עדינה או בכרטיס: חטיף ושקט)`, h:C.hide==null?1:0, n:1 },
      ]; }, reward:{coins:60}, end:[['shimoni','טוב. לפחות לא מריח כאן כמו גן חיות. מחר תבוא אסתר מלמטה, היא מכירה את כולם.','shimoni-02']] },
    { t:'השכנה מלמטה', who:'esther', blurb:'אסתר מכירה כל חתול של רחל: מי ביישן, מי אוהב לשחק, ומי לא מסתדר עם מי.',
      start:[['esther',()=>{ const sh=shy(); return `שלום שלום! אני אסתר מלמטה. ${sh?nm(sh)+' '+G(sh,'הוא הכי ביישן, אל תסתכל לו ישר בעיניים. מצמוץ איטי, ככה, והוא יבין שאתם חברים.','היא הכי ביישנית, אל תסתכלו לה ישר בעיניים. מצמוץ איטי, ככה, והיא תבין שאתם חברים.'):''}`; },()=>{ const sh=shy(); return sh?G(sh,'esther-01m','esther-01f'):'esther-01'; }]],
      goals:()=>{ const C=C_(), sh=shy(); return [
        { i:'😌', t:`אמון של ${sh?nm(sh):'החתול הביישן'} ל-60 (מצמוץ איטי 😌: נוגעים בחתול, הכפתור מופיע בעיגול. פעם בשעת משחק)`, h:Math.round((C.tr||{})[sh?sh.id:-1]||0), n:60 },
        { i:'🧶', t:'זמן משחק: כל החתולים עם "משחק" 60 ומעלה באותו זמן', h:HCATS().filter(c=>c.needs.fun>=60).length, n:HCATS().length },
        { i:'🥣', t:'שתי קערות אוכל במקומות שונים, כדי שאף אחד לא ישמור על הקערה', h:Math.min(2,cnt('food')), n:2 },
      ]; }, reward:{coins:50, items:['toys']}, end:[['esther','איזה יופי! הבאתי לכם סל צעצועים, לכבוד הבית החדש. ומחר לכו לד״ר מאיה, היא הכירה את רחל.','esther-06']] },
    { t:'ביקור ראשון במרפאה', who:'maya', blurb:'ד״ר מאיה בודקת את כולם, ואחד החתולים מתעטש. מנשא, נסיעה למרפאה, חיסונים, ובידוד לפי ההנחיה.',
      start:[['maya','שלום מתוקה… בואי נראה. עיניים נקיות, שיניים יפות. אין פנקס חיסונים? אז מתחילים מחדש: חיסון משולב, ועוד אחד בעוד כמה שבועות.','maya-01']],
      goals:()=>{ const C=C_(), E=S().ev||{}, sk=Object.keys(E.sick||{}); return [
        { i:'🧳', t:'להרגיל למנשא: חטיף במנשא 3 פעמים, בהפרש של שעתיים משחק לפחות', h:Math.min(3,C.car||0), n:3, act:{k:'car',l:'🍗 חטיף במנשא'} },
        { i:'💉', t:VT()?`חיסונים ובדיקה לכולם: כל אחד במנשא למרפאה (${C.vac?HCATS().length:VT().vacN()}/${HCATS().length}, 5 כפונים לחתול)`:`חיסונים ובדיקה לכולם (${5*HCATS().length} כפונים)`, h:C.vac?1:0, n:1, act:VT()?{k:'vac',l:'🧳 למרפאה',cost:5}:{k:'vac',l:'📅 תור לחיסונים',cost:5*HCATS().length} },
        { i:'🤧', t:VT()?'לטפל בחתול שמתעטש: לבודד בכרטיס שלו, במנשא לבדיקה אצל ד״ר מאיה, ואז מנוחה עד שמבריא':'לטפל בחתול שמתעטש: לבודד בכרטיס שלו ולהביא לבדיקה, ואז מנוחה עד שמבריא', h:C.sickOk?1:0, n:1 },
      ]; }, reward:{coins:90, cat:[1,4]}, end:[['maya','כולם מחוסנים, והקטן כבר נושם טוב. היומן אצלך: חיסון חוזר בעוד שלושה ימי משחק. ויש מישהו מהעמותה שרוצה להכיר אותך.','maya-02'],['roni','היי! דוקטור מאיה סיפרה לי עליך. יש לי חתול שמחפש בית, ונראה לי שאצלך הוא יסתדר.','roni-01']] },
  ];
  const inRoom=(types,room)=>S().furn.filter(f=>types.includes(f.type) && A.roomAt(f.x,f.y)===room).length;
  const restSlots=()=>S().furn.reduce((a,f)=>{ const d=A.CD(f); return a+(d.slots||[]).filter(s=>s.use==='rest').length; },0);
  const H=()=>S().home, hap=()=>Math.round(S().happyAvg||0), cn=r=>!!(S().cn&&S().cn[r]);
  function movePre(i){ const s=S(), C=s&&s.camp; if (!C || i!==(s.home|0)+1) return []; const L=LV[C.lv]; if (!L || !L.goals) return [];
    let g; try{ g=L.goals(); }catch(e){ return []; } const mi=g.findIndex(x=>/^לעבור ל/.test(x.t) && x.h<x.n); if (mi<=0) return [];
    return g.slice(0,mi).map(x=>({ i:x.i, t:x.t.replace(/\s*\([^)]*\)\s*$/,''), h:x.h, n:x.n })); }
  const ownCar=()=>S().furn.filter(f=>f.type==='carrier' && !f.lend).length;
  const lentHome=()=>S().furn.filter(f=>f.type==='carrier' && f.lend);
  function car6(){ const C=C_()||{}, N=HCATS().length, own=ownCar(), got=C.bn|0, need=Math.max(0,N-own-got);
    return { N, own, got, need, done:!!(C.pack || H()>=1 || need===0) }; }
  function rel6(){ const C=C_()||{}, ids=Array.isArray(C.rel)?C.rel:[], n=Math.max(1,C.pkN||HCATS().length);
    const h=C.relOk?n:Math.min(n,ids.length), next=HCATS().find(c=>!ids.includes(c.id))||null; return { n, h, next, done:h>=n }; }
  function pkMap(C){ if (C.pkI && typeof C.pkI==='object') return C.pkI; const cars=S().furn.filter(f=>f.type==='carrier').sort((a,b)=>a.id-b.id), cats=HCATS().slice().sort((a,b)=>a.id-b.id);
    const m={}; cats.forEach((c,i)=>{ if (cars[i]) m[c.id]=cars[i].id; }); C.pkI=m; return m; }
  function inCar(c){ const s=S(), C=s&&s.camp; if (!C || C.lv!==6 || !C.c6 || !C.pack || C.relOk || !c) return null; if (Array.isArray(C.rel) && C.rel.includes(c.id)) return null;
    const fid=pkMap(C)[c.id]; if (fid==null) return null; return s.furn.find(f=>f.id===fid && f.type==='carrier')||null; }
  function carCat(f){ const s=S(), C=s&&s.camp; if (!C || C.lv!==6 || !C.pack || !f) return null; const m=pkMap(C); for (const k in m) if (m[k]===f.id){ const c=s.cats.find(x=>x.id===+k); if (c && inCar(c)===f) return { id:c.id, look:c.kc?'k_'+c.kc:LK(c) }; } return null; }
  const retDue=()=>{ const C=C_(); return !!(C && (C.bn|0)>0 && !C.ret && (C.lv>6 || rel6().done)); };
  function retRow(){ const C=C_(); if (!C || !(C.bn|0)) return [];
    return [{ i:'💛', t:`להחזיר לרוני את ${C.bn} ${C.bn===1?'המנשא המושאל':'המנשאים המושאלים'} (רשות: רוני תשמח, ויש עוד חתולים שצריכים אותם)`, h:C.ret?1:0, n:1, opt:1,
      act:retDue()?{k:'giveback',l:'🚶 להחזיר לרוני'}:null }]; }
  function mig6(C){ if (!C || C.c6) return; if (C.lv!==6) { if (C.lv>6) C.c6=1; return; } C.c6=1;
    if (C.pack || H()>=1){ if (!C.pack) C.pack=GT||1; if (C.bor==null) C.bor=GT||1; }
    if (C.qr){ C.relOk=1; C.mv6=1; } if (H()>=1) C.mv6=1; }
  let WALK=null, WFAST=false;
  function walk(kind){ const s=S(), C=s.camp; if (!C || $('cpWalk')) return; const k=car6();
    const n=kind==='bor'?k.need:(C.bn|0); if (kind==='bor' && (k.done || n<=0)){ A.toast('יש מנשא לכל חתול 🧳'); return; } if (kind==='ret' && (!n || C.ret)) return;
    const fin=()=>{ const el=$('cpWalk'); if (el) el.remove(); WALK=null; stopVoice('walk'); const s2=S(); if (s2!==s) return;
      if (kind==='bor'){ C.bn=(C.bn|0)+n; C.bor=GT; const fd=A.frontDoor(); let put=0; for (let i=0;i<n;i++){ const f=window.__ct&&window.__ct.addItem('carrier',fd?fd.x:null,fd?fd.y:null); if (f){ f.lend=1; put++; } }
        A.sprDirty(); log('🧳',`${n} ${n===1?'מנשא מושאל':'מנשאים מושאלים'} מהעמותה של רוני`); A.toast(`🧳 ${n===1?'המנשא בבית':'המנשאים בבית'}, ליד הדלת. עכשיו אפשר לארוז את כולם 🧺`,3200); }
      else { for (const f of lentHome()) A.remove(f); s.lendOut=0; C.ret=GT; s.coins+=10; const c=pick(s.cats); if (c) A.addHeart(c); A.sprDirty(); log('💛','המנשאים חזרו לרוני');
        A.toast(`💛 רוני: "${RONI6.thx[0]}" +10 כפונים`,3600); if (WFAST) speak('roni',RONI6.thx[0],RONI6.thx[1]); }
      A.save(); A.hud(); if (WMQ()) WMQ().pump(); };
    if (WFAST){ fin(); return; }
    const M=SCN, HPx=M.HP[Math.max(0,Math.min(5,s.home|0))], R=M.PL.roni, h=[HPx[0]+(HPx[0]>50?-15:15),HPx[1]*1.12+3], v=[R[0]+(R[0]>50?-15:15),R[1]*1.12+5];   // stand beside the buildings, not under their labels
    const mid=[(h[0]+v[0])/2+10,(h[1]+v[1])/2+6], d=`M${h[0]} ${h[1]} Q ${mid[0]} ${mid[1]} ${v[0]} ${v[1]}`, nn=Math.min(4,n);
    const carS=(x)=>`<g transform="translate(${x} 0)"><rect x="-2.6" y="-2" width="5.2" height="3.8" rx="1" fill="#f6f1e4" stroke="#3d8a7c" stroke-width=".5"/><rect x="-2.6" y=".6" width="5.2" height="1.2" rx=".5" fill="#4fa596"/><path d="M-1.2 -2q1.2-1.4 2.4 0" stroke="#3d8a7c" stroke-width=".5" fill="none"/></g>`;
    stepBack();
    const el=document.createElement('div'); el.id='cpWalk'; el.setAttribute('role','dialog'); el.setAttribute('aria-label',kind==='bor'?'משאילים מנשאים':'מחזירים מנשאים');
    el.innerHTML=`<h2>${kind==='bor'?'🚶 הולכים לעמותה של רוני':'🚶 מחזירים את המנשאים לרוני'}</h2><p class="sub">${kind==='bor'?`${k.N} חתולים, ${k.own+k.got} מנשאים בבית. צריך עוד ${n}.`:`${n} ${n===1?'מנשא נקי':'מנשאים נקיים'}, עם השמיכות שכבסנו.`}</p>
      <div class="mp"><svg viewBox="0 0 100 112" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="112" fill="#d7ebc2"/><g transform="scale(1 1.12)">${M.roads}</g>
        <path id="wkRt" d="${d}" stroke="#e8925a" stroke-width="1.4" stroke-dasharray="2.4 2" fill="none" stroke-linecap="round"/>
        <g id="wkMe"><ellipse cx="0" cy="4.2" rx="3" ry="1" fill="rgba(60,35,15,.18)"/><path d="M-2 4l1-4h2l1 4" fill="#6b4a33"/><rect x="-2.2" y="-3.6" width="4.4" height="4.4" rx="1.6" fill="#e8925a"/><circle cx="0" cy="-5.6" r="2" fill="#f2c9a0" stroke="#6b4a33" stroke-width=".4"/><g id="wkCar" style="display:none" transform="translate(-5 1.4) scale(.8)">${Array.from({length:nn},(_,i)=>carS(-i*5.8)).join('')}</g></g></svg>
        ${[['h'+Math.max(0,Math.min(5,s.home|0)),'הבית',HPx[0],HPx[1]],['roni','העמותה של רוני',R[0],R[1]]].map(([kk,nm2,x,y])=>`<div class="pl" style="left:${x}%;top:${y}%">${M.svg(kk,'scn')}<b>${esc(nm2)}</b></div>`).join('')}</div>
      <div class="tip" id="wkTip">${kind==='bor'?'מנשא לכל חתול, גם ביום מעבר: חתול שמסתובב חופשי בין קרטונים ודלתות פתוחות יכול לברוח או להיבהל. מנשא קשיח, שמיכה שמריחה מהבית, ומכסים בבד.':'מחזירים מנשאים נקיים: לשטוף, לייבש, ושמיכה נקייה. בעמותה הם עוברים מחתול לחתול.'}</div>
      <div class="rb"><button type="button" class="gh sk">⏩ דלג</button></div>`;
    document.body.appendChild(el); WALK={kind,n};
    const rt=el.querySelector('#wkRt'), me=el.querySelector('#wkMe'), cr=el.querySelector('#wkCar'), L=rt.getTotalLength();
    const go=(back,dur,then)=>{ const t0=performance.now(); const st=()=>{ if (!el.isConnected) return; let a=Math.min(1,(performance.now()-t0)/dur); a=a<.5?2*a*a:1-Math.pow(-2*a+2,2)/2;
        const pt=rt.getPointAtLength((back?1-a:a)*L); me.setAttribute('transform',`translate(${pt.x} ${pt.y-1}) scale(1.7)`); if (a<1) requestAnimationFrame(st); else then(); }; requestAnimationFrame(st); };
    const atRoni=()=>{ if (!el.isConnected) return; const tp=el.querySelector('#wkTip');
      const rv=RONI6[kind==='bor'?'bor':'ret']; tp.innerHTML=`<div class="rn">${por('roni')}<p><b>רוני:</b> "${esc(rv[0])}"</p></div>`; speak('roni',rv[0],rv[1],'walk');   // 0.9.2-alpha.7: Roni speaks her lines
      const rb=el.querySelector('.rb'); rb.innerHTML=`<button type="button" class="ok">${kind==='bor'?`🧳 לקחת ${n} ${n===1?'מנשא':'מנשאים'} הביתה`:'💛 בכיף, רוני'}</button>`;
      rb.querySelector('.ok').onclick=()=>{ rb.innerHTML=''; if (kind==='bor') cr.style.display=''; stopVoice('walk'); tp.textContent=kind==='bor'?'בדרך הביתה עם המנשאים. בבית: פותחים אותם בחדר, שמיכה בפנים, שיריחו מוכר.':'חוזרים הביתה. החתולים כבר מסתובבים בבית החדש.'; go(true,2200,()=>setTimeout(fin,300)); }; };
    el.querySelector('.sk').onclick=fin; go(false,2600,atRoni); }
  const dirtyN=()=>((S().camp&&S().camp.mess)||[]).length+((S().ev&&S().ev.dec)||[]).length;
  LV.push(
    { t:'שיפוץ לפני הביקורת', who:'shimoni', blurb:'מר שמעוני בא לביקורת: רשת בחלונות, עמודי גירוד, ארגזי חול כמו שצריך ודירה נקייה.',
      start:[['shimoni','עבר שבוע. עוד מעט אני בא לביקורת. רשת בכל חלון, עמודי גירוד, וארגזי חול כמו שצריך. ואז נראה.','shimoni-05']],
      goals:()=>{ const C=C_(), n=Math.max(2,Math.min(3,Math.ceil(HCATS().length/2)+1)); return [   
        { i:'🪟', t:'רשת ביטחון על החלונות (חתולים נופלים מחלונות פתוחים)', h:C.net?1:0, n:1, act:{k:'net',l:'🪟 להתקין רשתות (30)',cost:30} },
        { i:'🪵', t:'2 עמודי גירוד או מגדל חתולים (גירוד זה צורך, לא שובבות)', h:Math.min(2,cnt('post')+cnt('tree')+cnt('tower')), n:2 },
        { i:'🚽', t:`ארגזי חול: וטרינרים ממליצים על ארגז לכל חתול ועוד אחד. בסטודיו הקטן שמעוני מסתפק ב-${n}`, h:Math.min(n,litN()), n },
        { i:'🧹', t:'הדירה נקייה ביום הביקורת (אין כתמים על הרצפה)', h:dirtyN()?0:1, n:1 },
      ]; }, reward:{coins:80}, end:[['shimoni','רשתות, עמודי גירוד, ארגזים נקיים… טוב. עברתם את הביקורת. ואל תספרו לאף אחד שליטפתי אחד מהם.','shimoni-06']],
      talk:{ shimoni:['רשת בכל חלון. אני לא רוצה לראות חתול על אדן חלון פתוח.','shimoni-11'] } },
    { t:'חתול ליד הדלת', who:'roni', blurb:'חתול רחוב מסתובב ליד הבניין. עושים את זה נכון: אוכל בחוץ, וטרינר, ואז מחליטים ביחד.',
      start:[['roni','יש חתול שמסתובב ליד הבניין שלכם כבר כמה ימים. בואו נעשה את זה נכון, צעד אחרי צעד.','roni-07']],
      goals:()=>{ const C=C_(), s5=C.s5||{}; return [
        { i:'🍲', t:'קודם אוכל ליד הדלת, בלי למהר להכניס', h:(s5.fed||s5.vet)?1:0, n:1, act:s5.st&&!s5.dec?{k:'stray5',l:'🐈 לחתול ליד הדלת'}:null },
        { i:'🩺', t:'בדיקה אצל דוקטור מאיה לפני שמחליטים (בכרטיס של החתול)', h:s5.vet?1:0, n:1 },
        { i:'🤝', t:'להחליט ביחד עם רוני: לאמץ (בהכרה הדרגתית), או עיקור והחזרה', h:s5.dec?1:0, n:1 },
      ]; }, reward:{coins:70, cat:[2,3]}, end:[['roni','עשית בדיוק מה שצריך. ויש לי עוד מישהו בשבילך: חתול שאי אפשר לשכוח.','roni-08'],['rachel','(גלויה מרחל) "שמעתי שאתם מסתדרים. החתולים שלי במקום טוב."','rachel-14']], after:()=>{ C_().map=1; card({i:'🗺️',t:'מפת העיר נפתחה',x:'המרפאה של מאיה, העמותה של רוני, אסתר, החנות והגינה הציבורית, וכל הבתים בדרך. יוצאים לעיר מהכפתור הירוק "🗺️ לעיר" בפינת המסך.',b:[['🗺️ למפה',()=>{ setTimeout(map,50); },['map']],['👍']]}); hud(); } },
    { t:'יום המעבר', who:'shimoni', seq:1, blurb:'עוברים לסטודיו המרווח, צעד אחרי צעד: משאילים מנשאים מרוני, אורזים, עוברים, משחררים את החתולים בשקט ומחזירים את המנשאים.',
      start:[['shimoni','הסטודיו קטן עליכם. יש לי סטודיו מרווח בבניין ממול, פנוי. רחל הייתה רוצה את זה.','shimoni-07']],
      goals:()=>{ const C=C_(); mig6(C); const k=car6(), r=rel6(); return [
        { i:'🧳', t:k.done?(k.got?`${k.got} מנשאים מושאלים מהעמותה של רוני: יש מנשא לכל חתול`:`יש מנשא לכל חתול (${k.own} מנשאים בבית)`)
            :`להשאיל עוד ${k.need} ${k.need===1?'מנשא':'מנשאים'} מהעמותה של רוני (הולכים להביא במפת העיר: ${k.N} חתולים, ${k.own+k.got} ${k.own+k.got===1?'מנשא':'מנשאים'} בבית)`,
          h:k.done?1:0, n:1, act:k.done?null:{k:'borrow',l:`🚶 לעמותה של רוני (${k.need} ${k.need===1?'מנשא':'מנשאים'})`} },
        { i:'🧺', t:'לארוז את כולם במנשאים (בזכות האימון משלב 3 זה הולך בקלות)', h:C.pack?1:0, n:1, act:k.done&&!C.pack?{k:'pack',l:'🧺 לארוז את כולם'}:null },
        { i:'🚚', t:'לעבור לסטודיו המרווח (כפתור הבית 🏠)', h:H()>=1?1:0, n:1, act:H()<1&&C.pack?{k:'home',l:'🏠 לבחור דירה'}:null },
        { i:'🚪', t:'יום ראשון בבית החדש: חדר שקט עם קערה, מים וארגז, ורק אחר כך כל הבית', h:C.qr?1:0, n:1, act:H()>=1&&!C.qr?{k:'quiet',l:'🚪 לסדר חדר שקט'}:null },
        { i:'🔓', t:'לשחרר את החתולים אחד אחד בחדר השקט: פותחים את המנשא ומחכים, בלי לשלוף. המנשאים נשארים פתוחים, מקום מוכר להתחבא בו',
          h:r.h, n:r.n, act:C.qr&&r.h<r.n&&r.next?{k:'release',l:`🔓 לפתוח את המנשא של ${nm(r.next)}`}:null },
        { i:'🏃', t:'בבלגן של המעבר מישהו ינסה לברוח מהדלת: לתפוס אותו', h:C.esc6?1:0, n:1 },
      ].concat(retRow()); }, reward:{coins:90}, end:[['esther','עברתם לבניין ממול? אז אני עדיין השכנה שלכם, רק מהצד השני של הרחוב!','esther-11']] },
    { t:'מושבת הגינה', who:'roni', blurb:'בגינה הציבורית יש מושבת חתולים: האכלה קבועה, עיקור והחזרה, וגור אחד שנתקע בגשם.',
      start:[['roni','בגינה הציבורית יש מושבה של חתולי רחוב. האכלה קבועה, עיקור והחזרה, ומי שצריך עזרה מקבל אותה.','roni-09']],
      goals:()=>{ const C=C_(); return [
        { i:'🍲', t:'להאכיל את המושבה 3 פעמים (במפה: הגינה, פעם ב-3 שעות משחק)', h:Math.min(3,C.col||0), n:3, act:{k:'colony',l:'🍲 להאכיל במושבה (5)'} },
        { i:'✂️', t:'עיקור והחזרה לשני חתולי מושבה (העמותה משלמת חצי)', h:Math.min(2,C.tnr7||0), n:2, act:{k:'tnr7',l:'✂️ עיקור והחזרה (30)'} },
        { i:'🍼', t:'גור רטוב בגשם: להאכיל נכון', h:C.kit?1:0, n:1, act:C.kit?null:{k:'kitten',l:'🍼 לגור בגשם'} },
      ]; }, reward:{coins:90}, end:[['maya','הגור שוקל יפה ונושם טוב. תמ״ל, חום ושינה, וזה כל הסוד.','maya-07']] },
    { t:'ההיכרות', who:'esther', blurb:'בדירה החדשה מגיע חתול חדש. הכרה הדרגתית: קודם ריח, אחר כך דלת, ורק אז ביחד.',
      start:[['esther','שמעתי שמגיע חתול חדש! אצלי למדתי בדרך הקשה: אף פעם לא ישר ביחד. קודם ריח, אחר כך דלת, ורק אז ביחד.','esther-12']],
      goals:()=>{ const C=C_(), st=C.i8||0; return [
        { i:'🏡', t:'לעבור לדירת חדר וסלון (כפתור הבית 🏠)', h:H()>=2?1:0, n:1, act:H()<2?{k:'home',l:'🏠 לבחור דירה'}:null },
        { i:'🐾', t:'הכרה הדרגתית: 👃 מחליפים שמיכות · 🚪 אוכלים משני צדי דלת · 🧶 ביחד עם משחק (שעתיים משחק בין שלב לשלב)', h:st, n:3, act:H()>=2&&st<3?{k:'i8',l:['👃 להחליף שמיכות','🚪 ארוחה משני צדי הדלת','🧶 ביחד, עם משחק'][st]}:null },
        { i:'😺', t:'שמחה ממוצעת 60 ומעלה בבית החדש', h:Math.min(60,hap()), n:60 },
      ]; }, reward:{coins:100, cat:[1,2]}, end:[['esther','תראו אותם! כאילו הכירו כל החיים. סבלנות, זה כל הסוד.','esther-13']] },
    { t:'יום אימוץ', who:'roni', blurb:'שלושה חתולים באומנה אצל העמותה מחכים למשפחה. מכינים אותם ליום האימוץ.',
      start:[['roni','שלושה חתולים באומנה אצלנו מחכים למשפחה. ביום שישי יש יום אימוץ. תעזרו לי להכין אותם?','roni-10']],
      goals:()=>{ const F=C_().fo||[], c=k=>F.filter(x=>x[k]).length; return [
        { i:'🪮', t:'הברשה לכל אחד מהשלושה (למטה ברשימה)', h:c('g'), n:3 },
        { i:'📸', t:'תמונה יפה לכל אחד, באור טבעי', h:c('p'), n:3 },
        { i:'📝', t:'כרטיס אימוץ: אופי, גיל ומה הוא אוהב', h:c('c'), n:3 },
      ]; }, reward:{coins:110, lk:11}, end:[['roni','שלושתם מצאו בית! והנה הפתעה: בריטי כחול שנמסר לעמותה. הוא צריך מנה מדודה, ונראה לי שאצלך יהיה לו טוב.','roni-11']] },
    { t:'חדר החתולים', who:'rachel', blurb:'בדירת 3 חדרים יש חדר שלם לחתולים: גבוה, נסתר וחם, ומקום לכל אחד. מיין קון מחכה לעץ גבוה.',
      start:[['rachel','(מכתב מרחל) "בבית גדול כל חתול צריך מקום משלו: גבוה, נסתר וחם."','rachel-15'],['roni','ויש עוד דבר: מיין קון ענק מחפש בית. אבל רק אם יש לו עץ גבוה ויציב.','roni-12']],
      goals:()=>[
        { i:'🏘️', t:'לעבור לדירת 3 חדרים (כפתור הבית 🏠)', h:H()>=3?1:0, n:1, act:H()<3?{k:'home',l:'🏠 לבחור דירה'}:null },
        { i:'🧗', t:'בחדר החתולים: 2 מדפי קיר או סולם', h:Math.min(2,inRoom(['shelves','ladder'],'cats')), n:2 },
        { i:'🙈', t:'בחדר החתולים: 2 מחבואים (קופסה או מיטת חתול)', h:Math.min(2,inRoom(['box','catbed'],'cats')), n:2 },
        { i:'🛏️', t:'מקום מנוחה לכל חתול בבית', h:Math.min(HCATS().length,restSlots()), n:HCATS().length },
        { i:'🌳', t:'מגדל חתולים גבוה ויציב בשביל המיין קון', h:(cnt('tree')+cnt('tower'))?1:0, n:1 },
      ], reward:{coins:120, lk:12}, end:[['maya','מיין קון בריא. רק שומרים על הלב: בדיקה אצלי כל כמה זמן. והעץ הזה? מושלם לו.','maya-08']] },
    { t:'התחדשות עירונית', who:'shimoni', blurb:'העירייה בונה מרפסות לכל הבניין: שבוע של רעש ופועלים. שומרים על החתולים רגועים ובפנים.',
      start:[['shimoni','העירייה מוסיפה מרפסות לכל הבניין. שבוע של רעש, אבק ופועלים. תשמרו על החתולים.','shimoni-08']],
      goals:()=>{ const C=C_(); return [
        { i:'🚪', t:'ביום עבודות: החתולים בחדר סגור עם קערה, מים וארגז (פעם ביום משחק, 3 ימים)', h:Math.min(3,C.wk||0), n:3, act:(C.wk||0)<3?{k:'wk',l:'🚪 יום עבודות'}:null },
        { i:'🏃', t:'פועל השאיר את הדלת פתוחה: לתפוס את מי שבורח', h:C.esc11?1:0, n:1 },
        { i:'😺', t:'שמחה ממוצעת 55 ומעלה למרות הרעש', h:Math.min(55,hap()), n:55 },
      ]; }, reward:{coins:130}, end:[['shimoni','המרפסות מוכנות. בבניין ממול יש דירה עם מרפסת, ואני שומר לכם אותה. רק תבטיחו לי רשת.','shimoni-09']],
      after:()=>card({i:'🕸️',t:'נפתח: קטיו במרפסת',x:'בדירה עם מרפסת, המרפסת סגורה לחתולים עד שמתקינים רשת ביטחון (כפתור הבית). בלי רשת אף חתול לא יוצא.',b:[['👍']]}) },
    { t:'קיץ על המרפסת', who:'maya', blurb:'גל חום: צל, מים בכמה מקומות ומזגן. רשת על המרפסת, וזר אחד שצריך לצאת מהבית.',
      start:[['maya','גל חום בדרך. צל, מים בכמה מקומות, ומזגן. ותזכרו: חתולים לא מזיעים כמו בני אדם.','maya-09']],
      goals:()=>{ const C=C_(); return [
        { i:'🌿', t:'לעבור לדירה עם מרפסת (כפתור הבית 🏠)', h:H()>=4?1:0, n:1, act:H()<4?{k:'home',l:'🏠 לבחור דירה'}:null },
        { i:'🕸️', t:'רשת ביטחון על המרפסת (כפתור הבית 🏠)', h:cn('balc')?1:0, n:1, act:H()>=4&&!cn('balc')?{k:'home',l:'🕸️ להתקין רשת'}:null },
        { i:'❄️', t:'מזגן בבית', h:cnt('ac')?1:0, n:1 },
        { i:'💧', t:'3 מקורות מים בבית (קערה או מזרקה)', h:Math.min(3,cnt('water')+cnt('fountain')), n:3 },
        { i:'💐', t:'מישהו שלח זר שושנים. שושן רעיל מאוד לחתולים, גם האבקה: להוציא מהבית (נוגעים בזר)', h:C.lily===2?1:0, n:1 },
      ]; }, reward:{coins:140, lk:13}, end:[['roni','פרסית מבוגרת נמסרה לעמותה כי לא היה מי שיסרק אותה. בבית עם מזגן ומרפסת מוצלת, היא תפרח.','roni-13']] },
    { t:'הלילה הארוך', who:'maya', blurb:'שלוש בלילה: חתול מנסה להקיא ולא יוצא כלום. ואחר כך, ספינקס שצריכה בית אומנה חם.',
      start:[['maya','אם משהו נראה לא בסדר בלילה, מתקשרים. עדיף לבוא לחינם מאשר לחכות לבוקר.','maya-13']],
      goals:()=>{ const C=C_(), sp=C.sph!=null?S().cats[C.sph]:null; return [
        { i:'🚑', t:'ניסיון הקאה בלי שיוצא כלום: למרפאה מיד, לא מחכים לבוקר', h:C.night?1:0, n:1, act:C.night?null:{k:'night',l:'🌙 מה קורה?'} },
        { i:'🔥', t:'ספינקס באומנה: מקום חם (מיטת חתול או תנור חימום)', h:sp&&(cnt('catbed')+cnt('heater'))?1:0, n:1 },
        { i:'🛁', t:'רחצה עדינה לספינקס (בכרטיס שלה: 🛁 מקלחת או חובת טיפול ✅)', h:sp&&C.du&&C.du[sp.id]>(C.sphT||0)+0.01?1:0, n:1 },
      ]; }, reward:{coins:150}, end:[['maya','הספינקס מחממת את עצמה על מיטת החתול כאילו זה המקום שלה. אולי זה באמת המקום שלה.','maya-12']],
      after:()=>card({i:'🌳',t:'נפתח: קטיו בגינה',x:'בבית עם הגינה בונים קטיו: רשת, גדר ומדפים. בלי קטיו החתולים לא יוצאים לגינה.',b:[['👍']]}) },
    { t:'הבית עם הגינה', who:'rachel', blurb:'הבית האחרון במסע: גינה, קטיו ומסיבת שכונה. ומי יודע מי יגיע.',
      start:[['rachel','(מכתב מרחל) "תמיד חלמתי על גינה בשבילם. דשא, שמש, ורשת שתשמור עליהם."','rachel-16']],
      goals:()=>{ const C=C_(); return [
        { i:'🌳', t:'לעבור לבית עם הגינה (כפתור הבית 🏠)', h:H()>=5?1:0, n:1, act:H()<5?{k:'home',l:'🏠 לבחור בית'}:null },
        { i:'🕸️', t:'קטיו בגינה: רשת, גדר ומדפים (כפתור הבית 🏠)', h:cn('garden')?1:0, n:1, act:H()>=5&&!cn('garden')?{k:'home',l:'🌳 לבנות קטיו'}:null },
        { i:'🎉', t:'מסיבת שכונה בגינה: מזמינים את כולם', h:C.party?1:0, n:1, act:C.party?null:{k:'party',l:'🎉 מסיבה (40)',cost:40} },
      ]; }, reward:{coins:300, lk:14}, end:[['esther','איזו מסיבה! ומה זה… קליקו זכר?! אחד מכל שלושת אלפים!','esther-14'],['shimoni','טוב. אני מודה. זה הבית הכי שמח בשכונה.','shimoni-10'],['rachel','(מכתב אחרון מרחל) "ידעתי שהחתולים שלי בידיים טובות. תודה." באהבה, רחל','rachel-17']] },
  );
  const LAST=14;
  function shy(){ const C=C_(); if (!C) return null; if (C.shy!=null && S().cats[C.shy]) return S().cats[C.shy]; const hc=HCATS(), c=hc.find(x=>A.has(x,'shy'))||hc.find(x=>x.kt==='shy')||hc[hc.length-1]; C.shy=c.id; return c; }
  const EVENTS=[
    { k:'stray',  good:0, w:3,   min:2, gap:3, ok:()=>!(S().ev.fed), run:evStray },
    { k:'sneeze', good:0, w:1.6, min:3, gap:4, ok:()=>!Object.keys(S().ev.sick||{}).length && S().cats.length>1, run:()=>{ const c=pick(S().cats); makeSick(c); card({i:'🤧',t:`${nm(c)} ${G(c,'מתעטש','מתעטשת')}`,x:'שפעת חתולים עוברת מחתול לחתול. לבודד בכרטיס החתול, קערות משלו, ולהביא לבדיקה. אחרי יום משחק של מנוחה בבידוד זה עובר.',b:[['לכרטיס',()=>A.selectCat(c.id),['sel',c.id]],['👍']]}); log('🤧',`${nm(c)} מתעטש/ת`); } },
    { k:'screen', good:0, w:1.6, min:2, gap:4, ok:()=>!S().ev.torn, run:()=>{ S().ev.torn=GT; card({i:'🪟',t:'רשת החלון נקרעה',x:'חתול שמנסה לתפוס ציפור יכול ליפול מחלון פתוח. עד שמתקנים, החלון סגור והחתולים פחות רגועים.',b:[['🔧 לתקן (12)',fixScreen,['fix']],['אחר כך']]}); log('🪟','רשת החלון נקרעה'); } },
    { k:'hairball',good:0, w:1.4, min:2, gap:2, ok:()=>true, run:()=>{ const fl=S().cats.filter(LOOKFLUFF), c=pick(fl.length&&Math.random()<0.7?fl:S().cats); dec(c.x,c.y,'🟤','hb'); card({i:'🟤',t:`${nm(c)} ${G(c,'הקיא','הקיאה')} כדור שיער`,x:'קורה, במיוחד לארוכי שיער. מנקים (נוגעים בכתם) וממשיכים להבריש. אם זה חוזר שוב ושוב או שהחתול לא אוכל, למרפאה.',b:[['👍']]}); } },
    { k:'glass',  good:0, w:1.3, min:2, gap:3, ok:()=>cnt('counter')+cnt('kitchen')>0, run:()=>{ const f=S().furn.find(f=>f.type==='counter'||f.type==='kitchen'); const c=pick(S().cats); dec(f.x+0.5+R(1),f.y+1.3,'💥','gl',GT+1/24*1.5); card({i:'💥',t:`${nm(c)} ${G(c,'הפיל','הפילה')} כוס מהשיש`,x:'רסיסים על הרצפה! לנקות מהר (נוגעים בכתם) לפני שמישהו דורך עליהם.',b:[['👍']]}); } },
    { k:'fight',  good:0, w:1.5, min:2, gap:2, ok:()=>S().cats.length>3 && (cnt('food')<Math.ceil(S().cats.length/4) || litN()<Math.ceil(S().cats.length/3)), run:()=>{ const [a,b]=two(); stress(a,1); stress(b,1); A.say(a,'חחחח! 🙀',{force:true}); card({i:'🙀',t:`${nm(a)} ו${nm(b)} רבים על הקערה`,x:'כשיש מעט קערות וארגזים, חתולים שומרים עליהם. הכלל: ארגז לכל חתול ועוד אחד, וקערות בכמה מקומות.',b:[['🛒 לחנות',()=>{ A.openSheet('shop'); A.renderShop(); },['shop']],['👍']]}); log('🙀',`${nm(a)} ו${nm(b)} רבו`); } },
    { k:'escape', good:0, w:1.2, min:3, gap:3, ok:()=>!ESC && !!A.frontDoor(), run:()=>{ const c=pick(S().cats); startEscape(c,'שליח בדלת! הדלת נשארה פתוחה'); } },
    { k:'yowl',   good:0, w:1,   min:2, gap:3, ok:()=>{ const t=S().time; return t>2&&t<5.5 && avg('fun')<55; }, run:()=>{ const c=pick(S().cats); A.say(c,'מיאווווו 🌙',{force:true}); for (const x of S().cats) x.needs.rest=Math.max(0,x.needs.rest-12); card({i:'🌙',t:`${nm(c)} ${G(c,'מיילל','מייללת')} בארבע בבוקר`,x:'חתול משועמם מעיר את כל הבית. משחק טוב לפני השינה (ציד, תפיסה, ואז אוכל) עוזר לו לישון כל הלילה.',b:[['👍']]}); } },
    { k:'surrender',good:0, w:0.8, min:4, gap:6, ok:()=>!!C_() && C_().lv>LAST && S().cats.length<A.MAXC, run:evSurrender },
    { k:'gift',   good:1, w:1.6, min:2, gap:2, ok:()=>true, run:()=>{ const n=10+Math.round(R(15)); S().coins+=n; card({i:'🎁',who:'esther',vid:'esther-08',t:'מתנה מאסתר',x:`"אפיתי עוגיות, ולחתולים הבאתי משהו קטן." קיבלתם ${n} כפונים.`,b:[['תודה ❤️']]}); log('🎁',`אסתר: +${n}`); } },
    { k:'bond',   good:1, w:1.6, min:1, gap:1, ok:()=>S().cats.length>1, run:()=>{ const [a,b]=two(); for (const c of [a,b]){ c.needs.fun=Math.min(100,c.needs.fun+12); c.needs.warm=Math.min(100,c.needs.warm+12); A.addHeart(c); }
        const E=S().ev; E.fr=E.fr||[]; const key=[a.id,b.id].sort().join('-'); if (!E.fr.includes(key)) E.fr.push(key); card({i:'💞',t:`${nm(a)} ו${nm(b)} מלקקים זה את זה`,x:'ליקוק הדדי הוא סימן לחברות אמיתית בין חתולים. שניהם רגועים יותר עכשיו.',b:[['🥰']]}); log('💞',`${nm(a)} ו${nm(b)} חברים`); } },
    { k:'mouse',  good:1, w:1.2, min:1, gap:2, ok:()=>true, run:()=>{ const c=pick(S().cats); c.needs.fun=Math.min(100,c.needs.fun+15); S().coins+=5; A.say(c,'מרררררה 🐭',{force:true}); card({i:'🐭',t:`${nm(c)} ${G(c,'הביא','הביאה')} לכם עכבר צעצוע למיטה`,x:'מתנה! ככה חתולים חולקים את השלל עם מי שהם אוהבים. +5 כפונים.',b:[['😻']]}); } },
    { k:'donation',good:1, w:0.9, min:3, gap:4, ok:()=>true, run:()=>{ for (const f of S().furn) if (f.type==='food'||f.type==='water'){ const d=A.CD(f); if (d.cap) f.stock=d.cap; } card({i:'🛍️',who:'roni',vid:'roni-03',t:'תרומה מהעמותה',x:'רוני השאיר שק אוכל: "היה לנו עודף מהתרומות." כל הקערות מלאות.',b:[['תודה!']]}); log('🛍️','רוני מילא את הקערות'); } },
    { k:'sunny',  good:1, w:0.9, min:1, gap:2, ok:()=>S().time>7&&S().time<11, run:()=>{ for (const c of S().cats) c.needs.warm=Math.min(100,c.needs.warm+15); card({i:'☀️',t:'בוקר שמשי',x:'כתם השמש על הרצפה הכי חם עכשיו. כולם נמתחים בשמש.',b:[['☀️']]}); } },
  ];
  const LOOKFLUFF=c=>{ const K=A.LOOK[LK(c)]; return K && K.fluffy; };
  const avg=k=>S().cats.reduce((a,c)=>a+c.needs[k],0)/S().cats.length;
  function two(){ const a=pick(S().cats); let b=pick(S().cats); for (let i=0;i<8 && b===a;i++) b=pick(S().cats); return [a,b]; }
  function stress(c,days){ const E=S().ev; E.st=E.st||{}; E.st[c.id]=GT+days; }
  const VT=()=>{ try{ return A.vetm&&A.vetm(); }catch(e){ return null; } };
  const TW=()=>{ try{ return A.town&&A.town(); }catch(e){ return null; } };   // 0.8.8 town.js (lazy): the pet shop, the groomer, Esther's cat-sitting   // 0.8.7 vet.js (lazy): the carrier + the trip to Dr. Maya; absent → the old one-tap vet
  function makeSick(c){ const E=S().ev; E.sick=E.sick||{}; E.sick[c.id]={d:GT,iso:0,vet:0}; }
  function log(i,t){ const E=S().ev; E.log=E.log||[]; E.log.unshift([S().day,i,t]); if (E.log.length>12) E.log.length=12; }
  function dec(x,y,i,k,until){ const E=S().ev; E.dec=E.dec||[]; if (E.dec.length>8){ const j=E.dec.findIndex(d=>d[3]!=='ly'); E.dec.splice(j<0?0:j,1); } E.dec.push([+x.toFixed(2),+y.toFixed(2),i,k,until||0]); }
  function fixScreen(){ const s=S(); if (s.coins<12){ A.toast('חסרים כפונים לתיקון'); return false; } s.coins-=12; s.ev.torn=0; log('🔧','רשת החלון תוקנה'); A.toast('🔧 הרשת תוקנה. החלון פתוח לאוויר, והחתולים בטוחים'); A.hud(); }
  function strayOpts(st){ const full=S().cats.length>=cap();
    return [
      ['🍲 להאכיל ליד הדלת (3 ליום)',()=>{ S().ev.fed={lk:st.lk,n:st.n,d:GT}; s5mark(st,'fed'); log('🍲',`${st.n} אוכל ליד הדלת`); A.toast(`🍲 ${st.n} יבוא לאכול כל ערב`); }],
      [st.vet?'✔ נבדק אצל מאיה':'🩺 וטרינר + בידוד (40)',()=>{ if (st.vet) return false; if (S().coins<40){ A.toast('חסרים כפונים'); return false; } S().coins-=40; st.vet=1; s5mark(st,'vet'); log('🩺',`${st.n} נבדק`); card(strayCard(st)); }],
      [full?'🚪 לאמץ (הבית מלא: מחכה בדלת)':'🏠 לאמץ',()=>{ card({i:'🐾',t:`איך ${st.n} נכנס הביתה?`,x:'הכרה הדרגתית: קודם ריח (שמיכה), אחר כך מאחורי דלת, ורק אז ביחד. אם מדלגים יש לחישות ומתח לכמה ימים.',b:[['🐾 הכרה הדרגתית (15)',()=>{ if (S().coins<15){ A.toast('חסרים כפונים'); return false; } S().coins-=15; adopt(st,1); }],['ישר פנימה',()=>adopt(st,0)]]}); }],
      ['✂️ עיקור והחזרה (60)',()=>{ if (S().coins<60){ A.toast('חסרים כפונים'); return false; } S().coins-=60; const E=S().ev; E.tnr=(E.tnr||0)+1; s5mark(st,'dec'); log('✂️',`${st.n} עוקר והוחזר`); card({i:'🏅',who:'roni',vid:'roni-04',t:'חבר/ת השכונה',x:'"עיקור והחזרה זה הדבר הכי טוב לחתולי רחוב. פחות גורים ברחוב בחורף הבא." מעכשיו מגיעים פחות חתולי רחוב.',b:[['👍']]}); }],
      ['לא עכשיו'] ]; }
  function strayCard(st){ const full=S().cats.length>=cap();
    return { i:'🐈', who:st.first?'roni':null, vid:'roni-05', t:`חתול רחוב ליד הדלת: ${st.n}`, x:(st.first?'"אל תמהר להכניס. קודם אוכל בחוץ, אחר כך וטרינר, ואז נחליט ביחד." ':'')+`${CL(st.lk).desc}. ${full?`הבית מלא (${S().cats.length}/${cap()}): אפשר להאכיל, לעקר ולהחזיר, או לאמץ והוא יחכה בדלת עד שיהיה מקום.`:''}`, b:strayOpts(st), face:st.lk }; }
  function evStray(){ const E=S().ev; const lk=A.rollLook(0,1,S().cats.map(c=>c.lk!=null?c.lk:c.id)); const st={lk,n:fresh(CL(lk).g),first:!E.sf}; E.sf=1; card(strayCard(st)); log('🐈',`${st.n} ליד הדלת`); }
  function fresh(g){ const used=new Set([...(S().names||[]),...((S().ev&&S().ev.door)||[]).map(d=>d.n)]); const pool={m:['שמשון','פיסטוק','באגי','טייגר','צ׳יקו','אוסקר','סימבה','גרגר'],f:['נומי','צימוקה','פרלה','גולדה','ריבה','ננה','שוקית','מיקה']}[g]; const a=pool.filter(n=>!used.has(n)); return a.length?pick(a):pick(pool); }
  function s5mark(st,k){ const C=C_(), s5=C&&C.s5; if (s5 && s5.st && s5.st.n===st.n) s5[k]=1; }
  function adopt(st,gentle){ const E=S().ev; s5mark(st,'dec'); if (E.fed && E.fed.n===st.n) E.fed=null;
    if (!st.vet && Math.random()<0.35) st.sickLater=1;
    arrive({lk:st.lk,n:st.n,g:gentle?1:0,sk:st.sickLater?1:0}, 'stray'); }
  function arrive(o,via){ const s=S(), gst=TW()&&TW().guestIn(); if (s.cats.length>=cap() || gst){ s.ev.door=s.ev.door||[]; s.ev.door.push(o); log('🚪',`${o.n} מחכה בדלת`); A.toast(gst?`🚪 ${o.n} מחכה בדלת עד ש${gst} חוזר לאסתר`:`🚪 ${o.n} מחכה בדלת עד שיהיה מקום (${s.cats.length}/${cap()})`,3200); A.hud(); return null; }
    const c=A.addCat(o.lk,o.n); if (!c) return null; const C=s.camp;
    if (C && DUTY[CL(o.lk).look]){ C.du=C.du||{}; C.du[c.id]=GT; }
    if (o.g){ for (const x of s.cats) if (x!==c) x.needs.fun=Math.min(100,x.needs.fun+3); } else if (via==='stray'){ for (const x of s.cats) if (x!==c && Math.random()<0.5) stress(x,1); A.say(s.cats[0]!==c?s.cats[0]:c,'חחח! 🙀',{force:true}); }
    if (o.sk) makeSick(c);
    const t=A.tierOf(o.lk), RT=A.RARITY[t], d=DUTY[CL(o.lk).look];
    log(RT.i,`${o.n} ${G(c,'הצטרף','הצטרפה')} (${RT.n})`);
    card({ i:RT.i, t:`${o.n} ${G(c,'הצטרף','הצטרפה')} לבית!`, x:`${badgeTxt(t)} · ${CL(o.lk).desc}.${d?` חובת טיפול: ${d.i} ${d.n} (כל ${d.every===1?'יום':d.every+' ימים'}).`:''}`, b:[['לכרטיס',()=>A.selectCat(c.id),['sel',c.id]],['🥰']], face:o.lk, rare:t>=2 });
    A.sfx && A.sfx.meow && A.sfx.meow(c); A.hud(); return c; }
  function evSurrender(){ const lk=A.rollLook(2,4,S().cats.map(c=>c.lk!=null?c.lk:c.id)), d=DUTY[CL(lk).look], n=fresh(CL(lk).g), t=A.tierOf(lk);
    card({ i:A.RARITY[t].i, who:'roni', vid:'roni-06', t:`${n} נמסר לעמותה`, x:`${CL(lk).desc}. "מישהו לקח אותו בלי להבין כמה טיפול צריך. הוא לא אשם." ${d?`חובה: ${d.i} ${d.n}${d.need?` (צריך ${d.nn})`:''}.`:''}`, face:lk, rare:1,
      b:[['🏠 אני לוקח/ת',()=>{ if (d && d.need && !needOk(d)){ A.toast(`קודם צריך: ${d.nn}`,2800); return false; } arrive({lk,n,g:1},'rescue'); },['take',lk,n]],['לא עכשיו']] }); log(A.RARITY[t].i,`רוני הציע את ${n}`); }
  let ESC=null;
  function startEscape(c,why){ const fd=A.frontDoor(); if (!fd) return; ESC={cid:c.id,t0:performance.now(),ms:6000};
    A.startAct(c,{type:'wander',x:fd.x+0.5,y:fd.y+0.5,z:0}); A.glideToCat && A.glideToCat(c.id);
    card({i:'🏃',t:`${why}: ${nm(c)} ${G(c,'רץ','רצה')} לדלת!`,x:'יש לכם 6 שניות: נוגעים בחתול כדי לתפוס אותו.',b:[],auto:6.5,wm:1,nobell:1}); }
  function escTick(){ if (!ESC) return; const c=S().cats[ESC.cid]; if (!c){ ESC=null; return; }
    if (performance.now()-ESC.t0>ESC.ms){ ESC=null; c.needs.warm=Math.max(0,c.needs.warm-30); c.needs.fun=Math.max(0,c.needs.fun-20); stress(c,1); const C=C_(); if (C){ C.tr=C.tr||{}; C.tr[c.id]=Math.max(0,(C.tr[c.id]||0)-15); }
      card({i:'😿',who:'esther',vid:G(c,'esther-09m','esther-09f'),t:`${nm(c)} ${G(c,'ברח','ברחה')} לחדר המדרגות`,x:`"מצאתי ${G(c,'אותו','אותה')} מתחת למדרגות, ${G(c,'מפוחד','מפוחדת')} ${G(c,'ורועד','ורועדת')}. ${G(c,'הוא','היא')} בבית, אבל ייקח יום עד ש${G(c,'יירגע','תירגע')}."`,b:[['👍']]}); log('😿',`${nm(c)} ${G(c,'ברח ונמצא','ברחה ונמצאה')}`); } }
  const css=`#cpCard{position:fixed;inset-inline:10px;top:calc(env(safe-area-inset-top,0px) + 108px);z-index:68;max-width:440px;margin:0 auto;background:#fffaf3;border:2px solid #e8925a;border-radius:18px;box-shadow:0 10px 30px rgba(60,35,15,.25);padding:12px 14px;direction:rtl;font-size:15px;line-height:1.4}
#cpCard.rare{border-color:#6b5bd6;background:linear-gradient(#fffaf3,#f3efff)}#cpCard h3{margin:0 0 4px;font-size:16px;display:flex;gap:8px;align-items:center}#cpCard p{margin:0 0 8px}#cpCard .cpB{display:flex;flex-wrap:wrap;gap:6px}
#cpCard button,#cpPanel button.cpAct,#cpSay button,.cpDuty button{font:inherit;font-weight:700;border:0;border-radius:12px;padding:8px 12px;background:#e8925a;color:#fff}#cpCard button.gh{background:#efe4d6;color:#5a4636}
#cpCard canvas{width:44px;height:44px;flex:none}#cpSay{position:fixed;inset-inline:8px;bottom:calc(env(safe-area-inset-bottom,0px) + var(--bar,56px) + 10px);z-index:72;max-width:520px;margin:0 auto;display:flex;gap:10px;align-items:flex-end;direction:rtl}
#cpSay .bub{flex:1;position:relative;background:#fffaf3;color:#3d2c22;border:2px solid #e8925a;border-radius:18px 18px 18px 18px;padding:10px 13px;box-shadow:0 10px 26px rgba(60,35,15,.28)}
#cpSay .bub::before{content:'';position:absolute;inset-inline-start:-11px;bottom:16px;border:9px solid transparent;border-inline-end-color:#e8925a}#cpSay .bub::after{content:'';position:absolute;inset-inline-start:-7px;bottom:18px;border:7px solid transparent;border-inline-end-color:#fffaf3}
.cpP{position:relative;width:40px;height:40px;flex:none;border-radius:50%;background:#fff1e6;display:inline-flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 0 0 2px #fff,0 3px 8px rgba(60,35,15,.25)}.cpP i{font-style:normal;font-size:22px}.cpP img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:50%}
.cpP.big{width:62px;height:62px;box-shadow:0 0 0 3px #fff,0 6px 16px rgba(60,35,15,.35)}.cpP.big i{font-size:32px}
#cpSay b{display:block;color:#b05b26}#cpSay small{opacity:.75;font-weight:400;color:#6d5848}#cpSay p{margin:4px 0 8px;line-height:1.45;font-size:15.5px}#cpSay .cpR{display:flex;gap:6px;justify-content:flex-start}#cpSay button.gh{background:#efe4d6;color:#5a4636}
.cpWho{display:flex;align-items:center;gap:8px;margin:2px 0 4px}.cpWho .cpP{width:32px;height:32px}.cpWho b{color:#b05b26;font-size:14px}
#cpMap{position:fixed;inset:0;z-index:66;background:rgba(40,25,15,.5);display:flex;align-items:flex-end;justify-content:center}#cpMap .in{background:#fffaf3;width:100%;max-width:560px;max-height:90vh;overflow:auto;border-radius:22px 22px 0 0;padding:12px 14px 20px;direction:rtl}
#cpMap h2{margin:0 0 4px;font-size:19px}#cpMap .x{float:left;border:0;background:#efe4d6;border-radius:50%;width:34px;height:34px;font-size:16px}#cpMap .sub{color:#7a6252;font-size:13.5px;margin:0 0 8px}
.cmap{position:relative;width:100%;aspect-ratio:1/1.36;border-radius:18px;overflow:hidden;background:#cfe6b8;box-shadow:inset 0 0 0 2px #b9d39f}.cmap svg{position:absolute;inset:0;width:100%;height:100%}
.cmap button{position:absolute;transform:translate(-50%,-50%);border:0;background:none;padding:0;font:inherit;display:flex;flex-direction:column;align-items:center;width:31%;color:#4a3426;-webkit-tap-highlight-color:transparent}
.cmap .scn{position:static;width:min(100px,100%);height:auto;display:block;filter:drop-shadow(0 2px 1.5px rgba(60,35,15,.3))}.cmap button b{font-size:11px;font-weight:700;line-height:1.25;background:#fff;border-radius:9px;padding:1px 6px;margin-top:-4px;box-shadow:0 1px 4px rgba(60,35,15,.25);white-space:nowrap}
.cmap button i{font-style:normal;font-size:10px;line-height:1.25;margin-top:2px;background:#fffaf3;border-radius:8px;padding:0 5px;white-space:nowrap}.cmap button.pl b{background:#fff8e6}.cmap button:focus-visible{outline:3px solid #e8925a;outline-offset:2px;border-radius:12px}
.cmap button.cur b,.cmap button.cur i{background:#e8925a;color:#fff}.cmap button.cur b{box-shadow:0 0 0 2px #fff,0 2px 6px rgba(60,35,15,.35)}.cmap button.cur .scn{filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 4px #e8925a)}.cmap button.lk .scn{opacity:.72;filter:grayscale(.55)}.cmap button.lk b{opacity:.75}
.chars .cpP{width:24px;height:24px;vertical-align:middle;box-shadow:none}.chars .cpP i{font-size:15px}
.foc{display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px dashed #eadbc8}.foc canvas{width:40px;height:40px;flex:none}.foc .fn{flex:1;font-size:14px}.foc button{font:inherit;font-size:13px;border:0;border-radius:10px;padding:5px 8px;background:#e8925a;color:#fff;margin-inline-start:3px}.foc button.ok{background:#d9efd9;color:#3f8a55}
#cpLet{position:fixed;inset:0;z-index:70;background:rgba(40,25,15,.55);display:flex;align-items:center;justify-content:center;padding:14px}#cpLet .pap{background:#fdf6e6;background-image:repeating-linear-gradient(#fdf6e6 0 27px,#eadfc6 27px 28px);border-radius:6px;max-width:460px;width:100%;max-height:88vh;overflow:auto;padding:22px 22px 16px;box-shadow:0 18px 40px rgba(0,0,0,.35);direction:rtl;font-size:16px;line-height:28px;color:#4a3426;transform:rotate(-.6deg)}
#cpLet h2{margin:0 0 6px;font-size:20px;padding-left:50px}#cpLet .pap{position:relative}#cpLet .lsp{position:absolute;top:14px;left:14px;margin:0;width:44px;height:44px;padding:0;border-radius:50%;background:#fff3df;border:2px solid #e8925a;color:#4a3426;font-size:20px;line-height:1;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.15)}#cpLet .lsp.on{background:#e8925a;color:#fff}#cpLet .lsp[hidden]{display:none}#cpLet .sig{text-align:left;font-weight:700}#cpLet button{display:block;margin:12px auto 0;font:inherit;font-weight:700;font-size:17px;border:0;border-radius:14px;padding:11px 20px;background:#e8925a;color:#fff}
#cpPanel{position:fixed;inset:0;z-index:65;background:rgba(40,25,15,.45);display:flex;align-items:flex-end;justify-content:center}#cpPanel .in{background:#fffaf3;width:100%;max-width:560px;max-height:86vh;overflow:auto;border-radius:22px 22px 0 0;padding:14px 16px 22px;direction:rtl}
#cpPanel h2{margin:0;font-size:19px}#cpPanel h4{margin:14px 0 6px;font-size:15px;color:#8a5a35}#cpPanel .sub{color:#7a6252;font-size:14px;margin:2px 0 8px}#cpPanel .x{float:left;border:0;background:#efe4d6;border-radius:50%;width:34px;height:34px;font-size:16px}
#cpPanel ul{list-style:none;margin:0;padding:0}#cpPanel li.g{display:flex;gap:8px;align-items:flex-start;padding:7px 0;border-bottom:1px dashed #eadbc8;font-size:14.5px}#cpPanel li.g.ok{color:#3f8a55}#cpPanel li.g .gi{font-size:18px;width:24px;text-align:center}#cpPanel li.g .gp{margin-inline-start:auto;font-weight:700;white-space:nowrap}#cpPanel li.g .gt{flex:1}
#cpPanel .jr{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}#cpPanel .jr span{font-size:11px;text-align:center;background:#f3e8da;border-radius:8px;padding:4px 2px;line-height:1.25}#cpPanel .jr span.d{background:#d9efd9}#cpPanel .jr span.c{background:#e8925a;color:#fff}#cpPanel .jr span.l{opacity:.55}
#cpPanel .chars{display:flex;gap:8px;flex-wrap:wrap}#cpPanel .chars button{border:1px solid #e6d3bd;background:#fff;border-radius:14px;padding:6px 10px;font:inherit;font-size:13.5px}#cpPanel .lg{font-size:13px;color:#6d5848;margin:0;padding:0}#cpPanel .rw{background:#fff1e6;border-radius:12px;padding:8px 10px;font-size:14px}
#cpBtn{border:0;border-radius:14px;padding:5px 10px;font:inherit;font-weight:700;font-size:13px;background:#e8925a;color:#fff;white-space:nowrap}#cpBtn.pulse{animation:cpP 1.2s ease-in-out infinite}@keyframes cpP{50%{transform:scale(1.08)}}#cpDoor{border:0;border-radius:14px;padding:5px 9px;font:inherit;font-size:13px;background:#fff1e6;color:#6b4a33;white-space:nowrap}
.rb{display:inline-block;font-size:11.5px;font-weight:700;border-radius:10px;padding:1px 7px;margin-inline-end:5px;color:#fff;background:var(--rc,#888);vertical-align:1px}.rb.s{font-size:10px;padding:0 5px}
.cpDuty{margin-top:10px;padding:9px 11px;border-radius:14px;background:#f3efff;border:1px solid #d9d0ff;font-size:14px}.cpDuty.late{background:#fff0ec;border-color:#f3b9a8}.cpDuty b{display:block}.cpDuty small{display:block;color:#6d5f7c;margin:3px 0 6px}.cpDuty .nd{color:#b0452f}.cpDuty .ndok{color:#3f8a55}
#cityBtn{position:fixed;right:12px;bottom:calc(var(--bar,76px) + env(safe-area-inset-bottom,0px) + 14px);z-index:5;display:flex;align-items:center;gap:6px;border:0;border-radius:24px;padding:7px 15px 7px 12px;font:inherit;font-weight:800;font-size:15px;color:#fff;background:linear-gradient(180deg,#6cc086 0%,#3f9a5f 55%,#358752 100%);box-shadow:0 4px 0 #2b6b42,0 8px 16px rgba(30,60,35,.35),inset 0 1px 0 rgba(255,255,255,.5);text-shadow:0 1px 1px rgba(0,0,0,.25);direction:rtl;-webkit-tap-highlight-color:transparent}
#cityBtn i{font-style:normal;font-size:22px;line-height:1;filter:drop-shadow(0 1px 1px rgba(0,0,0,.25))}#cityBtn:active{transform:translateY(3px);box-shadow:0 1px 0 #2b6b42,0 3px 8px rgba(30,60,35,.3),inset 0 1px 0 rgba(255,255,255,.5)}
body.onScreen #cityBtn,body.onScreen #cityHint,body.tutOn #cityBtn,body.tutOn #cityHint,body:has(.sheet.open) #cityBtn,body:has(#c8bs.on) #cityBtn,body:has(#c8cs.on) #cityBtn,body:has(#c8ring) #cityBtn,body:has(#vtIn) #cityBtn,body:has(.sheet.open) #cityHint,body:has(#c8ring) #cityHint{display:none}
#cityHint{position:fixed;right:10px;bottom:calc(var(--bar,76px) + env(safe-area-inset-bottom,0px) + 66px);z-index:5;max-width:230px;background:#3d2c22;color:#fff;border-radius:12px;padding:8px 12px;font-size:13.5px;line-height:1.4;direction:rtl;box-shadow:0 6px 16px rgba(0,0,0,.3);animation:cityIn .35s ease-out}#cityHint:after{content:'';position:absolute;right:30px;bottom:-7px;border:7px solid transparent;border-bottom:0;border-top-color:#3d2c22}#cityHint b{color:#ffd8a8}
@keyframes cityIn{from{opacity:0;transform:translateY(8px)}}
#cityBtn.new{animation:cityP 1.3s ease-in-out 4}@keyframes cityP{50%{transform:scale(1.07)}}
@media (prefers-reduced-motion:reduce){#cpBtn.pulse,#cityBtn.new,#cityHint{animation:none}}
#cpPanel li.g.lk{opacity:.62}#cpPanel li.g.lk .nx{color:#8a6a52;font-size:12px}#cpPanel li.g.opt{border-style:dashed}#cpPanel li.g.opt .gp{font-size:11px}
#cpWalk{position:fixed;inset:0;z-index:66;background:#fffaf3;display:flex;flex-direction:column;align-items:center;direction:rtl;color:#4a3426;overflow:auto}
#cpWalk>*{flex:none}#cpWalk h2{margin:calc(env(safe-area-inset-top,0px) + 14px) 0 4px;font-size:19px}#cpWalk p.sub{margin:0 14px 10px;font-size:13px;text-align:center;color:#7a5a44}
#cpWalk .mp{position:relative;width:min(94vw,520px);aspect-ratio:1/1.12;border-radius:20px;overflow:hidden;box-shadow:inset 0 0 0 2px #b9d39f;background:#cfe6b8}#cpWalk .mp>svg{position:absolute;inset:0;width:100%;height:100%}
#cpWalk .pl{position:absolute;transform:translate(-50%,-50%);width:28%;text-align:center;font-size:11px;line-height:1.15}#cpWalk .pl svg{display:block;width:min(72px,100%);height:auto;margin:0 auto;filter:drop-shadow(0 2px 1.5px rgba(60,35,15,.3))}
#cpWalk .pl b{display:inline-block;margin-top:-3px;background:#fff;border-radius:9px;padding:0 6px;box-shadow:0 1px 4px rgba(60,35,15,.25);white-space:nowrap}
#cpWalk .tip{margin:12px 16px 6px;padding:10px 12px;background:#f3efff;border-radius:14px;font-size:13.5px;max-width:520px;line-height:1.45}#cpWalk .rn{display:flex;gap:10px;align-items:center}#cpWalk .rn p{margin:0}
#cpWalk .rb{display:flex;justify-content:center;gap:8px;margin:4px 0 calc(env(safe-area-inset-bottom,0px) + 14px)}#cpWalk .rb button{-webkit-tap-highlight-color:transparent;font:inherit;font-weight:700;border:0;border-radius:14px;padding:11px 18px;min-height:46px;background:#e8925a;color:#fff}#cpWalk .rb button.gh{background:#efe4d6;color:#5a4636;min-height:40px;padding:8px 14px}`;
  { const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st); }
  const badgeTxt=t=>`${A.RARITY[t].i} ${A.RARITY[t].n}`;
  function badge(c,big){ const t=tier(c); if (t<0) return ''; if (!big && t<1) return ''; const r=A.RARITY[t]; return `<span class="rb${big?'':' s'}" style="--rc:${r.c}" title="דרגת נדירות">${r.i} ${r.n}</span>`; }
  let Q=[], CUR=null, autoT=0;
  const WMQ=()=>A.wm||null;
  function cardPrio(o){ if (o.wm!=null) return o.wm; if (o.face!=null || o.rare) return 1; if ((o.b||[]).some(x=>x&&x[1])) return 2; return 3; }
  function card(o){ const W=WMQ(); if (!W){ Q.push(o); if (!CUR) nextCard(); return; }
    const p=cardPrio(o); o._wm=W.push({ k:'card', p, show:()=>showCard(o), alive:()=>CUR===o && !!$('cpCard'), tip:{ i:o.i||'💡', t:o.t, x:o.x } });
    if (o._wm && o._wm.st!=='bell') wqAdd(o); }
  function wqList(){ const s=S(); if (!s) return null; if (!Array.isArray(s.wq)) s.wq=[]; return s.wq; }
  function wqAdd(o){ const q=wqList(); if (!q || o.nobell || o._q) return; const s=S(); s.wqN=(s.wqN|0)+1; o._q=s.wqN;
    const b=(o.b||[]).map(x=>[String(x[0]), x[1]?(Array.isArray(x[2])?x[2]:0):null]);
    const r={ q:o._q, k:'card', o:{ i:o.i, who:o.who||null, vid:typeof o.vid==='string'?o.vid:null, t:o.t, x:o.x||'', face:o.face==null?null:o.face, rare:o.rare?1:0, wm:o.wm==null?null:o.wm, auto:o.auto||0, dyn:o.dyn?1:0 }, b, lost:b.some(x=>x[1]===0)?1:0 };
    q.push(r); if (q.length>20) q.splice(0,q.length-20); }
  function wqDrop(id){ const q=wqList(); if (!q || !id) return; const j=q.findIndex(r=>r.q===id); if (j>=0) q.splice(j,1); }
  function wqSay(){ const q=wqList(); if (!q) return; const s=S(); let r=q.find(x=>x.k==='say');
    const lines=(SAYCUR?[SAYCUR]:[]).concat(SQ).map(l=>{ const [who,tx,id]=l; const t=typeof tx==='function'?tx():tx; const i2=typeof id==='function'?id():id; return [who,String(t||''),typeof tx==='function'?null:(i2||null)]; }).filter(l=>l[1]);
    if (!lines.length){ if (r) q.splice(q.indexOf(r),1); return; }
    if (!r){ s.wqN=(s.wqN|0)+1; r={ q:s.wqN, k:'say' }; q.push(r); } r.l=lines; r.dn=SAYTOK||null; }
  const BA={ sel:id=>()=>A.selectCat(id), shop:()=>()=>{ A.openSheet('shop'); A.renderShop(); }, map:()=>()=>{ setTimeout(map,50); }, panel:()=>()=>{ setTimeout(panel,60); },
    fix:()=>fixScreen, adopt:(lk,n)=>()=>adopt({lk,n},1), ret:()=>()=>{ setTimeout(()=>walk('ret'),80); },
    take:(lk,n)=>()=>{ const d=DUTY[CL(lk).look]; if (d && d.need && !needOk(d)){ A.toast(`קודם צריך: ${d.nn}`,2800); return false; } arrive({lk,n,g:1},'rescue'); },
    vac:()=>()=>{ const s=S(), C=C_(); if (s.coins<10){ A.toast('חסרים כפונים'); return false; } s.coins-=10; C.vacDue=GT+30; C.vacLate=0; log('💉','חיסון חוזר'); } };
  function wqRestore(list){ for (const r of list){ try{
      if (r && r.k==='say' && Array.isArray(r.l) && r.l.length){ say(r.l.map(l=>[l[0],l[1],l[2]||null]), sayDone(r.dn), r.dn); continue; }
      if (!r || r.k!=='card' || !r.o || !r.o.t) continue;
      if (r.lost){ const W=WMQ(); if (W) W.bell({i:r.o.i,t:r.o.t,x:r.o.x}); continue; }
      const o=Object.assign({}, r.o); if (o.who==null) delete o.who; if (o.face==null) delete o.face; if (o.wm==null) delete o.wm; if (!o.vid) delete o.vid;
      o.b=(r.b||[]).map(([l,k])=>{ if (!k) return [l]; const f=BA[k[0]]; return f?[l,f(...k.slice(1)),k]:[l]; }); card(o); }catch(e){ console.warn(e); } } }
  function nextCard(){ if (WMQ()){ closeCard(false); return; } const el=$('cpCard'); if (el) el.remove(); stopVoice('card'); CUR=Q.shift()||null; clearTimeout(autoT); if (!CUR) return; showCard(CUR); }
  function closeCard(user){ const el=$('cpCard'), o=CUR; if (el) el.remove(); stopVoice('card'); clearTimeout(autoT); CUR=null;
    if (o) wqDrop(o._q); const W=WMQ(); if (!W) return; if (o && !user && el && !o.nobell && !(o.b&&o.b.some(x=>x&&x[1]))) W.bell({i:o.i,t:o.t,x:o.x}); W.done(o&&o._wm||'card'); }
  function stepBack(){ const W=WMQ(), o=CUR; if (!W || !o || !o._wm) return; const el=$('cpCard'); if (el) el.remove(); stopVoice('card'); clearTimeout(autoT); CUR=null; W.requeue(o._wm); }
  function showCard(o){ const old=$('cpCard'); if (old) old.remove(); clearTimeout(autoT); CUR=o;
    const d=document.createElement('div'); d.id='cpCard'; d.setAttribute('role','status'); if (CUR.rare) d.classList.add('rare');
    const ch=CUR.who?CH[CUR.who]:null;
    d.innerHTML=`<h3>${CUR.face!=null?'<canvas width="88" height="88"></canvas>':ch?por(CUR.who):`<span style="font-size:24px">${CUR.i}</span>`}<span>${esc(CUR.t)}</span></h3>${ch&&CUR.face!=null?`<div class="cpWho">${por(CUR.who)}<b>${ch.n}</b></div>`:''}<p>${ch&&CUR.face==null?`<b>${ch.n}:</b> `:''}${esc(CUR.x||'')}</p><div class="cpB"></div>`;
    const bb=d.querySelector('.cpB'); const btns=CUR.b&&CUR.b.length?CUR.b:[];
    btns.forEach(([l,fn],i)=>{ const b=document.createElement('button'); b.type='button'; b.textContent=l; if (!fn) b.className='gh'; b.onclick=()=>{ if (CUR!==o) return; const r=fn?fn():undefined; if (r===false) return; A.save(); A.hud(); if (WMQ()) closeCard(true); else nextCard(); }; bb.appendChild(b); });
    document.body.appendChild(d);
    if (CUR.face!=null){ const cv=d.querySelector('canvas'); try{ window.__ct && drawFaceLk(cv,CUR.face); }catch(e){} }
    if (ch){ const q=quoteOf(CUR.x); if (q) speak(CUR.who, q, CUR.vid&&!CUR.dyn?CUR.vid:null, 'card'); }
    const au=CUR.auto || (btns.length<=1?11:0); if (au) autoT=setTimeout(()=>{ if (CUR===o) nextCard(); }, au*1000); }
  function drawFaceLk(cv,lk){ const look=CL(lk).look, g=cv.getContext('2d'); const K=A.LOOK[look]; g.clearRect(0,0,88,88); A.catHead(g,K,look,44,52,26/(K.wide?1.12:1)/(K.fluffy?1.15:1),false,1.2,0,null); }
  let SQ=[], SAYING=false, onSaid=null;
  let heV=null; function voice(){ if (heV!==null) return heV; try{ const v=speechSynthesis.getVoices(); heV=v.find(x=>/^he/i.test(x.lang))||false; if (!v.length) heV=null; }catch(e){ heV=false; } return heV; }
  let VOSET=null, VOEL=null, VOOWN=null, VOSEQ=0, VOUNL=false, VOHOOK=null; function voHook(){ if (VOHOOK) try{ VOHOOK(); }catch(e){} } const VOURL=new Map();
  let VOREADY=Promise.resolve(); try{ VOREADY=fetch('vo/index.json?v=0805').then(r=>r.ok?r.json():null).then(j=>{ VOSET=new Set((j&&j.lines)||[]); }).catch(()=>{ VOSET=new Set(); }); }catch(e){ VOSET=new Set(); }
  function voEl(){ if (!VOEL){ try{ VOEL=new Audio(); VOEL.preload='auto'; VOEL.onended=()=>{ const f=VOEL&&VOEL._next; if (f) f(); }; }catch(e){ VOEL=null; } } return VOEL; }
  function voUnlock(){ if (VOUNL) return; const el=voEl(); if (!el) return; VOUNL=true; if (el._busy) return; try{ el.src='data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU5LjI3LjEwMAAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAABAAAAR8Aubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm50dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0ejo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Oj/////////////////////////////////AAAAAExhdmM1OS4zNwAAAAAAAAAAAAAAACQCcQAAAAAAAAEfOUB6oQAAAAAAAAAAAAAAAAD/8xDEAAAAA0gAAAAATEFNRTMuMTAwVVVVVf/zEsQNAAADSAAAAABVVVVVVVVVVVVVVVVVVf/zEMQbAAADSAAAAABVVVVVVVVVVVVVVVVV//MQxCgAAANIAAAAAFVVVVVVVVVVVVVVVVU='; const p=el.play(); if (p && p.catch) p.catch(()=>{ VOUNL=false; }); }catch(e){ VOUNL=false; } }
  try{ for (const ev of ['pointerdown','keydown','touchend']) document.addEventListener(ev,voUnlock,{capture:true,passive:true}); }catch(e){}
  function stopVoice(own){ if (own && VOOWN!==own) return; VOSEQ++; VOOWN=null; try{ if (VOEL){ VOEL._next=null; VOEL._busy=false; VOEL.pause(); } if (window.speechSynthesis) speechSynthesis.cancel(); }catch(e){}  voHook(); }
  function voUrl(id){ const u=VOURL.get(id); if (u) return Promise.resolve(u);
    return fetch('vo/'+id+'.mp3?v=0805').then(r=>{ if (!r.ok) throw 0; return r.blob(); }).then(b=>{ const x=URL.createObjectURL(b); VOURL.set(id,x);
      if (VOURL.size>12){ const [k0,u0]=VOURL.entries().next().value; VOURL.delete(k0); try{ URL.revokeObjectURL(u0); }catch(e){} } return x; }); }
  function playVo(ids,own,fb){ const seq=++VOSEQ, el=voEl(); VOOWN=own||null; let i=0; if (!el){ if (fb) fb(); return; } el._busy=true;
    const fail=()=>{ if (seq!==VOSEQ) return; el._busy=false; VOOWN=null; voHook(); if (fb && i===1) fb(); };
    const next=()=>{ if (seq!==VOSEQ) return; const id=ids[i++]; el._next=null; if (!id){ el._busy=false; VOOWN=null; voHook(); return; }
      voUrl(id).then(u=>{ if (seq!==VOSEQ) return; try{ if (A.PREFS().mute){ stopVoice(); return; } }catch(e){}
        el._next=next; el.src=u; const pr=el.play(); if (pr && pr.catch) pr.catch(fail); }).catch(fail); };
    next(); voHook(); }
  try{ window.addEventListener('ct-mute',e=>{ if (e.detail) stopVoice(); }); document.addEventListener('visibilitychange',()=>{ if (document.hidden) stopVoice(); }); }catch(e){}
  function quoteOf(x){ const m=String(x||'').match(/"[^"]+"/g); return m?m.map(q=>q.slice(1,-1)).join(' '):''; }
  function spoken(x){ const q=quoteOf(x); return q || String(x||'').replace(/\([^)]*\)/g,'').trim(); }
  const SPLOG=[];
  function speak(who,text,id,own){ const has=!!(id&&VOSET&&VOSET.has(id)); SPLOG.push([who,id||null,has?'mp3':'tts',String(text).slice(0,40)]); if (SPLOG.length>60) SPLOG.shift(); try{ if (A.PREFS().mute) return; }catch(e){ return; } const t=String(text||'').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu,'').trim(); if (!t) return; stopVoice();
    if (has){ playVo([id],own||'say',()=>tts(who,t)); return; }
    tts(who,t); }
  function tts(who,text){ try{ if (!window.speechSynthesis) return; const v=voice(); if (!v) return; const u=new SpeechSynthesisUtterance(text); u.lang='he-IL'; u.voice=v; u.pitch=CH[who]?CH[who].v[0]:1; u.rate=CH[who]?CH[who].v[1]:1; speechSynthesis.speak(u); }catch(e){} }
  function por(who,big){ const ch=CH[who]; if (!ch) return ''; return `<span class="cpP${big?' big':''}" aria-hidden="true"><i>${ch.i}</i><img src="por/${who}.webp?v=0700" alt="" loading="lazy" decoding="async" onerror="this.remove()"></span>`; }
  let SAYON=false, SAYIT=null, SAYCUR=null, SAYTOK=null;
  function sayDone(tok){ const m=/^lvEnd:(\d+)$/.exec(tok||''); if (m) return ()=>endDone(+m[1]); if (tok==='lvStart') return ()=>panel(); return null; }
  function say(lines,done,tok){ for (const l of lines) SQ.push(l); if (done){ onSaid=done; SAYTOK=tok||null; } wqSay(); if (SAYING) return; SAYING=true; const W=WMQ();
    if (!W){ nextSay(); return; }
    SAYIT=W.push({ k:'say', p:0, show:()=>{ if (!SQ.length){ SAYING=false; const f=onSaid; onSaid=null; if (f) f(); return false; } SAYON=true; nextSay(); if (!SAYON) return false; }, alive:sayAlive }); }
  function sayAlive(){ if (!SAYON) return false; if ($('cpSay')) return true; SAYON=false; SAYIT=null; SAYING=false; SQ=[]; onSaid=null; SAYCUR=null; SAYTOK=null; wqSay(); return false; }
  function nextSay(){ const el=$('cpSay'); if (el) el.remove(); const l=SQ.shift(); SAYCUR=l||null; if (!l){ SAYING=false; const it=SAYIT; SAYON=false; SAYIT=null; const f=onSaid; onSaid=null; SAYTOK=null; wqSay(); if (it && WMQ()) WMQ().done(it); if (f) f(); return; } SAYING=true; wqSay();
    const [who,tx,id1]=l, dyn=typeof tx==='function', t=dyn?tx():tx, ch=CH[who], id0=typeof id1==='function'?id1():id1, id=(dyn&&typeof id1!=='function')?null:(id0||null); if (!t){ nextSay(); return; }
    const d=document.createElement('div'); d.id='cpSay'; d.setAttribute('role','dialog'); d.setAttribute('aria-label',ch.n); if (id0) d.dataset.line=id0;
    d.innerHTML=`${por(who,1)}<div class="bub"><b>${ch.n} ${ch.r?`<small>· ${ch.r}</small>`:''}</b><p>${esc(t)}</p><div class="cpR"><button type="button" class="ok">המשך ◂</button>${window.speechSynthesis||VOSET?'<button type="button" class="gh sp" aria-label="להשמיע">🔊</button>':''}</div></div>`;
    document.body.appendChild(d); d.querySelector('.ok').onclick=()=>{ stopVoice(); nextSay(); }; const sp=d.querySelector('.sp'); if (sp) sp.onclick=()=>{ heV=null; const m=A.PREFS().mute; if (m){ A.toast('הצלילים כבויים 🔇'); } speak(who,spoken(t),id); };
    speak(who,spoken(t),id); C_() && (C_().said=C_().said||{}, C_().said[who]=id?[t,id]:t); }
  function letter(optional=false){ const s=S(), C=s.camp, n=s.cats.length, h=C.hide!=null?s.cats[C.hide]:null;
    const d=document.createElement('div'); d.id='cpLet'; d.setAttribute('role','dialog'); d.setAttribute('aria-label','מכתב מדודה רחל');
    d.innerHTML=`<div class="pap"><button type="button" class="lsp" aria-label="להקריא את המכתב" hidden>🔊</button><h2>💌 מכתב מדודה רחל</h2>
<p>למי שמחזיק עכשיו את המפתח שלי,</p>
<p>עברתי לדיור מוגן, ושם אי אפשר להחזיק חתולים. אז השארתי לכם את הסטודיו שלי, ואת החבורה: ${(s.c8&&s.c8.fo&&s.c8.fo.length)?`${n+s.c8.fo.length} חתולים, כל אחד עם האופי שלו. ${n} כבר מחכים לכם בבית, ואת השאר השארתי בינתיים באומנה אצל רוני מהעמותה. כל פעם שהבית יהיה מוכן לעוד חתול (עוד ארגז חול, מקום מנוחה לכל אחד, ובית שמח), רוני יחזיר לכם עוד אחד`:`${n} חתולים, כל אחד עם האופי שלו`}.</p>
<p>אני יודעת שהדירה מוזנחת. יש בלגן על הרצפה, יש ארגז חול אחד לכולם והוא במקום לא טוב, והקערות כמעט ריקות.</p>
<p>תדאגו להם כמו שצריך: אוכל, מים, ארגז נקי, משחק, וטרינר כשצריך, והרבה סבלנות. מר שמעוני, בעל הבית, יבוא לבדוק. הוא נובח אבל לא נושך.</p>
${h?`<p>נ.ב. ${esc(nm(h))} ${G(h,'מתחבא','מתחבאת')} ${HP().in} מאז שהלכתי. חטיף ושקט, בלי לרדוף.</p>`:''}
<p class="sig">באהבה, רחל 🐾</p><button type="button" class="go">${optional?'חזרה לבית':'🔑 נכנסים'}</button></div>`;
    document.body.appendChild(d);
    { const fo=!!(s.c8&&s.c8.fo&&s.c8.fo.length), ids=fo?['rachel-l1','rachel-l2','rachel-l3']:['rachel-l1','rachel-l3'], lsp=d.querySelector('.lsp');
      const upd=()=>{ if (!d.isConnected){ if (VOHOOK===upd) VOHOOK=null; return; } const on=VOOWN==='letter'; lsp.classList.toggle('on',on); lsp.textContent=on?'⏹':'🔊'; lsp.setAttribute('aria-label',on?'לעצור את ההקראה':'להקריא את המכתב'); };
      VOREADY.then(()=>{ if (d.isConnected && VOSET && ids.every(x=>VOSET.has(x))) lsp.hidden=false; });
      lsp.onclick=()=>{ if (VOOWN==='letter'){ stopVoice('letter'); return; } let m=false; try{ m=A.PREFS().mute; }catch(e){} if (m){ A.toast('הצלילים כבויים 🔇'); return; }
        SPLOG.push(['rachel',ids.join('+'),'letter','letter']); stopVoice(); VOHOOK=upd; playVo(ids,'letter'); }; }
    d.querySelector('.go').onclick=()=>{ stopVoice('letter'); VOHOOK=null; d.remove(); if (optional){ $('openingLetter').focus(); return; } C.intro=1; A.save(); peekHide();
      say([['shimoni','אז אתם הקרובים של רחל? הנה המפתח. שבוע. בעוד שבוע אני חוזר, ואני רוצה לראות דירה, לא גן חיות.','shimoni-01']], ()=>{ panel(); onPanelClose=()=>{ const s2=S(); if (s2 && s2.tut===0 && !A.PREFS().tutDone) A.startTut(false); else if (s2) { s2.tut=1; s2.seenHelp=true; } }; }); }; }
  function peekHide(yf){ const C=C_(); if (C && C.hide!=null && S().cats[C.hide] && A.glideCenter) A.glideCenter(C.hide,null,yf||0.4); }
  let onPanelClose=null;
  function panel(){ const s=S(), C=s.camp; if (!C) return; let el=$('cpPanel'); if (el) el.remove();
    const L=LV[C.lv], gl=L?L.goals():[], E=s.ev||{}, firstOpen=gl.findIndex(g=>!g.opt && g.h<g.n);
    const short=t=>String(t).split(/[(:]/)[0].trim().slice(0,46);
    const xr=(C.lv>6 && retDue())?retRow()[0]:null, xrow=xr?`<li class="g opt"><span class="gi">${xr.i}</span><span class="gt">${esc(xr.t)}<br><button type="button" class="cpAct" data-act="giveback">${esc(xr.act.l)}</button></span><span class="gp">רשות</span></li>`:'';
    const jr=JOURNEY.map(([t,h],i)=>{ const n=i+1, cls=n<C.lv?'d':n===C.lv?'c':n>LAST?'l':''; return `<span class="${cls}" title="${esc(HOMEN[h])}">${n<C.lv?'✓':n>LAST?'🔒':n}<br>${esc(t)}</span>`; }).join('');
    el=document.createElement('div'); el.id='cpPanel';
    el.innerHTML=`<div class="in" role="dialog" aria-label="שלב ומשימות"><button class="x" type="button" aria-label="סגור"><svg class="ic" aria-hidden="true"><use href="#i-x"/></svg></button>
      <h2>${L?`<svg class="ic" aria-hidden="true"><use href="#i-flag"/></svg> שלב ${C.lv} מתוך 14 · ${esc(L.t)}`:'🏆 סוף המסע "הירושה"'}</h2><div class="sub">🏠 ${esc(HOMEN[s.home]||'')} · ${esc(L?L.blurb:'כל 14 השלבים הושלמו. מכאן משחק חופשי: אירועים, חתולים בדלת, חובות טיפול, ורוני מהעמותה עוד יבקש עזרה.')}</div>
      ${C.map?'<button type="button" class="cpAct" data-map="1" style="margin:4px 0 2px">🗺️ מפת העיר</button>':''}
      ${L?`<ul>${gl.map((g,i)=>{ const ok=g.h>=g.n, lk=L.seq && !ok && !g.opt && i>firstOpen; const prev=lk?gl[i-1]:null;   // 0.9.2-alpha.6: a chain level (seq) locks each step until the one before it is done
        return `<li class="g${ok?' ok':''}${lk?' lk':''}${g.opt?' opt':''}"><span class="gi">${ok?'✅':lk?'🔒':g.i}</span><span class="gt">${esc(g.t)}${lk?`<br><small class="nx">🔒 אחרי: ${esc(prev.i)} ${esc(short(prev.t))}</small>`:g.act&&!ok?`<br><button type="button" class="cpAct" data-act="${g.act.k}">${esc(g.act.l)}</button>`:''}</span><span class="gp">${g.opt&&!ok?'רשות':`${Math.min(g.h,g.n)}/${g.n}`}</span></li>`; }).join('')}${xrow}</ul>
      ${C.lv===9&&C.fo?`<h4>🐾 באומנה אצל העמותה</h4>${C.fo.map((f,i)=>`<div class="foc"><canvas width="88" height="88" data-fo="${f.lk}"></canvas><span class="fn"><b>${esc(f.n)}</b><br><small>${esc(CL(f.lk).desc)}</small></span>${[['g','🪮'],['p','📸'],['c','📝']].map(([k,ic])=>`<button type="button" class="${f[k]?'ok':''}" data-foi="${i}:${k}" aria-label="${k}">${f[k]?'✓':ic}</button>`).join('')}</div>`).join('')}`:''}
      <div class="rw">🎁 פרס: ${L.reward.coins} כפונים${L.reward.items?' + סל צעצועים':''}${L.reward.cat?' + חתול שמרוויחים (לא שכיח ומעלה, לפי טבלת הנדירות)':''}${L.reward.lk!=null?` + ${esc(A.RARITY[A.tierOf(L.reward.lk)].i)} חתול מהעמותה`:''}</div>`:''}
      <h4>🗺️ המסע: 14 שלבים ב-6 בתים</h4><div class="jr">${jr}</div>
      <h4>💬 לדבר עם</h4><div class="chars">${['rachel','shimoni','esther','maya','roni'].filter(k=>k!=='maya'||C.lv>=3).filter(k=>k!=='roni'||C.lv>=4).filter(k=>k!=='esther'||C.lv>=2).map(k=>`<button type="button" data-ch="${k}">${por(k)} ${CH[k].n}</button>`).join('')}</div>
      ${(E.door&&E.door.length)?`<h4>🚪 מחכים בדלת (${E.door.length})</h4><p class="lg">${E.door.map(d=>esc(d.n)).join(', ')} · הבית מלא (${s.cats.length}/${cap()}). כשעוברים לבית גדול יותר הם נכנסים.</p>`:''}
      ${(E.log&&E.log.length)?`<h4>📖 יומן</h4><ul class="lg">${E.log.slice(0,6).map(l=>`<li>יום ${l[0]} · ${l[1]} ${esc(l[2])}</li>`).join('')}</ul>`:''}</div>`;
    document.body.appendChild(el);
    const close=()=>{ el.remove(); const f=onPanelClose; onPanelClose=null; if (f) f(); };
    el.querySelector('.x').onclick=close; el.addEventListener('click',e=>{ if (e.target===el) close(); });
    el.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{ if (doAct(b.dataset.act)!=='x') panel(); });
    el.querySelectorAll('canvas[data-fo]').forEach(cv=>{ try{ drawFaceLk(cv,+cv.dataset.fo); }catch(e){} });
    el.querySelectorAll('[data-foi]').forEach(b=>b.onclick=()=>{ const [i,k]=b.dataset.foi.split(':'); const f=C.fo[+i]; if (!f || f[k]) return; f[k]=GT; A.toast({g:`🪮 ${f.n} מבריק ורגוע`,p:`📸 תמונה של ${f.n} באור החלון. איזה פרצוף!`,c:`📝 כרטיס האימוץ של ${f.n} מוכן`}[k]); A.save(); panel(); });
    { const mb=el.querySelector('[data-map]'); if (mb) mb.onclick=()=>{ close(); map(); }; }
    el.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{ const k=b.dataset.ch; close(); const [tt,ti]=talk(k); say([[k,tt,ti]]); }); }
  function talk(k){ const C=C_(), sv=(C.said||{})[k], L=LV[C.lv];
    if (L && L.talk && L.talk[k]) return L.talk[k];
    const T={ rachel:['(מכתב ישן מהמגירה) "החתולים יודעים מי אוהב אותם. תנו להם זמן."','rachel-13'], shimoni:C.lv<=1?['שבוע. אני רוצה לראות דירה, לא גן חיות.','shimoni-03']:['רשת בחלון, עמוד גירוד, ספה שלמה… טוב. ואיך קוראים לג׳ינג׳י הזה?','shimoni-04'],
      esther:['מי ביישן? מי אוכל של אחרים? תשאלו אותי, אני מכירה את כולם.','esther-07'], maya:['אני לא מאבחנת מהתעטשות אחת. בודקים, ובינתיים מפרידים: קערות משלו, ולשטוף ידיים.','maya-05'], roni:['לא כל חתול רחוב צריך בית. כל חתול רחוב צריך מישהו.','roni-02'] };
    if (sv) return Array.isArray(sv)?sv:[sv,null]; return T[k]; }
  function doAct(k){ const s=S(), C=s.camp;
    if (k==='car'){ const last=C.carT||-9; if (GT-last<2/24){ A.toast('החתולים צריכים זמן. עוד קצת, ואז שוב חטיף במנשא'); return; } C.car=(C.car||0)+1; C.carT=GT; const nm8=VT()&&VT().treat(); A.toast(nm8?`🧳 ${C.car}/3: ${nm8} נכנס למנשא בשביל החטיף`:`🧺 ${C.car}/3: מישהו נכנס לכלוב בשביל החטיף`); }
    const wait=(key,gap,msg)=>{ const last=C[key]||-9; if (GT-last<gap){ A.toast(msg); return true; } C[key]=GT; return false; };
    const pay=n=>{ if (s.coins<n){ A.toast(`חסרים ${Math.ceil(n-s.coins)} כפונים`); return false; } s.coins-=n; return true; };
    if (k==='net'){ if (C.net || !pay(30)) return; C.net=GT; s.ev.torn=0; log('🪟','רשתות ביטחון בחלונות'); A.toast('🪟 רשתות על כל החלונות. אפשר לפתוח חלון בלי לדאוג'); }
    if (k==='stray5'){ const st=C.s5&&C.s5.st; if (st) card(strayCard(st)); }
    if (k==='borrow'){ const el=$('cpPanel'); if (el) el.remove(); onPanelClose=null; walk('bor'); return 'x'; }   // 0.9.2-alpha.6
    if (k==='giveback'){ if (!retDue()) return; const el=$('cpPanel'); if (el) el.remove(); onPanelClose=null; walk('ret'); return 'x'; }
    if (k==='release'){ if (S().home<1 || !C.qr) return; const r=rel6(); if (r.done || !r.next) return; const c=r.next; C.rel=(Array.isArray(C.rel)?C.rel:[]).concat([c.id]); const i=C.rel.length-1; try{ A.sprDirty(); }catch(e){}
      c.needs.fun=Math.min(100,c.needs.fun+6); try{ A.glideToCat && A.glideToCat(c.id); A.say(c,['…מיאו? 🐾','*מרחרח* 👃','🐾','מיאו 😺'][i%4],{force:true}); }catch(e){}
      const tips=[`יצא${G(c,'','ה')} לאט, ${G(c,'הריח','הריחה')} את החדר השקט ו${G(c,'הלך','הלכה')} ישר לקערה`,`עוד לא ${G(c,'מוכן','מוכנה')}: הדלת פתוחה, ${G(c,'יוצא','יוצאת')} כשבא ${G(c,'לו','לה')}`,`יצא${G(c,'','ה')} ו${G(c,'התחבא','התחבאה')} מתחת למיטה. זה בסדר, יום ראשון`,`יצא${G(c,'','ה')} בשקט ו${G(c,'התחיל','התחילה')} לחקור את החדר`];
      log('🔓',`${nm(c)} ${G(c,'יצא','יצאה')} מהמנשא`); const d=rel6();
      A.toast(`🔓 ${d.h}/${d.n} · ${nm(c)} ${tips[i%tips.length]}`,3400);
      if (d.done && (C.bn|0)>0 && !C.ret) card({i:'🧳',who:'roni',vid:RONI6.out[1],t:'כולם בחוץ',x:`"${RONI6.out[0]}" (${C.bn} ${C.bn===1?'מנשא מושאל':'מנשאים מושאלים'}; רשות, אפשר גם אחר כך: במפה, העמותה)`,b:[['🚶 להחזיר עכשיו',()=>{ setTimeout(()=>walk('ret'),80); },['ret']],['אחר כך']]}); }
    if (k==='pack'){ if (C_().lv===6 && C.c6 && !car6().done){ A.toast('🧳 קודם צריך מנשא לכל חתול: הולכים לרוני להשאיל'); return; } C.pack=GT; C.pkN=HCATS().length; C.pkI=null; pkMap(C); A.sprDirty(); A.toast((C.car||0)>=3?'🧳 כולם במנשאים, כל אחד עם שמיכה שמריחה מהבית. האימון השתלם':'🧺 ארזנו את כולם. בלי אימון היה קשה, אבל הצלחנו'); log('🧺','ארוזים למעבר'); }
    if (k==='home'){ const el=$('cpPanel'); if (el) el.remove(); onPanelClose=null; A.openHome(); return 'x'; }
    if (k==='quiet'){ if (S().home<1) return; C.qr=GT; C.e6=GT+1.5/24; for (const c of s.cats) c.needs.fun=Math.min(100,c.needs.fun+8); log('🚪','יום ראשון שקט'); A.toast('🚪 יום ראשון בחדר אחד, עם כל מה שצריך. מחר פותחים את כל הבית'); }
    if (k==='colony'){ if (wait('colT',3/24,'המושבה אכלה לא מזמן. עוד קצת')) return; if (!pay(5)){ C.colT=0; return; } C.col=(C.col||0)+1; log('🍲',`האכלה במושבה (${C.col})`); A.toast(`🍲 ${C.col}/3: האכלה בגינה, באותה שעה ובאותו מקום`); }
    if (k==='tnr7'){ if (!pay(30)) return; C.tnr7=(C.tnr7||0)+1; s.ev.tnr=(s.ev.tnr||0)+1; log('✂️','עיקור והחזרה במושבה'); A.toast(`✂️ ${C.tnr7}/2: עוקר, קצה האוזן מסומן, וחזר למושבה`); }
    if (k==='kitten'){ const el=$('cpPanel'); if (el) el.remove(); card({i:'🌧️',who:'roni',vid:'roni-15',t:'גור רטוב מתחת לספסל',x:'"הוא בן שלושה שבועות בערך, קר לו ואין אמא בסביבה. מה נותנים לו?"',b:[['🥛 קערת חלב',()=>{ say([['maya','לא חלב! לחתולים חלב פרה עושה בעיות בבטן. גור צריך תמ״ל לגורים, חם, מבקבוק קטן. ובראש ובראשונה לחמם אותו.','maya-14']]); }],['🍼 תמ״ל לגורים, חם, מבקבוק',()=>{ C.kit=GT; log('🍼','הגור קיבל תמ״ל'); say([['maya','בדיוק. קודם לחמם, אחר כך תמ״ל לגורים בבקבוק קטן, כל כמה שעות. הוא נשאר אצלכם באומנה.','maya-15']], ()=>{ const lk=A.rollLook(0,0,s.cats.map(c=>c.lk!=null?c.lk:c.id)); arrive({lk,n:fresh(CL(lk).g),g:1},'foster'); }); }]]}); return 'x'; }
    if (k==='i8'){ if (S().home<2) return; const st=C.i8||0; if (st>=3) return; if (st>0 && wait('i8T',2/24,'לאט לאט: עוד קצת זמן לפני השלב הבא')) return; C.i8T=GT; C.i8=st+1; A.toast(['👃 החלפנו שמיכות: כל אחד מריח את השני בלי לראות','🚪 ארוחה משני צדי הדלת. רחרוח מתחת לדלת, בלי לחישות','🧶 ביחד! משחק משותף וחטיפים, והם נרגעים'][st]); if (st+1===3) for (const c of s.cats){ c.needs.fun=Math.min(100,c.needs.fun+15); A.addHeart(c); } }
    if (k==='wk'){ if ((C.wk||0)>0 && wait('wkT',1,'העבודות מחר שוב. יום משחק אחד בין יום ליום')) return; C.wkT=GT; C.wk=(C.wk||0)+1; for (const c of s.cats) c.needs.fun=Math.min(100,c.needs.fun+5); if (C.wk===1 && !C.esc11) C.e11=GT+1/24; log('🚧',`יום עבודות ${C.wk}`); A.toast(`🚪 ${C.wk}/3: החתולים בחדר סגור עם קערה, מים, ארגז ומוזיקה שקטה`); }
    if (k==='night'){ const el=$('cpPanel'); if (el) el.remove(); const c=pick(s.cats); C.nightC=c.id; card({i:'🌙',t:`שלוש בלילה: ${nm(c)} ${G(c,'מנסה','מנסה')} להקיא, ולא יוצא כלום`,x:G(c,'הוא מתכווץ, משתעל ומנסה שוב ושוב.','היא מתכווצת, משתעלת ומנסה שוב ושוב.'),face:(c.lk!=null?c.lk:c.id),b:[['😴 לחכות לבוקר',()=>{ say([['maya','לא מחכים. ניסיון הקאה בלי שיוצא כלום יכול להיות חסימה, וזה מצב חירום. באים עכשיו.','maya-10']]); }],['🚑 למרפאת חירום עכשיו (30)',()=>{ if (s.coins<30){ A.toast('חסרים כפונים'); return false; } s.coins-=30; C.night=GT; log('🚑',`${nm(c)} במרפאת חירום`);
        say([['maya','טוב שבאתם מיד. צילום הראה כדור שיער תקוע. טיפלנו, ומחר זה יעבור. ככה עושים.','maya-11'],['roni','ובאותו לילה… ספינקס נמסרה לעמותה, ואין לנו בית אומנה חם. אפשר אצלכם?','roni-14']], ()=>{ const sp=arrive({lk:4,n:fresh('f'),g:1},'foster'); if (sp){ C.sph=sp.id; C.sphT=GT; } }); }]]}); return 'x'; }
    if (k==='party'){ if (S().home<5){ A.toast('המסיבה בגינה של הבית החדש'); return; } if (!pay(40)) return; C.party=GT; for (const c of s.cats){ c.needs.fun=Math.min(100,c.needs.fun+20); A.addHeart(c); } log('🎉','מסיבת שכונה'); A.toast('🎉 כל השכונה בגינה! החתולים צופים מהקטיו'); }
    if (k==='vac' && VT() && !C.vac){ VT().vac(); return 'x'; }
    if (k==='vac'){ const cost=5*HCATS().length; if (C.vac) return; if (s.coins<cost){ A.toast(`חסרים ${Math.ceil(cost-s.coins)} כפונים`); return; } s.coins-=cost; C.vac=GT; C.vacDue=GT+3; log('💉','חיסונים לכולם · חיסון חוזר בעוד 3 ימים'); say([['maya','חיסון משולב לכולם. החיסון החוזר ביומן שלכם, אל תפספסו.','maya-03']]); }
    A.save(); A.hud(); }
  const SCN=(()=>{ const O='#6b4a36';
    const r=(x,y,w,h,f,rx)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx?` rx="${rx}"`:''} fill="${f}"/>`, c=(x,y,R,f)=>`<circle cx="${x}" cy="${y}" r="${R}" fill="${f}"/>`, p=(d,f,o)=>`<path d="${d}" fill="${f||'none'}"${o||''}/>`;
    const N=' stroke="none"', L=w=>` stroke-width="${w}"`;
    const gnd=(f,rx)=>`<ellipse cx="40" cy="54" rx="${rx||36}" ry="5.5" fill="${f||'#b3d593'}"${N}/>`;
    const tree=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s||1})">${r(-1.4,-3,2.8,9,'#9a6b45')}${c(0,-8,7,f||'#7fb866')}${c(-2.5,-10.5,2.6,'#a6d68a').replace('/>',N+'/>')}</g>`;
    const win=(x,y,w,h,lit)=>r(x,y,w,h,lit?'#ffe7a3':'#c4e3f1',1)+p(`M${x+w/2} ${y}v${h}M${x} ${y+h/2}h${w}`,0,L(.7));
    const cat=(x,y,f,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"${L(.8)}>${p('M2.6 1.5q4 -.5 3 -5',0,L(1.3))}<ellipse cx="0" cy="0" rx="3" ry="3.4" fill="${f}"/>${p('M-2.7 -6.3l.3 -3.3 2 2.1 2-2.1 .4 3.3z',f)}${c(0,-5.6,2.6,f)}</g>`;
    const pot=(x,y,f)=>p(`M${x-2.4} ${y}h4.8l-.8 3.6h-3.2z`,'#d9704a')+c(x-1.4,y-1.4,1.6,f||'#e85a6a')+c(x+1.3,y-1.8,1.5,f||'#f0b13a')+c(x,y-2.8,1.4,'#7fb866');
    const roof=(x1,x2,y,h,f)=>p(`M${x1-3} ${y}L${(x1+x2)/2} ${y-h}L${x2+3} ${y}z`,f||'#d9704a');
    const door=(x,y,w,h,f)=>r(x,y,w,h,f||'#a8714a',1)+c(x+w-1.4,y+h/2,.6,'#f0d27a');
    const awn=(x,y,w,a,b)=>{ let s=''; const n=Math.round(w/6), k=w/n; for (let i=0;i<n;i++) s+=p(`M${x+i*k} ${y}h${k}v6q${-k/2} 3 ${-k} 0z`,i%2?b:a); return s; };
    const S={
      h0:()=>gnd()+r(27,22,26,31,'#d8c6ae')+r(25,20,30,3,'#b9a487')+p('M48 20v-6M45 14h6',0,L(.8))+win(31,27,12,10,1)+cat(37,35,'#4a3a33',.6)+door(45,38,6,15)+p('M33 42l2 3-1 3',0,L(.6))+r(56,46,5,7,'#8aa0a8',1),
      h1:()=>gnd()+r(14,26,52,27,'#f1dcc0')+r(12,23,56,4,'#c9a27e',1)+win(18,31,30,13,1)+`<ellipse cx="33" cy="42.5" rx="7" ry="1.6" fill="#e8925a"${N}/>`+cat(33,40,'#9aa0a6',.7)+door(54,35,8,18)+pot(66,50,'#7fb866'),
      h2:()=>gnd()+r(18,28,44,25,'#f6e3c6')+r(50,10,6,12,'#b5634a')+roof(18,62,29,17)+win(22,33,12,10,1)+cat(28,41,'#e8925a',.6)+win(46,33,12,10)+door(36,39,8,14),
      h3:()=>gnd()+r(19,14,42,39,'#e9c9a4')+r(17,11,46,4,'#b5634a',1)+win(23,19,10,9,1)+win(35,19,10,9)+win(47,19,10,9,1)+cat(52,27,'#4a3a33',.55)+r(22,28.5,12,2.4,'#7fb866',1)+win(23,34,10,10)+door(36,36,8,17)+win(47,34,10,10,1),
      h4:()=>gnd()+r(20,6,40,47,'#f0d6b4')+r(18,4,44,3.5,'#b5634a',1)+win(24,10,9,8)+win(47,10,9,8,1)
        +awn(18,22,44,'#e8925a','#fff3df')+r(24,28,8,8,'#c4e3f1',1)+door(36,28,8,8,'#c4e3f1')+r(15,36,50,2.6,'#c9a27e',1)
        +p('M16 36v-6.5h48v6.5M22 29.5v6.5M28 29.5v6.5M52 29.5v6.5M58 29.5v6.5',0,L(.8))+cat(46,31.5,'#e8925a',.75)+pot(21,33)+pot(59,33,'#7fb866')
        +win(24,42,9,8,1)+door(37,42,7,11)+win(47,42,9,8),
      h5:()=>gnd('#a6d488',38)+r(6,30,28,23,'#f6e3c6')+roof(6,34,31,15)+win(10,35,9,8,1)+door(23,39,7,14)+tree(64,44,1.15)+pot(42,51)+pot(50,52,'#e85a6a')
        +cat(56,49,'#e8925a',.65)+p('M36 47v7M42 47v7M48 47v7M54 47v7M60 47v7M66 47v7M72 47v7M36 49.5h38',0,` stroke="#fff"${L(1.3)}`),
      park:()=>`<ellipse cx="40" cy="38" rx="38" ry="19" fill="#9fd07f"/>`+p('M40 57q-12 -8 0 -16t2 -14','none',` stroke="#ecdcbc"${L(5)} stroke-linecap="round"`)
        +tree(12,34,1)+tree(24,23,.9,'#6faa59')+tree(58,22,.95)+tree(69,35,1,'#6faa59')+tree(16,49,.75,'#8cc070')
        +r(48,40,14,2.2,'#a8714a',.6)+r(48,36.5,14,2,'#a8714a',.6)+p('M49.5 42v4M60.5 42v4',0,L(.9))+p('M30 46v-12',0,` stroke="#5b5048"${L(1)}`)+c(30,33.5,1.8,'#ffe7a3')
        +cat(44,50,'#9aa0a6',.55)+cat(66,48,'#4a3a33',.5)+`<ellipse cx="57" cy="51" rx="2.6" ry="1" fill="#c4e3f1"/>`+c(22,52,1.3,'#e85a6a')+c(62,30,1.1,'#f0b13a'),
      maya:()=>gnd()+r(14,18,52,35,'#fbfbf6')+r(12,15,56,4.5,'#4fa596',1)+r(31,3,18,13,'#fff',2.5)+p('M38 5.5h4v3.5h3.5v4h-3.5v3.5h-4v-3.5h-3.5v-4h3.5z','#3d9a6a',L(.6))
        +win(18,25,11,10)+c(23.5,30,1.2,O)+win(51,25,11,10)+r(34,30,12,23,'#c4e3f1',1)+p('M40 30v23',0,L(.7))+r(17,40,14,3,'#4fa596',1)+r(49,40,14,3,'#4fa596',1),
      roni:()=>gnd()+r(16,22,40,31,'#f3d9a4')+roof(16,56,23,13,'#b9774f')+r(26,12.5,20,8,'#fff',2)+p('M34 15.2c-1.6-1.8-4 .4-2 2.4l2 1.8 2-1.8c2-2-.4-4.2-2-2.4z','#e8925a',L(.5))+c(40,16,1,O)+c(42.4,15,1,O)+c(42.6,17.6,1,O)
        +win(20,28,11,10,1)+cat(25.5,36,'#e8925a',.55)+win(41,28,11,10,1)+cat(46.5,36,'#9aa0a6',.55)+door(32,40,8,13)+p('M58 53v-9l6-5 6 5v9z','#c9a27e')+p('M61.5 53v-5a2.5 2.5 0 0 1 5 0v5z','#4a3426')+cat(64,51.5,'#fff',.45),
      shop:()=>gnd()+r(12,16,56,37,'#fff3df')+r(20,6,40,9,'#4fa596',2)+p('M33 10.5q4 -3.5 9 0q-5 3.5 -9 0zM42 10.5l3 -2.2v4.4z','#fff',L(.5))
        +awn(10,16,60,'#e8925a','#fff')+r(16,27,34,18,'#c4e3f1',1)+r(19,32,6,9,'#e85a6a',1)+r(26.5,33,6,8,'#f0b13a',1)+r(34,31,6,10,'#7fb866',1)+r(41.5,35,6,6,'#9aa0a6',1)
        +c(22,35.5,1.1,'#fff')+c(29.5,36,1,'#fff')+r(15,45,36,2,'#c9a27e')+door(54,31,10,22,'#c4e3f1'),
      groom:()=>gnd()+r(14,18,52,35,'#fbe3ec')+awn(12,18,56,'#b57fc6','#fff')+r(18,29,30,17,'#c4e3f1',1)
        +p('M22 39h22l-2 6h-18z','#fff',L(.9))+p('M23 45l-1 2.5M43 45l1 2.5',0,L(.9))+c(27,37.5,2.2,'#fff')+c(31,36.5,2.6,'#fff')+c(41,37,2,'#fff')+cat(35,38.6,'#e8925a',.6)
        +door(52,32,10,21)+c(40,9,7,'#fff')+`<g${L(1)}>${c(36.5,11.5,1.8,'none')}${c(43.5,11.5,1.8,'none')}${p('M37.7 10.2L43 4.5M42.3 10.2L37 4.5')}</g>`,
      esther:()=>gnd()+r(16,24,48,29,'#f7e2c8')+r(50,9,6,12,'#b5634a')+p('M53 7q-2 -3 1 -5',0,` stroke="#cfcfd4"${L(1)}`)+roof(16,64,25,17,'#c96f4f')
        +p('M21 47v-12a8 8 0 0 1 16 0v12z','#ffe7a3')+c(29,37,3.4,'#f2cfae')+p('M25.6 36q3.4 -5 6.8 0','#d8d8de')+c(29,32.4,1.8,'#d8d8de')+p('M26.6 37.3h1.8M29.6 37.3h1.8',0,L(.6))+p('M24.6 47q4.4-6 8.8 0','#c96f9a',L(.6))
        +p('M21 35v12M37 35v12',0,` stroke="#fff"${L(1.6)}`)+r(19,47,20,2.2,'#c9a27e',.6)+pot(33,46.6)+door(46,35,9,18,'#7a9f5a')+r(44,52,13,2,'#e8925a',.6)
    };
    const svg=(k,cls)=>S[k]?`<svg class="${cls||'scn'}" viewBox="0 0 80 60" aria-hidden="true"><g stroke="${O}" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">${S[k]()}</g></svg>`:'';
    const HP=[[83,88],[50,87],[17,88],[17,63],[50,62],[83,63]], PL={park:[17,12],groom:[50,11],shop:[83,12],esther:[17,37],roni:[50,36],maya:[83,37]};
    const roads=`<path d="M0 25.5H100M0 50H100M0 75H100M33.5 0V100M66.5 0V100" stroke="#cbc4b4" stroke-width="3.2" fill="none"/><path d="M0 25.5H100M0 50H100M0 75H100M33.5 0V100M66.5 0V100" stroke="#fff" stroke-width=".35" stroke-dasharray="2 2" fill="none"/>`;
    return { svg, HP, PL, roads, keys:Object.keys(S) }; })();
  try{ window.CTSCN=SCN; }catch(e){}
  const MOVE_LV=[0,6,8,10,12,14];
  function map(){ const s=S(); if (!s) return; const story=!!s.camp, C=s.camp||{lv:99}; let el=$('cpMap'); if (el) el.remove();
    const HP=SCN.HP, Q=SCN.PL;   // 0.8.9: drawn scenes instead of one emoji per place; one 3×4 street-grid layout shared with the carrier ride
    const tw=TW(), PL=[['esther','אסתר'],['maya','המרפאה של מאיה'],['roni','העמותה של רוני'],['shop',tw?'חנות החיות':'החנות'],['park','הגינה הציבורית']]
      .concat(tw?[['groom','המספרה של חנה']]:[])   // 0.8.8: the groomer (town.js)
      .filter(x=>story||x[0]!=='roni').filter(x=>story||tw||x[0]!=='esther');
    el=document.createElement('div'); el.id='cpMap';
    el.innerHTML=`<div class="in" role="dialog" aria-label="מפת העיר"><button class="x" type="button" aria-label="סגור">✕</button><h2>🗺️ מפת העיר</h2><p class="sub">${story?'הדרך של החתולים של רחל: שישה בתים ברחוב אחד. נוגעים במקום כדי לבקר.':'השכונה שלכם: המרפאה, החנות, הגינה והבתים ברחוב. נוגעים במקום כדי לבקר.'}</p>
      <div class="cmap"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="0" width="100" height="100" fill="#d7ebc2"/>${SCN.roads}<path d="M4 75H96" stroke="#e8925a" stroke-width="1.1" stroke-dasharray="2.4 1.8" stroke-linecap="round"/></svg>
        ${HP.map((p,i)=>{ const cls=i===s.home?'cur':(i>s.home && (C.lv||1)<MOVE_LV[i])?'lk':''; return `<button type="button" class="${cls}" data-h="${i}" style="left:${p[0]}%;top:${p[1]}%">${SCN.svg('h'+i)}<b>${esc(HOMEN[i])}</b>${i===s.home?'<i>אתם כאן</i>':cls==='lk'?`<i>🔒 שלב ${MOVE_LV[i]}</i>`:''}</button>`; }).join('')}
        ${PL.map(([k,n])=>`<button type="button" class="pl" data-p="${k}" style="left:${Q[k][0]}%;top:${Q[k][1]}%">${SCN.svg(k)}<b>${esc(n)}</b></button>`).join('')}</div></div>`;
    document.body.appendChild(el); try{ TW()&&TW().mapDecor(el); }catch(e){} try{ const RQ=A.rescue&&A.rescue(); if (RQ) RQ.mapDecor(el); }catch(e){ console.warn(e); }   // 0.9.0: the call board pin (rescue.js)
    const close=()=>el.remove(); el.querySelector('.x').onclick=close; el.addEventListener('click',e=>{ if (e.target===el) close(); });
    el.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.h; if (i===s.home){ close(); return; } if (!story){ close(); A.openHome(); return; } if (i<s.home){ A.toast(`גרתם ב${HOMEN[i]}. החתולים עוד זוכרים את כתם השמש שם`); return; }
      if (i>s.home+1){ A.toast(`קודם ${HOMEN[s.home+1]}. בית אחרי בית`); return; } if ((C.lv||1)<MOVE_LV[i]){ A.toast(`${HOMEN[i]} נפתח בשלב ${MOVE_LV[i]}`); return; } close(); A.openHome(); });
    el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{ const k=b.dataset.p; close();
      if (k==='shop'){ if (TW()){ TW().shop(); return; } A.openSheet('shop'); A.renderShop(); return; }
      if (k==='groom'){ if (TW()) TW().groomPick(); return; }
      if (k==='esther' && TW()){ TW().esther(story?()=>{ const [tt,ti]=talk('esther'); say([['esther',tt,ti]]); }:null); return; }
      if (k==='maya'){ clinic(); return; }
      if (k==='roni' && story && C.lv===6 && C.c6 && !car6().done){ walk('bor'); return; }   // 0.9.2-alpha.6: Roni lends the carriers for the move
      if (k==='roni' && story && retDue()){ walk('ret'); return; }
      if (k==='park'){ if (!story){ A.toast('🌳 בגינה הציבורית גרה מושבת חתולים מעוקרים: מאכילים באותה שעה ובאותו מקום, ומשאירים מים נקיים',3600); return; } if (C.lv===7){ doAct('colony'); return; } say([['roni','בגינה הציבורית יש מושבת חתולים מעוקרים. מאכילים באותה שעה ובאותו מקום, ומשאירים מים נקיים.','roni-16']]); return; }
      const [tt,ti]=talk(k); say([[k,tt,ti]]); }); }
  function startLevel(n){ const s=S(), C=s.camp; C.lv=n; C.ls=n; const L=LV[n]; if (!L) return; if (n===6) C.c6=1;
    if (n===3){ const c=s.cats.find(x=>x.id!==C.hide)||s.cats[0]; makeSick(c); C.sickId=c.id; }
    let then=null;
    if (n===5){ const lk=A.rollLook(0,1,s.cats.map(c=>c.lk!=null?c.lk:c.id)); const st={lk,n:fresh(CL(lk).g),first:1,lv5:1}; s.ev.sf=1; C.s5={st}; then=()=>card(strayCard(st)); }
    if (n===9 && !C.fo){ C.fo=[]; const not=s.cats.map(c=>c.lk!=null?c.lk:c.id); for (let i=0;i<3;i++){ const lk=A.rollLook(0,1,not); not.push(lk); C.fo.push({lk,n:fresh(CL(lk).g)}); } }
    if (L.start) say(L.start.map(l=>l.slice()), ()=>{ panel(); if (then) then(); }, 'lvStart'); else { panel(); if (then) then(); } A.save(); }
  function checkLevel(){ const s=S(), C=s.camp; if (!C || !C.intro || SAYING || $('cpLet')) return; const L=LV[C.lv]; if (!L) return;
    if (!L.goals().every(g=>g.opt || g.h>=g.n)) return;   // 0.9.2-alpha.6: an optional goal (opt) never blocks the level
    C.done=C.done||{}; C.done[C.lv]=1; const r=L.reward; s.coins+=r.coins; if (r.items) for (const t of r.items) window.__ct && window.__ct.addItem(t);
    log('🏆',`שלב ${C.lv} הושלם: ${L.t}`); A.toast(`🏆 שלב ${C.lv} הושלם! +${r.coins} כפונים`,3200); A.sfx && A.sfx.coin && A.sfx.coin();
    const was=C.lv; C.lv=was+1; C.ls=0;
    C.endP=was;   // 0.9.2-alpha.7: the level's reward is still owed until its closing narration ends (a reload in between pays it then, see endDone)
    say(L.end, ()=>endDone(was), 'lvEnd:'+was);
    A.save(); }
  function endDone(was){ const s=S(), C=s&&s.camp, L=LV[was]; if (!C || !L || C.endP!==was) return; delete C.endP; const r=L.reward;
      if (r.cat){ const lk=A.rollLook(r.cat[0],r.cat[1],s.cats.map(c=>c.lk!=null?c.lk:c.id)); arrive({lk,n:fresh(CL(lk).g),g:1},'reward'); }
      if (r.lk!=null){ const c=arrive({lk:r.lk,n:fresh(CL(r.lk).g),g:1},'reward'); if (r.lk===4 && c) { C.sph=c.id; C.sphT=GT; } }
      if (L.after) L.after();
      if (was===LAST){ C.fin=GT; log('🏆','המסע הושלם!'); card({i:'🏆',t:'סוף המסע "הירושה"',x:'14 שלבים, 6 בתים, וכל החתולים של רחל בבית. מכאן ממשיכים במשחק חופשי: אירועים, חתולים בדלת, ורוני מהעמותה עוד יבקש עזרה.',b:[['🥰']],rare:1}); }
      if (LV[C.lv]) startLevel(C.lv); else panel(); A.save(); }
  function tick(dt){ const s=S(); if (!s) return; if (!s.ev) s.ev={}; GT=gt();
    HAS=new Set(s.furn.map(f=>f.type)); acc+=dt; escTick();
    const E=s.ev; if (E.dec && E.dec.length){ for (const d of E.dec) if (d[4] && GT>d[4] && d[3]==='gl'){ d[4]=0; d[3]='gx'; const c=pick(s.cats); c.needs.fun=Math.max(0,c.needs.fun-25); stress(c,1); card({i:'🩹',t:`${nm(c)} ${G(c,'דרך','דרכה')} על רסיס`,x:'כף רגל חתוכה קלות. מנקים את הרסיסים, וד״ר מאיה אומרת: לבדוק שהוא לא צולע.',b:[['👍']]}); } }
    if (acc<1) return; acc=0;
    if (E.sick) for (const id of Object.keys(E.sick)){ const k=E.sick[id], c=s.cats[id]; if (!c){ delete E.sick[id]; continue; }
      if (k.iso && k.vet && GT-k.iso>=1){ delete E.sick[id]; if (C_() && C_().sickId==id) C_().sickOk=1; log('💚',`${nm(c)} ${G(c,'הבריא','הבריאה')}`); A.toast(`💚 ${nm(c)} ${G(c,'הבריא','הבריאה')} וחוזר לכולם`); continue; }
      if (!k.iso && !k.sp && GT-k.d>1 && s.cats.length>1){ k.sp=1; const o=s.cats.find(x=>!E.sick[x.id]); if (o){ makeSick(o); card({i:'🤧',t:`גם ${nm(o)} ${G(o,'מתעטש','מתעטשת')}`,x:'בלי בידוד, השפעת עוברת. לבודד את שניהם ולהביא לבדיקה.',b:[['👍']]}); } } }
    if (E.st) for (const id of Object.keys(E.st)) if (E.st[id]<GT) delete E.st[id];
    if (E.fed){ const days=Math.floor(GT-E.fed.d); if (days>(E.fed.paid||0)){ E.fed.paid=days; s.coins=Math.max(0,s.coins-3); }
      if (days>=2 && !E.fed.ask){ E.fed.ask=1; const st={lk:E.fed.lk,n:E.fed.n}; card({i:'🐈',t:`${st.n} כבר בא כל ערב`,x:`${st.n} מתחכך בדלת ומחכה לכם. לאמץ?`,b:[['🏠 לאמץ',()=>adopt(st,1),['adopt',st.lk,st.n]],['להמשיך להאכיל בחוץ']],face:st.lk}); } }
    if (E.door && E.door.length && s.cats.length<cap() && !(TW()&&TW().guestIn())){ const o=E.door.shift(); arrive(o,'door'); }
    const C=C_(); if (C && C.vacDue && GT>C.vacDue && !C.vacLate){ C.vacLate=1; card({i:'💉',who:'maya',vid:'maya-06',t:'פספסתם חיסון חוזר',x:'"החיסון החוזר היה אתמול. בואו היום, ותשלמו 10 כפונים על התור שהתפספס."',b:[['📅 להגיע (10)',()=>{ if (s.coins<10){ A.toast('חסרים כפונים'); return false; } s.coins-=10; C.vacDue=GT+30; C.vacLate=0; log('💉','חיסון חוזר'); },['vac']],['אחר כך']]}); }
    if (E.torn && GT-E.torn>0.5 && !E.tornEsc && !ESC){ E.tornEsc=1; const c=pick(s.cats); const p=card; p({i:'🪟',t:`${nm(c)} על אדן החלון בלי רשת!`,x:'חתולים לא "תמיד נוחתים על הרגליים": נפילה מחלון היא אחת הסיבות השכיחות לפציעות. לתקן את הרשת עכשיו.',b:[['🔧 לתקן (12)',fixScreen,['fix']],['אחר כך']]}); }
    if (C && C.intro && !SAYING && !$('cpCard') && !$('cpLet') && (!WMQ() || WMQ().idle())){   // 0.7.0 level triggers (0.9.2-alpha.6: only while no window is open or waiting)
      if (C.lv===6 && H()>=1 && !C.mv6){ C.mv6=1; card({i:'📦',who:'roni',vid:RONI6.arr[1],t:'הגעתם! החתולים עוד במנשאים',x:`"${RONI6.arr[0]}" קודם מסדרים חדר שקט עם קערה, מים וארגז, ואז פותחים את המנשאים אחד אחד.`,b:[['📋 מה עכשיו',()=>{ setTimeout(panel,60); },['panel']],['👍']]}); }   // 0.9.2-alpha.6
      else if (C.lv===6 && C.qr && (!C.c6 || rel6().done) && !C.esc6 && !ESC && C.e6 && GT>C.e6){ C.e6=GT+1/24; startEscape(pick(s.cats),'הדלת נשארה פתוחה בזמן שמכניסים קרטונים'); }
      else if (C.lv===11 && !C.esc11 && !ESC && C.e11 && GT>C.e11){ C.e11=GT+1/24; startEscape(pick(s.cats),'פועל השאיר את הדלת פתוחה'); }
      else if (C.lv===12 && s.home>=4 && !C.lily){ const r=A.randFloor('main'); if (r){ dec(r[0],r[1],'💐','ly',0); C.lily=1; card({i:'💐',who:'maya',vid:'maya-16',t:'זר שושנים בסלון',x:'"שושן רעיל מאוד לחתולים: עלה, פרח, אבקה על הפרווה, ואפילו המים מהאגרטל. להוציא מהבית עכשיו." נוגעים בזר כדי להוציא אותו.',b:[['👍']]}); } } }
    if (C && C.lv===12 && C.lily===1 && !((s.ev.dec||[]).some(d=>d[3]==='ly'))){ C.lily=2; log('💐','השושנים יצאו מהבית'); A.toast('💐 השושנים בחוץ. במקומם אפשר עציץ קטניפ או עשב חתולים',3000); }
    if (C){ if (C.hide!=null && s.cats[C.hide]){ const h=s.cats[C.hide], a=h.act, need=a && ['eat','drink','litter','beg'].includes(a.type), sp=hideSpot();
        if (sp && !need){ const far=Math.hypot(h.x-sp[0],h.y-sp[1])>0.45;
          if (a && a.phase==='walk' && !(a.type==='wander' && Math.hypot(a.x-sp[0],a.y-sp[1])<0.1)) A.endAct(h,1);
          else if (a && a.phase==='do' && far) A.endAct(h,1);
          else if (!a && far){ if (!A.startAct(h,{type:'wander',x:sp[0],y:sp[1],z:0})){ h.x=sp[0]; h.y=sp[1]; h.z=0; } }
        } }
      checkLevel(); }
    if (GT<(E.nx||0)) return; E.nx=GT+1/24;
    try{ dirt(); }catch(e){}
    if (C && C.lv<=1) return; if (s.day<2) return;
    const df=[0.6,1,1.4][A.diff?A.diff():1]||1; if (Math.random()>0.034*df || $('cpCard') || SAYING) return;
    E.last=E.last||{}; const ok=EVENTS.filter(e=>s.day>=e.min && GT-(E.last[e.k]||-99)>=e.gap && e.ok());
    let tw=0; for (const e of ok) tw+=e.w*(e.k==='stray'?Math.max(0.3,1-0.5*(E.tnr||0)):1); let r=R(tw);
    for (const e of ok){ r-=e.w*(e.k==='stray'?Math.max(0.3,1-0.5*(E.tnr||0)):1); if (r<=0){ E.last[e.k]=GT; e.run(); A.save(); break; } } }
  function pen(c){ const s=S(); let p=0; const E=s.ev; if (E){ if (E.st && E.st[c.id]>GT) p+=10; const k=E.sick&&E.sick[c.id]; if (k) p+=k.iso?6:15; if (E.torn) p+=3; }
    const C=s.camp; if (C){ if (C.du && C.du[c.id]!=null){ const d=DUTY[LK(c)]; if (d){ if (GT-C.du[c.id]>=d.every) p+=12; if (d.need && !needOk(d)) p+=8; } } }
    return p; }
  const EF='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
  function spots(){ const s=S(), out=[]; const C=s.camp; if (C && C.mess) for (const m of C.mess) out.push({x:m[0],y:m[1],i:m[2],m:1}); if (s.ev && s.ev.dec) for (const d of s.ev.dec) if (d[3]!=='gx'||1) out.push({x:d[0],y:d[1],i:d[2],d}); return out; }
  function rr(x,y,i){ const v=Math.sin(x*127.1+y*311.7+i*74.7)*43758.5453; return v-Math.floor(v); }
  function stain(g,sp,q,HW,HH){ const k=sp.d?sp.d[3]:sp.i, R=(i)=>rr(sp.x,sp.y,i);
    const dot=(dx,dy,rx,ry,col,an)=>{ g.fillStyle=col; g.beginPath(); g.ellipse(q[0]+dx*HW,q[1]+dy*HH,Math.max(1,rx*HW),Math.max(1,ry*HH),an||0,0,7); g.fill(); };
    if (k==='hb'||k==='💩'){ const col=k==='hb'?'#7b5a3c':'#6a4326'; dot(0,0,.3,.26,'rgba(90,60,35,.35)'); dot(-.05,.02,.2,.17,col); dot(.11,-.03,.12,.1,col); dot(-.15,-.06,.09,.08,col); dot(-.08,-.03,.06,.04,'rgba(255,255,255,.35)'); return; }
    if (k==='ly'){ dot(.16,.1,.24,.05,'rgba(70,140,60,.85)',.3); for (let i=0;i<6;i++){ const a=i*1.047; dot(Math.cos(a)*.13,Math.sin(a)*.1,.09,.06,i%2?'#fff':'#fbe3ec',a); } dot(0,0,.05,.04,'#f2a641'); return; }
    if (k==='gl'||k==='gx'){ g.lineWidth=Math.max(1,HW*0.02); for (let i=0;i<7;i++){ const a=R(i)*6.28, r=.08+R(i+9)*.28, px=q[0]+Math.cos(a)*r*HW, py=q[1]+Math.sin(a)*r*HH, s=HW*(.05+R(i+3)*.06);
        g.fillStyle='rgba(205,234,247,.95)'; g.strokeStyle='rgba(70,120,150,.8)'; g.beginPath(); g.moveTo(px,py-s); g.lineTo(px+s*.9,py+s*.4); g.lineTo(px-s*.6,py+s*.5); g.closePath(); g.fill(); g.stroke(); }
      if (k==='gx') dot(.06,.05,.05,.04,'#c0392b'); return; }
    if (k==='lt'){ for (let i=0;i<22;i++){ const a=R(i)*6.28, r=Math.sqrt(R(i+30))*.36; dot(Math.cos(a)*r,Math.sin(a)*r,.025,.025,i%3?'#b9a982':'#8f8064'); } return; }
    if (k==='fd'){ for (let i=0;i<9;i++){ const a=R(i)*6.28, r=Math.sqrt(R(i+30))*.3; dot(Math.cos(a)*r,Math.sin(a)*r,.045,.04,'#9a5a2b'); } dot(.12,.1,.12,.08,'rgba(150,200,230,.5)'); return; }
    if (k==='🍂'){ for (let i=0;i<5;i++){ const a=R(i)*6.28, r=.05+R(i+5)*.25; dot(Math.cos(a)*r,Math.sin(a)*r,.09,.045,['#d9822b','#c4622d','#e0a43a'][i%3],R(i+7)*3); } return; }
    if (k==='🗞️'||k==='📦'){ const col=k==='📦'?'#c9995e':'#e9e4d8', ln=k==='📦'?'#9c7140':'#9a958a'; for (let i=0;i<3;i++){ const ox=(R(i)-.5)*.4, oy=(R(i+4)-.5)*.4, w=.16+R(i+8)*.08;
        g.fillStyle=col; g.strokeStyle=ln; g.lineWidth=1; g.beginPath(); g.moveTo(q[0]+(ox-w)*HW,q[1]+oy*HH); g.lineTo(q[0]+ox*HW,q[1]+(oy-w)*HH); g.lineTo(q[0]+(ox+w)*HW,q[1]+oy*HH); g.lineTo(q[0]+ox*HW,q[1]+(oy+w)*HH); g.closePath(); g.fill(); g.stroke(); } return; }
    if (k==='🧦'){ dot(-.06,0,.2,.08,'#6d8fc4',.4); dot(.1,.06,.08,.07,'#6d8fc4'); dot(-.2,-.06,.05,.05,'#f2f2f2'); return; }
    for (let i=0;i<5;i++){ const a=R(i)*6.28, r=R(i+5)*.24; dot(Math.cos(a)*r,Math.sin(a)*r,.1+R(i+2)*.06,.08,'rgba(120,112,104,.55)'); } }
  function floor(g,now){ const s=S(); if (!s) return; const HW=A.HW, HH=A.HH, L=spots(); if (!L.length) return;
    for (const sp of L){ const q=A.P(sp.x,sp.y,0), pr=0.5+0.5*Math.sin(now/380+sp.x*2.3), rx=Math.max(17,HW*0.8), ry=rx*HH/HW; g.save();
      g.fillStyle=`rgba(255,255,255,${(0.3+0.14*pr).toFixed(3)})`; g.beginPath(); g.ellipse(q[0],q[1],rx,ry,0,0,7); g.fill();
      const sc=Math.max(1,17/(HW*0.8)); stain(g,sp,q,HW*sc,HH*sc);
      const k=0.96+0.06*pr; g.lineWidth=Math.max(4,HW*0.11); g.strokeStyle='rgba(90,40,15,.45)'; g.beginPath(); g.ellipse(q[0],q[1],rx*k,ry*k,0,0,7); g.stroke();
      g.setLineDash([Math.max(5,HW*0.2),Math.max(4,HW*0.12)]); g.lineDashOffset=-now/45; g.lineWidth=Math.max(2.5,HW*0.07); g.strokeStyle=`rgba(255,${Math.round(200+40*pr)},90,1)`;
      g.beginPath(); g.ellipse(q[0],q[1],rx*k,ry*k,0,0,7); g.stroke(); g.restore(); } }
  function dirt(){ const s=S(), E=s.ev, D=E.dec||[], n=k=>D.filter(d=>d[3]===k).length;
    const near=(f)=>{ const d=A.CD(f); for (let t=0;t<8;t++){ const x=f.x+d.w/2+(Math.random()*2-1)*(d.w/2+0.7), y=f.y+d.h/2+(Math.random()*2-1)*(d.h/2+0.7), tx=Math.floor(x), ty=Math.floor(y);
        if (!A.isFloor(tx,ty)) continue; if (s.furn.some(o=>{ const e=A.CD(o); return !e.wall && tx>=o.x && tx<o.x+e.w && ty>=o.y && ty<o.y+e.h; })) continue; return [x,y]; } return null; };
    const lb=s.furn.find(f=>f.type==='litter' && (f.dirt||0)>=1);
    if (lb && n('lt')<2 && Math.random()<0.12){ const p=near(lb); if (p){ dec(p[0],p[1],'🧹','lt'); A.tickMsg('🧹 חול מהארגז התפזר על הרצפה — נוגעים בכתם כדי לנקות'); } }
    const bw=s.furn.find(f=>f.type==='food');
    if (bw && n('fd')<1 && Math.random()<0.03){ const p=near(bw); if (p){ dec(p[0],p[1],'🍽️','fd'); A.tickMsg('🍽️ מישהו שפך אוכל ליד הקערה — נוגעים בכתם כדי לנקות'); } } }
  function draw(g,now){ const s=S(); if (!s) return; const HW=A.HW;
    for (const sp of spots()){ const q=A.P(sp.x,sp.y,0), z=Math.max(22,HW*1.05), bob=Math.sin(now/420+sp.x*3)*1.5; g.save();
      g.strokeStyle='rgba(226,120,60,.75)'; g.lineWidth=1.5; g.beginPath(); g.moveTo(q[0],q[1]-z*0.3); g.lineTo(q[0],q[1]-z*0.85+bob); g.stroke();   // 0.6.1: stem down to the floor marker
      g.fillStyle='rgba(255,250,240,.9)'; g.strokeStyle='rgba(120,80,40,.35)'; g.lineWidth=1; g.beginPath(); g.arc(q[0],q[1]-z*1.12+bob,z*0.45,0,7); g.fill(); g.stroke();
      g.font=`${Math.round(z*0.56)}px ${EF}`; g.textAlign='center'; g.textBaseline='middle'; g.fillText(sp.i,q[0],q[1]-z*1.1+bob); g.restore(); }
    const C=s.camp, E=s.ev||{};
    for (const c of s.cats){ const m=mark(c,s);
      if (!m) continue; const q=A.P(c.x,c.y,(c.z||0)+1.15); const sz=Math.max(18,HW*0.8); g.save(); g.fillStyle='rgba(255,255,255,.93)'; g.beginPath(); g.arc(q[0],q[1]-sz*0.2,sz*0.52,0,7); g.fill();
      g.font=`${Math.round(sz*0.6)}px ${EF}`; g.textAlign='center'; g.textBaseline='middle'; g.fillText(m,q[0],q[1]-sz*0.18); g.restore(); }
    if (ESC){ const c=s.cats[ESC.cid]; if (c){ const q=A.P(c.x,c.y,(c.z||0)+0.4), k=1-(now-ESC.t0)/ESC.ms, Rr=Math.max(22,HW*1.1); g.save(); g.lineWidth=5; g.strokeStyle='rgba(255,255,255,.7)'; g.beginPath(); g.arc(q[0],q[1],Rr,0,7); g.stroke(); g.strokeStyle='#d9533a'; g.beginPath(); g.arc(q[0],q[1],Rr,-Math.PI/2,-Math.PI/2+Math.max(0,k)*Math.PI*2); g.stroke();
      g.font='700 15px system-ui'; g.fillStyle='#d9533a'; g.textAlign='center'; g.fillText(Math.max(0,Math.ceil(k*ESC.ms/1000))+'',q[0],q[1]-Rr-8); g.restore(); } } }
  let openingPick=null, openingKey='', openingCatKey='';
  const openingProgress=$('openingProgress'), openingTarget=$('openingTarget'), openingLetter=$('openingLetter');
  // Presentation state only; never stored in a game save.
  const openingToggle=$('openingToggle'), openingClose=$('openingClose');
  let openingUid=null, openingExpanded=true, openingDone=false;
  function openingVisibility(active){
    const hidePanel=!active||!openingExpanded, hideButton=!active||openingExpanded;
    if (openingProgress.hidden!==hidePanel) openingProgress.hidden=hidePanel;
    if (openingToggle.hidden!==hideButton) openingToggle.hidden=hideButton;
    const expanded=String(active&&openingExpanded);
    if (openingToggle.getAttribute('aria-expanded')!==expanded) openingToggle.setAttribute('aria-expanded',expanded);
  }
  openingToggle.onclick=()=>{ openingExpanded=true; openingFrame(); openingClose.focus(); };
  openingClose.onclick=()=>{ openingExpanded=false; openingFrame(); openingToggle.focus(); };
  openingTarget.onclick=()=>{
    const s=S(), C=s&&s.camp;
    if (openingTarget.hidden || !s.openingTest || !C || !C.mess.includes(openingPick)) return;
    const focus=document.activeElement===openingTarget;
    clearSpot(s,{x:openingPick[0],y:openingPick[1],m:1});
    if (focus) (openingProgress.hidden?openingToggle:$('openingHint')).focus();
  };
  $('openingHint').tabIndex=-1;
  openingLetter.onclick=()=>{ if (!$('cpLet')) letter(true); };
  $('openingGoals').onclick=()=>panel();
  const openingCat=$('openingCat'), openingCoax=$('openingCoax');
  openingCat.onclick=()=>{
    const s=S(), C=s&&s.camp, c=C&&s.cats[C.hide];
    if (openingCat.hidden||!c||!s.openingTest||C.lv!==1||!C.mess0||C.mess.length===C.mess0) return;
    if (!C.openingCoaxSeen && !C.hideN){
      C.openingCoaxSeen=1;
      const sp=hideSpot();
      if (sp && !matchMedia('(prefers-reduced-motion: reduce)').matches) A.glideXY(sp[0],sp[1],0,null,0.66);
      A.save(); openingFrame();
      return;
    }
    const focused=document.activeElement===openingCat;
    coax(c);
    if (focused&&C.hide==null) $('openingTrust').focus();
  };
  $('openingTrust').tabIndex=-1;
  function openingCatFrame(s,C,count){
    const c=s.cats[C.hide==null?C.openingCoaxCat:C.hide];
    const active=!!(count&&c);
    openingCoax.hidden=!active;
    if (!active){ openingCatKey=''; return; }
    const n=Math.min(3,C.hideN||0), seen=!!C.openingCoaxSeen||n>0, name=nm(c);
    const key=JSON.stringify([s.uid,name,n,seen,C.hide==null,HP().in]);
    if (key!==openingCatKey){
      openingCatKey=key;
      $('openingTrust').textContent=n===3?`${name} ${G(c,'יצא','יצאה')} מהמחבוא!`:n===2?`${name} כבר ${G(c,'מציץ','מציצה')}.`:n===1?`${name} קצת פחות ${G(c,'חושש','חוששת')}.`:seen?`${name} ${G(c,'מתחבא','מתחבאת')} ${HP().in}.`:'חתול אחד עדיין מתחבא.';
      $('openingHearts').textContent=seen?'♥'.repeat(n)+'♡'.repeat(3-n):'';
      $('openingTrust').setAttribute('aria-label',n>0?`${$('openingTrust').textContent} ${n} מתוך 3 צעדים`: $('openingTrust').textContent);
      openingCat.hidden=C.hide==null;
      openingCat.textContent=seen?'להניח חטיף ולחכות':`להכיר את ${name}`;
    }
    openingCat.setAttribute('aria-disabled',String(seen&&COAXT>0&&performance.now()-COAXT<900));
  }
  function openingFrame(){
    const s=S(), C=s&&s.camp, active=s&&s.openingTest&&C&&C.lv===1&&C.mess0&&!A.inScreen();
    document.body.classList.toggle('opening-active',!!active);
    if (!active){ openingVisibility(false); openingTarget.hidden=true; openingCoax.hidden=true; openingPick=null; openingKey=''; openingCatKey=''; return; }
    const count=C.mess0-C.mess.length, total=C.mess0;
    const done=count>=total&&C.hide==null;
    const autoCollapse=done&&(openingUid!==s.uid||!openingDone);
    const restoreFocus=autoCollapse&&openingProgress.contains(document.activeElement);
    if (openingUid!==s.uid){ openingUid=s.uid; openingExpanded=true; }
    if (autoCollapse) openingExpanded=false;
    openingDone=done;
    openingVisibility(true);
    if (restoreFocus) openingToggle.focus();
    const key=`${s.uid}:${count}:${total}`;
    if (key!==openingKey){
      openingKey=key;
      $('openingLabel').textContent=count>=total?'✓ הבית נקי':'מנקים את הבית';
      $('openingCount').textContent=`${count} מתוך ${total}`;
      $('openingMeter').max=total; $('openingMeter').value=count;
      $('openingHint').textContent=count===0?'געו במטאטא כדי לנקות כתם.':count>=total?'כל הכתמים נוקו.':count===1?'כתם ראשון נוקה! אפשר לנקות עוד.':'הבית כבר נראה טוב יותר.';
      $('openingLinks').hidden=count===0;
    }
    openingCatFrame(s,C,count);
    if (count || !$('cv').clientWidth){ openingTarget.hidden=true; openingPick=null; return; }
    const w=A.cv.clientWidth,h=A.cv.clientHeight;
    const candidates=C.mess.map(m=>[m,A.P(m[0],m[1],0)]).filter(([,q])=>q[0]>=30&&q[0]<=w-55&&q[1]>=100&&q[1]<=h-26);
    const score=q=>Math.hypot(q[0]-w/2,q[1]-h*.58);
    const choices=candidates.length?candidates:C.mess.map(m=>[m,A.P(m[0],m[1],0)]);
    choices.sort((a,b)=>score(a[1])-score(b[1]));
    if (!choices.length){ openingTarget.hidden=true; return; }
    const [m,q]=choices[0]; openingPick=m;
    openingTarget.style.left=Math.min(w-26,Math.max(26,q[0]))+'px';
    openingTarget.style.top=Math.min(h-26,Math.max(84,q[1]-24))+'px';
    openingTarget.hidden=false;
  }
  function findSpot(sx,sy,openingOnly=false){
    const s=S(); if (!s) return null;
    const HW=A.HW; let best=null, bd=Math.max(24,HW*0.8);
    for (const sp of spots()){
      if (openingOnly && !sp.m) continue;
      const q=A.P(sp.x,sp.y,0), z=Math.max(22,HW*1.05), d=Math.min(Math.hypot(q[0]-sx,q[1]-sy), Math.hypot(q[0]-sx,q[1]-z*1.1-sy));
      if (d<bd){ bd=d; best=sp; }
    }
    return best;
  }
  function tap(sx,sy){ const best=findSpot(sx,sy); if (!best) return false;
    clearSpot(S(),best); return true; }
  function clearSpot(s,best){
    if (best.m){ const C=s.camp; C.mess=C.mess.filter(m=>!(m[0]===best.x&&m[1]===best.y)); if (!s.openingTest || C.lv!==1) A.toast(C.mess.length?`🧹 עוד ${C.mess.length} לנקות`:'✨ הדירה נקייה!'); }
    else { s.ev.dec=s.ev.dec.filter(d=>d!==best.d); A.toast('🧹 נוקה'); }
    s.coins+=1; A.sfx && A.sfx.pop && A.sfx.pop(); A.save(); openingFrame(); }
  function HC(){ return S().furn.find(f=>f.type==='closet'); }
  function HP(){ return HC()?{in:'בארון הבגדים',from:'מהארון',by:'ליד הארון'}:S().furn.some(f=>f.type==='box')?{in:'בקופסת הקרטון',from:'מהקופסה',by:'ליד הקופסה'}:{in:'מתחת למיטה',from:'מתחת למיטה',by:'ליד המיטה'}; }
  function rl(lx,ly,w,h,r){ switch(r&3){ case 1: return [h-ly,lx]; case 2: return [w-lx,h-ly]; case 3: return [ly,w-lx]; default: return [lx,ly]; } }
  function hideSpot(){ const f=HC(); if (f){ const q=rl(1.12,1.15,2,1,f.r|0); return [f.x+q[0],f.y+q[1],f]; } const b=S().furn.find(x=>x.type==='box'); return b?[b.x+0.5,b.y+0.55,null]:null; }
  function hidden(c){ const C=S().camp; if (!C || C.hide!==c.id) return null; const sp=hideSpot(); if (!sp || !sp[2]) return null; if (c.act && c.act.phase==='walk') return null; return Math.hypot(c.x-sp[0],c.y-sp[1])<0.45?sp[2]:null; }
  let COAXT=0;
  function coax(c){ const C=S().camp; if (!C || C.hide!==c.id) return; const t=performance.now(); if ((COAXT||!S().openingTest) && t-COAXT<900) return; COAXT=t;
    if (S().openingTest&&C.lv===1) C.openingCoaxCat=c.id;
    C.hideN=(C.hideN||0)+1; A.addHeart(c);
    if (C.hideN>=3){ C.hide=null; A.say(c,'מיאו… 🐾',{force:true}); if (!S().openingTest||C.lv!==1||C.mess.length===C.mess0) A.toast(`🙈 ${nm(c)} ${G(c,'יצא','יצאה')} ${HP().from}!`); const r=A.randFloor('main'); if (r) A.startAct(c,{type:'wander',x:r[0],y:r[1],z:0}); }
    else { if (!S().openingTest||C.lv!==1||C.mess.length===C.mess0) A.toast(`🍗 חטיף ${HP().by}, ויושבים בשקט… (${C.hideN}/3)`); A.say(c,'…👀',{force:true,meow:false}); }
    A.save(); openingFrame(); }
  function catTap(c){ const s=S(), C=s.camp;
    if (ESC && ESC.cid===c.id){ ESC=null; if (C && C.lv===6 && C.qr) C.esc6=1; if (C && C.lv===11 && C.wk) C.esc11=1; A.endAct(c,0.5); A.say(c,'מיאו? 😳',{force:true}); A.addHeart(c); log('🙌',`${nm(c)} ${G(c,'נתפס','נתפסה')} בדלת`); nextCardIf('🏃'); A.toast(`🙌 תפסתם את ${nm(c)}! הדלת סגורה`); return true; }
    if (C){ C.met=C.met||[]; if (!C.met.includes(c.id)){ C.met.push(c.id); } }
    if (C && C.hide===c.id){ if (A.ringOn&&A.ringOn()) return true; A.selectCat(c.id); coax(c); return true; }
    return false; }
  function mark(c,s){ s=s||S(); const C=s.camp, E=s.ev||{}; let m=null;
    if (ESC && ESC.cid===c.id) m='❗'; else if (C && C.hide===c.id) m='🙈'; else if (E.sick && E.sick[c.id]) m=E.sick[c.id].iso?'🚪':'🤧';
    else if (C && C.du && C.du[c.id]!=null){ const st=dutyState(c); if (st && (st.late||!st.need)) m=st.late?st.d.i:(st.d.ni||st.d.i); }   // 0.9.2-alpha.5: a missing warm place shows 🔥, not the bath icon (bathing clears 🛁 at once)
    return m; }
  function nextCardIf(i){ if (CUR && CUR.i===i) nextCard(); }
  function card_(c){ const s=S(), C=s.camp, E=s.ev||{}; let h='';
    const st=dutyState(c);
    if (st){ const d=st.d, active=C && C.du && C.du[c.id]!=null;
      h+=`<div class="cpDuty${active&&(st.late||!st.need)?' late':''}"><b>${d.i} חובת טיפול: ${esc(d.n)} · כל ${d.every===1?'יום':d.every+' ימי משחק'}</b><small>${esc(d.how)}</small>`
        +(d.need?`<div class="${st.need?'ndok':'nd'}">${st.need?'✔':'✖ חסר:'} ${esc(d.nn)}</div>`:'')
        +(active?`<div>${st.late?'⏰ הגיע הזמן!':`הבא: בעוד ${Math.max(0.1,st.left).toFixed(1)} ימים`} <button type="button" data-cp="duty">✅ בוצע${d.cost?` (${d.cost})`:''}</button></div>`:'<div><small>במשחק החופשי זו המלצה. בקמפיין זו חובה.</small></div>')+`</div>`; }
    if (C && C.hide===c.id) h+=`<div class="cpDuty"><b>🙈 ${G(c,'מתחבא','מתחבאת')} ${HP().in}</b><small>בלי לרדוף ובלי למשוך. מניחים חטיף ליד, יושבים בשקט, ומחכים ש${G(c,'יצא','תצא')} ${G(c,'בעצמו','בעצמה')}.</small><button type="button" data-cp="treat">🍗 חטיף ושקט (${C.hideN||0}/3)</button></div>`;
    if (C && C.lv>=2){ const sh=shy(); if (sh && sh.id===c.id){ const tr=Math.round((C.tr||{})[c.id]||0); h+=`<div class="cpDuty"><b>😌 אמון: ${tr}/100</b><small>מצמוץ איטי הוא "חיוך" של חתולים. לא בוהים, מצמצים לאט ומסיטים מבט.</small><button type="button" data-cp="blink">😌 מצמוץ איטי</button></div>`; } }
    const sk=E.sick&&E.sick[c.id]; if (sk) h+=`<div class="cpDuty late"><b>🤧 ${G(c,'חולה','חולה')}: שפעת חתולים</b><small>${sk.iso?'בבידוד: קערות משלו ומנוחה.':'לבודד מהאחרים (קערות משלו, לשטוף ידיים).'} ${sk.vet?G(c,'נבדק','נבדקה')+' אצל ד״ר מאיה.':'ולהביא לבדיקה.'}</small>${sk.iso?'':'<button type="button" data-cp="iso">🚪 לבידוד</button> '}${sk.vet?'':`<button type="button" data-cp="vet">${VT()?'🧳 במנשא לבדיקה (10)':'🩺 לבדיקה (10)'}</button>`}</div>`;
    return h; }
  function act(c,k){ const s=S(), C=s.camp, E=s.ev;
    if (k==='duty' && VT() && C && (LK(c)==='calicom'||LK(c)==='mainecoon')) return VT().trip(c,'duty');   // a vet check duty is a real trip now
    if (k==='duty'){ const d=DUTY[LK(c)]; if (!d||!C) return false; if (d.cost){ if (s.coins<d.cost){ A.toast('חסרים כפונים'); return false; } s.coins-=d.cost; } C.du=C.du||{}; C.du[c.id]=GT; if (LK(c)==='sphynx'){ c.gl8=c.gl8||{}; c.gl8.w=GT; c.g8=Math.min(100,(c.g8==null?60:c.g8)+35); } A.addHeart(c); A.toast(`${d.i} ${d.n}: בוצע`); }
    else if (k==='treat') coax(c);
    else if (k==='blink'){ if (!C) return false; C.tr=C.tr||{}; const last=(C.trT||{})[c.id]||-9; if (GT-last<1/24){ A.toast('לא להציק. עוד שעה במשחק, ואז שוב'); return false; } C.trT=C.trT||{}; C.trT[c.id]=GT; C.tr[c.id]=Math.min(100,(C.tr[c.id]||0)+20); A.addHeart(c); A.toast(`😌 ${nm(c)} ${G(c,'מצמץ','מצמצה')} בחזרה · אמון ${Math.round(C.tr[c.id])}/100`); }
    else if (k==='iso'){ if (!E||!E.sick||!E.sick[c.id]) return false; E.sick[c.id].iso=GT; log('🚪',`${nm(c)} בבידוד`); A.toast('🚪 בבידוד: קערות משלו, מנוחה, ולשטוף ידיים'); }
    else if (k==='vet' && VT()){ if (!E||!E.sick||!E.sick[c.id]) return false; return VT().trip(c,'sick'); }
    else if (k==='vet'){ if (!E||!E.sick||!E.sick[c.id]) return false; if (s.coins<10){ A.toast('חסרים כפונים'); return false; } s.coins-=10; E.sick[c.id].vet=1; if (!E.sick[c.id].iso) E.sick[c.id].iso=GT; say([['maya','נבדק. זו שפעת חתולים קלה: בידוד, מים, ומנוחה. אחרי יום הוא יחזור לעצמו.','maya-04']]); }
    else return false;
    A.save(); A.hud(); return true; }
  const DIC={ longgrey:'gb', longmix:'gb', british:'scale', mainecoon:'duty', sphynx:'gw', persian:'gb', calicom:'vet' };
  function issues(c){ const s=S(), C=s.camp, E=s.ev||{}, o=[]; if (!C || C.hide===c.id) return o;
    const sk=E.sick&&E.sick[c.id]; if (sk){ if (!sk.iso) o.push({k:'iso',n:'לבידוד'}); if (!sk.vet) o.push(VT()?{k:'vet',n:'במנשא לד״ר מאיה (10)',ic:'car'}:{k:'vet',n:'לבדיקה אצל דוקטור מאיה (10)'}); }
    const st=dutyState(c); if (st && C.du && C.du[c.id]!=null && st.left<=0.25) o.push({k:'duty',n:st.d.n+(st.d.cost?` (${st.d.cost})`:''),ic:DIC[LK(c)]||'duty'});
    if (C.lv>=2){ const sh=shy(); if (sh && sh.id===c.id){ const tr=(C.tr||{})[c.id]||0, last=(C.trT||{})[c.id]; if (tr<100 && (last==null || GT-last>=1/24)) o.push({k:'blink',n:'מצמוץ איטי'}); } }
    return o; }
  function wire(c,root,after){ (root||document).querySelectorAll(root?'[data-cp]':'#catCard [data-cp]').forEach(b=>b.onclick=()=>{ act(c,b.dataset.cp); if (after) after(); else A.buildCard(); }); }
  function cityOn(s){ const C=s.camp; return C ? !!(C.intro && C.map) : !!s.cats; }
  function cityBtn(s){ let b=$('cityBtn'); const on=cityOn(s);
    if (!on){ if (b) b.remove(); const h=$('cityHint'); if (h) h.remove(); return; }
    if (!b){ b=document.createElement('button'); b.id='cityBtn'; b.type='button'; b.setAttribute('aria-label','לצאת לעיר: מפת השכונה'); b.innerHTML='<i aria-hidden="true">🗺️</i>לעיר'; b.onclick=()=>{ const h=$('cityHint'); if (h) h.remove(); b.classList.remove('new'); map(); }; document.body.appendChild(b); }
    const E=s.ev=s.ev||{}; if (!E.cityHint && !A.inScreen() && !document.body.classList.contains('tutOn') && !$('cpSay') && !$('cpCard') && !$('cpLet') && !$('cpPanel') && (!WMQ() || WMQ().idle())){ E.cityHint=1; b.classList.add('new'); setTimeout(()=>{ if (!$('cityBtn')) return; const h=document.createElement('div'); h.id='cityHint'; h.setAttribute('role','status'); h.innerHTML='<b>חדש:</b> מכאן יוצאים לעיר 🗺️ המרפאה, החנות, הגינה'+(s.camp?' והשכנים':'')+'. נוגעים כדי לצאת.'; h.onclick=()=>h.remove(); document.body.appendChild(h); setTimeout(()=>h.remove(),8000); },900); A.save(); } }
  function clinic(){ const s=S(), V=VT(), C=s.camp; const sick=c=>!!(s.ev&&s.ev.sick&&s.ev.sick[c.id]&&!s.ev.sick[c.id].vet);
    const b=[]; if (V){ const cs=s.cats.slice().sort((x,y)=>sick(y)-sick(x)).slice(0,6); for (const c of cs) b.push([(sick(c)?'🤒 ':'🧳 ')+nm(c),()=>{ V.trip(c,sick(c)?'sick':'check'); }]); }
    if (C && C.lv>=3) b.push(['💬 לדבר עם ד״ר מאיה',()=>{ const [tt,ti]=talk('maya'); say([['maya',tt,ti]]); }]);
    b.push(['לא עכשיו']);
    card({i:'🏥',t:'המרפאה של ד״ר מאיה',x:V?'את מי לוקחים במנשא לבדיקה? (מכניסים את החתול למנשא בבית, ונוסעים יחד)':'ד״ר מאיה במרפאה. בדיקה מזמינים מכרטיס החתול.',b}); }
  function hud(){ const s=S(); if (!s) return; let b=$('cpBtn'), d=$('cpDoor'); const row=$('tickRow');
    if (s.camp && s.camp.intro){ if (!b && row){ b=document.createElement('button'); b.id='cpBtn'; b.type='button'; b.onclick=()=>panel(); row.insertBefore(b,row.firstChild); }
      if (b){ const L=LV[s.camp.lv]; let t='<svg class="ic" aria-hidden="true"><use href="#i-flag"/></svg><b>המסע</b>', al='המסע'; if (L){ const gl=L.goals().filter(g=>!g.opt); const ok=gl.filter(g=>g.h>=g.n).length; t=`<svg class="ic" aria-hidden="true"><use href="#i-flag"/></svg><b>${s.camp.lv}</b><small dir="ltr">${ok}/${gl.length}</small>`; al=`שלב ${s.camp.lv}: ${ok} מתוך ${gl.length} מטרות`; } if (b.dataset.h!==t){ b.dataset.h=t; b.innerHTML=t; b.setAttribute('aria-label',al); } b.classList.toggle('pulse', !!L && L.goals().every(g=>g.opt||g.h>=g.n)); } }
    else if (b) b.remove();
    cityBtn(s);
    const E=s.ev||{}, n=(E.door||[]).length;
    if (n){ if (!d && row){ d=document.createElement('button'); d.id='cpDoor'; d.type='button'; d.onclick=()=>{ const E2=S().ev; card({i:'🚪',t:`מחכים בדלת: ${E2.door.map(x=>x.n).join(', ')}`,x:`הבית מלא (${S().cats.length}/${cap()}). כשיהיה מקום (מעבר לבית גדול יותר) הם נכנסים לבד.`,b:[['👍']]}); }; row.insertBefore(d,row.firstChild); } if (d){ const t=`🚪 ${n}`; if (d.textContent!==t){ d.textContent=t; d.setAttribute('aria-label',`מחכים בדלת: ${n}`); } } }
    else if (d) d.remove(); }
  function start(){ for (const id of ['cpCard','cpSay','cpLet','cpPanel','cpWalk']){ const e=$(id); if (e) e.remove(); } Q=[]; CUR=null; SQ=[]; SAYING=false; SAYON=false; SAYIT=null; onSaid=null; SAYCUR=null; SAYTOK=null; ESC=null; onPanelClose=null; WALK=null; if (WMQ()) WMQ().reset();
    const s=S(); if (!s) return; if (s.openingTest) COAXT=0; s.ev=s.ev||{}; GT=gt(); const C=s.camp;
    if (C){ C.du=C.du||{}; for (const c of s.cats) if (DUTY[LK(c)] && C.du[c.id]==null) C.du[c.id]=GT;
      for (const c of s.cats) if (LK(c)==='sphynx' && c.gl8 && c.gl8.w!=null && C.du[c.id]!=null && c.gl8.w>C.du[c.id]) C.du[c.id]=c.gl8.w;
      if (!C.mess){ C.mess=[]; const K=['🕸️','📦','🗞️','🧦','🍂','💩']; for (const k of K){ const r=A.randFloor(); if (r){ let x=+r[0].toFixed(2), y=+r[1].toFixed(2); if (s.openingTest){ while (C.mess.some(m=>m[0]===x&&m[1]===y)) x=+(x+0.01).toFixed(2); } C.mess.push([x,y,k]); } } C.mess0=C.mess.length; }
      if (C.hide===undefined){ const c=s.cats.find(x=>A.has(x,'shy'))||s.cats[0]; C.hide=c.id; C.hideN=0; const sp=hideSpot(); if (sp){ c.x=sp[0]; c.y=sp[1]; c.z=0; c.act=null; } }
      if (!C.litMv){ C.litMv=1; const fo=s.furn.find(f=>f.type==='food'), li=s.furn.find(f=>f.type==='litter'); // Rachel left the litter box right next to the food (move it!)
        if (fo && li && window.__ct){ const sp=A.freeSpot('litter',fo.x+1,fo.y+1,'main'); if (sp){ li.x=sp[0]; li.y=sp[1]; A.moved(); } } }
      mig6(C);   // 0.9.2-alpha.6: saves mid-level-6 get the carrier chain from where they are
      if (!C.intro) setTimeout(()=>{ if (S()===s && !A.inScreen()) letter(); },500);
      else if (C.lv>=4 && C.lv<=LAST && C.ls!==C.lv) setTimeout(()=>{ if (S()===s && !A.inScreen() && !SAYING && !$('cpLet')) startLevel(C.lv); },1400); }   // 0.7.0: a 0.6.x save that finished level 3 opens level 4 now
    { const old=Array.isArray(s.wq)?s.wq.slice():[]; s.wq=[]; if (old.length) wqRestore(old); }   // 0.9.2-alpha.7: windows that were waiting when the game was saved come back, in order
    hud(); }
  return { openingFrame, findSpot, inCar, carCat, say, log, LK, popup:card, act, issues, movePre, start, tick, pen, draw, floor, tap, catTap, coax, hidden, hideSpot, HP, badge, card:card_, wire, hud, panel, map, DUTY, EVENTS, LV, CH,
    _t:{ mark, dutyState, dirt, startEscape:(id)=>startEscape(S().cats[id],'בדיקה'), ev:(k)=>{ const e=EVENTS.find(x=>x.k===k); if (e){ S().ev.last=S().ev.last||{}; S().ev.last[k]=GT; e.run(); } }, earn:(lo,hi)=>{ const lk=A.rollLook(lo,hi,[]); return arrive({lk,n:fresh(CL(lk).g),g:1},'test'); }, arrive, level:()=>S().camp&&S().camp.lv, goals:()=>{ const L=LV[S().camp.lv]; return L?L.goals():null; }, check:checkLevel, gt:()=>GT, cap, startLevel, doAct, map, talk, LAST, saying:()=>SAYING, nextSay, speakLog:()=>SPLOG, voEl:()=>VOEL, vo:()=>({own:VOOWN,busy:!!(VOEL&&VOEL._busy),paused:VOEL?VOEL.paused:null,src:VOEL?String(VOEL.src||'').slice(0,30):'',t:VOEL?VOEL.currentTime:0,ready:!!VOSET,n:VOSET?VOSET.size:0}), quoteOf, closeAll:()=>{ start(); }, car6, rel6, retDue, walk, mig6, set fastWalk(v){ WFAST=!!v; }, walking:()=>WALK, cardPrio } };
};
