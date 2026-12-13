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
function metal(x,w){let g=p.createLinearGradient(x,0,x+w,0);['#a65412','#ef9b24','#ffc859','#ffdc83','#e39022','#be6718'].forEach((v,i)=>g.addColorStop(i/5,v));return g}
function gradient(x,y,x2,y2,stops){
 let g=p.createLinearGradient(x,y,x2,y2)
 for(let [t,col] of stops)g.addColorStop(t,col)
 return g
}
function plate(){
let g=gradient(0,0,420,710,[[0,'#51aabe'],[1,'#78bed0']])
p.fillStyle=g;p.fillRect(-160,-12,1120,750)
// One continuous wooden stile, all the way down to the brass rail
const edge='M410 -10Q407 143 389 300Q365 481 368 569L471 568L472 -10Z'
p.save();cl(edge)
p.drawImage(ref,716,0,60,557,361,-5,114,580)
p.fillStyle='#5727083a';p.fillRect(360,0,120,580);p.restore()
line('M410 -10Q407 143 389 300Q365 481 368 569',9)
line('M421 4L419 58M429 28L427 92M390 455L386 529M381 502L380 540',1.8,'#6a3114')
draw("M401 563Q400 468 408 376Q416 259 424 145Q426 257 417 376Q410 460 410 562Z","#361e10",0)
// The plate edge stays under the brass rim. Its upper and lower strokes form a single line.
p.save()
cl('M411 -6H970V730H390L410 659L352 658Q334 657 334 639V582Q334 562 361 561L435 557L435 433L467 404L520 355L511 251L445 203L434 168L435 90L435 -6Z')
p.drawImage(ref,0,0);p.restore()
line('M436 102C433 207 434 478 434 559',5.4,'#2e180c')
let mask=createCanvas(96,130),mp=mask.getContext('2d')
mp.drawImage(ref,640,104,54,37,0,0,96,130)
mp.globalCompositeOperation="destination-in"
let fade=mp.createLinearGradient(0,20,0,130)
fade.addColorStop(0,"#000");fade.addColorStop(.48,"#000");fade.addColorStop(.92,"#0000")
mp.fillStyle=fade;mp.fillRect(0,0,96,130)
p.drawImage(mask,436,386)
// A complete bezel with a single uninterrupted contour on each side
let rim='M565 146C649 138 707 217 704 321C701 423 645 500 555 505C466 510 408 426 413 324C417 230 481 151 565 146Z'
let face='M549 169C618 161 665 233 663 318C661 407 612 474 545 477C480 480 427 410 430 325C432 245 481 177 549 169Z'
p.save();p.translate(-4,9);draw(rim,'#431e0d93',0);p.restore()
draw(rim,gradient(564,145,590,504,[[0,'#ffb841'],[.22,'#e38b1b'],[.34,'#ffd275'],[.37,'#f4b64d'],[.56,'#e69828'],[.8,'#aa590e'],[1,'#71401a']]),6.6)
draw('M564 146C637 142 681 217 678 317C676 415 615 492 546 498C466 503 409 421 413 324C416 240 480 154 564 146Z',gradient(472,159,605,500,[[0,'#ffa82f'],[.25,'#ffcd63'],[.73,'#f2a036'],[1,'#d98316']]),0)
line('M439 238C472 179 522 153 563 153Q628 150 659 226',4,'#ffe7a1')
line('M656 208L669 205M665 225L683 222M676 268L697 264M678 273L694 270',3.1,'#ffe29c')
line('M680 382Q666 440 612 480M675 407Q668 429 647 450M669 432Q655 456 635 468',1.65,'#663817')
line('M415 377C439 485 536 535 624 487Q668 463 687 405',6)
line(rim,6.5)
draw(face,gradient(522,170,567,476,[[0,'#efa339'],[.24,'#f6b44f'],[.52,'#ffc05e'],[.83,'#f4ae4c'],[1,'#f3a53d']]),5.8)
for(let tick of ['M513 200L519 218','M482 232L494 245','M453 276L467 283','M448 333H460','M456 386L470 380','M499 440L507 427','M534 460L536 439','M589 451L583 432','M630 407L615 394','M648 344L630 342','M648 287L632 292','M631 232L616 246'])line(tick,5.5)
draw('M557 186Q581 187 601 198L579 240Q567 233 555 232Z',gradient(575,189,570,237,[[0,'#e8360d'],[1,'#ff5916']]),5)
// One cast shadow for the hub and axle. No vertical mask across the clock face.
p.save();p.translate(-5,7);e(539,333,36,45,'#89441095',0,.10);p.restore()
e(539,332,36,45,gradient(503,314,572,348,[[0,'#c06e19'],[.31,'#f9b63a'],[.57,'#ffdc7e'],[.77,'#d07913'],[1,'#874106']]),5.5,.11)
line('M522 302C540 279 563 300 566 317',3.4,'#fff1b8')
line('M567 326L567 337',2.8,'#ffc66a')
e(528,333,24,31,gradient(518,300,527,365,[[0,'#cc7217'],[.26,'#ffd57b'],[.5,'#ffbf48'],[1,'#ad5610']]),4.8,.06)
line('M523 307Q538 301 545 321',2.9,'#ffedaf')
e(524,333,14,22,'#552808',3.9,.05)
}
function timer(a){
let brass=gradient(0,313,0,353,[[0,'#b86a1c'],[.18,'#f5b536'],[.35,'#ffda77'],[.55,'#ffba44'],[1,'#b7620d']])
draw('M459 314L523 314C537 314 537 351 521 351L458 355Z',brass,4.9)
line('M469 320L523 320',2.7,'#ffedab')
p.save();p.translate(465,343);p.transform(.85,0,-.01,1,0,0);p.rotate(a);p.scale(1/.85,1)
let shape='M-32 -17C-48 -57 -26 -82 2 -80C31 -79 39 -56 31 -17Q27 0 34 22C47 66 28 84 0 83C-28 82 -45 61 -34 24Q-26 3 -32 -17Z'
p.save();p.translate(7*Math.cos(a)+2*sin(a),2*Math.cos(a)-7*sin(a));draw(shape,'#905017',6);p.restore()
let m=p.createLinearGradient(-42,-72,38,67)
for(let [t,col] of [[0,'#dc8620'],[.26,'#ffc252'],[.53,'#e3982c'],[.85,'#ffc254'],[1,'#dc8421']])m.addColorStop(t,col)
draw(shape,m,5.8)
for(let y of [-33,36]){
 e(1,y+2,15,19,'#ffe49b');e(0,y,14,17,'#532809',4)
 draw(`M2 ${y-15}Q19 ${y+2} -2 ${y+15}Q9 ${y+1} 2 ${y-15}`,'#a36120',1.7)
}
line('M-23 -63Q-10 -80 12 -71Q31 -62 26 -38M-27 29Q-38 73 -1 76',3.4,'#ffe4a1')
p.restore()
}
function hand(f,a){
let off=[530,338,104,12,0,0,0,0,0,0,0,151,377,540][f]
let t=a/1.39, u=Math.min(1,off/98)
p.save();p.translate(-off,off*.36);p.translate(465,343);p.rotate(.165*t);p.translate(-465,-343)
let X=435-19*t,Y1=388-19*t+u*22
draw(`M-44 445 Q155 247 276 342 C313 359 ${X-43} ${Y1-75} ${X} ${Y1-38} Q${X+26} ${Y1} ${X-9} ${Y1+42} Q${X-51} ${Y1+80} 283 454 L15 515Z`,S,7)
p.restore()
timer(a)
p.save();p.translate(-off,off*.36);p.translate(465,343);p.rotate(.165*t);p.translate(-465,-343)
function vary(s){return s.replace(/(-?[\d.]+):(-?[\d.]+)/g,(_,v,w)=> (+v*(1-t)+ +w*t).toFixed(3))}
let lift=-u*30
let outline=vary(`M-64 524 Q58:70 218:87 130:189 185:95 C183:263 155:96 261:328 121:117 311:369 125:150 Q353:442 127:214 402:480 191:274 C442:521 235:294 484:525 259:331 453:480 300:326 Q425:435 333:330 377:397 292:289 L305:322 227:211 Q270:298 245:211 198:255 229:202 Q291:325 240:215 346:358 269:249 C391:395 300:289 397:386 413:361 323:333 455:393 Q312:318 511:453 266:268 530:471 Q222:196 611:549 136:110 578:502 L-68 745Z`)
p.translate(0,lift)
draw(outline,S,7)
line(vary('M305:322 227:211Q321:335 218:210 327:352 206:214 M198:255 229:202Q174:220 218:198 155:207 212:188 M323:333 455:393Q340:354 390:333 291:307 367:319Q226:230 331:293 191:200 320:281Q165:166 285:251 154:144 286:255 M266:268 530:471Q295:304 473:406 227:230 438:372Q166:171 403:341 159:155 375:318 M136:110 578:502Q159:138 555:483 164:149 526:452Q184:166 539:467 203:195 538:468'),5.6)
line(vary('M420:476 292:316Q393:448 268:287 417:466 244:277Q431:476 243:276 451:495 268:305'),2.3)
p.restore()
}
for(let f=0;f<14;f++){
p.save();p.lineJoin=p.lineCap='round'
let z=1.89*key(f,[[0,1],[13,1.048]])
p.translate(888,540);p.scale(z,z);p.translate(-477,-327)
plate()
hand(f,[0,0,0,0,.01,.14,.36,.69,1.03,1.29,1.39,1.39,1.39,1.28][f])
p.restore()
p.globalAlpha=.125;p.globalCompositeOperation='overlay';p.drawImage(noise,0,0);p.globalCompositeOperation='source-over';p.globalAlpha=1
if(!process.stdout.write(C.data()))await once(process.stdout,'drain')
}
})()
