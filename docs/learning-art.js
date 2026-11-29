// The posters and text render without script. Only visible scenes request frames.
function box(g,x,y,w,h,color) {
  g.fillStyle=color;
  g.fillRect(Math.round(x),Math.round(y),w,h);
}
function code(g,t) {
  box(g,201,32,78,50,'#083729');
  const inks=['#76f1ac','#4aa98e','#a3dcd4','#f2bf80'];
  for(let row=0;row<9;row++){
    const width=12+(row*17)%48;
    const count=Math.min(width,Math.max(0,(t*24+95)%255-row*19));
    for(let x=0;x<count;x+=4) box(g,205+x+(row%2)*4,35+row*5,3,2,inks[(row+Math.floor(x/19))%4]);
    if(count<width && count>0) box(g,209+count,35+row*5,2,3,'#f6ffdf');
  }
  for(let i=0;i<5;i++) box(g,132+Math.sin(t*2+i)*3,104-(t*8+i*4)%23,2,3,'#f3dda9');
}
function ai(g,t) {
  const nodes=[];
  for(let i=0;i<9;i++){
    const a=t*.75+i*Math.PI*2/9;
    const x=280+Math.cos(a)*32, y=82+Math.sin(a)*13+Math.sin(a*2)*9;
    nodes.push([x,y]);
  }
  g.strokeStyle='#bb89f5';g.lineWidth=1;
  nodes.forEach(([x,y],i)=>{
    const next=nodes[(i+3)%nodes.length];
    g.beginPath();g.moveTo(x,y);g.lineTo(...next);g.stroke();
    box(g,x-2,y-2,4,4,i%2?'#f8dcff':'#90f8ff');
  });
  for(let i=0;i<4;i++) box(g,269+i*7,110-(t*12+i*6)%22,2,2,'#eabcdc');
}
function circuits(g,t) {
  box(g,153,45,84,46,'#143a2b');
  for(let x=154;x<237;x+=10) box(g,x,45,1,46,'#21523a');
  for(let y=48;y<91;y+=8) box(g,153,y,84,1,'#21523a');
  let last=68;
  for(let x=0;x<82;x++){
    const y=Math.round(68+Math.sin(x*.17+t*3)*13);
    box(g,154+x,Math.min(y,last),1,Math.abs(y-last)+2,'#a7ff80');last=y;
  }
}
// The valley sprites use a logical pixel grid that follows the banner's aspect ratio.
function valley(g,t) {
  const {width:w,height:h}=g.canvas;
  // Wind carries loose leaves from the two near banks across the skyline.
  for(let i=0;i<14;i++){
    const life=(t*.065+i*.271)%1, side=i%2?1:-1;
    const x=side>0?w*life:w*(1-life), y=h*(.08+((i*17)%29)/100)+Math.sin(t*.9+i)*3;
    const shade=['#fff1ad','#d5eb95','#f3bd87'][i%3];
    box(g,x,y,3,1,shade);
    box(g,x+(Math.sin(t*2+i)>0?2:0),y-1,2,1,shade);
  }
  // Small flocks stay in the sky. Separate drift speeds establish depth.
  for(let i=0;i<7;i++){
    const x=((t*(2+i%2)+i*37)%(w+20))-10, y=h*(.12+(i%3)*.043)+Math.sin(i+t*.65)*2;
    const wing=Math.floor(t*3+i)%3-1;
    box(g,x-3,y+wing,2,1,'#37576a');box(g,x-1,y,3,1,'#37576a');box(g,x+2,y+wing,2,1,'#37576a');
  }
  for(let i=0;i<36;i++){
    const x=(i*107)%w, y=h-2-(i*23)%Math.max(8,Math.round(h*.10));
    const sway=Math.round(Math.sin(t*2+i)*1.5);
    box(g,x,y,1,4,'#284759');box(g,x+sway,y-1,2,3,'#63865e');
    if(i%3===0){
      box(g,x+sway-1,y-2,4,2,'#e8a9a1');box(g,x+sway,y-3,2,3,'#fff0aa');
    }
  }
  // In portrait the painted computer falls outside the crop. Keep the field terminal in view.
  if(w/h<1.2){
    const x=Math.round(w*.08),y=h-30;
    box(g,x-4,y+22,36,3,'#27454c');box(g,x,y+16,28,6,'#605d69');box(g,x+2,y+15,25,3,'#b2a59a');
    box(g,x+2,y-4,20,19,'#423f52');box(g,x+4,y-5,16,1,'#dbc9a4');box(g,x+3,y-3,17,17,'#b6a99d');
    box(g,x+6,y,12,10,'#345566');box(g,x+7,y+1,10,8,'#54a99a');
    box(g,x+8,y+3,2,1,'#b8f1b9');box(g,x+9,y+4,2,1,'#b8f1b9');box(g,x+8,y+5,2,1,'#b8f1b9');
    if(Math.floor(t*1.8)%2===0)box(g,x+12,y+6,3,1,'#d6edac');
    for(let key=0;key<6;key++)box(g,x+3+key*3,y+17,2,1,'#4f5561');
  }
  // Two sizes of butterflies thread the foreground; their wings fold in discrete steps.
  for(let i=0;i<8;i++){
    const side=i%2?1:-1, a=t*.52+i*1.13;
    const x=(side>0?w*.86:w*.14)+Math.sin(a)*w*.09, y=h*(.68+(i%3)*.07)+Math.cos(a*1.7)*7;
    const wings=Math.floor(t*5+i)%3, span=1+wings;
    const tone=i%3===0?'#eab0dd':'#e6a052';
    box(g,x-span,y-2,span,3,tone);box(g,x+1,y-2,span,3,tone);
    box(g,x-span,y-3,1,2,'#fff2c3');box(g,x+span,y-3,1,2,'#fff2c3');box(g,x,y,1,2,'#4b3b49');
  }
}
function systems(g,t){
  for(let i=0;i<7;i++){
    const x=42+i*62,y=i%2?63:98;
    box(g,x,y,18,11,'#123c52');box(g,x+2,y+2,14,5,'#65ddcf');
    if(i<6){for(let n=0;n<10;n++)box(g,x+18+n*5,y+5+(i%2?1:-1)*n*3,3,2,'#94b7cd');
      const step=Math.floor(t*4+i)%10;box(g,x+18+step*5,y+5+(i%2?1:-1)*step*3,4,3,'#ffe084');}
  }
}

