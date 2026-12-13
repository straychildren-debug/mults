// Handwritten Cyrillic. Each group is one continuous gesture in pen coordinates.
const strokes = [
 [2,24,  -6,19,13,-6,19,1,   23,5,9,47,6,54],
 [0,37,  5,27,37,27,51,19],
 [65,2,  54,-4,44,33,39,47, 36,59,46,55,55,44],
]
function a(x){
 strokes.push([x+24,34, x+23,21,x+5,27,x+1,45, x-3,63,x+16,52,x+25,26])
 strokes.push([x+26,26, x+17,52,x+17,64,x+36,44])
}
a(54)
// п а м я т ь
strokes.push([107,45, 115,37,118,24,122,26, 125,27,117,44,114,53,
 123,33,135,22,139,26, 145,31,120,72,150,44])
a(149)
strokes.push([180,49, 187,45,192,35,199,25, 198,32,197,44,197,51,
 201,47,215,28,220,25, 216,41,205,69,231,43])
strokes.push([226,55, 231,58,235,47,245,42, 221,46,236,24,254,26,
 243,52,246,64,263,44])
strokes.push([262,45, 267,40,274,25,276,26, 279,27,272,43,269,53,
 277,36,286,24,290,26, 295,28,287,44,284,52,
 292,36,301,24,306,26, 313,29,288,71,318,44])
strokes.push([317,45, 321,41,328,26,331,26, 335,26,315,55,328,54,
 342,54,359,32,328,40])
const paths=strokes.map((s,ix)=>{
 let [x,y]=s, P=[{x,y,len:0}],len=0;
 for(let i=2;i<s.length;i+=6){
  let [ax,ay,bx,by,cx,cy]=s.slice(i,i+6)
  for(let j=1;j<=44;j++){
   const u=j/44,v=1-u
   let X=v*v*v*x+3*v*v*u*ax+3*v*u*u*bx+u*u*u*cx
   let Y=v*v*v*y+3*v*v*u*ay+3*v*u*u*by+u*u*u*cy
   len+=Math.hypot(X-P.at(-1).x,Y-P.at(-1).y)
   P.push({x:X,y:Y,len})
  }
  x=cx;y=cy
 }
 return {P,len}
})
const total=paths.reduce((n,path)=>n+path.len+7,0)
module.exports=function ink(p,progress){
 p.save();p.translate(720,1140);p.rotate(-.013);p.scale(1.22,1.22);p.translate(-172,-27)
 p.lineCap='round';p.strokeStyle='#4a291c'
 let left=total*progress
 for(let {len,P} of paths){
  for(let j=1;j<P.length&&P[j].len<=left;j++){
   let a=P[j-1],b=P[j],dx=b.x-a.x,dy=b.y-a.y
   let press=Math.min(1,.43+Math.min(b.len,len-b.len)*.109)
   let thickness=2.06+2.75*Math.max(0,(dy-.35*dx)/(Math.hypot(dx,dy)+.001))
   p.lineWidth=thickness*press;p.beginPath();p.moveTo(a.x,a.y);p.lineTo(b.x,b.y);p.stroke()
  }
  left-=len+7
 }
 p.restore()
}
