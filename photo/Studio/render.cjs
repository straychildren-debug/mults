const {spawn}=require('node:child_process'),fs=require('node:fs'),path=require('node:path'),{once}=require('node:events')
process.chdir(__dirname)
const counts=[40,16,14,62,40,40,20,48]
async function render(){
 const enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1440x1080','-r','12','-i','-','-i','sound/mix.wav','-c:v','libx264','-preset','veryfast','-crf','15','-pix_fmt','yuv420p','-c:a','aac','-b:a','256k','-movflags','+faststart','Photo-rebuilt.mp4'],{stdio:['pipe','inherit','inherit']})
 const done=once(enc,'close')
 for(const [j,n] of counts.entries()){
  const cwd=path.join('shots','0'+(j+1))
  console.log(cwd)
  const child=spawn(process.execPath,['scene.js'],{cwd,stdio:['ignore','pipe','inherit']})
  const status=once(child,'close')
  let size=0
  for await (const chunk of child.stdout){size+=chunk.length;if(!enc.stdin.write(chunk))await once(enc.stdin,'drain')}
  if((await status)[0]!==0||size!==n*1440*1080*4)throw Error('Frame count or render error in '+cwd)
  if(j===6)fs.copyFileSync('shots/07/Photo-07.png','shots/08/Photo-07.png')
 }
 enc.stdin.end();if((await done)[0]!==0)throw Error('FFmpeg')
}
render().catch(e=>{console.error(e);process.exit(1)})