// The posters below use the same pixel grid as the ones above: a
// 480 by 160 canvas, drawn with whole pixels so the edges stay sharp.

// A Linux terminal: a window frame with a prompt and a line of output.
function linux(g,t){
  box(g,120,26,240,108,'#0d1626');box(g,120,26,240,10,'#1d2b42');
  for(let i=0;i<3;i++)box(g,126+i*7,30,4,3,['#f92672','#ffb86c','#a7ff80'][i]);
  const rows=['$ ls -la','drwxr-xr-x  12 root  root','-rw-r--r--   1 imon  staff  4.2K','$ uname -r','6.8.0-45-generic'];
  for(let r=0;r<rows.length;r++){
    const w=rows[r].length*4;
    for(let x=0;x<w;x+=4){
      const ch=rows[r][Math.floor(x/4)];
      const tint=ch==='$'?'#a7ff80':ch==='.'||ch==='-'?'#5c6b8a':'#d6deeb';
      box(g,128+x,44+r*11,3,6,tint);
    }
  }
  // The cursor blinks at the end of the last line.
  if(Math.floor(t*2)%2===0)box(g,128+rows[4].length*4,44+4*11,4,6,'#a7ff80');
  // A prompt marker on the left of the window.
  box(g,112,44+5*11-2,6,2,'#a7ff80');
}

