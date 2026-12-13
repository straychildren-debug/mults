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
 if(kind===2 && b-r>40 && b>110)m=0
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

p.drawImage(b,424,220,1024,850,0,0,584,438)
p.drawImage(cloud2,245-7*t,46,429,92);p.drawImage(cloud,74-4*t,9,335,69)
at(281-1.2*(t-11),237+1.2*sin(3*t),.044*sin(3*t-.5))
p.drawImage(boat,-18,-35,36,36);end()
for(let i=0;i<18;i++){
let x=15+(i*263)%490+4*sin(t*1.7+i),y=242+i*67%76+1.5*sin(3*t+i),w=6+3*sin(t*2+i)
p.save();p.globalAlpha=.48+.33*sin(t*3+i)
line('M'+(x-w)+' '+y+'q5 1 '+w+' -2q3 2 '+w+' 1',1.2,'#fff6db');end()
}
}
function ellipse(x,y,rx,ry){let a=new Path2D();a.ellipse(x,y,rx,ry,0,0,tau);return a}
const T='#14636e',darkT='#134851',belt='#a44b1a',hair='#211c15'
function smile(m){
 if(m==='yelp'||m==='gasp'){
 at(0,5,-.03,m==='yelp'?1:.74,m==='yelp'?1:.47)
 let lips="M-31 11C-29 -19 -3 -27 13 -22Q30 -19 31 7C32 24 24 20 14 17Q-2 14 -21 21Q-32 24 -31 11Z"
 draw(lips,B,0);p.save();cl(lips)
 draw('M-27 -26L21 -30L19 -11Q15 -8 6 -10L4 -15L3 -10Q-2 -8 -8 -8L-10 -11L-11 -8Q-16 -5 -23 -6Z',W,1.7)
 draw('M-29 20Q-23 1 -9 7Q6 1 16 20L-25 25Z',U,2);line('M-10 7L-6 10',1.5)
 end();line(lips,3.5);end();return}
 if(m==='tense'){draw('M-20 3Q0 -11 21 2L18 10Q-2 6 -19 12Z',W,3);line('M-10 3L-9 9M3 1V7M13 3L12 8',1.5);return}

 if(m==='question'){line("M-10 3Q-4 -2 8 0",2.7);return}
 if(m==='sh'){draw("M-11 0Q-3 -5 8 -2Q3 4 -9 3Z",W,2.2);return}
 if(m==='oh'){e(0,0,8.6,10.5,B,2.2,-.23);e(.4,5.8,5.5,3.6,U);return}
 if(m==='small'){e(0,0,5.8,6.8,B,2,-.28);e(.6,3.1,3.1,2.2,U);return}
 if(m==='quiet'){line("M-8 2Q1 -3 8 2",2.6);return}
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
 p.save();p.clip(ellipse(0,0,rx,q));e(px*rx,py*ry,(shock?.258:.39)*rx,(shock?.31:.51)*ry,K,0,.08);end()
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
 const jaw=mouth==="yelp"?10:mouth==='a'?4:mouth==='mid'?2:0
 let t=turn,z=s=>interp(s,null,t)
 // hair under crown
 if(tuft>.05){at(0,-67,0,1,tuft)
 draw("M-77 6Q-96 -42 -128 -31Q-105 -59 -65 -28Q-73 -59 -40 -72Q-54 -44 -41 -21Q-14 -66 24 -56Q3 -50 0 -29Q37 -63 71 -49Q44 -47 34 -5Z",H,2.45);end()}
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
 let ask=key(now,[[0,0],[2,.1],[5,.94],[9,1],[18,.99],[24,.83],[29,.6],[33,.32],[35,0]])
 at(bx-28+4*t,-29-lift+ask*5,.12*ask)
 draw(interp('M-19 5|-4Q0 -24|6 17 2|-7Q2 -11|14 -19 5|-4Z',null,ask),K,1.2)
 end()
 eyebrow(bx+25-7*t,-29-lift,.26+.13*ask,-.85)
 }
 for(let j of [-1,1])for(let [xx,yy] of [[-7,2],[0,-5],[7,1],[-1,8]]){
 let X=bx+(j<0?-44+4*t:45-14*t)+xx*(j===1?1-.35*t:1)
 if(X<73)e(X,24+yy+2*drop,2.12,2.25,K)}
 at(bx+5*t,17+5*Math.max(0,drop))
 draw('M-8 -4C11 -17 18 12 -6 7',S,2.8);end()

 at(bx-4*t-(shock?7:0),43+jaw*.47,.10*t);smile(mouth);end()
}
function pig(x,y,a,s){
 at(x,y,a,s,1)
 draw('M-3 0Q-5 -94 -81 -77Q-44 -76 -38 -48Q-115 -95 -146 -35Q-105 -53 -76 -38Q-162 -42 -153 38Q-117 -4 -49 -2L0 14Z',H,2)
 end()}
