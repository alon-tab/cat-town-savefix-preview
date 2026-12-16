"use strict";
window.CTHOME = function(A){
  const C=A.CATALOG, $=id=>document.getElementById(id);
  const DEF={
    lamp:{ cost:45, loc:'באור של המנורה', desc:'מנורת פינה. דולקת בערב ובלילה; בלחיצה: כבוי / עמום / בינוני / חזק' },
    heater:{ cost:70, loc:'ליד התנור', desc:'תנור שמן לחורף. החתולים מתכרבלים לידו, במרחק בטוח' },
    ac:{ cost:120, loc:'מתחת למזגן', desc:'מזגן על הקיר. אוטומטי: שומר על 22–25° בבית' },
    walltv:{ cost:95, q:1.0, loc:'מול הטלוויזיה', desc:'מסך שטוח על הקיר. החתולים יושבים מתחת וצופים בציפורים' },
    nightstand:{ cost:35, q:1.1, warm:.4, loc:'על השידה', desc:'שידה קטנה עם מגירה ומנורונת, ליד המיטה' },
    fridge2:{ cost:150, q:1.35, warm:1.8, loc:'על המקרר', desc:'שתי דלתות ומתקן מים. הגג הכי רחב וחם בבית' },
    kitchen2:{ cost:220, q:.95, warm:.7, loc:'על השיש', desc:'שיש אבן, כיריים אינדוקציה, תנור, מדיח וקולט אדים' },
  };
  for (const k in DEF) Object.assign(C[k],DEF[k]);
  const G=A.SHOP_GROUPS[1][1]; for (const k of ['nightstand','lamp','walltv','heater','ac']) if (!G.includes(k)) G.push(k);
  const LV=['כבוי','עמום','בינוני','חזק'];            // lamp levels (f.l, default 1 = dim: cats nap best in a dim glow)
  const MODE={ heater:['כבוי','דולק','אוטומטי'], ac:['כבוי','קירור','אוטומטי 22–25°'], walltv:['כבויה','דולקת'] };
  const lvl=f=>f.l==null?1:f.l, mode=f=>f.m==null?(f.type==='walltv'?1:2):f.m;
  const night=()=>A.nightAlpha()>0.02;
  const has=(t)=>A.S.furn.filter(f=>f.type===t);
  const NORM=[[18,10],[18,10],[20,12],[23,14],[26,18],[29,21],[31,24],[31,24],[30,22],[28,19],[24,15],[20,12]];
  const SEA=[['חורף','❄️'],['חורף','❄️'],['אביב','🌸'],['אביב','🌸'],['אביב','🌸'],['קיץ','☀️'],['קיץ','☀️'],['קיץ','☀️'],['סתיו','🍂'],['סתיו','🍂'],['סתיו','🍂'],['חורף','❄️']];
  const qm=/[?&]month=(\d+)/.exec(location.search);
  const X={ month: qm ? (+qm[1]-1)%12 : new Date().getMonth(), out:20, free:22, tin:null, heatOn:false, acRun:0, last:null };
  function outside(h){ const [hi,lo]=NORM[X.month], av=(hi+lo)/2; return av+(hi-lo)/2*Math.cos(2*Math.PI*(h-14.5)/24); }
  function freeIn(h){ const [hi,lo]=NORM[X.month], av=(hi+lo)/2; return 6+0.75*av+0.25*(outside(h)-av)+(A.isNight(h)?0:1); }   // walls + cats keep it milder than outside
  const st=()=>{ const S=A.S; if (!S.h56 || typeof S.h56!=='object') S.h56={}; return S.h56; };   // additive save field
  function climateStep(dh){
    const S=A.S, h=S.time; X.out=outside(h); X.free=freeIn(h);
    let target=X.free, run=0, heat=false;
    for (const f of has('heater')){ const m=mode(f); if (m===1 || (m===2 && X.free<20)){ heat=true; } }
    if (heat) target=Math.min(Math.max(target, X.free+5), 24);
    for (const f of has('ac')){ const m=mode(f);
      if (m===1 && target>24){ target=24; run=1; }
      else if (m===2){ if (target>25){ run=Math.min(1,(target-25)/4+0.3); target=24.5; } else if (target<22){ run=Math.min(1,(22-target)/4+0.3); target=22.5; } } }
    X.heatOn=heat; X.acRun=run;
    if (X.tin==null) X.tin=st().t!=null?st().t:target;
    X.tin += (target-X.tin)*Math.min(1, dh/1.2); st().t=+X.tin.toFixed(2);
    let el=0;
    for (const f of has('heater')) if (mode(f)===1 || (mode(f)===2 && heat)) el += mode(f)===2 ? 0.7 : 1;
    for (const f of has('ac')) if (mode(f)===1) el += 1; else if (mode(f)===2) el += run*0.6;
    st().e=(st().e||0)+el*dh/24;
  }
  function payBill(){ const s=st(), n=Math.floor(s.e||0); if (n<1) return; s.e-=n; A.S.coins=Math.max(0,A.S.coins-n); A.toast(`⚡ חשמל לחימום ולמזגן: ${n} ${A.CURRENCY} ליום`,2600); }
  const T=()=>X.tin==null?X.free:X.tin;
  const cold=()=>Math.max(0,20-T()), hot=()=>Math.max(0,T()-26);
  const sphynx=c=>{ const L=window.__ct&&window.__ct.CAT_LOOKS; const d=L&&L[c.lk!=null?c.lk:c.id]; return !!d && d.look==='sphynx'; };
  const HALO=[0,1.6,2.3,3.1], HA=[0,.55,.75,.95];
  function lampLit(f){ return lvl(f)>0 && night(); }
  function nightDraw(g,nt){
    const lit=new Set(), HW=A.HW;
    for (const f of A.S.furn){ if (f.type!=='lamp' || lvl(f)===0) continue;
      const L=lvl(f), cx=f.x+.5, cy=f.y+.5, R=HALO[L], c=A.P(cx,cy,0);
      let rx=1, ry=1; for (let k=0;k<8;k++){ const a=k*Math.PI/4, p=A.P(cx+Math.cos(a)*R, cy+Math.sin(a)*R, 0); rx=Math.max(rx,Math.abs(p[0]-c[0])); ry=Math.max(ry,Math.abs(p[1]-c[1])); }
      g.save(); g.translate(c[0],c[1]); g.scale(1,ry/rx);
      const gr=g.createRadialGradient(0,0,0,0,0,rx); const a=HA[L]*nt/0.34;
      gr.addColorStop(0,`rgba(255,196,118,${a})`); gr.addColorStop(.55,`rgba(255,170,90,${a*.45})`); gr.addColorStop(1,'rgba(255,170,90,0)');
      g.fillStyle=gr; g.fillRect(-rx,-rx,rx*2,rx*2); g.restore();
      const b=A.P(cx,cy,1.42), r2=HW*(0.5+0.25*L), g2=g.createRadialGradient(b[0],b[1],0,b[0],b[1],r2);
      g2.addColorStop(0,`rgba(255,228,160,${0.55*nt/0.34})`); g2.addColorStop(1,'rgba(255,200,120,0)'); g.fillStyle=g2; g.fillRect(b[0]-r2,b[1]-r2,r2*2,r2*2);
      lit.add(A.roomAt(f.x,f.y)); }
    return lit;
  }
  const inGlow=(x,y)=>{ if (!night()) return 0; let best=0; for (const f of A.S.furn){ if (f.type!=='lamp'||!lvl(f)) continue; const d=Math.hypot(x-f.x-.5,y-f.y-.5), R=HALO[lvl(f)]; if (d<R) best=Math.max(best,(1-d/R)*(lvl(f)===3?.7:1)); } return best; };
  const N4={t:[0,-1],b:[0,1],l:[-1,0],r:[1,0]};
  function wallBox(g,f,depth,w,z0,z1,col,o){ const ws=A.wallSide(f.x,f.y)||'t', x=f.x, y=f.y, cx=x+.5, cy=y+.5;
    const r = ws==='t'?[cx-w/2,y+.02,cx+w/2,y+.02+depth] : ws==='b'?[cx-w/2,y+.98-depth,cx+w/2,y+.98] : ws==='l'?[x+.02,cy-w/2,x+.02+depth,cy+w/2] : [x+.98-depth,cy-w/2,x+.98,cy+w/2];
    A.box(g,r[0],r[1],r[2],r[3],z0,z1,col,o); return { ws, r, n:N4[ws].map(v=>-v) };   // n = the face that looks into the room
  }
  function frontQuad(g,W,a,b,z0,z1,col){ const r=W.r, n=W.n, e=0.004;   // a strip on the room-facing face, a..b along the wall (0..1)
    if (n[1]){ const yy=n[1]>0?r[3]+e:r[1]-e; A.faceQuad(g,0,n[1],[r[0]+(r[2]-r[0])*a,yy],[r[0]+(r[2]-r[0])*b,yy],z0,z1,col); }
    else { const xx=n[0]>0?r[2]+e:r[0]-e; A.faceQuad(g,n[0],0,[xx,r[1]+(r[3]-r[1])*a],[xx,r[1]+(r[3]-r[1])*b],z0,z1,col); } }
  function art(g,f,d,x,y,X,Y,cx,cy){
    const B=A.box, CY=A.cyl, D=A.disk, FQ=A.faceQuad, FS=A.footShadow, K=(c)=>A.KC(f,c), sh=A.shade, ti=A.tint;
    switch(f.type){
      case 'lamp': { const col=K('#f2dcae'), on=lampLit(f);
        FS(g,cx-.28,cy-.24,cx+.28,cy+.3,.14);
        CY(g,cx,cy,0,.05,.2,'#6b5a4c','#8a7563'); CY(g,cx,cy,.05,1.32,.025,'#7d6a58','#9b8670');
        CY(g,cx,cy,1.3,1.6,.27,on?ti(col,.45):col,on?'#fff3c4':sh(col,1.08));
        if (on){ D(g,cx,cy,1.301,.2,'rgba(255,240,190,.95)'); }
        D(g,cx,cy,1.6,.22,on?'#fff6d6':sh(col,.9));
        break; }
      case 'heater': { const on=X.heatOn && mode(f)>0;
        FS(g,x+.12,y+.2,X-.12,Y-.16,.16);
        for (let i=0;i<6;i++){ const xx=x+.18+i*.11; B(g,xx,y+.3,xx+.085,Y-.28,.06,.6,'#f2ead8',{top:'#fbf6e8'}); }
        B(g,x+.16,y+.36,X-.16,Y-.34,.08,.12,'#d8cdb8',{edge:false});
        for (const [ox,oy] of [[.2,.3],[.8,.3],[.2,.7],[.8,.7]]) D(g,x+ox,y+oy,.03,.04,'#3d3833');
        B(g,X-.24,y+.34,X-.16,y+.44,.5,.6,on?'#ff6b3d':'#9a9184');
        if (on) for (let i=0;i<3;i++){ const p0=A.P(x+.3+i*.2,cy,.68), p1=A.P(x+.3+i*.2,cy,.95); g.strokeStyle='rgba(255,140,80,.45)'; g.lineWidth=Math.max(1,A.HW*.05); g.beginPath(); g.moveTo(p0[0],p0[1]); g.quadraticCurveTo(p0[0]+A.HW*.12,(p0[1]+p1[1])/2,p1[0],p1[1]); g.stroke(); }
        break; }
      case 'ac': { const m=mode(f), W=wallBox(g,f,.24,.84,1.5,1.82,'#f7f6f0',{top:'#ffffff'});
        frontQuad(g,W,.06,.94,1.53,1.56,'#cfd2cc'); frontQuad(g,W,.8,.86,1.72,1.75,m?(m===1?'#4aa3e0':'#66c26f'):'#b9b9b0');
        if (m && X.acRun>0) for (const a of [.25,.5,.75]){ const W2=W, n=W2.n, r=W2.r; const px=n[1]?r[0]+(r[2]-r[0])*a:(n[0]>0?r[2]:r[0]), py=n[1]?(n[1]>0?r[3]:r[1]):r[1]+(r[3]-r[1])*a;
          const p0=A.P(px,py,1.5), p1=A.P(px+n[0]*.35,py+n[1]*.35,1.3); g.strokeStyle='rgba(120,190,240,.5)'; g.lineWidth=Math.max(1,A.HW*.05); g.beginPath(); g.moveTo(p0[0],p0[1]); g.lineTo(p1[0],p1[1]); g.stroke(); }
        break; }
      case 'walltv': { const on=mode(f)===1, W=wallBox(g,f,.06,1.44,.54,1.64,'#2b2a2c');   
        if (A.faceVisible(W.n[0],W.n[1])){
          if (on){ frontQuad(g,W,.035,.965,1.12,1.6,'#8cc3e6'); frontQuad(g,W,.035,.965,.58,1.12,'#79b86a'); frontQuad(g,W,.035,.965,1.05,1.12,'#a7d08b');
            frontQuad(g,W,.03,.97,1.38,1.42,'rgba(255,255,255,.35)'); frontQuad(g,W,.55,.67,1.48,1.52,'#ffffff'); frontQuad(g,W,.6,.64,1.45,1.55,'#ffffff');
            frontQuad(g,W,.64,.7,1.24,1.31,'#3b3b46'); frontQuad(g,W,.26,.32,1.36,1.4,'#3b3b46'); frontQuad(g,W,.4,.44,1.3,1.33,'#3b3b46');
            frontQuad(g,W,.12,.3,.7,.88,'#e9a23b'); frontQuad(g,W,.74,.86,.62,.8,'#5e9a4f'); }
          else { frontQuad(g,W,.035,.965,.58,1.6,'#1f2933'); frontQuad(g,W,.06,.42,1.3,1.56,'rgba(255,255,255,.07)'); }
          frontQuad(g,W,.48,.52,.545,.565,on?'#e44':'#555'); }
        break; }
      case 'nightstand': { const col=K('#c98a52');
        FS(g,x+.1,y+.14,X-.1,Y-.08,.16);
        for (const [lx,ly] of [[.16,.2],[.78,.2],[.16,.78],[.78,.78]]) B(g,x+lx,y+ly,x+lx+.06,y+ly+.06,0,.12,sh(col,.7),{edge:false});
        B(g,x+.12,y+.16,X-.12,Y-.1,.12,.5,col,{top:ti(col,.2)}); B(g,x+.1,y+.14,X-.1,Y-.08,.5,.55,sh(col,1.08),{top:ti(col,.3)});
        FQ(g,0,1,[x+.14,Y-.099],[X-.14,Y-.099],.31,.33,sh(col,.72)); FQ(g,0,1,[cx-.05,Y-.098],[cx+.05,Y-.098],.38,.42,'#f6cf6a');
        CY(g,x+.7,y+.38,.55,.68,.07,'#e9e1cf'); CY(g,x+.7,y+.38,.68,.8,.11,'#ffe9b8','#fff4d2');
        B(g,x+.22,y+.5,x+.48,y+.72,.55,.6,'#5f86b5',{top:'#7aa0c8'});
        break; }
      case 'fridge2': { const col=K('#e3e8e6');
        FS(g,x+.04,y+.04,X-.04,Y-.04,.2);
        B(g,x+.07,y+.1,X-.07,Y-.08,0,1.45,col,{top:ti(col,.25)});
        FQ(g,0,1,[cx-.008,Y-.075],[cx+.008,Y-.075],.42,1.42,sh(col,.75));
        FQ(g,0,1,[x+.07,Y-.075],[X-.07,Y-.075],.4,.42,sh(col,.75));
        FQ(g,0,1,[cx-.14,Y-.074],[cx-.1,Y-.074],.75,1.2,'#9aa3a0'); FQ(g,0,1,[cx+.1,Y-.074],[cx+.14,Y-.074],.75,1.2,'#9aa3a0');
        FQ(g,0,1,[x+.82,Y-.074],[X-.82,Y-.074],.18,.22,'#9aa3a0');
        FQ(g,0,1,[x+.3,Y-.074],[x+.62,Y-.074],.85,1.18,'#3e4a4f'); FQ(g,0,1,[x+.4,Y-.073],[x+.52,Y-.073],.9,.98,'#7fc4e8');
        for (const [ox,c] of [[1.25,'#ff9340'],[1.45,'#82bb86'],[1.6,'#58add7']]) FQ(g,0,1,[x+ox,Y-.074],[x+ox+.09,Y-.074],1.05+(ox%0.2),1.14+(ox%0.2),c);
        FQ(g,1,0,[X-.075,y+.1],[X-.075,Y-.08],.4,.42,sh(col,.82));
        break; }
      case 'kitchen2': { const col=K('#6f8f84'), stone='#ece6da';
        FS(g,x,y,X,Y,.18);
        B(g,x+.03,y+.08,X-.03,Y-.06,0,.62,col);
        B(g,x,y+.04,X,Y-.02,.62,.68,'#d9d1c3',{top:stone});
        for (let i=1;i<3;i++) FQ(g,0,1,[x+i-.01,Y-.055],[x+i+.01,Y-.055],.05,.58,sh(col,.75));
        FQ(g,0,1,[x+.12,Y-.055],[x+.88,Y-.055],.08,.5,'#3a3836'); FQ(g,0,1,[x+.18,Y-.054],[x+.82,Y-.054],.16,.42,'#ffad4a'); FQ(g,0,1,[x+.2,Y-.053],[x+.8,Y-.053],.46,.48,'#cfc8b8');
        FQ(g,0,1,[x+2.12,Y-.055],[x+2.88,Y-.055],.08,.56,sh(col,1.08)); FQ(g,0,1,[x+2.3,Y-.054],[x+2.7,Y-.054],.5,.52,'#c8c0ae');
        FQ(g,0,1,[x+1.42,Y-.054],[x+1.58,Y-.054],.5,.53,'#b28a52');
        { const sp=[[x+2.25,y+.25],[x+2.8,y+.25],[x+2.8,y+.75],[x+2.25,y+.75]].map(p=>A.P(p[0],p[1],.682)); A.fillPoly(g,sp,'#c9cdc4'); D(g,x+2.52,y+.5,.683,.1,'#a8b2ab'); }
        { const hp=[[x+.15,y+.2],[x+.9,y+.2],[x+.9,y+.8],[x+.15,y+.8]].map(p=>A.P(p[0],p[1],.682)); A.fillPoly(g,hp,'#26262a');
          for (const [ox,oy] of [[.35,.38],[.7,.38],[.35,.66],[.7,.66]]) D(g,x+ox,y+oy,.684,.09,'rgba(150,150,160,.55)'); }
        B(g,x,y,X,y+.04,.68,1.12,'#f3ece0',{edge:false});
        B(g,x+.05,y+.04,x+1.0,y+.34,1.22,1.34,'#c9cdc4',{top:'#e2e5dd'}); B(g,x+.38,y+.04,x+.66,y+.2,1.34,1.9,'#bfc3ba');
        CY(g,x+1.7,y+.35,.68,.8,.09,'#e36a54'); D(g,x+1.7,y+.35,.8,.07,'#82bb86');
        break; }
      default: A.box(g,x+.1,y+.1,X-.1,Y-.1,0,d.H||.3,'#dfa851');
    }
  }
  function key(f){ switch(f.type){ case 'lamp': return lvl(f)+(lampLit(f)?'n':'d'); case 'heater': return X.heatOn&&mode(f)>0?1:0; case 'ac': return mode(f)+(X.acRun>0?'r':''); case 'walltv': return mode(f); default: return 0; } }
  let keyState='';
  function keyCheck(){ const k=(night()?1:0)+'|'+(X.heatOn?1:0)+'|'+(X.acRun>0?1:0); if (k!==keyState){ keyState=k; return true; } return false; }
  function q(f,sl,c){ switch(f.type){
    case 'lamp': return lampLit(f) ? [1,1.7,1.5,1.15][lvl(f)] : .35;          // a dim warm glow is the best nap spot at night
    case 'walltv': return mode(f)===1 && A.S.time>7 && A.S.time<23.5 ? 1.5 : .45;  // birds on the screen
    case 'nightstand': return A.isNight() ? 1.25 : 1;                          // by the people's bed at night
    default: return 1; } }
  function heat(c){ let h=0;
    if (X.heatOn) for (const f of has('heater')){ if (A.roomAt(f.x,f.y)!==A.roomAt(Math.floor(c.x),Math.floor(c.y))) continue; const d=Math.hypot(c.x-f.x-.5,c.y-f.y-.5); if (d<2.4) h=Math.max(h,.55*(1-d/2.4)); }
    const gl=inGlow(c.x,c.y); if (gl) h=Math.max(h,.12*gl);                     // a lamp bulb warms a little
    return h; }
  function tire(c){ const t=hot(); return t>0 ? Math.min(1.8,1+0.15*t) : 1; }   // hot flat: they tire faster
  function unhappy(c){ const k=cold(), t=hot(); return Math.min(16, k*(sphynx(c)?3.2:2.2) + t*2.4); }
  function floorPt(x0,y0,rMin,rMax){ for (let k=0;k<10;k++){ const a=Math.random()*Math.PI*2, r=rMin+Math.random()*(rMax-rMin), x=x0+Math.cos(a)*r, y=y0+Math.sin(a)*r;
      if (A.walk(Math.floor(x),Math.floor(y)) && A.roomAt(Math.floor(x),Math.floor(y))===A.roomAt(Math.floor(x0),Math.floor(y0)) && !A.S.cats.some(o=>Math.hypot(o.x-x,o.y-y)<0.6)) return [x,y]; } return null; }
  let coolC=null, coolAt=0;
  function coolTiles(){ const now=Date.now(); if (coolC && now-coolAt<3000) return coolC; coolAt=now; coolC=[];
    for (let y=0;y<40;y++) for (let x=0;x<40;x++){ const r=A.roomAt(x,y); if ((r==='bath'||r==='service') && A.walk(x,y)) coolC.push([x+.5,y+.5]); } return coolC; }
  function opts(c,list,urg,distF){ const N=c.needs;
    if (X.heatOn) for (const f of has('heater')){ const p=floorPt(f.x+.5,f.y+.5,0.95,1.35); if (!p) continue;
      list.push({ type:'floor', x:p[0], y:p[1], z:0, s:(urg(N.warm)*1.7*(sphynx(c)||A.has(c,'sun')?1.4:1)*(1+cold()*0.15) + urg(N.rest)*0.45)*distF(c,p[0],p[1]) }); }
    for (const f of has('lamp')){ if (!lampLit(f)) continue; const p=floorPt(f.x+.5,f.y+.5,0.5,HALO[lvl(f)]*0.75); if (!p) continue;
      list.push({ type:'floor', x:p[0], y:p[1], z:0, s:(urg(N.rest)*[0,1.7,1.45,0.9][lvl(f)]+[0,.14,.1,.04][lvl(f)])*(A.has(c,'sleepy')?1.2:1)*distF(c,p[0],p[1]) }); }
    if (hot()>0){ const cool=coolTiles();
      const p = cool.length ? cool[Math.floor(Math.random()*cool.length)] : floorPt(c.x,c.y,0.5,3);
      if (p){ list.push({ type:'floor', x:p[0], y:p[1], z:0, s:(urg(N.rest)*0.9+0.25)*(1+hot()*0.25)*distF(c,p[0],p[1]), hot:1 });
        if (Math.random()<0.004) A.say(c, A.gw(c,{m:'חם לי 🥵 שוכב על הבלטות הקרות',f:'חם לי 🥵 שוכבת על הבלטות הקרות'})); } }
    if (cold()>1.5 && !X.heatOn && Math.random()<0.003) A.say(c, A.gw(c,{m:'קר לי 🥶 איפה התנור?',f:'קר לי 🥶 איפה התנור?'}));
  }
  let lastT=null, lastDay=null, acc=0;
  function tick(dt){ const S=A.S; if (lastT==null){ lastT=S.time; lastDay=S.day; climateStep(0.01); }
    let dh=S.time-lastT; if (dh<0) dh+=24; lastT=S.time; acc+=dh;
    if (acc>0.1){ climateStep(acc); acc=0; }
    if (S.day!==lastDay){ lastDay=S.day; payBill(); }
    if (keyCheck()) A.sprDirty();
    cardCheck();
  }
  let pill=null;
  function hudPill(){ if (!pill){ const mb=$('muteBtn'); if (!mb) return; pill=document.createElement('button'); pill.type='button'; pill.id='tmpBtn'; pill.setAttribute('aria-label','טמפרטורה בבית'); pill.className=mb.className;
      pill.style.cssText='flex:none;height:22px;border:1px solid #e6d6bf;border-radius:10px;background:#fff;font:inherit;font-size:12px;font-weight:700;white-space:nowrap;cursor:pointer;padding:1px 7px;line-height:1';
      mb.insertAdjacentElement('beforebegin',pill); pill.addEventListener('click',e=>{ e.stopPropagation(); const s=SEA[X.month]; A.toast(`${s[1]} ${s[0]} · בחוץ ${Math.round(X.out)}° · בבית ${Math.round(T())}° · החתולים נהנים בין 20° ל־26°`,3200); if (!seen.climate) card('climate'); }); }
    const t=Math.round(T()), s=SEA[X.month];
    const txt=`${s[1]}<bdi dir="ltr">${t}°</bdi>`; if (pill.innerHTML!==txt) pill.innerHTML=txt;
    pill.style.color = t<20?'#2f6fb0':t>26?'#c9372c':'#4a3b30'; }
  const css=document.createElement('style'); css.textContent=`
#h56{position:fixed;left:50%;bottom:calc(86px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:35;background:#fffaf0;border:1.5px solid #e6d6bf;border-radius:18px;padding:8px 10px;box-shadow:0 6px 20px rgba(74,59,48,.25);display:flex;flex-direction:column;gap:6px;min-width:240px;max-width:94vw;animation:h56u .18s ease-out}
#h56.hide{display:none}
#h56 b{font-size:13.5px;display:flex;align-items:center;gap:6px}
#h56 .seg{display:flex;gap:4px}
#h56 .seg button{flex:1;border:1.5px solid #e6d6bf;background:#fff;border-radius:12px;padding:7px 4px;font:inherit;font-size:13px;cursor:pointer;color:#4a3b30}
#h56 .seg button.on{background:#ffd38a;border-color:#e8a93a;font-weight:700}
#h56 small{font-size:11.5px;opacity:.75}
@keyframes h56u{from{transform:translate(-50%,12px);opacity:0}to{transform:translate(-50%,0);opacity:1}}`;
  document.head.appendChild(css);
  const box=document.createElement('div'); box.id='h56'; box.className='hide'; document.body.appendChild(box);
  let boxF=null, boxT=0;
  function note(f){ const t=Math.round(T());
    switch(f.type){
      case 'lamp': return night() ? (lvl(f)? 'דולקת עכשיו. החתולים אוהבים לנמנם באור עמום' : 'כבויה') : 'תידלק לבד כשיחשיך';
      case 'heater': return X.heatOn ? `מחמם · בבית ${t}°` : mode(f)===2 ? `יידלק לבד מתחת ל־20° · בבית ${t}°` : `בבית ${t}°`;
      case 'ac': return mode(f)===2 ? `שומר על 22–25° · בבית ${t}°${X.acRun>0?' · עובד':''}` : mode(f)===1 ? `מקרר ל־24° · בבית ${t}°` : `בבית ${t}°`;
      case 'walltv': return mode(f)===1 ? 'ערוץ ציפורים 🐦 נכבה לבד בלילה' : 'כבויה';
      default: return ''; } }
  function info(f){ const opt = f.type==='lamp' ? LV : MODE[f.type]; if (!opt){ hide(); return; }
    boxF=f.id; const cur = f.type==='lamp' ? lvl(f) : mode(f);
    box.innerHTML=`<b>${C[f.type].icon} ${C[f.type].name}</b><div class="seg">${opt.map((o,i)=>`<button type="button" data-i="${i}" class="${i===cur?'on':''}">${o}</button>`).join('')}</div><small>${note(f)}</small>`;
    box.classList.remove('hide'); clearTimeout(boxT); boxT=setTimeout(hide,6000); }
  function hide(){ box.classList.add('hide'); boxF=null; }
  box.addEventListener('click',e=>{ const b=e.target.closest('button'); if (!b) return; const f=A.F(boxF); if (!f){ hide(); return; }
    const i=+b.dataset.i; if (f.type==='lamp') f.l=i; else f.m=i;
    climateStep(0.01); A.sprDirty(); A.sfx && A.sfx.tick && A.sfx.tick(); A.save(); info(f); });
  A.cv.addEventListener('pointerdown',()=>{ if (boxF!=null) setTimeout(()=>{ if (boxF!=null && Date.now()-boxShown>400) hide(); },0); });
  let boxShown=0; const _info=info; function info2(f){ boxShown=Date.now(); _info(f); }
  const GK='catTownSaveFx1.g56', seen=(()=>{ try{ return JSON.parse(localStorage.getItem(GK)||'{}'); }catch(e){ return {}; } })();
  const CARDS={
    lamp:['💡','מנורת לילה',['דולקת לבד כשמחשיך, וכבויה ביום.','לחיצה על המנורה: כבוי / עמום / בינוני / חזק.','החתולים אוהבים לנמנם באור עמום וחם. בלי בלאי ובלי חשמל.']],
    climate:['🌡️','חום וקור בבית',['החתולים נהנים בין 20° ל־26°. המדחום ליד כפתור הצליל.','חורף: תנור — מתכרבלים לידו, במרחק בטוח. קיץ: מזגן, באוטומטי שומר על 22–25°.','בלי מזגן בקיץ הם שוכבים על הבלטות הקרות ומתעייפים מהר. חשמל: בערך כפון ליום למכשיר, באוטומטי פחות.']] };
  const gc=document.createElement('div'); gc.id='g56'; gc.className='hide'; document.body.appendChild(gc);
  const css2=document.createElement('style'); css2.textContent=`#g56{position:fixed;inset:0;z-index:45;display:flex;align-items:center;justify-content:center;background:rgba(58,44,34,.3)}#g56.hide{display:none}
#g56 .c{width:min(330px,88vw);background:#fffaf0;border:1.5px solid #e6d6bf;border-radius:22px;padding:16px 16px 14px;box-shadow:0 10px 30px rgba(74,59,48,.3);text-align:center;animation:h56u2 .2s ease-out}
#g56 .i{font-size:38px;line-height:1.1}#g56 h3{margin:4px 0 8px;font-size:18px}#g56 p{margin:0 0 6px;font-size:13.5px;line-height:1.45}
#g56 button{margin-top:6px;border:0;background:#e8925a;color:#fff;font:inherit;font-weight:700;font-size:15px;border-radius:14px;padding:9px 26px;cursor:pointer}
@keyframes h56u2{from{transform:scale(.94);opacity:0}to{transform:none;opacity:1}}`; document.head.appendChild(css2);
  function card(k,force){ if (!force && seen[k]) return false; const c=CARDS[k]; seen[k]=1; try{ localStorage.setItem(GK,JSON.stringify(seen)); }catch(e){}
    gc.innerHTML=`<div class="c" role="dialog"><div class="i">${c[0]}</div><h3>${c[1]}</h3>${c[2].map(t=>`<p>${t}</p>`).join('')}<button type="button">הבנתי</button></div>`;
    gc.classList.remove('hide'); return true; }
  gc.addEventListener('click',e=>{ if (e.target===gc || e.target.closest('button')) gc.classList.add('hide'); });
  let cardT=0; function cardCheck(){ const now=Date.now(); if (now-cardT<1000) return; cardT=now; if (!gc.classList.contains('hide') || document.body.classList.contains('onScreen')) return;
    const fs=A.S.furn; if (fs.some(f=>f.type==='lamp')) { if (card('lamp')) return; } if (fs.some(f=>f.type==='heater'||f.type==='ac')) card('climate'); }

  const api={ art, key, q, heat, tire, unhappy, opts, tick, hud:hudPill, night:nightDraw, info:info2, card,
    X, wallSide:A.wallSide, setMonth(m){ X.month=(m-1)%12; X.tin=null; climateStep(0.01); A.sprDirty(); }, temp:T, glow:inGlow, levels:LV };
  if (window.__ct) window.__ct.h56=()=>api;
  return api;
};