// A network: a router at the centre with packets going out to hosts.
function networking(g,t){
  const hubX=240,hubY=80;
  const hosts=[80,160,320,400];
  for(let i=0;i<hosts.length;i++){
    const hx=hosts[i],hy=i%2?38:118;
    box(g,hx-11,hy-8,22,16,'#123c52');box(g,hx-7,hy-4,14,8,'#4aa98e');
    for(let n=0;n<8;n++){
      const p=((t*.5+n/8+i*.3)%1);
      const x=Math.round(hx+(hubX-hx)*p), y=Math.round(hy+(hubY-hy)*p);
      box(g,x,y,3,3,'#ffb86c');
    }
  }
  // The router in the middle with its antennas.
  box(g,hubX-16,hubY-10,32,20,'#0f3a30');box(g,hubX-12,hubY-6,24,12,'#a7ff80');
  box(g,hubX-10,hubY-16,3,7,'#4aa98e');box(g,hubX+7,hubY-16,3,7,'#4aa98e');
  // The lights on the router blink in turn.
  const blink=Math.floor(t*3)%3;
  for(let i=0;i<3;i++)box(g,hubX-8+i*6,hubY-3,3,3,i===blink?'#ffb86c':'#2a3049');
}

// A React tree: a central node with components branching out.
function react(g,t){
  const hubX=240,hubY=80;
  const parts=[[140,44],[340,44],[130,120],[350,120]];
  for(let i=0;i<parts.length;i++){
    const [px,py]=parts[i];
    const wob=Math.round(Math.sin(t*2+i)*2);
    for(let x=Math.min(hubX,px);x<Math.max(hubX,px);x+=4)box(g,x,Math.round(hubY+(py-hubY)*((x-hubX)/(px-hubX))),2,2,'#61dafb');
    box(g,px-9+wob,py-8,18,16,'#11324a');box(g,px-6+wob,py-5,12,10,'#61dafb');
    box(g,px-3+wob,py-2,6,4,'#0b1c2a');
  }
  box(g,hubX-13,hubY-12,26,24,'#0d2a3d');box(g,hubX-9,hubY-8,18,16,'#61dafb');
  const spin=Math.floor(t*4)%4;
  for(let i=0;i<4;i++){
    const a=spin*Math.PI/2+i*Math.PI/2;
    box(g,Math.round(hubX+Math.cos(a)*17)-1,Math.round(hubY+Math.sin(a)*17)-1,3,3,'#a7ff80');
  }
}

// A Python shell: two interlocking blocks with a snake moving.
function python(g,t){
  box(g,190,30,50,50,'#1f4a7a');box(g,240,30,50,50,'#2b6cb0');
  box(g,190,80,50,50,'#2b6cb0');box(g,240,80,50,50,'#1f4a7a');
  // The eyes that make the shape read as a snake.
  for(let i=0;i<2;i++){
    const px=205+i*22, py=i?92:44;
    box(g,px,py,6,6,'#f6ffdf');
    const look=Math.floor(t*2)%2?1:0;
    box(g,px+look*2,py+1,3,4,'#0b1c2a');
  }
  // A line of output below.
  for(let x=0;x<70;x+=3)box(g,150+x,142,2,2,'#5c6b8a');
}

// A PHP request: a server answering a browser.
function php(g,t){
  // The browser on the left.
  box(g,60,44,96,68,'#1b2b42');box(g,60,44,96,10,'#2a3d5c');
  for(let i=0;i<3;i++)box(g,66+i*7,47,4,3,'#a7ff80');
  box(g,68,62,80,42,'#0f1a2c');
  // The page loads a line at a time.
  const lines=Math.floor(t*2)%5+1;
  for(let l=0;l<lines;l++)box(g,74,70+l*7,30+(l%3)*14,3,'#4aa98e');
  // The request line travelling to the server.
  const p=(t*.8)%1;
  box(g,Math.round(160+p*60),76,5,3,'#ffb86c');
  // The PHP server on the right.
  box(g,340,52,86,54,'#2a1f4a');box(g,348,60,70,38,'#1a1430');
  // The PHP badge on the server.
  box(g,360,68,16,16,'#4a4a8a');box(g,384,68,16,16,'#4a4a8a');
  box(g,366,74,4,8,'#c8c8f0');box(g,390,74,4,8,'#c8c8f0');
  const q=(t*.8+.5)%1;
  box(g,Math.round(340-q*60),76,5,3,'#a7ff80');
}

