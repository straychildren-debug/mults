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
function mouth(m){
p.save();p.translate(394,329)
if(m=='s'||m=='m'){line(m==='s'?'M-34 -10 Q-12 17 36 -3':'M-27 1 Q0 -4 26 2',4)}
else if(m=='u'){draw('M-15 -8 Q5 -16 12 -3 Q22 12 2 15 Q-7 16 -10 11',S,3);e(5,0,4,6,K)}
else{
let [w,h,teeth]=({a:[35,45,0],o:[17,31,0],i:[37,14,10],v:[23,10,8],l:[30,21,6],x:[27,15,0],ee:[34,26,7]})[m]
let a=new Path2D(m=='o'?'M-14 4 C-15 -22 18 -18 15 5 C13 31 -15 34 -14 4Z':`M${-w} -10 Q-4 ${m=='v'?-16:3} ${w} -4 C${w*.68} ${h*.6} ${-w*.54} ${h*1.5} ${-w} -10Z`)
draw(a,K,0);p.save();p.clip(a);e(-11,m=='l'?16:h*.72,w*.65,h*.5,U,1.5,-.4)
if(teeth)draw(`M-40 -20H45V${teeth-6}Q0 ${teeth+1} -40 ${teeth-10}Z`,W,1.7)
p.restore();draw(a,null,3)
}
if(['a','s','ee','i'].includes(m))line('M-39 -7 Q-34 -15 -27 -15',3)
p.restore()
}
function head(f){
let k=a=>key(f,a),m
m=({8:'x',9:'ee',10:'i',11:'l',12:'a',13:'i',14:'x',15:'a',16:'a',17:'i',18:'ee',19:'l',20:'a',21:'m',22:'x',23:'i',24:'i',25:'v',26:'u',27:'u',28:'v',29:'o',30:'x',31:'a',32:'a',33:'v',34:'i',35:'u',36:'s'})[f]||'s'
let j=({a:10,o:5,ee:4,u:2})[m]||0
let rot=k([[0,.22],[4,.24],[7,-.055],[11,-.103],[14,-.035],[19,.02],[23,-.05],[26,-.06],[31,.012],[36,-.068],[39,-.035]])
let dy=k([[0,10],[4,18],[8,-4],[12,1],[17,15],[22,3],[26,0],[31,13],[36,0],[39,4]])
p.save();p.translate(306+dy*.23-31*key(f,[[0,1],[4,1],[9,0]]),386+dy);p.rotate(rot);p.translate(-306,-386)
draw('M419 298 C437 223 503 208 513 258 C522 312 478 349 431 310Z',S,6)
line('M464 278Q473 249 495 260',3)
draw('M265 363 Q221 352 191 283 Q179 189 246 122 Q440 4 471 183 L465 263 C487 326 439 '+(420+j)+' 366 '+(400+j)+' Q347 '+(398+j)+' 325 '+(385+j)+' Q288 365 260 331 L246 345 Z',S,5.5)
draw('M294 374 Q247 369 228 331 Q196 344 148 293 Q124 271 154 239 Q122 247 111 282 Q99 244 148 219 Q118 213 97 234 Q109 176 173 204 Q191 101 367 66 L413 93 Q449 28 503 68 Q475 59 455 90 Q531 71 519 157 Q508 129 480 126 Q517 173 471 205 Q476 153 434 131 Q448 173 404 196 Q416 160 379 136 Q275 171 278 253 L250 283Z',H,2)
let wind=sin(f*.53)*7
draw(`M413 97Q454 ${20+wind} 511 ${66+wind} Q472 55 451 96Z`,H,0)
draw('M264 269 C224 228 144 249 152 306 C157 354 225 367 263 332',S,5.5)
draw('M183 296Q198 255 248 295Q201 274 183 296',K,0)
line('M234 288Q205 299 232 312',3)
for(let [x,y,r] of [[310,294,4],[328,277,4.4],[345,292,4],[328,311,4],[453,284,3],[452,296,2.6],[460,292,2.5]])e(x,y,r,r,K)
let open=k([[0,1],[4,1],[5,.22],[6,0],[7,.8],[8,1],[19,1],[20,.35],[21,0],[22,1],[37,1],[39,.94]])
let gaze=k([[0,0],[4,0],[7,1],[29,1],[32,.76],[36,1]])
for(let [x,y,r,h] of [[375,247,24,34],[445,242,16,30]]){
p.save();p.translate(x,y);p.rotate(.11)
if(open>.13){
p.scale(1,open);e(0,0,r,h,W)
p.save();p.beginPath();p.ellipse(0,0,r,h,0,0,7);p.clip();e(r*(.29+gaze*.38),h*(.60-gaze*.38),r*.34,14,K);p.restore()
line(`M${-r} 6 C${-r-1} ${-h*1.53} ${r+2} ${-h*1.49} ${r} 5`,3.7)
}else line(`M${-r} 3Q0 15 ${r} 0`,4)
p.restore()}
let lift=k([[0,15],[5,12],[8,-12],[13,-6],[19,3],[23,-8],[30,3],[36,-9],[39,-4]])
p.save();p.translate(0,lift);draw('M338 205 C338 173 376 148 387 177 Q363 164 338 205',K,0);draw('M437 178Q457 143 467 198Q455 164 437 178',K,0);p.restore()
draw('M416 277 C446 255 453 308 416 297',S,3.6)
mouth(m)
p.save();p.translate(260,146);p.rotate(.018*sin(f*.75));p.translate(-260,-146)
draw('M164 176 C69 207 117 76 237 16 C317 -28 394 -4 352 55 L378 100 Q248 128 176 194Z',R,6)
line('M162 169Q223 48 350 47M158 170Q186 111 218 84',3)
draw('M214 148 Q308 76 409 72 Q432 83 364 118 Q290 152 214 148Z',H,4)
line('M246 132Q317 144 404 79',3,W);e(320,68,22,21,Y,4);line('M308 70Q309 80 320 80',2)
p.restore();p.restore()
}
function body(f){
let d=key(f,[[0,0],[4,6],[8,-8],[18,1],[26,-5],[32,2],[39,-4]])
draw('M93 657 L213 530L265 551L120 711Z','#8c451f')
draw('M149 617L246 640L226 750H0L34 664Z','#a84d20')
draw('M61 697L85 625L175 648L151 721Z',W,4);line('M85 625L106 680L174 649')
draw('M137 722L179 639L372 646L365 760Z','#176066')
draw(`M170 700 L182 472 Q194 ${410+d} 277 ${388+d} L342 ${406+d} Q396 449 477 461L477 625 L378 612 Q400 717 359 699Z`,Y,6)
draw('M171 752L347 415L368 458L218 752Z','#9e4a1b')
draw('M288 691L340 692L336 740L282 738Z','#e29b35',4)
draw('M160 593Q86 581 111 533Q167 389 238 402Q267 410 262 550Q261 598 160 593Z',Y,5)
draw('M121 564Q124 502 243 546Q272 613 163 591Q136 583 121 564Z','#b2721e',4)
draw('M263 397 L298 339 L353 369 L321 462Z',S,5)
draw('M274 382L317 439L318 480L302 449L278 477L243 401Q257 377 274 382Z',Y,5)
draw('M321 472L332 425L346 407Q369 418 367 478L345 450Z',Y,4)
line('M378 530L385 478M253 471L236 437',2)
}
function turn(f){return key(f,[[0,-.48],[1,-.48],[5,.59],[6,.59],[9,.16],[10,.16],[12,.25],[39,.25]])}
function grip(f){
let a=turn(f),x=487,y=543
p.save();p.translate(x,y);p.rotate(a*.78)
draw('M-72 2Q-56 -40 -22 -47C-1 -53 17 -49 16 -36Q15 -22 -22 -16L-44 6Z',S,5)
p.restore()
e(502,546,34,38,'#703617',5)
e(497,543,34,37,'#ce7722',4)
for(let t=0;t<21;t++){let r=t*.299+a;if(Math.cos(r)>.1)line('M'+(x+30*Math.cos(r))+' '+(y+36*Math.sin(r))+'h11',2)}
e(x,y,31,37,'#f6b13a',5)
p.save();p.translate(x,y);p.scale(.84,1);p.rotate(a*1.32)
line('M0 -30V-14',6);e(0,0,6,6,'#b96719',3);p.restore()
let r=a*.78-.06,c=Math.cos(r),s=sin(r)
function pt(u,v){return (x+u*c-v*s)+' '+(y+u*s+v*c)}
draw(`M158 532 Q192 520 240 550 L243 606 Q320 584 ${pt(-86,-3)}
C${pt(-71,-32)} ${pt(-44,-45)} ${pt(-11,-39)}
C${pt(14,-36)} ${pt(30,-21)} ${pt(25,-10)}
Q${pt(21,-1)} ${pt(13,-3)}
C${pt(28,7)} ${pt(21,23)} ${pt(9,21)}
C${pt(18,30)} ${pt(11,46)} ${pt(-6,43)}
C${pt(-4,55)} ${pt(-16,60)} ${pt(-32,58)}
Q${pt(-56,57)} ${pt(-78,60)}
Q288 693 197 698 Q143 690 158 532Z`,S,5.6)
line("M219 614L246 605",4)
p.save();p.translate(x,y);p.rotate(r)
draw('M14 -3Q-10 -22 -46 -12Q-14 -29 15 -5Z M9 21Q-15 6 -45 14Q-19 0 10 18Z M-6 43Q-20 35 -43 37Q-18 29 -6 41Z',K,1.3)
p.restore()
}
function focus(f){
let shift=25*(turn(f)+.48)
p.save()
draw(`M789 396 L${810+shift} 388 L${812+shift} 525 L790 527 Q734 459 789 396Z`,'#9d5219',4)
draw(`M777 420l${28+shift} -7v16l-${34+shift} 8Z`,'#edaa41',0)
line('M773 427l'+(32+shift)+' -6',4,W)
p.translate(shift,0)
cl('M842 369 C733 374 739 540 838 544 C950 554 950 364 842 369Z')
p.drawImage(ref,0,0);p.restore()
}
function camera(f){
p.save()
cl('M424 628L444 614L454 464L461 383 Q461 350 487 341L540 317L565 315L676 322L808 340L819 358L819 371Q928 350 926 459Q918 544 828 548L828 583L845 589L844 621L782 640L823 723L755 725L727 672L730 725L661 725L654 677L632 722L571 725L597 655L519 656L497 724L419 724L451 638L424 638Z')
p.drawImage(ref,0,0);draw("M458 385 L539 356 L539 616 L449 633Z","#a95527",5);for(let j=0;j<12;j++){let y=397+j*19;line("M462 "+y+"l"+(30+40*Math.abs(sin(j*17)))+" -14",1.3,"#80391b")};e(475,383,4,6,Y,2)
p.restore()
line("M462 378L458 443",5);let d=key(f,[[0,0],[4,1],[9,0],[39,0]])
draw(`M537 317 Q561 ${245-5*d} 596 273Q615 261 631 275Q651 269 657 285Q680 277 679 313C678 333 657 330 655 315Q648 336 629 318Q614 333 602 315Q587 329 568 310L538 322Z`,S,5)
line('M591 273 Q608 293 602 315 M626 274Q640 295 630 318M654 284Q662 305 655 315M568 310L560 302',4)
focus(f);if(f>=5&&f<=12){let a=1-Math.abs(8.5-f)/4
p.save();p.translate(830+25*(turn(f)+.48)+7*(f-5),391);p.scale(a,a);draw('M0 -31L4 -4L23 0L4 4L0 31L-4 4L-23 0L-4 -4Z','#fff9da',0);p.restore()}
}
for(let f=0;f<40;f++){
p.save();p.lineJoin='round';p.lineCap='round'
let t=Math.min(1,f/33);t=t*t*(3-2*t)
let z=1.245-.245*t
p.scale(1.5*z,1.5*z);p.translate(-197*(1-t),-116*(1-t))
let grad=p.createLinearGradient(0,0,0,720);grad.addColorStop(0,'#56abb9');grad.addColorStop(1,'#91ccd0');p.fillStyle=grad;p.fillRect(0,0,1000,750)
for(let [x,y,s] of [[571,127,1],[-25,396,.49],[816,265,.6]]){
p.save();p.translate(x-f*.85*s,y);p.scale(s,s);draw('M0 0Q54 -9 92 -43L68 -33Q133 -81 204 -68L175 -62Q269 -119 328 -105L306 -94Q364 -107 410 -73Q330 -90 304 -68L323 -72Q240 -21 188 -25L224 -39Q153 -6 106 -9L127 -20Q59 8 0 0M43 -25L124 -71L84 -40ZM231 -72L276 -111L310 -121Z','#f5e2c8',0);p.restore()}
body(f);head(f);camera(f);grip(f)
p.restore();p.globalAlpha=.085;p.globalCompositeOperation='overlay';p.drawImage(noise,0,0);p.globalCompositeOperation='source-over';p.globalAlpha=1
if(!process.stdout.write(C.data()))await once(process.stdout,'drain')
}
})()
