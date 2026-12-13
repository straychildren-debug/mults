const {createCanvas,loadImage}=require('@napi-rs/canvas')
const {once}=require('events'),fs=require('fs'),ink=require('./lettering')
const W=1440,H=1080,scene=createCanvas(W,H),ctx=scene.getContext('2d')
const card=createCanvas(1508,1236),c=card.getContext('2d')
const print=createCanvas(W,H),h=print.getContext('2d')
const paper=createCanvas(1508,1236),m=paper.getContext('2d')
const table=createCanvas(W,H),q=table.getContext('2d')
const {sin,cos,exp,pow,abs}=Math
let seed=1322
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
function surface(p,w,h,fn){
 const buf=p.createImageData(w,h),a=buf.data
 for(let y=0,j=0;y<h;y++)for(let x=0;x<w;x++,j+=4){
  let col=fn(x,y,rand()+rand()+rand()-1.5)
  a[j]=col[0];a[j+1]=col[1];a[j+2]=col[2];a[j+3]=255
 }
 p.putImageData(buf,0,0)
}
function textures(){
 surface(q,W,H,(x,y,n)=>{
  const d=((x-660)/820)**2+((y-390)/805)**2
  const t=y+.056*x+sin(.009*x+.03*y)*2.5+sin(.004*x+.017*y)*6
  const grain=sin(t*.17)+sin(t*.29)+.9*sin(1.21*t)+.42*sin(t*3.24)
  const z=grain*1.1+2.2*sin(t*.051)+6*n-16*d+3
  return [100+z,57+z*.86,38+z*.69]
 })
 surface(m,1508,1236,(x,y,n)=>{
  const edge=Math.min(x,y,1507-x,1235-y)
  const z=n*5+sin(x*.087+y*.033)*.33-13*exp(-edge/4)-4*(y/1235)
  return [255+z,242+z,213+z]
 })
}
function develop(src){
 h.drawImage(src,0,0,W,H)
 const buf=h.getImageData(0,0,W,H),a=buf.data
 for(let y=0,j=0;y<H;y++)for(let x=0;x<W;x++,j+=4){
  const r=a[j],g=a[j+1],b=a[j+2]
  const light=clamp((r*.32+g*.54+b*.14-24)/221)
  const fog=exp(-Math.min(x,y,H-1-y,W-1-x)/7)
  const d=((x-W/2)/790)**2+((y-H/2)/650)**2
  let t=clamp(pow(light,.935)*(1-.056*d*d)+fog*.044)
  const grain=(rand()+rand()+rand()-1.5)*6
  a[j]=30+218*t+grain
  a[j+1]=24+209*t+grain
  a[j+2]=22+179*t+grain
 }
 h.putImageData(buf,0,0)
}
function compose(f){
 c.drawImage(paper,0,0)
 c.save()
 c.translate(34,32)
 // In early exposures, highlights emerge before mid-tones settle.
 c.globalAlpha=.18+.82*smooth((f+.15)/10)
 c.drawImage(print,0,0);c.globalAlpha=1
 c.lineWidth=1;c.strokeStyle='#8655274a';c.strokeRect(0,0,W,H)
 const phase=clamp((f-11)/22)
 ink(c,phase)
 c.restore()
}
function frame(f){
 const rem=1-clamp(f/12)
 const ease=rem*rem*(1+.32*rem)/1.32
 const lift=1-smooth(f/10)
 const scale=.763+.248*ease-.006*exp(-((f-11)**2)/3.2)
 const angle=-.044+.051*lift-.006*sin(.56*f)*rem
 ctx.drawImage(table,0,0)
 ctx.save()
 ctx.translate(720+14*lift,540+51*ease+4.2*exp(-((f-10)**2)/2.3))
 ctx.rotate(angle);ctx.scale(scale,scale)
 ctx.shadowBlur=17+52*lift;ctx.shadowColor='rgba(20,7,2,.68)'
 ctx.shadowOffsetX=5+13*lift;ctx.shadowOffsetY=12+27*lift
 ctx.fillStyle='#b88354';ctx.fillRect(-754,-615,1508,1236)
 ctx.shadowColor='transparent'
 ctx.drawImage(card,-754,-618);ctx.restore()
 if(f<8){ctx.globalAlpha=(1-smooth((f+.2)/8))**1.55;ctx.fillStyle='#fff8e8';ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}
}
;(async()=>{
 textures();develop(await loadImage('Photo-07.png'))
 for(let f=0;f<48;f++){
  if(f<=33){compose(f);frame(f)}
  if(f===33){
   fs.writeFileSync('Na-pamyat.png',card.toBuffer('image/png'))
   fs.writeFileSync('End-08.png',scene.toBuffer('image/png'))
  }
  if(!process.stdout.write(scene.data()))await once(process.stdout,'drain')
 }
})()