// A phone: a mobile screen with a scroll of cards.
function mobile(g,t){
  box(g,196,18,88,124,'#1b2b42');box(g,202,28,76,104,'#0f1a2c');
  box(g,230,22,20,3,'#2a3d5c');
  // The cards in the list drift up as the page scrolls.
  for(let i=0;i<4;i++){
    const y=128-Math.round(((t*18+i*30)%120));
    if(y>30&&y<128){
      box(g,208,y,64,16,'#243a55');
      box(g,212,y+3,14,10,'#4aa98e');
      box(g,230,y+4,32,3,'#8fa3bd');box(g,230,y+9,22,3,'#5c6b8a');
    }
  }
  // The home bar at the bottom.
  box(g,224,136,32,3,'#2a3d5c');
}

// A database: a stack of disks with a query moving through it.
function sql(g,t){
  for(let i=0;i<4;i++){
    const y=44+i*22;
    box(g,196,y,88,18,'#123c52');
    box(g,196,y+13,88,5,'#0b2838');
    box(g,202,y+4,32,3,'#4aa98e');
  }
  // The query travels down through the disks.
  const p=(t*.7)%1;
  const y=Math.round(44+p*88);
  box(g,240,y,4,4,'#ffb86c');
  // The rows that come back.
  for(let i=0;i<3;i++){
    const w=Math.round(((t*20+i*11)%40));
    box(g,310,50+i*22,Math.max(4,w),3,'#a7ff80');
  }
  box(g,306,44,60,86,'#0b1a2c');
}

// A Java class: a cup and a stack of class files.
function java(g,t){
  // The cup of coffee on the left.
  box(g,110,68,34,42,'#1b2b42');
  box(g,114,72,26,12,'#6b4a2a');
  box(g,114,88,26,14,'#8a5f36');
  box(g,116,90,22,2,'#c99a63');
  box(g,144,76,8,18,'#1b2b42');box(g,147,79,3,12,'#1b2b42');
  // Steam rising from the cup.
  for(let i=0;i<3;i++){
    const y=64-((t*22+i*18)%44);
    box(g,120+i*7,y,2,4,'#5c6b8a');
  }
  // The class files on the right.
  for(let i=0;i<4;i++){
    const x=290+i*26, y=52+(i%2)*30;
    box(g,x,y,20,26,'#2a1f4a');box(g,x+3,y+4,14,4,'#a7ff80');
    box(g,x+3,y+12,10,3,'#7d8ba8');
  }
}

// A Django request: a client, a router and a stack of views.
function django(g,t){
  // The request travels from the left to the middle.
  box(g,50,74,28,20,'#1b2b42');box(g,54,78,20,12,'#4aa98e');
  const p=(t*.7)%1;
  box(g,Math.round(80+p*60),82,5,3,'#ffb86c');
  // The router in the middle.
  box(g,190,66,40,32,'#123c52');box(g,196,72,28,20,'#2b6cb0');
  for(let i=0;i<4;i++)box(g,200+i*6,78,4,4,i===Math.floor(t*3)%4?'#a7ff80':'#2a3049');
  // The views it can reach.
  for(let i=0;i<3;i++){
    const y=44+i*30;
    box(g,300,y,52,22,'#2a1f4a');box(g,304,y+5,16,12,'#4aa98e');
    box(g,324,y+7,24,3,'#7d8ba8');box(g,324,y+13,16,3,'#5c6b8a');
    // A dot travels down each view when it is chosen.
    if(i===Math.floor(t*1.5)%3){
      const q=(t*2)%1;
      box(g,Math.round(230+(300-230)*q),Math.round(82+(y+10-82)*q),3,3,'#a7ff80');
    }
  }
}

