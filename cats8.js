window.CT8=function(A){
  'use strict';
  const $=id=>document.getElementById(id), S=()=>A.S, esc=A.esc, nm=c=>A.catName(c), G=(c,m,f)=>A.look(c).g==='f'?f:m;
  const gt=()=>{ const s=S(); return s.day+s.time/24; };
  const META={"slim-sit":{"r":[0,0,95,160],"h":[72,35,17],"n":[72,53],"t":[43.3,99.3,33.7,64.9],"e":[[62.8,29.9,2.0],[80.5,30.0,2.0]],"b":159.0},"slim-walk":{"r":[97,0,144,160],"h":[21.6,58.6,18.4],"n":[39.1,71.5],"t":[78.4,86.5,58.8,58.0],"e":[[25.6,54.0,2.8],[9.6,53.7,1.8]],"b":159.0},"slim-groom":{"r":[243,0,146,160],"h":[111,37,19],"n":[112.0,58.8],"t":[67.8,98.2,47.0,63.7],"e":[],"b":159.0},"reg-sit":{"r":[391,0,114,160],"h":[24.6,37.0,20.0],"n":[25.6,60.0],"t":[57.9,99.5,39.5,61.5],"e":[[33.3,32.6,2.8],[15.9,31.0,2.5]],"b":158.0},"reg-walk":{"r":[507,0,155,160],"h":[28.9,62.2,18.3],"n":[46.3,75.0],"t":[85.7,85.4,62.1,59.0],"e":[[32.9,57.0,2.6],[17.0,57.8,1.6]],"b":159.0},"reg-groom":{"r":[664,0,146,160],"h":[31.8,45.1,20.8],"n":[32.8,69.1],"t":[77.3,93.9,50.2,65.1],"e":[[36.3,40.6,1.8],[18.2,38.8,1.6]],"b":159.0},"cobby-sit":{"r":[812,0,113,160],"h":[81.1,38.3,23.5],"n":[82.3,65.3],"t":[53.9,100.9,46.9,60.6],"e":[[70.9,32.6,3.4],[91.3,31.8,3.0]],"b":159.0},"cobby-groom":{"r":[0,162,149,160],"h":[47,40,21],"n":[48.0,64.2],"t":[81.2,92.4,53.9,68.2],"e":[],"b":159.0},"long-sit":{"r":[151,162,140,160],"h":[34.0,37.5,20.6],"n":[35.1,61.1],"t":[68.2,101.9,51.5,61.0],"e":[[43.0,32.3,3.2],[25.1,31.9,2.6]],"b":159.0},"long-walk":{"r":[293,162,159,160],"h":[19.5,64.8,15.5],"n":[34.3,75.7],"t":[84.4,84.0,68.3,62.5],"e":[[22.9,60.9,2.6],[9.4,60.6,1.6]],"b":159.0},"long-groom":{"r":[454,162,160,160],"h":[50,35,22],"n":[51.1,60.3],"t":[84.8,97.1,59.7,57.8],"e":[],"b":158.0},"long-eat":{"r":[616,162,159,160],"h":[26.6,129.4,17.7],"n":[44.3,125.8],"t":[91.1,79.9,58.5,63.5],"e":[[30.4,126.0,2.8],[15.0,123.5,1.8]],"b":159.0},"sph-sit":{"r":[777,162,96,160],"h":[20.2,46.2,24.7],"n":[21.5,74.6],"t":[52.8,101.5,36.7,66.3],"e":[[31.0,40.0,3.1],[9.5,39.5,2.5]],"b":158.0},"sph-walk":{"r":[875,162,135,160],"h":[15.0,54.2,19.0],"n":[33.0,67.5],"t":[69.7,87.5,56.4,57.4],"e":[[19.1,49.9,2.6],[2.6,48.6,2.2]],"b":158.0},"long-sleep":{"r":[0,324,160,150],"h":[40,64,24],"n":[62.8,72.4],"t":[91.0,73.3,62.0,64.6],"e":[],"b":148.0},"cobby-walk":{"r":[162,324,160,148],"h":[17.8,58.8,19.1],"n":[35.9,72.1],"t":[84.4,78.9,66.9,54.5],"e":[[21.9,54.3,2.9],[5.3,53.3,2.0]],"b":147.0},"slim-sleep":{"r":[324,324,160,140],"h":[46,66,22],"n":[66.9,73.7],"t":[89.6,67.4,65.4,63.0],"e":[],"b":139.0},"cobby-sleep":{"r":[486,324,160,134],"h":[30,52,22],"n":[50.9,59.7],"t":[91.0,67.7,60.9,59.3],"e":[],"b":133.0},"sph-sleep":{"r":[648,324,160,129],"h":[40,40,20],"n":[59.0,47.0],"t":[88.9,66.5,65.5,55.7],"e":[],"b":128.0},"reg-eat":{"r":[810,324,160,128],"h":[28.6,101.5,21.2],"n":[49.8,97.2],"t":[92.0,61.0,58.5,49.6],"e":[[33.2,97.7,2.9],[14.8,94.2,1.6]],"b":127.0},"cobby-eat":{"r":[0,476,160,125],"h":[29.7,92.3,22.5],"n":[52.2,87.8],"t":[92.3,59.8,57.8,49.4],"e":[[34.6,87.6,3.2],[15.0,85.3,2.8]],"b":124.0},"slim-eat":{"r":[162,476,160,123],"h":[24.2,91.7,18.7],"n":[43.0,88.0],"t":[86.5,58.6,55.6,48.3],"e":[[28.3,88.2,2.6],[12.0,85.5,1.6]],"b":122.0},"reg-sleep":{"r":[324,476,160,120],"h":[28,50,21],"n":[48.0,57.4],"t":[94.0,61.4,57.7,53.1],"e":[],"b":119.0}};
  const BODY={tux:'reg',tortie:'reg',smallgrey:'slim',tabby1:'reg',sphynx:'sph',chubby:'cobby',longgrey:'long',ginger:'slim',black:'slim',calico:'reg',longmix:'long',british:'cobby',mainecoon:'long',persian:'long',calicom:'reg','kit-ginger':'slim','kit-grey':'slim','kit-black':'slim','kit-white':'slim','kit-white-cream':'slim','kit-white-patch':'slim','kit-tabby':'slim'};
  const COAT={tux:['tux','#2b2624',0,0,'#e8c43a'], tortie:['tortie','#3a2a21','#d4682a','#eea04c','#f2a51e'], smallgrey:['solid','#bbb7ad',0,0,'#86c98e'],
    tabby1:['mack','#c98d52','#6e4423',0,'#a9d848'], sphynx:['skin','#f2c9ae',0,0,'#7ec0c6'], chubby:['solid','#9d9a90',0,0,'#f2b42a'], longgrey:['solid','#8f8d86',0,0,'#f5c24a',1],
    ginger:['mack','#e8964c','#b45a1e',0,'#a6cf4e'], black:['solid','#2a2523',0,0,'#f0c232'], calico:['calico','#ffffff','#e07a2c','#2e2622','#e7b22e'],
    longmix:['classic','#a8875f','#5e4630',0,'#c9a83a',1], british:['solid','#828d9c',0,0,'#e48a26'], mainecoon:['mack','#93704e','#3f2b1b',0,'#c6c13b',1],
    persian:['solid','#f1e3cb',0,0,'#df8a2b'], calicom:['calico','#ffffff','#d8691f','#29211c','#78b7d6'],
    'kit-ginger':['mack','#eb9a55','#b85d22',0,'#e8c33a'], 'kit-grey':['solid','#a3a6a8',0,0,'#e8c33a'], 'kit-black':['solid','#2a2523',0,0,'#9cc65a'], 'kit-white':['solid','#fbf8f2',0,0,'#e8c33a'], 'kit-white-cream':['solid','#f1dfbe',0,0,'#e8c33a'], 'kit-white-patch':['calico','#ffffff','#a19e98','#8a8781','#e8c33a'], 'kit-tabby':['mack','#b98a5e','#5e3c22',0,'#e8c33a'] };
  const PH={sit:1.85,groom:1.8,walk:1.75,eat:1.35,sleep:1.0};   // גובה הציור ביחידות u של המשחק (לפי תנוחה)
  const PREF_K='cattown-savefx1-r8'; let OFF=false; try{ OFF=localStorage.getItem(PREF_K)==='0' || /[?&]classic\b/.test(location.search); }catch(e){}
  let IMG=null, OK=false; const CC=new Map();
  { const im=new Image(); im.decoding='async'; im.onload=()=>{ IMG=im; OK=true; CC.clear(); A.catSpr(); A.cats(); faces(); }; im.onerror=()=>{ OK=false; }; im.src='cats8.webp?v=0807'; }
  const on=()=>OK && !OFF;
  const rngOf=seed=>{ let s=(seed*2654435761)>>>0||1; return ()=>{ s^=s<<13; s>>>=0; s^=s>>>17; s^=s<<5; s>>>=0; return s/4294967296; }; };
  const hx=h=>{ const n=parseInt(h.slice(1),16); return [n>>16&255,n>>8&255,n&255]; };
  const rgb=(a,al)=>`rgba(${a[0]|0},${a[1]|0},${a[2]|0},${al==null?1:al})`;
  const jit=(h,r,amt)=>{ const c=hx(h), k=1+(r()-0.5)*amt; return c.map(v=>Math.max(0,Math.min(255,v*k))); };
  const mk=(w,h)=>{ const c=document.createElement('canvas'); c.width=Math.max(1,Math.ceil(w)); c.height=Math.max(1,Math.ceil(h)); return c; };
  const WV=['','cream','patch'], lkOf=c=>c.kc?'kit-'+c.kc+(c.kc==='white'&&WV[c.kv|0]?'-'+WV[c.kv|0]:''):A.look(c).look;   // 0.9.2-alpha.1: a white kitten carries its white look c.kv (0 near-white · 1 cream · 2 grey patches; none = 0)   // 0.9.2-alpha: a rescued kitten (c.kc = its coat) is painted with the same layers as the home cats
  function soft(g,x,y,r,a){ const gr=g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,`rgba(0,0,0,${a==null?1:a})`); gr.addColorStop(0.55,`rgba(0,0,0,${(a==null?1:a)*0.85})`); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gr; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }
  function blob(g,x,y,r,col,R){ g.fillStyle=col; g.beginPath(); const n=9; for (let i=0;i<=n;i++){ const an=i/n*Math.PI*2, rr=r*(0.7+R()*0.5); const px=x+Math.cos(an)*rr, py=y+Math.sin(an)*rr*0.85; i?g.lineTo(px,py):g.moveTo(px,py); } g.closePath(); g.fill(); }
  function coat(cg,m,pose,lk,R,cfg){   // cg is reassigned below (pattern layer), hence let-like param
    const [pat,base,c2,c3]=cfg, [w,h]=[m.r[2],m.r[3]], [hx0,hy0,hr]=m.h, [tx,ty,rx,ry]=m.t, b=m.b, upright=(pose==='sit'||pose==='groom');
    cg.fillStyle=rgb(jit(base,R,pat==='solid'||pat==='skin'?0.1:0.12)); cg.fillRect(0,0,w,h);
    const C2=c2?rgb(jit(c2,R,0.12)):null, C3=c3?rgb(jit(c3,R,0.12)):null;
    const fin=cg; const PC=mk(w,h); cg=PC.getContext('2d');   // patterns are painted apart, then softened (fur has no hard edges)
    if (pat==='mack'||pat==='classic'||pat==='spot'){
      cg.save(); cg.strokeStyle=C2; cg.fillStyle=C2; cg.lineCap='round';
      if (pat==='mack'){ const n=8+Math.floor(R()*3), sleep=pose==='sleep';
        for (let i=0;i<n;i++){ const f=(i+0.5)/n; const segs=3+Math.floor(R()*3);
          for (let k=0;k<segs;k++){ const a0=k/segs+R()*0.06, a1=(k+1)/segs-0.05-R()*0.1; if (a1<=a0) continue; cg.globalAlpha=0.55+R()*0.35; cg.lineWidth=1.6+R()*2.2; cg.beginPath();
            const pt=t=>{ if (sleep){ const an=Math.PI*(0.15+f*0.9), rr=0.25+t*0.85; return [tx+Math.cos(an+Math.PI*0.5)*rx*rr*(1-0.15*t), ty+Math.sin(an+Math.PI*0.5)*ry*rr*0.2+(t-0.5)*ry*1.6]; }
              if (upright){ const y=ty-ry+f*ry*2; return [tx-rx*1.1+t*rx*2.2, y+Math.sin(t*Math.PI)*7+(R()-0.5)*1.5]; }
              const x=tx-rx+f*rx*2; return [x-Math.sin(t*Math.PI)*6+(R()-0.5)*1.5, ty-ry*1.15+t*ry*2.3]; };
            const p0=pt(a0); cg.moveTo(p0[0],p0[1]); for (let t=a0+0.08;t<a1;t+=0.08){ const q=pt(t); cg.lineTo(q[0],q[1]); } const q=pt(a1); cg.lineTo(q[0],q[1]); cg.stroke(); } }
        cg.globalAlpha=0.6; cg.lineWidth=1.4; for (const dx of [-0.35,0,0.35]){ cg.beginPath(); cg.moveTo(hx0+dx*hr,hy0-hr*0.85); cg.lineTo(hx0+dx*hr*0.8,hy0-hr*0.45); cg.stroke(); }
      } else if (pat==='classic'){ for (let k=0;k<4;k++){ const segs=4; for (let j=0;j<segs;j++){ if (R()<0.25) continue; cg.globalAlpha=0.5+R()*0.3; cg.lineWidth=2+R()*2.5; cg.beginPath(); const a0=j/segs*Math.PI*2+R()*0.4, a1=a0+Math.PI*2/segs*(0.55+R()*0.35); cg.ellipse(tx+rx*0.12,ty+ry*0.05,rx*(0.18+k*0.2),ry*(0.15+k*0.19),0.35,a0,a1); cg.stroke(); } }
        cg.globalAlpha=0.5; cg.lineWidth=1.4; for (const dx of [-0.3,0,0.3]){ cg.beginPath(); cg.moveTo(hx0+dx*hr,hy0-hr*0.85); cg.lineTo(hx0+dx*hr*0.8,hy0-hr*0.45); cg.stroke(); }
      } else { for (let i=0;i<26;i++){ const an=R()*7, rr=Math.sqrt(R()); cg.globalAlpha=0.55; cg.beginPath(); cg.ellipse(tx+Math.cos(an)*rx*rr,ty+Math.sin(an)*ry*rr,2+R()*2,1.5+R()*1.5,R()*3,0,7); cg.fill(); } }
      cg.restore(); }
    if (pat==='tortie'||pat==='calico'){ const n=pat==='tortie'?14:7;
      for (let i=0;i<n;i++){ const an=R()*7, rr=Math.sqrt(R()); const x=tx+Math.cos(an)*rx*rr, y=(pat==='calico'?ty-ry*0.35:ty)+Math.sin(an)*ry*rr*(pat==='calico'?0.75:1);
        blob(cg,x,y,(pat==='tortie'?5:10)+R()*(pat==='tortie'?7:12),(i%2?C3:C2)||C2,R); }
      blob(cg,hx0+(R()-0.5)*hr*0.6,hy0-hr*0.45,hr*(0.5+R()*0.3),pat==='tortie'?C2:(R()<0.5?C2:C3),R); }
    if (pat==='points'){ cg.save(); cg.globalCompositeOperation='source-over'; const gr=cg.createRadialGradient(hx0,hy0+hr*0.2,0,hx0,hy0+hr*0.2,hr*1.1); gr.addColorStop(0,C2); gr.addColorStop(1,'rgba(0,0,0,0)'); cg.fillStyle=gr; cg.fillRect(0,0,w,h);
      const g2=cg.createLinearGradient(0,b-h*0.14,0,b); g2.addColorStop(0,'rgba(0,0,0,0)'); g2.addColorStop(1,C2); cg.fillStyle=g2; cg.fillRect(0,b-h*0.14,w,h*0.14); cg.restore(); }
    { const sm=mk(w*0.42,h*0.42), sg=sm.getContext('2d'); sg.imageSmoothingQuality='high'; sg.drawImage(PC,0,0,sm.width,sm.height);
      fin.save(); fin.imageSmoothingQuality='high'; fin.globalAlpha=0.8; fin.drawImage(sm,0,0,w,h); fin.globalAlpha=pat==='tortie'||pat==='calico'?0.45:0.35; fin.drawImage(PC,0,0); fin.restore(); }
    cg=fin;
    cg.save(); cg.globalCompositeOperation='destination-out';
    const nk=m.n;
    if (pat==='tux'||pat==='calico'||cfg[5]||pat==='bicolor'){ const big=pat==='calico'?1.5:pat==='tux'?1.25:0.7;
      soft(cg, nk[0]+(upright?0:-hr*0.1), nk[1]+hr*(upright?0.55:0.35), hr*0.9*big, cfg[5]?0.55:1);
      soft(cg, hx0+(upright?0:-hr*0.45), hy0+hr*0.45, hr*0.42*(pat==='calico'?1.3:1), cfg[5]?0.5:1);   // muzzle
      if (pat==='tux'||pat==='calico'){ const g2=cg.createLinearGradient(0,b-h*0.16,0,b); g2.addColorStop(0,'rgba(0,0,0,0)'); g2.addColorStop(0.5,'rgba(0,0,0,0.9)'); g2.addColorStop(1,'#000'); cg.fillStyle=g2; cg.fillRect(0,b-h*0.16,w,h*0.17); }
      if (pat==='calico'){ soft(cg,tx,ty+ry*0.45,rx*0.95,1); } }
    cg.restore();
  }
  function eyes(g,m,col,one,base,col2){
    const E=m.e; if (!E.length) return;
    E.forEach((e,i)=>{ const [x,y,r0]=e, r=Math.max(1.7,r0*1.05);
      if (one && i===1){ g.fillStyle=base; g.beginPath(); g.ellipse(x,y,r*1.3,r*1.1,0,0,7); g.fill(); g.strokeStyle='rgba(40,25,15,.8)'; g.lineWidth=0.9; g.beginPath(); g.moveTo(x-r,y); g.quadraticCurveTo(x,y+r*0.6,x+r,y); g.stroke(); return; }
      const gr=g.createRadialGradient(x-r*0.2,y-r*0.2,0,x,y,r); const C=hx(col2&&i===0?col2:col); gr.addColorStop(0,rgb(C.map(v=>Math.min(255,v*1.25)))); gr.addColorStop(1,rgb(C.map(v=>v*0.7)));
      g.fillStyle=gr; g.beginPath(); g.ellipse(x,y,r,r*0.92,0,0,7); g.fill();
      g.fillStyle='rgba(12,8,6,.92)'; g.beginPath(); g.ellipse(x,y,r*0.3,r*0.8,0,0,7); g.fill();
      g.fillStyle='rgba(255,255,255,.85)'; g.beginPath(); g.arc(x-r*0.35,y-r*0.35,Math.max(0.5,r*0.22),0,7); g.fill(); });
  }
  const ITEMS=[
    {k:'col1',n:'קולר בטיחות אדום',s:'n',lv:1,c:'#c8323a',d:'נפתח לבד אם נתפס במשהו. רך ובלי פעמון.'},
    {k:'col2',n:'קולר תכלת עם תג שם',s:'n',lv:2,c:'#3a8fd0',d:'קולר בטיחות שנפתח לבד, ותג עם השם (רק בזכוכית מגדלת רואים מה כתוב).'},
    {k:'bow',n:'פפיון',s:'n',lv:3,c:'#2d2d58',d:'פפיון קטן על קולר רך.'},
    {k:'band',n:'בנדנה משובצת',s:'n',lv:3,c:'#d0503a',d:'בד כותנה רך, קשור רפוי.'},
    {k:'scarf',n:'צעיף סרוג',s:'n',lv:4,c:'#e0a32a',d:'צמר רך. לא לוחץ ולא נגרר.'},
    {k:'flow',n:'קולר פרחים',s:'n',lv:5,c:'#f3a6c0',d:'פרחי לבד רכים על קולר בטיחות.'},
    {k:'swt1',n:'סוודר סרוג',s:'b',lv:4,c:'#7a9e7e',d:'סוודר רך. ספינקס הכי אוהבים, לה באמת קר.'},
    {k:'swt2',n:'סוודר פסים',s:'b',lv:6,c:'#3d6fb0',c2:'#f4efe4',d:'פסים כחול־לבן, בד נמתח.'},
    {k:'bean',n:'כובע צמר',s:'h',lv:2,c:'#c9483e',ph:1,d:'רק לצילום: כמה שניות וזה יורד.'},
    {k:'straw',n:'כובע קש',s:'h',lv:5,c:'#e3c27a',ph:1,d:'רק לצילום: כמה שניות וזה יורד.'},
    {k:'gl1',n:'משקפיים עגולים',s:'f',lv:3,c:'#3a2a1e',ph:1,d:'רק לצילום: כמה שניות וזה יורד.'},
    {k:'gl2',n:'משקפי שמש לב',s:'f',lv:7,c:'#d8344e',ph:1,d:'רק לצילום: כמה שניות וזה יורד.'},
  ];
  const IT=Object.fromEntries(ITEMS.map(x=>[x.k,x]));
  function neckFrame(g,m,pose){ const [hx0,hy0,hr]=m.h, [nx,ny]=m.n; let an=Math.atan2(ny-hy0,nx-hx0)-Math.PI/2; g.translate(nx,ny); g.rotate(an); return hr; }
  function wear(g,m,pose,k,c){ const it=IT[k]; if (!it) return; const [hx0,hy0,hr]=m.h; g.save();
    if (it.s==='n'){ neckFrame(g,m,pose); const R=hr*1.0, th=Math.max(3.4,hr*0.3);
      const band=(col,t)=>{ g.strokeStyle=col; g.lineWidth=t; g.lineCap='round'; g.beginPath(); g.ellipse(0,0,R,R*0.32,0,0.05*Math.PI,0.95*Math.PI); g.stroke(); g.strokeStyle='rgba(0,0,0,.25)'; g.lineWidth=0.8; g.beginPath(); g.ellipse(0,th*0.45,R,R*0.32,0,0.1*Math.PI,0.9*Math.PI); g.stroke(); };
      if (k==='col1'||k==='col2'){ band(it.c,th); g.fillStyle='#d9d9d9'; g.fillRect(-R*0.62,R*0.18,th*0.9,th*0.8); // the breakaway buckle
        if (k==='col2'){ g.fillStyle='#e9c25a'; g.beginPath(); g.arc(0,R*0.32+th*1.1,th*0.95,0,7); g.fill(); g.strokeStyle='rgba(90,60,10,.6)'; g.lineWidth=0.6; g.stroke();
          g.fillStyle='rgba(60,40,10,.9)'; g.font=`${Math.max(1.2,th*0.32)}px sans-serif`; g.textAlign='center'; g.fillText((nm(c)||'').slice(0,6),0,R*0.32+th*1.25); } }
      else if (k==='bow'){ band('#1d1d3a',th*0.6); g.fillStyle=it.c; const y=R*0.32+th*0.2; g.beginPath(); g.moveTo(0,y); g.lineTo(-th*2.2,y-th*1.1); g.lineTo(-th*2.2,y+th*1.1); g.closePath(); g.fill(); g.beginPath(); g.moveTo(0,y); g.lineTo(th*2.2,y-th*1.1); g.lineTo(th*2.2,y+th*1.1); g.closePath(); g.fill(); g.fillStyle='#4a4a8a'; g.beginPath(); g.arc(0,y,th*0.55,0,7); g.fill(); }
      else if (k==='band'){ g.fillStyle=it.c; g.beginPath(); g.moveTo(-R*0.95,0); g.quadraticCurveTo(0,R*0.5,R*0.95,0); g.lineTo(0,R*1.15); g.closePath(); g.fill(); g.save(); g.clip(); g.strokeStyle='rgba(255,255,255,.45)'; g.lineWidth=0.9; for (let i=-6;i<=6;i++){ g.beginPath(); g.moveTo(i*R*0.18,-R); g.lineTo(i*R*0.18,R*1.5); g.stroke(); g.beginPath(); g.moveTo(-R,i*R*0.18); g.lineTo(R,i*R*0.18); g.stroke(); } g.restore(); }
      else if (k==='scarf'){ band(it.c,th*1.8); g.fillStyle=it.c; g.save(); g.translate(-R*0.45,R*0.28); g.rotate(0.12); g.fillRect(-th*0.8,0,th*1.6,R*1.05); g.fillStyle='rgba(120,70,0,.35)'; for (let i=1;i<4;i++) g.fillRect(-th*0.8,i*R*0.22,th*1.6,0.7); g.restore(); }
      else if (k==='flow'){ band('#6aa564',th*0.6); for (let i=0;i<5;i++){ const an=(0.15+i*0.175)*Math.PI, x=Math.cos(an)*R, y=Math.sin(an)*R*0.32; g.fillStyle=i%2?'#f6c1d4':'#fff2a8'; for (let p=0;p<5;p++){ g.beginPath(); g.arc(x+Math.cos(p*1.256)*th*0.6,y+Math.sin(p*1.256)*th*0.6,th*0.5,0,7); g.fill(); } g.fillStyle='#e8a33a'; g.beginPath(); g.arc(x,y,th*0.35,0,7); g.fill(); } }
    } else if (it.s==='h'){ g.translate(hx0,hy0-hr*0.62);
      if (k==='bean'){ g.fillStyle=it.c; g.beginPath(); g.ellipse(0,0,hr*0.78,hr*0.62,0,Math.PI,0); g.fill(); g.fillStyle='rgba(255,255,255,.35)'; g.fillRect(-hr*0.8,-hr*0.05,hr*1.6,hr*0.18); g.fillStyle='#f4efe4'; g.beginPath(); g.arc(0,-hr*0.62,hr*0.2,0,7); g.fill(); }
      else { g.fillStyle=it.c; g.beginPath(); g.ellipse(0,hr*0.02,hr*1.3,hr*0.32,0,0,7); g.fill(); g.beginPath(); g.ellipse(0,-hr*0.12,hr*0.62,hr*0.45,0,Math.PI,0); g.fill(); g.fillStyle='#b8452f'; g.fillRect(-hr*0.62,-hr*0.2,hr*1.24,hr*0.14); g.strokeStyle='rgba(120,80,20,.4)'; g.lineWidth=0.7; g.beginPath(); g.ellipse(0,hr*0.02,hr*1.0,hr*0.22,0,0,7); g.stroke(); }
    } else if (it.s==='f'){ let E=m.e.length>=2?m.e.slice(0,2).map(e=>[e[0],e[1]]):[[hx0-hr*0.35,hy0-hr*0.05],[hx0+hr*0.35,hy0-hr*0.05]]; E.sort((a,b)=>a[0]-b[0]); const rr=Math.max(3.2,Math.abs(E[1][0]-E[0][0])*0.5);
      if (k==='gl1'){ g.strokeStyle=it.c; g.lineWidth=1.3; g.fillStyle='rgba(200,230,255,.18)'; for (const e of E){ g.beginPath(); g.arc(e[0],e[1],rr,0,7); g.fill(); g.stroke(); } g.beginPath(); g.moveTo(E[0][0]+rr,E[0][1]); g.lineTo(E[1][0]-rr,E[1][1]); g.stroke(); }
      else { g.fillStyle='rgba(150,10,40,.88)'; for (const e of E){ const s=rr*1.05; g.beginPath(); g.moveTo(e[0],e[1]+s*0.9); g.bezierCurveTo(e[0]-s*1.4,e[1]-s*0.1,e[0]-s*0.6,e[1]-s*1.2,e[0],e[1]-s*0.35); g.bezierCurveTo(e[0]+s*0.6,e[1]-s*1.2,e[0]+s*1.4,e[1]-s*0.1,e[0],e[1]+s*0.9); g.fill(); } g.strokeStyle=it.c; g.lineWidth=1.1; g.beginPath(); g.moveTo(E[0][0]+rr*0.8,E[0][1]-rr*0.3); g.lineTo(E[1][0]-rr*0.8,E[1][1]-rr*0.3); g.stroke(); }
    }
    g.restore(); }
  function sweater(g,m,k,sp,R){ const it=IT[k], [tx,ty,rx,ry]=m.t, [hx0,hy0,hr]=m.h, [nx,ny]=m.n, w=m.r[2], h=m.r[3];
    const L=mk(w,h), q=L.getContext('2d'); q.fillStyle=it.c; q.beginPath(); q.ellipse(tx,ty-ry*0.05,rx*0.86,ry*0.8,0,0,7); q.fill();
    if (it.c2){ q.save(); q.globalCompositeOperation='source-atop'; q.fillStyle=it.c2; const up=Math.abs(ny-hy0)>Math.abs(nx-hx0); for (let i=-6;i<6;i++){ if (up) q.fillRect(0,ty+i*ry*0.2,w,ry*0.09); else q.fillRect(tx+i*rx*0.2,0,rx*0.09,h); } q.restore(); }
    q.globalCompositeOperation='destination-out'; soft(q,hx0,hy0,hr*1.05,1); q.fillStyle='#000'; q.fillRect(0,m.b-h*0.12,w,h*0.2);
    q.globalCompositeOperation='destination-in'; q.drawImage(IMG,sp[0],sp[1],w,h,0,0,w,h);
    q.globalCompositeOperation='multiply'; q.globalAlpha=0.55; q.drawImage(IMG,sp[0],sp[1],w,h,0,0,w,h); q.globalAlpha=1;
    q.globalCompositeOperation='destination-in'; q.drawImage(L,0,0); // keep
    q.globalCompositeOperation='source-atop'; q.strokeStyle='rgba(0,0,0,.12)'; q.lineWidth=0.7; for (let x=0;x<w;x+=2.5){ q.beginPath(); q.moveTo(x,0); q.lineTo(x,h); q.stroke(); }
    g.drawImage(L,0,0);
    g.save(); g.translate(nx,ny); g.rotate(Math.atan2(ny-hy0,nx-hx0)-Math.PI/2); g.strokeStyle=it.c2||it.c; g.lineWidth=Math.max(2,hr*0.22); g.beginPath(); g.ellipse(0,hr*0.15,hr*0.9,hr*0.3,0,0.05*Math.PI,0.95*Math.PI); g.stroke(); g.restore(); }
  const PAD=26;
  function poseOf(c,pose,LP,B){ const a=c.act;
    if (LP){ const k=LP.k; if (k==='stretch') return 'walk'; if (k==='wall') return 'sit'; return 'sleep'; }
    if (pose==='belly'||pose==='sleep') return 'sleep';
    if (pose==='walk') return 'walk';
    if (a && a.phase==='do'){ if (a.type==='eat'||a.type==='drink') return 'eat'; if (a.type==='groom') return 'groom'; }
    return 'sit'; }
  function spriteFor(body,pose){ return META[body+'-'+pose]||META[body+'-sit']; }
  function sig(c,pose,ext){ const w=c.w8||{}; const g=c.g8==null?60:c.g8; return lkOf(c)+(c.kt==='odd'?'o':'')+'|'+(c.id|0)+'|'+pose+'|'+(w.n||'')+(w.b||'')+'|'+(g>=75?2:g<30?0:1)+'|'+(ext||''); }
  function comp(c,pose,ext,seed){ const lk=lkOf(c), key=sig(c,pose,ext)+(seed!=null?'s'+seed:''); let e=CC.get(key); if (e) return e;
    const body=BODY[lk]||'reg', m=spriteFor(body,pose), cfg=COAT[lk]||COAT.tux, [sx,sy,w,h]=m.r;
    const R=rngOf(((seed!=null?seed:(c.id|0))+1)*97+lk.length*13+(lk.charCodeAt(0)|0));
    const cv=mk(w+PAD*2,h+PAD*2), g=cv.getContext('2d'); g.translate(PAD,PAD);
    g.drawImage(IMG,sx,sy,w,h,0,0,w,h);
    const L=mk(w,h), q=L.getContext('2d'); coat(q,m,pose,lk,R,cfg); q.globalCompositeOperation='destination-in'; q.drawImage(IMG,sx,sy,w,h,0,0,w,h);
    g.globalCompositeOperation='multiply'; g.drawImage(L,0,0);
    const dark=hx(cfg[1]).reduce((a,b)=>a+b,0)<240 || cfg[0]==='tux';
    if (dark){ g.globalCompositeOperation='screen'; g.globalAlpha=0.16; g.drawImage(IMG,sx,sy,w,h,0,0,w,h); g.globalAlpha=1; }
    g.globalCompositeOperation='destination-in'; g.drawImage(IMG,sx,sy,w,h,0,0,w,h); g.globalCompositeOperation='source-over';
    const gr=c.g8==null?60:c.g8, b=cfg[0]==='skin';
    if (gr>=75 && !b){ g.save(); g.globalCompositeOperation='source-atop'; const sh=g.createRadialGradient(m.t[0]-m.t[2]*0.3,m.t[1]-m.t[3]*0.4,0,m.t[0],m.t[1],m.t[2]*1.3); sh.addColorStop(0,dark?'rgba(255,255,255,.12)':'rgba(255,255,255,.26)'); sh.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=sh; g.fillRect(0,0,w,h); g.restore(); }
    if (gr<30 && !b){ g.save(); g.globalCompositeOperation='source-atop'; g.strokeStyle=dark?'rgba(255,255,255,.18)':'rgba(60,40,25,.28)'; g.lineWidth=0.9; const r2=rngOf(7+(c.id|0)); for (let i=0;i<(body==='long'?70:30);i++){ const an=r2()*7, rr=Math.sqrt(r2()); const x=m.t[0]+Math.cos(an)*m.t[2]*rr, y=m.t[1]+Math.sin(an)*m.t[3]*rr; g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+2,y+2,x+r2()*4-2,y+4); g.stroke(); } g.restore(); }
    eyes(g,m,rgb(jit(cfg[4],R,0.08)),lk==='tabby1',rgb(jit(cfg[1],rngOf(5),0.05)),c.kc&&c.kt==='odd'?'#5fa8e0':null);   // the odd-eyed kitten: one blue eye
    const W=c.w8||{}; if (W.b && IT[W.b]) sweater(g,m,W.b,[sx,sy],R); if (W.n && IT[W.n]) wear(g,m,pose,W.n,c);
    if (ext) for (const k of String(ext).split(',')) if (IT[k]) wear(g,m,pose,k,c);
    e={cv,ax:PAD+w/2,ay:PAD+m.b,h:m.r[3],m}; if (CC.size>160) CC.clear(); CC.set(key,e); return e; }
  function kOf(c,body,pose,u){ const ms=META[body+'-sit'], m=spriteFor(body,pose); let k=PH.sit*u/ms.r[3]; if (pose!=='sit') k*=Math.max(0.75,Math.min(1.35,ms.h[2]/m.h[2])); return k; }
  function draw(g,c,x,y,u,fl,pose,LP,B,now){ const hf=hidF(c); if (hf){ peek(g,c,hf,now); return true; } if (!on()) return false; const p=poseOf(c,pose,LP,B), lk=lkOf(c), body=BODY[lk]||'reg', P2=spriteFor(body,p)===META[body+'-'+p]?p:'sit';
    const e=comp(c,P2), k=kOf(c,body,P2,u), gs=A.gait&&A.gait(c); let sy=1; if (P2==='sleep') sy=1+Math.sin(now*0.003+c.id)*0.02; else if (P2==='walk' && !gs) sy=1+Math.sin(now*0.028+c.id)*0.025;
    let fs=(fl>0?1:-1); if (gs && gs.fs!=null && !LP){ fs=gs.fs; if (Math.abs(fs)<0.3) fs=fs<0?-0.3:0.3; }
    const wf=widthOf(c); g.save(); g.translate(x,y); g.scale(-fs*k*wf,k*sy);
    if (P2==='walk' && gs && gs.run && gs.k>0.04){ const q=Math.sin(gs.ph); g.scale(1+(0.07+0.05*q)*gs.k,1-(0.05+0.03*q)*gs.k); }   // 0.8.6b run: the body stretches and gathers each bound
    if (P2==='walk' && gs && gs.k>0.04) gaitDraw(g,e,gs); else g.drawImage(e.cv,-e.ax,-e.ay);
    g.restore(); return true; }
  function gaitDraw(g,e,gs){ const m=e.m, cv=e.cv, W=cv.width, H=cv.height, ox=-e.ax, oy=-e.ay;
    const yl=PAD+m.t[1]+m.t[3]*0.3, xs=PAD+m.t[0]-m.t[2]*0.12, a=(gs.run?0.6:0.34)*gs.k, sF=Math.sin(gs.ph)*a, sH=Math.sin(gs.ph+Math.PI)*a;
    const lift=(p)=>Math.max(0,-Math.cos(p))*(gs.run?0.16:0.07)*(H-yl)*gs.k;   // the pair swinging forward lifts a little off the floor
    g.save(); g.beginPath(); g.rect(ox,oy,W,yl+0.6); g.clip(); g.drawImage(cv,ox,oy); g.restore();
    for (const [x0,x1,sh,p] of [[0,xs+0.5,sF,gs.ph],[xs-0.5,W,sH,gs.ph+Math.PI]]){ g.save(); g.transform(1,0,sh,1,-sh*(oy+yl),-lift(p));
      g.beginPath(); g.rect(ox+x0,oy+yl,x1-x0,H-yl); g.clip(); g.drawImage(cv,ox,oy); g.restore(); } }
  function face(g,lk,S0){ if (!on()) return false; const kt=/^kit-(\w+?)(?:-(cream|patch))?(-o)?$/.exec(lk||''); const fake=kt?{id:0,lk:7,kc:kt[1],kv:kt[2]?WV.indexOf(kt[2]):0,kt:kt[3]?'odd':'',g8:60}:{id:0,lk:A.CAT_LOOKS.findIndex(x=>x.look===lk),g8:60}; if (fake.lk<0 || (kt && !COAT['kit-'+kt[1]+(kt[2]?'-'+kt[2]:'')])) return false;
    const e=comp(fake,'sit',null,0), [hx0,hy0,hr]=e.m.h, r=hr*1.75; g.clearRect(0,0,S0,S0);
    g.drawImage(e.cv,PAD+hx0-r,PAD+hy0-r*0.95,r*2,r*2,0,0,S0,S0); return true; }
  function faces(){ document.querySelectorAll('canvas.face').forEach(cv=>{ const l=cv.dataset.look; if (l) face(cv.getContext('2d'),l,cv.width); }); }
  const XP=[0,10,25,45,70,100,135,175,220,270], CAP=30;
  const PERK={2:'תג שם על הקולר',3:'פפיון, בנדנה ומשקפיים לצילום',4:'צעיף וסוודר',5:'קולר פרחים וכובע קש',6:'סוודר פסים',7:'מביא לך מתנות קטנות',8:'מגיע לישון לידך',9:'נכנס לתערוכה (בגרסה הבאה)',10:'👑 החבר הכי טוב'};
  const lvOf=c=>{ const x=(c.b8&&c.b8.x)||0; let l=1; for (let i=0;i<XP.length;i++) if (x>=XP[i]) l=i+1; return Math.min(10,l); };
  function xp(c,n,why){ const s=S(); if (!c) return 0; const b=c.b8=c.b8||{x:0,d:s.day,t:0}; if (b.d!==s.day){ b.d=s.day; b.t=0; } const room=Math.max(0,CAP-b.t), add=Math.min(room,n); if (add<=0) return 0;
    const l0=lvOf(c); b.x+=add; b.t+=add; const l1=lvOf(c);
    if (l1>l0){ A.addHeart(c); setTimeout(()=>A.addHeart(c),220); setTimeout(()=>A.addHeart(c),440); A.sfx&&A.sfx.purr&&A.sfx.purr(c);
      A.toast(`💞 ${nm(c)} ${G(c,'עלה','עלתה')} לרמת קשר ${l1}!${PERK[l1]?' נפתח: '+PERK[l1]:''}`,3600); if (A.selCat===c.id) A.buildCard(); }
    return add; }
  const GDEC={long:2.0,cobby:1.0,reg:1.0,slim:0.9,sph:1.3};
  const GACT=[ {k:'b',i:'🪮',n:'הברשה',v:30,cd:6/24,xp:4,not:'sph'}, {k:'n',i:'✂️',n:'ציפורניים',v:15,cd:3,xp:3}, {k:'e',i:'👂',n:'אוזניים',v:10,cd:2,xp:2}, {k:'w',i:'🛁',n:'מקלחת',v:35,cd:3,xp:4,only:'sph'} ];
  function groomAct(c,k,q){ const a=GACT.find(x=>x.k===k), s=S(), body=BODY[lkOf(c)]; if (!a) return; c.gl8=c.gl8||{}; const last=c.gl8[k]==null?-99:c.gl8[k], T=gt();
    if (T-last<a.cd){ if (q){ A.say(c,`${a.i} כבר עשינו`,{force:true,meow:false}); return false; } A.toast(`${a.i} כבר עשינו ${a.n} לא מזמן. בעוד ${Math.max(1,Math.ceil((a.cd-(T-last))*24))} שעות משחק`); return; }
    if (A.catHappy(c)<35 && k!=='w'){ A.toast(`😾 ${nm(c)} לא במצב רוח עכשיו. לא מכריחים, ננסה כשיהיה ${G(c,'רגוע','רגועה')} יותר`); return; }
    c.gl8[k]=T; c.g8=Math.min(100,(c.g8==null?60:c.g8)+a.v); xp(c,a.xp); A.addHeart(c);
    const C=s.camp; if (C && C.du && C.du[c.id]!=null && k==='b'){ const L=lkOf(c); if (L==='longgrey'||L==='longmix'||L==='persian') C.du[c.id]=gt(); }
    if (C && k==='w' && lkOf(c)==='sphynx'){ C.du=C.du||{}; C.du[c.id]=gt(); A.hud&&A.hud(); }   
    if (q) A.say(c,`${a.i} ✨`,{force:true,meow:false}); else A.toast(`${a.i} ${a.n}: ${nm(c)} ${body==='long'&&k==='b'?'מבריק ובלי קשרים':'מרוצה'} ✨`); A.save(); CC.clear(); A.buildCard(); return true; }
  function restSlots(){ let n=0; for (const f of S().furn){ const d=A.CD(f); if (d && d.slots) for (const sl of d.slots) if (sl.use==='rest'||sl.use==='perch') n++; } return n; }
  function fosterNeed(){ const s=S(), n=s.cats.length, lit=s.furn.reduce((m,f)=>m+(f.type==='litterx'?2:f.type==='litter'?1:0),0), needL=1+Math.floor(n/3), rs=restSlots(), hh=A.homeHappy?A.homeHappy():60;
    return [ {i:'🚽',t:`ארגזי חול: ${lit}/${needL}`,ok:lit>=needL}, {i:'🛏️',t:`מקומות מנוחה: ${rs}/${n+1}`,ok:rs>=n+1}, {i:'😊',t:`שמחת הבית: ${Math.round(hh)}/55`,ok:hh>=55} ]; }
  function fosterTick(){ const s=S(), F=s.c8&&s.c8.fo; if (!F||!F.length||s.cats.length>=A.MAXC) return; if (A.inScreen()) return;
    const C=s.camp; if (C && !C.intro) return; if (gt()-(s.c8.ft||0)<0.5) return; if (!fosterNeed().every(x=>x.ok)) return;
    const it=F.shift(); const c=A.addCat(it.lk,it.n); s.c8.ft=gt(); if (!c){ F.unshift(it); return; }
    c.b8={x:XP[1],d:s.day,t:0}; c.g8=70; const CP=window.__ct&&window.__ct.camp&&window.__ct.camp(); if (C && C.du && CP && CP.DUTY && CP.DUTY[lkOf(c)] && C.du[c.id]==null) C.du[c.id]=gt();
    A.toast(`🏡 רוני מהעמותה החזיר את ${nm(c)} מהאומנה! ${F.length?`עוד ${F.length} ${F.length===1?'מחכה':'מחכים'} אצלו`:'כל החבורה של רחל בבית 💛'}`,4200);
    setTimeout(()=>A.say(c,G(c,'חזרתי הביתה! 🐾','חזרתי הביתה! 🐾'),{force:true}),900); A.save(); fosterUI(); }
  function fosterUI(){ const p=$('catsPanel'); if (!p) return; let el=$('c8fo'); const F=S()&&S().c8&&S().c8.fo;
    if (!F||!F.length){ if (el) el.remove(); return; }
    if (!el){ el=document.createElement('div'); el.id='c8fo'; el.className='c8fo'; const ul=$('catList'); p.insertBefore(el,ul); }
    const need=fosterNeed(); el.innerHTML=`<b>🏡 באומנה אצל רוני: ${F.length} ${F.length===1?'חתול':'חתולים'} של רחל</b><small>הבא חוזר הביתה כשהבית מוכן לעוד אחד:</small><div>${need.map(x=>`<span class="${x.ok?'ok':''}">${x.ok?'✔':'✖'} ${x.i} ${esc(x.t)}</span>`).join('')}</div>`; }
  let acc=0, lastH=null, playSeen=new WeakSet();
  function tick(dt){ const s=S(); if (!s) return; acc+=dt; if (acc<1) return; acc=0; const T=gt();
    for (const c of s.cats){ const a=c.act; if (a && a.type==='play' && a.phase==='do' && !playSeen.has(a)){ playSeen.add(a); xp(c,2); } if (a && a.type==='eat' && a.phase==='do') ATE.set(c,T); selfMsg(c,a,T); }
    const H=Math.floor(T*24); if (lastH==null){ lastH=H; return; } if (H===lastH) return; const dh=Math.min(6,H-lastH); lastH=H;
    for (const c of s.cats){ const body=BODY[lkOf(c)]||'reg'; const g0=c.g8==null?60:c.g8; c.g8=Math.max(0,g0-(GDEC[body]||1)*dh); if ((g0>=75)!==(c.g8>=75) || (g0<30)!==(c.g8<30)) CC.clear();
      if (A.catHappy(c)>=60) xp(c,1*dh);
      const W=c.w8; if (W){ if (A.catHappy(c)<35 && (W.n||W.b)){ const k=W.b||W.n; if (W.b) W.b=null; else W.n=null; CC.clear(); A.toast(`🙃 ${nm(c)} ${G(c,'ניער','ניערה')} מעליו את ה${IT[k]?IT[k].n:'בגד'}. ${G(c,'הוא','היא')} לא במצב רוח לזה, וזה בסדר`); }
        else if (W.b && lkOf(c)!=='sphynx' && (W.bt==null || T-W.bt>3/24)){ W.b=null; CC.clear(); A.toast(`🧶 ${nm(c)} ${G(c,'הוריד','הורידה')} את הסוודר. חם ${G(c,'לו','לה')}, וזה בסדר`); }
        else if (W.n && (c.z||0)>0.8 && Math.random()<0.02*dh){ W.n=null; CC.clear(); A.toast(`🔓 הקולר של ${nm(c)} נפתח לבד כשנתפס למעלה, בדיוק כמו שקולר בטיחות צריך. הוא חזר למתלה`); } }
      if (lvOf(c)>=7){ c.gf8=c.gf8||0; if (s.day>c.gf8 && s.time>9 && Math.random()<0.15*dh){ c.gf8=s.day; s.coins+=5; A.addHeart(c); A.toast(`🎁 ${nm(c)} ${G(c,'הביא','הביאה')} לך מתנה: ${['גרב','פקק','עלה יבש','חוט צמר','כדור נייר'][Math.floor(Math.random()*5)]}! +5 כפונים`,3200); } } }
    fosterTick(); if (A.selCat!=null && $('c8g')) upd(); }
  function upd(){ const c=S().cats.find(x=>x.id===A.selCat); if (!c) return; const el=$('c8gv'); if (el) el.textContent=Math.round(c.g8==null?60:c.g8); const t=$('c8gt'); if (t) t.style.width=Math.round(c.g8==null?60:c.g8)+'%'; }
  const PET=new Map();
  function card(c){ if (!c) return ''; const s=S(), T=gt(); if (c.g8==null) c.g8=60;
    const pk=PET.get(c.id); if (pk==null || T-pk>1/24){ PET.set(c.id,T); xp(c,1); }
    const l=lvOf(c), x=(c.b8&&c.b8.x)||0, lo=XP[l-1], hi=XP[l]||XP[9], pc=l>=10?100:Math.round((x-lo)/(hi-lo)*100), today=(c.b8&&c.b8.d===s.day)?c.b8.t:0;
    const body=BODY[lkOf(c)]||'reg', W=c.w8||{};
    const acts=GACT.filter(a=>(!a.only||a.only===body)&&(!a.not||a.not!==body)).map(a=>`<button type="button" data-c8="g${a.k}">${a.i} ${a.n}</button>`).join('');
    const worn=[W.n,W.b].filter(k=>k&&IT[k]).map(k=>IT[k].n);
    return `<div class="c8">${breedHTML(c)}<div class="c8row"><b>💞 קשר: רמה ${l}${l>=10?' 👑':''}</b><span class="track"><s style="width:${pc}%;background:#e86f8a"></s></span></div>
      <small>היום ${today}/${CAP} נקודות קשר (האכלה, משחק, טיפוח, זמן ביחד). ${l<10?`ברמה ${l+1}: ${esc(PERK[l+1]||'')}`:''}</small>
      <div class="c8row" id="c8g"><b>✨ טיפוח <span id="c8gv">${Math.round(c.g8)}</span></b><span class="track"><s id="c8gt" style="width:${Math.round(c.g8)}%;background:#7fb2d8"></s></span></div>
      <div class="c8acts">${acts}</div>
      <div class="c8row"><b>🧥 ${worn.length?esc(worn.join(' + ')):'בלי בגדים'}</b></div>
      <div class="c8acts"><button type="button" data-c8="call">👋 לקרוא</button><button type="button" data-c8="inv">🧶 להזמין למשחק</button></div>
      <div class="c8acts"><button type="button" data-c8="rail">🧥 מתלה הבגדים</button><button type="button" data-c8="photo">📸 פינת צילום</button>${worn.length?'<button type="button" data-c8="off">להוריד</button>':''}</div></div>`; }
  function wire(c){ document.querySelectorAll('#catCard [data-c8]').forEach(b=>b.onclick=()=>{ const k=b.dataset.c8;
    if (k==='call'||k==='inv') invite(c,k); else if (k[0]==='g') groomAct(c,k.slice(1)); else if (k==='rail') rail(c.id); else if (k==='photo') photo(c.id); else if (k==='off'){ c.w8={}; CC.clear(); A.save(); A.buildCard(); A.toast('🧥 הבגדים חזרו למתלה'); } }); }
  function refuses(c,it){ const h=A.catHappy(c), lk=lkOf(c); let p=0.18+(it.s==='h'||it.s==='f'?0.12:0)+(it.s==='b'?0.08:0);
    if (A.has(c,'shy')) p+=0.15; if (A.has(c,'pampered')||A.has(c,'social')) p-=0.08; if (lk==='sphynx' && it.s==='b') p-=0.4; p-=lvOf(c)*0.025; if (h<45) p+=0.5; return Math.random()<Math.max(0.04,Math.min(0.95,p)); }
  function css(){ if ($('c8css')) return; const st=document.createElement('style'); st.id='c8css'; st.textContent=`
  .c8{margin:10px 0 4px;padding:9px 10px;border-radius:12px;background:#fff7ee;border:1px solid #f0dcc6}.c8 small{display:block;color:#7a6656;font-size:12px;margin:2px 0 6px}
  .c8row{display:flex;align-items:center;gap:8px;margin:4px 0}.c8row b{white-space:nowrap;font-size:14px}.c8row .track{flex:1}
  .c8acts{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0}.c8acts button{border:0;border-radius:999px;padding:7px 11px;background:#f3e3d0;font:inherit;font-size:13px;color:#4a3b30}
  .c8fo{margin:0 12px 8px;padding:8px 10px;border-radius:12px;background:#eef6ea;border:1px solid #cfe3c6;font-size:13px}.c8fo small{display:block;color:#5b6e52}.c8fo div{display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:4px}.c8fo span{color:#a0503a}.c8fo span.ok{color:#3f7a3a}
  .c8m{position:fixed;inset:0;z-index:60;background:rgba(40,28,20,.55);display:flex;align-items:center;justify-content:center;padding:10px}
  .c8c{background:#fffaf3;border-radius:18px;width:min(420px,100%);max-height:96vh;overflow:auto;padding:12px 12px 14px;box-shadow:0 10px 40px rgba(0,0,0,.35);text-align:center;direction:rtl}
  .c8c h2{margin:2px 0 6px;font-size:19px}.c8c p{margin:4px 0;font-size:13px;color:#6d5a4a}
  .c8pv{display:block;margin:0 auto;width:220px;height:220px;border-radius:16px;background:radial-gradient(circle at 50% 40%,#fff3e2,#ecd2b2)}
  .c8pv.no{animation:c8no .5s}@keyframes c8no{20%{transform:translateX(-8px) rotate(-2deg)}40%{transform:translateX(8px) rotate(2deg)}60%{transform:translateX(-6px)}80%{transform:translateX(5px)}}
  .c8rod{height:10px;margin:12px 6px 0;border-radius:6px;background:linear-gradient(#c9ced6,#8b929e);box-shadow:0 2px 2px rgba(0,0,0,.2)}
  .c8hs{display:flex;gap:6px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 4px 8px;direction:rtl;-webkit-overflow-scrolling:touch}
  .c8h{flex:0 0 86px;scroll-snap-align:center;border:0;background:none;padding:0;font:inherit;color:#4a3b30;position:relative}
  .c8h:before{content:'';display:block;margin:0 auto;width:14px;height:16px;border:2.5px solid #8b929e;border-bottom:0;border-radius:10px 10px 0 0}
  .c8h canvas{display:block;margin:-2px auto 0;width:76px;height:64px;border-radius:10px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.12)}
  .c8h span{display:block;font-size:11.5px;line-height:1.2;margin-top:3px}.c8h.lock{opacity:.5}.c8h.on canvas{outline:3px solid #e8925a}
  .c8nav{display:flex;align-items:center;justify-content:center;gap:10px;margin:6px 0}.c8nav button,.c8bt button{border:0;border-radius:999px;padding:8px 14px;background:#f3e3d0;font:inherit;color:#4a3b30}
  .c8bt{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:8px}.c8bt .pri{background:#e8925a;color:#fff}
  .c8msg{min-height:20px;font-size:14px;margin:4px 0;color:#7a3e2a}
  .c8paper{position:relative;box-sizing:border-box;margin:4px auto;width:300px;max-width:100%;min-height:330px;padding:18px 18px 22px;border-radius:6px;background:#fbf3df;box-shadow:inset 0 0 30px rgba(160,120,60,.25),0 3px 10px rgba(0,0,0,.2);text-align:right;font-size:15px;line-height:1.55;color:#4a3426;touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden}
  .c8paper .hid{color:rgba(120,80,40,.055);font-size:9.5px;line-height:1.35;margin-top:10px}.c8paper.mag .hid{color:#6b2f1a}
  .c8lens{position:absolute;width:120px;height:120px;border-radius:50%;overflow:hidden;border:5px solid #6b4a2a;box-shadow:0 4px 14px rgba(0,0,0,.35),inset 0 0 18px rgba(255,255,255,.4);pointer-events:none;z-index:2}
  .c8lens .c8paper{position:absolute;left:0;top:0;margin:0;max-width:none;box-sizing:border-box;box-shadow:none;transform-origin:0 0}
  .c8lh{position:absolute;width:12px;height:56px;background:#6b4a2a;border-radius:6px;pointer-events:none;z-index:1;transform-origin:50% 0}
  .c8ans{display:flex;gap:6px;justify-content:center;margin-top:8px}.c8ans button{border:0;border-radius:999px;padding:8px 14px;background:#e8925a;color:#fff;font:inherit}.c8ans input{width:70px;font:inherit;font-size:18px;text-align:center;border:1px solid #d8c2a8;border-radius:10px;padding:4px}
  #c8loupeBtn{font-size:18px}`; document.head.appendChild(st); }
  function modal(id,html){ css(); close(id); const m=document.createElement('div'); m.className='c8m'; m.id=id; m.innerHTML=`<div class="c8c" role="dialog" aria-modal="true">${html}</div>`; document.body.appendChild(m); m.addEventListener('click',e=>{ if (e.target===m) close(id); }); return m; }
  function close(id){ const e=$(id); if (e) e.remove(); if (id==='c8photo' && PHT){ clearInterval(PHT); PHT=null; } }
  function icon(cv,k){ const g=cv.getContext('2d'), it=IT[k]; cv.width=152; cv.height=128; g.setTransform(2,0,0,2,0,0); g.clearRect(0,0,76,64);
    const m={h:[38,30,22],n:[38,30],t:[38,46,20,14],e:[[30,30,2],[46,30,2]],r:[0,0,76,64],b:64};
    if (it.s==='b'){ g.fillStyle=it.c; g.beginPath(); g.moveTo(22,14); g.lineTo(54,14); g.lineTo(62,24); g.lineTo(56,28); g.lineTo(54,54); g.lineTo(22,54); g.lineTo(20,28); g.lineTo(14,24); g.closePath(); g.fill(); if (it.c2){ g.fillStyle=it.c2; for (let y=18;y<54;y+=8) g.fillRect(20,y,36,3.5); } g.strokeStyle='rgba(0,0,0,.15)'; for (let x=22;x<56;x+=3){ g.beginPath(); g.moveTo(x,16); g.lineTo(x,54); g.stroke(); } return; }
    if (it.s==='n'){ m.h=[38,6,22]; m.n=[38,24]; } if (it.s==='h'){ m.h=[38,44,24]; } if (it.s==='f'){ m.e=[[26,32,2],[50,32,2]]; m.h=[38,32,22]; }
    wear(g,m,'sit',k,{id:0,lk:0}); }
  let RID=null;
  function preview(cv,c,ext){ const g=cv.getContext('2d'), S0=cv.width; g.clearRect(0,0,S0,S0); if (!on()){ g.font='80px sans-serif'; g.textAlign='center'; g.fillText('🐱',S0/2,S0*0.62); return; }
    const e=comp(c,'sit',ext), k=S0*0.78/(e.h+PAD*0.3); g.save(); g.translate(S0/2,S0*0.94); g.scale(-k,k); g.drawImage(e.cv,-e.ax,-e.ay); g.restore(); }
  function rail(id){ const s=S(); let c=s.cats.find(x=>x.id===id)||s.cats[0]; RID=c.id; const m=modal('c8rail',`<h2>🧥 מתלה הבגדים</h2>
    <div class="c8nav"><button type="button" data-r="prev" aria-label="החתול הקודם">›</button><b id="c8rn"></b><button type="button" data-r="next" aria-label="החתול הבא">‹</button></div>
    <canvas class="c8pv" id="c8rpv" width="440" height="440"></canvas><div class="c8msg" id="c8rm"></div>
    <div class="c8rod"></div><div class="c8hs" id="c8hs">${ITEMS.map(it=>`<button type="button" class="c8h" data-k="${it.k}"><canvas></canvas><span>${esc(it.n)}${it.ph?' 📸':''}</span><span class="lv"></span></button>`).join('')}</div>
    <p>מחליקים את הקולבים ונוגעים כדי למדוד. רק בגדים רכים ונוחים, וחתול יכול לסרב. 📸 = רק לצילום, לכמה שניות.</p>
    <div class="c8bt"><button type="button" data-r="off">להוריד הכל</button><button type="button" data-r="photo">📸 לפינת הצילום</button><button type="button" class="pri" data-r="x">סיום</button></div>`);
    m.querySelectorAll('.c8h canvas').forEach((cv,i)=>icon(cv,ITEMS[i].k));
    const paint=()=>{ c=S().cats.find(x=>x.id===RID); const l=lvOf(c), W=c.w8||{}; $('c8rn').textContent=`${nm(c)} · רמה ${l}`; preview($('c8rpv'),c);
      m.querySelectorAll('.c8h').forEach(b=>{ const it=IT[b.dataset.k], lock=l<it.lv; b.classList.toggle('lock',lock); b.classList.toggle('on',W.n===it.k||W.b===it.k); b.querySelector('.lv').textContent=lock?`🔒 רמה ${it.lv}`:''; }); };
    paint();
    m.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{ const r=b.dataset.r, L=S().cats; const i=L.findIndex(x=>x.id===RID);
      if (r==='prev'||r==='next'){ RID=L[(i+(r==='next'?1:-1)+L.length)%L.length].id; $('c8rm').textContent=''; paint(); }
      if (r==='off'){ c.w8={}; CC.clear(); A.save(); paint(); $('c8rm').textContent='🧺 הכל חזר למתלה'; }
      if (r==='photo'){ close('c8rail'); photo(RID); } if (r==='x'){ close('c8rail'); if (A.selCat!=null) A.buildCard(); } });
    m.querySelectorAll('.c8h').forEach(b=>b.onclick=()=>{ const it=IT[b.dataset.k], msg=$('c8rm'); c=S().cats.find(x=>x.id===RID);
      if (lvOf(c)<it.lv){ msg.textContent=`🔒 נפתח ברמת קשר ${it.lv}. טיפול, משחק וזמן ביחד מעלים את הרמה`; return; }
      if (it.ph){ close('c8rail'); photo(RID,it.k); return; }
      const W=c.w8=c.w8||{}; if (W[it.s]===it.k){ W[it.s]=null; CC.clear(); A.save(); paint(); msg.textContent='חזר למתלה'; return; }
      if (refuses(c,it)){ const pv=$('c8rpv'); pv.classList.remove('no'); void pv.offsetWidth; pv.classList.add('no'); msg.textContent=`🙅 ${nm(c)} ${G(c,'ניער','ניערה')} את זה. לא היום, וזה בסדר`; return; }
      W[it.s]=it.k; if (it.s==='b') W.bt=gt(); CC.clear(); xp(c,1); A.save(); paint(); msg.textContent=`😻 ${nm(c)} ${G(c,'לובש','לובשת')} ${it.n}`; }); }
  let PHT=null; const ALBUM=[];
  function photo(id,prop){ const s=S(); const c=s.cats.find(x=>x.id===id)||s.cats[0]; const props=ITEMS.filter(x=>x.ph);
    const m=modal('c8photo',`<h2>📸 פינת הצילום · ${esc(nm(c))}</h2><div style="position:relative;display:inline-block"><canvas class="c8pv" id="c8ppv" width="560" height="560" style="width:280px;height:280px"></canvas><div class="c8lens hide" id="c8pl"></div></div>
      <div class="c8msg" id="c8pm">בוחרים אביזר לצילום. הוא נשאר כמה שניות בלבד ויורד.</div>
      <div class="c8bt">${props.map(p=>`<button type="button" data-p="${p.k}">${esc(p.n)}${lvOf(c)<p.lv?' 🔒':''}</button>`).join('')}<button type="button" data-p="">בלי אביזר</button></div>
      <div class="c8bt"><button type="button" data-p="lp">🔍 זכוכית מגדלת</button><a id="c8pd" class="hide" download="cat-town-${(c.id|0)}.png"><button type="button" class="pri">💾 שמירת התמונה</button></a><button type="button" data-p="x">סיום</button></div>`);
    let cur=null, LENS=false;
    const shot=(ext)=>{ const cv=$('c8ppv'); if (!cv) return; const g=cv.getContext('2d'); g.clearRect(0,0,560,560); const bg=g.createLinearGradient(0,0,0,560); bg.addColorStop(0,'#f7e6d0'); bg.addColorStop(0.62,'#efd6b8'); bg.addColorStop(0.63,'#d7b48c'); bg.addColorStop(1,'#c99e72'); g.fillStyle=bg; g.fillRect(0,0,560,560);
      g.fillStyle='#e8a0a8'; g.beginPath(); g.ellipse(280,500,190,40,0,0,7); g.fill(); g.fillStyle='rgba(255,255,255,.25)'; g.beginPath(); g.ellipse(260,490,150,22,0,0,7); g.fill();
      if (on()){ const e=comp(c,'sit',ext), k=560*0.7/e.h; g.save(); g.translate(280,505); g.scale(-k,k); g.drawImage(e.cv,-e.ax,-e.ay); g.restore(); }
      g.fillStyle='rgba(74,59,48,.55)'; g.font='bold 20px sans-serif'; g.textAlign='center'; g.fillText(`${nm(c)} · בית החתולים`,280,548); };
    shot(null);
    const run=(k)=>{ const it=IT[k], msg=$('c8pm'); if (PHT){ clearInterval(PHT); PHT=null; }
      if (!k){ cur=null; shot(null); msg.textContent='📷 בלי אביזר. ככה הכי טבעי'; snap(); return; }
      if (lvOf(c)<it.lv){ msg.textContent=`🔒 ${it.n} נפתח ברמת קשר ${it.lv}`; return; }
      if (refuses(c,it)){ const pv=$('c8ppv'); pv.classList.remove('no'); void pv.offsetWidth; pv.classList.add('no'); msg.textContent=`🙅 ${nm(c)} לא ${G(c,'מוכן','מוכנה')} ל${it.n}. מוותרים, צילום בלי`; shot(null); return; }
      cur=k; shot(k); let n=3; msg.textContent=`😼 ${n}…`; PHT=setInterval(()=>{ n--; if (!$('c8pm')){ clearInterval(PHT); PHT=null; return; } if (n>0){ msg.textContent=`😼 ${n}…`; return; }
        clearInterval(PHT); PHT=null; snap(); setTimeout(()=>{ if (!$('c8pm')) return; cur=null; shot(null); $('c8pm').textContent=`📸 צולם! ${it.n} ${it.s==='f'?'חוזרים':'חוזר'} למתלה, ${it.s==='f'?'הם':'הוא'} רק לצילום`; },1400); },900); };
    const snap=()=>{ const cv=$('c8ppv'); if (!cv) return; const u=cv.toDataURL('image/png'); ALBUM.push(u); if (ALBUM.length>6) ALBUM.shift(); const a=$('c8pd'); a.href=u; a.classList.remove('hide'); xp(c,2); const sc=S().c8=S().c8||{}; sc.ph=(sc.ph||0)+1;
      cv.style.filter='brightness(1.8)'; setTimeout(()=>{ cv.style.filter=''; },160); A.save(); };
    m.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{ const k=b.dataset.p; if (k==='x'){ close('c8photo'); return; } if (k==='lp'){ LENS=!LENS; $('c8pl').classList.toggle('hide',!LENS); if (LENS){ lensAt(140,140); $('c8pm').textContent='🔍 גוררים על התמונה כדי לראות פרטים קטנים'; } return; } run(k); });
    const pv=$('c8ppv'), lens=$('c8pl');
    const lensAt=(x,y)=>{ const z=2.4, r=60; lens.style.left=(x-r)+'px'; lens.style.top=(y-r)+'px'; lens.style.background=`url(${pv.toDataURL()}) no-repeat`; lens.style.backgroundSize=`${280*z}px ${280*z}px`; lens.style.backgroundPosition=`${-(x*z-r)}px ${-(y*z-r)}px`; };
    pv.style.touchAction='none'; pv.addEventListener('pointermove',e=>{ if (!LENS) return; const r=pv.getBoundingClientRect(); lensAt(e.clientX-r.left,e.clientY-r.top); }); pv.addEventListener('pointerdown',e=>{ if (!LENS) return; const r=pv.getBoundingClientRect(); lensAt(e.clientX-r.left,e.clientY-r.top); });
    if (prop) setTimeout(()=>run(prop),300); }
  const LETTER=`<p>יקירי,</p><p>אם אתה קורא את זה, מצאת את הזכוכית המגדלת שלי בקופסת הנעליים. היא הייתה של סבא שלי, והוא תמיד אמר: "מי שמסתכל מקרוב, רואה את מה שאחרים מפספסים."</p><p>החתולים שלי יודעים את זה מזמן. תסתכל עליהם מקרוב, ותסתכל גם על המכתב הזה.</p><p>באהבה,<br>רחל 🐾</p>`;
  const HIDDEN=`נ.ב. בבוידעם מחכה כספת ישנה עם מנעול של שלוש ספרות, ובפנים משהו שחשוב לי מאוד. כל ספרה מסתתרת בבית. הראשונה כבר כאן: כמה נשמות יש לחתול לפי הפתגם? שמרו אותה. את השתיים האחרות תמצאו בהמשך, עם הזכוכית.`;
  function loupe(){ const s=S(); const sc=s.c8=s.c8||{}; const m=modal('c8loupe',`<h2>🔍 המכתב של רחל</h2><p>מזיזים את הזכוכית המגדלת על הדף. מה שכתוב קטן מדי, רואים רק דרכה.</p>
    <div class="c8paper" id="c8pp">${LETTER}<p class="hid" id="c8hid">${HIDDEN}</p><div class="c8lh" id="c8lh"></div><div class="c8lens" id="c8lens"><div class="c8paper mag" id="c8pm2">${LETTER}<p class="hid">${HIDDEN}</p></div></div></div>
    <div class="c8msg" id="c8lm">${sc.lp?'🔍 כבר מצאת את ההודעה הנסתרת':''}</div>
    <div id="c8q" style="visibility:${sc.lp?'visible':'hidden'}"><b>החידה הראשונה:</b> כמה נשמות יש לחתול לפי הפתגם?<div class="c8ans"><input id="c8in" inputmode="numeric" maxlength="2" aria-label="התשובה" value="${sc.d1?sc.d1:''}"><button type="button" id="c8ok" class="pri">בודקים</button></div></div>
    <div class="c8bt"><button type="button" class="pri" id="c8lx">סגירה</button></div>`);
    const pp=$('c8pp'), lens=$('c8lens'), lh=$('c8lh'), mg=$('c8pm2'), Z=2.1, r=60; let found=0, need=!sc.lp;
    mg.style.width=pp.offsetWidth+'px'; mg.style.height=pp.offsetHeight+'px';
    const at=(x,y)=>{ lens.style.left=(x-r)+'px'; lens.style.top=(y-r)+'px'; lh.style.left=(x+r*0.55)+'px'; lh.style.top=(y+r*0.55)+'px'; lh.style.transform='rotate(-45deg)'; mg.style.transform=`translate(${r-5-x*Z}px,${r-5-y*Z}px) scale(${Z})`;
      if (need){ const hb=$('c8hid'); const hr=hb.getBoundingClientRect(), pr=pp.getBoundingClientRect(); const yy=y+pr.top, xx=x+pr.left; if (yy>hr.top-20 && yy<hr.bottom+20 && xx>hr.left && xx<hr.right){ found+=1; if (found>12){ need=false; sc.lp=1; A.save(); $('c8lm').textContent='✨ מצאת הודעה נסתרת של רחל! זו החידה הראשונה'; $('c8q').style.visibility='visible'; A.toast('🔍 גילית את הסוד של רחל'); } } } };
    at(pp.offsetWidth*0.5,pp.offsetHeight*0.3);
    const mv=e=>{ const b=pp.getBoundingClientRect(); at(Math.max(0,Math.min(b.width,e.clientX-b.left)),Math.max(0,Math.min(b.height,e.clientY-b.top))); };
    pp.addEventListener('pointermove',mv); pp.addEventListener('pointerdown',e=>{ try{ pp.setPointerCapture(e.pointerId); }catch(_){} mv(e); });
    $('c8lx').onclick=()=>close('c8loupe');
    const ok=$('c8ok'); if (ok) ok.onclick=()=>{ const v=($('c8in').value||'').trim(); if (v==='9'||v==='٩'){ sc.d1=9; A.save(); $('c8lm').textContent='✔ נכון! לחתול יש 9 נשמות. הספרה הראשונה של הכספת: 9. הכספת עצמה מגיעה בגרסה הבאה 🔐'; }
      else $('c8lm').textContent='🤔 לא בדיוק. רמז: יותר משמונה, פחות מעשר'; };
  }
  function chrome(){ css(); const cam=$('cam'); if (cam && !$('c8loupeBtn')){ const b=document.createElement('button'); b.type='button'; b.id='c8loupeBtn'; b.className='tipb'; b.setAttribute('aria-label','זכוכית מגדלת'); b.innerHTML='<svg class="ic" aria-hidden="true"><use href="#i-loupe"/></svg>'; b.onclick=loupe; cam.appendChild(b); }
    const st=$('settings'); if (st && !$('c8set')){ const b=document.createElement('button'); b.type='button'; b.id='c8set'; b.className='setRow toggle'; const lab=()=>{ b.textContent=OFF?'🎨 ציור החתולים: קלאסי':'🎨 ציור החתולים: מציאותי'; b.setAttribute('aria-pressed',OFF?'false':'true'); }; lab();
      b.onclick=()=>{ OFF=!OFF; try{ localStorage.setItem(PREF_K,OFF?'0':'1'); }catch(e){} lab(); CC.clear(); A.catSpr(); A.cats(); faces(); }; const d=$('setDone'); if (d) d.parentNode.insertBefore(b,d); else st.querySelector('.card').appendChild(b); szRow(st); }
    const cb=$('catsBtn'); if (cb && !cb._c8){ cb._c8=1; cb.addEventListener('click',()=>setTimeout(fosterUI,30)); }
    const fb=$('fillBtn'); if (fb && !fb._c8){ fb._c8=1; let last=-9; fb.addEventListener('click',()=>{ const T=gt(); if (T-last<3/24) return; last=T; for (const c of S().cats) xp(c,1); }); } }
  function start(){ const s=S(); if (!s) return; for (const id of ['c8rail','c8photo','c8loupe']) close(id); lastH=null; PET.clear(); CC.clear();
    if (s.c8!=null && (typeof s.c8!=='object' || Array.isArray(s.c8))) delete s.c8;
    if (s.c8 && s.c8.fo){ s.c8.fo=(Array.isArray(s.c8.fo)?s.c8.fo:[]).filter(x=>x && A.CAT_LOOKS[x.lk] && typeof x.n==='string').slice(0,12); }
    for (const c of s.cats){ if (typeof c.g8!=='number' || !isFinite(c.g8)) c.g8=60; c.g8=Math.max(0,Math.min(100,c.g8));
      if (c.b8 && (typeof c.b8!=='object' || !isFinite(c.b8.x))) delete c.b8; if (c.w8 && typeof c.w8!=='object') delete c.w8; if (c.w8){ for (const k of ['n','b']) if (c.w8[k] && !IT[c.w8[k]]) c.w8[k]=null; } }
    chrome(); fosterUI(); }
  const BR={ mix:{n:'חתול בית מעורב',h:1,w:1,kg:[3.8,4.7],p:.25}, long:{n:'חתול בית ארוך שיער',h:1.03,w:1.03,kg:[4.0,5.0],p:.2},
    british:{n:'בריטי קצר שיער',h:1.05,w:1.12,kg:[4.4,6.2],p:.4}, mc:{n:'מיין קון',h:1.3,w:1.08,kg:[5.4,7.6],p:.15},
    sphynx:{n:'ספינקס',h:.94,w:.9,kg:[3.3,4.2],p:.08}, persian:{n:'פרסי (ארוך שיער)',h:.98,w:1.08,kg:[3.8,5.0],p:.25}, siam:{n:'סיאמי',h:.94,w:.88,kg:[3.0,4.2],p:.05} };
  const LKBR={ sphynx:'sphynx', longgrey:'long', longmix:'long', british:'british', mainecoon:'mc', persian:'persian' };
  const SZ_K='cattown-sz-sf'; let BIG=false; try{ BIG=localStorage.getItem(SZ_K)==='big'; }catch(e){}
  const RF=()=>BIG?0.744:0.456;   
  function breedOf(c){ if (!c.br8 || !BR[c.br8]) c.br8=LKBR[lkOf(c)]||'mix'; return BR[c.br8]; }
  function rnd8(c,k){ return rngOf(1013+(c.id|0)*131+(lkOf(c)==null?0:A.CAT_LOOKS.findIndex(x=>x.look===lkOf(c)))*17+k)(); }
  function chubby(c){ if (c.bc8==null){ const b=breedOf(c); c.bc8=(lkOf(c)==='chubby'||rnd8(c,3)<b.p)?1:0; } return c.bc8===1; }
  const male=c=>A.look(c).g!=='f';
  const kitS=c=>{ if (!c.kc) return 1; if (c.fs || c.kd==null) return 0.7; const s=S(); return 0.7+0.3*Math.max(0,Math.min(1,((s?s.day:0)-c.kd)/8)); };
  function hOf(c){ const b=breedOf(c), lk=lkOf(c); return kitS(c)*b.h*(male(c)?1.04:0.96)*(lk==='smallgrey'?0.9:1)*(0.97+rnd8(c,5)*0.06); }
  function sz(c){ return RF()*hOf(c); }
  function widthOf(c){ return Math.min(1.2, breedOf(c).w*(chubby(c)?1.1:1)); }
  function kgOf(c){ const b=breedOf(c); return Math.round(b.kg[male(c)?1:0]*(chubby(c)?1.14:1)*(lkOf(c)==='smallgrey'?0.85:1)*(0.95+rnd8(c,7)*0.1)*10)/10; }
  function breedHTML(c){ const b=breedOf(c), ch=chubby(c), cm=Math.round(24.5*hOf(c));
    return `<div class="c8row"><b>🧬 זן: ${esc(b.n)}</b></div><small>${ch?G(c,'שמנמן','שמנמנה')+' (במשקל בריא)':G(c,'מבנה רגיל','מבנה רגיל')} · כ־${String(kgOf(c)).replace('.',',')} ק״ג · כ־${cm} ס״מ בכתפיים${LKBR[lkOf(c)]?'':' · הגיע'+G(c,'','ה')+' דרך העמותה'}</small>`; }
  const bz=c=>{ const z=1.0*sz(c)+0.22; return Math.max(0.42,z); };
  const FS={ food:[.38,.5,.72], water:[.38,.5,.72], fountain:[.6,.5,.7], toys:[.55,.5,.72], litter:[.52,.5,.5], litterx:[.64,.5,.55], box:[.62,.5,.55], catbed:[.6,.5,.55], post:[.66,.5,.5] };
  function fs(f){ const v=FS[f.type]; if (!v) return 0; const k=BIG?Math.min(1,v[0]*1.7):v[0]; if (k>0.995) return 0; return [k,f.x+v[1],f.y+v[2]]; }
  function szRow(st){ if ($('c81sz')) return; const b=document.createElement('button'); b.type='button'; b.id='c81sz'; b.className='setRow toggle';
    const lab=()=>{ b.textContent=BIG?'📏 גודל החתולים: מוגדל':'📏 גודל החתולים: אמיתי (ביחס לרהיטים)'; b.setAttribute('aria-pressed',BIG?'true':'false'); }; lab();
    b.onclick=()=>{ BIG=!BIG; try{ localStorage.setItem(SZ_K,BIG?'big':'real'); }catch(e){} lab(); CC.clear(); A.catSpr(); A.sprDirty(); };
    const d=$('c8set'); if (d && d.nextSibling) d.parentNode.insertBefore(b,d.nextSibling); else (st.querySelector('.card')||st).appendChild(b); }
  const ATE=new WeakMap(), FAV=new WeakMap(), SAID=new WeakMap();
  const CARE_T=['eat','drink','litter','beg'];
  function fav(c){ let f=FAV.get(c); if (f==null){ f=['high','sun','wander','nap'][Math.floor(rnd8(c,11)*4)]; FAV.set(c,f); } return f; }
  function opts(c,o){ const s=S(); if (!s || !o.length) return;
    if (s.camp && s.camp.hide===c.id && s.furn.some(f=>f.type==='closet')){ const keep=o.filter(x=>CARE_T.includes(x.type)); o.length=0; o.push(...keep); return; }   // hiding: only food, water and the litter box get her out
    const T=gt(), ate=ATE.get(c), night=s.time>=22||s.time<6, F=fav(c), whim=Math.random()<0.3?Math.floor(Math.random()*o.length):-1;
    for (let i=0;i<o.length;i++){ const x=o[i]; if (CARE_T.includes(x.type)) continue; let m=1;
      if (x.type==='rest'||x.type==='floor'||x.type==='sun'){ if (ate!=null && T-ate<1.5/24) m*=1.8; if (night) m*=1.4; }
      if ((F==='high' && x.type==='perch') || (F==='sun' && x.type==='sun')) m*=1.6; else if (F==='wander' && x.type==='wander') m*=1.8; else if (F==='nap' && x.type==='rest') m*=1.3;
      if (i===whim) m*=1.8; x.s*=m; } }
  function selfMsg(c,a,T){ if (!a || a.phase!=='do') return; const F=fav(c), hit=(F==='high'&&a.type==='perch')||(F==='sun'&&a.type==='sun')||(F==='nap'&&a.type==='rest');
    if (!hit) return; const d=Math.floor(T); if (SAID.get(c)===d) return; SAID.set(c,d); if (Math.random()<0.5) return;
    const t=window.__ct&&window.__ct.actText?window.__ct.actText(c):''; if (t) A.tickMsg(`🐾 ${nm(c)} ${G(c,'בחר','בחרה')} לבד: ${t}`); }
  function refuseP(c){ const a=c.act, rest=a && a.phase==='do' && ['rest','floor','sun','perch'].includes(a.type); let p=0.3-lvOf(c)*0.024;
    if (rest) p+=0.25; if (A.has(c,'shy')) p+=0.1; if (A.has(c,'social')) p-=0.08; if (fav(c)==='wander') p+=0.05; if (A.catHappy(c)<40) p+=0.15; return Math.max(0.04,Math.min(0.75,p)); }
  function no(c){ A.say(c,'😼 לא עכשיו',{force:true,meow:false}); }
  function invite(c,k,q){ const a=c.act;
    if (a && CARE_T.includes(a.type)){ if (q) A.say(c,'🍽️ רגע, אוכל',{force:true,meow:false}); else A.toast(`🍽️ ${nm(c)} ${G(c,'עסוק','עסוקה')} בדברים חשובים. אחר כך`); return; }
    const C=S().camp; if (C && C.hide===c.id){ A.toast(`🙈 ${nm(c)} ${G(c,'מתחבא','מתחבאת')}. רק חטיף ושקט`); return; }
    if (Math.random()<refuseP(c)){ no(c); if (!q) A.toast(`😼 ${nm(c)} ${G(c,'החליט','החליטה')} שלא עכשיו. חתולים בוחרים לבד, וזה בסדר`); return; }
    if (k==='call'){ const r=A.randFloor('main'); if (a) A.endAct(c,0); if (r && A.startAct(c,{type:'wander',x:r[0],y:r[1],z:0})){ A.say(c,'מיאו? 🐾',{force:true}); xp(c,1); A.addHeart(c); } return; }
    const s=S(); let best=null, bd=1e9; for (const f of s.furn){ if (!['toys','wand','post'].includes(f.type)) continue; const d=Math.hypot(f.x+0.5-c.x,f.y+0.5-c.y); if (d<bd){ bd=d; best=f; } }
    if (a) A.endAct(c,0);
    if (best && A.startAct(c,{type:'play',fid:best.id,slot:0,x:best.x+0.5,y:best.y+0.95,z:0})){ A.say(c,c.fs?'🧶 משחק שקט, על הרצפה':'😸 יאללה!',{force:true}); }   // 0.9.2-alpha.2: a kitten in rehab plays too, gently (floor toys, no jumping)
    else { c.needs.fun=Math.min(100,c.needs.fun+15); A.behStart&&A.behStart(c,'purr',true,true); A.say(c,'😸 משחקים כאן!',{force:true}); xp(c,2); }
    A.save(); }
  let TAPT=new WeakMap();
  function tap(c){ const a=c.act; if (!a || a.phase!=='do' || CARE_T.includes(a.type)) return false; const t=performance.now(); if (t-(TAPT.get(c)||0)<4000) return false; TAPT.set(c,t);
    if (Math.random()<refuseP(c)*0.6){ no(c); return true; } return false; }
  function hidF(c){ try{ const K=window.__ct&&window.__ct.camp&&window.__ct.camp(); return K&&K.hidden?K.hidden(c):null; }catch(e){ return null; } }
  function rl(lx,ly,w,h,r){ switch(r&3){ case 1: return [h-ly,lx]; case 2: return [w-lx,h-ly]; case 3: return [ly,w-lx]; default: return [lx,ly]; } }
  function peek(g,c,f,now){ const r=f.r|0, Q=(lx,ly,z)=>{ const q=rl(lx,ly,2,1,r); return A.P(f.x+q[0],f.y+q[1],z); };
    const a0=Q(1.5,0.62,0), a1=Q(1.5,0.9,0), vis=a1[1]>a0[1]+0.1, lk=lkOf(c), cf=COAT[lk]||COAT.tabby1, col=cf[0]==='skin'?cf[1]:cf[1], eye=cf[4]||'#e8c43a', HW=A.HW;
    const poly=(pts,fill,st)=>{ g.beginPath(); pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); g.fillStyle=fill; g.fill(); if (st){ g.strokeStyle=st; g.lineWidth=Math.max(0.6,HW*0.025); g.stroke(); } };
    if (!vis){ const p=Q(1,0.3,1.95); g.save(); g.font=`${Math.round(Math.max(12,HW*0.45))}px sans-serif`; g.textAlign='center'; g.fillText('🙈',p[0],p[1]); g.restore(); return; }
    poly([Q(1.01,0.625,0.06),Q(1.94,0.625,0.06),Q(1.94,0.625,1.62),Q(1.01,0.625,1.62)],'#24170f');
    poly([Q(1.01,0.625,0.06),Q(1.94,0.625,0.06),Q(1.94,0.625,0.2),Q(1.01,0.625,0.2)],'rgba(255,255,255,.06)');
    for (const [lx,cc] of [[1.12,'#5a6f8a'],[1.32,'#8a4b55'],[1.52,'#c9b38a'],[1.74,'#4f6b55']]) poly([Q(lx,0.6,1.5),Q(lx+0.16,0.6,1.5),Q(lx+0.18,0.6,0.85),Q(lx-0.02,0.6,0.85)],cc);
    const blink=((now/1000+(c.id|0)*1.7)%4.2)<0.14, ez=0.2, ex=1.3;
    const hd=Q(ex+0.04,0.6,ez-0.02); g.fillStyle=col; g.globalAlpha=0.85; g.beginPath(); g.ellipse(hd[0],hd[1],HW*0.13,HW*0.1,0,0,7); g.fill(); g.globalAlpha=1; g.strokeStyle='rgba(255,236,210,.22)'; g.lineWidth=Math.max(0.6,HW*0.012); g.stroke();
    for (const s of [-1,1]){ const b0=Q(ex+0.04+s*0.07,0.6,ez+0.05), tp=Q(ex+0.04+s*0.09,0.6,ez+0.13), b1=Q(ex+0.04+s*0.025,0.6,ez+0.06); poly([b0,tp,b1],col); }
    for (const s of [-1,1]){ const p=Q(ex+0.04+s*0.045,0.6,ez); g.fillStyle=eye; g.beginPath(); g.ellipse(p[0],p[1],HW*0.04,blink?HW*0.006:HW*0.032,0,0,7); g.fill();
      if (!blink){ g.fillStyle='#120c08'; g.beginPath(); g.ellipse(p[0],p[1],HW*0.011,HW*0.028,0,0,7); g.fill(); g.fillStyle='rgba(255,255,255,.8)'; g.beginPath(); g.arc(p[0]-HW*0.012,p[1]-HW*0.012,HW*0.007,0,7); g.fill(); } }
    const w=Math.sin(now*0.004+(c.id|0))*0.05, t0=Q(1.12,0.63,0.03), t1=Q(1.02,0.82+w,0.02), t2=Q(0.86+w,0.92,0.02);
    g.strokeStyle=col; g.lineCap='round'; g.lineWidth=Math.max(1.5,HW*0.055); g.beginPath(); g.moveTo(t0[0],t0[1]); g.quadraticCurveTo(t1[0],t1[1],t2[0],t2[1]); g.stroke();
    g.strokeStyle='rgba(0,0,0,.18)'; g.lineWidth=Math.max(0.5,HW*0.012); g.stroke();
    const K=A.KC(f,'#d08b46'), h0=1.96, e0=[h0-0.92*Math.cos(0.96),0.62+0.92*Math.sin(0.96)];
    poly([Q(h0,0.62,0.06),Q(e0[0],e0[1],0.06),Q(e0[0],e0[1],1.64),Q(h0,0.62,1.64)],A.shade(K,0.82),A.shade(K,0.6));
    const kn=Q(e0[0]+0.1,e0[1]-0.07,0.88); g.fillStyle='#f8c75e'; g.beginPath(); g.arc(kn[0],kn[1],Math.max(1,HW*0.03),0,7); g.fill(); }
  start();
  let RG=null; const RZ=2.4; // ring zoom: a gentle step in, most of the flat still on screen // {id, mode:'ring'|'groom'|'sheet'|'clothes', raf, tab}
  const MOOD=h=>h>80?'😻':h>62?'😺':h>45?'🐱':h>30?'😿':'🙀';
  function rcss(){ if ($('c8rcss')) return; const st=document.createElement('style'); st.id='c8rcss'; st.textContent=`
#c8ring{position:fixed;inset:0;pointer-events:none;z-index:6}
#c8ring .rb{position:absolute;width:46px;height:46px;margin:-23px 0 0 -23px;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none;border-radius:50%;border:0;--t:#f5e6d2;--b:#d6b993;--sh:#a3835f;--in:#fffaf2;background:radial-gradient(circle at 50% 40%,#fff 0,var(--in) 11px,var(--in) 15px,rgba(0,0,0,.10) 15.6px,transparent 16.4px),linear-gradient(180deg,var(--t),var(--b));box-shadow:0 3px 0 var(--sh),0 7px 12px rgba(50,30,15,.38),inset 0 2px 1px rgba(255,255,255,.6),inset 0 -2px 1px rgba(0,0,0,.14);pointer-events:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;font:inherit;color:#4a3b30;transform:scale(.2);opacity:0;transition:transform .22s cubic-bezier(.3,1.6,.5,1),opacity .15s}
#c8ring .rb.cf{--t:#ffc77f;--b:#ee8636;--sh:#bd5f22;--in:#fff4e4}
#c8ring .rb.cp{--t:#ffaccb;--b:#e35d8d;--sh:#ad3f68;--in:#fff1f6}
#c8ring .rb.cc{--t:#a9c6ff;--b:#5a80e4;--sh:#3d5fb0;--in:#eef3ff}
#c8ring .rb.ch{--t:#86e0c4;--b:#2ba383;--sh:#1d785f;--in:#eafbf5}
#c8ring .rb.lt.need:after{right:auto;left:-7px}
#c8ring .rb .rl{position:absolute;top:calc(100% + 5px);left:50%;transform:translateX(-50%);white-space:nowrap;font-size:11.5px;font-weight:800;line-height:15px;color:#3b281c;background:rgba(255,251,245,.96);border-radius:8px;padding:0 6px;box-shadow:0 1px 3px rgba(50,30,15,.3);pointer-events:none;direction:rtl}
#c8ring.on .rb{transform:scale(1);opacity:1}
#c8ring .rb:before{content:'';position:absolute;inset:-5px;border-radius:50%}
#c8ring .rb svg{display:block;pointer-events:none}
#c8ring .rb:active{transform:translateY(2px) scale(.94)}
#c8ring .rtip{position:absolute;transform:translate(-50%,-100%);background:rgba(74,59,48,.92);color:#fff;border-radius:8px;padding:3px 8px;font-size:12.5px;font-weight:700;white-space:nowrap;pointer-events:none}
#c8ring .rb.cd{opacity:.55!important}
#c8ring .rb.need{animation:c8pulse 1.5s ease-in-out infinite}
#c8ring .rb.need:after{content:'!';position:absolute;top:1px;right:-7px;width:17px;height:17px;border-radius:50%;background:linear-gradient(180deg,#ff8a6a,#e0452a);color:#fff;font-size:11px;font-weight:900;line-height:15px;text-align:center;border:2px solid #fff;box-sizing:border-box;box-shadow:0 1px 3px rgba(0,0,0,.3)}
@keyframes c8pulse{0%,100%{box-shadow:0 0 0 0 rgba(255,140,90,.75),0 3px 0 var(--sh),0 7px 12px rgba(50,30,15,.38),inset 0 2px 1px rgba(255,255,255,.6),inset 0 -2px 1px rgba(0,0,0,.14)}50%{box-shadow:0 0 0 9px rgba(255,140,90,0),0 3px 0 var(--sh),0 7px 12px rgba(50,30,15,.38),inset 0 2px 1px rgba(255,255,255,.6),inset 0 -2px 1px rgba(0,0,0,.14)}}
@media (prefers-reduced-motion:reduce){#c8ring .rb.need{animation:none;box-shadow:0 0 0 3px rgba(255,140,90,.7),0 3px 0 var(--sh),0 7px 12px rgba(50,30,15,.38)}}
#c8ring .rchip{position:absolute;transform:translate(-50%,-100%);background:rgba(74,59,48,.88);color:#fff;border-radius:999px;padding:4px 10px;font-size:13px;font-weight:700;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.2)}
#c8ring .rchip small{font-weight:600;opacity:.9;margin-inline-start:4px}
#c8ring .rhalo{position:absolute;border-radius:50%;border:2px dashed rgba(255,255,255,.75);background:rgba(255,248,236,.16);transform:translate(-50%,-50%);transition:width .2s,height .2s}
#c8bs{position:fixed;left:0;right:0;bottom:calc(var(--bar) + var(--safeb));height:min(31vh,250px);background:var(--card);border-radius:18px 18px 0 0;box-shadow:0 -4px 18px rgba(74,59,48,.22);z-index:7;display:flex;flex-direction:column;transform:translateY(calc(100% + 140px));transition:transform .25s ease}
#c8bs.on{transform:none}
#c8bs .hd{flex:none;padding:6px 12px 0;touch-action:none}
#c8bs .grab{width:42px;height:5px;border-radius:3px;background:#d9cbb9;margin:0 auto 6px}
#c8bs .ttl{display:flex;align-items:center;gap:8px}
#c8bs .ttl canvas{width:34px;height:34px;border-radius:50%;background:var(--bg)}
#c8bs .ttl b{font-size:16px}
#c8bs .ttl small{color:var(--soft);font-size:12.5px}
#c8bs .ttl .x{margin-inline-start:auto;border:0;background:var(--bg);border-radius:50%;width:30px;height:30px;font-size:14px}
#c8bs .tabs{display:flex;gap:4px;margin:8px 0 0;border-bottom:1px solid #eadfce}
#c8bs .tabs button{flex:1;display:flex;align-items:center;justify-content:center;gap:4px;border:0;background:none;padding:6px 0 7px;font:inherit;font-size:14px;font-weight:700;color:var(--soft);border-bottom:3px solid transparent}
#c8bs .tabs button.on{color:#4a3b30;border-bottom-color:#e8925a}
#c8bs .bd{flex:1;overflow:auto;padding:8px 12px 10px;font-size:14px}
#c8bs .bd .c8row{display:flex;align-items:center;gap:8px;margin:4px 0}
#c8bs .bd .c8row b{white-space:nowrap}
#c8bs .bd .track{flex:1;height:8px;border-radius:5px;background:var(--bg);overflow:hidden;display:block}
#c8bs .bd .track s{display:block;height:100%;text-decoration:none}
#c8bs .bd small{color:var(--soft);display:block}
#c8bs .bd .acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
#c8bs .bd .acts button{border:0;background:linear-gradient(180deg,#fff 0%,#fbf1e4 100%);border-radius:999px;padding:4px 13px 4px 5px;font:inherit;font-size:14px;font-weight:700;color:#3f2b1f;display:inline-flex;align-items:center;gap:7px;box-shadow:0 2px 0 #dcc4a6,0 4px 8px rgba(60,35,15,.16),inset 0 1px 0 #fff;--t:#f5e6d2;--b:#d6b993;--sh:#a3835f;--in:#fffaf2}
#c8bs .bd .acts button:active{transform:translateY(2px);box-shadow:0 0 0 #dcc4a6,0 2px 4px rgba(60,35,15,.16)}
#c8bs .bd .acts button svg{width:30px;height:30px;padding:4px;box-sizing:border-box;border-radius:50%;flex:none;background:radial-gradient(circle at 50% 40%,#fff 0,var(--in) 8px,var(--in) 10px,transparent 10.6px),linear-gradient(180deg,var(--t),var(--b));box-shadow:0 2px 0 var(--sh),inset 0 1px 1px rgba(255,255,255,.6)}
#c8bs .acts button[data-a="call"],#c8bs .acts button[data-a="inv"]{--t:#ffaccb;--b:#e35d8d;--sh:#ad3f68;--in:#fff1f6}
#c8bs .acts button[data-a^="g"]{--t:#a9c6ff;--b:#5a80e4;--sh:#3d5fb0;--in:#eef3ff}
#c8bs .c8cp .cpDuty button,#c8bs .vtCard button{box-shadow:0 2px 0 #c9b49a,0 4px 8px rgba(60,35,15,.16)!important;font-weight:700}
#c8bs .ttl .x{display:flex;align-items:center;justify-content:center}
#c8bs .c8cp{margin-top:8px}
#c8bs .c8cp .cpDuty{margin:6px 0;padding:6px 8px;border-radius:10px;background:var(--bg);font-size:13px}
#c8bs .c8cp .cpDuty button{border:1px solid #eadfce;background:#fff;color:#4a3b30;border-radius:999px;padding:4px 10px;font:inherit;font-size:13px;margin-top:4px}
#c8bs .c8ren{display:flex;gap:6px;margin-top:8px}
#c8bs .c8ren input{flex:1;min-width:0;border:1px solid #eadfce;border-radius:10px;padding:5px 8px;font:inherit;font-size:14px}
#c8bs .c8ren button{border:1px solid #eadfce;background:#fff;border-radius:10px;width:36px;display:flex;align-items:center;justify-content:center}
#c8bs .nd{display:grid;grid-template-columns:22px 52px 1fr 26px;align-items:center;gap:6px;font-size:13px;margin:3px 0}
#c8cs{position:fixed;left:0;right:0;bottom:calc(var(--bar) + var(--safeb));height:min(20vh,150px);background:rgba(255,250,242,.97);border-radius:16px 16px 0 0;box-shadow:0 -3px 14px rgba(74,59,48,.2);z-index:7;display:flex;flex-direction:column;transform:translateY(calc(100% + 140px));transition:transform .22s ease}
#c8cs.on{transform:none}
#c8cs .hd{display:flex;align-items:center;gap:6px;padding:6px 10px 2px;font-size:13.5px}
#c8cs .hd b{white-space:nowrap}
#c8cs .hd .m{color:var(--soft);font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}
#c8cs .hd button{border:0;background:var(--bg);border-radius:999px;padding:4px 10px;font:inherit;font-size:12.5px}
#c8cs .hd .ib{width:32px;height:28px;padding:0;display:flex;align-items:center;justify-content:center;flex:none}
#c8cs .hs{flex:1;display:flex;gap:6px;overflow-x:auto;padding:4px 10px 8px;scroll-snap-type:x mandatory;position:relative}
#c8cs .hs:before{content:'';position:absolute}
#c8cs .h{flex:none;width:70px;scroll-snap-align:start;border:2px solid transparent;border-radius:12px;background:#fff;display:flex;flex-direction:column;align-items:center;padding:2px 2px 4px;font:inherit;font-size:10.5px;line-height:12px;color:#4a3b30;position:relative}
#c8cs .h canvas{width:56px;height:47px}
#c8cs .h.on{border-color:#e8925a;background:#fff3e6}
#c8cs .h.lock{opacity:.45}
#c8cs .h .lv{position:absolute;top:2px;inset-inline-start:3px;font-size:10px;display:flex;align-items:center;gap:1px;font-weight:700}
`; document.head.appendChild(st); }
  const IB='#5b3f2e', IP='#f6c28b', IR='#f2a7b0', IY='#f7dc8f', IK='#a8d3ea', IG='#b5d6a7', IW='#fff6e8';
  const ICB=`<rect x="2.8" y="4.5" width="12.5" height="5.5" rx="2.6" fill="${IP}"/><path d="M15.3 6.4h4.6a1.3 1.3 0 0 1 0 2.6h-4.6" fill="${IY}"/><path d="M5.3 10v3.4M7.9 10v3.4M10.5 10v3.4M13.1 10v3.4M3.5 18.5c2.2-1.6 4.3-1.6 6.4 0s4.3 1.6 6.4 0 3.2-1.4 4.6-.6"/>`;
  const IC={
    call:`<g transform="rotate(-10 12 12)"><path d="M8.5 13V6.6a1.35 1.35 0 0 1 2.7 0v4.6V5.2a1.35 1.35 0 0 1 2.7 0v6V6a1.35 1.35 0 0 1 2.7 0v6.4V9a1.35 1.35 0 0 1 2.7 0v5c0 3.9-2.7 6.5-6.3 6.5-2.6 0-4.1-1.1-5.6-3.4L5 13.6a1.4 1.4 0 0 1 2.3-1.6l1.2 1.6" fill="${IP}"/></g><path d="M3.4 7.4c-.7 1-.8 2.3-.2 3.4M20.4 2.9c1 .5 1.6 1.3 1.8 2.4"/>`,
    inv:`<circle cx="11" cy="11.5" r="7" fill="${IR}"/><path d="M5.4 8.2c3.3-.6 7 1.3 9.6 5.6M4.3 12.6c3.2-.4 6.3 1.7 7.6 6M8.6 5c3.4 1.4 6.3 4.6 7.6 9M16.2 16.6c1.6 1.6 3.4 2.4 5.6 1.9"/>`,
    groom:ICB, gb:ICB,
    feed:`<path d="M3 11.5h18c-.3 4.6-4.1 7.7-9 7.7s-8.7-3.1-9-7.7z" fill="${IP}"/><path d="M8.5 19.6h7"/><path d="M6.4 14.6h11.2" stroke="${IW}" stroke-width="1.5"/><circle cx="8.4" cy="9.4" r="1.3" fill="${IB}" stroke="none"/><circle cx="11.9" cy="8.6" r="1.3" fill="${IB}" stroke="none"/><circle cx="15.4" cy="9.4" r="1.3" fill="${IB}" stroke="none"/><circle cx="10.1" cy="6.2" r="1.1" fill="${IB}" stroke="none"/><circle cx="13.7" cy="6.2" r="1.1" fill="${IB}" stroke="none"/>`,
    wear:`<path d="M8.3 4.2 4 6.4l-1.6 5.2 3.1 1.2 1.2-2.6V20h10.6v-9.8l1.2 2.6 3.1-1.2L20 6.4l-4.3-2.2c-.6 1.7-2 2.6-3.7 2.6s-3.1-.9-3.7-2.6z" fill="${IK}"/><path d="M6.7 14.2h10.6M6.7 16.9h10.6"/>`,
    info:`<circle cx="12" cy="12" r="8.6" fill="${IY}"/><circle cx="12" cy="7.9" r="1.25" fill="${IB}" stroke="none"/><path d="M10.6 11H12v6M10.4 17h3.2"/>`,
    back:`<path d="M15 5.5l4 4-4 4M19 9.5h-9a4.5 4.5 0 0 0 0 9h2.5"/>`,
    gn:`<circle cx="6.3" cy="7" r="2.7" fill="${IP}"/><circle cx="6.3" cy="17" r="2.7" fill="${IP}"/><path d="M8.6 8.5l11.9 6.9M8.6 15.5l11.9-6.9"/><circle cx="13.6" cy="12" r=".9" fill="${IB}" stroke="none"/>`,
    ge:`<path d="M4.5 19.5c-.6-3.4 0-6.4 1.6-8.6L5.4 3.8l5 3.2h3.2l5-3.2-.7 7.1c1.6 2.2 2.2 5.2 1.6 8.6z" fill="${IP}"/><path d="M7.1 6.6l.4 3 1.8-1.2zM16.9 6.6l-.4 3-1.8-1.2z" fill="${IR}" stroke="${IR}" stroke-width="1"/><circle cx="9.6" cy="13.6" r=".9" fill="${IB}" stroke="none"/><circle cx="14.4" cy="13.6" r=".9" fill="${IB}" stroke="none"/><path d="M16.4 8.2l4.4-4.4" stroke-width="1.6"/><circle cx="21" cy="3.6" r="1.6" fill="${IW}" stroke-width="1.4"/>`,
    gw:`<path d="M2.8 11.5h18.4v1.6a5.4 5.4 0 0 1-5.4 5.4H8.2a5.4 5.4 0 0 1-5.4-5.4z" fill="${IK}"/><path d="M7 18.5l-1 2.2M17 18.5l1 2.2M5.5 11.5V6.2a2.2 2.2 0 0 1 4.3-.6"/><circle cx="14" cy="8.4" r="1.7" fill="${IW}"/><circle cx="17.6" cy="6.4" r="1.2" fill="${IW}"/><circle cx="15.4" cy="3.9" r=".9" fill="${IW}"/>`,
    coax:`<path d="M2.8 12c2.8-4.2 8.6-4.6 12.2 0-3.6 4.6-9.4 4.2-12.2 0z" fill="${IP}"/><path d="M15 12l5.6-3.8v7.6z" fill="${IP}"/><circle cx="6.6" cy="11.3" r=".9" fill="${IB}" stroke="none"/><path d="M9.6 9.6c.9 1.5.9 3.3 0 4.8"/>`,
    x:`<path d="M7 7l10 10M17 7 7 17" stroke-width="2.2"/>`,
    off:`<path d="M10.1 6.3a1.9 1.9 0 1 1 1.9 1.9v1.4" /><path d="M12 9.6 3.2 15.6c-.6.4-.3 1.3.4 1.3h16.8c.7 0 1-.9.4-1.3z" fill="${IY}"/>`,
    lock:`<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.2" fill="${IY}"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><circle cx="12" cy="15.2" r="1.1" fill="${IB}" stroke="none"/>`,
    photo:`<path d="M3 8.6a2 2 0 0 1 2-2h2.4l1.5-2.2h6.2l1.5 2.2H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="${IG}"/><circle cx="12" cy="13.2" r="3.6" fill="${IW}"/>`,
    bond:`<path d="M12 20s-8-4.8-8-10.4a4.3 4.3 0 0 1 8-2.2 4.3 4.3 0 0 1 8 2.2C20 15.2 12 20 12 20z" fill="${IR}"/>`,
    pen:`<path d="M4.5 19.5l1-4.2L15.8 5a2 2 0 0 1 2.9 0l.3.3a2 2 0 0 1 0 2.9L8.7 18.5z" fill="${IY}"/><path d="M14 6.8l3.2 3.2M4.5 19.5h6"/>`,
    blink:`<path d="M4.2 19.6c-.9-3.6-.2-6.9 1.6-9.1L5 4l5.2 3.2h3.6L19 4l-.8 6.5c1.8 2.2 2.5 5.5 1.6 9.1z" fill="${IP}"/><path d="M7.2 13.4c1.2 1.1 2.7 1.1 3.9 0M12.9 13.4c1.2 1.1 2.7 1.1 3.9 0M7.6 14.3l-.5.9M16.4 14.3l.5.9"/><path d="M11.2 16.3h1.6l-.8.9z" fill="${IR}" stroke="${IR}" stroke-width="1"/>`,
    vet:`<path d="M6.5 3.5v4.8a3.9 3.9 0 0 0 7.8 0V3.5"/><path d="M10.4 12.2v2.6a4.4 4.4 0 0 0 8.8 0v-2.1"/><circle cx="19.2" cy="10.6" r="2.3" fill="${IK}"/><path d="M5.2 3.5h2.6M13 3.5h2.6"/>`,
    iso:`<rect x="6" y="3.3" width="12" height="17.2" rx="1.4" fill="${IY}"/><circle cx="15" cy="12.4" r=".95" fill="${IB}" stroke="none"/><path d="M3.4 20.5h17.2"/>`,
    scale:`<path d="M4 19.2h16l-1.5-8.4H5.5z" fill="${IG}"/><circle cx="12" cy="14.6" r="2.5" fill="${IW}"/><path d="M12 14.6l1.1-1.3M8.6 10.8V7.6h6.8v3.2"/>`,
    duty:`<rect x="5" y="4.4" width="14" height="16.2" rx="2.2" fill="${IY}"/><path d="M9 4.4V2.9h6v1.5M8.6 12.9l2.4 2.4 4.6-4.8"/>`,
    car:`<rect x="2.8" y="8" width="18.4" height="11.6" rx="3" fill="${IY}"/><path d="M8.4 8V5.6a1.4 1.4 0 0 1 1.4-1.4h4.4a1.4 1.4 0 0 1 1.4 1.4V8"/><rect x="6.4" y="11" width="8" height="5.8" rx="1" fill="${IW}"/><path d="M8.4 11v5.8M10.4 11v5.8M12.4 11v5.8"/><circle cx="17.4" cy="13.9" r="1" fill="${IB}" stroke="none"/>`,
    drink:`<path d="M3 13.6h18c-.3 4-4.1 6.6-9 6.6s-8.7-2.6-9-6.6z" fill="${IK}"/><path d="M12 2.8c2.1 2.7 3.1 4.4 3.1 5.8a3.1 3.1 0 0 1-6.2 0c0-1.4 1-3.1 3.1-5.8z" fill="${IK}"/>`
  };
  IC.gwear=IC.wear; IC.ginfo=IC.info;
  function ico(k,s){ s=s||22; return `<svg class="c8i" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true" focusable="false" fill="none" stroke="${IB}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]||''}</svg>`; }
  const RCAT={ feed:'cf', drink:'cf', inv:'cp', call:'cp', groom:'cc', gb:'cc', gn:'cc', ge:'cc', gw:'cc', blink:'cc', vblink:'cc', coax:'cc', vet:'ch', car:'ch', iso:'ch', duty:'ch', scale:'ch' };
  const RLAB={ call:'לקרוא', inv:'לשחק', groom:'טיפוח', feed:'להאכיל', wear:'בגדים', info:'פרטים', back:'חזרה', blink:'מצמוץ', vblink:'מצמוץ', drink:'לשתות', coax:'חטיף', iso:'בידוד', gb:'הברשה', gn:'ציפורניים', ge:'אוזניים', gw:'מקלחת' };
  function rlab(it){ if (it.k==='vet') return it.ic==='car'?'למרפאה':'לרופאה'; if (RLAB[it.k]) return RLAB[it.k]; let n=String(it.n||'').replace(/\s*\(.*?\)\s*/g,' ').trim(); if (n.includes(':')) n=n.split(':').pop().trim(); const w=n.split(/\s+/); return w.length>2?w.slice(0,2).join(' '):n; }
  const RACT=[ {k:'call',n:'לקרוא לחתול'}, {k:'inv',n:'לשחק'}, {k:'groom',n:'טיפוח'}, {k:'feed',n:'להאכיל'}, {k:'wear',n:'בגדים'}, {k:'info',n:'פרטים'} ];
  function rcat(){ return RG ? S().cats.find(x=>x.id===RG.id) : null; }
  function ring(id){ rcss(); const s=S(), c=s.cats.find(x=>x.id===id); if (!c) return; { const cc=$('catCard'); if (cc) cc.classList.remove('open'); }
    const same=RG&&RG.id===id; ringClose(true); RG={ id, mode:'ring' }; A.hold&&A.hold(id);
    let el=$('c8ring'); if (!el){ el=document.createElement('div'); el.id='c8ring'; document.body.appendChild(el); }
    if (!same) A.glideCenter(id,Math.max(A.ZOOM,RZ),0.5);
    rbuild(); RG.raf=requestAnimationFrame(rloop); }
  function rbuild(){ const el=$('c8ring'), c=rcat(); if (!el||!c) return; el.classList.remove('on'); RG._k=null;
    let items=[];
    const sc=S().camp, hid=sc&&sc.hide===c.id;
    if (RG.mode==='ring'){ if (hid) items=[{k:'coax',n:'חטיף ושקט',need:1}]; else { const t=ctx(c); items=t.tmp.concat(RACT.map(a=>t.hl.has(a.k)?Object.assign({},a,{need:1}):a)); RG._sig=t.sig; } }
    else if (RG.mode==='groom'){ const body=BODY[lkOf(c)]||'reg', T=gt(); c.gl8=c.gl8||{};
      items=GACT.filter(a=>(!a.only||a.only===body)&&(!a.not||a.not!==body)).map(a=>({k:'g'+a.k,n:a.n,cd:T-(c.gl8[a.k]==null?-99:c.gl8[a.k])<a.cd})); items.push({k:'back',n:'חזרה',back:1}); }
    const n=items.length; el.innerHTML=`<div class="rhalo"></div><div class="rchip"></div>`+items.map((it,j)=>`<button type="button" class="rb ${RCAT[it.ic||it.k]||RCAT[it.k]||''}${it.back?' back':''}${it.cd?' cd':''}${it.need?' need':''}${it.tmp?' tmp':''}" data-k="${it.k}" aria-label="${esc(it.n)}" style="transition-delay:${j*25}ms">${ico(it.ic||it.k,27)}<span class="rl" aria-hidden="true">${esc(rlab(it))}</span></button>`).join('');
    el.querySelectorAll('.rb').forEach(b=>{ let tm=0; b._lp=0;   // a short Hebrew tooltip on long-press only
      b.onpointerdown=()=>{ clearTimeout(tm); b._lp=0; tm=setTimeout(()=>{ b._lp=1; rtip(b); },420); };
      b.onpointerup=b.onpointercancel=b.onpointerleave=()=>{ clearTimeout(tm); if (b._lp) setTimeout(rtipOff,900); };
      b.oncontextmenu=e=>e.preventDefault();
      b.onclick=(e)=>{ e.stopPropagation(); if (b._lp){ b._lp=0; return; } ract(b.dataset.k); }; });
    rpos(); requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('on')));
    const tb=el.querySelector('.rb.tmp'); if (tb){ const key=c.id+':'+tb.dataset.k; if (!TSEEN.has(key)){ TSEEN.add(key); setTimeout(()=>{ if (RG && RG.mode==='ring' && tb.isConnected){ rtip(tb,1); clearTimeout(RG._tt); RG._tt=setTimeout(rtipOff,3200); } },320); } } }
  const TSEEN=new Set();
  function ctx(c){ const tmp=[], hl=new Set(), N=c.needs||{}, CP=CPc();
    if (CP && CP.issues) for (const it of CP.issues(c)) tmp.push(Object.assign({tmp:1,need:1},it));
    { const V=A.vetm&&A.vetm(); if (V && V.issues) for (const it of V.issues(c)) tmp.push(Object.assign({tmp:1,need:1},it)); }   // 0.8.7: sulking after the vet → slow blink
    if (N.water!=null && N.water<30 && S().furn.some(f=>f.type==='water'||f.type==='fountain')) tmp.push({k:'drink',n:G(c,'צמא: לשתות','צמאה: לשתות'),tmp:1,need:1});
    if (N.food!=null && N.food<35) hl.add('feed');
    if ((c.g8==null?60:c.g8)<30) hl.add('groom');
    if (N.fun!=null && N.fun<30) hl.add('inv');
    return { tmp, hl, sig:tmp.map(x=>x.k).join(',')+'|'+[...hl].join(',') }; }
  function rtip(b,side){ const el=$('c8ring'); if (!el) return; let t=el.querySelector('.rtip'); if (!t){ t=document.createElement('div'); t.className='rtip'; el.appendChild(t); } t.textContent=b.getAttribute('aria-label')||''; t.style.display='';
    const bx=parseFloat(b.style.left), by=parseFloat(b.style.top);
    if (side){ const h=$('c8ring').querySelector('.rhalo'), cx=h?parseFloat(h.style.left):bx, tw=t.offsetWidth||100; let right=bx>=cx, lx=right?Math.min(bx+21,innerWidth-3-tw):Math.max(bx-21,tw+3); if (right && lx<bx+12) right=false, lx=bx-21; else if (!right && lx>bx-12) right=true, lx=bx+21; t.style.left=lx+'px'; t.style.top=by+'px'; t.style.transform=right?'translate(0,-50%)':'translate(-100%,-50%)'; }   // beside the circle, clear of the name chip
    else { t.style.left=bx+'px'; t.style.top=(by-26)+'px'; t.style.transform=''; } }
  function rtipOff(){ const t=document.querySelector('#c8ring .rtip'); if (t) t.style.display='none'; }
  function rpos(){ const el=$('c8ring'), c=rcat(); if (!el||!c) return; const hide=RG.mode==='sheet'||RG.mode==='clothes';
    const zc=(c.z||0)+bz(c)*0.42, q=A.tileToClient(c.x,c.y,zc), qt=A.tileToClient(c.x,c.y,(c.z||0)+bz(c)*0.95);
    const bs=el.querySelectorAll('.rb'), n=bs.length, R=n>1?Math.max(58,Math.round(64*(n-1)/4.19)):50, RY=n>1?Math.max(62,Math.round(76*(n-1)/4.19)):50, M=Math.min(R+30,innerWidth/2), MY=RY+30, W=innerWidth, H=innerHeight;   // 0.8.7: taller than wide, so the word under a side circle clears the next one
    const cx=Math.max(M,Math.min(W-M,q[0])), cy=Math.max(MY+60,Math.min(H-MY-70,q[1]));
    const key=Math.round(cx*2)+','+Math.round(cy*2)+','+Math.round(qt[1]*2)+','+n+','+hide, now=performance.now(); if (RG._k===key && now-(RG._ct||0)<450) return; const moved=RG._k!==key; RG._k=key;
    if (moved){ bs.forEach((b,j)=>{ const an=n>1?(Math.PI/3)+(Math.PI*4/3)*j/(n-1):Math.PI; /* a horseshoe open at the top: the cat's head, its bubble and the chip stay clear */ b.style.left=(cx+Math.sin(an)*R)+'px'; b.style.top=(cy-Math.cos(an)*RY)+'px'; b.classList.toggle('lt',Math.sin(an)<-0.05); b.style.display=hide?'none':''; });
    const h=el.querySelector('.rhalo'); if (h){ h.style.left=cx+'px'; h.style.top=cy+'px'; const d=hide?0:R*2-6; h.style.width=d+'px'; h.style.height=(hide?0:RY*2-6)+'px'; h.style.display=hide?'none':''; } }
    const ch=el.querySelector('.rchip'); if (ch) ch.style.display=hide?'none':''; if (ch && !hide){ const top=Math.min(qt[1]+(cy-q[1])-16, cy-RY*0.5-34); ch.style.left=(hide?q[0]:cx)+'px'; ch.style.top=Math.max(70,top)+'px';
      if (now-(RG._ct||0)<450 && !moved) return; RG._ct=now; const nd=needHint(c), t=`${esc(nm(c))} ${MOOD(A.catHappy(c))}<small>💞 ${lvOf(c)}${nd?' · '+nd:''}</small>`; if (ch._t!==t){ ch._t=t; ch.innerHTML=t; } } }
  const NH={food:['רעב 🍗','רעבה 🍗'],water:['צמא 💧','צמאה 💧'],rest:['עייף 💤','עייפה 💤'],warm:['קר לי ☀️','קר לי ☀️'],fun:['רוצה לשחק 🧶','רוצה לשחק 🧶']};
  function needHint(c){ let lo=null,v=40; for (const k in c.needs) if (c.needs[k]<v){ v=c.needs[k]; lo=k; } return lo&&NH[lo]?G(c,NH[lo][0],NH[lo][1]):''; }
  let RCT=0; function rloop(){ if (!RG) return; const t=performance.now(); if (RG.mode==='ring' && t-RCT>700){ RCT=t; const c=rcat(), sc=S().camp; if (c && !(sc&&sc.hide===c.id) && ctx(c).sig!==RG._sig) rbuild(); } rpos(); if (RG.mode==='sheet' && RG.tab) rtabUpd(); RG.raf=requestAnimationFrame(rloop); }
  function info(id,back){ ring(id); const c=rcat(); if (!c) return false; RG.back=back||null; sheet(c,'bond'); return true; }
  function ringClose(keep){ if (RG && RG.raf) cancelAnimationFrame(RG.raf); const had=!!RG; RG=null; A.hold&&A.hold(-1); const el=$('c8ring'); if (el) el.remove();
    for (const id of ['c8bs','c8cs']){ const e=$(id); if (e){ e.classList.remove('on'); setTimeout(()=>{ if (!RG||(id==='c8bs'&&RG.mode!=='sheet')||(id==='c8cs'&&RG.mode!=='clothes')) e.remove(); },260); } }
    if (had && !keep && A.selCat!=null) A.setSel(null); }
  function rdone(){ ringClose(); }
  function ract(k){ const c=rcat(); if (!c) return; A.sfx&&A.sfx.click&&A.sfx.click();
    if (k==='call'||k==='inv'){ invite(c,k,1); rdone(); return; }
    if (k==='coax'){ const CP=window.__ct&&window.__ct.camp&&window.__ct.camp(); if (CP&&CP.coax) CP.coax(c); const sc=S().camp; if (!sc||sc.hide!==c.id) rdone(); return; }
    if (k==='groom'){ RG.mode='groom'; rbuild(); return; }
    if (k==='back'){ RG.mode='ring'; rbuild(); return; }
    if (k[0]==='g'){ const ok=groomAct(c,k.slice(1),1); if (ok) rdone(); else rbuild(); return; }
    if (k==='feed'){ feed(c); rdone(); return; }
    if (k==='drink'){ drink(c); rdone(); return; }
    if (k==='blink'||k==='duty'||k==='vet'||k==='iso'){ const CP=CPc(); const ok=CP&&CP.act&&CP.act(c,k); if (ok){ if (k==='blink') A.say(c,'😌',{force:true,meow:false}); xp(c,1); } rbuild(); if (RG && RG.mode==='sheet') rtab(); return; }
    if (k==='vblink'){ const V=A.vetm&&A.vetm(); if (V && V.act(c,k)){ A.say(c,'😌',{force:true,meow:false}); xp(c,1); } rbuild(); return; }
    if (k==='wear'){ clothes(c); return; }
    if (k==='info'){ sheet(c,'bond'); return; } }
  function feed(c){ const s=S(); if (c.act && CARE_T.includes(c.act.type)){ A.say(c,'כבר הולך לאכול 🍽️',{force:true}); return; }
    let best=null, bd=1e9; for (const f of s.furn){ if (f.type!=='food') continue; const d=Math.hypot(f.x+0.5-c.x,f.y+0.5-c.y); if (d<bd){ bd=d; best=f; } }
    if (!best){ A.toast('🍽️ אין קערת אוכל בבית. אפשר לקנות בחנות'); return; }
    const d=A.CD(best); if (!(best.stock>0)){ best.stock=d.cap; A.toast('🥣 מילאת את הקערה'); }
    let sl=0; if (d.slots) sl=Math.max(0,d.slots.findIndex(x=>x.use==='eat')); const p=A.slotPos(best,sl);
    if (c.act) A.endAct(c,0); if (A.startAct(c,{type:'eat',fid:best.id,slot:sl,x:p[0],y:p[1],z:p[2]})){ A.say(c,G(c,'בא! 🍗','באה! 🍗'),{force:true}); xp(c,1); } A.save(); }
  function drink(c){ const s=S(); if (c.act && CARE_T.includes(c.act.type)){ A.say(c,'כבר בדרך 💧',{force:true}); return; }
    let best=null, bd=1e9; for (const f of s.furn){ if (f.type!=='water' && f.type!=='fountain') continue; const d=Math.hypot(f.x+0.5-c.x,f.y+0.5-c.y); if (d<bd){ bd=d; best=f; } }
    if (!best){ A.toast('💧 אין קערת מים בבית. אפשר לקנות בחנות'); return; }
    const d=A.CD(best); if (!(best.stock>0)){ best.stock=d.cap; A.toast('💧 מילאת את קערת המים'); }
    let sl=0; if (d.slots) sl=Math.max(0,d.slots.findIndex(x=>x.use==='drink')); const p=A.slotPos(best,sl);
    if (c.act) A.endAct(c,0); if (A.startAct(c,{type:'drink',fid:best.id,slot:sl,x:p[0],y:p[1],z:p[2]})){ A.say(c,'💧',{force:true,meow:false}); xp(c,1); } A.save(); }
  const TABS=[['bond','קשר','bond'],['groom','טיפוח','gb'],['wear','בגדים','wear'],['info','פרטים','info']];
  function sheet(c,tab){ rcss(); RG.mode='sheet'; RG.tab=tab||'bond'; RG._k=null; rpos(); A.glideCenter(c.id,null,0.3);
    let el=$('c8bs'); if (!el){ el=document.createElement('section'); el.id='c8bs'; el.setAttribute('role','dialog'); el.setAttribute('aria-label','פרטי החתול'); document.body.appendChild(el); }
    const b=breedOf(c);
    el.innerHTML=`<div class="hd"><div class="grab"></div><div class="ttl"><canvas width="68" height="68" data-look="${A.look(c).look}"></canvas><div><b>${esc(nm(c))} ${MOOD(A.catHappy(c))}</b><br><small>${esc(b.n)} · כ־${String(kgOf(c)).replace('.',',')} ק״ג · 💞 רמה ${lvOf(c)}</small></div><button type="button" class="x" aria-label="סגור">${ico('x',16)}</button></div>
      <div class="tabs" role="tablist">${TABS.map(([k,n,i])=>`<button type="button" role="tab" data-t="${k}" aria-label="${n}">${ico(i,18)}<span>${n}</span></button>`).join('')}</div></div><div class="bd" id="c8bsb"></div>`;
    const cv=el.querySelector('canvas'); face(cv.getContext('2d'),cv.dataset.look,68);
    const shut=()=>{ const bk=RG&&RG.back; if (bk){ ringClose(); bk(); return; } RG.mode='ring'; el.classList.remove('on'); rbuild(); };
    el.querySelector('.x').onclick=shut;
    el.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{ RG.tab=x.dataset.t; rtab(); });
    const hd=el.querySelector('.hd'); let y0=null; hd.onpointerdown=e=>{ if (e.target.closest('button')) return; y0=e.clientY; el.style.transition='none'; try{ hd.setPointerCapture(e.pointerId); }catch(_){} };
    hd.onpointermove=e=>{ if (y0==null) return; const dy=Math.max(0,e.clientY-y0); el.style.transform=`translateY(${dy}px)`; };
    hd.onpointerup=hd.onpointercancel=e=>{ if (y0==null) return; const dy=e.clientY-y0; y0=null; el.style.transition=''; el.style.transform=''; if (dy>60) shut(); };
    rtab(); requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('on'))); }
  function rtab(){ const c=rcat(), el=$('c8bsb'); if (!c||!el) return; const s=S(), T=gt(); el.parentNode.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x.dataset.t===RG.tab)); let h='';
    if (RG.tab==='bond'){ const l=lvOf(c), x=(c.b8&&c.b8.x)||0, lo=XP[l-1], hi=XP[l]||XP[9], pc=l>=10?100:Math.round((x-lo)/(hi-lo)*100), today=(c.b8&&c.b8.d===s.day)?c.b8.t:0;
      h=`<div class="c8row"><b>💞 רמה ${l}${l>=10?' 👑':''}</b><span class="track"><s style="width:${pc}%;background:#e86f8a"></s></span></div><small>היום ${today}/${CAP} נקודות קשר. ${l<10?`ברמה ${l+1}: ${esc(PERK[l+1]||'')}`:''}</small>
        <small>מה מעלה קשר: האכלה, משחק, טיפוח וזמן ביחד. חתול יכול גם להגיד "לא עכשיו", וזה בסדר.</small><div class="acts"><button type="button" data-a="call">${ico('call',18)} לקרוא</button><button type="button" data-a="inv">${ico('inv',18)} לשחק</button></div>${CPc()&&CPc().card?'<div class="c8cp">'+CPc().card(c)+'</div>':''}`; }
    else if (RG.tab==='groom'){ const body=BODY[lkOf(c)]||'reg'; c.gl8=c.gl8||{}; if (c.g8==null) c.g8=60;
      h=`<div class="c8row"><b>✨ טיפוח <span id="c8bsg">${Math.round(c.g8)}</span></b><span class="track"><s id="c8bsgt" style="width:${Math.round(c.g8)}%;background:#7fb2d8"></s></span></div>
        <div class="acts">${GACT.filter(a=>(!a.only||a.only===body)&&(!a.not||a.not!==body)).map(a=>{ const w=a.cd-(T-(c.gl8[a.k]==null?-99:c.gl8[a.k])); return `<button type="button" data-a="g${a.k}">${ico('g'+a.k,18)} ${a.n}${w>0?` <small style="display:inline">· עוד ${Math.max(1,Math.ceil(w*24))} ש׳</small>`:''}</button>`; }).join('')}</div>`; }
    else if (RG.tab==='wear'){ const W=c.w8||{}, worn=[W.n,W.b].filter(k=>k&&IT[k]).map(k=>IT[k].n);
      h=`<div class="c8row"><b>🧥 ${worn.length?esc(worn.join(' + ')):'בלי בגדים כרגע'}</b></div><small>${ITEMS.filter(it=>lvOf(c)>=it.lv).length} מתוך ${ITEMS.length} פריטים פתוחים ברמה ${lvOf(c)}</small>
        <div class="acts"><button type="button" data-a="wear">${ico('wear',18)} פס הבגדים</button><button type="button" data-a="photo">${ico('photo',18)} פינת צילום</button>${worn.length?`<button type="button" data-a="off">${ico('off',18)} להוריד</button>`:''}</div>`; }
    else { const D=A.look(c); h=`${breedHTML(c)}<div style="margin-top:6px">${A.NEEDS?'':''}${['food','water','rest','fun'].filter(k=>c.needs[k]!=null).map(k=>{ const N={food:['🍗','אוכל','#e8925a'],water:['💧','מים','#5aa6e8'],rest:['💤','מנוחה','#b48ad0'],fun:['🧶','משחק','#7bb39a']}[k]; return `<div class="nd"><span>${N[0]}</span><span>${N[1]}</span><span class="track"><s data-nd="${k}" style="width:${Math.round(c.needs[k])}%;background:${N[2]}"></s></span><b data-nv="${k}">${Math.round(c.needs[k])}</b></div>`; }).join('')}</div>
        <small>${esc(D.desc||'')}</small><small>עכשיו: <span id="c8bsnow">${esc(window.__ct&&window.__ct.actText?window.__ct.actText(c):'')}</span></small><form class="c8ren"><input maxlength="14" value="${esc(nm(c))}" aria-label="שם החתול"><button type="submit" aria-label="שינוי שם">${ico('pen',18)}</button></form>`; }
    el.innerHTML=h; if (RG.tab==='bond' && CPc() && CPc().wire) CPc().wire(c,el,()=>rtab());
    const fm=el.querySelector('.c8ren'); if (fm) fm.onsubmit=e=>{ e.preventDefault(); const v=fm.querySelector('input').value.trim().slice(0,14); if (!v) return; A.rename(c.id,v); fm.querySelector('input').blur(); A.toast(`😺 מעכשיו: ${v}`); const t=$('c8bs'); const b=t&&t.querySelector('.ttl b'); if (b) b.textContent=v+' '+MOOD(A.catHappy(c)); };
    el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ const k=b.dataset.a; if (k==='call'||k==='inv'){ invite(c,k,1); return; } if (k[0]==='g'){ groomAct(c,k.slice(1),1); rtab(); return; } if (k==='wear'){ const e=$('c8bs'); if (e) e.classList.remove('on'); clothes(c); return; } if (k==='photo'){ photo(c.id); return; } if (k==='off'){ c.w8={}; CC.clear(); A.save(); rtab(); } }); }
  function CPc(){ try{ return window.__ct&&window.__ct.camp&&window.__ct.camp(); }catch(e){ return null; } }
  let RTU=0; function rtabUpd(){ const t=performance.now(); if (t-RTU<500) return; RTU=t; const c=rcat(), el=$('c8bsb'); if (!c||!el) return;
    el.querySelectorAll('[data-nd]').forEach(s=>{ s.style.width=Math.round(c.needs[s.dataset.nd])+'%'; }); el.querySelectorAll('[data-nv]').forEach(s=>{ s.textContent=Math.round(c.needs[s.dataset.nv]); });
    const n=$('c8bsnow'); if (n && window.__ct&&window.__ct.actText) n.textContent=window.__ct.actText(c); }
  function clothes(c){ rcss(); RG.mode='clothes'; RG._k=null; rpos(); A.glideCenter(c.id,Math.max(A.ZOOM,4.4),0.42);
    let el=$('c8cs'); if (!el){ el=document.createElement('section'); el.id='c8cs'; el.setAttribute('aria-label','בגדים'); document.body.appendChild(el); }
    el.innerHTML=`<div class="hd">${ico('wear',18)}<b>${esc(nm(c))}</b><span class="m" id="c8csm">נוגעים כדי למדוד · חתול יכול לסרב</span><button type="button" class="ib" data-z="off" aria-label="להוריד הכל">${ico('off',20)}</button><button type="button" class="ib" data-z="x" aria-label="סגור">${ico('x',16)}</button></div>
      <div class="hs">${ITEMS.filter(it=>!it.ph).map(it=>`<button type="button" class="h" data-k="${it.k}"><canvas></canvas><span>${esc(it.n)}</span><span class="lv"></span></button>`).join('')}</div>`;
    el.querySelectorAll('.h').forEach(b=>icon(b.querySelector('canvas'),b.dataset.k));
    const paint=()=>{ const l=lvOf(c), W=c.w8||{}; el.querySelectorAll('.h').forEach(b=>{ const it=IT[b.dataset.k], lock=l<it.lv; b.classList.toggle('lock',lock); b.classList.toggle('on',W.n===it.k||W.b===it.k); const lv=b.querySelector('.lv'), t=lock?ico('lock',12)+it.lv:''; if (lv._t!==t){ lv._t=t; lv.innerHTML=t; } }); };
    paint();
    el.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{ if (b.dataset.z==='x'){ RG.mode='ring'; el.classList.remove('on'); A.zoomTo(RZ); A.glideCenter(c.id,null,0.5); rbuild(); return; } c.w8={}; CC.clear(); A.save(); paint(); $('c8csm').textContent='הכל חזר למתלה'; });
    el.querySelectorAll('.h').forEach(b=>b.onclick=()=>{ const it=IT[b.dataset.k], msg=$('c8csm');
      if (lvOf(c)<it.lv){ msg.textContent=`נפתח ברמת קשר ${it.lv}`; return; }
      const W=c.w8=c.w8||{}; if (W[it.s]===it.k){ W[it.s]=null; CC.clear(); A.save(); paint(); msg.textContent='חזר למתלה'; return; }
      if (refuses(c,it)){ A.say(c,'🙅 לא היום',{force:true,meow:false}); msg.textContent=`${nm(c)} ${G(c,'ניער','ניערה')} את זה, וזה בסדר`; return; }
      W[it.s]=it.k; if (it.s==='b') W.bt=gt(); CC.clear(); xp(c,1); A.save(); paint(); try{ b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'}); }catch(_){} A.say(c,'😻',{force:true,meow:false}); msg.textContent=`${G(c,'לובש','לובשת')} ${it.n}`; });
    requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('on'))); }
  return { groomAct, info, ccClear:()=>CC.clear(), ring, ringClose:()=>ringClose(true), ringOn:()=>!!RG, draw, sz, bz, fs, opts, tap, invite, breedOf, kgOf, chubby, widthOf, get big(){ return BIG; }, set big(v){ BIG=!!v; CC.clear(); A.catSpr(); A.sprDirty(); }, face, faces, card, wire, tick, start, on, poseOf, lvOf, xp, ITEMS, rail, photo, loupe, groom:(id,k)=>groomAct(S().cats[id],k), fosterNeed, set off(v){ OFF=!!v; CC.clear(); A.catSpr(); }, get off(){ return OFF; }, get ok(){ return OK; } };
};