function girlHead(f){
 const h=a=>key(f,a)
 let swing=h([[0,.039],[4,-.076],[7,.09],[9,-.03],[11,.03],[14,0]])
 pig(221,87,.09+swing,.89);pig(465,182,.53-swing,-.79)
 draw('M177 242C155 118 265 4 377 63Q469 92 458 199Q443 305 308 323Z',H,5)
 draw('M208 245C175 164 113 233 156 270Q167 282 194 278Z',S,5)
 line("M160 242Q181 234 182 254",3.2)
 draw('M225 322C185 305 163 260 200 213Q223 158 249 135Q270 94 338 80Q388 75 417 136Q451 190 399 250Q420 241 438 265C477 327 401 357 369 316Q309 '+(361)+' 225 322Z',S,5.5)
 draw('M336 71Q274 92 321 161Q321 110 371 106Q329 126 340 159Q373 124 428 149L398 85Z',H,1.5)
 line('M384 291Q401 271 422 293Q404 282 399 302',3.3)
 e(221,87,19,10,Y,2.85,-.68);e(465,177,11.5,21,Y,2.9,-.12)
 let open=h([[0,1.04],[3,1.01],[4,.08],[5,.72],[7,1.06],[11,1]])
 let px=h([[0,-.63],[3,-.53],[5,-.19],[7,.13],[10,.12]])
 let py=h([[0,-.1],[3,.27],[5,.31],[8,.13]])
 let brow=h([[0,-9],[4,1],[7,-9],[10,-7]])
 for(let [x,y] of [[248,200],[344,223]]){
  at(x,y,.39,1.82)
  eye(0,0,14,18,open,px,py)
  end()}
 at(270,134+brow,.42,1.49);eyebrow(0,0,0);end()
 at(375,161+brow,.26,1.4);eyebrow(0,0,.16,-1);end()
 draw('M281 259Q258 251 278 234Q291 225 302 247Q286 231 278 240Q270 249 281 259Z',K,1.2)
 for(let [x,y] of [[214,244],[224,235],[228,251],[238,242],[338,270],[352,264],[347,285],[364,278]])e(x,y,3,3,K)

 let g=h([[0,0],[3,.06],[6,.82],[9,1]])
 at(270,284,.255,.43+.57*g,.38+.62*g)
 line('M-38 -3Q-7 '+(-3+g*41)+' 39 -5',5.4)
 if(g>.2)line('M-43 1L-34 -9',4.2)
 end()
}
function pointHand(x,y,alpha,reach){
 at(x,y,alpha)
 const k=reach
 draw('M-21 9Q-48 -10 -38 -33C-34 -43 -30 -44 -25 -44Q-23 -58 -11 -56Q-7 -66 6 -63L'+(5-k*5)+' '+(-70-k*51)+'C'+(5-k*6)+' '+(-91-k*51)+' '+(30-k*6)+' '+(-90-k*51)+' '+(31-k*6)+' '+(-71-k*51)+'L34 -50Q49 -28 30 -5L20 7',S,6)
 line("M-25 -44Q-27 -29 -16 -22Q-8 -17 -3 -24M-11 -56Q-11 -37 -3 -32Q3 -29 7 -34M6 -63L7 -48",4.7)
 draw("M27 -1C50 -28 40 -60 16 -55C-10 -55 -8 -32 8 -34L18 -34Q5 -22 10 -9",S,5.5)
 end()
}
function gesture(f){
 let h=a=>key(f,a)
 let arm=[
  [165,520,220,622,.45],[165,520,220,622,.45],[165,520,220,622,.45],[165,520,220,622,.45],
  [159,522,208,630,.41],[150,523,188,636,.35],[137,523,141,640,.21],
  [129,524,119,643,-2.96],[113,523,66,624,-2.55],[103,519,30,596,-2.22],
  [95,504,15,501,-1.45],[89,490,39,404,-.68],[72,477,44,367,-.42],
  [68,467,47,349,-.26],[70,460,55,341,-.18],[73,457,58,337,-.14]
 ]
 let [ex,ey,wx,wy,angle]=arm[Math.min(f,15)]
 if(f>15){
  let u=h([[15,0],[18,14],[20,9],[22,-14],[24,-5],[26,-7],[29,1],[31,-4],[35,9]])
  let v=h([[15,0],[18,7],[20,3],[23,-3],[26,0],[31,-2],[35,3]])
  ey+=u; wy+=u; ex+=v;wx+=v
  angle+=h([[15,0],[18,.02],[21,-.054],[23,-.147],[26,-.073],[30,-.041],[35,.005]])
 }
 let ax=192,ay=390
 let upper='M'+ax+' '+ay+'L'+ex+' '+ey
 line(upper,54);line(upper,42,S)
 const a=Math.atan2(ax-ex,ey-ay)
 at(ax,ay,a)
 draw("M-42 -2Q-21 -48 23 -32Q52 -21 42 20L48 91Q-6 65 -55 91Z",W,6.7)
 draw("M-53 91Q-6 65 47 91Q7 79 -53 96Z",K,2)
 line('M32 61L22 33',3.8);end()
 let fore='M'+ex+' '+ey+'Q'+((ex+wx)*.5-9)+' '+((ey+wy)*.5+7)+' '+wx+' '+wy
 line(fore,54);line(fore,42,S)
 // Keep the bend continuous at the elbow.
 
 line('M'+(ex+(ax-ex)*.25)+' '+(ey+(ay-ey)*.25)+'L'+ex+' '+ey,41,S)
 if(f===6){at(wx,wy,.34,1.28);loose();end()}
 if(f>=7)pointHand(wx,wy,angle,h([[7,0],[10,.14],[12,.81],[13,1],[35,1]]))
}
function girl(f){
 let h=a=>key(f,a)

 let r=h([[0,.116],[2,.124],[5,-.07],[7,-.172],[9,-.099],[12,-.115]])
 at(382,419,0,.304);p.translate(-290,-977)
 for(let i of [-1,1]){
 at(291+i*39,653,0,i,1)
 draw('M-36 -27Q-50 26 -31 80Q-41 142 -27 240L25 241Q46 131 31 84Q51 12 43 -37Z',S,6.5)
 line("M-13 79Q-1 91 9 82",3.7)
 draw('M-33 216Q-48 191 -27 196Q-5 203 31 193Q47 192 35 213L34 270H-33Z',W,6.6)
 draw('M-32 250Q3 264 30 245Q42 263 85 273Q124 285 110 314Q99 332 -32 313Q-47 296 -32 250Z','#226c76',6.8)
 draw('M14 258Q47 249 65 268L80 275Q44 291 11 278Z',W,5.6)
 line('M-37 302Q46 316 111 302',4.1)
 end()}
 draw("M388 427Q448 522 374 601L346 547",S,6.5)
 gesture([35,14,12,11,10,9,8,7,6,5,4,3][f]??2)
 draw("M174 402Q187 332 260 345L343 356Q374 362 386 385L428 454L378 483L361 478L362 559H189L204 465Z",W,7)
 line("M375 478L368 425",4.5)
 draw("M213 351Q237 344 245 358L271 459H335L321 351L350 359L366 463Q399 549 446 655Q293 728 135 656Q186 535 229 444Z",R,6)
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
 if(type==='open')raisedArm(side,config,ax,ay);else{line(d,40);line(d,32,S)}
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
 if(type!=='open')hand(X,Z,r,type,flip)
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
 at(xx,yy,tilt,s===.91?.865:1);boyHead(...opts);perched(opts[0],opts[2]);end()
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
// One continuous silhouette, from the elbow along the wrist to all five fingers.
function raisedArm(side,config,ax,ay){
 const [x,y,X,Z,r,kind,flip]=config
 const dx=flip*((x-X)*cos(r)+(y-Z)*sin(r)),dy=(y-Z)*cos(r)-(x-X)*sin(r)
 const len=Math.hypot(dx,dy),nx=dy/len,ny=-dx/len
 const edge=(fraction,width)=>[dx*fraction+nx*width,dy*fraction+ny*width]
 const outline='M'+edge(1,-16)+' Q'+edge(.52,-17.6)+' -14 1 C-15 -10 -41 -21 -36 -30 Q-32 -38 -14 -24 C-16 -37 -32 -57 -22 -61 C-14 -65 -7 -42 -3 -35 C-4 -50 -2 -73 6 -70 C15 -69 9 -49 9 -35 C15 -47 20 -62 28 -57 Q35 -54 21 -26 C32 -37 43 -46 46 -38 C50 -31 31 -21 27 -12 Q22 -1 14 4 Q'+edge(.54,18.2)+' '+edge(1,16)+' Z'
 const upper='M'+ax+' '+ay+' L'+x+' '+y
 line(upper,40)
 at(X,Z,r,flip,1);draw(outline,S,4);end()
 line(upper,32,S)
 at(X,Z,r,flip,1);draw(outline,S,0);end()
}
// Origin at the centre of the thorax. The body and wings have different rhythms.
function bee(f,x,y,scale,a,perch){
 at(x,y,a,scale)
 const t=f-29
 function wing(x,y,ix){
  const phase=[.15,.96,.36,.82,.06,.7,.21,.89,.07,.81][(f+ix*3)%10]
  const beat=phase*(1-perch)+key(f,[[40,0],[75,0],[76,.11],[77,.4],[78,.03],[79,.02]])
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
 let tilt=key(f,[[39,-.035],[43,.13],[48,-.04],[54,-.1],[68,-.12],[75,.01],[78,.17],[80,.08]])
 at(-19,-5,tilt)
 let h=3.6*sin(f*1.45)*(f<76?.56:1)
 line('M-10 -15Q-13 -29 -22 '+(-33+h)+'M5 -18Q6 -34 12 '+(-35-h),2.7)
 e(-23,-33+h,4,4,Y,2.7);e(13,-36-h,4,4,Y,2.7)
 e(0,0,22,22,Y,3.6)
 let bl=f===47||f===77
 for(let X of [-12,2]){
 if(bl){line('M'+(X-4)+' -3q4 -5 8 0',2.3)}
 else{
 e(X,-5,5.4,8.3,W,1.7)
 e(X+(f<77?1.3:-.8),f<77?-4:-2,2.85,5,K)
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
let now=40,shock=false,tuft=.25
function perched(turn,lag){
 if(now>=50)return
 cap(turn,0,lag)
 if(now>=46)return
 const [cx,cy,ca]=hatPos(turn,0,lag)
 at(cx,cy,ca)
 let u=27,v=-89.7+.0016*u*u
 at(u,v,.075);e(-1,0,12,1.8,'#802915a8');end()
 bee(now+40,u,v-28*.582,.582,.07,1)
 end()
}
function airHat(x,y,a,s){
 at(x,y,a,s,s*.83);at(0,0,-.014,1,.97)
 e(0,-13,73,26,K,3)
 e(0,-14,57,18,'#74301a',2.8)
 end()
 at(0,85);capRoll=.123;cap(.27,0,0);end();end()
}
function tween(f,arr){
 return arr[0].slice(1).map((v,i)=>key(f,arr.map(row=>[row[0],row[i+1]])))
}
function shadow(x,y,w){
 e(x,y,w,3.3,'#64391455')
 for(let i=-4;i<5;i++) {
 let a=x+w*i*.205
 line('M'+(a-9)+' '+(y+3.5)+'l'+(14+4*cos(i))+' -6',1.18,'#573a24')
 }}
function take(f){
 f=Math.min(f,19)
 now=f+40
 let h=a=>key(f,a),g=a=>tween(f,a)
 let [zoom,cx,cy]=g([[0,1.44,288,175],[4,1.45,288,179],[6,1.43,287,187],[8,1.29,281,199],[11,1.045,285,213],[14,1,292,219]])
 at(292,219,0,zoom);p.translate(-cx,-cy)
 sea(133+f)
 let [x,y,r]=g([[0,197,263,.013],[2,197,263,.013],[4,194,273,.056],[6,190,287,.127],[7,188,278,.063],[8,185,262,-.045],[9,182,248,-.11],[10,181,241,-.093],[12,173,236,.01],[14,168,235,.049],[16,167,236,.072]])
 let s=.454
 shadow(203,415,h([[0,55],[7,56],[13,37]]))
 shadow(383,417,49)
 if(f>=9){
 let z=h([[9,.11],[10,.32],[12,.47],[15,.39],[19,.27]])
 for(let dir of [1,-1]){
 let d=h([[9,31],[11,52],[14,73],[17,84]])
 at(201+dir*d,409-(d-31)*.18,.14*dir,-dir*z,z);puff(0,0,1);end()
 }
 if(f<16) {
 let u=h([[9,394],[10,368],[12,365],[15,350]])
 for(let [X,Y,xx,yy] of [[174,408,-28,1],[190,405,-6,.86],[201,402,12,.76],[213,403,30,.53]]) {
 let v=Y-(Y-u)*yy
 line('M'+X+' '+Y+'Q'+(X+xx*.18)+' '+((Y+v)*.5)+' '+(X+xx)+' '+v,1.25,'#5b371c')
 }}
 }
 girl(f)
 at(x,y,0,s)
 const rear=g([[0,-36,150,-45,299,0],[3,-36,150,-45,299,0],[6,12,146,-30,246,0],[7,6,151,-25,266,.08],[8,-21,162,-21,303,.13],[9,-19,153,-30,295,.35],[10,13,140,-22,262,.58],[12,56,72,-14,180,.88],[14,64,29,-7,125,1],[16,65,28,-6,124,1.07]])
 const front=g([[0,57,149,61,299,0],[3,57,149,61,299,0],[6,113,128,77,246,0],[7,90,140,78,265,.085],[8,60,154,83,298,.17],[9,70,145,92,284,.35],[10,99,120,84,240,.63],[12,137,40,76,160,.85],[14,157,-22,91,105,1.02],[16,158,-23,91,104,1.05]])
 if(f<11)stride(0,0,r,rear,front);else tuck(rear,front,r,f)
 let [fx,fy,tilt,turn,b1]=g([[0,5,-85,-.08,.27,1.29],[2,3,-84,-.074,.26,1.27],[4,6,-79,-.029,.27,.88],[5,10,-72,.01,.3,0],[6,12,-69,.05,.32,0],[7,10,-78,.022,.34,.66],[8,5,-86,-.08,.4,1.31],[10,4,-84,-.07,.44,1.24],[12,5,-81,-.12,.47,1.18],[15,4,-82,-.14,.48,1.24]])
 capRoll=h([[0,-.15],[3,-.15],[6,-.07],[8,-.095],[9,-.105]])
 let lag=h([[0,1],[4,-4],[6,4],[8,8],[9,0]])
 let mouth=f<=3?'o':f<7?'tense':f===7?'gasp':'yelp'
 let face=[fx,fy,tilt,turn,0,lag,h([[0,0],[6,.22],[9,.48],[12,.37]]),h([[0,-.65],[7,-.43],[10,-.32],[15,-.07]]),b1,mouth,f<4?11:f<7?0:9]
 let left=g([[0,-100,106,-17,101,.05],[3,-100,106,-17,101,.05],[6,-106,97,-52,97,-.21],[7,-124,91,-104,53,-.32],[8,-135,74,-140,14,-.46],[9,-130,52,-155,1,-.53],[11,-140,62,-159,-4,-.42],[14,-150,74,-153,6,-.34],[16,-148,76,-149,9,-.285]])
 let right=g([[0,77,117,91,194,.2],[3,77,117,91,194,.2],[6,98,116,148,163,-.48],[7,115,99,175,114,2.04],[8,126,74,178,43,1.05],[10,124,55,147,-25,.36],[12,120,66,149,-9,.32],[15,120,69,149,-8,.22]])
 left.push(f<6?'grip':f===6?'curl':f===7?.62:'open',-1)
 right.push(f<7?'loose':f===7?.77:f===8?.31:'open',1)
 let sa=h([[0,0],[4,.045],[6,.09],[8,-.02],[10,-.049],[12,.108],[15,.293]])
 shock=f>=7
 tuft=h([[0,.001],[9,.004],[10,.25],[11,.65],[12,.83],[14,.73],[16,.77]])
 neck(159*sin(r),-159*cos(r),r,1,face,left,right,sa)
 
 if(f>=13)closeThigh(rear,f)
 shock=false
 end()
 if(f>=10){
 let [xx,yy,a]=g([[10,153,86,-.44],[11,164,66,-.428],[12,178,54,-.406],[13,191,48,-.39],[14,203,47,-.38],[15,214,48,-.375],[16,225,51,-.358]])
 airHat(xx,yy,a,s)
 }
 if(f>=6){
 let [xx,yy,z,a]=g([[6,222,88,.27,.03],[7,231,81,.28,-.01],[8,243,75,.29,.02],[9,254,70,.30,.04],[11,268,50,.32,.09],[13,290,44,.36,.17],[16,301,48,.388,.09]])
 bee(f+80,xx,yy,z,a,0)
 }
 end()
 if(f>=16){p.fillStyle=["#fffdf5f9","#fffef9","#fffdf4","#fff8e8"][f-16];p.fillRect(0,0,584,438)}
}
// Draw the flexed knee as a smooth arc from thigh to shin. Its inside
// corner follows the two bones and never extends past their intersection.
function bentLeg(x,y,k){
 const [kx,ky,X,Y,shoe]=k
 const a=Math.atan2(ky-y,kx-x), b=Math.atan2(kx-X,Y-ky)
 const l=Math.hypot(kx-x,ky-y), s=Math.hypot(X-kx,Y-ky)
 const u=sin(a-b),v=cos(a-b)
 const corner=(u*19-18)/v
 const offset=(d,w)=>[u*d+v*w,v*d-u*w]
 const bend=20*Math.tan((pi/2+b-a)*.25)*4/3
 at(kx,ky,a)
 let path='M'+[-l,-18]+' Q'+[-l*.36,-27]+' 0 -21 C'+[bend,-21]+' '+offset(-bend,20)+' '+offset(0,20)
 path+=' Q'+offset(s*.52,17)+' '+offset(s,15)+' L'+offset(s,-15)
 if(x<0&&now>=54)path+=' Q'+offset(s*.57,-18)+' '+[55-l,28]+' Q'+[62-l,18]+' '+[54-l,19]
 else if(x>0&&now>=53)path+=' Q'+offset(s*.57,-20)+' '+[87-l,28]+' Q'+[92-l,19]+' '+[78-l,20]
 else path+=' Q'+offset(s*.54,-21)+' '+[corner+u*10,19+v*10]+' Q'+[corner,19]+' '+[corner-10,19]
 path+=' L'+[-l,20]+'Z'
 draw(path,S,4)
 if(now>=54){if(x<0)line("M-32 23Q-29 18 -26 16",2.35);else line("M-58 23Q-54 18 -50 16",2.35)}
 end()
 at(kx,ky,b)
 line('M-3 0Q2 8 9 3',1.95)
 end()
 at(X,Y,b,1,1-key(now,[[51,0],[54,.14]]))
 draw("M-16 10L-20 -45Q-28 -57 -17 -57L14 -57Q23 -55 16 -45L16 9Z",W,3.8)
 end();boot(X,Y,shoe)
}
// The back lip is behind the leg. The front lip follows the same ellipse,
// in a local coordinate system aligned with the thigh, all the way to the seat.
function opening(x,k,far,f){
 const a=Math.atan2(k[1]-33,k[0]-x)
 const u=key(f,[[11,0],[14,1]])
 const h=far?68+10*u:52-13*u
 const r=far?32:30
 const w=far?9+6*u:10+5*u
 const P=(s,v)=>[x+(h+s)*cos(a)-v*sin(a),33+(h+s)*sin(a)+v*cos(a)]
 const A=P(0,-r),B1=P(0,r)
 const curve=(i)=>' C'+P(i-w*1.333,-r)+' '+P(i-w*1.333,r)+' '+P(i,r)
 const ends='M'+A+' C'+P(w*1.333,-r)+' '+P(w*1.333,r)+' '+B1+' C'+P(-w*1.333,r)+' '+P(-w*1.333,-r)+' '+A+'Z'
 draw(ends,'#092e34',3.4)
 bentLeg(x,33,k)
 let upper,lower
 if(far){
  upper='M-39 0 L34 -2 Q'+P(-28,-r-1)+' '+A
  lower=' Q'+P(-37,r+4)+' -25 55 Z'
 }else{
  upper=f<13?'M-45 1 Q'+P(-30,-r)+' '+A:'M-45 10 C-16 11 '+P(-30,-r)+' '+A
  lower=' C'+P(-34,r+4)+' -68 78 '+(f<13?'-45 1':'-45 10')+' Z'
 }
 const cloth=upper+curve(0)+lower
 draw(cloth,far?darkT:T,4)
 p.save();cl(cloth)
 line('M'+P(-6,-r)+curve(-6),1.9,far?'#0b333c':'#0c3e47')
 if(!far)line('M'+P(-38,22)+' Q'+P(-35,16)+' '+P(-27,14),1.85)
 end()
}
function tuck(near,far,r,f){
 opening(23,far,true,f)
 if(f<=12)closeThigh(near,f)
 else draw('M-44 -1H35L21 28H-42Z',T,0)
}
function closeThigh(near,f){opening(-26,near,false,f)}
for(let f=0;f<20;f++){
 at(0,0,0,1440/584);p.lineJoin='round';p.lineCap='round'
 take(f)
 end();paper()
 if(f===15)fs.writeFileSync("Photo-07.png",C.toBuffer("image/png"))
 if(!process.stdout.write(C.data()))await once(process.stdout,'drain')
}
})()