// A deployment pipeline: stages joined by arrows, with a container moving along.
function devops(g,t){
  const stages=4;
  for(let i=0;i<stages;i++){
    const x=54+i*104;
    box(g,x,56,60,48,'#123c52');
    box(g,x+4,60,52,4,'#2a3d5c');
    // The stage glyph: build, test, package, run.
    const gx=x+26;
    if(i===0){box(g,gx-8,74,16,12,'#4aa98e');box(g,gx-10,70,20,4,'#2b6cb0');}
    else if(i===1){box(g,gx-8,72,16,12,'#0d1626');box(g,gx-5,76,4,4,'#a7ff80');box(g,gx+1,76,4,4,'#a7ff80');}
    else if(i===2){box(g,gx-9,72,18,16,'#2b6cb0');box(g,gx-9,72,18,4,'#4aa98e');}
    else{box(g,gx-9,74,18,14,'#1b2b42');box(g,gx-6,70,12,4,'#4aa98e');}
    // The arrow to the next stage.
    if(i<stages-1){
      const lit=Math.floor(t*3+i)%4===i;
      for(let x2=0;x2<36;x2+=3)box(g,x+64+x2,79,2,2,lit?'#a7ff80':'#3a4a66');
      box(g,x+100,77,3,6,lit?'#a7ff80':'#3a4a66');
    }
  }
  // The artifact moving along the pipeline.
  const step=(t*.5)%1;
  const x=Math.round(54+step*(stages*104-60));
  box(g,x+22,42,12,12,'#ffb86c');
}

// A TypeScript type checker: source on the left, types on the right.
function typescript(g,t){
  // The source file.
  box(g,56,30,132,100,'#0d1626');
  const lines=['function add(a, b)','  return a + b','}','const n: number = add(1,2)','interface P { id: string }'];
  for(let l=0;l<lines.length;l++){
    const w=lines[l].length*3;
    for(let x=0;x<w;x+=3){
      const ch=lines[l][Math.floor(x/3)];
      const tint=ch==='n'||ch==='i'?'#65b2ff':ch===':'?'#ffb86c':'#8fa3bd';
      box(g,62+x,38+l*10,2,4,tint);
    }
  }
  // The type checker in the middle, ticking.
  box(g,208,50,64,60,'#1b2b42');
  box(g,214,56,52,44,'#0d1626');
  const rows=Math.floor(t*4)%4+1;
  for(let r=0;r<rows;r++)box(g,218,60+r*9,20+(r*7)%28,3,r===rows-1?'#a7ff80':'#3a4a66');
  // The compiled output on the right.
  box(g,292,40,132,80,'#0d1626');
  for(let l=0;l<4;l++)box(g,300,50+l*14,40+(l*13)%80,4,'#4aa98e');
}

// A frontend build: a page that assembles from pieces.
function frontend(g,t){
  // The wireframe in the middle.
  box(g,186,26,108,108,'#0d1626');
  box(g,192,32,96,14,'#243a55');
  box(g,192,52,44,74,'#1b2b42');
  box(g,242,52,46,34,'#243a55');
  box(g,242,90,46,36,'#1b2b42');
  // The pieces fly in to their places.
  const pieces=[[192,32,96,14],[192,52,44,74],[242,52,46,34],[242,90,46,36]];
  for(let i=0;i<pieces.length;i++){
    const p=((t*.4+i*.25)%1);
    const [x,y,w,h]=pieces[i];
    const fromX=40+i*10, fromY=140;
    const dx=Math.round(x+(fromX-x)*(1-p)), dy=Math.round(y+(fromY-y)*(1-p));
    box(g,dx,dy,w,h,'#2b6cb0');
    box(g,dx+2,dy+2,w-4,2,'#4aa98e');
  }
}

