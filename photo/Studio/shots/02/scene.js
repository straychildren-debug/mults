const {createCanvas,loadImage,Path2D}=require('@napi-rs/canvas'),fs=require('fs'),{once}=require('events')
;(async()=>{
let ref=await loadImage("ref.png"),C=createCanvas(1440,1080),p=C.getContext('2d'),K='#201910',H='#201b15',S='#ffb771',Y='#ffbe25',R='#f64211',W='#ffeac4',B='#41231b',U='#f47c54',sin=Math.sin;
let id=32;function rand(){id=(1664525*id+1013904223)>>>0;return id/4294967296}
let noise=createCanvas(1440,1080),nc=noise.getContext('2d'),d=nc.createImageData(1440,1080);
for(let j=0;j<d.data.length;j+=4){d.data[j]=d.data[j+1]=d.data[j+2]=rand()*255;d.data[j+3]=255}nc.putImageData(d,0,0)
function draw(path,color,w=5,k=K){let a=typeof path==='string'?new Path2D(path):path;if(color){p.fillStyle=color;p.fill(a)}if(w){p.lineWidth=w;p.strokeStyle=k;p.stroke(a)}}
function e(x,y,w,h,col,l=0,r=0){let a=new Path2D();a.ellipse(x,y,w,h,r,0,Math.PI*2);draw(a,col,l)}
function cl(s){p.clip(new Path2D(s))}
function line(s,w=3,k=K){draw(s,null,w,k)}
function key(f,arr){let i=1;while(i<arr.length-1&&arr[i][0]<f)i++;let [a,b]=arr[i-1],[c,d]=arr[i],t=Math.max(0,Math.min(1,(f-a)/(c-a)));return b+(d-b)*t*t*(3-2*t)}
function bg(f){
let g=p.createLinearGradient(0,0,0,700);g.addColorStop(0,'#58aeba');g.addColorStop(1,'#90cbcf');p.fillStyle=g;p.fillRect(0,0,960,720)
for(let [x,y,s] of [[465,94,1.14],[-47,233,.55]]){
p.save();p.translate(x-1.25*f,y);p.scale(s,s)
draw('M0 0Q54 -9 92 -43L68 -33Q133 -81 204 -68L175 -62Q269 -119 328 -105L306 -94Q364 -107 410 -73Q330 -90 304 -68L323 -72Q240 -21 188 -25L224 -39Q153 -6 106 -9L127 -20Q59 8 0 0M43 -25L124 -71L84 -40ZM231 -72L276 -111L310 -121Z','#f5e2c8',0);p.restore()}
draw('M-4 620Q185 616 402 620T966 619V740H-4Z','#488b9f',3,'#376475')
for(let i=0;i<38;i++){
let x=i*293%955,y=632+i*43%90
p.globalAlpha=.38+.19*sin(i*2+f*.4)
line(`M${x-23} ${y} q18 -2 29 0 l15 -1`,2,i%3?'#274c5d':'#bdeddf')}
p.globalAlpha=1
p.save();p.translate(835,605);p.rotate(.21);p.scale(.94,.94)
draw('M-17 3Q-7 -80 -10 -139L15 -139Q15 -72 35 0Z','#fce5bc',3,'#473939')
for(let [x,y,w] of [[-12,-120,29],[-12,-69,35],[-16,-23,45]]){draw(`M${x} ${y}h${w}l4 20h-${w+5}Z`,'#c45839',0);e(x+10,y+8,2.4,4,'#413332')}
draw('M-13 -143V-174H17V-143Z','#efd297',3)
for(let x=-10;x<17;x+=9)line(`M${x} -143v-24`,2)
draw('M-23 -146H26V-137H-23Z','#ad5934',3)
draw('M-13 -182 Q-48 -196 -15 -223Q8 -239 36 -215C60 -198 46 -177 26 -182L17 -165L-16 -169Z','#d56142',3,'#59362e')
draw('M-29 -168Q-23 -175 -8 -175L15 -168Q5 -158 -29 -168Z','#3e352c',2);e(0,-182,8,9,'#f2b742',2);p.restore()
draw('M747 620Q769 591 789 592Q795 573 818 586Q825 571 847 583Q867 562 878 576Q904 555 917 586Q940 575 952 608L966 620Z','#91926a',3,'#504b3e')
draw('M743 620Q763 594 793 602Q812 586 834 596Q862 578 884 597Q903 582 922 602Q948 594 964 620Z','#c8a783',3,'#544a40')
line('M793 602Q812 604 816 619M834 596Q858 599 865 619M921 602L932 618',2,'#695545')
p.save();p.translate(695-f*1.15,629+2*sin(f*.55));p.rotate(.052*sin(.54*f));p.scale(.9,.9)
draw('M-32 -13L20 -9L15 2H-22Z','#be8344',2,'#483931')
draw('M4 -59Q32 -39 18 -13L-5 -11Q5 -30 4 -59M0 -53Q-12 -18 -10 -13L-34 -16Z','#fae6bf',2,'#51463a')
line('M-4 -6L7 -70',2);draw('M7 -69L26 -64L7 -61Z','#d26134',1.5)
p.restore()
for(let j=0;j<6;j++){let x=(j<3?40:514)+j*56+4*sin(j+f*.5),y=646+j*19%65;line(`M${x-15} ${y}q12 0 20 -4q2 4 12 4`,2,'#fce4bd')}
}
function tail(x,y,r,flip){
p.save();p.translate(x,y);p.rotate(r);p.scale(flip,1)
draw('M0 7Q-29 -129 -115 -99Q-63 -96 -47 -72Q-151 -126 -194 -18Q-152 -53 -115 -48Q-200 -27 -188 40Q-149 -10 -56 11L-4 25Z',H,3)
e(0,0,15,30,Y,5,.52)
p.restore()}
function face(f){
let o=[1,.93,.2,0,.56,1,1,1,1,1,1,1,1,1,1,1][f],v=key(f,[[0,0],[3,0],[5,1],[13,1],[15,.94]])
for(let [x,y] of [[373,254],[486,306]]){
p.save();p.translate(x,y);p.rotate(.39)
if(o<.25)line('M-27 -1Q-1 20 28 2',5)
else{p.scale(1,o);e(0,0,27,34,W);p.save();p.beginPath();p.ellipse(0,0,27,34,0,0,7);p.clip();e(-5-v*13,8-13*v,9.6,16.5,K,.5,.08);p.restore();line('M-27 3C-29 -44 27 -47 27 4',4.5);line('M-22 19Q-15 32 5 33',2.6)}
p.restore()}
let up=key(f,[[0,3],[3,12],[6,-6],[9,1],[11,-6],[15,0]])
p.save();p.translate(0,up)
draw('M364 186 C378 155 431 156 424 203Q407 158 364 186Z',K,0)
draw('M491 234 C500 245 552 211 558 277Q545 237 502 246Q486 249 491 234Z',K,0)
p.restore()
draw('M396 325 C363 311 394 268 422 307Q401 286 390 301Q382 316 396 325',K,0)
for(let [x,y] of [[320,288],[337,282],[322,304],[343,300],[483,357],[505,354],[488,377],[509,374]])e(x,y,4.7,4.7,K)
p.save();p.translate(407,357);p.rotate(.25)
let idx=[0,0,0,0,0,1,2,3,2,4,5,6,5,0,0,0][f]
if(idx===0){line('M-52 -10C-34 19 24 22 51 -10',4);line('M-55 -5L-50 -13M44 -14Q52 -13 55 -4',3.5)}
else{
let path=new Path2D(['','M-32 -5Q0 0 32 -6Q4 29 -32 -5Z','M-44 -10Q4 4 43 -10Q5 60 -44 -10Z','M-39 -7Q-2 3 37 -7Q0 38 -39 -7Z','M-22 -4Q0 -10 24 -4Q1 13 -22 -4Z','M-13 1C-13 -21 14 -21 14 0C14 21 -13 22 -13 1Z','M-19 2C-19 -28 19 -28 19 3C19 40 -19 40 -19 2Z'][idx])
draw(path,B,0);p.save();p.clip(path);e(-6,idx===6?28:idx===5?18:23,24,12,U)
if(idx==3||idx==4)draw('M-36 -17H37L30 1Q0 7 -31 1Z',W,2)
p.restore();draw(path,null,3.8)}
p.restore()
}
function frame(f){
let k=a=>key(f,a),r=k([[0,-.10],[3,-.16],[6,-.04],[11,.045],[14,-.013],[15,0]]),dy=k([[0,7],[3,19],[6,-5],[9,2],[12,-7],[15,0]]),dx=dy*.25
let pull=k([[0,0],[3,1],[5,.8],[8,0],[11,.22],[15,.02]])
let wave=k([[0,-.06],[3,.2],[5,.12],[7,-.18],[9,.1],[11,-.08],[13,.03],[15,0]])
let t=f/15,z=1+.095*t*t*(3-2*t)
p.save();p.scale(1.5*z,1.5*z);p.translate(-424*(z-1)/z,-290*(z-1)/z);p.lineJoin='round';p.lineCap='round';bg(f)
function pt(x,y){return [408+dx+(x-408)*Math.cos(r)-(y-438)*sin(r),438+dy+(x-408)*sin(r)+(y-438)*Math.cos(r)]}
let [a,b]=pt(329,157),[c,d]=pt(666,264)
let l=a-12-28*pull,h=b+12-12*pull,u=c+18+27*pull,v=d-11*pull
draw(`M512 511Q602 507 650 482 Q${u-16} ${v+131} ${u-13} ${v+82} L${u+42} ${v+88} Q760 500 714 535 Q667 573 525 587Z`,S,6)
draw('M261 591L250 531Q245 487 269 464Q288 456 307 464Q315 457 334 473Q390 453 453 490Q486 461 520 490Q581 476 585 498Q598 557 535 621Q520 626 472 601L317 676Z',W,6)
draw('M218 748L271 666L260 588L299 457Q345 445 366 561L451 565L444 478Q486 482 495 598L488 682L519 745Z',R,6)
draw('M321 471L347 446L435 466Q459 480 440 533L405 499L366 528Z',W,5)
draw('M363 469L393 367L448 403L420 490L405 500Z',S,5)
e(348,594,26,27,Y,5);e(469,603,22,26,Y,5)
line('M493 567 Q506 556 515 524 M498 477L529 497',3)
p.save();p.translate(408+dx,438+dy);p.rotate(r);p.translate(-408,-438)
tail(329,157,wave,1);tail(666,264,.47-wave,-1)
draw('M314 293 C251 198 370 60 503 94 Q566 109 597 166 C704 202 664 462 423 453Z',H,5)
draw('M336 291 C281 193 201 303 293 343Z',S,6)
line('M273 279Q293 266 302 292',4)
let j=[0,0,0,0,0,1,6,3,5,1,3,8,4,0,0,0][f]
draw(`M376 ${438+j} C298 ${411+j} 254 335 325 247 Q354 110 476 133Q523 116 558 182Q608 264 547 336L544 377C623 337 645 438 567 455Q527 467 507 427Q473 ${450+j} 423 ${448+j} Q398 ${450+j} 376 ${438+j}`,S,6)
draw('M476 128Q416 157 453 221Q462 157 526 160 Q483 173 476 227 Q509 181 562 185L552 142Z',H,1)
draw('M534 407Q565 379 586 410Q568 394 534 407',K,0)
face(f);p.restore()
draw('M179 473Q189 397 235 411 Q270 428 284 447Q322 450 318 550Q316 609 274 640L258 600Q153 556 179 473Z',W,5)
draw('M185 493Q183 455 225 418Q251 444 190 529Z','#b77f44',4)
line('M264 600L255 528M278 601Q297 571 296 536M280 444L295 484',3)
l-=2;h+=2
let X=104-20*pull,A=388+dy
draw(`M229 424L${X+79} ${A-7}Q${l-79} ${h+143} ${l-60} ${h+86}L${l-118} ${h+69} Q${X} ${A-60} ${X} ${A}Q${X} ${A+38} 204 504Q231 472 229 424Z`,S,6)
function fingers(x,y,flip,angle){
p.save();p.translate(x,y);p.rotate(angle);p.scale(flip,1)
draw('M-119 70C-116 31 -118 -12 -65 -20Q-10 -37 -2 -3Q5 9 -10 17Q-9 34 -23 43Q-26 74 -54 64Q-56 87 -73 98',S,5.6)
line('M-70 0Q-17 -19 -10 17M-64 19Q-31 7 -23 43M-54 64L-51 46M-56 44Q-49 53 -41 46',3.6)
p.restore()}
fingers(l,h,1,0)
p.save();p.translate(u,v);p.rotate(-.09)
draw('M-22 99Q-39 77 -18 57Q-40 48 -21 25Q-24 8 -7 3Q-6 -16 21 -9Q51 -3 68 38Q73 61 34 102',S,5.5)
line('M-7 3Q17 -1 39 25M-21 25Q-6 12 25 35M-18 57L-10 46M-15 42Q-11 51 -5 47',3.6)
p.restore()
p.restore();p.globalAlpha=.085;p.globalCompositeOperation='overlay';p.drawImage(noise,0,0);p.globalCompositeOperation='source-over';p.globalAlpha=1
}
for(let i=0;i<16;i++){frame(i);if(!process.stdout.write(C.data()))await once(process.stdout,'drain')}
})()
