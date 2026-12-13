const {createCanvas,loadImage,Path2D}=require('@napi-rs/canvas'),fs=require('fs'),{once}=require('events')
;(async()=>{
let C=createCanvas(1440,1080),p=C.getContext('2d'),K='#201910',H='#201b15',S='#ffb771',Y='#ffbe25',R='#f64211',W='#ffeac4',B='#41231b',U='#f47c54',sin=Math.sin;
let id=32;function rand(){id=(1664525*id+1013904223)>>>0;return id/4294967296}
let noise=createCanvas(1440,1080),nc=noise.getContext('2d'),d=nc.createImageData(1440,1080);
for(let j=0;j<d.data.length;j+=4){d.data[j]=d.data[j+1]=d.data[j+2]=rand()*255;d.data[j+3]=255}nc.putImageData(d,0,0)
function draw(path,color,w=5,k=K){let a=typeof path==='string'?new Path2D(path):path;if(color){p.fillStyle=color;p.fill(a)}if(w){p.lineWidth=w;p.strokeStyle=k;p.stroke(a)}}
function e(x,y,w,h,col,l=0,r=0){let a=new Path2D();a.ellipse(x,y,w,h,r,0,Math.PI*2);draw(a,col,l)}
function cl(s){p.clip(new Path2D(s))}
function line(s,w=3,k=K){draw(s,null,w,k)}
function key(f,arr){let i=1;while(i<arr.length-1&&arr[i][0]<f)i++;let [a,b]=arr[i-1],[c,d]=arr[i],t=Math.max(0,Math.min(1,(f-a)/(c-a)));return b+(d-b)*t*t*(3-2*t)}
const b=createCanvas(1448,1086),q=b.getContext('2d'),cos=Math.cos,pi=Math.PI
q.filter='saturate(89%) contrast(93%)';q.drawImage(await loadImage('port.png'),0,0);q.filter='none';q.fillStyle='#ffeed907';q.fillRect(0,0,1448,1086)
function at(x,y,r=0,s=1,t=s){p.save();p.translate(x,y);p.rotate(r);p.scale(s,t)}
function end(){p.restore()}
let raw=q.getImageData(0,0,1448,1086),D=raw.data,source=D.slice()
function part(x,y,w,h,kind){
 let a=createCanvas(w,h),u=a.getContext('2d'),z=u.createImageData(w,h)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
 let X=x+i,Y=y+j,k=4*(1448*Y+X),o=4*(w*j+i),[r,g,b]=source.subarray(k,k+3);
 if(kind===0 && y===150 && X<955 && Y<177)continue
 if(kind==1 && (X<242 || (X<260 && Y>524) || Y<416-.18*(X-236)|| X<239&&Y<483))continue
 if(kind==2 && (Y>655&&X>1147))continue
 let m=kind===0?(r-136)/73:Math.max(99-(b-r),145-g)/21
 if(m<=0)continue
 let s=k+4*(kind===1?240:kind===2?-160:1448*316)
 if(kind===0)s=4*(1448*(350+Y%120)+500+X%500)
 for(let n=0;n<3;n++){z.data[o+n]=source[k+n];D[k+n]=source[s+n]}
 z.data[o+3]=255*m
 }
 u.putImageData(z,0,0);return a
}
let cloud=part(203,23,730,152,0),cloud2=part(610,150,838,179,0),sign=part(217,394,230,194,1),boat=part(1060,576,97,96,2)
for(let j=0;j<D.length;j+=4){
 if(D[j+2]>D[j]+25){
 let v=Math.max(0,Math.min(1,(D[j+2]-D[j]-25)/50))
 D[j+2]+=v*32;D[j+1]+=v*4;D[j]-=v*10
 }}
q.putImageData(raw,0,0)
const src=await loadImage("pier.png")
const frameW=584, tau=2*pi, mix=(a,b,t)=>a+(b-a)*t
const interp=(a,b,t)=>a.replace(/(-?\d+\.?\d*)\|(-?\d+\.?\d*)/g,(_,x,y)=>mix(+x,+y,t))
function linear(f,arr){return key(f,arr)}
function paper(){
p.globalAlpha=.148;p.globalCompositeOperation='overlay';p.drawImage(noise,0,0);p.globalCompositeOperation='source-over';p.globalAlpha=1
}
function sea(f){
let t=f/12
at(0,0,0,584/984,438/760)
p.drawImage(b,357,123,984,553,0,0,984,436);p.drawImage(b,357,676,984,322,0,436,984,324)
p.drawImage(b,510,202,100,245,0,62,100,193);p.drawImage(cloud2,76-10*t,71);p.drawImage(cloud,35-6*t,12,455,87)
for(let i=0;i<17;i++){
let x=25+(i*263)%790+8*sin(t*1.7+i),y=452+i*67%150+3*sin(3*t+i),w=14+6*sin(t*2+i)
p.globalAlpha=.48+.36*sin(t*3+i)
line(`M${x-w} ${y}q9 2 ${w} -4q5 4 ${w} 2`,2.4,'#fff6db')
}
end()}
function ellipse(x,y,rx,ry){let a=new Path2D();a.ellipse(x,y,rx,ry,0,0,tau);return a}
const T='#14636e',darkT='#134851',belt='#a44b1a',hair='#211c15'
function smile(m){
 if(m==='smile'){line('M-26 -4C-16 8 7 12 22 0M-30 -1L-23 -7',2.8);return}
 if(m==='o'||m==='u'){e(0,1,m==='u'?5.8:4,m==='u'?9:6,B,2);e(-.4,4,2.9,2.2,U);return}
 if(m==='puff'){line('M-3 -6Q7 -3 1 2Q6 6 1 9',2.7);return}
 let k=m==='a'?1:m==='ee'?.5:m==='mid'?.67:m==='grin'?.94:.29
 at(0,0,0,m==='mid'?.82:1,k)
 let path=new Path2D('M-23 -12Q-5 0 19 3C10 27 -22 35 -23 -12Z')
 draw(path,B,0);p.save();p.clip(path);draw('M-23 -15L23 1L18 7Q-5 6 -23 -6Z',W,0)
 if(m==='ee'||m==='s')draw('M-22 3L20 15L14 25H-22Z',W,0)
 else e(-12,21,14,11,'#f8885e',0,.38)
 end();line(path,2.8);end()
 line("M-26 -7L-20 -13",2)
}
function eye(x,y,rx,ry,open,px,py,rot=0){
 at(x,y,rot)
 if(open<.15){draw(`M${-rx} 2q${rx} -16 ${2*rx} 1q${-rx} -8 ${-2*rx} -1Z`,K,2);end();return}
 let q=ry*open
 e(0,0,rx,q,'#ffecc7')
 p.save();p.clip(ellipse(0,0,rx,q));e(px*rx,py*ry,.39*rx,.51*ry,K,0,.08);end()
 line(`M${-rx} 2 C${-rx-1} ${-q*1.41} ${rx} ${-q*1.4} ${rx} 2`,2.7)
 end()}
function eyebrow(x,y,r,flip=1){
 at(x,y,r,flip,1);draw('M-19 5Q0 -24 17 2Q2 -11 -19 5Z',K,1.3);end()}
function hatPos(turn,drop,lag){
 return [mix(-22*turn,0,drop),mix(-85+lag,-13,drop),mix(-.455*turn+lag*.008,.012,drop)]
}
function cap(turn,drop,lag){
 let [x,y,a]=hatPos(turn,drop,lag)
 at(x,y,a,1+.066*drop,1+.075*drop)
 let shift=turn*21*(1-drop)
 draw('M-77 -21C-119 -35 -67 -87 -1 -89Q74 -94 90 -58Q101 -31 76 -23L61 -7L-65 -3Z',R,4.2)
 draw('M-77 -25Q-34 -44 75 -28L70 0Q-3 -3 -69 0Z',R,3)
 line('M-83 -32l6 6M-76 -34l6 6M66 -30l8 -10M72 -29l6 -8',1.5,'#8f3211')
 at(shift,0)
 e(1,-15,15,16,Y,3.1)
 let brim=interp('M-71 0Q-49 -3 65 0C82 3 68 23 31 26Q-47 31 -71 0Z','',turn)
 draw(brim,K,3.4)
 line('M-64 5Q-49 20 3 19C43 18 64 10 66 7',2.8,W)
 end();end()
}
function boyHead(turn,drop,lag,look,v,blink,mouth,lift=0){
 let t=turn,z=s=>interp(s,null,t)
 // head and ears under the cap
 draw('M-79 33Q-110 -31 -72 -72Q-31 -111 46 -88Q103 -82 80 19Q58 55 -12 66Q-42 71 -79 33Z',H,3.7)
 draw('M-79 12Q-98 -30 -118 -11Q-115 -26 -99 -29Q-112 -29 -122 -23Q-114 -47 -89 -40Q-86 -55 -69 -58Z',H,2)
 at(0,drop*22);draw('M37 -69Q81 -122 112 -84Q91 -92 79 -78Q123 -90 111 -42Q101 -65 79 -60Q101 -51 85 -21L62 -29Z',H,2);end()
 at(80-10*t,19+12*t,0,1-.35*t,1-.14*t)
 e(0,0,28,29,S,3.9);line('M-4 3Q2 -15 16 -6Q5 -10 6 4',2.2);end()
 draw(z('M-72|-62 19Q-75|-57 -66 -3|21 -70Q63|76 -74 72|79 -7Q72|76 31 60|68 45Q38|59 82 2|25 79Q-49|-8 79 -68|-31 44Q-74|-45 30 -72|-62 19'),S,4)
 draw(z('M-69|-66 26L-85|-77 -19Q-83 -73 4|26 -75Q-5|15 -48 -24|-38 -29Q-58|-24 -15 -49|-40 13Z'),H,0)
 draw(z('M-24|11 -71Q-16|26 -52 -27|7 -38Q7|44 -37 8|36 -63Q21|46 -59 16|45 -43Q42|70 -60 28|55 -79Z'),H,1)
 at(-78+14*t,19+7*t,-.16,1+.15*t,1+.12*t)
 draw('M14 -18C-5 -46 -42 -19 -27 11Q-11 42 16 21',S,4)
 line('M-14 -7Q-4 -14 6 -1Q-5 -10 -3 4',2.45);end()
 let bx=43*t
 if(drop<.89){
 let left=Array.isArray(blink)?blink[0]:blink, right=Array.isArray(blink)?blink[1]:blink
 eye(bx-27+4*t,-1,14,19,left,look,v,.06)
 eye(bx+27-7*t,0,14-3*t,18.5,right,look,v,.12)
 eyebrow(bx-28+4*t,-29-lift,-.13);eyebrow(bx+25-7*t,-29-lift,.26,-.85)
 }
 for(let j of [-1,1])for(let [xx,yy] of [[-7,2],[0,-5],[7,1],[-1,8]]){
 let X=bx+(j<0?-44+4*t:45-14*t)+xx*(j===1?1-.35*t:1)
 if(X<73)e(X,24+yy+2*drop,2.12,2.25,K)}
 at(bx+5*t,17+5*Math.max(0,drop))
 draw('M-8 -4C11 -17 18 12 -6 7',S,2.8);end()
 cap(t,drop,lag)
 at(bx-4*t,43,.10*t);smile(mouth);end()
}
function focusSide(p) {
  p.save()
  p.lineCap='round';p.lineJoin='round'
  function draw(d,c,w=0,k='#231811'){
    let a=typeof d==='string'?new Path2D(d):d
    if(c){p.fillStyle=c;p.fill(a)}
    if(w){p.strokeStyle=k;p.lineWidth=w;p.stroke(a)}
  }
  function line(d,w,k){draw(d,null,w,k)}
  function e(x,y,w,h,c,l){let a=new Path2D();a.ellipse(x,y,w,h,0,0,Math.PI*2);draw(a,c,l)}
  p.drawImage(src,400,310,33,45,429,312,33,45)
  let g=p.createLinearGradient(460,291,517,371)
  g.addColorStop(0,'#91411a');g.addColorStop(.45,'#b35e27');g.addColorStop(1,'#9b4c1f')
  draw('M458.4 293L519 280V380L458.4 382Z',g,2.4)
  line('M468 291L468 381M518 276L518 380',2.3)
  line('M460 295V379',1.35,'#d48a42')
  line('M471 306L512 298M470 312L497 308M481 319L513 313M472 331L510 325M474 368L508 365M473 374L501 372',.95,'#773317')
  draw("M456.5 281H461V277L469 276V293L456 294Z","#e89c28",1.85)
  e(463,287,1.8,2.5,'#ffce62',1.2)
  e(474,291,2.4,3,'#ffc840',1.4)
  p.translate(488,351);p.scale(.382,.382);p.translate(-487,-543)
  let a=.25,x=487,y=543
e(502,546,34,38,'#703617',5)
e(497,543,34,37,'#ce7722',4)
for(let t=0;t<21;t++){let r=t*.299+a;if(Math.cos(r)>.1)line('M'+(x+30*Math.cos(r))+' '+(y+36*Math.sin(r))+'h11',2)}
e(x,y,31,37,'#f6b13a',5)
p.save();p.translate(x,y);p.scale(.84,1);p.rotate(a*1.32)
line('M0 -30V-14',6);e(0,0,6,6,'#b96719',3);p.restore()
  p.restore()
}
function pig(x,y,a,s){
 at(x,y,a,s,1)
 draw('M-3 0Q-5 -94 -81 -77Q-44 -76 -38 -48Q-115 -95 -146 -35Q-105 -53 -76 -38Q-162 -42 -153 38Q-117 -4 -49 -2L0 14Z',H,2)
 end()}
function girlHead(f){
 const h=a=>key(f,a)
 let swing=h([[12,.03],[14,-.19],[16,.16],[19,-.03],[21,-.21],[23,.19],[27,-.08],[31,.083],[34,-.073],[38,.008],[43,-.17],[48,.05],[53,-.06]])
 pig(221,87,.09+swing,1);pig(465,182,.53-swing,-.79)
 draw('M177 242C155 118 265 4 377 63Q469 92 458 199Q443 305 308 323Z',H,5)
 draw('M208 245C175 164 113 233 156 270Q167 282 194 278Z',S,5)
 line("M160 242Q181 234 182 254",3.2)
 draw('M225 322C185 305 163 260 200 213Q223 158 249 135Q270 94 338 80Q388 75 417 136Q451 190 399 250Q420 241 438 265C477 327 401 357 369 316Q309 361 225 322Z',S,5.5)
 draw('M336 71Q274 92 321 161Q321 110 371 106Q329 126 340 159Q373 124 428 149L398 85Z',H,1.5)
 line('M384 291Q401 271 422 293Q404 282 399 302',3.3)
 e(221,87,19,10,Y,2.85,-.68);e(465,177,11.5,21,Y,2.9,-.12)
 let open=h([[12,.88],[14,1.14],[18,1],[22,.82],[23,.04],[24,.85],[29,1.09],[32,1.01],[34,.9],[37,1.03],[42,1.02],[45,.74],[49,1],[53,.9]])
 let px=h([[12,.12],[14,-.62],[18,-.71],[21,-.48],[25,-.52],[28,-.41],[33,-.58],[37,-.55],[42,-.59],[50,-.45],[53,-.33]])
 let py=h([[12,.04],[14,.21],[18,.03],[22,-.14],[25,-.11],[28,-.54],[29,-.51],[31,-.14],[33,-.11],[37,-.14],[40,-.23],[46,-.18],[53,-.34]])
 let brow=h([[12,5],[14,-13],[17,-7],[21,2],[25,-8],[29,-19],[33,-10],[37,-7],[43,2],[49,-7],[53,0]])
 for(let [x,y] of [[248,200],[344,223]]){
  at(x,y,.39,1.82)
  eye(0,0,14,18,open,px,py)
  end()}
 at(270,134+brow,.42,1.49);eyebrow(0,0,0);end()
 at(375,161+brow,.26,1.4);eyebrow(0,0,.16,-1);end()
 draw('M281 259Q258 251 278 234Q291 225 302 247Q286 231 278 240Q270 249 281 259Z',K,1.2)
 for(let [x,y] of [[214,244],[224,235],[228,251],[238,242],[338,270],[352,264],[347,285],[364,278]])e(x,y,3,3,K)
 let u=h([[12,1],[16,1],[18,.5],[19,0],[47,0]])
 if(u>.4)e(271,296,5+u,5+u*4,B,2,.2)
 else{at(276,285,.26,1.63,1.52);smile('smile');end()}
}
function girl(f,close=false){
 let h=a=>key(f,a)
 let scale=close?h([[12,.93],[18,1]]):h([[19,.415],[25,.42],[38,.42],[45,.46],[53,.47]])
 let r=h([[12,-.16],[14,.07],[18,-.07],[19,-.26],[22,-.14],[24,-.33],[29,-.21],[33,-.09],[38,.04],[45,-.11],[50,.025],[53,.12]])
 let dx=h([[12,0],[14,-11],[18,-9],[19,0],[22,10],[26,0],[31,-2],[38,-6],[45,0],[53,-11]])
 let dy=h([[12,3],[14,-11],[18,0],[21,-3],[23,8],[27,-4],[33,3],[38,1],[45,-6],[49,3],[53,-3]])
 let x=close?296: f<=38?437:405
 let y=close?344:f<=38?280:316
 at(x+dx,y+dy,0,scale);p.translate(-290,-340)
 draw("M201 421Q133 504 171 576L213 619L237 441M388 427Q452 519 384 591L344 546",S,6.5)
 draw("M130 465L179 372Q212 331 260 345L343 356Q374 362 386 385L428 454L378 483L361 478L362 559H189L203 482Z",W,7)
 line("M203 482L211 427M375 478L368 425",4.5)
 draw("M213 351Q237 344 245 358L271 459H335L321 351L350 359L366 463Q369 588 440 776H110Q227 517 229 444Z",R,6)
 draw("M236 351L250 325H317L331 355L329 411L287 387L258 419Z",W,5.5)
 e(240,488,21,22,Y,5.5);e(349,484,19,22,Y,5.5)
 draw('M271 285L255 351L287 387L304 361L321 287Z',S,5)
 at(286,327,r);p.translate(-286,-327);girlHead(f);end();end()
 if(f>=14&&f<=16){at(94,193,0,f===14?.85:1);for(let i=0;i<3;i++){at(0,0,i*.62-.45);draw('M-54 -4L-13 0L-54 5Z',K,1);end()}end()}
}
function sack(a){
 at(36,13,a)
 at(-104,158,-.11,1.46)
 draw("M-31 -1L28 -2L27 57Q25 70 -4 68Q-35 68 -34 56Z","#b05920",2.9)
 draw("M-22 1V-17L17 -22L20 5Z","#fff0ce",2.5);line('M-22 -17L-3 -4L17 -21',1.8)
 draw("M-33 -3H18L16 27Q10 36 -28 32Q-38 28 -33 -3Z","#c2611f",2.8)
 draw("M18 -5L30 -8V51Q28 62 15 65Z","#864015",2.45)
 e(-7,22,5.5,6,'#ffbc30',2.4);line("M-25 48Q-19 52 -11 50",1.4,'#823510');end()
 // Brown shoulder strap
 draw('M-93 171Q-24 64 -12 -15L10 -6Q-1 55 -77 181Q-93 193 -93 171Z',belt,3.7)
 e(-84,173,4,5,Y,2.1,.52)
 end()
}
function coat(){
 draw("M-44 152Q-69 152 -57 126L-54 57L-58 24Q-56 6 -19 -2L29 -2Q61 1 59 42L54 72L58 130Q63 155 43 156Z",Y,4.3)
 line("M-55 131l23 -23M23 146q18 -11 32 -9M53 89L45 53",2)
 draw("M-50 151L51 149L54 171H-52Z","#693618",4)
 draw("M10 144H39Q42 144 42 148V170L10 172Z","#f4a635",3.4)
 draw("M16 151H36V165H16Z",belt,2.5);line("M12 159H23",2.3)
 draw("M-31 -3L-21 -15L20 -14L33 -6L31 24L24 20L9 40L-7 20L-24 36Z",Y,3.9)
 draw("M-19 -63L-21 -11Q4 7 9 35Q13 11 23 -6L24 -56Z",S,3.6)
}
function fist(){
 draw('M-15 -8Q-30 -40 -3 -36Q17 -45 22 -27Q33 -23 28 -11Q36 3 21 12Q13 28 -12 20L-19 14',S,3.9)
 line("M23 -27Q8 -30 7 -17Q9 -10 16 -11M27 -12Q12 -13 12 -3Q14 4 21 2M21 12Q12 16 13 6",2.6)
 draw('M-18 7C-38 -7 -21 -37 -9 -23Q7 -10 -5 -4Q-12 -1 -16 -8',S,3.4)
}
function loose(){
 draw('M-15 -2Q-24 14 -18 35Q-12 51 -6 45Q4 54 9 43Q18 46 15 21Q25 34 29 25Q28 5 14 -3',S,3.7)
 line('M-6 45Q-12 37 -8 21M9 43Q2 36 6 21M15 21L14 13',2.15)
}
function relaxing(t){
 // Intermediate finger poses relative to wrist, thumb faces body.
 let d=interp('M-14 -1C-19|-16 -17|-13 -39|-32 -16|-18 -36|-28 -27|-26Q-32|-25 -39|-30 -13|-16 -26|-20C-17|-17 -39|-30 -31|-21 -57|-44 -21|-12 -61|-47Q-14|-7 -65|-48 -2|-6 -35|-31C-5|-7 -52|-41 0|-6 -74|-51 9|1 -69|-50Q15|6 -66|-50 10|4 -35|-32C18|4 -64|-47 35|12 -61|-50 29|12 -44|-41L21|11 -26|-27C42|12 -50|-40 53|19 -38|-42 44|19 -28|-33Q28|19 -13|-19 26|16 -6|-9Q24|15 9|2 13 13|5L12 14|6',null,t)
 draw(d,S,3.6)
}
function spread(){
 draw('M-14 -1C-19 -17 -39 -16 -36 -27Q-32 -39 -13 -26C-17 -39 -31 -57 -21 -61Q-14 -65 -2 -35C-5 -52 0 -74 9 -69Q15 -66 10 -35C18 -64 35 -61 29 -44L21 -26C42 -50 53 -38 44 -28Q28 -13 26 -6Q24 9 13 13L12 14',S,3.6)
}
function hand(x,y,r,what,flip=1){
 at(x,y,r,flip,1)
 if(what==='loose')loose()
 else if(typeof what==='number')relaxing(what)
 else if(what==='open')spread()
 else if(what==='grip'){
 draw("M-16 -14Q3 -45 17 -39Q53 -29 34 -11Q38 -4 30 4Q32 13 23 18Q23 34 4 27Q-6 27 -10 17L-17 17",S,3.8)
 line("M34 -11Q33 -18 16 -24M30 4Q29 -3 13 -11M23 18Q24 9 10 4M4 27L10 24",2.5)
 }
 else if(what==='curl'){
 draw('M-16 0Q-28 -17 -10 -38Q6 -60 15 -55Q23 -53 16 -40Q27 -38 26 -25Q31 -17 21 -10L15 0',S,3.6)
 line('M-9 -40Q9 -44 16 -40M-9 -32Q14 -35 10 -19M-13 -19Q9 -21 5 -10M17 -18Q26 -19 26 -25',2.4)
 }
 else if(what==='point'){
 draw("M-17 0Q-21 -21 -11 -43Q-9 -49 -3 -50L24 -74Q37 -82 39 -72Q41 -67 15 -43Q29 -43 28 -29Q38 -25 28 -11Q18 0 14 5",S,3.5)
 line("M-3 -50Q13 -48 17 -43M-4 -39Q24 -35 18 -20Q14 -12 9 -15M-10 -28Q12 -23 9 -11Q8 -4 0 -8M28 -29Q30 -21 23 -17",2.2)
 }
 else fist();end()
}
function arm(side,config){
 let [x,y,X,Z,r=0,type='fist',flip=1]=config, ax=side*39,ay=29
 let d=`M${ax} ${ay} L${x} ${y} L${X} ${Z}`
 line(d,40);line(d,32,S)
 let a=Math.atan2(ax-x,y-ay)
 at(ax,ay,a)
 draw("M-27 14Q-30 -24 0 -25Q29 -24 27 9L31 55Q5 45 -29 58Z",Y,4)
 draw("M-29 58Q-4 45 30 55Q-4 52 -29 61Z",K,1)
 line("M-24 22L-18 13",1.8)
 end()
 if(type==='point'||type==='grip'){
  let d2='M'+x+' '+y+' Q'+((x+X)*.5-5)+' '+((y+Z)*.5+6)+' '+X+' '+Z
  line(d2,39);line(d2,31,S)
 }
 hand(X,Z,r,type,flip)
 if(type==='point'||type==='grip'){
 let rr=Math.atan2(X-x,y-Z)
 at(X,Z,rr)
 draw('M-15.4 16L-15.4 -2Q0 -12 15.4 -4L15.4 13Z',S,0)
 end()
 }
}
function neck(x,y,r,s,face,near,far,sa=0){
 at(x,y,r,s)
 arm(1,far);coat();sack(sa)
 let [xx,yy,tilt,...opts]=face
 at(xx,yy,tilt,s===.91?.865:1);boyHead(...opts);end()
 arm(-1,near)
 end()
}
function boot(x,y,r){
 at(x,y,r)
 draw("M-19 -4Q-26 8 -22 21L-21 32Q24 41 56 32Q62 30 58 18Q54 1 28 1Q22 -17 12 -11Q-1 2 -20 -4Z","#a8541d",3.8)
 draw("M-22 22Q29 31 58 21L59 31Q25 43 -22 33Z","#783815",3)
 line("M15 4Q20 -3 30 2M20 8Q24 3 35 5M25 13Q32 7 40 9",2.2)
 end()
}
function leg(x,y,v,rear=false){
 let [kx,ky,X,Z,r]=v
 let a=Math.atan2(x-kx,ky-y),b=Math.atan2(kx-X,Z-ky)
 let d='M'+x+' '+y+' L'+kx+' '+ky+'Q'+((kx+X)*.5-6*cos(b))+' '+((ky+Z)*.5-6*sin(b))+' '+X+' '+Z
 line(d,42);line(d,34,S)
 at(kx,ky,b)
 line("M-2 2Q3 9 10 3",1.9)
 end()
 at(X,Z,b)
 draw("M-16 10L-20 -45Q-28 -57 -17 -57L14 -57Q23 -55 16 -45L16 9Z",W,3.8)
 end();boot(X,Z,r)
}
// A single cut of cloth. The belt drives the waist, thigh direction drives
// each hem. No separate overlapping shorts layers or outline at the hip.
function stride(x,y,r,rear,front){
 const l=[x-26,y+33],h=[x+23,y+33]
 leg(...l,rear,true);leg(...h,front)
 const polar=(o,u,v,a)=>[o[0]+u*cos(a)-v*sin(a),o[1]+u*sin(a)+v*cos(a)]
 const angle=(o,k)=>Math.atan2(o[0]-k[0],k[1]-o[1])

 const a=angle(l,rear),b=angle(h,front)
 let wide=Math.max(0,Math.min(1,(a-b-.03)*.97))
 let left=polar([x,y],-44,2,r), right=polar([x,y],44,2,r)
 let outerL=polar(l,-34,76,a),innerL=polar(l,33,79,a)
 let outerR=polar(h,36,76,b),innerR=polar(h,-33,81,b)
 let crotch=[x+(innerR[0]+innerL[0]-2*x)*.28,y+78-wide*6]
 const centre=(innerR[0]+innerL[0])/2
 innerL[0]=Math.min(innerL[0],centre-2)
 innerR[0]=Math.max(innerR[0],centre+2)
 let leftBulge=polar([x,y],-55,32,r),rightBulge=polar([x,y],58,34,r)
 let leftGuide=polar(l,-38,36,a),rightGuide=polar(h,38,33,b)
 rightGuide[1]-=wide*6;rightBulge[1]-=wide*17
 leftGuide[0]-=3
 const fl=polar(l,-3,73,a),fr=polar(h,2,74,b)
 const d='M'+left+'L'+right+'C'+rightBulge+' '+rightGuide+' '+outerR+'Q'+fr+' '+innerR+'L'+crotch+'L'+innerL+'Q'+fl+' '+outerL+'C'+leftGuide+' '+leftBulge+' '+left+'Z'
 draw(d,T,4.1)
 p.save();cl(d)
 let fold=polar(crotch,2,-5,r)
 draw('M'+outerL+'Q'+polar(l,8,57,a)+' '+fold+'L'+crotch+'L'+innerL+'Q'+fl+' '+outerL,darkT,0)
 line('M'+crotch+'Q'+polar(crotch,1,-10,r)+' '+polar(crotch,8,-22,r),2.9)
 line('M'+polar(crotch,3,-13,r)+'L'+polar(crotch,14,-20,r),1.7)
 if(wide>.3)line('M'+polar(h,21,53,b)+'L'+polar(h,16,31,b),1.8)
 end();line(d,4.1)
}
function puff(x,y,t,r=0){
 if(t<=0)return
 at(x,y,r,t)
 draw("M86 -3Q72 -17 57 -14Q62 -31 36 -30Q48 -62 25 -59C22 -86 -18 -78 -17 -54Q-42 -39 -26 -19Q-23 2 7 -5Q17 3 32 -4Q53 3 86 -3Z",W,3.1,'#51321a')
 line("M25 -59q-8 -1 -12 8M-17 -54q0 4 3 8M-26 -19q7 -1 9 -7",1.9,'#a76e43');end()
}
const pan=createCanvas(4320,1080).getContext('2d')
const surf=createCanvas(291,311)
{
 const seaLayer=surf.getContext('2d')
 seaLayer.drawImage(src,664,409,291,311,0,0,291,311)
 const fade=seaLayer.createLinearGradient(0,0,291,0)
 fade.addColorStop(0,'#0000');fade.addColorStop(.20,'#000')
 fade.addColorStop(.87,'#000');fade.addColorStop(1,'#0000')
 seaLayer.globalCompositeOperation='destination-in'
 seaLayer.fillStyle=fade;seaLayer.fillRect(0,0,291,311)
 seaLayer.globalCompositeOperation='destination-out'
 seaLayer.fillStyle='#000'
 seaLayer.fill(new Path2D('M291 112L250 308H291Z'))
}
function start(f){
 at(-4*584/1016,-3*584/1016,0,584/1016)
 p.drawImage(src,0,0)
 p.drawImage(src,231,768+80,143,158,231,80,208,158)
 p.drawImage(src,193,768+238,177,177,193,238,261,177)
 // One continuous water layer between the post office and tripod.
 p.drawImage(surf,153,409)
 focusSide(p)
 for(let j=0;j<9;j++){let u=660+j*46%282+f*.9,v=513-j*37%122+sin(j+f*.4)*2;line("M"+u+" "+v+"q8 -1 18 -4q4 4 15 3",2.1,"#ffedc3a8")}
 p.save();cl("M440 505L468 501L423 710H405V640Z");p.drawImage(src,0,0);end()
 // build momentum before accelerating; screen coordinates in the pier plate
 let j=Math.max(0,f-4)
 const [x,y,r,hy,lag,bag]=[
 [322,407,0,-78,6,0],
 [322,407,0,-78,6,0],
 [319,407,-.012,-79,6,-.008],
 [313,407,-.032,-81,7,-.027],
 [306,409,-.026,-81,6,-.055],
 [305,411,.043,-80,4,-.077],
 [321,413,.161,-79,0,-.067],
 [349,413,.319,-78,-4,-.091],
 [396,409,.463,-78,-6,-.112],
 [465,403,.535,-78,-6,-.085],
 [566,391,.586,-78,-3,-.032],
 [708,374,.60,-78,2,.012]][j]
 let rear=[
 [284,543,269,672,0],[284,543,269,672,0],[283,543,269,672,0],
 [281,543,269,672,0],[282,544,269,672,0],[289,545,269,672,0],
 [299,546,269,672,0],[312,545,270,671,.025],[334,540,279,657,.31],
 [368,521,312,640,.86],[428,498,331,586,1.29],[569,471,452,527,1.5]][j]
 let front=[
 [351,543,346,671,0],[351,543,346,671,0],[351,543,346,671,0],
 [354,541,348,668,.07],[361,538,354,660,.235],[367,535,355,651,.43],
 [381,531,343,638,.64],[414,524,350,623,.83],[498,495,420,600,.88],
 [592,448,554,572,.32],[691,439,731,562,-.46],[838,459,922,561,-.17]][j]
 let near=[
 [-88,112,-103,178,.13,'loose'],[-88,112,-103,178,.13,'loose'],
 [-85,114,-93,177,.06,'loose'],[-76,116,-55,176,-.32,'loose'],
 [-65,116,-6,142,1.96,'curl'],[-55,113,18,102,1.29],
 [-92,109,-29,154,2.19],[-124,81,-127,157,3.16],
 [-131,55,-155,136,3.34],[-133,38,-151,119,3.26],
 [-131,37,-132,122,3.12],[-123,60,-111,143,3.05]][j]
 let far=[
 [59,112,101,94,4.24,'loose',-1],[59,112,101,94,4.24,'loose',-1],
 [51,113,94,102,4.43,'loose',-1],[39,114,78,116,4.83,'loose',-1],
 [23,114,60,129,1.96,'curl'],[2,105,16,133,2.42],
 [49,119,106,107,1.28],[76,112,126,68,.71],
 [96,103,124,37,.34],[108,97,114,25,.14],[112,94,127,15,.18],[111,97,121,23,.2]][j]
 let shadow=j>8?.64:1
 e(x+12,706,98,5,j>8?"#6b421e39":"#6b421e55")
 for(let i=0;i<6;i++){let h=x-108+i*11;e(h,707-2*(i%4),23*shadow,1.1,"#35201088",0,-.08)}
 puff(249-(j-8)*13,701,[0,0,0,0,0,0,0,0,.28,.65,1,1.12][j])
 if(j>=9){puff(309,704,(j-8)*.14)
 for(let i=0;i<3;i++){let k=j-9; e(226-i*28-k*16,650-i*17-k*12+3*k*k,3+i,2+i,W,1.65)}}
 if(j>=9)for(let i=0;i<3;i++){at(x-32-22*i,190+17*i,-.15,.5+(j-9)*.22);draw('M-140 2Q-101 -9 -5 1Q-53 -1 -140 2Z',K,1);end()}
 stride(x,y,r,rear,front)
 let h=.91*159
 neck(x+h*sin(r),y-h*cos(r),r,.91,[8+26*r,hy,-.59*r,1,0,lag,.65,j==0?.31:.05,[1,1,1.04,1,.96,.86,.87,.95,1,1,1,1][j],j<7?'smile':'grin'],near,far,bag)
 end()
 if(f==15)pan.drawImage(C,0,0)
}
function whirl(n){
 if(n===8){
 pan.drawImage(src,702,3,46,762,1440,0,1440,1080)
 at(0,0,0,1440/584);sea(12);girl(12,true);end()
 pan.drawImage(C,2880,0)}
 let i=n-8,q=pan
// Integrate horizontal camera exposure from left to right over four frames.
const data=q.getImageData(0,0,4320,1080).data, out=p.createImageData(1440,1080), buf=out.data, sum=new Int32Array(4321)
const keys=[[174,174],[1010,638],[1940,634],[2680,200]]
const [x0,b]=keys[i]
for(let y=0;y<1080;y++){
for(let k=0;k<3;k++){
let s=4*y*4320+k
for(let x=0;x<4320;x++)sum[x+1]=sum[x]+data[s+x*4]
for(let x=0;x<1440;x++){
let j=x0+x;buf[4*(y*1440+x)+k]=(sum[j+b]-sum[j-b])/(b*2)
}}
for(let x=0;x<1440;x++)buf[4*(y*1440+x)+3]=255
}
p.putImageData(out,0,0)
for(let j=0;j<22;j++){
let x=((j*631-i*470+4510)%2160)-360,y=(j*397+91)%1030, d=140+j%6*83
p.fillStyle=j%4?'#fff2c7':'#402c1c';p.globalAlpha=[.34,.83,.75,.24][i]*(.35+j%4*.16)
p.beginPath();p.moveTo(x-d,y);p.lineTo(x,y-1-j%5);p.lineTo(x+d*.3,y);p.lineTo(x-36,y+1);p.fill()
}
p.globalAlpha=1
}
function act(f){
 if(f<25){
 let i=f-19
 let [x,y,r]=[[-129,354,.68],[8,353,.64],[107,338,.52],[180,350,.12],[225,360,-.26],[224,363,-.23]][i]
 let s=.854
 let near=[[-115,43,-133,127,3.1],[-133,38,-138,125,3.17],[-144,45,-151,137,3.25],[-136,73,-174,138,-2.3,'open'],[-110,97,-176,139,-2.16,'open'],[-105,95,-162,152,-2.1,'open'],[-96,105,-128,185,-2.48,'open']][i]
 let far=[[118,92,125,20,.09],[113,96,125,16,.16],[103,110,125,27,.35],[100,108,156,76,.85,'open',-1],[91,111,97,191,2.19,'open',-1],[78,115,93,192,2.16,'open',-1],[73,113,79,197,2.46,'open',-1]][i]
 let turn=[1,1,1,.9,.78,.61,.26][i]
 at(x,y,0,s)
 stride(0,0,r,[-91+i*8,151,-140,271,.61],[140-i*10,85+10*i,160,231,0])
 end()
 if(i<3){
 for(let j=0;j<3;j++) {at(x-58+j*10,123+13*j,-.13,.6);draw('M-114 0Q-49 -10 0 1Q-52 -3 -114 0Z',K,1);end()}}
 if(i==4||i==5){
 at(95,214,-.18*(i-4));line('M-35 -11Q-18 -14 -7 0M-40 9Q-19 7 -12 14',3);end()}
 neck(x+159*s*sin(r),y-159*s*cos(r),r,s,[12+r*14,-81,-.51*r,turn,0,[-5,-3,0,9,14,3,12][i],.59,.27,[1,1,1,.48,.99,1.14,.94][i],i<=2?'grin':'puff',i>3?4:0],near,far,[-.05,-.03,.08,.12,-.12,-.28,-.24][i])
 girl(f)
 }else if(f<=38){
  // Same two-shot throughout the deceleration, the slide and its aftermath.
  // Left/right hand angles in radians. Hips stay planted once the weight settles.
  let j=f-25, s=.854
  const [x,y,r,ox,oy,a,turn,drop,lag,gaze,vy,eyes,swing]=[
    [212,361,-.140,10,-81,.062,.415,.028,6,.52,.14,1.09,-.285],
    [204,359,-.062,8,-82,.041,.251,.025,6,.29,.05,1.10,-.233],
    [199,358,-.017,5,-83,.022,.138,.032,7,.10,-.17,1.09,-.15],
    [197,356,.008,3,-84,.013,.071,.195,3,.01,-.54,1.14,-.064],
    [196,355,.019,2,-83,.037,.045,.555,0,0,-.55,1.04,.012],
    [196,357,.021,1,-78,.070,.035,1.035,0,0,0,0,.059],
    [196,354,.019,1,-82,.008,.035,.913,0,0,0,0,.069],
    [196,352,.016,1,-84,-.012,.035,1.003,0,0,0,0,.052],
    [196,352,.014,1,-84,0,.035,1,0,0,0,0,.021],
    [196,352,.013,1,-84,0,.035,1,0,0,0,0,-.002],
    [196,352,.013,1,-84,0,.035,1,0,0,0,0,-.011],
    [196,352,.013,1,-84,0,.035,1,0,0,0,0,-.008],
    [196,352,.013,1,-84,-.005,.035,1,0,0,0,0,.001],
    [196,352,.013,1,-84,-.032,.035,1,0,0,0,0,.008]
  ][j]
  let near=[
    [-99,102,-142,170,-2.31,'open'],[-93,108,-122,184,-2.54,'open'],[-86,111,-105,193,-2.74,'open'],[-79,114,-93,199,-2.93,'open'],
    [-73,116,-80,202,-3.06,'open'],[-68,117,-72,204,-3.12,'open'],[-66,117,-69,205,.02,'loose'],[-67,117,-70,204,.03,'loose'],
    [-69,117,-75,204,.05,'loose'],[-71,117,-79,204,.1,'loose'],[-72,117,-81,204,.13,'loose'],[-84,111,-134,178,.85,'loose'],
    [-96,100,-162,97,-1.64,'curl'],[-106,88,-139,25,-.46,'point']
  ][j]
  let far=[
    [75,114,88,195,2.34,'open',-1],[72,115,80,199,2.61,'open',-1],[70,116,73,202,2.79,'open',-1],[67,117,68,204,2.94,'open',-1],
    [66,117,66,205,3.05,'open',-1],[67,117,69,205,3.10,'open',-1],[69,117,74,204,-.06,'loose',-1],[71,117,79,203,-.09,'loose',-1]
  ][Math.min(j,7)]
  if(j>=1&&j<6){
    near[5]=[0,.10,.31,.57,.8,1][j]
    far[5]=[0,.12,.34,.6,.85,1][j]
  }
  at(x,y,0,s)
  stride(0,0,r,[-43+Math.min(j,4)*2,151,-118,271,.61],[82-Math.min(j,5)*6,147+Math.min(j,5)*2,130,263,0])
  end()
  let mouth=j<5?'puff':j<12?'o':'smile'
  neck(x+159*s*sin(r),y-159*s*cos(r),r,s,[ox,oy,a,turn,drop,lag,gaze,vy,eyes,mouth,5],near,far,swing)
  if(j===4||j===5){at(311,110+(j-4)*21,.10,.75);line('M-14 -65Q1 -41 -3 -18M5 -56Q14 -40 12 -29',2.5);end()}
  girl(f)
 }else if(f<=44) visor(f-6)
 else speak(f-6)
}
function pointTo(x,y,a,t,drop,lag,r){
 let [cx,cy,b]=hatPos(t,drop,lag)
 let l=-49+t*21*(1-drop),m=14
 let u=cx+l*cos(b)-m*sin(b),v=cy+l*sin(b)+m*cos(b)
 return [x+u*cos(a)-v*sin(a)-38*cos(r)-74*sin(r),y+u*sin(a)+v*cos(a)-38*sin(r)+74*cos(r)]
}
function visor(f){
 let i=f-33
 let t=[.06,.13,.31,.45,.6,.68][i],drop=[1,1,.66,.23,-.04,0][i],lag=0
 let tilt=[-.035,-.046,.005,.11,.18,.15][i]
 let r=[.07,.12,.14,.073,.047,.05][i]
 let [x,y]=pointTo(0,-84,tilt,t,drop,lag,r)
 if(!i){x-=26;y+=25}
 let elbow=[[-113,75],[-124,60],[-127,38],[-134,28],[-134,23],[-130,29]][i]
 neck(267,334,0,1.43,[0,-84,tilt,t,drop,lag,-.4,.14,i<3?0:i==5?[.35,1]:[0,1], 'smile',6],[...elbow,x,y,r,'point'],[73,114,85,195,0,'loose'],0)
 if(i===2||i===3){at(111,88-(i-2)*23);line("M-6 -21Q-19 -5 -12 20M-23 -12Q-31 1 -24 16",3);end()}
}
function speak(f){
 let i=f-39
 let r=[.11,.087,.05,.115,.17,.137,.09,.07,.08][i],t=[.69,.72,.72,.7,.68,.72,.74,.74,.74][i]
 let mouth=['u','ee','smile','a','a','s','mid','smile','smile'][i]
 let bob=[0,-2,-2,3,6,4,2,-1,-1][i]
 let near=[[-121,47,-105,-39,.09,'point'],[-112,103,-54,64,.33],[-100,115,-22,111,.14,'grip']][Math.min(i,2)]
 at(177,389,0,.88);stride(0,0,0,[-48,150,-66,290,0],[55,151,64,279,0]);end()
 neck(177,249,.003,.88,[5,-80+bob,r,t,0,2-bob*.45,.64,.47,i==0?.84:1,mouth,i<2?1:5-bob*.25],near,[77,117,91,194,.2,'loose'],0)
 girl(f+6)
}
for(let n=0;n<62;n++){
let f=n-8
p.save();p.lineJoin='round';p.lineCap='round';p.scale(1440/584,1440/584)
sea(Math.max(0,f))
if(f<8)start(n)
if(f>=12&&f<19)girl(f,true)
if(f>=19)act(f)
end();if(f>=8&&f<12)whirl(f);paper()
if(!process.stdout.write(C.data()))await once(process.stdout,'drain')
}
})()
