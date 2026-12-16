"use strict";
window.CTVET=function(A){
  const S=()=>A.S, $=id=>document.getElementById(id), esc=A.esc;
  const ct=()=>window.__ct||{}, R8=()=>{ try{ return ct().r8&&ct().r8(); }catch(e){ return null; } }, CP=()=>{ try{ return ct().camp&&ct().camp(); }catch(e){ return null; } };
  const gt=()=>{ const s=S(); return s.day+s.time/24; };
  const nm=c=>A.catName(c), G=(c,m,f)=>A.look(c).g==='f'?f:m, has=(c,t)=>A.has(c,t);
  const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
  const CAT=A.CATALOG.carrier;
  Object.assign(CAT,{ cost:25, loc:'במנשא', desc:'דלת רשת וידית. משאירים אותו פתוח בחדר, והחתולים מתרגלים אליו' });
  { const G0=A.SHOP_GROUPS[0][1]; if (!G0.includes('carrier')) G0.splice(Math.max(0,G0.indexOf('box')+1),0,'carrier'); }
  const st=()=>{ const s=S(); if (!s.vet || typeof s.vet!=='object') s.vet={}; const v=s.vet; v.fam=v.fam||{}; v.last=v.last||{}; v.sulk=v.sulk||{}; return v; };
  const fam=c=>cl(st().fam[c.id]||0,0,100);
  const addFam=(c,n)=>{ const v=st(); v.fam[c.id]=+cl((v.fam[c.id]||0)+n,0,100).toFixed(2); };
  function trust(c){ const C=S().camp; if (C && C.tr && C.tr[c.id]!=null && has(c,'shy')) return cl(C.tr[c.id],0,100);
    const r=R8(); const lv=r&&r.lvOf?r.lvOf(c):3; return cl(22+lv*9,0,100); }
  const carriers=()=>S().furn.filter(f=>f.type==='carrier');
  const rl=(lx,ly,r)=>{ switch(r&3){ case 1: return [1-ly,lx]; case 2: return [1-lx,1-ly]; case 3: return [ly,1-lx]; default: return [lx,ly]; } };
  const at=(f,lx,ly)=>{ const q=rl(lx,ly,f.r|0); return [f.x+q[0],f.y+q[1]]; };
  const okFloor=(x,y)=>A.walk(Math.floor(x),Math.floor(y));
  let T=null;   // {cat, why, f, phase, inside, under, up, gone, stress, fails, method, busy, cb}
  const held=c=>!!(T && T.cat===c.id) || !!st().sulk[c.id];
  const away=c=>!!(T && T.cat===c.id && (T.inside||T.under));
  const packed=f=>{ try{ return A.carCat ? A.carCat(f) : null; }catch(e){ return null; } };
  function key(f){ if (!T || T.f!==f.id){ const p=packed(f); return p?'i:'+p.look:'o'; } if (T.gone) return 'g'; return (T.up?'u':'')+(T.inside?(T.shut?'i':'o'):(T.shut?'s':'o')); }
  function q(f,sl,c){ if (T && T.f===f.id) return 0; if (packed(f)) return 0; const F=fam(c)/100; return (0.95+0.9*F)*(has(c,'shy')?1.5:1)*(has(c,'sleepy')?1.2:1); }
  const SH='#e9e2d0', SHT='#f6f1e4', BASE='#4fa596', BASED='#3d8a7c', GR='#5b5a58';
  function art(g,f,d,x,y,X,Y,cx,cy){ const k=key(f);
    if (k==='g'){ A.footShadow(g,x+.2,y+.2,X-.2,Y-.15,0.06); return; }
    if (k[0]==='u'){   // stood on its end for the top-load: door facing up
      A.footShadow(g,x+.16,y+.24,X-.16,Y-.2,0.2);
      A.box(g,x+.2,y+.3,X-.2,Y-.26,0,.3,BASE,{top:BASED}); A.box(g,x+.2,y+.3,X-.2,Y-.26,.3,.66,SH,{top:SHT});
      A.box(g,x+.27,y+.37,X-.27,Y-.33,.66,.67,'#3b302a',{edge:false});
      for (let i=1;i<5;i++){ const xx=x+.27+(X-x-.54)*i/5; A.line3(g,[xx,y+.37,.675],[xx,Y-.33,.675],GR,Math.max(1,A.HW*.035)); }
      A.line3(g,[x+.2,cy,.5],[x+.08,cy,.5],GR,Math.max(1.2,A.HW*.06)); return; }
    A.footShadow(g,x+.1,y+.12,X-.1,Y-.06,0.2);
    A.box(g,x+.14,y+.14,X-.14,Y-.1,0,.2,BASE,{top:BASED});
    A.box(g,x+.15,y+.15,X-.15,Y-.11,.2,.4,SH,{top:SHT});
    for (const zz of [.25,.31]) A.faceQuad(g,1,0,[X-.149,y+.24],[X-.149,Y-.2],zz,zz+.025,'#cfc7b3');   // vents
    A.box(g,x+.4,y+.3,X-.4,Y-.3,.4,.43,BASED,{edge:false});                                            // handle base
    A.line3(g,[x+.38,cy,.42],[x+.42,cy,.54],BASED,Math.max(1.5,A.HW*.07)); A.line3(g,[x+.42,cy,.54],[X-.42,cy,.54],BASED,Math.max(1.5,A.HW*.07)); A.line3(g,[X-.42,cy,.54],[X-.38,cy,.42],BASED,Math.max(1.5,A.HW*.07));
    const fy=Y-.099, x0=x+.25, x1=X-.25, z0=.06, z1=.34;
    A.faceQuad(g,0,1,[x0-.03,fy],[x1+.03,fy],z0-.03,z1+.03,GR);   // door frame
    A.faceQuad(g,0,1,[x0,fy-.001],[x1,fy-.001],z0,z1,'#2e2622');  // the dark inside
    if (k.slice(0,2)==='i:') inFace(g,k.slice(2),cx,fy,x0,x1,z0,z1);
    else if (k.indexOf('i')>=0){ // a cat inside: two eyes in the dark
      for (const ox of [-.07,.07]){ const p=A.P(cx+ox,fy-.02,.2); g.fillStyle='#e8d36a'; g.beginPath(); g.ellipse(p[0],p[1],A.HW*.045,A.HW*.03,0,0,7); g.fill(); g.fillStyle='#222'; g.fillRect(p[0]-A.HW*.008,p[1]-A.HW*.028,A.HW*.016,A.HW*.056); } }
    const shut=k.indexOf('s')>=0 || k.indexOf('i')>=0;
    if (shut && k.slice(0,2)==='i:'){ for (let i=0;i<=4;i++){ const xx=x0+(x1-x0)*i/4; A.line3(g,[xx,fy+.003,z0],[xx,fy+.003,z1],'rgba(214,218,221,.85)',Math.max(1,A.HW*.02)); } }   // 0.9.2-alpha.7: a lighter grate so the packed cat shows
    else if (shut){ for (let i=0;i<=6;i++){ const xx=x0+(x1-x0)*i/6; A.line3(g,[xx,fy+.003,z0],[xx,fy+.003,z1],'#cfd3d6',Math.max(1,A.HW*.03)); }
      A.line3(g,[x0,fy+.003,(z0+z1)/2],[x1,fy+.003,(z0+z1)/2],'#cfd3d6',Math.max(1,A.HW*.03)); }
    else { // the door swung open against the side
      const pts=[A.P(x1+.03,fy,z0),A.P(x1+.03,fy+.3,z0),A.P(x1+.03,fy+.3,z1),A.P(x1+.03,fy,z1)]; A.fillPoly(g,pts,'rgba(207,211,214,.35)');
      for (let i=0;i<=4;i++){ const yy=fy+.3*i/4; A.line3(g,[x1+.03,yy,z0],[x1+.03,yy,z1],'#cfd3d6',Math.max(1,A.HW*.03)); } }
  }
  const COAT={ tux:['#26262b','#f4f1ec'], tortie:['#3b2a22','#d9893f'], smallgrey:['#a3a5ad'], tabby1:['#a77b4f','#6e4c2c'], sphynx:['#e9c4ab'], chubby:['#80858e'],
    longgrey:['#8f939c','#b9bcc3'], ginger:['#e0954a','#b86a2a'], black:['#1f1d22'], calico:['#f3ece2','#d9893f'], longmix:['#b49579','#e9dccb'], british:['#8e9aa8'],
    mainecoon:['#7a5a3e','#b48c62'], persian:['#efe6da'], calicom:['#f3ece2','#d9893f'], k_ginger:['#e0954a','#b86a2a'], k_grey:['#9a9ca3'], k_black:['#1f1d22'],
    k_white:['#f4f1ec'], k_tabby:['#9a7552','#6b4d31'] };
  function inFace(g,look,cx,fy,x0,x1,z0,z1){ const co=COAT[look]||['#b08a66'], H=A.HW, c0=A.P(cx,fy-.01,(z0+z1)/2-.02), r=H*.165;
    g.save(); const q=[A.P(x0,fy,z0),A.P(x1,fy,z0),A.P(x1,fy,z1),A.P(x0,fy,z1)]; g.beginPath(); q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); g.clip();
    { const gr=g.createRadialGradient(c0[0],c0[1],r*.3,c0[0],c0[1],r*2.2); gr.addColorStop(0,'#6b5646'); gr.addColorStop(1,'#2e2622'); g.fillStyle=gr; g.fillRect(c0[0]-r*3,c0[1]-r*3,r*6,r*6); }   // a blanket-lit inside, so a dark cat still reads
    g.fillStyle='#d8c9a8'; g.beginPath(); g.ellipse(c0[0],c0[1]+r*1.25,r*1.9,r*.55,0,0,7); g.fill();   // the blanket that smells of home
    g.fillStyle=co[0]; g.beginPath(); g.ellipse(c0[0],c0[1]+r*.95,r*1.25,r*.55,0,0,7); g.fill();   // the body, curled
    g.fillStyle=co[0]; for (const s of [-1,1]){ g.beginPath(); g.moveTo(c0[0]+s*r*.95,c0[1]-r*.25); g.lineTo(c0[0]+s*r*.72,c0[1]-r*1.35); g.lineTo(c0[0]+s*r*.18,c0[1]-r*.8); g.closePath(); g.fill(); }   // ears
    g.beginPath(); g.ellipse(c0[0],c0[1],r,r*.82,0,0,7); g.fill();
    if (look==='black'||look==='k_black'||look==='tux'){ g.strokeStyle='rgba(255,240,220,.35)'; g.lineWidth=Math.max(1,r*.07); g.beginPath(); g.ellipse(c0[0],c0[1],r,r*.82,0,0,7); g.stroke(); }   // rim light
    if (co[1]){ g.fillStyle=co[1]; if (look==='tux' || look==='longmix'){ g.beginPath(); g.ellipse(c0[0],c0[1]+r*.38,r*.5,r*.36,0,0,7); g.fill(); }   // white muzzle
      else if (look==='tortie' || look.indexOf('calico')===0){ g.beginPath(); g.ellipse(c0[0]+r*.45,c0[1]-r*.35,r*.42,r*.36,.5,0,7); g.fill(); if (look!=='tortie'){ g.fillStyle='#2b2b2b'; g.beginPath(); g.ellipse(c0[0]-r*.5,c0[1]-r*.4,r*.32,r*.28,-.4,0,7); g.fill(); } }
      else { g.strokeStyle=co[1]; g.lineWidth=Math.max(1,r*.12); for (const dx of [-.28,0,.28]){ g.beginPath(); g.moveTo(c0[0]+dx*r,c0[1]-r*.78); g.lineTo(c0[0]+dx*r*.8,c0[1]-r*.42); g.stroke(); } } }   // tabby stripes
    for (const s of [-1,1]){ const ex=c0[0]+s*r*.38, ey=c0[1]-r*.05; g.fillStyle=look==='black'||look==='k_black'?'#f0dc6a':'#c9e06a'; g.beginPath(); g.ellipse(ex,ey,r*.22,r*.19,0,0,7); g.fill(); g.fillStyle='#1d1712'; g.beginPath(); g.ellipse(ex,ey,r*.07,r*.16,0,0,7); g.fill(); g.fillStyle='#fff'; g.beginPath(); g.arc(ex+r*.07,ey-r*.07,r*.05,0,7); g.fill(); }
    g.fillStyle='#d9837f'; g.beginPath(); g.moveTo(c0[0]-r*.1,c0[1]+r*.22); g.lineTo(c0[0]+r*.1,c0[1]+r*.22); g.lineTo(c0[0],c0[1]+r*.34); g.closePath(); g.fill();
    g.restore(); }
  const M={
    treat:{ i:'🍗', n:'שביל חטיפים', h:'3 חטיפים עד הדלת' },
    towel:{ i:'🧣', n:'עטיפה במגבת', h:'"בוריטו" רך, להחזיק בעדינות' },
    top:{ i:'⬆️', n:'הכנסה מלמעלה', h:'מעמידים את המנשא, מורידים לאט' },
    wait:{ i:'⏳', n:'לחכות בשקט', h:'דלת פתוחה, בלי לחץ' } };
  function odds(c,m){ const F=fam(c)/100, Tr=trust(c)/100, s=T?T.stress:20, f=T?T.fails:0; let p;
    if (m==='treat') p=0.40+0.35*F+0.10*Tr+(has(c,'glutton')?0.25:0)+(has(c,'playful')?0.05:0)-(has(c,'shy')?0.10:0);
    else if (m==='towel') p=0.62+0.10*Tr+(has(c,'pampered')?0.10:0)-(has(c,'playful')?0.08:0)-(has(c,'climber')?0.05:0);
    else if (m==='top') p=0.66+0.06*Tr-(has(c,'climber')?0.10:0)-(has(c,'playful')?0.06:0)+(has(c,'sleepy')?0.06:0);
    else p=0.08+0.55*F+0.15*Tr+(has(c,'sleepy')?0.10:0)-(has(c,'shy')?0.05:0);
    if (m==='treat' && TW() && TW().treats()>0) p+=0.12;   // 0.8.8: real treats from the pet shop (the bag in the pantry)
    p*= (m==='treat'||m==='wait') ? (1-s/150) : (1-s/260);
    p+= 0.12*f;   // every honest try makes the next one a little easier
    return cl(p,0.06,0.95); }
  const word=p=>p>=0.7?['קל','ok']:p>=0.45?['סביר','mid']:['קשה','hard'];
  if (!$('vtCss')){ const sc=document.createElement('style'); sc.id='vtCss'; sc.textContent=`
#vtIn{position:fixed;inset-inline:0;bottom:0;z-index:64;background:#fffaf3;border-radius:22px 22px 0 0;box-shadow:0 -6px 24px rgba(60,35,15,.25);padding:12px 14px calc(env(safe-area-inset-bottom,0px) + 12px);max-width:560px;margin:0 auto;font-size:14px;color:#4a3426;direction:rtl}
#vtIn h3{display:flex;align-items:center;gap:8px;margin:0 0 6px;font-size:16px}#vtIn h3 canvas{width:40px;height:40px;flex:none}#vtIn h3 span{flex:1;min-width:0}
#vtIn .vtX{white-space:nowrap;flex:none;border:0;background:#f1e6d8;border-radius:12px;padding:5px 9px;font:inherit;font-size:12.5px;color:#7a5a44}
.vtM{display:flex;gap:8px;margin:4px 0 6px;font-size:11.5px}.vtM div{flex:1}.vtM i{display:block;height:6px;border-radius:4px;background:#efe4d4;overflow:hidden;margin-top:2px}.vtM i b{display:block;height:100%;border-radius:4px}
#vtMsg{min-height:38px;margin:2px 0 8px;font-size:13.5px;line-height:1.35}
.vtG{display:grid;grid-template-columns:1fr 1fr;gap:8px}.vtG button{border:2px solid #f0dcc6;background:#fff;border-radius:16px;padding:7px 8px;font:inherit;text-align:right;color:#4a3426;display:flex;gap:7px;align-items:center;line-height:1.2}
.vtG button>span{font-size:24px}.vtG button b{display:block;font-size:13.5px}.vtG button small{display:block;font-size:11px;color:#8a6c55}.vtG button em{font-style:normal;font-size:10.5px;font-weight:700;border-radius:8px;padding:0 5px;margin-top:2px;display:inline-block}
.vtG em.ok{background:#dff2d8;color:#3b7a2a}.vtG em.mid{background:#fdf0cf;color:#9a6a12}.vtG em.hard{background:#fde0d6;color:#a5452a}.vtG button:disabled{opacity:.45}
.vtRow{display:flex;gap:8px;align-items:center;justify-content:center;margin-top:8px}.vtRow button{border:0;border-radius:14px;padding:9px 14px;font:inherit;font-weight:700;background:#e8925a;color:#fff}.vtRow button.gh{background:#f1e6d8;color:#7a5a44}
.vtHold{width:96px;height:96px;border-radius:50%;border:0;font:inherit;font-weight:700;font-size:13px;color:#4a3426;background:conic-gradient(#e8925a calc(var(--p,0)*1%),#f1e6d8 0);display:grid;place-items:center;margin:4px auto;touch-action:none;user-select:none;-webkit-user-select:none}
.vtHold span{width:80px;height:80px;border-radius:50%;background:#fff;display:grid;place-items:center;line-height:1.2}
.vtTrack{position:relative;width:64px;height:150px;margin:2px auto;border-radius:32px;background:linear-gradient(#f1e6d8,#d6efe9);touch-action:none}.vtTrack b{position:absolute;left:4px;width:56px;height:56px;border-radius:50%;background:#fff;box-shadow:0 3px 8px rgba(60,35,15,.25);display:grid;place-items:center;font-size:28px;top:4px}
.vtTrack i{position:absolute;bottom:6px;left:0;right:0;text-align:center;font-style:normal;font-size:22px}
#vtMk{position:fixed;inset:0;pointer-events:none;z-index:63}#vtMk .mk{position:absolute;transform:translate(-50%,-50%);font-size:28px;pointer-events:auto;border:0;background:none;padding:6px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}
#vtMk .mk.off{opacity:.75;filter:grayscale(.5) drop-shadow(0 0 0 #fff);background:rgba(255,255,255,.55);border-radius:50%;outline:2px dashed #e8925a;outline-offset:-4px}#vtMk .mk.ping{animation:vtPing 1s infinite}#vtMk .tag{position:absolute;transform:translate(-50%,-100%);background:#fff;border-radius:10px;padding:2px 7px;font-size:12px;color:#4a3426;box-shadow:0 2px 6px rgba(60,35,15,.25);pointer-events:none;white-space:nowrap}
@keyframes vtPing{50%{transform:translate(-50%,-50%) scale(1.25)}}
#vtMap,#vtVet{position:fixed;inset:0;z-index:66;background:#fffaf3;display:flex;flex-direction:column;align-items:center;direction:rtl;color:#4a3426;overflow:auto}
#vtMap>*,#vtVet>*{flex:none}#vtMap h2,#vtVet h2{margin:calc(env(safe-area-inset-top,0px) + 14px) 0 4px;font-size:19px}#vtMap p.sub{margin:0 14px 10px;font-size:13px;text-align:center;color:#7a5a44}
#vtMap .mp{position:relative;width:min(94vw,520px);aspect-ratio:1/1.12;border-radius:20px;overflow:hidden;box-shadow:inset 0 0 0 2px #b9d39f;background:#cfe6b8}#vtMap svg{position:absolute;inset:0;width:100%;height:100%}
#vtMap .pl{position:absolute;transform:translate(-50%,-50%);background:#fff;border-radius:12px;padding:2px 6px;font-size:11px;text-align:center;box-shadow:0 2px 6px rgba(60,35,15,.2);line-height:1.15}#vtMap .pl span{display:block;font-size:20px}#vtMap .pl.sc{background:none;box-shadow:none;padding:0;width:28%}#vtMap .pl.sc svg{position:static;display:block;width:min(72px,100%);height:auto;margin:0 auto;filter:drop-shadow(0 2px 1.5px rgba(60,35,15,.3))}#vtMap .pl.sc b{display:inline-block;margin-top:-3px;background:#fff;border-radius:9px;padding:0 6px;box-shadow:0 1px 4px rgba(60,35,15,.25);white-space:nowrap}
#vtMap .tip{margin:12px 16px;padding:10px 12px;background:#f3efff;border-radius:14px;font-size:13.5px;max-width:520px}
#vtVet{background:linear-gradient(#e3f3ef 0,#e3f3ef 46%,#fffaf3 46%)}#vtVet .hd{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}#vtVet .chip{background:#fff;border-radius:10px;padding:2px 8px;font-size:12px;color:#3d8a7c;font-weight:700}
#vtVet .maya{display:flex;gap:10px;align-items:flex-start;width:min(94vw,520px);margin:6px 0}#vtVet .maya .ph{width:58px;height:58px;border-radius:50%;background:#fff;overflow:hidden;flex:none;display:grid;place-items:center;font-size:30px;box-shadow:0 2px 6px rgba(60,35,15,.2);position:relative}
#vtVet .maya .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}#vtVet .bub{flex:1;background:#fff;border-radius:16px 4px 16px 16px;padding:8px 11px;font-size:13.5px;line-height:1.38;box-shadow:0 2px 8px rgba(60,35,15,.12)}#vtVet .bub b{display:block;font-size:12px;color:#3d8a7c}
#vtVet .tab{position:relative;width:min(94vw,520px);height:200px;margin-top:4px}#vtVet .tab .tbl{position:absolute;left:6%;right:6%;bottom:18px;height:34px;background:#cfd8d6;border-radius:8px;box-shadow:0 10px 0 #a9b5b3}
#vtVet .tab .sc{position:absolute;left:50%;bottom:50px;transform:translateX(-50%);width:170px;height:16px;background:#8fa3a0;border-radius:6px}#vtVet .tab .lcd{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);background:#24302e;color:#7dffb0;font:700 15px/1 monospace;padding:4px 8px;border-radius:6px;min-width:70px;text-align:center;direction:ltr}
#vtVet .tab canvas{position:absolute;left:50%;bottom:56px;transform:translateX(-50%);width:128px;height:128px;border-radius:50%;border:4px solid #fff;box-shadow:0 4px 10px rgba(60,35,15,.18);background:#f6efe4}#vtVet .tab .fx{position:absolute;font-size:34px;left:50%;top:18px;transform:translateX(-50%);transition:opacity .25s;opacity:0}#vtVet .tab .fx.on{opacity:1;animation:vtBob .6s ease-in-out 2}
@keyframes vtBob{50%{transform:translate(-50%,8px) rotate(-8deg)}}
#vtVet .tools{display:flex;flex-wrap:wrap;gap:7px;justify-content:center;width:min(94vw,520px);margin:8px 0 4px}#vtVet .tools button{width:62px;border:2px solid #d6efe9;background:#fff;border-radius:16px;padding:5px 2px;font:inherit;font-size:11px;color:#4a3426;line-height:1.15}
#vtVet .tools button span{display:block;font-size:22px}#vtVet .tools button.done{border-color:#9fd38a;background:#effae9}#vtVet .tools button.nx{border-color:#e8925a;animation:vtPulse 1.4s infinite}@keyframes vtPulse{50%{box-shadow:0 0 0 5px rgba(232,146,90,.25)}}
#vtVet ul{list-style:none;margin:4px 0;padding:0;width:min(94vw,520px);font-size:13px}#vtVet li{background:#fff;border-radius:12px;padding:6px 10px;margin:4px 0;box-shadow:0 1px 4px rgba(60,35,15,.1)}#vtVet li small{display:block;color:#7a5a44;font-size:11.5px}
#vtVet .ft{position:sticky;bottom:0;width:100%;display:flex;gap:8px;justify-content:center;padding:10px 0 calc(env(safe-area-inset-bottom,0px) + 12px);background:linear-gradient(rgba(255,250,243,0),#fffaf3 30%)}
#vtVet .ft button{border:0;border-radius:14px;padding:10px 16px;font:inherit;font-weight:700;background:#e8925a;color:#fff}#vtVet .ft button.gh{background:#f1e6d8;color:#7a5a44}#vtVet .ft button:disabled{opacity:.45}
.vtCard b{display:block}.vtCard .bar{height:6px;border-radius:4px;background:#efe4d4;margin:4px 0;overflow:hidden}.vtCard .bar i{display:block;height:100%;background:#4fa596}`;
    document.head.appendChild(sc); }
  function faceCv(cv,c){ try{ const r=R8(); const lk=A.look(c).look; if (r && r.face && r.face(cv.getContext('2d'),lk,cv.width)!==false) return; const K=A.LOOK[lk], g=cv.getContext('2d'); g.clearRect(0,0,cv.width,cv.height); const s=cv.width/88; A.catHead(g,K,lk,44*s,52*s,26*s/(K.wide?1.12:1)/(K.fluffy?1.15:1),false,1.2,0,null); }catch(e){} }
  function frontPt(f,out){ for (const [lx,ly] of [[.5,1+out],[.5,-out],[1+out,.5],[-out,.5]]){ const p=at(f,lx,ly); if (okFloor(p[0],p[1])) return p; } return [f.x+.5,f.y+.5]; }
  function hideSpot(c){ // under the bed / sofa / armchair: the cat runs to its edge and slips under (or into a box)
    let best=null, bd=1e9;
    for (const f of S().furn){ if (!['bed','sofa','armchair','box','closet'].includes(f.type)) continue; const d=A.CD(f);
      for (let yy=f.y-1; yy<=f.y+d.h; yy++) for (let xx=f.x-1; xx<=f.x+d.w; xx++){ if (xx>=f.x&&xx<f.x+d.w&&yy>=f.y&&yy<f.y+d.h) continue; if (!A.walk(xx,yy)) continue;
        const ex=cl(xx+.5,f.x+.15,f.x+d.w-.15), ey=cl(yy+.5,f.y+.15,f.y+d.h-.15), dd0=Math.hypot(xx+.5-c.x,yy+.5-c.y), dd=dd0+(f.type==='bed'||f.type==='sofa'?-1:0)+(Math.random()*1.5)+(dd0>5?6:0);
        if (dd<bd && dd0>1){ bd=dd; best={x:xx+.5,y:yy+.5,ux:(ex+xx+.5)/2,uy:(ey+yy+.5)/2,f,n:{bed:'מתחת למיטה',sofa:'מתחת לספה',armchair:'מאחורי הכורסה',box:'בקופסה',closet:'ליד הארון'}[f.type]}; } } }
    if (!best){ const r=A.randFloor(); if (r) best={x:r[0],y:r[1],ux:r[0],uy:r[1],f:null,n:'בפינה'}; }
    return best; }
  function go(c,x,y,pace){ if (c.act) A.endAct(c,0); c.z=0; if (!A.startAct(c,{type:'floor',x,y,z:0,pace:pace||'brisk',vt:1})){ c.x=x; c.y=y; c.z=0; return false; } return true; }
  const arrived=(c,x,y)=>Math.hypot(c.x-x,c.y-y)<0.18 || (c.act && c.act.phase==='do') || !c.act;
  function mk(){ let el=$('vtMk'); if (!el){ el=document.createElement('div'); el.id='vtMk'; document.body.appendChild(el); } return el; }
  const MK=[];  // {el, x,y,z} world-anchored DOM
  function addMk(html,x,y,z,cls,tap){ const b=document.createElement(tap?'button':'div'); b.className=cls||'mk'; b.innerHTML=html; if (tap){ b.type='button'; b.onclick=e=>{ e.stopPropagation(); tap(b); }; } mk().appendChild(b); const m={el:b,x,y,z:z||0}; MK.push(m); place(m); return m; }
  function place(m){ try{ const p=ct().tileToClient(m.x,m.y,m.z); m.el.style.left=p[0]+'px'; m.el.style.top=p[1]+'px'; }catch(e){} }
  function clearMk(){ for (const m of MK) m.el.remove(); MK.length=0; }
  let raf=0; function loop(){ raf=0; if (!T && !MK.length) return; for (const m of MK){ if (m.c){ m.x=m.c.x; m.y=m.c.y; } place(m); } meters(); raf=requestAnimationFrame(loop); }
  function startLoop(){ if (!raf) raf=requestAnimationFrame(loop); }
  function panel(){ let el=$('vtIn'); if (el) el.remove(); const c=cat(); if (!c) return;
    el=document.createElement('div'); el.id='vtIn'; el.setAttribute('role','dialog'); el.setAttribute('aria-label','להכניס למנשא');
    el.innerHTML=`<h3><canvas width="80" height="80"></canvas><span>להכניס את ${esc(nm(c))} למנשא <small style="font-weight:400;color:#8a6c55">· ${esc(W(T.why).t)}</small></span><button type="button" class="vtX">לא עכשיו</button></h3>
      <div class="vtM"><div>😰 לחץ<i><b id="vtS" style="background:#e8925a"></b></i></div><div>🧳 מכיר את המנשא<i><b id="vtF" style="background:#4fa596"></b></i></div><div>💞 אמון<i><b id="vtT" style="background:#ec8fae"></b></i></div></div>
      <div id="vtMsg"></div><div id="vtBody"></div>`;
    document.body.appendChild(el); faceCv(el.querySelector('canvas'),c);
    el.querySelector('.vtX').onclick=()=>cancel();
    menu(); meters(); }
  function meters(){ const c=cat(); if (!c || !$('vtIn')) return; const s=$('vtS'), f=$('vtF'), t=$('vtT'); if (s) s.style.width=cl(T.stress,0,100)+'%'; if (f) f.style.width=fam(c)+'%'; if (t) t.style.width=trust(c)+'%'; }
  function msg(h){ const m=$('vtMsg'); if (m) m.innerHTML=h; }
  function body(h){ const b=$('vtBody'); if (b) b.innerHTML=h; return b; }
  function menu(note){ const c=cat(); if (!c || !$('vtIn')) return; T.busy=0;
    msg(note || (T.staged ? `${esc(nm(c))} ${G(c,'מסתכל','מסתכלת')} על המנשא. איך מכניסים?` : `${esc(nm(c))} ${G(c,'בא','באה')} לכיוון המנשא…`));
    const b=body(`<div class="vtG">${Object.keys(M).map(k=>{ const p=odds(c,k), w=word(p); return `<button type="button" data-m="${k}"><span>${M[k].i}</span><div><b>${M[k].n}</b><small>${M[k].h}</small><em class="${w[1]}">${w[0]}</em></div></button>`; }).join('')}</div>
      <div class="vtRow"><button type="button" class="gh" data-b="blink">😌 מצמוץ איטי</button></div>`);
    b.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>tryM(x.dataset.m));
    b.querySelector('[data-b]').onclick=()=>{ const now=performance.now(); if (now-(T.bt||0)<3500){ msg('לאט… מצמוץ אחד, ומחכים רגע.'); return; } T.bt=now; T.stress=Math.max(0,T.stress-15); A.say(c,'😌',{force:true,meow:false}); A.addHeart(c); menu(`😌 מצמצת לאט, ו${esc(nm(c))} ${G(c,'מצמץ','מצמצה')} בחזרה. הלחץ ירד.`); }; }
  const WHY={ sick:{t:'שפעת',cost:10}, vac:{t:'חיסון',cost:5}, duty:{t:'מעקב',cost:0}, check:{t:'בדיקה שגרתית',cost:10} };
  const DEST={}; const W=k=>WHY[k]||DEST[k]||{t:k,cost:0}; const TW=()=>{ try{ return ct().town&&ct().town(); }catch(e){ return null; } };
  const cat=()=>T?S().cats.find(x=>x.id===T.cat):null;
  function costOf(c,why){ if (DEST[why]){ const d=DEST[why]; return typeof d.cost==='function'?d.cost(c,T&&T.why===why?T:null):(d.cost||0); } if (why==='duty'){ const d=CP()&&CP().DUTY[CP().LK(c)]; return d&&d.cost||0; } return WHY[why].cost; }
  let FAST=false;   // tests: the whole trip resolves at once (the full UI is driven by tests/trip.cjs)
  function trip(c,why){ why=why||'check'; if (!c) return false;
    if (T){ A.toast((DEST[T.why]?'כבר בדרך עם ':'כבר בדרך למרפאה עם ')+nm(T.cat!=null?S().cats.find(x=>x.id===T.cat):c)); return false; }
    const cost=costOf(c,why); if (S().coins<cost){ A.toast('חסרים כפונים לביקור'); return false; }
    if (FAST){ finish(c,why); return true; }
    try{ const r=R8(); if (r && r.ringClose) r.ringClose(); }catch(e){}
    try{ A.closeSheet('catCard'); }catch(e){}
    for (const id of ['cpPanel','cpMap']){ const e=$(id); if (e) e.remove(); }
    let f=carriers().sort((a,b)=>Math.hypot(a.x-c.x,a.y-c.y)-Math.hypot(b.x-c.x,b.y-c.y))[0];
    if (!f){ f=ct().addItem('carrier',Math.floor(c.x),Math.floor(c.y)); if (!f){ A.toast('אין מקום פנוי למנשא בבית'); return false; } st().gift=1; A.sprDirty(); A.toast('🧳 ד״ר מאיה השאילה לכם מנשא. הוא נשאר אצלכם',2600); }
    for (const o of S().cats) if (o!==c && o.act && o.act.fid===f.id) A.endAct(o,0.3);
    const sk=S().ev&&S().ev.sick&&S().ev.sick[c.id];
    T={ s0:S(), cat:c.id, why, f:f.id, phase:'stage', inside:false, under:false, up:false, gone:false, shut:false, fails:0, staged:false, t0:performance.now(),
      stress:cl(14+(has(c,'shy')?20:0)+(sk?10:0)+(has(c,'pampered')?4:0)-(has(c,'sleepy')?5:0)+(st().sulk[c.id]?15:0),0,100) };
    delete st().sulk[c.id];
    let p=frontPt(f,1.9); if (Math.hypot(p[0]-f.x-.5,p[1]-f.y-.5)<1.5) p=frontPt(f,.9); T.sx=p[0]; T.sy=p[1]; go(c,p[0],p[1],'brisk');
    A.glideXY((p[0]+f.x+.5)/2,(p[1]+f.y+.5)/2,0,3.0,0.3); A.sprDirty();
    panel(); startLoop(); A.sfx&&A.sfx.click&&A.sfx.click(); return true; }
  function staged(){ const c=cat(); T.staged=true; const F=fam(c)/100;
    if (!T.selfTried){ T.selfTried=1; if (F>=0.45 && Math.random()<0.3*F+(has(c,'sleepy')?0.1:0)){ msg(`😺 רגע… ${esc(nm(c))} ${G(c,'נכנס','נכנסת')} ${G(c,'לבד','לבד')}!`); body(''); T.busy=1; setTimeout(()=>success('self'),700); return; } }
    menu(); }
  function tryM(m){ const c=cat(); if (!c || T.busy) return; if (!T.staged){ if (c.act) A.endAct(c,0); c.x=T.sx; c.y=T.sy; c.z=0; T.staged=true; T.selfTried=1; }   // no waiting: you bring the cat over yourself
    T.busy=1; T.method=m;
    if (T.under){ T.under=false; const p=[T.sx,T.sy]; clearMk(); go(c,p[0],p[1],'walk'); }
    if (m==='treat') treatTrail(c);
    else if (m==='towel') towel(c);
    else if (m==='top') topLoad(c);
    else waitQuiet(c); }
  function roll(c,m,qual){ const p=cl(odds(c,m)*(qual||1),0.04,0.97); return Math.random()<p; }
  function treatTrail(c){ const f=S().furn.find(x=>x.id===T.f), fp=frontPt(f,.35); let n=0;
    msg('מניחים 3 חטיפים בשביל עד הדלת: נוגעים בכל אחד 🍗');
    body(`<div class="vtRow"><button type="button" class="gh" data-b="back">חזרה</button></div>`).querySelector('[data-b]').onclick=()=>{ clearMk(); menu(); };
    const sx=T.under?T.sx:c.x, sy=T.under?T.sy:c.y;
    for (let i=0;i<3;i++){ const a=(i+0.6)/3.4, x=fp[0]+(sx-fp[0])*(1-a), y=fp[1]+(sy-fp[1])*(1-a);
      addMk('🍗',x,y,0,'mk off ping',b=>{ if (!b.classList.contains('off')) return; b.classList.remove('off','ping'); n++; A.sfx&&A.sfx.pop&&A.sfx.pop(); if (n===3){ setTimeout(()=>{ const ok=roll(c,'treat'); try{ TW()&&TW().useTreat(); }catch(e){} if (ok){ msg(`${esc(nm(c))} ${G(c,'אוכל','אוכלת')} חטיף אחרי חטיף… ונכנס פנימה!`); success('treat'); } else { clearMk(); fail(c,'treat'); } },350); } }); }
    startLoop(); }
  function towel(c){ msg('מגבת רכה: עוטפים לאט, הראש בחוץ. לוחצים ומחזיקים בעדינות.');
    const b=body(`<button type="button" class="vtHold" style="--p:0"><span>🧣<br>להחזיק</span></button><div class="vtRow"><button type="button" class="gh" data-b="back">חזרה</button></div>`);
    b.querySelector('[data-b]').onclick=()=>{ clearMk(); menu(); };
    const h=b.querySelector('.vtHold'); let t0=0, tm=0, tw=null, done=false;
    const stop=()=>{ cancelAnimationFrame(tm); tm=0; if (done) return; const d=(performance.now()-t0)/1000; if (t0 && d<1.3){ h.style.setProperty('--p',0); if (tw){ tw.el.remove(); MK.splice(MK.indexOf(tw),1); tw=null; } msg('מהר מדי, הוא מרגיש את זה. שוב, לאט ובעדינות 🧣'); } t0=0; };
    h.onpointerdown=e=>{ e.preventDefault(); if (done) return; t0=performance.now(); if (!tw){ tw=addMk('🧣',c.x,c.y,0.35,'mk'); tw.c=c; startLoop(); }
      const step=()=>{ const d=(performance.now()-t0)/1000, p=cl(d/1.6*100,0,100); h.style.setProperty('--p',p); if (tw) tw.el.style.fontSize=(22+p*0.16)+'px';
        if (p>=100){ done=true; const q=1+(Math.random()*0.1); const ok=roll(c,'towel',q); if (ok){ msg(`בוריטו! ${esc(nm(c))} עטוף ורגוע, ונכנס למנשא בעדינות.`); success('towel'); } else { if (tw){ tw.el.textContent='💨'; } setTimeout(()=>clearMk(),600); fail(c,'towel'); } return; }
        tm=requestAnimationFrame(step); }; tm=requestAnimationFrame(step); };
    h.onpointerup=h.onpointercancel=h.onpointerleave=stop; }
  function topLoad(c){ T.up=true; A.sprDirty(); msg('מעמידים את המנשא על הקצה, הדלת למעלה. גוררים את החתול למטה, לאט לאט ⬇️');
    const b=body(`<div class="vtTrack"><b>🐱</b><i>🧳</i></div><div class="vtRow"><button type="button" class="gh" data-b="back">חזרה</button></div>`);
    b.querySelector('[data-b]').onclick=()=>{ T.up=false; A.sprDirty(); menu(); };
    const tr=b.querySelector('.vtTrack'), k=tr.querySelector('b'); let y0=null, t0=0, done=false; const H=150-60;
    tr.onpointerdown=e=>{ if (done) return; e.preventDefault(); try{ tr.setPointerCapture(e.pointerId); }catch(_){} y0=e.clientY-(parseFloat(k.style.top)||4); t0=performance.now(); };
    tr.onpointermove=e=>{ if (y0==null||done) return; const yy=cl(e.clientY-y0,4,H); k.style.top=yy+'px'; const a=(yy-4)/(H-4); c.z=0.9*(1-a)+0.1; if (a>=0.98){ done=true; y0=null; const d=(performance.now()-t0)/1000, q=d>=1.0?1.1:d>=0.55?0.92:0.62;
        if (d<0.55) msg('מהר מדי! כפות על השוליים…'); const ok=roll(c,'top',q); setTimeout(()=>{ if (ok){ msg(`${esc(nm(c))} ${G(c,'החליק','החליקה')} פנימה, והמנשא חוזר לעמוד ישר בעדינות.`); T.up=false; success('top'); } else { T.up=false; c.z=0; A.sprDirty(); fail(c,'top'); } },300); } };
    tr.onpointerup=tr.onpointercancel=()=>{ if (!done){ y0=null; k.style.top='4px'; c.z=0; } };
    const f=S().furn.find(x=>x.id===T.f), p=frontPt(f,.45); if (c.act) A.endAct(c,0); c.x=p[0]; c.y=p[1]; }
  function waitQuiet(c){ const f=S().furn.find(x=>x.id===T.f), p=frontPt(f,.4); let n=3; msg('יושבים בשקט, לא מסתכלים ישר. הדלת פתוחה… ⏳');
    body(`<div class="vtRow" style="font-size:28px" id="vtW">⏳ 3</div>`); go(c,p[0],p[1],'walk'); T.stress=Math.max(0,T.stress-8);
    const iv=setInterval(()=>{ if (!T){ clearInterval(iv); return; } n--; const w=$('vtW'); if (w) w.textContent=n>0?'⏳ '+n:'👀'; if (n>0) return; clearInterval(iv);
      if (roll(c,'wait')){ const nap=has(c,'sleepy')||fam(c)>60; msg(`😺 ${esc(nm(c))} ${G(c,'הריח','הריחה')}, ${G(c,'נכנס','נכנסה')} לבד${nap?' והתכרבל'+G(c,'','ה')+' לשנ״צ':''}. סוגרים בשקט.`); success('wait'); }
      else { msg(`${esc(nm(c))} ${G(c,'הריח','הריחה')} את הדלת, ${G(c,'הסתובב','הסתובבה')} ו${G(c,'התיישב','התיישבה')} ליד. לא נורא, הלחץ אפילו ירד.`); T.fails++; setTimeout(()=>menu(`${esc(nm(c))} ${G(c,'הריח','הריחה')} ו${G(c,'הלך','הלכה')}. אפשר לחכות שוב או לנסות דרך אחרת.`),1400); } },900); }
  function success(m){ const c=cat(); if (!c) return; T.busy=1; const f=S().furn.find(x=>x.id===T.f); T.method=m;
    const inn=()=>{ T.inside=true; T.shut=true; T.up=false; c.z=0; clearMk(); A.sprDirty(); A.sfx&&A.sfx.thud&&A.sfx.thud(); A.sfx&&A.sfx.meow&&setTimeout(()=>A.sfx.meow(c),300);
      addFam(c,6); T.phase='in';
      msg(`✔ ${esc(nm(c))} במנשא. הדלת נסגרה בעדינות. מכסים בשמיכה שמריחה מהבית.`);
      body(`<div class="vtRow"><button type="button" data-b="go">${DEST[T.why]?esc(DEST[T.why].go):'🗺️ יוצאים לד״ר מאיה'}</button></div>`).querySelector('[data-b]').onclick=()=>ride(false); };
    if (m==='towel'||m==='top'){ // carried in: a short glide into the carrier
      const x0=c.x,y0=c.y,z0=c.z||0, t0=performance.now(); if (c.act) A.endAct(c,0);
      const step=()=>{ const a=cl((performance.now()-t0)/700,0,1); c.x=x0+(f.x+.5-x0)*a; c.y=y0+(f.y+.5-y0)*a; c.z=z0*(1-a); if (a<1) requestAnimationFrame(step); else inn(); }; requestAnimationFrame(step); return; }
    go(c,f.x+.5,f.y+.5,'walk'); T.wantIn=1; T.onIn=inn; }
  function fail(c,m){ T.fails++; T.stress=cl(T.stress+22,0,100); const sp=hideSpot(c); T.busy=1; A.sfx&&A.sfx.hiss&&A.sfx.hiss(c);
    msg(`💨 ${esc(nm(c))} ${G(c,'התפתל','התפתלה')} ו${G(c,'ברח','ברחה')} ${sp?esc(sp.n):''}. לא רודפים. נושמים, ואז מנסים שוב או בדרך אחרת.`);
    body('');
    if (sp){ T.hide=sp; if (c.act) A.endAct(c,0); A.startAct(c,{type:'floor',x:sp.x,y:sp.y,z:0,pace:'run',vt:1}) || (c.x=sp.x, c.y=sp.y); }
    setTimeout(()=>{ if (!T) return; const k=cat(); if (T.hide && k){ T.under=true; addMk('👀',T.hide.ux,T.hide.uy,0.12,'mk'); addMk(`${esc(nm(k))} ${esc(T.hide.n)}`,T.hide.ux,T.hide.uy,0.55,'tag'); startLoop(); } T.busy=0; menu(`🙈 ${esc(nm(c))} ${T.hide?esc(T.hide.n):''}. עוד ניסיון, או מצמוץ איטי שיירגע קודם.`); },1600); }
  function cancel(){ const c=cat(); clearMk(); const el=$('vtIn'); if (el) el.remove(); if (c){ c.z=0; if (c.act) A.endAct(c,0.5); } T=null; A.sprDirty(); A.toast('🧳 בפעם אחרת. המנשא נשאר פתוח בחדר'); }
  const HPOS=[[20,86],[44,76],[68,86],[84,62],[62,40],[30,26]], CLIN=[86,26];
  function ride(back){ const c=cat(); if (!c) return; T.phase=back?'back':'map'; const iv=$('vtIn'); if (iv) iv.remove(); T.gone=true; A.sprDirty();
    const M=window.CTSCN||null, D=DEST[T.why]||null, DP=(M&&M.PL[D?T.why:'maya'])||(D?D.pos:CLIN), H=(M?M.HP:HPOS)[cl(S().home|0,0,5)], h=[H[0],H[1]*1.12], v=[DP[0],DP[1]*1.12];
    const mid=[(h[0]+v[0])/2-8,(h[1]+v[1])/2+10], d=`M${h[0]} ${h[1]} Q ${mid[0]} ${mid[1]} ${v[0]} ${v[1]}`;
    let el=$('vtMap'); if (el) el.remove(); el=document.createElement('div'); el.id='vtMap'; el.setAttribute('role','dialog');
    el.innerHTML=`<h2>${back?'🏠 חוזרים הביתה':D?'🗺️ בדרך '+esc(D.to||'ל'+D.n):'🗺️ בדרך לד״ר מאיה'}</h2><p class="sub">${esc(nm(c))} במנשא, מכוסה בשמיכה. נוסעים לאט, בלי מוזיקה רועשת.</p>
      <div class="mp"><svg viewBox="0 0 100 112" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="112" fill="#d7ebc2"/>
      ${M?`<g transform="scale(1 1.12)">${M.roads}</g>`:`<path d="M0 78 C25 74 35 56 52 58 S80 78 100 52" stroke="#c9c2b4" stroke-width="7" fill="none"/><path d="M50 0 C52 34 60 45 58 112" stroke="#c9c2b4" stroke-width="6" fill="none"/>
      <ellipse cx="14" cy="43" rx="13" ry="11" fill="#a9d38b"/><circle cx="8" cy="38" r="3" fill="#7fb866"/><circle cx="19" cy="47" r="3.4" fill="#7fb866"/>`}
      <path id="vtRt" d="${d}" stroke="#e8925a" stroke-width="1.6" stroke-dasharray="2.6 2" fill="none" stroke-linecap="round"/>
      <g id="vtCar"><rect x="-5" y="-3.6" width="10" height="7.2" rx="2" fill="#f6f1e4" stroke="#3d8a7c" stroke-width=".8"/><rect x="-5" y="1" width="10" height="2.6" rx="1" fill="#4fa596"/><rect x="-2.6" y="-2" width="4.6" height="3.6" rx=".6" fill="#2e2622"/><circle cx="-1.2" cy="-.4" r=".45" fill="#e8d36a"/><circle cx=".7" cy="-.4" r=".45" fill="#e8d36a"/><path d="M-2.6 -2v3.6M-1.1 -2v3.6M.4 -2v3.6M1.9 -2v3.6" stroke="#cfd3d6" stroke-width=".35"/><path d="M-2.2 -3.6q2.2 -2.6 4.4 0" stroke="#3d8a7c" stroke-width=".8" fill="none"/></g></svg>
      ${M?[['h'+cl(S().home|0,0,5),'הבית',h[0],h[1]/1.12],[D?T.why:'maya',D?D.n:'המרפאה של מאיה',v[0],v[1]/1.12],['shop','החנות',M.PL.shop[0],M.PL.shop[1]],['park','הגינה',M.PL.park[0],M.PL.park[1]]].map(([k,n,x,y])=>`<div class="pl sc" style="left:${x}%;top:${y}%">${M.svg(k)}<b>${esc(n)}</b></div>`).join('')   // 0.8.9: the same drawn scenes as the city map (camp.js)
      :`<div class="pl" style="left:${h[0]}%;top:${h[1]/1.12}%"><span>🏠</span>הבית</div><div class="pl" style="left:${v[0]}%;top:${v[1]/1.12}%"><span>${D?D.ic:'🏥'}</span>${D?esc(D.n):'המרפאה של מאיה'}</div>
      <div class="pl" style="left:64%;top:15%"><span>🛒</span>החנות</div><div class="pl" style="left:14%;top:40%"><span>🌳</span>הגינה</div>`}<div class="pl" id="vtMeow" style="opacity:0;transition:opacity .3s">מיאו?</div></div>
      <div class="tip">${back?(D&&D.tipBack?esc(D.tipBack):'בבית: פותחים את הדלת ונותנים לצאת לבד. בלי למשוך. חתול שחזר מהווטרינר מריח אחרת, אז כדאי שקט לכמה שעות.'):(D&&D.tipGo?esc(D.tipGo):'בדרך: המנשא על המושב, חגורה סביבו, יד ליד הרשת וקול רגוע. לא פותחים את הדלת עד שמגיעים.')}</div>`;
    document.body.appendChild(el);
    const rt=el.querySelector('#vtRt'), car=el.querySelector('#vtCar'), mw=el.querySelector('#vtMeow'), L=rt.getTotalLength(), dur=back?2600:3400, t0=performance.now();
    const step=()=>{ if (!el.isConnected) return; let a=cl((performance.now()-t0)/dur,0,1); a=a<.5?2*a*a:1-Math.pow(-2*a+2,2)/2; const pt=rt.getPointAtLength((back?1-a:a)*L);
      car.setAttribute('transform',`translate(${pt.x} ${pt.y}) rotate(${Math.sin(performance.now()/90)*3})`);
      if (a>.35 && a<.6){ mw.style.opacity=1; mw.style.left=pt.x+'%'; mw.style.top=(pt.y/1.12-7)+'%'; } else mw.style.opacity=0;
      if (a<1) requestAnimationFrame(step); else setTimeout(()=>{ if (!el.isConnected) return; el.remove(); if (back) home(); else arrive(); },500); };
    requestAnimationFrame(step); T.skip=()=>{ el.remove(); if (back) home(); else arrive(); }; }
  function arrive(){ const D=DEST[T.why]; if (!D){ clinic(); return; } const c=cat(); if (!c) return; T.phase='place'; try{ D.screen(c,T,{ home:()=>ride(true), cl, esc, nm, G }); }catch(e){ console.warn(e); ride(true); } }
  function steps(c){ const why=T.why, sk=S().ev&&S().ev.sick&&S().ev.sick[c.id], lk=A.look(c).look, r=R8();
    const kg=r&&r.kgOf?r.kgOf(c):4.2, chub=r&&r.chubby?r.chubby(c):false, mc=lk==='mainecoon', cm=lk==='calicom';
    const L=[
      ['w','⚖️','משקל',()=>[`${kg.toFixed(1)} ק״ג`, chub?'קצת מעל המשקל. מנות מדודות ומשחק יומי, בלי דיאטת בזק.':'משקל תקין. שוקלים בכל ביקור: ירידה במשקל היא סימן ראשון שמשהו לא בסדר.']],
      ['e','👁️','עיניים',()=>[sk?'קצת דומעות':'נקיות וצלולות', sk?'מתאים לשפעת חתולים. מנגבים בעדינות עם צמר גפן לח, כל עין בנפרד.':'עין צלולה בלי הפרשות. עין עצומה למחצה או דומעת? שווה לבדוק.']],
      ['a','👂','אוזניים',()=>['נקיות', 'בלי גירוד ובלי הפרשות כהות. לא מכניסים מקלון לעומק האוזן.']],
      ['t','🦷','שיניים',()=>[A.look(c).age>8?'קצת אבנית':'שיניים יפות', 'חתולים מסתירים כאב שיניים. מסתכלים פעם בכמה זמן, ובדיקה פעם בשנה.']],
      ['h','❤️','לב וריאות',()=>[mc||cm?'סדיר. בדקנו במיוחד':'סדיר, נשימה שקטה', mc?'מיין קון נוטים למחלת לב (HCM), אז מקשיבים טוב בכל ביקור.':cm?'לקליקו זכר יש מעקב קבוע. הכל נשמע טוב.':'לב של חתול דופק בערך 140–200 פעמים בדקה. נשימה מהירה במנוחה, באים לבדוק.']] ];
    if (sk) L.push(['f','🌡️','חום',()=>['39.4°: חום קל','חום רגיל של חתול הוא 38–39°. מים קרובים, מקום שקט וחם.']]);
    if (why==='vac') L.push(['v','💉','חיסון',()=>['חיסון משולב','נגד הרפס, קליצי ופנלויקופניה. אחרי חיסון מותר להיות קצת עייף יום אחד.']]);
    else if (sk) L.push(['m','💊','טיפול',()=>['שפעת חתולים קלה','בידוד, מים, ומנוחה. אם לא אוכל יומיים או נושם בכבדות, חוזרים מיד.']]);
    return L; }
  function clinic(){ const c=cat(); if (!c) return; T.phase='vet'; const L=steps(c), done={};
    let el=$('vtVet'); if (el) el.remove(); el=document.createElement('div'); el.id='vtVet'; el.setAttribute('role','dialog'); el.setAttribute('aria-label','בדיקה אצל ד״ר מאיה');
    const why=WHY[T.why].t+(T.why==='duty'&&CP()&&CP().DUTY[CP().LK(c)]?': '+CP().DUTY[CP().LK(c)].n:'');
    el.innerHTML=`<h2>🏥 המרפאה של ד״ר מאיה</h2><div class="hd"><span class="chip">${esc(nm(c))}</span><span class="chip">${esc(why)}</span></div>
      <div class="maya"><span class="ph">👩‍⚕️<img src="por/maya.webp?v=0700" alt="" onerror="this.remove()"></span><div class="bub"><b>ד״ר מאיה</b><span id="vtSay">שלום ${esc(nm(c))}… ${G(c,'בוא','בואי')}, פותחים את המנשא לאט. ${G(c,'הוא','היא')} ${G(c,'יצא','תצא')} כשיהיה ${G(c,'מוכן','מוכנה')}. נתחיל?</span></div></div>
      <div class="tab"><span class="fx" id="vtFx"></span><canvas width="176" height="176"></canvas><span class="sc"></span><span class="tbl"></span><span class="lcd" id="vtLcd">-- kg</span></div>
      <div class="tools">${L.map(s=>`<button type="button" data-s="${s[0]}"><span>${s[1]}</span>${s[2]}</button>`).join('')}</div>
      <ul id="vtRes"></ul>
      <div class="ft"><button type="button" class="gh" id="vtAll">⏩ בדיקה מהירה</button><button type="button" id="vtHome" disabled>🧳 הביתה${costOf(c,T.why)?` (${costOf(c,T.why)} כפונים)`:''}</button></div>`;
    document.body.appendChild(el); faceCv(el.querySelector('canvas'),c);
    const nx=()=>{ const n=L.find(s=>!done[s[0]]); el.querySelectorAll('.tools button').forEach(b=>b.classList.toggle('nx',!!n && b.dataset.s===n[0])); $('vtHome').disabled=!!n; if (!n) $('vtSay').textContent=`${G(c,'הוא','היא')} ${G(c,'בריא','בריאה')} ו${G(c,'אמיץ','אמיצה')}. ${T.why==='sick'?'מנוחה ובידוד, ותוך יום '+G(c,'הוא','היא')+' '+G(c,'יחזור','תחזור')+' לעצמ'+G(c,'ו','ה')+'.':'נתראה בביקור הבא.'} ועכשיו הביתה, ${G(c,'הוא','היא')} ${G(c,'הרוויח','הרוויחה')} חטיף.`; };
    const doS=k=>{ if (done[k]) return; const s=L.find(x=>x[0]===k); if (!s) return; done[k]=1; const [res,tip]=s[3]();
      const fx=$('vtFx'); fx.textContent={w:'⚖️',e:'🔦',a:'🔦',t:'🪥',h:'🩺',f:'🌡️',v:'💉',m:'💊'}[k]||s[1]; fx.classList.remove('on'); void fx.offsetWidth; fx.classList.add('on');
      if (k==='w') $('vtLcd').textContent=res.replace(' ק״ג',' kg');
      $('vtSay').textContent=`${s[2]}: ${res}. ${tip}`;
      const li=document.createElement('li'); li.innerHTML=`${s[1]} <b>${esc(s[2])}:</b> ${esc(res)}<small>${esc(tip)}</small>`; $('vtRes').prepend(li);
      el.querySelector(`[data-s="${k}"]`).classList.add('done'); A.sfx&&A.sfx.tick&&A.sfx.tick(); nx(); };
    el.querySelectorAll('.tools button').forEach(b=>b.onclick=()=>doS(b.dataset.s));
    $('vtAll').onclick=()=>{ let i=0; const rest=L.filter(s=>!done[s[0]]); const iv=setInterval(()=>{ if (!el.isConnected||i>=rest.length){ clearInterval(iv); return; } doS(rest[i++][0]); },450); };
    $('vtHome').onclick=()=>{ el.remove(); ride(true); };
    T.doS=doS; T.steps=L; nx(); }
  function home(){ const c=cat(); if (!c) return; const f=S().furn.find(x=>x.id===T.f); T.phase='out'; T.gone=false; T.inside=true; T.shut=false; A.sprDirty();
    c.x=f.x+.5; c.y=f.y+.5; c.z=0; A.glideXY(f.x+.5,f.y+.5,0,2.8,0.42);
    const why=T.why; finish(c,why,true);
    setTimeout(()=>{ if (!T) return; T.inside=false; A.sprDirty(); const p=frontPt(f,1.1); go(c,p[0],p[1],'walk'); T.wantOut=1; },700); }
  function out(){ const c=cat(); const stress=T.stress, why=T.why, add=T.sulkAdd||0; T=null; clearMk(); A.sprDirty(); if (!c) return;
    const p=0.2+(has(c,'shy')?0.35:0)+stress/200-fam(c)/400+(why==='vac'?0.1:0)+add;
    if (Math.random()<p){ st().sulk[c.id]=gt()+0.09; const sp=hideSpot(c); if (sp) A.startAct(c,{type:'floor',x:sp.x,y:sp.y,z:0,pace:'brisk',vt:1});
      A.toast(`😾 ${nm(c)} ${G(c,'קצת נעלב','קצת נעלבה')} ${sp?sp.n.replace('מתחת ל','ליד ה').replace('ליד הה','ליד ה'):''}. מצמוץ איטי בעיגול ${G(c,'שלו','שלה')} יעזור`,3600); }
    else { A.addHeart(c); A.toast(`😺 ${nm(c)} ${G(c,'יצא','יצאה')} מהמנשא ${G(c,'והלך','והלכה')} לרחרח את הבית`,2600); A.endAct(c,0.4); }
    A.save(); }
  function finish(c,why,quiet){ const s=S(), C=s.camp, E=s.ev||{}, P=CP(), v=st(); const cost=costOf(c,why); s.coins=Math.max(0,s.coins-cost);
    if (DEST[why]){ try{ DEST[why].fin(c,T&&T.why===why?T:null,cost); }catch(e){ console.warn(e); } A.save(); A.hud(); return; }   // 0.8.8: the groomer (town.js)
    v.last[c.id]=gt(); v.n=(v.n||0)+1;
    try{ const r=R8(); if (r && r.xp) r.xp(c,1); }catch(e){}
    if (why==='sick'){ const k=E.sick&&E.sick[c.id]; if (k){ k.vet=1; if (!k.iso) k.iso=gt(); } P&&P.log&&P.log('🩺',`${nm(c)} ${G(c,'נבדק','נבדקה')} אצל ד״ר מאיה`); if (P&&P.say) P.say([['maya','נבדק. זו שפעת חתולים קלה: בידוד, מים, ומנוחה. אחרי יום הוא יחזור לעצמו.','maya-04']]); }
    else if (why==='vac' && C){ C.vacd=C.vacd||[]; if (!C.vacd.includes(c.id)) C.vacd.push(c.id); const left=s.cats.filter(k=>!C.vacd.includes(k.id));   // 0.9.2-alpha.2: the kitten in rehab is in the round too (its first kitten vaccine, at the clinic)
      if (c.fs){ try{ const RS=A.rescue&&A.rescue(), fe=RS&&RS.fos().find(o=>o.id===c.id); if (fe) fe.vx=1; }catch(e){} if (P&&P.say&&left.length) P.say([['maya',`${nm(c)} בשיקום, אז ${G(c,'הוא','היא')} ${G(c,'קיבל','קיבלה')} חיסון ראשון של גורים ובדיקה עדינה. חיסון נותנת רק וטרינרית, כאן במרפאה.`]]); }
      if (!left.length){ C.vac=gt(); C.vacDue=gt()+3; P&&P.log&&P.log('💉','חיסונים לכולם · חיסון חוזר בעוד 3 ימים'); if (P&&P.say) P.say([['maya','חיסון משולב לכולם. החיסון החוזר ביומן שלכם, אל תפספסו.','maya-03']]); }
      else if (!FAST && P && P.popup){ const nx=left[0]; P.popup({i:'💉',t:`${vacN()}/${s.cats.length} מחוסנים`,x:`עכשיו ${nm(nx)}${nx.fs?' (בשיקום: חיסון ראשון של גורים)':''}. ${G(nx,'הוא','היא')} ${G(nx,'מחכה','מחכה')} ליד המנשא… או ${G(nx,'מתחבא','מתחבאת')}.`,b:[['🧳 להכניס את '+nm(nx),()=>{ const w=()=>{ if (T) setTimeout(w,400); else trip(nx,'vac'); }; setTimeout(w,600); }],['אחר כך']]}); } }
    else if (why==='duty' && C && P){ const d=P.DUTY[P.LK(c)]; C.du=C.du||{}; C.du[c.id]=gt(); A.addHeart(c); if (d) A.toast(`${d.i} ${d.n}: בוצע`); if (P.LK(c)==='mainecoon' && P.say) P.say([['maya','מיין קון בריא. רק שומרים על הלב: בדיקה אצלי כל כמה זמן. והעץ הזה? מושלם לו.','maya-08']]); }
    else { A.addHeart(c); A.toast(`🩺 ${nm(c)}: ${G(c,'בריא','בריאה')} לגמרי. ביקור הבא בעוד כמה שבועות`,2800); }
    A.save(); A.hud(); }
  let acc=0;
  function tick(dt){ const s=S(); if (!s) return; if (T && T.s0!==s){ T=null; clearMk(); for (const id of ['vtIn','vtMap','vtVet']){ const e=$(id); if (e) e.remove(); } }   // another game was opened mid-trip: drop the scene (nothing was charged)
    const v=st(), C=s.camp;
    if (!v.gift){ if (carriers().length) v.gift=1; else if (C && (C.lv||0)>=3 && C.intro){ const c0=s.cats[0]; const f=ct().addItem&&ct().addItem('carrier',c0?Math.floor(c0.x):null,c0?Math.floor(c0.y):null); if (f){ v.gift=1; A.sprDirty(); const P=CP(); if (P&&P.popup) P.popup({i:'🧳',t:'מתנה מד״ר מאיה: מנשא',x:'ד״ר מאיה: "משאירים אותו פתוח בחדר, עם שמיכה וחטיף. ככה הוא הופך למקום מוכר ולא למקום מפחיד, וביום הביקור זה הולך הרבה יותר קל."',b:[['🧳 תודה!']]}); } } }
    acc+=dt; if (acc>=1){ const d=acc; acc=0; const cs=carriers();
      if (cs.length) for (const c of s.cats){ if (T && T.cat===c.id) continue; const a=c.act;
        if (a && a.phase==='do' && cs.some(f=>f.id===a.fid)) addFam(c,0.35*d);                     // napping in it: the carrier is theirs now
        else if (cs.some(f=>A.roomAt(f.x,f.y)===A.roomAt(Math.floor(c.x),Math.floor(c.y)))) addFam(c,0.006*d); }   // it just stands in the room, open
      for (const id in v.sulk){ if (gt()>v.sulk[id]) { delete v.sulk[id]; const c=s.cats.find(k=>k.id==id); if (c && c.act && c.act.vt) A.endAct(c,0.5); } } }
    if (!T) return; const c=cat(); if (!c){ T=null; return; }
    if (T.phase==='stage' && !T.staged){ if (arrived(c,T.sx,T.sy) || performance.now()-T.t0>4500){ if (!arrived(c,T.sx,T.sy)){ if (c.act) A.endAct(c,0); c.x=T.sx; c.y=T.sy; } staged(); } }
    if (T.wantIn){ const f=s.furn.find(x=>x.id===T.f); if (!f){ T.wantIn=0; return; } if (Math.hypot(c.x-f.x-.5,c.y-f.y-.5)<0.25 || !c.act || (c.act.phase==='do')){ T.wantIn=0; c.x=f.x+.5; c.y=f.y+.5; if (c.act) A.endAct(c,0); const k=T.onIn; T.onIn=null; k&&k(); } }
    if (T.wantOut && (!c.act || c.act.phase==='do')){ T.wantOut=0; out(); } }
  function card(c){ const v=st(), F=Math.round(fam(c)), last=v.last[c.id]; const ago=last==null?'עוד לא':Math.max(0,Math.floor(gt()-last))===0?'היום':`לפני ${Math.floor(gt()-last)} ימים`;
    return `<div class="cpDuty vtCard"><b>🧳 מנשא ובדיקות</b><small>מכיר${G(c,'','ה')} את המנשא: ${F}/100 · בדיקה אחרונה: ${ago}</small><div class="bar"><i style="width:${F}%"></i></div><button type="button" data-vt="check">🧳 לבדיקה אצל ד״ר מאיה (10)</button></div>`; }
  function wire(c){ document.querySelectorAll('#catCard [data-vt]').forEach(b=>b.onclick=()=>trip(c,'check')); }
  function issues(c){ return st().sulk[c.id] ? [{k:'vblink',n:G(c,'נעלב: מצמוץ איטי','נעלבה: מצמוץ איטי'),ic:'blink'}] : []; }
  function act(c,k){ if (k==='vblink' && st().sulk[c.id]){ delete st().sulk[c.id]; A.addHeart(c); if (c.act && c.act.vt) A.endAct(c,0.5); A.toast(`😌 ${nm(c)} ${G(c,'מצמץ','מצמצה')} בחזרה. סלחנו`,2400); A.save(); return true; } return false; }
  function treat(){ const s=S(); let f=carriers()[0]; if (!f){ const c0=s.cats[0]; f=ct().addItem('carrier',c0?Math.floor(c0.x):null,c0?Math.floor(c0.y):null); if (!f) return null; st().gift=1; A.sprDirty(); }
    const cs=s.cats.filter(c=>!held(c)).sort((a,b)=>fam(b)+(has(b,'glutton')?30:0)-fam(a)-(has(a,'glutton')?30:0)); const c=cs[0]; if (!c) return null;
    for (const k of s.cats) addFam(k,8); addFam(c,12); if (c.act) A.endAct(c,0); A.startAct(c,{type:'rest',fid:f.id,slot:0,x:f.x+.5,y:f.y+.5,z:0,pace:'brisk'}); return nm(c); }
  function vac(){ const s=S(), C=s.camp; if (!C) return false; const left=s.cats.filter(k=>!(C.vacd||[]).includes(k.id)); if (!left.length) return false; return trip(left[0],'vac'); }
  const vacN=()=>{ const s=S(), C=s.camp; return C&&C.vacd?C.vacd.filter(id=>s.cats.some(k=>k.id===id)).length:0; };

  return { art, key, q, held, away, tick, card, wire, issues, act, trip, treat, vac, vacN, odds, fam, dest:(k,o)=>{ DEST[k]=o; }, busy:()=>!!T,
    _t:{ get T(){ return T; }, set fast(v){ FAST=!!v; }, get fast(){ return FAST; }, setFam:(id,n)=>{ st().fam[id]=n; }, tryM, success, fail, cancel, ride, clinic, skip:()=>T&&T.skip&&T.skip(), doAll:()=>{ const b=$('vtAll'); if (b) b.click(); } } };
};
