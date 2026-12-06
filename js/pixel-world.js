/* Refined original procedural 16-bit-inspired artwork. All drawing and animation is local. */
window.PixelWorld=(()=>{
 const W=360,H=202;
 const rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const R=(g,x,y,w,h,c,b)=>{rect(g,x,y,w,h,b||'#15131d');rect(g,x+1,y+1,w-2,h-2,c)};
 const pal={
  j:{hair:'#2a1d26',hair2:'#5a3d48',skin:'#e8b494',skin2:'#c98367',shirt:'#fbf2ea',body:'#202735',body2:'#364156',trim:'#71809b',accent:'#ff5d69',shoe:'#1c1d27',glow:'#8bd4ff'},
  l:{hair:'#5a2a26',hair2:'#b16d4c',skin:'#f4c2a4',skin2:'#cf876d',shirt:'#fff6ef',body:'#f1e4de',body2:'#d7bfc6',trim:'#8b5161',accent:'#ff6f8b',shoe:'#58444f',glow:'#ffe58b'}
 };
 function shadow(g,x,y,w,h,a=.18){g.fillStyle=`rgba(0,0,0,${a})`;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
 function sprite(g,x,y,who,t=0,action='idle',s=1,flip=false,opts={}){
  const p=pal[who], isJ=who==='j';
  const walk=action==='walk'||action==='run'||action==='glide';
  const speed=action==='run'?16:action==='glide'?8:10;
  const leg=walk?Math.round(Math.sin(t*speed)*3):0;
  const bob=action==='jump'?-Math.round(Math.abs(Math.sin(t*4))*8):action==='fly'?-7+Math.round(Math.sin(t*8)*2):walk?-Math.abs(leg)/2:Math.round(Math.sin(t*2)*.8);
  const wave=action==='wave'?Math.round(Math.sin(t*10)*3):0;
  const land=action==='land'?Math.round(Math.abs(Math.sin(t*8))*1.5):0;
  const leftArm=(action==='wave'?-11-wave:(action==='fly'?-5:(action==='glide'?-8:(walk?leg:0)))) + land;
  const rightArm=(action==='wave'?4+wave:(action==='fly'?0:(action==='glide'?3:(walk?-leg:0)))) + land;
  const leftLeg=(action==='fly'?-4:(walk?leg:0)) - land;
  const rightLeg=(action==='fly'?4:(walk?-leg:0)) - land;
  const prop=opts.prop||'';
  const jet=opts.jetpack||action==='fly';
  g.save();g.translate(Math.round(x),Math.round(y));g.scale(flip?-s:s,s);
  shadow(g,-12,11,24,3,0.22);
  g.translate(0,bob);

  // hair silhouette and back layers
  rect(g,-10,-35,20,8,'#120f18');rect(g,-12,-29,24,10,'#120f18');
  if(!isJ){rect(g,-12,-25,4,18,p.hair);rect(g,8,-25,4,20,p.hair);rect(g,-10,-17,2,9,p.hair2);rect(g,8,-18,2,11,p.hair2);}
  rect(g,-8,-34,16,7,p.hair);rect(g,-10,-29,20,10,p.hair);rect(g,-6,-33,10,2,p.hair2);rect(g,-8,-28,3,4,p.hair2);
  if(isJ){rect(g,-9,-31,6,3,p.hair2);rect(g,2,-31,7,3,p.hair2)}else{rect(g,-7,-35,5,2,p.hair2);rect(g,2,-35,5,2,p.hair2);rect(g,-1,-34,3,1,p.hair2)}

  // neck and face
  rect(g,-8,-27,16,10,p.skin);rect(g,-7,-17,14,3,p.skin);rect(g,-3,-14,6,3,p.skin);
  rect(g,-8,-24,2,4,p.skin2);rect(g,6,-24,2,5,p.skin2);rect(g,-6,-19,12,1,p.skin2);
  rect(g,-4,-24,2,2,'#2a2433');rect(g,3,-24,2,2,'#2a2433');rect(g,-1,-20,3,1,'#b25f69');
  if(isJ){
   rect(g,-7,-25,6,1,'#202838');rect(g,1,-25,6,1,'#202838');rect(g,-7,-25,1,4,'#202838');rect(g,-1,-25,1,4,'#202838');rect(g,1,-25,1,4,'#202838');rect(g,7,-25,1,4,'#202838');rect(g,-7,-21,6,1,'#202838');rect(g,1,-21,6,1,'#202838');rect(g,0,-23,1,1,'#202838');
  }

  // torso, jacket/blouse
  rect(g,-10,-13,20,14,'#161421');rect(g,-9,-12,18,12,p.body);rect(g,-8,-11,16,10,p.body2);
  if(isJ){
   rect(g,-4,-11,8,9,p.shirt);rect(g,-2,-10,4,2,'#e7d9c7');rect(g,-1,-8,2,5,p.accent);rect(g,-1,-2,2,2,'#7a7f88');rect(g,-8,-11,2,10,p.trim);rect(g,6,-11,2,10,p.trim);
  }else{
   rect(g,-5,-12,10,5,p.shirt);rect(g,-5,-7,10,7,p.body);rect(g,-8,-12,2,10,p.accent);rect(g,6,-11,2,9,p.body2);rect(g,-6,-1,12,2,p.trim);
  }
  if(jet){rect(g,-13,-10,3,9,'#3b4458');rect(g,10,-10,3,9,'#3b4458');rect(g,-14,-9,4,6,'#61718d');rect(g,10,-9,4,6,'#61718d');const flame=Math.max(0,Math.sin(t*16));rect(g,-13,-1,2,Math.round(5+flame*4),'#ffc85d');rect(g,-12,1,1,Math.round(6+flame*5),'#ff7a4a');rect(g,11,-1,2,Math.round(5+flame*4),'#ffc85d');rect(g,12,1,1,Math.round(6+flame*5),'#ff7a4a');}

  // arms and hands
  rect(g,-13,-12+leftArm,4,10,'#161421');rect(g,-12,-11+leftArm,3,8,p.body);rect(g,-12,-4+leftArm,3,3,p.skin);
  rect(g,9,-12+rightArm,4,10,'#161421');rect(g,9,-11+rightArm,3,8,p.body);rect(g,9,-4+rightArm,3,3,p.skin);

  // props
  if(prop==='sketchbook'){rect(g,-14,-6,7,9,'#d7f1ff');rect(g,-13,-5,5,7,'#fffdfa');rect(g,-12,-4,1,1,'#ff7b92');rect(g,-9,-2,1,1,'#6dc2ff');rect(g,-8,-3,1,1,'#8c7af1');}
  if(prop==='wavebook'){rect(g,-14,-6,7,9,'#d7f1ff');rect(g,-13,-5,5,7,'#fffdfa');}

  // legs and shoes
  rect(g,-7,-1,6,10+leftLeg,'#27293b');rect(g,1,-1,6,10+rightLeg,'#27293b');
  rect(g,-7,7+leftLeg,7,3,p.shoe);rect(g,1,7+rightLeg,7,3,p.shoe);rect(g,-7,9+leftLeg,7,1,'#8a8292');rect(g,1,9+rightLeg,7,1,'#8a8292');

  // front detailing / highlights
  if(!isJ){rect(g,-3,-32,6,1,'#f5d9c8');rect(g,-10,-13,1,10,p.accent);rect(g,-12,-6,3,2,'#8e3f54');}
  else {rect(g,-5,-33,10,1,'#3c3540');rect(g,4,-8,3,3,p.accent);}
  g.restore();
 }
 const env=[['#211928','#71384a','#443047','#24212c','#c8565e'],['#2b2443','#925c79','#4c416c','#393954','#e8c16c'],['#111d35','#3b4c7c','#283759','#25334a','#79d5c5'],['#180f2b','#643861','#392650','#28203c','#f38d69'],['#2c3848','#a77778','#536b61','#2b514b','#e9c68a'],['#24202f','#80674b','#4b3d4a','#302d3e','#ffcf75'],['#11182c','#374a64','#27354c','#26352e','#eeaa75']];
 function stars(g,t){for(let i=0;i<45;i++){const x=(i*71+13)%W,y=(i*31+7)%104;rect(g,x,y,i%9===0?2:1,1, i%3===0?'#a99bbb':'#5e5876');if(i%12===0&&Math.sin(t*2+i)>0)rect(g,x,y-1,1,3,'#e1c9a7')}}
 function skyline(g,colors,base,shift=0){for(let i=0;i<17;i++){const w=16+i%4*7,x=(i*27+shift)%400-20,h=18+(i*37)%61;rect(g,x,base-h,w,h,colors[2]);rect(g,x+3,base-h+5,w-6,3,colors[1]);for(let yy=base-h+11;yy<base-4;yy+=10)for(let xx=x+4;xx<x+w-3;xx+=8)rect(g,xx,yy,3,3,i%3===0?colors[4]:colors[0]);}}
 function platform(g,c,y=158){rect(g,0,y,W,H-y,c[3]);rect(g,0,y,W,2,c[4]);rect(g,0,y+2,W,3,c[2]);for(let i=0;i<24;i++){const x=i*16;rect(g,x,y+7,15,13,c[2]);rect(g,x,y+21,15,1,c[0]);rect(g,x+6,y+34,12,2,c[2]);}}
 function cabinet(g,x,y,c,active){R(g,x,y,40,65,'#342840','#181423');rect(g,x+2,y+3,36,7,c);rect(g,x+4,y+13,32,23,'#110f1c');R(g,x+7,y+16,26,17,active?'#6b3b76':'#263349','#080b15');for(let i=0;i<4;i++)rect(g,x+9+i*5,y+20+(i%2)*5,3,3,active?'#ffce75':'#5b7993');rect(g,x+2,y+38,36,7,'#6a4562');rect(g,x+7,y+37,3,6,'#ebc76c');rect(g,x+27,y+39,4,3,'#ff5260');rect(g,x+4,y+49,32,13,'#241c35');rect(g,x+17,y+51,6,3,c)}
 function door(g,x,y,w,h,c){R(g,x,y,w,h,'#292338','#0d111b');rect(g,x+3,y+3,w-6,3,c);rect(g,x+3,y+6,2,h-8,c);rect(g,x+w-5,y+6,2,h-8,c);rect(g,x+8,y+10,w-16,h-12,'#4a3458');for(let i=0;i<5;i++)rect(g,x+9,y+12+i*9,w-18,1,'#685272');}
 function tree(g,x,y,c){rect(g,x-2,y-23,4,25,'#493544');rect(g,x-12,y-39,24,19,c);rect(g,x-8,y-46,16,8,c);rect(g,x-16,y-33,32,9,c);rect(g,x-9,y-41,13,3,'#83946d')}
 function world(g,chapter,t,progress=1){const c=env[Math.max(0,Math.min(6,chapter-1))];g.clearRect(0,0,W,H);rect(g,0,0,W,H,c[0]);for(let y=0;y<126;y+=3){let a=y/126;g.globalAlpha=a*.8;rect(g,0,y,W,3,c[1])}g.globalAlpha=1;stars(g,t);const travel=Math.round((1-Math.min(progress,1))*18);
  if(chapter===1){skyline(g,c,146,-travel);platform(g,c);door(g,145,96,70,61,'#edab77');rect(g,159,88,42,4,'#ec9a9f');for(let x of [56,250]){R(g,x,108,53,48,'#3b263e','#1c1927');rect(g,x+4,113,45,4,c[4]);rect(g,x+6,120,40,23,'#4f3651');}}
  else if(chapter===2){for(let i=0;i<7;i++){const x=i*65-34;rect(g,x,135-i%3*6,80,25,c[2]);tree(g,x+20,152,'#6f647b')}platform(g,c);door(g,155,79,50,79,'#e9b26d');rect(g,144,76,72,4,'#f8d397');rect(g,148,69,64,7,'#58465a');rect(g,166,93,28,3,'#f8d397');for(let i=0;i<8;i++){rect(g,80+i*25,168,12,2,'#c2ac92')}}
  else if(chapter===3){platform(g,c);for(let i=0;i<6;i++){const x=35+i*58,y=92+(i%2)*17;R(g,x,y,42,36,'#243950','#141827');rect(g,x+4,y+5,34,20,'#355471');for(let j=0;j<3;j++)rect(g,x+8,y+9+j*4,14+j*5,1,'#86ddd0');rect(g,x+15,y+28,12,3,'#73d8c8');}for(let i=0;i<7;i++){rect(g,12+i*55,68,35,2,'#50728b')}}
  else if(chapter===4){platform(g,c);for(let i=0;i<7;i++)cabinet(g,9+i*51,92+(i%2)*5,i%2?'#9e79bd':'#ed9c7c',i===3);rect(g,157,80,47,4,'#eeaa83')}
  else if(chapter===5){skyline(g,c,135,0);rect(g,0,135,W,24,'#627662');for(let i=0;i<6;i++)tree(g,13+i*67,158,i%2?'#607e65':'#63775d');for(let i=0;i<3;i++){let x=75+i*94;rect(g,x,105,59,54,'#947a75');rect(g,x-3,102,65,6,'#c2a89a');for(let j=0;j<4;j++)rect(g,x+6+j*13,116,8,15,'#454a5b');rect(g,x+22,137,16,22,'#4d4754')}platform(g,c)}
  else if(chapter===6){platform(g,c);R(g,114,89,132,64,'#514352','#1f1927');rect(g,117,92,126,5,'#ca9e60');for(let i=0;i<4;i++){R(g,124+i*30,106,26,29,'#30283b','#b59977');const x=132+i*30;if(i===0){rect(g,x,113,10,13,'#dbb979');rect(g,x+2,115,6,9,'#644d51')}if(i===1){rect(g,x,113,12,12,'#e5d4b5');rect(g,x+5,115,2,6,'#8f6952');rect(g,x+5,119,5,2,'#8f6952')}if(i===2){rect(g,x,113,13,13,'#e3b874');rect(g,x+2,115,9,9,'#806b73')}if(i===3){rect(g,x,115,12,9,'#dfd5c2');rect(g,x+4,112,4,15,'#e7bc7f')}}}
  else {for(let i=0;i<9;i++){const x=i*47-10;g.fillStyle=c[2];g.beginPath();g.moveTo(x,154);g.lineTo(x+22,91+(i%3)*13);g.lineTo(x+49,154);g.fill()}platform(g,c);rect(g,0,158,W,2,'#738069');for(let x of [36,315])tree(g,x,158,'#40594c');rect(g,173,157,14,3,'#735347');rect(g,177,148,6,8,'#f19c62');rect(g,175,152,10,6,'#d96a56');rect(g,179,145+Math.round(Math.sin(t*7)*2),3,9,'#ffda8c')}
  const q=Math.min(progress,1),ease=1-Math.pow(1-q,3);const x1=30+117*ease,x2=330-117*ease;let action=q<.92?'run':'idle';if(chapter===7&&q>.92)action='wave';sprite(g,x1,148,'j',t,action,1.15,false);sprite(g,x2,148,'l',t,action,1.15,true);
 }
 function mount(root,b,chapter,opts={}){const c=document.createElement('canvas');c.className='pixel-scene';c.width=W;c.height=H;root.appendChild(c);const g=c.getContext('2d');g.imageSmoothingEnabled=false;let t0;const delay=opts.delay||0;const draw=now=>{if(!t0)t0=now;const t=Math.max(0,(now-t0-delay)/1000);world(g,chapter,t,opts.still?1:Math.min(1,t/1.65));};world(g,chapter,0,opts.still?1:0);if(!window.D.reduced)b.raf(draw);return c;}
 function avatar(who,actionOrOpts){const o=(typeof actionOrOpts==='string'?{action:actionOrOpts}:actionOrOpts)||{};const c=document.createElement('canvas');const scale=o.scale||2.4;c.width=Math.round(34*scale);c.height=Math.round(49*scale);const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.scale(scale,scale);sprite(g,17,39,who,0,o.action||'idle',1,o.flip||false,o);return c.toDataURL();}
 return {mount,avatar,world,sprite};
})();
