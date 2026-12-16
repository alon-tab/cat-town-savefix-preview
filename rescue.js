"use strict";
window.CTRESCUE=function(A){
  const S=()=>A.S, $=id=>document.getElementById(id), esc=A.esc;
  const cl=(v,a,b)=>Math.max(a,Math.min(b,v)), R=n=>Math.floor(Math.random()*n), pick=a=>a[R(a.length)];
  const story=()=>!!(S()&&S().camp), lv=()=>S().camp?(S().camp.lv||1):99;
  const OPEN_LV=6;   // story: the board appears after level 5 (plan); free play: always
  const open=()=>!!S() && (!story() || lv()>=OPEN_LV);
  function st(){ const s=S(); if (!s.rq || typeof s.rq!=='object' || Array.isArray(s.rq)) s.rq={v:1}; const q=s.rq;
    q.n=Math.max(0,(+q.n)|0); q.pts=Math.max(0,(+q.pts)|0); if (!q.best || typeof q.best!=='object') q.best={}; if (!Array.isArray(q.log)) q.log=[]; return q; }
  const WVN=['לבן','בצבע שמנת','לבן עם כתמים אפורים'], wvOf=e=>e&&e.co===3?Math.max(0,Math.min(2,e.wv|0)):0, coN=e=>e.co===3?WVN[wvOf(e)]:(COATS[e.co]?COATS[e.co][0]:'');   // 0.9.2-alpha.1: a white kitten gets one of 3 white looks at random, once, kept on its records (none = 0, the near-white)
  const COATS=[['ג׳ינג׳י','#e8925a','#c96f3a'],['אפור','#9aa0a6','#7b8187'],['שחור','#4a3a33','#33281f'],['לבן','#f6f1e8','#d9d0c2'],['טבי חום','#b98a5e','#8a5f3a']];
  const TRAITS={ brave:{n:'אמיץ',f:72,d:'הוא מתאושש מהר ויוצא לבדוק לפני כולם.'}, shy:{n:'ביישן',f:95,d:'הוא צריך הרבה מרחק וסבלנות. מחכים לו.'},
    curious:{n:'סקרן',f:82,d:'ריח של אוכל ומצמוץ איטי עובדים עליו במיוחד.'}, odd:{n:'עין בצבע אחר',f:85,d:'עין אחת כחולה ואחת צהובה. זה לא מפריע לו לראות, וזה מה שהופך אותו למיוחד.'} };
  const NAMES=['גפן','זית','תאנה','רימון','שקד','דובדבן','צימוקי','פלפל','קינמון','פיסטוק'];
  function newKit(){ const q=st(), tr=pick(Object.keys(TRAITS)), co=tr==='odd'?3:[0,1,2,4][R(4)], used=q.log.map(x=>x.nm).concat((S().names||[]).slice(0,S().cats.length));   // 0.9.2: never a name a home cat already has
    const pool=NAMES.filter(n=>!used.includes(n)), nm=q.n===0&&!used.includes('גפן')?'גפן':pick(pool.length?pool:NAMES.filter(n=>!(S().names||[]).includes(n)).concat(['מוקה'+(q.n+1)]));
    return { tr, co, wv:co===3?R(3):0, nm, hurt:q.n>0 && Math.random()<0.3, f:TRAITS[tr].f, food:0, turn:0, good:0, ok:0, early:0, read:{}, eyes:tr==='odd'?['#5fa8e0','#e8c33a']:(co===2?['#9cc65a','#9cc65a']:['#e8c33a','#e8c33a']) }; }
  const mood=k=>k.f>=70?'scared':k.f>=40?'wary':'calm';
  const SIGNS={
    scared:{ tail:['זנב','צמוד ומקופל סביב הגוף','פחד: הוא מנסה להיראות קטן'], ears:['אוזניים','שטוחות לאחור','פחד: "אל תתקרב"'], eyes:['אישונים','גדולים ועגולים','פחד או בהלה'], fur:['פרווה','סמורה, גוף מכווץ ושפוף','פחד: הוא מוכן לברוח'] },
    wary:{ tail:['זנב','נמוך, הקצה זז','חשדנות: עוד לא בטוח'], ears:['אוזניים','לצדדים, כמו כנפי מטוס','חשדנות: מקשיב ומתלבט'], eyes:['אישונים','בינוניים','מתלבט, עוקב אחריך'], fur:['פרווה','נרגעת','הפחד יורד'] },
    calm:{ tail:['זנב','זקוף, הקצה מכופף כמו סימן שאלה','סקרנות ורצון להתקרב'], ears:['אוזניים','קדימה','מתעניין, לא מפחד'], eyes:['אישונים','רגילים, מצמוץ איטי','רוגע ואמון'], fur:['פרווה','חלקה','רגוע'] } };
  const HURT=['רגל','צולע על רגל אחורית','כאב: גור פצוע צריך מבוגר מיד'];
  const O='#6b4a36';
  const COATF=['ginger','grey','black','white','tabby'], kitImg=(k,m)=>`rq/kit-${COATF[k.co]||'tabby'}-${m||mood(k)}.webp?v=0927L`;
  function preload(k){ for (const m of ['scared','wary','calm']){ const i=new Image(); i.src=kitImg(k,m); } const b=new Image(); b.src='rq/bowl.webp?v=0927L'; }
  function sceneSVG(k){ const m=mood(k);
    return `<img class="rqScn" src="${kitImg(k,m)}" width="800" height="500" alt="גור ${coN(k)} מתחת לרכב" decoding="async">${k.food?'<img class="rqBowl" src="rq/bowl.webp?v=0927L" alt="קערת אוכל">':''}${k.hurt?'<span class="rqLimp">🩹 צולע</span>':''}`; }
  function signIcon(part){ return `<i class="ic" aria-hidden="true">${({tail:'〰️',ears:'👂',eyes:'👁️',fur:'🐾',hurt:'🩹'})[part]||'•'}</i>`; }
  if (!$('rqCss')){ const sc=document.createElement('style'); sc.id='rqCss'; sc.textContent=`
#rqBoard,#rqMis{position:fixed;inset:0;z-index:67;background:#fffaf3;direction:rtl;color:#4a3426;display:flex;flex-direction:column;font-size:14px}
#rqBoard .hd,#rqMis .hd{display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 6px}
#rqBoard h2,#rqMis h2{flex:1;margin:0;font-size:18px;line-height:1.25}.rqX{border:0;background:#efe4d6;border-radius:50%;width:40px;height:40px;font-size:17px;flex:none;color:#4a3426}
.rqBody{flex:1;overflow:auto;padding:0 12px calc(env(safe-area-inset-bottom,0px) + 14px)}
.rqWho{display:flex;gap:9px;align-items:flex-start;margin:4px 0 10px}.rqWho .av{width:50px;height:50px;border-radius:50%;background:#fde6cf;display:grid;place-items:center;font-size:26px;flex:none;box-shadow:0 2px 6px rgba(60,35,15,.18);overflow:hidden;position:relative}
.rqWho .av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.rqWho p{margin:0;background:#fff;border-radius:14px;padding:8px 11px;box-shadow:0 1px 4px rgba(60,35,15,.12);line-height:1.45;flex:1}
.rqCall{background:#fff;border-radius:16px;padding:10px 12px;box-shadow:0 2px 8px rgba(60,35,15,.13);margin:0 0 10px;border-inline-start:5px solid #e8925a}
.rqCall h3{margin:0 0 3px;font-size:16px}.rqCall .meta{display:flex;flex-wrap:wrap;gap:5px;margin:4px 0 8px}.rqCall .meta span{background:#fff3d6;border-radius:10px;padding:1px 8px;font-size:12px}
.rqCall.done{border-inline-start-color:#7fb866}.rqCall.soon{opacity:.62;border-inline-start-color:#cbbfae;box-shadow:none;background:#f6efe4}
.rqGo{border:0;border-radius:14px;background:#e8925a;color:#fff;font:inherit;font-weight:800;font-size:15px;padding:10px 16px;min-height:44px;width:100%}.rqGo.gh{background:#efe4d6;color:#4a3426}
.rqRule{background:#eaf4df;border-radius:14px;padding:8px 11px;line-height:1.45;font-size:13px;margin:4px 0 10px}
.rqPts{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}.rqPts span{background:#fff;border-radius:12px;padding:3px 10px;font-weight:700;box-shadow:0 1px 3px rgba(60,35,15,.12);font-size:13px}
.rqScnW{position:relative;border-radius:16px;overflow:hidden;box-shadow:0 2px 8px rgba(60,35,15,.2);margin:0 0 8px;background:#3d3a3b}.rqScn{display:block;width:100%;height:auto;aspect-ratio:8/5;object-fit:cover}.rqBowl{position:absolute;left:4%;bottom:2%;width:26%;height:auto;pointer-events:none}.rqLimp{position:absolute;bottom:6px;right:6px;background:#e85a6a;color:#fff;border-radius:10px;padding:2px 8px;font-size:12px;font-weight:800}
.rqScnW .tag{position:absolute;top:6px;right:6px;background:rgba(255,250,243,.93);border-radius:10px;padding:2px 8px;font-size:12px;font-weight:700}
.rqCalm{display:flex;align-items:center;gap:6px;background:#fff;border-radius:10px;padding:4px 10px;font-size:12px;font-weight:700;margin:0 0 8px;box-shadow:0 1px 3px rgba(60,35,15,.12)}
.rqCalm i{flex:1;height:7px;border-radius:4px;background:#efe4d6;overflow:hidden;display:block}.rqCalm i b{display:block;height:100%;border-radius:4px;transition:width .5s}
.rqSg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:0 0 8px}.rqSg button{display:flex;align-items:center;gap:6px;text-align:start;border:0;background:#fff;border-radius:12px;padding:5px 7px;font:inherit;font-size:12px;line-height:1.3;color:#4a3426;box-shadow:0 1px 4px rgba(60,35,15,.13);min-height:48px}
.rqSg button svg{width:30px;height:28px;flex:none}.rqSg button .ic{font-style:normal;font-size:20px;width:28px;text-align:center;flex:none}.rqSg button b{display:block;font-size:12px}.rqSg button em{display:block;font-style:normal;color:#3d7a3a;font-weight:700}.rqSg button.on{background:#f2f9ea}.rqSg .hurt{grid-column:1/-1;background:#fdecec}
.rqHint{font-size:12px;color:#8a6a55;margin:0 0 6px;text-align:center}
.rqAct{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:0 0 8px}.rqAct button{border:0;border-radius:14px;background:#fff3d6;font:inherit;font-weight:800;font-size:14px;padding:8px 6px;min-height:52px;color:#4a3426;box-shadow:0 2px 5px rgba(60,35,15,.15);line-height:1.25}
.rqAct button small{display:block;font-weight:500;font-size:11px;color:#7a5a45}.rqAct button[data-a="call"]{background:#dff0f7}.rqAct button:disabled{opacity:.45}.rqAct button.glow{box-shadow:0 0 0 3px #7fb866,0 2px 5px rgba(60,35,15,.15)}
.rqFb{border-radius:14px;padding:8px 11px;line-height:1.45;margin:0 0 8px;background:#fff;box-shadow:0 1px 4px rgba(60,35,15,.12)}.rqFb.good{background:#eaf4df}.rqFb.ok{background:#fff6e0}.rqFb.meh{background:#fdeee6}
.rqEnd{text-align:center}.rqEnd .stars{font-size:30px;letter-spacing:4px;margin:4px 0}.rqEnd .card{background:#fff;border-radius:16px;padding:10px 12px;box-shadow:0 2px 8px rgba(60,35,15,.13);margin:8px 0;text-align:start;line-height:1.5}
.kitW{width:132px;height:132px;display:block;margin:0 auto;border-radius:50%;overflow:hidden;position:relative;box-shadow:0 2px 8px rgba(60,35,15,.25);border:3px solid #fff;background:#d9cdb8}.kitW .kit{position:absolute;inset:0;background-size:352px 220px;background-position:-106px -76px;background-repeat:no-repeat}
#cpMap .cmap button.rqPin{width:auto;top:48.3%;left:50%;min-height:40px;justify-content:center;z-index:2}
#cpMap .cmap button.rqPin b{font-size:12px;padding:4px 10px;margin:0;background:#fff3d6;box-shadow:0 0 0 2px #e8925a,0 2px 6px rgba(60,35,15,.3);border-radius:12px}
#cpMap .cmap button.rqPin em{position:absolute;top:-3px;left:-6px;background:#e85a6a;color:#fff;font-style:normal;font-size:10px;font-weight:800;border-radius:9px;min-width:17px;line-height:17px;padding:0 4px;box-shadow:0 1px 3px rgba(60,35,15,.3)}
.kitW.sm{transform:scale(.72);margin:-16px auto -18px}
.rqQ{font-weight:800;font-size:16px;margin:12px 0 4px}
.rqPath{display:grid;gap:7px;margin:4px 0 10px}.rqPath button{display:flex;align-items:center;gap:10px;border:0;border-radius:14px;background:#fff;padding:8px 12px;font:inherit;font-weight:800;font-size:15px;color:#4a3426;box-shadow:0 2px 6px rgba(60,35,15,.15);text-align:start;min-height:56px;line-height:1.25}
.rqPath button>i{font-style:normal;font-size:26px;width:32px;text-align:center;flex:none}.rqPath small{display:block;font-weight:500;font-size:12px;color:#7a5a45}.rqPath button.glow{box-shadow:0 0 0 3px #7fb866,0 2px 6px rgba(60,35,15,.15)}
.rqPh{background:linear-gradient(#35566a,#203544);color:#fff;border-radius:22px;padding:12px 12px 10px;box-shadow:0 4px 14px rgba(20,30,40,.35);margin:2px 0 10px;text-align:center}
.rqPh .pa{width:88px;height:88px;border-radius:50%;margin:2px auto 6px;position:relative;background:#cfe6ee;display:grid;place-items:center;font-size:42px;overflow:hidden;box-shadow:0 0 0 4px rgba(255,255,255,.22)}
.rqPh .pa img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.rqPh.ring .pa{animation:rqRing 1s ease-in-out infinite}
@keyframes rqRing{0%,100%{box-shadow:0 0 0 4px rgba(255,255,255,.22)}50%{box-shadow:0 0 0 13px rgba(127,184,102,.5)}}
.rqPh .nm{font-weight:800;font-size:17px}.rqPh .stt{font-size:13px;opacity:.88;margin:1px 0 2px;font-variant-numeric:tabular-nums}
.rqChat{display:flex;flex-direction:column;gap:6px;text-align:start;margin:8px 0 2px}.rqChat p{margin:0;border-radius:14px;padding:7px 10px;line-height:1.45;font-size:13.5px;max-width:88%}
.rqChat .m{background:#fff;color:#4a3426;align-self:flex-start;border-start-start-radius:4px}.rqChat .u{background:#dcf3c8;color:#2f4a1e;align-self:flex-end;border-start-end-radius:4px}.rqChat .m b{color:#2f6f8f}
.rqOpt{display:grid;gap:6px;margin:8px 0 2px}.rqOpt button{border:0;border-radius:14px;background:#fff3d6;color:#4a3426;font:inherit;font-weight:700;font-size:14px;padding:8px 10px;min-height:46px;text-align:start;line-height:1.3}
.rqOpt button.on{background:#dcf3c8;box-shadow:0 0 0 2px #7fb866}.rqOpt button.send{background:#7fb866;color:#fff;text-align:center;font-weight:800}.rqOpt button.end{background:#e85a6a;color:#fff;text-align:center;font-weight:800}.rqOpt button:disabled{opacity:.5}
.rqRoom{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:6px 0 8px}.rqRoom button{border:0;border-radius:14px;background:#fff;font:inherit;font-weight:800;font-size:14px;padding:7px 6px;min-height:52px;color:#4a3426;box-shadow:0 2px 5px rgba(60,35,15,.15);line-height:1.25}
.rqRoom button small{display:block;font-weight:500;font-size:11px;color:#7a5a45}.rqRoom button.on{background:#eaf4df;box-shadow:0 0 0 2px #7fb866}.rqRoom button.no{background:#fdeee6}
.rqCallB{border:0;border-radius:14px;background:#dff0f7;color:#24506a;font:inherit;font-weight:800;font-size:15px;padding:9px 14px;min-height:48px;width:100%;margin:0 0 8px;box-shadow:0 2px 5px rgba(60,35,15,.15)}.rqCallB.glow{box-shadow:0 0 0 3px #7fb866,0 2px 5px rgba(60,35,15,.15)}
.rqGo:disabled{opacity:.5}
@media (prefers-reduced-motion:reduce){.rqPh.ring .pa{animation:none}}
@media (prefers-reduced-motion:reduce){.rqCalm i b{transition:none}}
#rqFoB{position:fixed;left:12px;bottom:calc(var(--bar,76px) + env(safe-area-inset-bottom,0px) + 68px);z-index:5;display:flex;align-items:center;gap:5px;border:0;border-radius:22px;padding:6px 12px 6px 10px;font:inherit;font-weight:800;font-size:13.5px;color:#2f4a1e;background:linear-gradient(180deg,#e6f6d6,#b9e09a);box-shadow:0 3px 0 #7fb866,0 6px 12px rgba(60,35,15,.25);direction:rtl;min-height:40px}
#rqFoB i{font-style:normal;font-size:19px}#rqFoB.want{animation:rqGlow 1.6s ease-in-out infinite}@keyframes rqGlow{50%{box-shadow:0 3px 0 #7fb866,0 0 0 6px rgba(127,184,102,.5),0 6px 12px rgba(60,35,15,.25)}}@media (prefers-reduced-motion:reduce){#rqFoB.want{animation:none}}
body.onScreen #rqFoB,body.tutOn #rqFoB,body:has(.sheet.open) #rqFoB,body:has(#c8ring) #rqFoB,body:has(#vtIn) #rqFoB,body:has(#rqFo) #rqFoB,body:has(#rqMis) #rqFoB,body:has(#rqBoard) #rqFoB,body:has(#twGu) #rqFoB,body:has(#c8bs.on) #rqFoB,body:has(#c8cs.on) #rqFoB{display:none}
#rqFo{position:fixed;inset-inline:0;bottom:0;z-index:64;background:#fffaf3;border-radius:22px 22px 0 0;box-shadow:0 -6px 24px rgba(60,35,15,.25);padding:12px 14px calc(env(safe-area-inset-bottom,0px) + 12px);max-width:560px;margin:0 auto;direction:rtl;color:#4a3426;font-size:14px;max-height:78vh;overflow:auto}
#rqFo h3{display:flex;align-items:center;gap:8px;margin:0 0 6px;font-size:16px}#rqFo h3 span{flex:1}#rqFo .twGh{border:0;border-radius:12px;background:#efe4d6;font:inherit;font-weight:700;padding:4px 12px;color:#4a3426}
#rqFo .fo{background:#fff;border-radius:16px;padding:8px 10px;margin:0 0 8px;box-shadow:0 1px 5px rgba(60,35,15,.12)}#rqFo .fo h4{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:15px}#rqFo .fo h4 span{flex:1;line-height:1.3}#rqFo .fo h4 small{font-weight:400;color:#8a6c55;font-size:12px}
#rqFo .rqFace{width:48px;height:48px;border-radius:50%;background:#f3e6d3;flex:none}
#rqFo .twMet div{font-size:12.5px;font-weight:700}#rqFo .twMet i{display:block;height:8px;border-radius:5px;background:#efe4d6;overflow:hidden;margin:3px 0 6px}#rqFo .twMet b{display:block;height:100%;border-radius:5px;transition:width .4s}
#rqFo .chk{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:4px 0 6px}#rqFo .chk button{border:2px solid #f0dcc6;background:#fff;border-radius:14px;min-height:50px;padding:5px 7px;font:inherit;font-size:13px;text-align:right;color:#4a3426;display:flex;gap:6px;align-items:center}
#rqFo .chk button>span:first-child{font-size:21px;flex:none}#rqFo .chk button small{font-size:11px;color:#8a6c55}#rqFo .chk button.done{border-color:#6cc086;background:#f2fbf2}
#rqFo .rqCallB small{font-weight:500;font-size:12px}#rqFo .rqCallB.glow{box-shadow:0 0 0 3px #7fb866,0 2px 5px rgba(60,35,15,.15)}#rqFo .rqCallB:disabled{opacity:.55}#rqFo .note{font-size:12.5px;color:#7a5a44;margin:4px 0;line-height:1.4}
.fsB{font-style:normal;font-size:11px;font-weight:800;background:#e6f6d6;color:#2f4a1e;border-radius:9px;padding:0 6px;white-space:nowrap;vertical-align:middle}
.rqFoCard .bar{height:7px;border-radius:5px;background:#efe4d6;overflow:hidden;margin:3px 0 5px}.rqFoCard .bar i{display:block;height:100%;background:#7fb866}
.rqAdF{display:flex;align-items:center;justify-content:center;gap:4px;margin:2px 0}.rqAdF .rqFace{width:120px;height:120px;border-radius:50%;background:radial-gradient(#fff6ea,#f0dfc7);box-shadow:0 2px 8px rgba(60,35,15,.25);border:3px solid #fff}
.rqEnd>.rqFace{width:120px;height:120px;border-radius:50%;background:radial-gradient(#fff6ea,#f0dfc7);box-shadow:0 2px 8px rgba(60,35,15,.25);border:3px solid #fff;display:block;margin:4px auto}
.rqFam{display:grid;gap:8px;margin:4px 0 8px}.rqFam button{display:flex;gap:10px;align-items:center;border:0;background:#fff;border-radius:16px;padding:9px 12px;font:inherit;color:#4a3426;text-align:start;box-shadow:0 2px 6px rgba(60,35,15,.14);min-height:64px}
.rqFam button>i{font-style:normal;font-size:30px;width:44px;text-align:center;flex:none}.rqFam button>span{flex:1;min-width:0}.rqFam b{display:block;font-size:15px}.rqFam small{display:block;font-size:12.5px;color:#6f5341;line-height:1.35}.rqFam button.no{opacity:.6;background:#fdeee6;box-shadow:none}.rqFam small.x{color:#b5462f;font-weight:700}
.rqAl h3{margin:0 0 6px}.rqAl .al{display:flex;align-items:center;gap:8px;margin:0 0 6px}.rqAl .rqFace{width:38px;height:38px;border-radius:50%;background:#f3e6d3;flex:none}.rqAl .al small{display:block;font-size:12px;color:#8a6c55}.rqAl .kept{font-size:12.5px;font-weight:700;margin:2px 0 0}.rqAl .rqGo{margin:2px 0 8px;min-height:40px;font-size:14px}
.rqPath button.full{opacity:.7}`; document.head.appendChild(sc); }
  const CALL={ id:'gefen', t:'גור מילל מתחת לרכב', at:'רחוב הגפן', i:'🚗' };
  function closeAll(){ for (const id of ['rqBoard','rqMis']){ const e=$(id); if (e) e.remove(); } }
  const roniAv=()=>`<span class="av" aria-hidden="true">🧑‍🦱<img src="por/roni.webp?v=0700" alt="" loading="lazy" decoding="async" onerror="this.remove()"></span>`;
  function shell(id,title){ closeAll(); const el=document.createElement('div'); el.id=id; el.setAttribute('role','dialog'); el.setAttribute('aria-label',title);
    el.innerHTML=`<div class="hd"><h2>${title}</h2><button type="button" class="rqX" aria-label="סגור">✕</button></div><div class="rqBody"></div>`;
    document.body.appendChild(el); el.querySelector('.rqX').onclick=()=>{ el.remove(); }; return el.querySelector('.rqBody'); }
  function board(){ const s=S(); if (!s) return; if (!open()){ A.toast(`📋 לוח הקריאות של רוני נפתח אחרי שלב ${OPEN_LV-1}`); return; }
    const q=st(); q.seen=1; A.save(); const b=shell('rqBoard','📋 לוח הקריאות'), done=q.best[CALL.id];
    const last=q.log[q.log.length-1];
    b.innerHTML=`<div class="rqWho">${roniAv()}<p><b>רוני מהעמותה:</b> כשמישהו בשכונה רואה חתול במצוקה, הקריאה מגיעה לכאן. עוזרים מרחוק, קוראים את החתול, ותמיד אפשר לקרוא לי.</p></div>
      <div class="rqPts"><span>🤝 נקודות עזרה: ${q.pts}</span><span>🐾 הצלות: ${q.n}</span></div>
      <div class="rqCall${done?' done':''}"><h3>${CALL.i} ${CALL.t}</h3><div>${done?`בפעם הקודמת: ${esc(last?last.nm:'')} ${'⭐'.repeat(done)} ${last?'('+esc(TRAITS[last.tr]?TRAITS[last.tr].n:'')+')':''}. אנשים ברחוב שמעו עוד מיאו.`:'שכנה שמעה מיאו חלש מתחת למכונית חונה. היא לא בטוחה אם יש שם גור, ואם הוא פצוע.'}</div>
        <div class="meta"><span>📍 ${CALL.at}</span><span>⏱️ אין לחץ זמן</span><span>🦺 בלי לגעת</span></div>
        <button type="button" class="rqGo" data-go="1">${done?'🔁 יוצאים שוב':'יוצאים לעזור ◂'}</button></div>
      ${fosHTML(q)}
      <div class="rqCall soon"><h3>🔒 עוד קריאות בדרך</h3><div>מושבה בגינה, חתול פצוע ליד הפחים, חתול בית שאבד. בקרוב.</div></div>
      <div class="rqRule">🦺 <b>כלל הזהב ברחוב:</b> שומרים מרחק, לא נוגעים בחתול זר לבד, ומספרים למבוגר. לקרוא למבוגר זה תמיד מהלך נכון.</div>`;
    b.querySelector('[data-go]').onclick=()=>mission(); paintFaces(b); const fb=b.querySelector('[data-fob]'); if (fb) fb.onclick=()=>{ closeAll(); const i=fos().findIndex(e=>e.rdy); if (i>=0) adoptDay(i); else panel(); }; }
  function fosHTML(q){ const F=fos(), L=q.al||[]; if (!F.length && !L.length && !q.fw && !q.kept) return '';
    return `<div class="rqCall rqAl">${F.length||q.fw?`<h3>🍼 בשיקום אצלכם · ${F.length}/${FMAX}</h3>${F.map(e=>`<div class="al">${kfaceHTML(e,56)}<span><b>${esc(e.nm)}</b> ${e.rdy?'🎉 מוכן ליום אימוץ':`· החלמה ${Math.round(e.rec)}%`}<small>גור ${coN(e)} · ${TRAITS[e.tr].n}</small></span></div>`).join('')}${q.fw?`<div class="al"><span><b>${esc(q.fw.nm)}</b> · מחכה אצל רוני למקום פנוי</span></div>`:''}${F.length?'<button type="button" class="rqGo gh" data-fob="1">🍼 לרשימת הטיפול</button>':''}`:''}
      ${L.length?`<h3>🎓 הבוגרים · ${L.length}</h3>${L.slice().reverse().map(x=>`<div class="al">${kfaceHTML(x,56)}<span><b>${esc(x.nm)}</b> · גור ${coN(x)}<small>בבית חדש: ${esc(x.fam||'')}</small></span></div>`).join('')}`:''}
      ${q.kept?`<div class="kept">🏠 נשארו אצלכם: ${q.kept}</div>`:''}</div>`; }
  let K=null;
  function mission(){ K=newKit(); preload(K); render(null); }
  function render(fb){ const k=K, m=mood(k), body=shell('rqMis',`${CALL.i} ${CALL.t}`), sg=SIGNS[m];
    const calm=Math.round(cl(100-k.f,4,100)), first=k.turn===0;
    const signs=[['tail',...sg.tail],['ears',...sg.ears],['eyes',...sg.eyes],['fur',...sg.fur]].concat(k.hurt?[['hurt',...HURT]]:[]);
    body.innerHTML=`${first?`<div class="rqWho">${roniAv()}<p>הגעת לרחוב הגפן. התכופפת במרחק, בלי להתקרב, ואתה רואה אותו מתחת לרכב. <b>לפני שעושים משהו, קוראים את הגוף שלו.</b></p></div>`:''}
      <div class="rqScnW">${sceneSVG(k)}<span class="tag">${m==='scared'?'😿 מפוחד':m==='wary'?'🤔 חושש':'😺 רגוע'}</span></div><div class="rqCalm" aria-label="רוגע ${calm} מתוך 100">רוגע <i><b style="width:${calm}%;background:${m==='scared'?'#e8925a':m==='wary'?'#e8c33a':'#7fb866'}"></b></i></div>
      ${fb?`<div class="rqFb ${fb[0]}" aria-live="polite">${fb[1]}</div>`:''}
      <p class="rqHint">גע בסימן כדי לקרוא מה הוא אומר</p>
      <div class="rqSg">${signs.map(([p,part,see,mean])=>`<button type="button" data-s="${p}" class="${p==='hurt'?'hurt ':''}${k.read[m+p]?'on':''}">${signIcon(p,m,k)}<span><b>${part}: ${see}</b>${k.read[m+p]?`<em>= ${mean}</em>`:''}</span></button>`).join('')}</div>
      <div class="rqAct">
        <button type="button" data-a="wait">⏳ לחכות במרחק<small>שקט, לא זזים</small></button>
        <button type="button" data-a="blink">😌 מצמוץ איטי<small>"אני לא מאיים"</small></button>
        <button type="button" data-a="food"${k.food?' disabled':''}>🍗 להניח אוכל<small>${k.food?'האוכל כבר שם':'ולהתרחק'}</small></button>
        <button type="button" data-a="call" class="${m==='calm'||k.hurt?'glow':''}">📞 לקרוא לרוני<small>מבוגר עם כלוב נשיאה</small></button></div>`;
    body.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{ const p=b.dataset.s, key=m+p; if (k.read[key]) return; k.read[key]=1; const d=p==='hurt'?HURT:sg[p];
      b.classList.add('on'); const sp=b.querySelector('span'); const e=document.createElement('em'); e.textContent='= '+d[2]; sp.appendChild(e); A.sfx&&A.sfx.click&&A.sfx.click(); });
    body.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>act(b.dataset.a)); }
  function act(a){ const k=K; if (!k || !$('rqMis')) return; const m=mood(k), t=k.tr; k.turn++; let fb;
    if (a==='call'){ finish(); return; }
    if (a==='wait'){ if (m==='scared'){ k.f-=t==='shy'?18:t==='brave'?16:14; fb=['good','⏳ נכון. אוזניים שטוחות ואישונים גדולים = פחד. מרחק ושקט נותנים לו להירגע.']; k.good++; }
      else if (m==='wary'){ k.f-=10; fb=['ok','⏳ גם טוב, הוא נרגע עוד קצת. עכשיו כשהוא רק חושש, אפשר לנסות מצמוץ איטי או אוכל.']; k.ok++; }
      else { k.f-=3; fb=['ok','⏳ הוא כבר רגוע. זה הרגע לקרוא לרוני עם כלוב הנשיאה.']; k.ok++; } }
    else if (a==='blink'){ if (m==='scared'){ k.f-=t==='curious'?8:4; fb=['meh','😌 עוד מוקדם: כשהוא מפחד ככה הוא לא מסתכל עליך. קודם נותנים לו מרחק וזמן.']; }
      else if (m==='wary'){ k.f-=t==='curious'?20:16; fb=['good','😌 הוא מצמץ בחזרה! מצמוץ איטי בשפת החתולים אומר "אני לא מאיים עליך".']; k.good++; }
      else { k.f-=8; fb=['good','😌 הוא ממצמץ אליך. זה סימן של אמון.']; k.good++; k.blink=1; } }
    else if (a==='food'){ k.food=1; if (m==='scared'){ k.f-=t==='brave'?8:2; fb=['meh','🍗 הוא מפחד מדי לצאת עכשיו, אבל האוכל יחכה לו. (מים ואוכל לחתולים, אף פעם לא חלב פרה.)']; k.early=1; }
      else if (m==='wary'){ k.f-=t==='curious'?24:t==='shy'?12:18; fb=['good','🍗 הנחת והתרחקת. הוא יוצא להריח. (אוכל לחתולים ומים, לא חלב פרה!)']; k.good++; }
      else { k.f-=10; fb=['good','🍗 הוא אוכל. בטן מלאה = גור רגוע יותר.']; k.good++; } }
    if (k.food && a!=='food' && m!=='calm') k.f-=5;   // food that waits on the pavement keeps helping a little
    k.f=cl(k.f,8,100); if (a!=='blink') k.blink=0;
    if (k.hurt && k.turn>=1 && mood(k)!=='scared') fb=[fb[0], fb[1]+' <b>שים לב לרגל: הוא צולע. גור פצוע צריך מבוגר.</b>'];
    if (k.turn>=6 && mood(k)!=='calm') fb=[fb[0], fb[1]+' (רוני: "אם קשה, תקרא לי, זה בסדר גמור!")'];
    A.sfx&&A.sfx.pop&&A.sfx.pop(); render(fb); }
  function finish(){ const k=K, m=mood(k), q=st(), s=S();
    let stars, why;
    if (k.hurt && k.turn<=2){ stars=3; why='קראת לרוני מיד כשראית שהוא צולע. בדיוק ככה: גור פצוע לא מטפלים בו לבד.'; }
    else if (k.hurt){ stars=2; why='רוני בדק את הרגל: נקע קטן. בפעם הבאה, כשרואים שחתול צולע, קוראים למבוגר כבר בהתחלה.'; }
    else if (m==='calm'){ stars=3; why='קראת את הגוף שלו נכון, הוא נרגע, ורוני הכניס אותו לכלוב בלי שום פחד.'; }
    else if (m==='wary'){ stars=2; why='רוני הגיע ועזר לו להירגע עוד קצת לפני הכלוב. לקרוא למבוגר זה תמיד מהלך נכון.'; }
    else { stars=2; why='גור מפוחד מאוד: קראת למבוגר במקום להתקרב לבד. זה מהלך נכון ובטוח, ורוני הסתדר עם הכלוב והאוכל.'; }
    const pts=10+stars*5, coins=10+stars*5, tr=TRAITS[k.tr], co=COATS[k.co];
    q.n++; q.pts+=pts; q.best[CALL.id]=Math.max(stars,q.best[CALL.id]|0);
    q.log.push({d:s.day|0,nm:k.nm,tr:k.tr,co:k.co,st:stars,hurt:k.hurt?1:0}); if (q.log.length>12) q.log=q.log.slice(-12);
    s.coins+=coins; s.earned=(s.earned||0)+coins; A.save(); A.hud&&A.hud(); A.sfx&&A.sfx.coin&&A.sfx.coin();
    const fin={...k, f:20, blink:0, hurt:k.hurt};
    D={ k:fin, m, stars, li:q.log.length-1, vet:0, called:0, room:{}, chat:[], from:null };
    const body=shell('rqMis','🎉 הגור בטוח'); K=null;
    body.innerHTML=`<div class="rqEnd"><div class="rqWho">${roniAv()}<p><b>רוני:</b> הגעתי עם כלוב נשיאה. שמתי בפנים קצת אוכל, והוא נכנס לבד. נקרא לו <b>${esc(k.nm)}</b>. עכשיו הוא בטוח, ואתה מחליט לאן הוא הולך.</p></div>
      <span class="kitW" role="img" aria-label="${esc(k.nm)}"><i class="kit" style="background-image:url('${kitImg(fin,'calm')}')"></i></span>
      <div class="stars" aria-label="${stars} כוכבים">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
      <div class="card">${why}</div>
      <div class="card"><b>${esc(k.nm)}</b> · גור ${co[0]} · <b>${tr.n}</b><br>${tr.d}${k.hurt?'<br>🩹 הוא צולע על רגל אחורית.':''}</div>
      <div class="rqPts" style="justify-content:center"><span>🤝 +${pts} נקודות עזרה</span><span>+${coins} ${esc(A.CURRENCY||'כפונים')}</span></div></div>
      ${pathsHTML(k.hurt?'רוני: "הוא צולע. גור פצוע קודם מראים לווטרינרית, אז הייתי מתחיל בטלפון לד״ר מאיה."':'רוני: "הוא נראה בסדר. כל אחת מהדרכים טובה. מה מתאים לכם?"', true)}
      <button type="button" class="rqGo gh" data-b="board">📋 חזרה ללוח <small>(רוני ייקח אותו לעמותה)</small></button>`;
    wirePaths(body); body.querySelector('[data-b]').onclick=()=>{ D=null; board(); };
    A.toast&&A.toast(`🐾 ${k.nm} בטוח בכלוב הנשיאה! ${'⭐'.repeat(stars)}`,2800); }
  let D=null; const _t={ fast:false };
  const later=(f,ms)=>setTimeout(f,_t.fast?20:ms);
  const mayaAv=(big)=>`<span class="${big?'pa':'av'}" aria-hidden="true">👩‍⚕️<img src="por/maya.webp?v=0700" alt="" loading="lazy" decoding="async" onerror="this.remove()"></span>`;
  const estherAv=()=>`<span class="av" aria-hidden="true">👵<img src="por/esther.webp?v=0700" alt="" loading="lazy" decoding="async" onerror="this.remove()"></span>`;
  const kitAv=()=>`<span class="kitW sm" role="img" aria-label="${esc(D.k.nm)}"><i class="kit" style="background-image:url('${kitImg(D.k,'calm')}')"></i></span>`;
  function pathsHTML(lead, all){ const h=D.k.hurt&&!D.vet, nm=esc(D.k.nm);
    return `<div class="rqQ">לאן ${nm} הולך עכשיו?</div>${lead?`<div class="rqFb ${h?'meh':'ok'}">${esc(lead)}</div>`:''}
      <div class="rqPath">
        <button type="button" data-p="home"${why()?' class="full"':''}><i>🏠</i><span>שיקום בבית<small>${why()==='cap'?`מלא: ${FMAX} גורים כבר בשיקום אצלכם`:'הוא נכנס הביתה, עם חדר שקט משלו'}</small></span></button>
        ${all?`<button type="button" data-p="vet" class="${h?'glow':''}"><i>🩺</i><span>לווטרינרית<small>מתקשרים קודם לד״ר מאיה</small></span></button>`:''}
        <button type="button" data-p="friend"><i>🤝</i><span>לחברה שמבינה בחתולים<small>אסתר מלמטה, אומנה עד שימצא בית</small></span></button></div>`; }
  function wirePaths(body){ body.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{ const p=b.dataset.p; A.sfx&&A.sfx.click&&A.sfx.click(); if (p==='vet') phone('vet'); else if (p==='home'){ const w=why(); if (w) fullMsg(body,w); else home(); } else friend(); }); }
  function fullMsg(body,w){ let f=body.querySelector('.rqFb.full'); if (!f){ f=document.createElement('div'); f.className='rqFb ok full'; f.setAttribute('aria-live','polite'); const p=body.querySelector('.rqPath'); p.parentNode.insertBefore(f,p); }
    f.innerHTML='🍼 '+WHY[w]; const fr=body.querySelector('[data-p="friend"]'); if (fr) fr.classList.add('glow'); try{ f.scrollIntoView({block:'nearest'}); }catch(e){} }
  function rec(){ const q=st(), e=q.log[D.li]; return e && e.nm===D.k.nm ? e : null; }
  function phone(from){ if (!D) return; D.from=from; D.called=1; D.chat=[]; D.step='ring'; D.said={}; D.sel={}; D.t0=0;
    const e=rec(); if (e){ e.vc=1; A.save(); } drawPhone(); A.sfx&&A.sfx.pop&&A.sfx.pop();
    clearInterval(D.iv); const iv=D.iv=setInterval(()=>{ const t=document.querySelector('#rqMis .rqPh .stt'); if (!t || !D || D.iv!==iv){ clearInterval(iv); return; }
      if (D.t0) t.textContent='🟢 בשיחה · 00:'+String(Math.min(59,Math.max(1,Math.round((Date.now()-D.t0)/1000)))).padStart(2,'0'); },1000);
    later(()=>{ if (!D || D.step!=='ring' || !$('rqMis')) return; D.step='hello'; D.t0=Date.now(); D.chat.push(['m',D.fu?`מרפאה, כאן ד״ר מאיה. מה שלום ${esc(D.k.nm)}? איך הרגל?`:'מרפאה, כאן ד״ר מאיה. מה קרה?']); drawPhone(); },1700); }
  const say=(w,t)=>D.chat.push([w,t]);
  function signsSeen(){ const k=D.k, end=SIGNS[D.m];   // what the player actually saw, as chips
    const c=[['scared','👂 כשמצאנו אותו: אוזניים שטוחות ואישונים גדולים'],
      ['end', D.m==='calm'?'😺 עכשיו: זנב זקוף והוא ממצמץ לאט':D.m==='wary'?'🤔 עכשיו: אוזניים לצדדים, הוא עוד חושש':'😿 עכשיו: עדיין שפוף ומפוחד'],
      ['food', k.food?'🍗 הוא אכל קצת':'🍗 הוא עוד לא אכל']];
    if (k.hurt) c.push(['limp','🩹 הוא צולע על רגל אחורית']); return c; }
  const REPLY={ scared:'אוזניים שטוחות ואישונים גדולים ברחוב זה פחד, לא מחלה. טבעי לגמרי.', end:null,
    food:null, limp:'צליעה זה כאב. את זה אני צריכה לראות בעיניים.' };
  function drawPhone(){ const body=shell('rqMis','📞 שיחה עם הווטרינרית'), k=D.k, ring=D.step==='ring', h=k.hurt;
    const sec=D.t0?Math.max(1,Math.round((Date.now()-D.t0)/1000)):0, tm=`00:${String(Math.min(59,sec)).padStart(2,'0')}`;
    let opts='';
    if (D.fu){ if (D.step==='hello') opts=`<button type="button" data-o="fuok">🐾 "הוא דורך על כל הרגליים ואוכל טוב."</button>${D.said.jump?'':`<button type="button" data-o="fujump">🛋️ "הוא כבר מנסה לקפוץ על הספה!"</button>`}`;
      else if (D.step==='tips') opts=`${D.said.vac?'':`<button type="button" data-o="fuvac">💉 "מתי הוא מקבל חיסון?"</button>`}<button type="button" data-o="bye" class="send">👋 "תודה, ד״ר מאיה!"</button>`;
      else if (D.step==='done') opts=`<button type="button" data-o="hang" class="end">📵 לסיים שיחה</button>`; }
    else if (D.step==='hello') opts=`<button type="button" data-o="found">🐾 "מצאנו גור מתחת לרכב. רוני הכניס אותו לכלוב נשיאה."</button>${D.said.milk?'':`<button type="button" data-o="milk">🥛 "אפשר לתת לו חלב?"</button>`}`;
    else if (D.step==='signs') opts=signsSeen().map(([id,t])=>`<button type="button" data-g="${id}" class="${D.sel[id]?'on':''}" aria-pressed="${D.sel[id]?'true':'false'}">${t}</button>`).join('')+`<button type="button" class="send" data-o="send"${Object.keys(D.sel).length?'':' disabled'}>📤 זה מה שראיתי</button>`;
    else if (D.step==='legs') opts=`<button type="button" data-o="limp">🩹 "לא, הוא צולע על רגל אחורית."</button><button type="button" data-o="dunno">🤷 "לא שמתי לב."</button>`;
    else if (D.step==='come') opts=`<button type="button" data-o="go" class="send">🚗 "יוצאים עכשיו!"</button>${D.said.pill?'':`<button type="button" data-o="pill">💊 "אפשר לתת לו כדור שיש לנו בבית?"</button>`}`;
    else if (D.step==='tips') opts=`${D.said.when?'':`<button type="button" data-o="when">📅 "מתי להביא אותו לבדיקה?"</button>`}<button type="button" data-o="bye" class="send">👋 "תודה, ד״ר מאיה!"</button>`;
    else if (D.step==='done') opts=`<button type="button" data-o="hang" class="end">📵 לסיים שיחה</button>`;
    body.innerHTML=`<div class="rqPh${ring?' ring':''}">${mayaAv(1)}<div class="nm">ד״ר מאיה</div><div class="stt">${ring?'📞 מצלצל…':'🟢 בשיחה · '+tm}</div>
      ${D.chat.length?`<div class="rqChat" aria-live="polite">${D.chat.map(([w,t])=>`<p class="${w}">${w==='m'?'<b>מאיה:</b> ':''}${t}</p>`).join('')}</div>`:''}</div>
      ${ring?`<p class="rqHint">מצלצלים למרפאה של מאיה… ${D.fu?'ביקורת בטלפון: מספרים לה איך הוא מרגיש.':h?'גור צולע: בדיוק בשביל זה מתקשרים.':'שאלה לווטרינרית זה תמיד רעיון טוב.'}</p>`:`<div class="rqOpt">${opts}</div>`}
      ${D.step==='signs'?'<p class="rqHint">בחר מה לספר לה (אפשר כמה)</p>':''}`;
    body.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{ const g=b.dataset.g; if (D.sel[g]) delete D.sel[g]; else D.sel[g]=1; drawPhone(); });
    body.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>talk(b.dataset.o));
    body.scrollTop=body.scrollHeight; }
  function talk(o){ if (!D || !$('rqMis')) return; const k=D.k, nm=esc(k.nm);
    if (o==='fujump'){ D.said.jump=1; say('u','הוא כבר מנסה לקפוץ על הספה!'); say('m',`זה סימן שהוא מרגיש טוב, אבל עוד קצת סבלנות: עוד יומיים בלי קפיצות. שימו את המיטה של ${nm} על הרצפה, ושחקו איתו למטה.`); }
    else if (o==='fuok'){ say('u','הוא דורך על כל הרגליים ואוכל טוב.'); say('m',`מצוין! הרגל של ${nm} מחלימה יפה. מהיום מותר משחק שקט רגיל. ואם הוא שוב צולע, או שהרגל חמה ונפוחה, מתקשרים אליי מיד.`); D.step='tips'; }
    else if (o==='fuvac'){ D.said.vac=1; say('u','מתי הוא מקבל חיסון?'); say('m','כשהוא בריא ורגוע, בביקור אצלי במרפאה. חיסון נותנת רק וטרינרית, אף פעם לא בבית.'); }
    else if (o==='milk'){ D.said.milk=1; say('u','אפשר לתת לו חלב?'); say('m','לא חלב! לחתולים חלב פרה עושה בעיות בבטן. מים, ואוכל מיוחד לגורים. אבל קודם ספרו לי מה קרה.'); }
    else if (o==='found'){ say('u','מצאנו גור מתחת לרכב. רוני הכניס אותו לכלוב נשיאה.'); say('m',`כל הכבוד שלא נגעתם בו לבד. ספרו לי מה ראיתם: איך ${nm} נראה כשמצאתם אותו, ואיך הוא עכשיו?`); D.step='signs'; }
    else if (o==='send'){ const ids=Object.keys(D.sel); if (!ids.length) return; const ch=Object.fromEntries(signsSeen());
      say('u',ids.map(i=>ch[i].replace(/^\S+\s/,'')).join(' · '));
      const r=[]; if (D.sel.scared) r.push(REPLY.scared);
      if (D.sel.end) r.push(D.m==='calm'?'זנב זקוף ומצמוץ איטי? יופי, הוא כבר מתחיל לסמוך.':'זה שהוא עוד חושש זה בסדר. נותנים לו שקט וזמן.');
      if (D.sel.food) r.push(k.food?'אוכל זה סימן מצוין.':'אם הוא לא אוכל עד מחר, מתקשרים אליי שוב.');
      if (D.sel.limp) r.push(REPLY.limp);
      if (r.length) say('m',r.join(' '));
      if (k.hurt && !D.vet && !D.sel.limp){ say('m','ועוד שאלה חשובה: הוא הולך רגיל על כל ארבע הרגליים?'); D.step='legs'; }
      else advise(); }
    else if (o==='limp'){ say('u','לא, הוא צולע על רגל אחורית.'); say('m','טוב שסיפרת. '+REPLY.limp); advise(); }
    else if (o==='dunno'){ say('u','לא שמתי לב.'); say('m','תסתכלו עליו רגע זז בכלוב… רואים? הוא דורך פחות על רגל אחורית. זו צליעה, וטוב ששאלתי.'); advise(); }
    else if (o==='pill'){ D.said.pill=1; say('u','אפשר לתת לו כדור שיש לנו בבית?'); say('m','אף פעם לא! תרופות של בני אדם מסוכנות מאוד לחתולים. רק וטרינר נותן תרופה, ורק אחרי בדיקה.'); }
    else if (o==='go'){ say('u','יוצאים עכשיו!'); say('m','מחכה לכם. נוסעים לאט ובשקט. נתראה עוד מעט 👋'); D.step='done'; D.next='clinic'; }
    else if (o==='when'){ D.said.when=1; say('u','מתי להביא אותו לבדיקה?'); say('m','בעוד כמה ימים, כשהוא רגוע: בדיקה כללית, תולעים ופרעושים, וחיסון ראשון. תקבעו תור אצלי.'); }
    else if (o==='bye'){ say('u','תודה, ד״ר מאיה!'); say('m','בשמחה. ואם משהו נראה לא בסדר, גם בלילה, מתקשרים. עדיף להתקשר לחינם מאשר לחכות.'); D.step='done'; D.next='back'; }
    else if (o==='hang'){ hang(); return; }
    A.sfx&&A.sfx.pop&&A.sfx.pop(); drawPhone(); }
  function advise(){ const k=D.k, nm=esc(k.nm);
    if (k.hurt && D.vet){ say('m',`כבר בדקתי את ${nm}: נקע קטן. מנוחה ושקט, בלי קפיצות. אם הרגל מתנפחת, או שהוא מפסיק לאכול, מתקשרים אליי מיד.`); D.step='tips'; D.said.when=1; }
    else if (k.hurt){ say('m',`גור שצולע צריך לבוא עכשיו. סוגרים את הכלוב, מכסים אותו במגבת שיהיה לו חשוך ורגוע, ומבוגר מביא את ${nm} למרפאה. לא נוגעים ברגל.`); D.step='come'; }
    else { say('m',`נשמע ש${nm} בסדר, לא צריך לבוא עכשיו. בבית: חדר שקט, מים, אוכל לגורים, ארגז חול קטן ושמיכה. ואם הוא לא אוכל, משלשל, מתעטש או עייף מאוד, מתקשרים אליי מיד.`); D.step='tips'; } }
  function hang(){ const n=D.next; D.step=null; clearInterval(D.iv); if (n==='clinic') clinic(); else back(); }
  function back(){ if (D.from==='fu'){ const e=fos()[D.fi]; if (e && e.nm===D.k.nm && D.chat.some(x=>x[0]==='m'&&/מחלימה יפה/.test(x[1]))){ e.vf=1; e.rec=Math.min(100,e.rec+10); st().pts+=5; if (e.rec>=100) ready(e); A.save(); A.toast('📞 ביקורת עברה: הרגל מחלימה · +5 נקודות עזרה',2600); } D=null; closeAll(); panel(); return; }
    if (D.from==='home') home(); else if (D.from==='friend') friend(); else choose2(); }
  function choose2(){ const body=shell('rqMis','🩺 אחרי השיחה'); const tip=D.vet?`${esc(D.k.nm)} קיבל טיפול. עכשיו הוא צריך מקום שקט להחלים בו.`:'ד״ר מאיה אמרה שהוא בסדר. עכשיו הוא צריך מקום שקט.';
    body.innerHTML=`<div class="rqEnd">${kitAv()}</div>${pathsHTML(tip,false)}`; wirePaths(body); }
  function clinic(){ const k=D.k, nm=esc(k.nm), body=shell('rqMis','🩺 המרפאה של ד״ר מאיה'); D.vet=1; const e=rec(); if (e){ e.vv=1; } const q=st(); q.pts+=5; A.save();
    body.innerHTML=`<div class="rqWho">${mayaAv()}<p><b>ד״ר מאיה:</b> שלום ${nm}, מתוק… בואו נראה. פותחים את הכלוב לאט ונותנים לו לצאת לבד.</p></div>
      <div class="rqEnd">${kitAv()}</div>
      <div class="rqEnd"><div class="card">🦴 <b>הרגל:</b> נקע קטן, בלי שבר. הוא צריך מנוחה ושקט, בלי קפיצות, כמה ימים.<br>⚖️ <b>משקל:</b> רזה קצת. אוכל לגורים כמה פעמים ביום.<br>🐜 <b>פרעושים:</b> נתתי טיפול שמתאים לגורים.<br>💉 <b>חיסון:</b> בעוד כמה ימים, כשהוא רגוע.</div>
      <div class="card">💊 את התרופה נותנת רק הווטרינרית. בבית לא נותנים לו שום כדור או משחה בלי לשאול אותה.</div></div>
      <div class="rqPts" style="justify-content:center"><span>🤝 +5 נקודות עזרה: הבאתם אותו בזמן</span></div>
      <button type="button" class="rqGo" data-n="1">${D.from==='vet'?'הבא ◂':'חזרה ◂'}</button>`;
    body.querySelector('[data-n]').onclick=()=>back(); A.sfx&&A.sfx.coin&&A.sfx.coin(); }
  const ROOM=[['water','💧 קערת מים','תמיד מים טריים',1],['kfood','🥫 אוכל לגורים','כמה ארוחות קטנות',1],['milk','🥛 חלב פרה','',0],['box','📦 ארגז חול קטן','נמוך, שיוכל להיכנס',1],
    ['hide','🛏️ מחבוא עם שמיכה','קרטון הפוך עם חור',1],['tv','📢 מוזיקה בקול רם','',0],['meet','🐈 להכיר לו מיד את כל החתולים','',0]];
  const ROOMNO={ milk:'לא חלב פרה: הוא עושה לגורים כאב בטן. מים ואוכל לגורים.', tv:'גור חדש צריך שקט. רעש חזק מפחיד אותו.', meet:'עוד לא: קודם כמה ימים לבד בחדר שקט, ואחרי בדיקה אצל הווטרינרית מכירים לאט לאט.' };
  function home(fb){ if (!D) return; const k=D.k, nm=esc(k.nm), body=shell('rqMis','🏠 שיקום בבית'), R0=D.room, good=ROOM.filter(r=>r[3]).every(r=>R0[r[0]]), h=k.hurt&&!D.vet;
    body.innerHTML=`<div class="rqEnd">${kitAv()}</div><div class="rqWho">${roniAv()}<p><b>רוני:</b> ${nm} צריך <b>חדר שקט</b> משלו לכמה ימים. מה שמים בחדר? (גע כדי להוסיף)</p></div>
      ${fb?`<div class="rqFb ${fb[0]}" aria-live="polite">${fb[1]}</div>`:''}
      <div class="rqRoom">${ROOM.map(([id,t,sm,ok])=>`<button type="button" data-r="${id}" class="${R0[id]?(ok?'on':'no'):''}">${t}${R0[id]?`<small>${ok?'✓ '+sm:'✗ לא מתאים'}</small>`:''}</button>`).join('')}</div>
      <button type="button" class="rqCallB${h?' glow':''}" data-c="1">📞 להתקשר לד״ר מאיה${D.vet?' <small>(כבר הייתם במרפאה)</small>':D.called?' <small>(שוב)</small>':''}</button>
      <button type="button" class="rqGo" data-done="1"${good?'':' disabled'}>✅ החדר מוכן</button>`;
    body.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{ const id=b.dataset.r, r=ROOM.find(x=>x[0]===id); if (R0[id]) return; R0[id]=1; A.sfx&&A.sfx.click&&A.sfx.click();
      home(r[3]?['good',`${r[1]} ✓ ${r[2]}.`]:['meh',ROOMNO[id]]); });
    body.querySelector('[data-c]').onclick=()=>phone('home');
    body.querySelector('[data-done]').onclick=()=>{ if (k.hurt && !D.vet){ home(['meh','רגע: הוא צולע. גור פצוע מראים קודם לווטרינרית. 📞 מתקשרים לד״ר מאיה.']); return; } done('h'); }; }
  function friend(fb){ if (!D) return; const k=D.k, nm=esc(k.nm), body=shell('rqMis','🤝 אומנה אצל אסתר'), h=k.hurt&&!D.vet; D.fq=D.fq||{};
    const lead=h?`אוי, הוא צולע. אני מבינה בחתולים, אבל אני לא וטרינרית. קודם מתקשרים לד״ר מאיה, ואחר כך תביאו אותו אליי.`
      :`גור? תביאו אותו אליי! יש לי חדר שקט, ואני מגדלת גורים כבר שנים. זה נקרא <b>אומנה</b>: ${nm} גר אצלי עד שהוא מוכן לבית משלו.`;
    body.innerHTML=`<div class="rqEnd">${kitAv()}</div><div class="rqWho">${estherAv()}<p><b>אסתר:</b> ${lead}</p></div>
      ${fb?`<div class="rqWho">${estherAv()}<p><b>אסתר:</b> ${fb}</p></div>`:''}
      ${h?`<button type="button" class="rqCallB glow" data-c="1">📞 להתקשר לד״ר מאיה</button>`:`<div class="rqOpt">
        ${D.fq.need?'':`<button type="button" data-f="need">❓ "מה הוא צריך אצלך?"</button>`}
        ${D.fq.visit?'':`<button type="button" data-f="visit">❓ "אפשר לבוא לבקר אותו?"</button>`}
        <button type="button" data-f="ok" class="send">🤝 "תודה, אסתר! הוא שלך לאומנה"</button></div>`}`;
    const c=body.querySelector('[data-c]'); if (c) c.onclick=()=>phone('friend');
    body.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{ const f=b.dataset.f; A.sfx&&A.sfx.click&&A.sfx.click();
      if (f==='need'){ D.fq.need=1; friend('מים, אוכל לגורים, ארגז קטן ומחבוא. ושקט! ובלי חלב פרה, חס וחלילה.'); }
      else if (f==='visit'){ D.fq.visit=1; friend('בטח! מבקרים בשקט: יושבים על הרצפה, לא מרימים אותו, ונותנים לו לבוא אליכם.'); }
      else done('f'); }); }
  function done(p){ const k=D.k, nm=esc(k.nm), q=st(), s=S(), e=rec(); if (e) e.p=p;
    if (!q.paths || typeof q.paths!=='object') q.paths={}; q.paths[p]=(q.paths[p]|0)+1;
    if (!Array.isArray(q.foster)) q.foster=[]; q.foster.push({nm:k.nm,co:k.co,wv:wvOf(k),tr:k.tr,p,d:s.day|0}); if (q.foster.length>6) q.foster=q.foster.slice(-6);
    q.pts+=5;
    let kc=null, wait=false; if (p==='h'){ const res=admit(k,D.vet); if (res && typeof res==='object') kc=res; else if (!q.fw){ q.fw={nm:k.nm,co:k.co,wv:wvOf(k),tr:k.tr,hurt:k.hurt?1:0}; wait=true; } }
    A.save(); A.hud&&A.hud(); A.sfx&&A.sfx.coin&&A.sfx.coin();
    const body=shell('rqMis',p==='h'?'🏠 '+nm+' מחלים אצלכם':'🤝 '+nm+' באומנה אצל אסתר');
    const txt=p==='h'?(kc?`${nm} נכנס הביתה! הוא בחדר השקט שהכנתם, עם 🍼 מעליו כדי שתמצאו אותו. כל יום: אוכל, מים, ארגז נקי, משחק שקט ומנוחה. ${k.hurt?'ומחר ביקורת בטלפון אצל ד״ר מאיה. ':''}כשהוא יחלים, יהיה <b>יום אימוץ</b>. 🧡`
        :wait?`הבית לא יכול לקבל גור חדש ממש עכשיו, אז ${nm} מחכה אצל רוני ויגיע אליכם ברגע שיתפנה מקום. 🧡`:`כמה ימים אחר כך: ${nm} אוכל טוב, משחק עם חוט ומגרגר כשמלטפים אותו. 🧡`)
      :`אסתר שלחה עדכון: "${nm} כבר יוצא מהמחבוא ובא לבקש אוכל. ${D.vet?'הרגל משתפרת יפה. ':''}בואו לבקר!" 🧡`;
    body.innerHTML=`<div class="rqEnd">${kc?`<div class="rqAdF">${kfaceHTML({co:k.co,wv:wvOf(k),tr:k.tr},120)}<span class="kitW sm" role="img" aria-label="${nm}"><i class="kit" style="background-image:url('${kitImg(k,'calm')}')"></i></span></div>`:`<span class="kitW" role="img" aria-label="${nm}"><i class="kit" style="background-image:url('${kitImg(k,'calm')}')"></i></span>`}
      <div class="card">${txt}</div>
      ${D.called?`<div class="card">📞 ${D.vet?'התקשרתם לד״ר מאיה והבאתם אותו בזמן למרפאה.':'התקשרתם לד״ר מאיה ושאלתם לפני שעשיתם משהו.'} ככה עושים.</div>`:''}
      <div class="rqPts" style="justify-content:center"><span>🤝 +5 נקודות עזרה</span></div>
      ${p==='h'?'':'<div class="rqRule">📸 בקרוב: חתולים שמצאו בית ישלחו לכם גלויה.</div>'}
      ${kc?`<button type="button" class="rqGo" data-h="1">🏠 לראות אותו בבית</button><button type="button" class="rqGo gh" data-b="board" style="margin-top:7px">📋 חזרה ללוח</button>`:'<button type="button" class="rqGo" data-b="board">📋 חזרה ללוח</button>'}</div>`;
    paintFaces(body); body.querySelector('[data-b]').onclick=()=>{ D=null; board(); }; D=null;
    const hb=body.querySelector('[data-h]'); if (hb) hb.onclick=()=>{ closeAll(); try{ A.glideXY(kc.x,kc.y,kc.z||0,2.6,0.26); }catch(e){} setTimeout(()=>panel(true),500); };
    A.toast&&A.toast(p==='h'?(kc?`🏠 ${k.nm} בבית, בשיקום`:`🏠 ${k.nm} מחכה אצל רוני`):`🤝 ${k.nm} באומנה אצל אסתר`,2400); }
  const FMAX=2, gt=()=>{ const s=S(); return (s.day||0)+(s.time||0)/24; };
  function fos(){ const q=st(); if (!Array.isArray(q.fo)) q.fo=[]; return q.fo; }
  const fcat=e=>{ const c=e&&S().cats[e.id]; return c && c.fs && A.catName(c)===e.nm ? c : null; };
  function fsane(){ const s=S(), q=st(); q.fo=fos().filter(e=>e && typeof e==='object' && fcat(e)).slice(0,FMAX);
    for (const c of s.cats) if (c.fs && !q.fo.some(e=>e.id===c.id)) c.fs=0;
    if (!Array.isArray(q.al)) q.al=[]; q.al=q.al.filter(x=>x && typeof x.nm==='string').slice(-30);
    if (q.fw && (typeof q.fw!=='object' || typeof q.fw.nm!=='string')) q.fw=null; }
  const CARE=[['f','🍽️','ארוחה קטנה','אוכל לגורים, כמה ארוחות קטנות ביום',8],['w','💧','מים טריים','קערה נקייה ומים חדשים',6],
    ['l','🧹','ארגז חול נקי','גור לא נכנס לארגז מלוכלך',6],['p','🧶','משחק שקט','חוט או נוצה, כמה דקות, בלי לרדוף אחריו',8],['r','😴','מנוחה','שמיכה במחבוא, שקט בחדר',6]];
  const HURT_CAP=60;   // a hurt kitten does not pass this until Dr. Maya's follow-up call
  const why=(c)=>{ const s=S(); if (fos().length>=FMAX) return 'cap'; const tw=A.town&&A.town(); if (tw&&tw.blocks&&tw.blocks()) return 'guest'; if (s.cats.length>=(A.MAXC||20)) return 'full'; return ''; };
  const WHY={ cap:`יש אצלכם כבר ${FMAX} גורים בשיקום. זה המקסימום, כדי שלכל גור יהיו שקט ותשומת לב. אסתר מלמטה תשמח לקחת אותו לאומנה 🤝`,
    guest:'מוצי של אסתר אורח אצלכם עכשיו. גור חדש צריך בית שקט, אז אסתר מלמטה תשמח לקחת אותו לאומנה 🤝', full:'הבית מלא עכשיו. אסתר מלמטה תשמח לקחת אותו לאומנה 🤝' };
  function admit(k,vet){ const s=S(), w=why(); if (w) return w;
    const c=A.addCat(7,k.nm); if (!c) return 'full';
    c.fs=1; c.kc=COATF[k.co]||'tabby'; if (k.co===3) c.kv=wvOf(k); c.kt=k.tr; c.kh=k.hurt?1:0; c.kd=s.day|0; c.bc8=0; c.g8=50; c.b8={x:1,d:s.day|0,t:0};
    c.needs.food=40; c.needs.water=45; c.needs.rest=35; c.needs.fun=30; c.needs.warm=Math.max(c.needs.warm,60);
    fos().push({id:c.id,nm:k.nm,co:k.co,wv:wvOf(k),tr:k.tr,hurt:k.hurt?1:0,d0:+gt().toFixed(3),d:0,ok:{},rec:k.hurt?10:20,vf:0,rdy:0});
    try{ const r=A.r8&&A.r8(); if (r&&r.ccClear) r.ccClear(); }catch(e){} A.cats&&A.cats(); A.sprDirty&&A.sprDirty(); A.save(); hud(); return c; }
  function kface(cv,co,tr,wv){ try{ const r=A.r8&&A.r8(); if (r&&r.face) r.face(cv.getContext('2d'),'kit-'+(COATF[co]||'tabby')+(co===3&&wv>0&&wv<3?['','-cream','-patch'][wv]:'')+(tr==='odd'?'-o':''),cv.width); }catch(e){} }
  const kfaceHTML=(e,sz)=>`<canvas class="rqFace" width="${sz||96}" height="${sz||96}" data-co="${e.co}" data-wv="${wvOf(e)}" data-tr="${e.tr}" aria-hidden="true"></canvas>`;
  const paintFaces=root=>root.querySelectorAll('canvas.rqFace').forEach(cv=>kface(cv,+cv.dataset.co,cv.dataset.tr,+cv.dataset.wv||0));
  function badge(g,c,x,y,u){ const t=c.kh&&!((fos().find(e=>e.id===c.id)||{}).vf)?'🩹':'🍼', e=fos().find(o=>o.id===c.id), rdy=e&&e.rdy;
    const r=Math.max(11,u*0.62), by=y-u*1.95-r; g.save(); g.fillStyle=rdy?'#ffe28a':'rgba(255,250,243,.95)'; g.strokeStyle=rdy?'#e0a020':'#e8925a'; g.lineWidth=Math.max(1.5,r*0.16);
    g.beginPath(); g.arc(x,by,r,0,7); g.fill(); g.stroke(); g.font=`${Math.round(r*1.15)}px sans-serif`; g.textAlign='center'; g.textBaseline='middle'; g.fillText(rdy?'🎉':t,x,by+r*0.06); g.restore(); }
  function card(c){ const e=c.fs&&fos().find(o=>o.id===c.id); if (!e) return '';
    return `<div class="cpDuty rqFoCard"><b>${c.kh&&!e.vf?'🩹':'🍼'} בשיקום · יום ${e.d+1}</b><small>${e.rdy?'🎉 החלים! מחכה ליום האימוץ':`החלמה: ${Math.round(e.rec)}%`}</small><div class="bar"><i style="width:${Math.round(e.rec)}%"></i></div><button type="button" data-rqfo="1">${e.rdy?'🎉 יום אימוץ':'🍼 רשימת הטיפול'}</button></div>`; }
  function wire(c){ const b=document.querySelector('#catCard [data-rqfo]'); if (b) b.onclick=()=>{ A.closeSheet('catCard'); const i=fos().findIndex(o=>o.id===c.id); if (i<0) return; if (fos()[i].rdy) adoptDay(i); else panel(); }; }
  function hud(){ const s=S(); let b=$('rqFoB'); const F=s?fos():[];
    if (!F.length || A.inScreen()){ if (b) b.remove(); return; }
    if (!b){ b=document.createElement('button'); b.id='rqFoB'; b.type='button'; b.onclick=()=>{ const i=fos().findIndex(e=>e.rdy); if (i>=0) adoptDay(i); else panel(); }; document.body.appendChild(b); }
    const r=F.find(e=>e.rdy), n=F.reduce((a,e)=>a+Object.keys(e.ok).length,0), N=F.length*CARE.length;
    const t=r?`<i aria-hidden="true">🎉</i>יום אימוץ!`:`<i aria-hidden="true">🍼</i>${F.length>1?'גורים':esc(F[0].nm)} ${n}/${N}`;
    if (b.dataset.h!==t){ b.dataset.h=t; b.innerHTML=t; b.setAttribute('aria-label',r?`יום אימוץ ל${r.nm}`:`גורים בשיקום: ${n} מתוך ${N} טיפולים היום`); }
    b.classList.toggle('want', !!r || n<Math.min(N,2)); }
  function panel(keep){ let el=$('rqFo'); const F=fos(); if (!F.length){ if (el) el.remove(); hud(); return; }
    if (el && !keep){ el.remove(); el=null; }
    if (!el){ el=document.createElement('div'); el.id='rqFo'; el.setAttribute('role','dialog'); el.setAttribute('aria-label','גורים בשיקום'); document.body.appendChild(el); }
    const blk=(e,i)=>{ const c=fcat(e), h=e.hurt&&!e.vf, nm=esc(e.nm), cap=h?HURT_CAP:100;
      return `<div class="fo" data-i="${i}"><h4>${kfaceHTML(e,84)}<span><b>${nm}</b> <em class="fsB">${h?'🩹':'🍼'} בשיקום</em><br><small>גור ${coN(e)} · ${TRAITS[e.tr].n} · יום ${e.d+1}</small></span></h4>
        <div class="twMet"><div>💚 החלמה ${Math.round(e.rec)}%${h&&e.rec>=HURT_CAP-0.5?' · מחכה לביקורת':''}<i><b style="background:#7fb866;width:${Math.round(e.rec)}%"></b></i></div></div>
        ${e.rdy?`<button type="button" class="rqGo" data-ad="${i}">🎉 ${nm} החלים! ליום האימוץ ◂</button>`:`<div class="chk">${CARE.map(([k,ic,n,sm])=>`<button type="button" data-k="${k}" data-i="${i}" class="${e.ok[k]?'done':''}" ${e.ok[k]?'disabled':''}><span aria-hidden="true">${e.ok[k]?'✔':ic}</span><span><b>${n}</b><br><small>${k==='p'&&h?'על הרצפה, בלי קפיצות':sm}</small></span></button>`).join('')}</div>
        ${e.vx?`<div class="note">💉 חיסון ראשון של גורים: ✓ אצל ד״ר מאיה</div>`:''}${e.hurt?(e.vf?`<div class="note">📞 ד״ר מאיה בדקה בטלפון: הרגל מחלימה.</div>`:`<button type="button" class="rqCallB${e.d>=1?' glow':''}" data-fu="${i}"${e.d>=1?'':' disabled'}>📞 ביקורת בטלפון אצל ד״ר מאיה <small>${e.d>=1?'(היום!)':'(מחר)'}</small></button>`):''}`}
        ${c?'':''}</div>`; };
    el.innerHTML=`<h3><span>🍼 גורים בשיקום <small style="font-weight:400;color:#8a6c55">· ${F.length}/${FMAX}</small></span><button type="button" class="twGh" data-x style="min-height:36px">סגירה</button></h3>
      ${F.map(blk).join('')}
      <div class="note">כל יום: 5 טיפולים קטנים לכל גור. ככה הוא מחלים תוך כמה ימים${F.some(e=>e.hurt&&!e.vf)?'. גור שהיה פצוע צריך גם ביקורת אצל הווטרינרית':''}. 💊 תרופות נותנת רק הווטרינרית.</div>`;
    paintFaces(el);
    el.querySelector('[data-x]').onclick=()=>{ el.remove(); hud(); };
    el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>care(+b.dataset.i,b.dataset.k));
    el.querySelectorAll('[data-fu]').forEach(b=>b.onclick=()=>followUp(+b.dataset.fu));
    el.querySelectorAll('[data-ad]').forEach(b=>b.onclick=()=>adoptDay(+b.dataset.ad));
    if (!keep){ const c=fcat(F[0]); if (c) try{ A.glideXY(c.x,c.y,c.z||0,2.6,0.26); }catch(e){} } }
  function care(i,k){ const e=fos()[i], c=e&&fcat(e); if (!e||!c||e.ok[k]||e.rdy) return; const it=CARE.find(x=>x[0]===k); e.ok[k]=1;
    const cap=e.hurt&&!e.vf?HURT_CAP:100; e.rec=Math.min(cap,e.rec+it[4]);
    if (k==='f'){ c.needs.food=Math.max(c.needs.food,90); A.say(c,'😋',{force:true,meow:false}); }
    else if (k==='w') c.needs.water=100;
    else if (k==='l'){ let n=0; for (const f of S().furn) if ((f.type==='litter'||f.type==='litterx') && (f.dirt||0)>0){ f.dirt=0; n++; } A.toast(n?`🧹 ${n} ארגזים נקיים`:'🧹 הארגז כבר נקי'); }
    else if (k==='p'){ c.needs.fun=Math.min(100,c.needs.fun+25); A.addHeart&&A.addHeart(c); }
    else if (k==='r'){ c.needs.rest=Math.max(c.needs.rest,85); A.say(c,'😴',{force:true,meow:false}); }
    A.sfx&&A.sfx.pop&&A.sfx.pop();
    if (e.rec>=100) ready(e); else if (e.hurt && !e.vf && e.rec>=HURT_CAP && Object.keys(e.ok).length===CARE.length) A.toast(e.d>=1?'📞 הגיע הזמן לביקורת בטלפון אצל ד״ר מאיה':'📞 מחר: ביקורת בטלפון אצל ד״ר מאיה',2600);
    A.save(); if ($('rqFo')) panel(true); hud(); }
  function ready(e){ if (e.rdy) return; e.rdy=1; e.rec=100; A.toast(`🎉 ${e.nm} החלים! היום יום אימוץ`,3000); A.sfx&&A.sfx.coin&&A.sfx.coin(); const c=fcat(e); if (c) A.say(c,'😻',{force:true,meow:false}); }
  function followUp(i){ const e=fos()[i]; if (!e||!e.hurt||e.vf) return; $('rqFo')&&$('rqFo').remove();
    D={ k:{nm:e.nm,co:e.co,wv:wvOf(e),tr:e.tr,hurt:1,food:1,f:20}, m:'calm', li:-1, vet:1, called:0, room:{}, chat:[], from:'fu', fi:i, fu:1 }; phone('fu'); }
  const FAM={
    active:{i:'👨‍👩‍👧‍👦',n:'משפחת לוי',x:['שני ילדים שאוהבים לשחק','צעצועים ועמוד גירוד גבוה'],ok:'הוא אמיץ ואוהב לשחק: ילדים שמשחקים איתו כל יום זה בדיוק בשבילו.'},
    quiet:{i:'👩‍💻',n:'רותי',x:['גרה לבד בדירה שקטה','עובדת מהבית ויש לה סבלנות'],ok:'הוא ביישן: בית שקט ומישהי סבלנית שנותנת לו לבוא אליה בקצב שלו.'},
    indoor:{i:'👵',n:'סבתא חנה ונועה',x:['בית שקט, החתול תמיד בפנים','מרפסת עם רשת'],ok:'לפעמים חתול לבן עם עין כחולה שומע פחות טוב באוזן שבצד הזה. בבית שקט ובפנים הוא בטוח.'},
    explore:{i:'🧑‍🔬',n:'אורי ודנה',x:['אוהבים צעצועי חשיבה ומשחקי אוכל','מדפים לטפס ורשת בחלונות'],ok:'הוא סקרן: משחקי חשיבה ומדפים לטפס עליהם, ורשת בחלונות כדי שהסקרנות תישאר בטוחה.'},
    dog:{i:'🐕',n:'משפחת ברק',x:['יש להם כלב גדול שנובח','"החתול כבר יתרגל"'],no:'גור לא "מתרגל" לבד לכלב נובח. מכירים לאט ובזהירות, ורק בבית שמוכן לזה.'},
    gift:{i:'🎁',n:'דני',x:['רוצה גור כהפתעה ליום הולדת','אף אחד בבית עוד לא יודע'],no:'חתול הוא לא הפתעה. כל המשפחה צריכה לרצות ולהתכונן: הוא יחיה איתם 15 שנה ויותר.'},
    window:{i:'🪟',n:'משפחת שגיא',x:['דירה בקומה 6','חלונות פתוחים בלי רשת'],no:'גורים קופצים לחלונות. בלי רשת זה מסוכן מאוד.'},
    away:{i:'🧳',n:'גיל',x:['טס הרבה לחו״ל','"הוא יסתדר לבד כמה ימים"'],no:'גור צריך מישהו כל יום: אוכל, מים, ארגז נקי ומשחק.'} };
  const FIT={ brave:'active', shy:'quiet', curious:'explore', odd:'indoor' };
  const MIS={ shy:['active','הוא ביישן: בית עם הרבה רעש ומשחק כל הזמן יפחיד אותו. הוא צריך בית שקט.'], brave:['quiet',null], curious:['window',null], odd:['window',null] };
  let AD=null;
  function adoptDay(i){ const e=fos()[i], c=e&&fcat(e); if (!e||!c||!e.rdy) return; const V=A.vetm&&A.vetm(); if (V&&V.busy&&V.busy()){ A.toast('🚗 רגע, מחכים שכולם יחזרו הביתה'); return; }
    $('rqFo')&&$('rqFo').remove(); AD={i,nm:e.nm,tries:0,cards:null,no:{}}; const nm=esc(e.nm), tr=TRAITS[e.tr], body=shell('rqMis','🎉 יום אימוץ');
    body.innerHTML=`<div class="rqEnd"><div class="rqAdF">${kfaceHTML(e,140)}<span class="kitW sm" role="img" aria-label="${nm}"><i class="kit" style="background-image:url('${kitImg(e,'calm')}')"></i></span></div>
      <div class="card">🎉 <b>${nm}</b> החלים! הוא אוכל טוב, משחק ומגרגר כשמלטפים אותו.${e.hurt?' הרגל החלימה לגמרי.':''}<br>גור ${coN(e)} · <b>${tr.n}</b>: ${tr.d}</div></div>
      <div class="rqWho">${roniAv()}<p><b>רוני:</b> היום יום אימוץ! ${nm} יכול להישאר אצלכם, או שנמצא לו משפחה טובה. שתי הדרכים טובות. מה מתאים לכם?</p></div>
      <div class="rqPath"><button type="button" data-ad="keep"><i>🏠</i><span>${nm} נשאר אצלנו<small>הוא נהיה חתול של הבית</small></span></button>
        <button type="button" data-ad="fam"><i>👨‍👩‍👧</i><span>למצוא לו משפחה טובה<small>בוחרים בית שמתאים לו</small></span></button></div>
      <button type="button" class="rqGo gh" data-ad="later">⏳ עוד לא, אחר כך</button>`;
    paintFaces(body); body.querySelectorAll('[data-ad]').forEach(b=>b.onclick=()=>{ const a=b.dataset.ad; A.sfx&&A.sfx.click&&A.sfx.click(); if (a==='keep') keep(); else if (a==='fam') families(); else { closeAll(); AD=null; hud(); } }); }
  function famCards(e){ const right=FIT[e.tr]||'active', mis=MIS[e.tr], gen=['dog','gift','window','away'].filter(k=>k!==(mis&&mis[0]));
    const pool=gen.slice().sort(()=>Math.random()-0.5); const cards=[right, mis&&mis[1]?mis[0]:pool.shift(), pool.shift()];
    return cards.sort(()=>Math.random()-0.5); }
  function families(fb){ const e=fos()[AD&&AD.i]; if (!e) return; const nm=esc(e.nm), body=shell('rqMis','👨‍👩‍👧 משפחה ל'+nm); if (!AD.cards) AD.cards=famCards(e);
    body.innerHTML=`<div class="rqWho">${roniAv()}<p><b>רוני:</b> שלוש משפחות רוצות את ${nm}. הוא <b>${TRAITS[e.tr].n}</b>. איזה בית הכי מתאים לו?</p></div>
      ${fb?`<div class="rqFb meh" aria-live="polite">${fb}</div>`:''}
      <div class="rqFam">${AD.cards.map(k=>{ const f=FAM[k], x=AD.no[k]; return `<button type="button" data-fam="${k}" class="${x?'no':''}"${x?' disabled':''}><i>${f.i}</i><span><b>${f.n}</b>${f.x.map(t=>`<small>• ${esc(t)}</small>`).join('')}${x?'<small class="x">✗ לא מתאים לו</small>':''}</span></button>`; }).join('')}</div>
      <p class="rqHint">טיפ: מסתכלים מה ${nm} צריך, לא רק מי הכי רוצה.</p>`;
    body.querySelectorAll('[data-fam]').forEach(b=>b.onclick=()=>pickFam(b.dataset.fam)); }
  function pickFam(k){ const e=fos()[AD&&AD.i]; if (!e) return; const right=FIT[e.tr]||'active';
    if (k!==right){ AD.tries++; AD.no[k]=1; A.sfx&&A.sfx.click&&A.sfx.click(); const mis=MIS[e.tr]; families('✗ '+(mis&&mis[0]===k&&mis[1]?mis[1]:FAM[k].no)+' נסו שוב.'); return; }
    rehome(k); }
  function reward(pts,coins){ const q=st(), s=S(); q.pts+=pts; s.coins+=coins; s.earned=(s.earned||0)+coins; A.hud&&A.hud(); A.sfx&&A.sfx.coin&&A.sfx.coin(); }
  function keep(){ const q=st(), e=fos()[AD.i], c=fcat(e); if (!e||!c) return; const nm=esc(e.nm), L=A.look(c);
    c.fs=0; c.kd=S().day|0; q.fo.splice(AD.i,1); q.kept=(q.kept|0)+1; reward(15,20); A.save();
    try{ const r=A.r8&&A.r8(); if (r&&r.ccClear) r.ccClear(); }catch(e){} A.cats&&A.cats(); A.sprDirty&&A.sprDirty();
    const tri=(A.TRAITS||{}), tn=L.traits.map(t=>tri[t]?tri[t].icon+' '+tri[t].m:'').filter(Boolean).join(' · ');
    const body=shell('rqMis','🏠 '+nm+' נשאר אצלכם');
    body.innerHTML=`<div class="rqEnd">${kfaceHTML(e,140)}<div class="card">🧡 <b>${nm}</b> הוא עכשיו חתול של הבית! הוא יגדל לאט לאט, ויישאר ${TRAITS[e.tr].n} כמו שהכרתם אותו${tn?`: ${tn}`:''}.</div>
      <div class="rqPts" style="justify-content:center"><span>🤝 +15 נקודות עזרה</span><span>+20 ${esc(A.CURRENCY||'כפונים')}</span></div>
      <div class="rqRule">🏡 לאמץ זה לכל החיים: אוכל, מים, ארגז נקי, משחק, ובדיקה אצל הווטרינרית פעם בשנה.</div>
      <button type="button" class="rqGo" data-h="1">🏠 לבית</button></div>`;
    paintFaces(body); body.querySelector('[data-h]').onclick=()=>{ closeAll(); try{ A.glideXY(c.x,c.y,c.z||0,2.6,0.26); }catch(e){} };
    const ci=c; setTimeout(()=>{ try{ A.say(ci,'😻',{force:true,meow:false}); }catch(e){} },900); AD=null; hud(); }
  function rehome(k){ const q=st(), s=S(), e=fos()[AD.i], c=fcat(e); if (!e||!c) return; const nm=esc(e.nm), f=FAM[k], tries=AD.tries;
    q.fo.splice(AD.i,1); q.al.push({nm:e.nm,co:e.co,wv:wvOf(e),tr:e.tr,fam:f.n,d:s.day|0}); if (q.al.length>30) q.al=q.al.slice(-30); q.adopt=(q.adopt|0)+1;
    dropCat(c.id); const coins=Math.max(15,30-5*tries); reward(20,coins); A.save();
    const body=shell('rqMis','🎓 '+nm+' מצא בית');
    body.innerHTML=`<div class="rqEnd">${kfaceHTML(e,140)}<div class="card">✓ ${f.i} <b>${esc(f.n)}</b>: ${f.ok}</div>
      <div class="card">🎓 ${nm} עבר לבית החדש שלו. הוא ברשימת <b>הבוגרים</b> שלכם בלוח הקריאות.</div>
      <div class="rqPts" style="justify-content:center"><span>🤝 +20 נקודות עזרה</span><span>+${coins} ${esc(A.CURRENCY||'כפונים')}</span></div>
      <button type="button" class="rqGo" data-b="board">📋 ללוח הקריאות</button><button type="button" class="rqGo gh" data-h="1" style="margin-top:7px">🏠 לבית</button></div>`;
    paintFaces(body); body.querySelector('[data-b]').onclick=()=>board(); body.querySelector('[data-h]').onclick=()=>closeAll(); AD=null; hud(); }
  function dropCat(id){ const s=S(); if (!s.cats[id]) return;
    try{ const r=A.r8&&A.r8(); if (r&&r.ringClose) r.ringClose(); }catch(e){} try{ if (A.selCat!=null){ A.closeSheet('catCard'); A.setSel(null); } }catch(e){}
    for (const c of s.cats) if (c.lk==null) c.lk=c.id<7?c.id:c.id%7;   // an old cat's look came from its id: write it down before the ids move
    const mp=x=>{ x=+x; return x<id?x:x>id?x-1:null; }, isN=v=>typeof v==='number'&&Number.isInteger(v);
    const mo=o=>{ if (!o||typeof o!=='object'||Array.isArray(o)) return o; const r={}; for (const k of Object.keys(o)){ if (!/^\d+$/.test(k)){ r[k]=o[k]; continue; } const m=mp(k); if (m!=null) r[m]=o[k]; } return r; };
    const ma=a=>Array.isArray(a)?a.filter(x=>!isN(x)||x!==id).map(x=>isN(x)?mp(x):x):a, mv=v=>isN(v)?mp(v):v;
    s.cats.splice(id,1); s.cats.forEach((c,i)=>{ c.id=i; }); if (Array.isArray(s.names)) s.names.splice(id,1);
    const V=s.vet; if (V) for (const k of ['fam','last','sulk']) if (V[k]) V[k]=mo(V[k]);
    const C=s.camp; if (C){ for (const k of ['du','tr','trT']) if (C[k]) C[k]=mo(C[k]); for (const k of ['met','vacd']) if (Array.isArray(C[k])) C[k]=ma(C[k]); for (const k of ['hide','sickId','sph','nightC','shy']) if (k in C) C[k]=mv(C[k]); }
    const E=s.ev; if (E){ for (const k of ['sick','st']) if (E[k]) E[k]=mo(E[k]); if (Array.isArray(E.fr)) E.fr=E.fr.filter(k=>!String(k).split('-').includes(String(id))).map(k=>String(k).split('-').map(x=>/^\d+$/.test(x)?String(mp(x)):x).join('-')); }
    if (s.lang) for (const k of Object.keys(s.lang)){ if (s.lang[k]===id) delete s.lang[k]; else s.lang[k]=mv(s.lang[k]); }
    const T=s.tw; if (T){ if (T.gr) T.gr=mo(T.gr); if (T.g && isN(T.g.id)){ const m=mp(T.g.id); if (m==null) T.g=null; else T.g.id=m; } }
    for (const e of fos()) e.id=mp(e.id);
    try{ const r=A.r8&&A.r8(); if (r&&r.ccClear) r.ccClear(); }catch(e){} A.catSpr&&A.catSpr(); A.cats&&A.cats(); A.sprDirty&&A.sprDirty(); }
  let acc=0;
  function tick(dt){ const s=S(); if (!s) return; acc+=dt; if (acc<1) return; acc=0; const F=fos(), T=gt(); let ch=false;
    for (const e of F){ if (!fcat(e)) continue; const dd=Math.floor(T-e.d0); if (dd>e.d){ const n=Object.keys(e.ok).length; if (!e.rdy && n===0) e.rec=Math.max(0,e.rec-4); e.d=dd; e.ok={}; ch=true; if (!e.rdy) A.toast(`🍼 יום חדש עם ${e.nm}: רשימת הטיפול מחכה`,2600); } }
    const q=st(); if (q.fw && !why() && !A.inScreen()){ const k=q.fw; q.fw=null; const c=admit(k,1); if (c&&typeof c==='object') A.toast(`🏠 ${k.nm} הגיע מרוני: מקום פנוי בבית`,2800); ch=true; }
    if (ch){ A.save(); if ($('rqFo')) panel(true); } hud(); }
  function mapDecor(el){ if (!open()) return; const m=el.querySelector('.cmap'); if (!m || m.querySelector('.rqPin')) return; const q=st();
    const b=document.createElement('button'); b.type='button'; b.className='rqPin'; b.dataset.rq='1';
    b.innerHTML=`<b>📋 לוח הקריאות</b>${q.best[CALL.id]?'':'<em>1</em>'}`; b.setAttribute('aria-label','לוח הקריאות של רוני'+(q.best[CALL.id]?'':': קריאה חדשה'));
    b.onclick=e=>{ e.stopPropagation(); el.remove(); board(); }; m.appendChild(b);
    try{ const M=m.getBoundingClientRect(); let lo=0, hi=M.height;
      for (const x of m.querySelectorAll('[data-p="esther"],[data-p="roni"],[data-p="maya"]')){ const r=x.getBoundingClientRect(); lo=Math.max(lo,r.bottom-M.top); }
      for (const x of m.querySelectorAll('[data-h="3"],[data-h="4"],[data-h="5"]')){ const r=x.getBoundingClientRect(); hi=Math.min(hi,r.top-M.top); }
      if (lo>0 && hi<M.height && hi>lo) b.style.top=((lo+hi)/2/M.height*100).toFixed(2)+'%'; }catch(e){} }
  function start(){ closeAll(); K=null; D=null; AD=null; for (const id of ['rqFo','rqFoB']){ const e=$(id); if (e) e.remove(); } if (S()){ st(); fsane(); hud(); } }
  return { start, board, mission, act, mapDecor, open, st, mood:()=>K?mood(K):null, kit:()=>K, closeAll, OPEN_LV, D:()=>D, phone, talk, home, friend, _t,
    tick, badge, card, wire, hud, panel, care, followUp, adoptDay, families, pickFam, fos, dropCat, FMAX, AD:()=>AD, FIT, why };
};