// A toolchain: a wrench turning a cog.
function tooling(g,t){
  const cx=240,cy=80;
  // The cog.
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4+Math.floor(t*2)*Math.PI/8;
    box(g,Math.round(cx+Math.cos(a)*26)-2,Math.round(cy+Math.sin(a)*26)-2,6,6,'#4aa98e');
  }
  box(g,cx-20,cy-20,40,40,'#2b6cb0');
  box(g,cx-9,cy-9,18,18,'#0d1626');
  // The wrench that turns it.
  const a=t*.9;
  const wx=cx+Math.cos(a)*44, wy=cy+Math.sin(a)*44;
  for(let d=0;d<26;d++){
    const px=Math.round(wx+Math.cos(a)*d), py=Math.round(wy+Math.sin(a)*d);
    box(g,px,py,4,4,'#a7ff80');
  }
  box(g,Math.round(wx)-4,Math.round(wy)-4,9,9,'#ffb86c');
}

// A device support bench: a laptop opened to a repair screen.
function support(g,t){
  // The laptop base.
  box(g,150,96,180,14,'#1b2b42');
  box(g,138,110,204,8,'#243a55');
  // The screen.
  box(g,164,24,152,74,'#1b2b42');box(g,170,30,140,62,'#0d1626');
  // The diagnostics on the screen.
  for(let i=0;i<5;i++){
    const ok=i!==Math.floor(t*1.2)%5;
    box(g,176,36+i*11,10,7,ok?'#a7ff80':'#f92672');
    box(g,190,38+i*11,30+(i*9)%50,3,ok?'#4aa98e':'#8a4a5a');
  }
  // The tools on the bench.
  box(g,352,92,4,20,'#ffb86c');box(g,350,88,8,6,'#a7ff80');
  box(g,368,98,3,14,'#8fa3bd');box(g,365,94,9,6,'#4aa98e');
  // A blinking cursor at the prompt.
  if(Math.floor(t*2)%2===0)box(g,176,90,4,5,'#a7ff80');
}

// A Node server: an event loop with work queued on it.
function node(g,t){
  // The server socket.
  box(g,44,60,44,44,'#123c52');box(g,50,66,32,32,'#0d1626');
  box(g,56,74,20,16,'#4aa98e');
  // The request travelling into the loop.
  const p=(t*.6)%1;
  box(g,Math.round(90+p*60),80,4,4,'#ffb86c');
  // The event loop, drawn as a ring of phases.
  const cx=240,cy=80;
  const phases=['timers','pending','poll','check'];
  for(let i=0;i<phases.length;i++){
    const a=i*Math.PI/2+Math.floor(t*1.5)*Math.PI/2;
    const x=Math.round(cx+Math.cos(a)*34), y=Math.round(cy+Math.sin(a)*26);
    const lit=i===Math.floor(t*1.5)%4;
    box(g,x-8,y-6,16,12,lit?'#a7ff80':'#1b2b42');
    box(g,x-5,y-3,10,6,lit?'#0d1626':'#4aa98e');
  }
  box(g,cx-14,cy-10,28,20,'#2b6cb0');box(g,cx-8,cy-5,16,10,'#0d1626');
  // The callbacks waiting to run.
  for(let i=0;i<4;i++){
    const ready=Math.floor(t*2+i)%3===0;
    box(g,316,52+i*18,44,12,ready?'#4aa98e':'#1b2b42');
    if(ready)box(g,320,56+i*18,10,4,'#a7ff80');
  }
}

