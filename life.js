window.CTLIFE=function(A){
  'use strict';
  const TAU=Math.PI*2, PZ=new WeakMap(), VAR=new WeakMap(), PREV=new WeakMap(), ZM=new WeakMap(), ZK=new WeakMap(), AG=new WeakMap(), AGK=new WeakMap();
  const TIRE=1.65, NAP=1.95, NIGHT=1.4;
  const nightNow=()=>{ const t=A.S&&A.S.time; return t!=null && (t>=22 || t<6); };
  const now=()=>performance.now(), R=(a)=>Math.random()*a, pick=(o)=>{ let t=0; for (const k in o) t+=o[k]; let r=Math.random()*t; for (const k in o){ r-=o[k]; if (r<=0) return k; } return Object.keys(o)[0]; };
  const resting=a=>a && a.phase==='do' && (a.type==='rest'||a.type==='sun'||a.type==='floor');
  function backWall(c){ const x=Math.floor(c.x), y=Math.floor(c.y), fx=c.x-x, fy=c.y-y; let best=null;
    for (const [dx,dy,d] of [[0,-1,fy],[-1,0,fx],[1,0,1-fx],[0,1,1-fy]]){
      if (d>0.45 || A.openEdge(x,y,x+dx,y+dy)) continue;
      const p0=A.P(c.x,c.y,0), p1=A.P(c.x+dx*0.5,c.y+dy*0.5,0); if (p1[1]>=p0[1]-0.5) continue;   // that wall faces the viewer
      if (!best || d<best.d) best={dx,dy,d,fl:p1[0]<p0[0]?-1:1}; }
    return best; }
  function startPose(c,k,dur,extra){ PZ.set(c,Object.assign({k,t0:now(),end:now()+dur},extra||{})); c.cool=Math.max(c.cool||0,dur/1000+0.2); A.catSpr&&0; }
  let lastT=null, plantAcc=0;
  function tick(dt){ const S=A.S; if (!S) return;
    for (const c of S.cats){
      const a=c.act, was=PREV.get(c); PREV.set(c, resting(a));
      const pz=PZ.get(c); if (pz && (now()>pz.end || (a && a.phase==='walk'))){ PZ.delete(c); }
      const zm=ZM.get(c);
      if (zm && a && !a.zm){ ZM.delete(c); continue; }   // 0.8.6b: the player (or a story step) sent the cat somewhere: zoomies end, never in the way
      if (zm){ c.cool=Math.max(c.cool||0,1);   // 0.8.6b: the cat's own next errand waits until the dash is over
        if (a && a.phase==='do') A.endAct(c,0);
        if (!c.act){ if (c.beh && zm.n>0) continue;   // 0.8.6b: let a blink/purr finish, then dash
          const q=zm.n>0 && [A.randFloor(),A.randFloor(),A.randFloor()].filter(Boolean).sort((p,o)=>Math.hypot(o[0]-c.x,o[1]-c.y)-Math.hypot(p[0]-c.x,p[1]-c.y))[0];   // 0.8.6b: a long dash
          if (q && A.startAct(c,{type:'wander',x:q[0],y:q[1],z:0})){ c.act.zm=1; zm.n--; continue; }
          ZM.delete(c); c.needs.fun=Math.min(100,c.needs.fun+10); c.cool=1.2; }
        continue; }
      const tw=(S.time>=5.5&&S.time<7)||(S.time>=18&&S.time<20), nt=S.time>=22||S.time<2, ses=nt?'n'+(S.time>=22?S.day:S.day-1):S.day*2+(S.time<12?0:1);
      if (!a && (tw||nt) && ZK.get(c)!==ses && (c.z||0)<0.05 && c.id!==A.selCat && c.needs.food>25 && c.needs.water>25){ ZK.set(c,ses);
        if (c.needs.rest>(nt?55:45) && Math.random()<(A.has(c,'playful')?(nt?0.45:0.6):(nt?0.18:0.3))){ ZM.set(c,{n:1+(R(2)|0)}); c.cool=Math.max(c.cool||0,1); A.tickMsg(`💨 ${A.catName(c)}: ${nt?'ריצת לילה!':'זומיז של '+(S.time<12?'בוקר':'ערב')+'!'}`); continue; } }
      if (a && a.type==='groom' && a.phase==='do' && !AGK.has(a)){ AGK.set(a,1);
        const o=S.cats.find(o=>o!==c && o.act && o.act.phase==='do' && Math.abs((o.z||0)-(c.z||0))<0.3 && Math.hypot(o.x-c.x,o.y-c.y)<1.5);
        if (o && A.catHappy(c)>50 && A.catHappy(o)>50 && Math.random()<0.6){ c.dir=Math.atan2(o.y-c.y,o.x-c.x); AG.set(c,{o,end:now()+Math.max(4000,((a.dur||6)-a.t)*1000)});
          o.needs.fun=Math.min(100,o.needs.fun+6); c.needs.fun=Math.min(100,c.needs.fun+4); A.behStart(o,'purr',false,true);
          A.tickMsg(`💞 ${A.catName(c)} ${A.gw(c,{m:'מלקק',f:'מלקקת'})} את ${A.catName(o)} — סימן לחברות`); } }
      if (a || (c.z||0)>0.05) continue;
      if (was && !PZ.get(c)){ const w=backWall(c);
        if (w && Math.random()<0.4){ c.dir=Math.atan2(w.dy,w.dx); startPose(c,'wall',2700,{fl:w.fl}); }
        else if (Math.random()<0.75) startPose(c,'stretch',2900); continue; }
      if (PZ.get(c) || c.beh) continue;
      if (c.cool>0.2){ const N=c.needs;
        if (Math.random()<0.012*dt*10){ const w=backWall(c); if (w){ c.dir=Math.atan2(w.dy,w.dx); startPose(c,'wall',2500,{fl:w.fl}); continue; } }
        if (N.rest<84 && N.food>25 && N.water>25 && A.isFloor(Math.floor(c.x),Math.floor(c.y)) && Math.random()<0.07*dt*10){
          c.act={ type:'floor', fid:null, slot:-1, x:c.x, y:c.y, z:0, phase:'do', t:0, walkT:0, dur:10+R(14), here:1 }; c.path=null; } }
    }
    const t=S.time; if (lastT==null) lastT=t; let dh=t-lastT; if (dh<0) dh+=24; lastT=t; if (dh>2) dh=0;   // a load / time jump is not thirst
    plantAcc+=dh; if (plantAcc>=0.25){ const per=[5,8,12][S.diff==null?1:S.diff]||8, k=plantAcc/24*per; plantAcc=0;
      for (const f of S.furn){ if (!A.PLANT[f.type]) continue; const v=A.dur(f); if (v<=0) continue; const nv=Math.max(0,+(v-k).toFixed(2)); f.d=nv; note(f,v,nv); } }
  }
  function note(f,was,v){ const d=A.CATALOG[f.type];
    if (v<=0 && was>0) A.tickMsg(`🥀 ${d.name} התייבש — החתולים כבר לא מתעניינים. לחיצה ארוכה: ♻️ להחליף`);
    else if (v<40 && was>=40) A.tickMsg(`🥀 ${d.name} נובל (${Math.round(v)}%) — לחיצה ארוכה: 💧 השקיה וגיזום`);
    else if (v<70 && was>=70) A.tickMsg(`💧 ${d.name} צמא — העלים מתחילים להשתלשל`); }
  function wore(f,c,was){ if (!A.PLANT[f.type]) return false; if (c && A.has(c,'playful') && Math.random()<0.15){ f.d=Math.max(0,+(A.dur(f)-4).toFixed(2)); A.tickMsg(`😼 ${A.catName(c)} ${A.gw(c,{m:'הפיל',f:'הפילה'})} כמה עלים מ${A.CATALOG[f.type].name}`); }
    note(f,was,A.dur(f)); return true; }
  const WATER_COST=2, WATER_ADD=40;
  function water(f){ const S=A.S, d=A.CATALOG[f.type], v=A.dur(f);
    if (v<=0){ A.toast(`🥀 ${d.name} כבר יבש לגמרי — אפשר ♻️ למחזר ולקנות חדש`); return false; }
    if (S.coins<WATER_COST){ A.toast(`להשקיה חסרים ${Math.ceil(WATER_COST-S.coins)} ${A.CURRENCY} 😺`); return false; }
    S.coins-=WATER_COST; f.d=Math.min(100,v+WATER_ADD); A.landed(f); A.sfx.pop();
    A.toast(`💧 ${d.name}: השקיה וגיזום — ${Math.round(f.d)}% · −${WATER_COST} ${A.CURRENCY}`); A.tickMsg(`💧 ${d.icon} ${d.name}: השקיה וגיזום`); A.save(); A.hud(); return true; }
  function stage(f){ const v=A.dur(f); return v<=0?3:v<40?2:v<70?1:0; }
  function variant(c,a){ let v=VAR.get(a); if (v) return v;
    const f=a.fid!=null?A.F(a.fid):null, ty=f?f.type:a.type, sl=f?A.CD(f).slots[a.slot]:null, hp=A.catHappy(c);
    let o;
    if (a.type==='perch') o= (sl&&sl.climb) ? {sit:62,loaf:38} : {sit:100};
    else if (ty==='box'||ty==='tower'||(sl&&sl.high)) o={curl:80,loaf:20};
    else if (ty==='catbed') o={curl:62,loaf:28,belly:hp>60?10:0};
    else if (ty==='sofa'||ty==='armchair'||ty==='bed') o={loaf:40,curl:30,belly:hp>58?15:4,sprawl:15};
    else o={sprawl:30,curl:24,loaf:a.here?36:22,belly:hp>58?22:6};       // rug, floor, sun patch
    v={k:pick(o), settle:a.type!=='perch' && (ty==='sofa'||ty==='armchair'||ty==='bed'||ty==='rug'||!f) ? 4500+R(4500) : 0, t0:now(), roll:22000+R(20000)};
    VAR.set(a,v); return v; }
  const qf=(c,t)=>{ const fq=((Math.floor((t*0.003+c.id)/TAU*6)%6)+6)%6; return [fq, 1+Math.sin(fq/6*TAU)*0.025]; };
  function pose(c,t,base){
    const pz=PZ.get(c);
    if (pz){ if (base==='walk' || t>pz.end){ PZ.delete(c); return null; } const p=Math.min(1,(t-pz.t0)/(pz.end-pz.t0)), f=Math.min(13,Math.floor(p*14)); return {k:pz.k, f, t:f/13, fl:pz.fl}; }
    const a=c.act; if (!a || a.phase!=='do') return null;
    if (base!=='sleep' && !(a.type==='perch' && base==='sit')) return null;
    const v=variant(c,a); let k=v.k;
    if (v.settle && t-v.t0<v.settle) k='loaf';
    else if (t-v.t0>v.roll){ v.roll+=20000+R(20000); if (Math.random()<0.35){ v.k = v.k==='belly'?'curl' : pick({belly:A.catHappy(c)>58?3:0,sprawl:3,curl:3,loaf:1}); } }
    if (k==='curl' || k==='sit') return null;
    const [fq,br]=qf(c,t); return {k, f:fq, t:br, z:k!=='loaf'||a.type!=='perch'};
  }
  function text(c){ const pz=PZ.get(c);
    if (ZM.has(c)) return A.gw(c,{m:'רץ',f:'רצה'})+' בזומיז 💨';
    const ag=AG.get(c); if (ag){ if (now()<ag.end && c.act && c.act.type==='groom') return A.gw(c,{m:'מלקק',f:'מלקקת'})+' את '+A.catName(ag.o)+' 💞'; AG.delete(c); }
    if (pz) return A.gw(c,{m:'מתמתח',f:'מתמתחת'})+(pz.k==='wall'?' על הקיר 🧱':' 🙆');
    const a=c.act; if (!a || a.phase!=='do') return null; const v=VAR.get(a); if (!v) return null;
    const k=(v.settle && now()-v.t0<v.settle)?'loaf':v.k, f=a.fid!=null?A.F(a.fid):null, loc=f?' '+A.CD(f).loc:(a.here?'':'');
    if (k==='loaf') return A.gw(c,{m:'רובץ',f:'רובצת'})+loc+' 🍞';
    if (k==='sprawl') return A.gw(c,{m:'שרוע',f:'שרועה'})+loc+' 💤';
    if (k==='belly') return A.gw(c,{m:'ישן על הגב',f:'ישנה על הגב'})+loc+' 🐾';
    return null; }
  const ease=x=>x<0.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
  function legs(g,K,u,list,w){ g.lineCap='round'; for (const [x0,y0,x1,y1] of list){ g.beginPath(); g.moveTo(u*x0,u*y0); g.lineTo(u*x1,u*y1); g.lineWidth=u*(w||0.11); g.strokeStyle=K.c1; A.CTAIL(g); } }
  function paw(g,K,lk,u,x,y,ink){ A.ell(g,u*x,u*y,u*0.085,u*0.06); A.catPaint(g,lk==='tux'?K.c2:K.c1,u*x,u*y,u*0.09,ink,true); }
  function tailLine(g,K,lk,u){ g.strokeStyle= lk==='tortie'?K.c2:K.c1; g.lineWidth=u*(K.fluffy?0.2:K.thin?0.08:0.13); g.lineCap='round'; }
  function fluff(g,K,cx,cy,rx,ry,n){ if (!K.fluffy) return; g.fillStyle=K.c2; for (let i=0;i<n;i++){ const an=i/n*TAU; A.ell(g,cx+Math.cos(an)*rx,cy+Math.sin(an)*ry,rx*0.24,ry*0.3); g.fill(); } }
  function body(g,K,lk,k,u,W,HK,ink,t){
    const R0=u*0.3*HK, sleepy={lid:0.62};
    if (k==='belly'){ A.catBody(g,K,lk,'belly',u,W,HK,ink,t,null); return; }
    if (k==='loaf'){ const br=t||1;   // paws tucked under, tail wrapped round the front, eyes half shut
      tailLine(g,K,lk,u); g.beginPath(); g.moveTo(-u*0.4,-u*0.1); g.quadraticCurveTo(-u*0.1,u*0.08,u*0.36,u*0.0); A.CTAIL(g);
      fluff(g,K,0,-u*0.32,u*0.46*W,u*0.3,10);
      g.beginPath(); g.moveTo(-u*0.5*W,-u*0.05); g.bezierCurveTo(-u*0.56*W,-u*0.52*br,-u*0.16,-u*0.66*br,u*0.12,-u*0.62*br); g.bezierCurveTo(u*0.4,-u*0.58*br,u*0.5*W,-u*0.32,u*0.44*W,-u*0.03); g.closePath();
      A.catPaint(g,K.c1,0,-u*0.32,u*0.5,ink); A.bodyMarksTH(g,K,lk,-u*0.04,-u*0.34,u*0.4,u*0.24);
      if (lk==='tux'){ g.fillStyle=K.c2; A.ell(g,u*0.3,-u*0.18,u*0.12,u*0.14); g.fill(); }
      paw(g,K,lk,u,0.36,-0.02,ink);
      A.catHead(g,K,lk,u*0.34,-u*0.62*br-R0*0.35,R0,false,ink,0.35,sleepy); return; }
    if (k==='sprawl'){ const br=t||1, L=(K.long||1);   // flat on its side, legs out, head down
      tailLine(g,K,lk,u); g.beginPath(); g.moveTo(-u*0.5*L,-u*0.14); g.quadraticCurveTo(-u*0.8,-u*0.1,-u*0.98,u*0.02); A.CTAIL(g);
      legs(g,K,u,[[-0.32,-0.16,-0.48,0.08],[-0.18,-0.14,-0.22,0.1],[0.2,-0.18,0.46,0.02],[0.3,-0.2,0.6,-0.08]],0.1);
      fluff(g,K,0,-u*0.2,u*0.56*L,u*0.18,12);
      A.ell(g,0,-u*0.21,u*0.58*L*W,u*0.19*br); A.catPaint(g,K.c1,0,-u*0.21,u*0.55,ink); A.bodyMarksTH(g,K,lk,-u*0.02,-u*0.24,u*0.5,u*0.14);
      A.ell(g,u*0.05,-u*0.12,u*0.32*W,u*0.07); g.fillStyle= lk==='tux'?K.c2 : lk==='sphynx'?'#ffd9bd':'rgba(255,241,222,.55)'; g.fill();
      g.save(); g.translate(u*0.62*L,-u*0.2); g.rotate(0.42); A.catHead(g,K,lk,0,0,R0*0.96,true,ink,0.55,null); g.restore(); return; }
    if (k==='stretch'){   // front legs long on the floor, chest low, rear up, tail high (the "downward cat")
      const s=ease(Math.max(0,Math.min(1,Math.min(t/0.32,(1-t)/0.28))));
      const hipY=-u*(0.5+0.12*s), chestY=-u*(0.5-0.26*s), fx=u*(0.25+0.5*s);
      tailLine(g,K,lk,u); g.beginPath(); g.moveTo(-u*0.38,hipY+u*0.04); g.quadraticCurveTo(-u*0.62,hipY-u*0.3*s,-u*(0.5+0.08*s),hipY-u*(0.55+0.25*s)); A.CTAIL(g);
      legs(g,K,u,[[-0.3,hipY/u+0.08,-0.34,-0.02],[-0.2,hipY/u+0.08,-0.2,-0.02]]);
      g.beginPath(); g.moveTo(u*0.22,chestY/u*u+u*0.05); g.lineTo(fx,-u*0.04); g.lineWidth=u*0.11; g.strokeStyle=K.c1; A.CTAIL(g);
      g.beginPath(); g.moveTo(u*0.3,chestY+u*0.06); g.lineTo(fx+u*0.08,-u*0.03); A.CTAIL(g);
      paw(g,K,lk,u,fx/u,-0.035,ink); paw(g,K,lk,u,fx/u+0.09,-0.025,ink);
      const ang=Math.atan2(chestY-hipY,u*0.6), cx=u*0.0, cy=(hipY+chestY)/2;
      fluff(g,K,cx,cy,u*0.46,u*0.22,10);
      g.save(); g.translate(cx,cy); g.rotate(ang); A.ell(g,0,0,u*0.48*(K.long||1),u*0.22*W); A.catPaint(g,K.c1,0,0,u*0.48,ink); A.bodyMarksTH(g,K,lk,0,-u*0.02,u*0.42,u*0.16); g.restore();
      A.catHead(g,K,lk,u*(0.36+0.18*s),chestY-u*0.06-R0*0.4*(1-s),R0,s>0.55,ink,0.6,{lid:0.4+0.5*s,ebk:0.25*s}); return; }
    if (k==='wall'){   // up on the hind legs, leaning into the wall, front paws reaching high (the cat faces +x = the wall)
      const s=ease(Math.max(0,Math.min(1,Math.min(t/0.3,(1-t)/0.25))));
      const hip=[-u*0.08,-u*0.36], sh=[u*(0.16+0.12*s),-u*(0.9+0.45*s)], ax=sh[0]-hip[0], ay=sh[1]-hip[1], len=Math.hypot(ax,ay), ang=Math.atan2(ay,ax);
      tailLine(g,K,lk,u); g.beginPath(); g.moveTo(hip[0]-u*0.06,hip[1]+u*0.05); g.quadraticCurveTo(-u*0.55,-u*0.2,-u*0.66,u*0.0); A.CTAIL(g);
      legs(g,K,u,[[-0.16,-0.36,-0.2,-0.02],[0.0,-0.36,0.04,-0.02]]); paw(g,K,lk,u,-0.2,-0.02,ink); paw(g,K,lk,u,0.05,-0.02,ink);
      const mx=(hip[0]+sh[0])/2, my=(hip[1]+sh[1])/2;
      if (K.fluffy){ g.save(); g.translate(mx,my); g.rotate(ang); fluff(g,K,0,0,len*0.55,u*0.24,10); g.restore(); }
      g.save(); g.translate(mx,my); g.rotate(ang); A.ell(g,0,0,len*0.56*(K.long||1),u*0.25*W); A.catPaint(g,K.c1,0,0,u*0.45,ink); A.bodyMarksTH(g,K,lk,0,0,len*0.48,u*0.18); g.restore();
      const p1=[sh[0]+u*0.3,sh[1]-u*(0.2+0.25*s)], p2=[sh[0]+u*0.22,sh[1]-u*(0.05+0.18*s)];
      g.lineWidth=u*0.1; g.strokeStyle=K.c1; g.lineCap='round';
      for (const q of [p2,p1]){ g.beginPath(); g.moveTo(sh[0]+u*0.02,sh[1]+u*0.08); g.lineTo(q[0],q[1]); A.CTAIL(g); paw(g,K,lk,u,q[0]/u,q[1]/u,ink); }
      A.catHead(g,K,lk,sh[0]+u*0.04,sh[1]-R0*0.55,R0,s>0.65,ink,0.75,{lid:0.25+0.65*s}); return; }
  }
  function plant(g,f,d,cx,cy){ const st=stage(f), P=A.P, HW=A.HW, sh=A.shade;
    A.footShadow(g,cx-0.25,cy-0.2,cx+0.25,cy+0.3,0.14);
    A.cyl(g,cx,cy+0.05,0,0.3,0.2,'#da632a','#f28137'); A.disk(g,cx,cy+0.05,0.302,0.16,'#78461b');
    const mix=(c,k)=>{ const n=parseInt(c.slice(1),16), r=n>>16&255, gg=n>>8&255, b=n&255, T=[176,142,64]; const m=(a,z)=>Math.round(a+(z-a)*k); return `rgb(${m(r,T[0])},${m(gg,T[1])},${m(b,T[2])})`; };
    const dry=[0,0.28,0.62,0.95][st], droop=[0,0.25,0.6,0.9][st], col=mix(d.leaf,dry);
    if (st>=2){ g.fillStyle=mix(d.leaf,Math.min(1,dry+0.15)); for (const [ox,oy,an] of [[0.3,0.28,0.5],[-0.26,0.34,2.1],[0.12,0.42,1.2]].slice(0,st)){ const q=P(cx+ox,cy+oy,0.005); g.beginPath(); g.ellipse(q[0],q[1],HW*0.1,HW*0.05,an,0,7); g.fill(); } }
    if (f.type==='melissa'){   // cat grass: dense thin blades
      const n=st===3?10:18; g.lineCap='round';
      for (let i=0;i<n;i++){ const an=i*2.39, r=0.02+0.12*((i*37%10)/10), bx=cx+Math.cos(an)*r, by=cy+0.05+Math.sin(an)*r, b=P(bx,by,0.3), h=0.42+0.22*((i*53%10)/10);
        const tipx=bx+Math.cos(an)*(0.05+droop*0.22), tipy=by+Math.sin(an)*(0.05+droop*0.22), tz=0.3+h*(1-droop*0.75), tp=P(tipx,tipy,tz), m=P((bx+tipx)/2,(by+tipy)/2,0.3+h*(1-droop*0.3));
        g.strokeStyle=i%4===0?sh(col,1.15):col; g.lineWidth=Math.max(0.8,HW*0.035); g.beginPath(); g.moveTo(b[0],b[1]); g.quadraticCurveTo(m[0],m[1],tp[0],tp[1]); g.stroke(); }
      return true; }
    if (f.type==='mint'){   // spider plant: long arching striped leaves spilling over the rim
      const n=st===3?6:11; g.lineCap='round';
      for (let i=0;i<n;i++){ const an=i*2.39+0.3, L=0.26+0.12*((i*41%10)/10), b=P(cx,cy+0.05,0.31), up=0.3+0.32*(1-droop)*(0.6+0.4*((i*7%5)/5));
        const mx=cx+Math.cos(an)*L*0.55, my=cy+0.05+Math.sin(an)*L*0.55, ex=cx+Math.cos(an)*L, ey=cy+0.05+Math.sin(an)*L, m=P(mx,my,up+0.18), e=P(ex,ey,Math.max(0.05,0.32-droop*0.25-0.08));
        g.strokeStyle=col; g.lineWidth=Math.max(1,HW*0.075); g.beginPath(); g.moveTo(b[0],b[1]); g.quadraticCurveTo(m[0],m[1],e[0],e[1]); g.stroke();
        g.strokeStyle=st>=2?'rgba(236,222,170,.55)':'rgba(250,246,214,.9)'; g.lineWidth=Math.max(0.5,HW*0.022); g.stroke();
        if (st>=1){ g.fillStyle='#9a6b2f'; g.beginPath(); g.arc(e[0],e[1],Math.max(0.8,HW*0.03),0,7); g.fill(); } }
      if (st===0){ const q=P(cx+0.3,cy+0.32,0.08); g.fillStyle=col; for (let j=0;j<5;j++){ g.beginPath(); g.ellipse(q[0]+Math.cos(j*1.3)*HW*0.06,q[1]+Math.sin(j*1.3)*HW*0.03,HW*0.07,HW*0.025,j*1.3,0,7); g.fill(); } }   // a baby plantlet
      return true; }
    const n=st===3?6:11;
    for (let i=0;i<n;i++){ const an=i*2.39, r=0.06+(0.14+droop*0.08)*((i*37%10)/10), p=P(cx+Math.cos(an)*r,cy+0.05+Math.sin(an)*r,(0.36+0.12*((i*53%10)/10))*(1-droop*0.35));
      g.fillStyle=i%3===0?sh(col,1.18):col; g.beginPath(); g.ellipse(p[0],p[1],HW*0.16*(1-droop*0.25),HW*0.1*(1-droop*0.4),an,0,7); g.fill(); }
    if (st<2){ g.fillStyle='#c98abf'; for (const [ox,oy] of [[-0.06,0],[0.08,0.05],[0,-0.06]]){ const p=P(cx+ox,cy+oy,0.55-droop*0.15); g.beginPath(); g.arc(p[0],p[1],HW*0.06,0,7); g.fill(); } }
    return true; }
  return { tire:TIRE, get nap(){ return NAP*(nightNow()?NIGHT:1); }, spd:c=>ZM.has(c)&&c.act&&c.act.zm&&c.act.phase==='walk'?2.3:1, tick, pose, body, text, plant, stage, water, wore, WATER_COST, WATER_ADD, _pz:PZ,
    test:{ startPose:(i,k,ms)=>{ const c=A.S.cats[i]; startPose(c,k,ms||2800,{fl:1}); }, backWall:(i)=>backWall(A.S.cats[i]), zoom:(i)=>{ const c=A.S.cats[i]; ZM.set(c,{n:4}); c.cool=Math.max(c.cool||0,1); }, zm:(i)=>ZM.has(A.S.cats[i]), ag:(i)=>!!AG.get(A.S.cats[i]), variant:(i,k)=>{ const c=A.S.cats[i]; PZ.delete(c); if (c.act) VAR.set(c.act,{k,settle:0,t0:now(),roll:1e12}); } } };
};
