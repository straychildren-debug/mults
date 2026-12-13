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
let capRoll=0
function hatPos(turn,drop,lag){
 return [mix(-22*turn,0,drop),mix(-85+lag,-13,drop),mix(capRoll-.455*turn+lag*.008,.012,drop)]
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
 const jaw=mouth==='a'?4:mouth==='mid'?2:0
 let t=turn,z=s=>interp(s,null,t)
 // head and ears under the cap
 draw('M-79 33Q-110 -31 -72 -72Q-31 -111 46 -88Q103 -82 80 19Q58 55 -12 66Q-42 71 -79 33Z',H,3.7)
 draw('M-79 12Q-98 -30 -118 -11Q-115 -26 -99 -29Q-112 -29 -122 -23Q-114 -47 -89 -40Q-86 -55 -69 -58Z',H,2)
 at(0,drop*22);draw('M37 -69Q81 -122 112 -84Q91 -92 79 -78Q123 -90 111 -42Q101 -65 79 -60Q101 -51 85 -21L62 -29Z',H,2);end()
 at(80-10*t,19+12*t,0,1-.35*t,1-.14*t)
 e(0,0,28,29,S,3.9);line('M-4 3Q2 -15 16 -6Q5 -10 6 4',2.2);end()
 draw(z(`M-72|-62 19Q-75|-57 -66 -3|21 -70Q63|76 -74 72|79 -7Q72|76 31 60|68 45Q38|59 82 2|25 ${79+jaw}Q-49|-8 ${79+jaw} -68|-31 44Q-74|-45 30 -72|-62 19`),S,4)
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
 at(bx-4*t,43+jaw*.47,.10*t);smile(mouth);end()
}
function pig(x,y,a,s){
 at(x,y,a,s,1)
 draw('M-3 0Q-5 -94 -81 -77Q-44 -76 -38 -48Q-115 -95 -146 -35Q-105 -53 -76 -38Q-162 -42 -153 38Q-117 -4 -49 -2L0 14Z',H,2)
 end()}