// A C program: the source on the left and the memory it touches on the right.
function systemsC(g,t){
  // The source file.
  box(g,48,32,124,96,'#0d1626');
  const lines=['#include <stdio.h>','int main(void) {','  int x = 41;','  x = x + 1;','  printf("%d",x);','  return 0;','}'];
  for(let l=0;l<lines.length;l++){
    const w=lines[l].length*3;
    for(let x=0;x<w;x+=3){
      const ch=lines[l][Math.floor(x/3)];
      const tint=ch==='#'?'#8a7a5a':ch==='x'?'#ffb86c':'#8fa3bd';
      box(g,54+x,40+l*12,2,4,tint);
    }
  }
  // The stack, with one frame per call.
  for(let i=0;i<4;i++){
    const y=30+i*26;
    box(g,200,y,64,22,'#1b2b42');
    box(g,204,y+3,20,4,'#4aa98e');
    box(g,228,y+4,30,3,'#5c6b8a');
    // The pointer into the stack moves down.
    const p=(t*.6+i*.25)%1;
    box(g,196,Math.round(y+2+p*18),3,3,'#a7ff80');
  }
  // The heap, with blocks that come and go.
  for(let i=0;i<5;i++){
    const on=Math.floor(t*2+i)%3!==0;
    box(g,292+(i%2)*38,40+Math.floor(i/2)*24,32,18,on?'#2b6cb0':'#1a2536');
    if(on)box(g,296+ (i%2)*38,44+Math.floor(i/2)*24,12,3,'#4aa98e');
  }
}
// The machine learning bench: a training pipeline on the left and a
// shelf of model versions in the middle.
function mlEngineering(g,t){
  // The pipeline: four stages, and an artifact moving along it.
  const stages=4;
  for(let i=0;i<stages;i++){
    const x=24+i*44;
    box(g,x,44,30,34,'#1b1240');
    box(g,x+3,47,24,3,'#6b4fd0');
    // The stage glyph: data, train, evaluate, serve.
    const gx=x+15;
    if(i===0){box(g,gx-7,58,14,10,'#4aa98e');box(g,gx-5,54,10,4,'#a7ff80');}
    else if(i===1){box(g,gx-6,56,12,12,'#2b6cb0');box(g,gx-3,59,6,6,'#a7ff80');}
    else if(i===2){box(g,gx-7,57,14,12,'#0d1626');box(g,gx-4,60,3,6,'#ffb86c');box(g,gx+1,60,3,6,'#ffb86c');}
    else{box(g,gx-8,60,16,10,'#4aa98e');box(g,gx-4,55,8,5,'#2b6cb0');}
  }
  // The artifact travelling down the pipeline.
  const step=(t*.45)%1;
  const ax=Math.round(24+step*(stages*44-30));
  box(g,ax+10,34,10,10,'#f8dcff');
  box(g,ax+12,36,6,6,'#90f8ff');

  // The registry: a shelf of model versions, the newest one lit.
  box(g,196,36,58,54,'#0d1626');
  box(g,196,36,58,3,'#6b4fd0');
  for(let i=0;i<4;i++){
    const y=44+i*12;
    const live=i===Math.floor(t*1.5)%4;
    box(g,202,y,44,8,live?'#2b6cb0':'#1a2536');
    box(g,205,y+2,live?22:12,4,live?'#a7ff80':'#5c6b8a');
    if(live)box(g,240,y+2,4,4,'#ffb86c');
  }

  // A training curve at the right, rising towards the top.
  const base=92, top=38;
  for(let i=0;i<26;i++){
    const p=i/25;
    const x=280+Math.round(p*76);
    const v=1-Math.exp(-p*3.1)*Math.cos(p*9);
    const y=Math.round(base-(base-top)*v);
    box(g,x,y,3,3,'#bb89f5');
  }
}

