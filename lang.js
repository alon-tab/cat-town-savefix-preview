/* בית החתולים 0.5.3 — "📖 שפת החתולים" in motion.
   One drawing per behaviour, shared by the guide cards AND by the cats in the house (lazy-loaded: 0 KB at start).
   Cartoon timing: anticipation → action (ease-out-back overshoot) → hold → settle; every card loops in 2.4–3.2 s. */
window.CTLANG=function(A){
'use strict';
const TAU=Math.PI*2, PI=Math.PI;
const cl=v=>v<0?0:v>1?1:v, seg=(p,a,b)=>cl((p-a)/(b-a)), io=x=>0.5-0.5*Math.cos(PI*cl(x)), lerp=(a,b,t)=>a+(b-a)*t;
const oB=x=>{ x=cl(x); const s=1.9; return 1+(s+1)*Math.pow(x-1,3)+s*Math.pow(x-1,2); };
const ein=x=>{ x=cl(x); return x*x*x; }, eout=x=>{ x=cl(x); return 1-Math.pow(1-x,3); };
const LOOP={ tail:2.8, blink:3.0, knead:2.4, ears:2.8, purr:2.4, hiss:2.6, chirp:2.8, belly:3.2 };
const CUES={ tail:[[1.3,'meow']], blink:[[1.25,'mrrp']], knead:[[0.05,'purr']], ears:[[0.45,'growl']], purr:[[0.05,'purr']], hiss:[[0.55,'hiss']], chirp:[[0.5,'chirp'],[1.6,'chirp']], belly:[[1.6,'swat']] };
const HCUES={ tail:[[0.35,'meow']], blink:[[1.25,'mrrp']], knead:[[0.05,'purr']], ears:[[0.45,'growl']], purr:[[0.05,'purr']], hiss:[[0.55,'hiss']], chirp:[[0.5,'chirp'],[1.6,'chirp']], belly:[[0.6,'mrrp']] };
const {catHead,catPaint,ell,bodyMarksTH,CTAIL,shade,LOOK,TH}=A;
let FL=1;   // current horizontal flip (text is never mirrored)
function fur(g,col,w){ g.strokeStyle=col; g.lineWidth=w; g.lineCap='round'; g.lineJoin='round'; CTAIL(g); }
function chain(x,y,a,len,bends){ const n=bends.length, pts=[[x,y]], s=len/n; for (let i=0;i<n;i++){ a+=bends[i]; x+=Math.cos(a)*s; y+=Math.sin(a)*s; pts.push([x,y]); } return pts; }
function smooth(g,pts){ g.beginPath(); g.moveTo(pts[0][0],pts[0][1]);
  for (let i=1;i<pts.length-1;i++){ const last=i===pts.length-2, ex=last?pts[i+1][0]:(pts[i][0]+pts[i+1][0])/2, ey=last?pts[i+1][1]:(pts[i][1]+pts[i+1][1])/2; g.quadraticCurveTo(pts[i][0],pts[i][1],ex,ey); }
  if (pts.length===2) g.lineTo(pts[1][0],pts[1][1]); }
function tail(g,C,pts,wk){ smooth(g,pts); fur(g,C.tc,C.tw*(wk||1)); }
function brush(g,C,pts,puff){ // bottle-brush tail: a fat, bristly tube (not a cone), rounded at the tip
  const sp=[]; for (let i=0;i<pts.length-1;i++){ const a=pts[i], b=pts[i+1]; for (let k=0;k<5;k++){ const t=k/5; sp.push([a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, Math.atan2(b[1]-a[1],b[0]-a[0])]); } }
  const e=pts[pts.length-1]; sp.push([e[0],e[1],sp[sp.length-1][2]]);
  const R1=C.tw*(0.55+1.05*puff), Lp=[], Rp=[];
  sp.forEach((q,i)=>{ const f=i/(sp.length-1), body=Math.min(1,0.72+f*0.9)*(f>0.85?1-(f-0.85)*1.6:1), r=R1*body*(i%2?1:0.8), nx=-Math.sin(q[2]), ny=Math.cos(q[2]);
    Lp.push([q[0]+nx*r,q[1]+ny*r]); Rp.push([q[0]-nx*r*(i%2?0.8:1),q[1]-ny*r*(i%2?0.8:1)]); });
  const ea=sp[sp.length-1][2]; g.beginPath(); g.moveTo(Lp[0][0],Lp[0][1]); for (const q of Lp) g.lineTo(q[0],q[1]);
  for (let k=1;k<6;k++){ const a=ea+PI/2-k*PI/6, r=R1*0.75*(k%2?1.12:0.9); g.lineTo(e[0]+Math.cos(ea)*R1*0.2+Math.cos(a)*r, e[1]+Math.sin(ea)*R1*0.2+Math.sin(a)*r); }
  for (let i=Rp.length-1;i>=0;i--) g.lineTo(Rp[i][0],Rp[i][1]); g.closePath();
  g.fillStyle=C.tc; g.fill(); g.strokeStyle='rgba(64,32,14,.5)'; g.lineWidth=Math.max(0.8,C.u*0.028); g.lineJoin='round'; g.stroke();
  g.strokeStyle='rgba(255,248,235,.28)'; g.lineWidth=C.tw*0.35; smooth(g,pts); g.stroke(); }
function shadow(g,C,w,a){ g.save(); g.scale(1,0.4); const r=C.u*0.62*C.W*(w||1), gr=g.createRadialGradient(0,0,0,0,0,r); gr.addColorStop(0,`rgba(40,18,6,${a||0.35})`); gr.addColorStop(1,'rgba(40,18,6,0)'); g.fillStyle=gr; g.beginPath(); g.arc(0,0,r,0,7); g.fill(); g.restore(); }
function heart(g,x,y,s,col,al){ if (al<=0.01||s<=0.01) return; g.save(); g.globalAlpha=al; g.translate(x,y); g.scale(s,s); g.beginPath(); g.moveTo(0,0.35); g.bezierCurveTo(-0.15,0.2,-0.55,0,-0.5,-0.28); g.bezierCurveTo(-0.45,-0.58,-0.08,-0.6,0,-0.3); g.bezierCurveTo(0.08,-0.6,0.45,-0.58,0.5,-0.28); g.bezierCurveTo(0.55,0,0.15,0.2,0,0.35); g.closePath();
  g.fillStyle=col||'#e8566b'; g.fill(); g.lineWidth=0.07; g.strokeStyle='rgba(120,30,40,.6)'; g.stroke(); g.fillStyle='rgba(255,255,255,.7)'; ell(g,-0.24,-0.3,0.09,0.06,-0.6); g.fill(); g.restore(); }
function say(g,txt,x,y,size,col,al,sc){ if (al<=0.01) return; g.save(); g.globalAlpha=al; g.translate(x,y); g.scale(FL,1); if (sc!=null) g.scale(sc,sc); g.font=`800 ${size}px "Varela Round",system-ui,sans-serif`; g.textAlign='center'; g.textBaseline='middle'; g.direction='ltr';
  g.lineJoin='round'; g.lineWidth=size*0.28; g.strokeStyle='rgba(255,252,246,.95)'; g.strokeText(txt,0,0); g.fillStyle=col; g.fillText(txt,0,0); g.restore(); }
function head(g,C,x,y,o){ const R=C.u*0.33*C.HK*(o.k||1); g.save(); g.translate(x,y); if (o.rot) g.rotate(o.rot); catHead(g,C.K,C.lk,0,0,R,!!o.closed,C.ink,o.face==null?0.25:o.face,o.X||null); g.restore(); return R; }
function paw(g,C,x,y,pads,rot){ ell(g,x,y,C.u*0.1,C.u*0.068,rot||0); catPaint(g,C.pc,x,y,C.u*0.1,C.ink,true);
  if (pads){ g.fillStyle='#f29aa8'; ell(g,x,y+C.u*0.012,C.u*0.04,C.u*0.03); g.fill(); for (const d of [-1,0,1]){ ell(g,x+d*C.u*0.045,y-C.u*0.035,C.u*0.017,C.u*0.015); g.fill(); } } }
function bellyCol(C){ return C.lk==='tux'?C.K.c2 : C.lk==='sphynx'?'#ffd9bd' : 'rgba(255,241,222,.82)'; }
function sit(g,C,o){
  const u=C.u, W=C.W*(o.wk||1), K=C.K, lk=C.lk, h=o.h||1, ln=(o.lean||0)*u;
  if (o.tailFront) {} else if (o.tailFn) o.tailFn(g); else tail(g,C,[[-u*0.22,-u*0.1],[-u*0.55,-u*0.05],[-u*0.5,-u*0.45]]);
  if (K.fluffy){ g.fillStyle=K.c2; for (let i=0;i<12;i++){ const an=i/12*TAU; ell(g,ln*0.5+Math.cos(an)*u*0.36*W,-u*0.42*h+Math.sin(an)*u*0.4*h,u*0.12,u*0.11); g.fill(); } }
  g.beginPath(); g.moveTo(-u*0.3*W,-u*0.04); g.bezierCurveTo(-u*0.42*W,-u*0.5*h,-u*0.22*W+ln,-u*0.86*h,ln,-u*0.86*h); g.bezierCurveTo(u*0.22*W+ln,-u*0.86*h,u*0.42*W,-u*0.5*h,u*0.3*W,-u*0.04); g.closePath();
  catPaint(g,K.c1,ln*0.5,-u*0.42*h,u*0.45,C.ink);
  bodyMarksTH(g,K,lk,u*0.04+ln*0.5,-u*0.4*h,u*0.3,u*0.36*h);
  if (lk==='tux'){ g.fillStyle=K.c2; ell(g,u*0.08+ln*0.6,-u*0.42*h,u*0.15,u*0.26*h); g.fill(); }
  if (o.tailFront && o.tailFn) o.tailFn(g);
  const pw=o.paws||[[-0.1,0],[0.16,0]];
  if (o.legs) for (const [px,dy] of pw){ g.beginPath(); g.moveTo(u*px*0.8+ln*0.5,-u*0.42*h); g.lineTo(u*px+ln*0.15,-u*0.07+dy*u); fur(g,C.pc,u*0.12); }
  for (const [px,dy] of pw) paw(g,C,u*px+ln*0.15,-u*0.05+dy*u,o.legs&&dy<-0.05);
  const hd=o.hd||{}; return head(g,C,u*0.05+ln+(hd.dx||0)*u,-u*0.86*h-u*0.33*C.HK*0.55+(hd.dy||0)*u,hd);
}
function stand(g,C,o){
  const u=C.u, K=C.K, lk=C.lk, a=o.arch||0, L=0.5*(K.long||1)*(1-a*0.1), lift=(o.lift||0)+a*0.14, pf=o.puff||0;
  const yb=-(0.3+lift)*u, peak=-(0.7+lift+a*0.28)*u, pz=pf*u*0.06, amp=o.amp==null?0.08:o.amp, ph=o.ph||0;
  const legs=[[-0.3,0,1],[0.3,PI,1],[-0.22,PI,0],[0.38,0,0]];
  const foot=(lx,off)=>{ const sw=Math.sin(ph+off)*u*amp; return [u*lx*(1-a*0.12)+sw+(a?(lx<0?-1:1)*u*0.04*a:0), -u*0.02-Math.max(0,-Math.cos(ph+off))*u*amp*0.6]; };
  for (const [lx,off,far] of legs){ const [fx,fy]=foot(lx,off); g.beginPath(); g.moveTo(u*lx*(1-a*0.12),yb-u*0.08); g.lineTo(fx,fy); fur(g,far?shade(K.c1,0.8):K.c1,u*0.115); }
  for (const [lx,off,far] of legs){ if (far) continue; const [fx,fy]=foot(lx,off); paw(g,C,fx,fy,false); }
  if (o.tailPts){ if (o.brush) brush(g,C,o.tailPts,pf); else tail(g,C,o.tailPts); }
  const c1=[[-L*u,yb-u*0.1],[-L*u-pz,yb-u*0.32-a*u*0.1-pz],[-L*u*0.45,peak-pz],[0,peak-pz]], c2=[[0,peak-pz],[L*u*0.5,peak-pz],[L*u+pz*0.5,yb-u*0.34],[L*u,yb-u*0.08]];
  if (pf>0.05){ // puffed fur: little spikes standing up all along the back
    const bz=(c,t)=>{ const m=1-t; return [m*m*m*c[0][0]+3*m*m*t*c[1][0]+3*m*t*t*c[2][0]+t*t*t*c[3][0], m*m*m*c[0][1]+3*m*m*t*c[1][1]+3*m*t*t*c[2][1]+t*t*t*c[3][1]]; };
    g.fillStyle=K.c1; g.strokeStyle='rgba(64,32,14,.5)'; g.lineWidth=Math.max(0.7,u*0.022); g.lineJoin='round';
    g.beginPath(); for (const c of [c1,c2]) for (let i=0;i<9;i++){ const t=(i+0.5)/9, q=bz(c,t), q2=bz(c,Math.min(1,t+0.02)), an=Math.atan2(q2[1]-q[1],q2[0]-q[0])-PI/2, len=u*(0.07+0.05*((i*7)%3)/2)*pf, bw=u*0.05;
      g.moveTo(q[0]+Math.cos(an+PI/2)*bw,q[1]+Math.sin(an+PI/2)*bw); g.lineTo(q[0]+Math.cos(an)*len*1.6+Math.cos(an+PI/2)*bw*0.3,q[1]+Math.sin(an)*len*1.6); g.lineTo(q[0]-Math.cos(an+PI/2)*bw,q[1]-Math.sin(an+PI/2)*bw); g.closePath(); } g.fill(); g.stroke(); }
  g.beginPath(); g.moveTo(c1[0][0],c1[0][1]); g.bezierCurveTo(c1[1][0],c1[1][1],c1[2][0],c1[2][1],c1[3][0],c1[3][1]); g.bezierCurveTo(c2[1][0],c2[1][1],c2[2][0],c2[2][1],c2[3][0],c2[3][1]);
  g.bezierCurveTo(L*u*0.9,yb+u*0.08-a*u*0.1,-L*u*0.9,yb+u*0.08-a*u*0.1,-L*u,yb-u*0.1); g.closePath();
  catPaint(g,K.c1,0,(yb+peak)/2,u*0.5,C.ink);
  bodyMarksTH(g,K,lk,0,(yb+peak)/2-u*0.02,L*u*0.9,(yb-peak)*0.42);
  const hd=o.hd||{}; return head(g,C,L*u*0.98+(hd.dx||0)*u,yb-u*0.32-u*0.1+(hd.dy||0)*u,Object.assign({face:0.6,k:0.92},hd));
}
const BEH={
  tail(g,C,p,H){ const u=C.u;
    const walkEnd=H?0:1.05, rk=oB(seg(p,walkEnd+(H?0.05:0),walkEnd+(H?0.55:0.5))), qv=seg(p,walkEnd+0.45,walkEnd+0.6)*(H?1:1-seg(p,2.45,2.7));
    const walking=H?H.pose==='walk':p<walkEnd, x=H?0:lerp(-u*1.1,0,eout(p/walkEnd));
    if (!H && x) g.translate(x,0);
    const ph=H?p*11:Math.min(p,walkEnd)*11;
    const tremble=Math.sin(p*42)*0.16*qv, tremble2=Math.sin(p*42+1.2)*0.12*qv;
    const pts=chain(-u*0.44,-u*0.52,lerp(PI-0.25,PI*1.5-0.1,rk),u*lerp(0.75,0.95,rk),[lerp(0.28,0,rk),lerp(0.28,0,rk),lerp(0.2,0.03,rk),lerp(0.15,0.3+tremble2,rk),lerp(0.1,0.75+tremble,rk),lerp(0.05,0.95+tremble*1.4,rk)]);
    shadowAt(g,C,0);
    stand(g,C,{ph, amp:walking?0.09:0, tailPts:pts, hd:{dy:-0.07*rk, rot:-0.12*rk, face:lerp(0.6,0.35,rk)}});
    if (qv>0){ const tp=pts[pts.length-1]; g.strokeStyle=`rgba(232,146,90,${0.85*qv})`; g.lineWidth=Math.max(1,u*0.035); g.lineCap='round';
      for (const s of [-1,1]){ g.beginPath(); g.arc(tp[0],tp[1],u*(0.16+0.03*Math.sin(p*30)),s>0?-0.6:PI-0.6,s>0?0.6:PI+0.6); g.stroke(); } }
    const hq=seg(p,walkEnd+0.5,walkEnd+1.5); heart(g,u*0.75,-u*(1.45+hq*0.4),u*0.3*oB(seg(p,walkEnd+0.5,walkEnd+0.75)),'#e8566b',1-seg(hq,0.6,1));
  },
  blink(g,C,p,H){ const u=C.u;
    const lid=io(seg(p,0.3,1.05))-io(seg(p,1.8,2.55)), tilt=0.22*(io(seg(p,0.25,1.0))-io(seg(p,1.95,2.7)));
    const curl=[[-u*0.2,-u*0.06],[-u*0.45,-u*0.0],[-u*0.2,u*0.07],[u*0.25,u*0.06]];
    shadowAt(g,C,0); sit(g,C,{tailFront:1, tailFn:g2=>tail(g,C,curl), hd:{rot:tilt, dy:0.03*lid, face:0.05, X:{lid}}});
    const hq=seg(p,1.05,2.6); heart(g,u*0.55,-u*(1.55+hq*0.45),u*0.42*oB(seg(p,1.05,1.4))*(1-0.15*Math.sin(p*9)*seg(p,1.4,2)),'#e8566b',1-seg(hq,0.65,1));
    heart(g,u*0.85,-u*(1.3+seg(p,1.35,2.6)*0.5),u*0.22*oB(seg(p,1.35,1.65)),'#f28a9b',1-seg(p,2.2,2.7));
  },
  knead(g,C,p,H){ const u=C.u;
    const press=t=>{ t=((t%1.2)+1.2)%1.2; return t<0.22 ? -io(t/0.22) : t<0.4 ? lerp(-1,1,ein((t-0.22)/0.18)) : t<0.62 ? 1 : 1-io((t-0.62)/0.35); };
    const pl=press(p), pr=press(p-0.6), dl=Math.max(0,pl), dr=Math.max(0,pr);
    const bw=u*(H?0.62:0.95), by=u*0.03;
    g.save(); ell(g,u*0.05,by,bw,u*0.2); const bg=g.createLinearGradient(0,by-u*0.2,0,by+u*0.2); bg.addColorStop(0,'#c9b6e4'); bg.addColorStop(1,'#a58fcd'); g.fillStyle=bg; g.fill(); g.strokeStyle='rgba(64,32,14,.4)'; g.lineWidth=Math.max(0.8,u*0.025); g.stroke();
    g.clip(); g.strokeStyle='rgba(255,255,255,.35)'; g.lineWidth=u*0.03; g.beginPath(); for (let i=-4;i<=4;i++){ g.moveTo(u*0.05+i*u*0.22-u*0.2,by-u*0.25); g.lineTo(u*0.05+i*u*0.22+u*0.2,by+u*0.25); g.moveTo(u*0.05+i*u*0.22+u*0.2,by-u*0.25); g.lineTo(u*0.05+i*u*0.22-u*0.2,by+u*0.25); } g.stroke();
    for (const [px,d] of [[-0.1,dl],[0.18,dr]]) if (d>0){ const gr=g.createRadialGradient(u*px,by-u*0.02,0,u*px,by-u*0.02,u*0.24*(0.6+0.4*d)); gr.addColorStop(0,`rgba(60,30,90,${0.6*d})`); gr.addColorStop(1,'rgba(60,30,90,0)'); g.fillStyle=gr; ell(g,u*px,by-u*0.02,u*0.22,u*0.1); g.fill();
      g.strokeStyle=`rgba(90,60,130,${0.6*d})`; g.lineWidth=u*0.025; for (const s of [-1,1]){ g.beginPath(); g.moveTo(u*px+s*u*0.12,by-u*0.06); g.quadraticCurveTo(u*px+s*u*0.2,by-u*0.01,u*px+s*u*0.14,by+u*0.05); g.stroke(); } }
    g.restore();
    const sway=(pl-pr)*0.045;
    sit(g,C,{legs:1, lean:sway*1.4+0.05, h:1-0.03*(dl+dr), paws:[[-0.1,-0.24*Math.max(0,-pl)+0.05*dl],[0.18,-0.24*Math.max(0,-pr)+0.05*dr]], hd:{rot:sway*1.5, face:0.15, X:{lid:0.62}}, tailFn:g2=>tail(g,C,[[-u*0.22,-u*0.1],[-u*0.55,-u*0.05],[-u*0.5,-u*(0.42+0.05*Math.sin(p*3))]])});
    purrLines(g,C,p,0.75);
    const hq=(p*0.7)%1; heart(g,u*0.6,-u*(1.45+hq*0.4),u*0.2,'#e8566b',(1-hq)*0.9);
  },
  ears(g,C,p,H){ const u=C.u;
    const ek=io(seg(p,0.3,0.62))-io(seg(p,2.25,2.65)), low=io(seg(p,0.42,0.8))-io(seg(p,2.2,2.6));
    const lash=Math.sin(p*11)*ek, pts=chain(-u*0.25,-u*0.08,PI+0.05,u*0.8,[0.05,0.05+lash*0.35,lash*0.5,lash*0.6,lash*0.5]);
    shadowAt(g,C,0);
    const R=sit(g,C,{h:1-0.26*low, wk:1+0.12*low, tailFn:g2=>tail(g,C,pts), hd:{dy:0.12*low, face:0.3, X:{ebk:ek, lid:0.38*ek}}});
    if (ek>0.3){ const tp=pts[pts.length-1]; g.strokeStyle=`rgba(74,59,48,${0.7*ek})`; g.lineWidth=Math.max(1,u*0.03); g.lineCap='round';
      for (const s of [-1,1]){ g.beginPath(); g.moveTo(tp[0]-u*0.05,tp[1]+s*u*0.16); g.quadraticCurveTo(tp[0]-u*0.2,tp[1]+s*u*0.2,tp[0]-u*0.3,tp[1]+s*u*0.12); g.stroke(); } }
    const hy=-u*(0.86*(1-0.26*low))-R*1.4;
    if (ek>0.4){ const s=u*0.2*oB(seg(p,0.55,0.8)); g.save(); g.translate(u*0.48,hy); g.strokeStyle='#d0453a'; g.lineWidth=Math.max(1.2,u*0.05); g.lineCap='round';
      for (let i=0;i<4;i++){ g.rotate(PI/2); g.beginPath(); g.moveTo(s*0.35,-s*0.35); g.quadraticCurveTo(s*0.15,-s*0.15,s*0.35,s*0.0); g.stroke(); } g.restore(); }
  },
  purr(g,C,p,H){ const u=C.u, br=1+0.085*Math.sin(p*TAU/1.2), jit=Math.sin(p*95)*u*0.012;
    shadowAt(g,C,0,1.1); g.save(); g.translate(jit,0); A.catBody(g,C.K,C.lk,'sleep',u,C.W,C.HK,C.ink,br,null); g.restore();
    purrLines(g,C,p,1.1,true);
    const q=(p*0.8)%1; say(g,'ררר',u*0.15,-u*(1.0+q*0.35),Math.max(8,u*0.3),'#d9763f',(1-q)*0.95);
  },
  hiss(g,C,p,H){ const u=C.u;
    const crouch=io(seg(p,0.05,0.3))*(1-seg(p,0.3,0.45)), ak=oB(seg(p,0.3,0.62))*(1-io(seg(p,1.95,2.5))), mo=seg(p,0.5,0.62)*(1-seg(p,1.75,1.95));
    const hop=seg(p,0.95,1.35), hx=-u*0.32*io(hop)*(1-io(seg(p,1.95,2.55))), hy=-Math.sin(hop*PI)*u*0.2, trem=ak>0.8?Math.sin(p*70)*u*0.012:0;
    g.translate(hx+trem,hy+crouch*u*0.06);
    shadowAt(g,C,-hy,1);
    const pts=chain(-u*0.48,-u*(0.5+0.3*ak),lerp(PI-0.35,PI*1.5-0.25,ak),u*lerp(0.72,0.85,ak),[lerp(0.25,-0.08,ak),lerp(0.25,-0.05,ak),lerp(0.2,0.12,ak),lerp(0.15,0.3,ak)]);
    stand(g,C,{amp:0, arch:ak, puff:ak, brush:ak>0.12, tailPts:pts, lift:-crouch*0.08, hd:{dy:0.1*ak, rot:0.15*ak, face:0.7, X:{ebk:ak, mo:mo}}});
    if (mo>0.5){ const s=oB(seg(p,0.55,0.75)); say(g,'!ששש',u*0.98,-u*(1.35+0.05*Math.sin(p*40)),Math.max(10,u*0.42),'#b4462f',1,s);
      g.strokeStyle='rgba(180,70,47,.8)'; g.lineWidth=Math.max(1,u*0.04); g.lineCap='round'; for (const a of [-0.35,0,0.35]){ const r0=u*0.72, r1=u*(0.9+0.06*Math.sin(p*30+a*5)); g.beginPath(); g.moveTo(u*0.55+Math.cos(a)*r0*0.4,-u*0.62+Math.sin(a)*r0*0.4); g.lineTo(u*0.55+Math.cos(a)*r1*0.55,-u*0.62+Math.sin(a)*r1*0.55); g.stroke(); } }
  },
  chirp(g,C,p,H){ const u=C.u;
    const bt=p/2.8, bx=H? u*(0.75+0.35*Math.sin(bt*TAU)) : u*(0.95+0.32*Math.sin(bt*TAU)), byy=H? -u*(1.7+0.18*Math.abs(Math.sin(bt*TAU*3))) : -u*(1.38+0.16*Math.abs(Math.sin(bt*TAU*3))), moving=Math.abs(Math.cos(bt*TAU))>0.25;
    if (!H){ // window with sky, a sill and a cross bar
      const x0=u*0.55,y0=-u*2.05,w=u*0.95,hh=u*1.05; const sk=g.createLinearGradient(0,y0,0,y0+hh); sk.addColorStop(0,'#a9d8f2'); sk.addColorStop(1,'#e9f6fb'); g.fillStyle=sk; g.fillRect(x0,y0,w,hh);
      g.fillStyle='rgba(255,255,255,.8)'; ell(g,x0+w*0.3,y0+hh*0.3,u*0.16,u*0.06); g.fill(); ell(g,x0+w*0.42,y0+hh*0.26,u*0.12,u*0.07); g.fill();
      g.strokeStyle='#a5683a'; g.lineWidth=u*0.07; g.strokeRect(x0,y0,w,hh); g.lineWidth=u*0.04; g.beginPath(); g.moveTo(x0+w/2,y0); g.lineTo(x0+w/2,y0+hh); g.moveTo(x0,y0+hh*0.5); g.lineTo(x0+w,y0+hh*0.5); g.stroke();
      g.fillStyle='#c27f47'; g.fillRect(x0-u*0.08,y0+hh,w+u*0.16,u*0.08); g.strokeStyle='rgba(64,32,14,.45)'; g.lineWidth=Math.max(0.8,u*0.025); g.strokeRect(x0-u*0.08,y0+hh,w+u*0.16,u*0.08); }
    bird(g,u,bx,byy,p,moving,Math.cos(bt*TAU)>0?1:-1);
    const chat=(seg(p,0.4,0.5)-seg(p,1.2,1.3))+(seg(p,1.5,1.6)-seg(p,2.3,2.4)), mo=chat>0.5?((p*16)%1<0.5?0.75:0.1):0.08;
    const twitch=Math.sin(p*34)*0.5*(0.6+0.4*Math.sin(p*3)), pts=chain(-u*0.22,-u*0.08,PI-0.05,u*0.75,[0.05,0.05,0.1,0.3+twitch*0.5,0.5+twitch]);
    shadowAt(g,C,0);
    const look=Math.atan2(byy-(-u*1.2),bx)*0.35;
    sit(g,C,{h:0.97, lean:0.08, tailFn:g2=>tail(g,C,pts), hd:{rot:clampR(look*2.2), dx:0.04, face:0.85, X:{mo}}});
    if (chat>0.5){ const q=(p*2.2)%1; say(g,'ק־ק־ק',u*0.15,-u*(1.62+q*0.12),Math.max(8,u*0.27),'#5f7fb3',0.95); }
  },
  belly(g,C,p,H){ const u=C.u;
    const roll=H? oB(seg(p,0.05,0.4)) : oB(seg(p,0.45,0.8));
    let grab=0, kick=0, handT=0, away=0;
    if (H){ const q=(p-0.6)%1.8; kick=p>0.6 && q<0.6 ? Math.sin(q/0.6*PI) : 0; }
    else { handT=io(seg(p,0.95,1.58)); grab=seg(p,1.55,1.62)*(1-seg(p,2.35,2.45)); kick=grab; away=ein(seg(p,2.35,2.75)); }
    shadowAt(g,C,0,1.15);
    const r0=H?0.05:0.45, sq=seg(p,r0-0.2,r0)*(p<r0?1:0);
    if (p<r0){ g.save(); g.translate(0,0); g.scale(1+0.08*sq,1-0.14*sq); A.catBody(g,C.K,C.lk,'sleep',u,C.W,C.HK,C.ink,1,null); g.restore(); return; }
    const rk=seg(p,r0,r0+0.32), swo=1-seg(p,r0+0.15,r0+0.5);
    if (swo>0){ g.strokeStyle=`rgba(232,146,90,${0.8*swo})`; g.lineWidth=Math.max(1,u*0.045); g.lineCap='round'; for (const rr of [0.62,0.78]){ g.beginPath(); g.arc(0,-u*0.3,u*rr,PI*1.15,PI*1.15+PI*0.75*eout(rk)); g.stroke(); } }
    g.save(); g.translate(0,-u*0.22); g.rotate(0.9*(1-roll)); g.scale(1,0.85+0.15*roll); g.translate(0,u*0.22);
    tail(g,C,[[-u*0.45,-u*0.16],[-u*0.85,-u*0.1],[-u*(0.82+0.06*Math.sin(p*4)),-u*0.36]]);
    const kk=t=>Math.sin(p*38+t)*0.45*kick;
    const legs=[ [-0.3,-PI/2-0.25+kk(0)-0.2*grab, 0.42,1], [-0.14,-PI/2-0.05+kk(1.6)-0.15*grab, 0.4,1] ];
    const fr=[ [0.14,-PI/2+lerp(Math.sin(p*5)*0.15,0.55,grab), 0.34,0], [0.3,-PI/2+lerp(Math.sin(p*5+1.3)*0.15,0.15,grab), 0.33,0] ];
    if (C.K.fluffy){ g.fillStyle=C.K.c2; for (let i=0;i<10;i++){ const an=i/9*PI; ell(g,Math.cos(an)*u*0.5*C.W,-u*0.22+Math.sin(an)*u*0.2,u*0.12,u*0.1); g.fill(); } }
    for (const [lx,a,len] of legs) limb(g,C,u*lx,-u*0.3,a,u*len,true);
    ell(g,0,-u*0.24,u*0.54*C.W,u*0.23); catPaint(g,C.K.c1,0,-u*0.24,u*0.54,C.ink);
    ell(g,u*0.02,-u*0.34,u*0.36*C.W,u*0.12); g.fillStyle=bellyCol(C); g.fill();
    for (const [lx,a,len] of fr) limb(g,C,u*lx,-u*0.32,a,u*len,true);
    const R=u*0.3*C.HK; g.save(); g.translate(u*0.55*C.W,-u*0.27); g.rotate(PI*0.55+Math.sin(p*2)*0.05); catHead(g,C.K,C.lk,0,0,R,false,C.ink,0,{lid:away>0?0.35:0, mo:grab>0.5?0.45:0}); g.restore();
    g.restore();
    if (!H){ // the hand
      const hx0=u*1.7, hy0=-u*1.9, hx1=u*0.12, hy1=-u*0.78, sh=grab>0.5?Math.sin(p*45)*u*0.04:0;
      const hxp=lerp(hx0,hx1,handT)+(away? (hx0-hx1)*away*1.1:0)+sh, hyp=lerp(hy0,hy1,handT)+(away?(hy0-hy1)*away*1.1:0)+sh*0.5;
      if (handT>0 && away<1) hand(g,u,hxp,hyp,grab);
      if (grab>0.5){ const s=oB(seg(p,1.6,1.8)); say(g,'!מלכודת',u*0.05,-u*1.62,Math.max(11,u*0.5),'#c0392b',1,s);
        g.fillStyle='#ffcc33'; for (let i=0;i<3;i++){ const an=p*6+i*2.1, r=u*(0.55+0.05*Math.sin(p*20+i)); star(g,u*0.15+Math.cos(an)*r,-u*0.75+Math.sin(an)*r*0.5,u*0.07); } } }
  },
};
function clampR(a){ return a<-0.5?-0.5:a>0.5?0.5:a; }
function shadowAt(g,C,dy,w){ if (dy){ g.save(); g.translate(0,dy); shadow(g,C,w); g.restore(); } else shadow(g,C,w); }
function limb(g,C,x,y,a,len,pads){ const x1=x+Math.cos(a)*len, y1=y+Math.sin(a)*len; g.beginPath(); g.moveTo(x,y); g.lineTo(x1,y1); fur(g,C.K.c1,C.u*0.11); paw(g,C,x1,y1,pads,a+PI/2); }
function purrLines(g,C,p,k,low){ const u=C.u; g.strokeStyle='rgba(232,146,90,.85)'; g.lineWidth=Math.max(1,u*0.04); g.lineCap='round';
  for (const s of [-1,1]) for (let i=0;i<2;i++){ const r=u*((low?0.62:0.58)+i*0.15+0.03*Math.sin(p*24+i))*k; g.globalAlpha=0.35+0.65*Math.pow(Math.sin(p*7+i*1.3+s),2); g.beginPath(); g.arc(low?0:u*0.03,-u*(low?0.32:0.5),r,s>0?-0.42:PI-0.42,s>0?0.42:PI+0.42); g.stroke(); }
  g.globalAlpha=1; }
function bird(g,u,x,y,p,moving,dir){ const s=u*0.16, fl=moving?Math.sin(p*40):0.3; g.save(); g.translate(x,y); g.scale(dir,1);
  g.fillStyle='#e0874a'; ell(g,0,0,s*1.1,s*0.8); g.fill(); g.strokeStyle='rgba(64,32,14,.5)'; g.lineWidth=Math.max(0.7,u*0.02); g.stroke();
  g.fillStyle='#f6d9b0'; ell(g,s*0.3,s*0.25,s*0.55,s*0.4); g.fill();
  g.fillStyle='#e0874a'; g.beginPath(); g.arc(s*0.85,-s*0.45,s*0.55,0,7); g.fill(); g.stroke();
  g.fillStyle='#1d1612'; g.beginPath(); g.arc(s*1.05,-s*0.55,s*0.12,0,7); g.fill();
  g.fillStyle='#f2b52c'; g.beginPath(); g.moveTo(s*1.35,-s*0.5); g.lineTo(s*1.75,-s*0.38); g.lineTo(s*1.35,-s*0.28); g.closePath(); g.fill();
  g.fillStyle='#b8612f'; g.beginPath(); g.moveTo(-s*0.9,-s*0.1); g.lineTo(-s*1.6,-s*0.35); g.lineTo(-s*1.5,s*0.15); g.closePath(); g.fill();
  g.fillStyle='#c46a35'; g.save(); g.translate(-s*0.1,-s*0.2); g.rotate(-0.4-fl*0.9); ell(g,-s*0.4,0,s*0.7,s*0.32); g.fill(); g.stroke(); g.restore();
  g.restore(); }
function hand(g,u,x,y,grab){ g.save(); g.translate(x,y); g.rotate(-0.75); const s=u*0.3;
  g.fillStyle='#6f9fd8'; g.beginPath(); g.roundRect ? g.roundRect(s*0.9,-s*0.55,s*1.6,s*1.1,s*0.2) : g.rect(s*0.9,-s*0.55,s*1.6,s*1.1); g.fill(); g.strokeStyle='rgba(64,32,14,.5)'; g.lineWidth=Math.max(0.8,u*0.025); g.stroke();
  g.fillStyle='#f3c9a5'; ell(g,s*0.35,0,s*0.65,s*0.5); g.fill(); g.stroke();
  const curl=grab>0.5?0.5:0; for (let i=0;i<4;i++){ const fy=-s*0.36+i*s*0.24; ell(g,-s*0.32+curl*s*0.2,fy,s*(0.4-curl*0.15),s*0.11); g.fill(); g.stroke(); }
  ell(g,s*0.35,-s*0.55,s*0.32,s*0.13,-0.6); g.fill(); g.stroke(); g.restore(); }
function star(g,x,y,r){ g.beginPath(); for (let i=0;i<10;i++){ const a=-PI/2+i*PI/5, rr=i%2?r*0.45:r; g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } g.closePath(); g.fill(); }

function ctx(K,lk,u,W,HK,ink,fl){ return { K, lk, u, W, HK, ink, fl, pc:lk==='tux'?K.c2:K.c1, tc:lk==='tortie'?K.c2:K.c1, tw:u*(K.fluffy?0.2:K.thin?0.07:0.12) }; }
return {
  LOOP, CUES, HCUES,
  house(g,K,lk,u,W,HK,ink,B,fl,pose){ const f=BEH[B.k]; if (!f) return false; FL=fl; const C=ctx(K,lk,u,W,HK,ink,fl); g.save(); g.scale(fl,1);
    let p=B.p; if (B.k!=='belly' && B.k!=='tail') p=p%LOOP[B.k]; else if (B.k==='tail') p=Math.min(p,0.7)+(p>0.7?(p-0.7)%1.2:0);
    f(g,C,p,{pose}); g.restore(); FL=1; return true; },
  card(g,k,lk,p,w,h,locked){ g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,w,h); const sc=w/120; g.setTransform(sc,0,0,sc,0,0);
    const K=LOOK[lk], big=k==='chirp'||k==='belly'||k==='tail'||k==='hiss', u=(big?29:33)*Math.sqrt(K.scale), W=K.wide||1, L=LOOP[k];
    const fade=k==='tail'?Math.min(seg(p,0,0.12),1-seg(p,L-0.18,L)):1;
    FL=1; g.save(); g.globalAlpha=fade; g.translate(k==='chirp'?40:k==='tail'?58:k==='belly'?52:60, k==='chirp'?84:80); BEH[k](g,ctx(K,lk,u,W,TH.headK,1.1,1),p,null); g.restore(); g.globalAlpha=1;
    if (locked){ g.globalCompositeOperation='source-atop'; g.fillStyle='rgba(92,72,58,.9)'; g.fillRect(0,0,120,90); g.globalCompositeOperation='source-over';
      g.fillStyle='rgba(255,253,248,.92)'; g.font='800 22px "Varela Round",system-ui,sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('?',60,48); } },
  cues(k,c,house){ const list=(house?HCUES:CUES)[k]||[], ids=[]; for (const [t,s] of list) ids.push(setTimeout(()=>{ const f=A.sfx[s]; if (f) f.call(A.sfx,c); },t*1000)); return ids; },
};
};
