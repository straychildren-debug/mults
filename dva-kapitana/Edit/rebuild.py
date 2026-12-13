from pathlib import Path
import subprocess as sp, shutil, concurrent.futures, csv, os, sys
os.chdir(Path(__file__).parent)
def run(*args):sp.run([str(x) for x in args],check=True)
rows=[]
for i,l in enumerate(Path('cuts.txt').read_text(encoding='utf-8').splitlines(),1):
 p,d,s=l.split('|'); f,a,z=p.split();rows.append((i,int(f),a,int(z),d,s))
rows=[(i,f,rows[i][1] if i<len(rows) else 720,a,z,d,s) for i,f,a,z,d,s in rows]
def tc(f):return f'{f//720:02}:{f//12%60:02}+{f%12:02}'
def frame(a):return Path('frames')/(a+'.png')
def ff(*args):run('ffmpeg','-hide_banner','-loglevel','error','-y','-threads','2','-filter_threads','1',*args)
seq={6:list(range(46,56)),35:['land']*5+['27d']*8,59:[679]*11+[690]+[691]*5+[690]+[679]*4,60:list(range(701,720))}
def cel(k):
 return frame(k) if isinstance(k,str) else Path('motion')/(str(k)+'.png')
def clip(line):
 i,f,g,a,z,d,s=line;n=g-f
 if i in seq:
  assert n==len(seq[i])
  work=Path('clips')/str(i)
  work.mkdir(exist_ok=True)
  for j,k in enumerate(seq[i]):
   shutil.copyfile(cel(k),work/f'{j:03}.png')
  ff('-framerate','12','-i',work/'%03d.png','-vf','scale=1280:720:flags=lanczos,setsar=1,format=yuv420p','-frames:v',n,'-r','12','-c:v','libx264','-preset','veryfast','-threads','2','-crf','15','-bf','0','-video_track_timescale','12000',f'clips/{i}.mp4')
  return
 if 0<abs(z)<10:
  zm=f"1+{abs(z)*.01}*"+(f'on/{n-1}' if z>0 else f'(1-on/{n-1})')
  vf=f"format=yuv444p,scale=3840:2160:flags=lanczos,zoompan=z='{zm}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={n}:s=1280x720:fps=12"
 else:
  vf='scale=1280:720:flags=lanczos'
  if z>0:
   x,y={'23a':(1,.15),'23b':(1,0),'21b':(.66,.36),'22b':(.62,.27),'26d':(.46,.51),'27a':(.55,.78),'30a':(.4,.42)}[a]
   vf=f'crop=iw/{1+z/100}:ih/{1+z/100}:(iw-ow)*{x}:(ih-oh)*{y},'+vf
  vf+=f',loop=loop={n}:size=1:start=0,setpts=N/(12*TB)'
 vf+=',setsar=1,format=yuv420p'
 ff('-framerate','12','-i',frame(a),'-vf',vf,'-frames:v',n,'-r','12','-c:v','libx264','-preset','veryfast','-threads','2','-crf','15','-bf','0','-video_track_timescale','12000',f'clips/{i}.mp4')
if __name__=='__main__':
 missing=sorted({str(cel(k)) for keys in seq.values() for k in keys if not cel(k).exists()})
 if missing:sys.exit("Missing frames: " + ', '.join(missing) + ". Run npm install and npm run fill in dva-kapitana/Edit.")
 with concurrent.futures.ThreadPoolExecutor(4) as pool:
  Path('clips').mkdir(exist_ok=True)
  print('frames ready',flush=True)
  list(pool.map(clip,rows))
 Path('clips.txt').write_text(''.join(f"file 'clips/{i}.mp4'\nduration {(g-f)/12:.9f}\n" for i,f,g,*_ in rows))
 ff('-f','concat','-safe','0','-i','clips.txt','-i','Original.m4a','-map','0:v:0','-map','1:a:0','-c','copy','-movflags','+faststart','../Rebuild.mp4')