// The LLM bench: a vector space on the left and an agent loop on the
// right, with the model answering from what it retrieved.
function llmEngineering(g,t){
  // The vector space: dots that drift, and a query that finds its neighbour.
  const qx=336+Math.round(Math.sin(t*.8)*4), qy=74+Math.round(Math.cos(t*.8)*3);
  for(let i=0;i<11;i++){
    const a=i*2.399+t*.18;
    const r=18+(i%4)*11;
    const x=Math.round(352+Math.cos(a)*r), y=Math.round(74+Math.sin(a)*r*.62);
    const near=Math.abs(x-qx)+Math.abs(y-qy)<26;
    box(g,x-1,y-1,3,3,near?'#a7ff80':'#bb89f5');
  }
  box(g,qx-2,qy-2,5,5,'#ffb86c');

  // The retrieved chunks: three bars that light up as the query lands.
  box(g,24,38,86,58,'#0d1626');
  box(g,24,38,86,3,'#6b4fd0');
  for(let i=0;i<4;i++){
    const y=48+i*12;
    const live=(i===Math.floor(t*1.2)%4);
    box(g,30,y,74,8,live?'#2b6cb0':'#1a2536');
    box(g,33,y+2,live?30:14,4,live?'#a7ff80':'#5c6b8a');
    if(live)box(g,96,y+2,5,4,'#ffb86c');
  }

  // The agent loop: model, tool, result, and back again.
  const nodes=[
    [142,44,'#2b6cb0'],
    [142,80,'#4aa98e'],
    [196,62,'#1b1240']
  ];
  for(const [x,y,fill] of nodes){
    box(g,x,y,32,26,fill);
    box(g,x+3,y+3,26,3,'#6b4fd0');
  }
  // The turn arrow: the loop closes on the model.
  const pulse=(t*.6)%1;
  const ax=Math.round(158+Math.sin(pulse*Math.PI*2)*22);
  box(g,ax,72,4,4,'#ffb86c');
}
const draw={
  code,ai,circuits,valley,systems,
  linux,networking,react,python,php,mobile,sql,java,django,devops,typescript,frontend,tooling,support,node,
  // The C track is called systems-c in the catalogue.
  'systems-c':systemsC,
  // The two engineering benches are tracks of their own.
  'ml-engineering':mlEngineering,
  'llm-engineering':llmEngineering
};
const scenes=new Map();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let frame=0,last=0,time=0,paused=false;
function fitValley(canvas){
  const area=canvas.getBoundingClientRect();
  const grid=Math.max(2,Math.round(area.width/450));
  const width=Math.max(1,Math.round(area.width/grid)),height=Math.max(1,Math.round(area.height/grid));
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
}
function paint(canvas){
  const g=canvas.getContext('2d');
  if(!g)return;
  g.clearRect(0,0,canvas.width,canvas.height);
  draw[canvas.dataset.learningArt](g,time);
}
function enabled(){return !paused&&!document.hidden&&!reduced.matches&&document.body.dataset.motion!=='off'&&[...scenes.values()].some(Boolean);}
function tick(now){
  if(!last||now-last>=90){
    if(last)time+=Math.min(150,now-last)/1000;
    last=now;
    for(const [canvas,visible] of scenes)if(visible)paint(canvas);
  }
  frame=requestAnimationFrame(tick);
}
function sync(){
  if(enabled()&&!frame){last=0;frame=requestAnimationFrame(tick);}
  if(!enabled()&&frame){cancelAnimationFrame(frame);frame=0;}
}
const motionButton=document.querySelector('[data-cover-motion]');
function updateMotion(){
  if(!motionButton)return;
  const globalOff=document.body.dataset.motion==='off';
  motionButton.hidden=false;
  motionButton.disabled=reduced.matches||globalOff;
  motionButton.textContent=reduced.matches?'Reduced motion':globalOff?'World motion off':paused?'Play animation':'Pause animation';
}
motionButton?.addEventListener('click',()=>{
  paused=!paused;
  updateMotion();sync();
});
const canvases=[...document.querySelectorAll('[data-learning-art]')].filter(canvas=>draw[canvas.dataset.learningArt]);
const hero=canvases.find(canvas=>canvas.dataset.learningArt==='valley');
if(hero){
  fitValley(hero);paint(hero);
  if(typeof ResizeObserver!=='undefined') new ResizeObserver(()=>{fitValley(hero);paint(hero);}).observe(hero);
}
if(typeof IntersectionObserver!=='undefined'){
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){scenes.set(target,isIntersecting);if(isIntersecting)paint(target);}
    sync();
  });
  for(const canvas of canvases)observer.observe(canvas);
}else{
  for(const canvas of canvases){scenes.set(canvas,true);paint(canvas);}
  sync();
}
updateMotion();
reduced.addEventListener('change',()=>{updateMotion();sync();});
document.addEventListener('visibilitychange',sync);
document.addEventListener('imon:motion',()=>{updateMotion();sync();});