function girlHead(f){
 const h=a=>key(f,a)
 let swing=h([[0,-.06],[3,-.04],[6,.09],[8,-.085],[11,-.012],[14,-.022],[17,.04],[19,-.089],[22,.01]])
 pig(221,87,.09+swing,h([[0,1],[5,.864],[14,.87],[20,.942]]));pig(465,182,.53-swing,-.79)
 draw('M177 242C155 118 265 4 377 63Q469 92 458 199Q443 305 308 323Z',H,5)
 draw('M208 245C175 164 113 233 156 270Q167 282 194 278Z',S,5)
 line("M160 242Q181 234 182 254",3.2)
 draw('M225 322C185 305 163 260 200 213Q223 158 249 135Q270 94 338 80Q388 75 417 136Q451 190 399 250Q420 241 438 265C477 327 401 357 369 316Q309 361 225 322Z',S,5.5)
 draw('M336 71Q274 92 321 161Q321 110 371 106Q329 126 340 159Q373 124 428 149L398 85Z',H,1.5)
 line('M384 291Q401 271 422 293Q404 282 399 302',3.3)
 e(221,87,19,10,Y,2.85,-.68);e(465,177,11.5,21,Y,2.9,-.12)
 let open=h([[0,.9],[2,1],[4,.05],[5,.64],[6,1.04],[9,.91],[13,.92],[16,1.05],[19,1.17],[22,1.13]])
 let px=h([[0,-.33],[1,-.35],[3,-.08],[6,.095],[12,.08],[14,.43],[15,.56],[17,.01],[19,-.3],[21,-.56]])
 let py=h([[0,-.34],[1,-.34],[4,0],[6,.12],[12,.12],[15,-.32],[17,-.51],[21,-.51]])
 let brow=h([[0,0],[4,3],[7,-6],[12,-3],[15,-10],[19,-23],[21,-21]])
 for(let [x,y] of [[248,200],[344,223]]){
  at(x,y,.39,1.82)
  eye(0,0,14,18,open,px,py)
  end()}
 at(270,134+brow,.42,1.49);eyebrow(0,0,0);end()
 at(375,161+brow,.26,1.4);eyebrow(0,0,.16,-1);end()
 draw('M281 259Q258 251 278 234Q291 225 302 247Q286 231 278 240Q270 249 281 259Z',K,1.2)
 for(let [x,y] of [[214,244],[224,235],[228,251],[238,242],[338,270],[352,264],[347,285],[364,278]])e(x,y,3,3,K)
 let surprise=h([[0,0],[14,0],[17,.36],[20,1],[22,1]])
 at(276,285,.26,1.63,1.52)
 if(f<=16){
   let g=h([[0,0],[4,0],[7,.42],[9,1],[15,1],[16,0]])
   if(g<.28)smile('smile')
   else{
     let path=new Path2D('M-26 -5Q-2 12 25 -4Q2 '+(16+g*11)+' -26 -5Z')
     draw(path,W,2.4);line('M-29 -2L-24 -7M22 -6L27 -3',2)
   }
 }else if(f===17)line('M-13 0Q-2 6 12 1',2.8)
 else {e(0,3,3.7*surprise,6*surprise,B,1.8);e(-.5,6,1.9,1.2,U)}
 end()
}
function girl(f,close=false){
 let h=a=>key(f,a)
 let scale=.47
 let r=h([[0,.12],[2,.13],[5,-.21],[7,-.315],[10,-.256],[14,-.26],[17,-.2],[20,-.12],[22,-.07]])
 let dx=h([[0,-11],[3,-6],[6,5],[9,6],[15,6],[19,1],[22,-1]])
 let dy=h([[0,-3],[2,-2],[4,5],[7,-7],[10,-4],[13,-4],[16,-6],[19,-10],[22,-8]])
 let x=405,y=316
 at(x+dx,y+dy,0,scale);p.translate(-290,-340)
 draw("M201 421Q133 504 171 576L213 619L237 441M388 427Q452 519 384 591L344 546",S,6.5)
 draw("M130 465L179 372Q212 331 260 345L343 356Q374 362 386 385L428 454L378 483L361 478L362 559H189L203 482Z",W,7)
 line("M203 482L211 427M375 478L368 425",4.5)
 draw("M213 351Q237 344 245 358L271 459H335L321 351L350 359L366 463Q369 588 440 776H110Q227 517 229 444Z",R,6)
 draw("M236 351L250 325H317L331 355L329 411L287 387L258 419Z",W,5.5)
 e(240,488,21,22,Y,5.5);e(349,484,19,22,Y,5.5)
 draw('M271 285L255 351L287 387L304 361L321 287Z',S,5)
 at(286,327,r);p.translate(-286,-327);girlHead(f);end();end()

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
// Origin at the centre of the thorax. The body and wings have different rhythms.
function bee(f,x,y,scale,a,perch){
 at(x,y,a,scale)
 const t=f-29
 function wing(x,y,ix){
  const phase=[.15,.96,.36,.82,.06,.7,.21,.89,.07,.81][(f+ix*3)%10]
  const beat=phase*(1-perch)
  function cell(angle,alpha){
   at(x,y,angle,ix?.86:1,ix?.83:1)
   p.globalAlpha=alpha
   draw("M0 2C-14 -14 -25 -57 -6 -65C14 -75 23 -48 14 -24Q9 -8 0 2Z","#fff0cf",3.2)
   line('M0 -4Q7 -22 4 -41M6 -27L-4 -38',1.25,"#cf9953")
   line("M-10 -47Q-9 -55 -3 -57",2.6,"#fffef7")
   end()
  }
  if(perch<.84)cell((ix?.03:.7)+(.72-beat)*.87,.23*(1-perch))
  cell((ix?.04:.76)+beat*.96+(ix?-.05:.06)*sin(t*1.9),.97)
 }
 wing(0,-19,1);wing(10,-17,0)
 const d=f<29?sin(1.98*f)*3:0
 // Feet gradually reach forward for landing.
 for(let k=0;k<2;k++) {
  let off=k*27-17, toe=21+perch*7
  line('M'+off+' 11q-7 5 '+(-2-k*4+d)+' '+(toe-11),3.2)
  e(off-5-k*4+d,toe,5.2,2.3,K)
 }
 at(7,0,.14-.12*perch+.08*sin(f*1.6)*(1-perch))
 draw('M33 -6L49 -2L34 4Z',K,2)
 let shell="M-26 -12C-12 -35 34 -28 39 -3C42 17 7 29 -20 12Z"
 draw(shell,Y,3.8)
 p.save();cl(shell)
 draw("M-20 -27Q0 -4 -18 21L-6 25Q13 3 -5 -28ZM4 -30Q24 -8 9 26L22 24Q38 -6 18 -31Z",K,0)
 end();end()
 line("M21 14Q17 20 23 25L19 26",3.2)
 let tilt=key(f,[[14,.03],[22,.04],[26,-.15],[29,-.05],[32,.1],[36,-.08],[39,-.035]])
 at(-19,-5,tilt)
 let h=3.5*sin(f*1.45)*(perch?.5:1)
 line('M-10 -15Q-13 -29 -22 '+(-33+h)+'M5 -18Q6 -34 12 '+(-35-h),2.7)
 e(-23,-33+h,4,4,Y,2.7);e(13,-36-h,4,4,Y,2.7)
 e(0,0,22,22,Y,3.6)
 let bl=f===32
 for(let X of [-12,2]){
 if(bl){line('M'+(X-4)+' -3q4 -5 8 0',2.3)}
 else{
 e(X,-5,5.4,8.3,W,1.7)
 e(X+(f<34?-1.8:1.3),-4,2.85,5,K)
 e(X-1,-6.5,1.1,1.7,'#fff')
 }}
 e(11,6,4.1,2.3,'#f58d3b');e(-17,5,2.6,2,'#f58d3b')
 line("M-12 8Q-6 16 4 8M3 7L6 9",2.1)
 end()
 for(let k=0;k<2;k++){
 let off=-23+20*k, y1=21+perch*7
 line('M'+off+' 14q-3 4 -4 '+(y1-14),3.1)
 e(off-6,y1,4.9,2.4,K)
 }
 end()
}
function take(f){
 let h=a=>key(f,a)
 let bodyAngle=h([[0,.003],[2,.023],[5,.035],[7,.011],[10,.012],[13,.012],[16,.036],[19,.026],[22,.01],[31,.01],[36,.01],[39,.01]])
 let turn=h([[0,.74],[1,.72],[4,.18],[6,.073],[9,.119],[13,.119],[16,.088],[19,.11],[26,.11],[35,.11],[39,.19]])
 let tilt=h([[0,.08],[1,.09],[4,-.06],[7,.032],[12,.033],[15,.022],[18,.065],[21,.048],[26,.04],[30,.045],[35,.044],[39,.085]])
 let bob=h([[0,-1],[2,-3],[4,3],[7,-3],[10,-1],[13,-1],[15,-4],[17,2],[20,-1],[26,-1],[29,1.4],[31,-1],[35,-1],[39,-3]])
 let lag=h([[0,2.45],[2,5],[4,-3],[6,3],[9,1],[13,1],[16,-2],[19,2],[23,1],[28,1],[29,2.7],[31,.2],[34,1],[39,.4]])
 let look=h([[0,.64],[1,.35],[3,-.12],[5,-.03],[13,-.03],[17,-.06],[27,-.04],[34,-.04],[36,.58],[39,.65]])
 let py=h([[0,.47],[1,.24],[4,.1],[8,.13],[16,.13],[26,.135],[34,.14],[37,.32],[39,.41]])
 let open=h([[0,1],[1,.93],[2,.03],[3,.7],[4,1.03],[6,.99],[12,1],[15,.91],[17,1.02],[19,1],[28,1],[30,.83],[31,1],[34,1],[37,1.12],[39,1.07]])
 let brow=h([[0,5.25],[3,1],[5,5],[9,3],[14,3],[17,7],[21,3],[26,3],[33,3],[37,9],[39,7]])
 let mouth=({3:'mid',4:'a',5:'s',6:'s',14:'s',15:'ee',16:'mid',17:'a',18:'a',19:'smile'})[f]||'smile'
 let headX=h([[0,5],[5,1],[10,1],[17,2],[24,1],[37,1],[39,2]])
 let arm=h([[0,0],[4,-3],[7,-6],[11,-3],[14,-3],[17,-5],[21,-3],[39,-3]])
 capRoll=h([[0,0],[4,-.16],[7,-.123],[14,-.12],[17,-.136],[22,-.122],[29,-.115],[36,-.12],[39,-.12]])
 let params=[headX,-80+bob,tilt,turn,0,lag,look,py,open,mouth,brow]
 if(f<22){
  // Continue the exact camera and character positions from the previous scene.
  let z=h([[0,1],[21,1.104]])
  at(290,33,0,z);p.translate(-290,-33)
  sea(53+f)
  at(177,389,0,.88);stride(0,0,0,[-48,150,-66,290,0],[55,151,64,279,0]);end()
  neck(177+140*(sin(bodyAngle)-sin(.003)),249,bodyAngle,.88,params,[-100,115+arm*.65,-22-arm*.48,111+arm,.14+arm*.009,'grip'],[77,117,91,194,.2,'loose'],0)
  girl(f)
  if(f>=14){
   let [x,y,r]=[[610,113,-.24],[537,102,.17],[474,95,-.1],[413,111,-.18],[363,101,.28],[333,75,.44],[305,60,.23],[280,59,-.12]][f-14]
   bee(f,x,y,.262,r,0)
  }
  end()
 }else{
  // The brim, crown and landing all use the same moving local coordinates.
  at(-97,-3,0,1.42);sea(53+f);end()
  let z=h([[22,1.36],[29,1.46],[34,1.49],[39,1.49]])
  let x=h([[22,209],[28,261],[35,273],[39,272]])
  let y=h([[22,391],[28,398],[33,395],[39,386]])+bob*.83
  at(x,y,tilt,z)
  boyHead(...params.slice(3))
  let [cx,cy,ca]=hatPos(turn,0,lag)
  at(cx,cy,ca)
  let [u,v,a,sit]=[
   [110,-117,-.27,0],[95,-112,-.14,0],[82,-115,.09,0],[73,-125,.27,0],
   [64,-131,.04,0],[49,-130,-.2,.15],[34,-120,-.26,.54],[28,-102,.018,1],
   [27,-106,.07,1],[27,-105,.07,1],[27,-105,.07,1],[27,-105,.07,1]
  ][Math.min(f-22,11)]
  let sc=.582
  if(f>=29){v=-89.7+.0016*u*u-28*sc;if(f===29){v+=.48;a=.08}}
  if(f>=28){
   at(u,-89.7+.0016*u*u,.075)
   e(-1,0,f==28?7:12,1.8,'#802915a8');end()
  }
  bee(f,u,v,sc,a,sit)
  end();end()
 }
}
for(let f=0;f<40;f++){
 at(0,0,0,1440/584);p.lineJoin='round';p.lineCap='round'
 take(f)
 end();paper()
 if(!process.stdout.write(C.data()))await once(process.stdout,'drain')
}
})()
