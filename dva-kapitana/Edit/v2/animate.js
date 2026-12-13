const {createCanvas,loadImage,Path2D}=require('@napi-rs/canvas'),fs=require('fs');
const out=createCanvas(1280,720),p=out.getContext('2d'),K='#1a0e09',W='#ffe1ad',B='#2e1b12';
const path=(a,color,b,l=3)=>{let o=typeof a==='string'?new Path2D(a):a;if(color){p.fillStyle=color;p.fill(o)}if(b){p.strokeStyle=b;p.lineWidth=l;p.stroke(o)}}
function oval(x,y,w,h,ang,...colors){let a=new Path2D();a.ellipse(x,y,w,h,ang,0,Math.PI*2);path(a,...colors)}
function save(f){
 const name='motion/'+f+'.png'
 if(process.argv[2]==='missing' && fs.existsSync(name))return
 fs.writeFileSync(name,out.toBuffer('image/png'))
}
function begins(){p.setTransform(1280/826,0,0,720/464,0,0);p.lineJoin=p.lineCap='round';p.imageSmoothingEnabled=true;p.imageSmoothingQuality='high'}
function star(x,y,r){p.save();p.translate(x,y);p.scale(r,r);let g=p.createRadialGradient(0,0,0,0,0,1.3);g.addColorStop(0,'#fffce7');g.addColorStop(.26,'#ffb420ac');g.addColorStop(1,'#ff920000');oval(0,0,1.3,1.3,0,g);path('M0 -1.08 Q.07 -.12 .24 -.09 L1 0 Q.14 .06 .1 .19 L0 1.08 Q-.06 .19 -.15 .12 L-1 0 Q-.13 -.06 -.1 -.19Z','#ffffea');p.restore()}
function glasses(y,angle,twinkle){
 p.save();p.translate(424,236+y);p.rotate(angle);p.translate(-424,-236)
 let pink='#f3797d',deep='#140c08'
 path('M201 249 L247 221 L272 220 L272 244 L237 240 L203 259 Z M564 191 L612 198 Q620 198 619 219 L577 226 Z',pink,deep,3.8)
 path('M388 241 Q436 180 480 233 L471 249 Q436 211 398 259Z',pink,deep,4)
 for(let [x,v,rad] of [[333,239,-.13],[529,226,-.17]]){
  p.save();p.translate(x,v);p.rotate(rad)
  oval(0,0,82,61,0,pink,deep,4);let gr=p.createLinearGradient(0,-50,0,55);gr.addColorStop(0,'#180f0c');gr.addColorStop(1,'#372017')
  oval(0,0,65,46,0,gr,deep,4)
  p.save();let a=new Path2D();a.ellipse(0,0,64,45,0,0,Math.PI*2);p.clip(a)
  path('M-65 48 L19 -51 L33 -51 L-51 48Z M-43 48 L41 -51 L45 -51 L-39 48Z','#f0c7a5');p.restore()
  path('M-65 -24 Q-52 -47 -20 -52',null,'#ffc4ac',3);p.restore()
 }
 if(twinkle)star(562,178,twinkle)
 p.restore()
}
function hand(x,y,s,open=0){
 p.save();p.translate(x,y);p.scale(s,1);p.rotate(.16+open)
 let g=p.createLinearGradient(-63,100,23,-25);g.addColorStop(0,'#23150f');g.addColorStop(.8,'#412519');g.addColorStop(1,'#53301d')
 path('M-65 365 C-76 292 -78 172 -52 63 C-51 34 -49 4 -29 -16 Q-10 -40 8 -33 C20 -30 20 -19 13 -12 Q35 -16 32 6 Q46 10 38 25 Q46 52 15 71 C9 144 25 239 22 357Z',g,K,4.2)
 path('M13 -12 Q-1 -11 -10 1 M32 6 Q15 3 6 19 M38 25 Q24 18 15 33',null,K,3.6)
 p.restore()
}
function wink(t){
 p.save()
 let a=new Path2D('M298 184 Q333 154 419 201 L424 235 Q407 293 343 280 Q291 251 298 184Z')
 p.clip(a);p.drawImage(ham,350,112,89,61,290,153,146,140)
 if(t<1){p.save();p.translate(356,245);p.scale(1,1-t);p.drawImage(ham,298,187,121,99,-58,-58,121,99);p.restore()}
 else{path('M307 235 Q337 214 386 241 Q346 235 318 258',null,W,7.3);path('M309 202 Q332 177 364 195',null,K,7)}
 p.restore()
 if(t===1){path('M211 191 Q184 179 166 171 M204 212 L176 215',null,'#fff2ca',5)}
}
let ham;
(async()=>{
 let [cage,dust,fight,bowl]=await Promise.all(['v2/cage','v2/dust','prev/22a','frames/22b'].map(a=>loadImage(a+'.png')))
 ham=await loadImage('prev/32c.png')
 const arc=[[305,303,-135],[258,288,-98],[219,291,-66],[183,316,-39],[158,355,-19],[143,407,-7],[133,388,8],[127,394,5],[125,412,0],[125,412,0]]
 for(let [i,[x,y,deg]] of arc.entries()){
 if(process.argv[2]==='finale')continue;begins();p.drawImage(fight,0,0);p.save()
 p.clip(new Path2D('M515 349 L561 301 L582 312 Q620 325 695 315 L741 337 L745 464 L534 464Z'))
 p.drawImage(dust,0,0,826,464);p.restore()
 let height=Math.max(0,412-y)
 oval(x,444,53-.16*height,9-.025*height,0,'rgba(63,31,9,'+(.56-height*.0026)+')')
 if(i>=1&&i<=4){path('M'+(x+58)+' '+(y-12)+'q24 -19 45 -25 M'+(x+63)+' '+(y+2)+'q18 -8 25 -11',null,'#784427',2.2)}
 if(i===5)path('M78 441 l-17 -6 M91 433 l-12 -11 M182 432 l13 -11 M194 443 l18 -4',null,'#fff1c6',3)
 p.save();p.translate(x,y);p.rotate(deg*Math.PI/180);p.translate(-125,-412)
 let a=new Path2D('M74 391 C59 381 50 404 69 408 L80 410 Q84 429 104 437 Q89 454 125 452 Q161 454 147 437 Q166 430 170 410 L183 409 C202 405 191 384 176 391 Q181 371 127 371 Q70 371 74 391Z M66 397 Q70 395 74 398 L76 403 Q65 403 66 397Z M176 397 L183 397 Q188 403 174 403Z')
 p.clip(a,'evenodd');p.drawImage(bowl,0,0);p.restore();save(i+46)
 }
 const fg=createCanvas(826,464),q=fg.getContext('2d')
 q.drawImage(ham,0,0)
 let data=q.getImageData(0,0,826,464),m=data.data
 const keep=(i)=>m[4*i]<98&&m[4*i+1]<77&&m[4*i+2]<66
 let prev=Array(826*464).fill(0),queue=[0];prev[0]=1
 for(let k=0;k<queue.length;k++){
  let i=queue[k],x=i%826
  for(let j of [i-826,i+826,x?i-1:-1,x<825?i+1:-1]){
   if(j<0||j>=prev.length||prev[j]||keep(j))continue;prev[j]=1;queue.push(j)
  }
 }
 for(let i=0;i<prev.length;i++)if(prev[i]||(i%826<170||i%826>652)){m[4*i+3]=0}
 q.putImageData(data,0,0)
 for(let f=679;f<720;f++){
  if(![679,690,691].includes(f)&&f<701)continue;begins();p.drawImage(cage,0,0,826,464)
  p.save();p.clip(new Path2D('M164 469 Q154 400 211 366 C188 317 191 235 247 165 C162 139 179 -25 342 10 Q372 30 370 65 Q411 54 432 58 C438 -19 551 -44 582 8 C631 62 603 112 577 137 C657 231 640 317 605 364 Q654 407 655 470Z')); p.drawImage(fg,0,0,826,464);p.restore()
  path('M552 269 Q610 239 650 242 M553 282 Q603 272 647 291',null,K,7)
  path('M552 269 Q610 239 650 242 M553 282 Q603 272 647 291',null,W,4.7)
  if(f===690||f===696)wink(.5);else if(f>=691&&f<696)wink(1)
  if(f>=700){
    let delta=[320,289,238,172,105,47,10,-7,0,0][f-700]??0
    let rot=[.125,.125,.11,.08,.04,.02,.005,0][f-700]||0
    let fall=[0,12,53,134,243,310][f-709]??(f>714?380:0)
    glasses(delta,rot,({714:8,715:27,716:44,717:29,718:13,719:6})[f])
    if(f<715){let dx=Math.min(45,fall*.7)
    hand(228-dx,242+delta+fall-rot*200,1,-dx/120);hand(610+dx,216+delta+fall+rot*186,-1,-dx/120)}
  }
  save(f)
 }
})().catch(e=>{console.error(e);process.exit(1)})
