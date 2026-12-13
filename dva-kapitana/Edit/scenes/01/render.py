"""Render the first 46 frames. A separate preview plays through the cut to shot 06."""
from pathlib import Path
import os, subprocess as sp, tempfile
from shutil import copyfile

HERE = Path(__file__).resolve().parent
EDIT = HERE.parents[1]
OUT = EDIT.parent / 'Scenes'
OUT.mkdir(exist_ok=True)
os.chdir(HERE)
def ff(*args):
    sp.run(['ffmpeg','-v','error','-y',*map(str,args)],check=True)

with tempfile.TemporaryDirectory(dir=OUT) as temp:
    tmp = Path(temp)
    with sp.Popen(['node','scene.cjs'],stdout=sp.PIPE) as js:
        ff_args=['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgba',
                 '-s','1920x1080','-framerate','12','-i','-','-an','-c:v','libx264',
                 '-pix_fmt','yuv420p','-threads','4','-crf','16','-preset','fast',str(tmp/'picture.mp4')]
        sp.run(ff_args,stdin=js.stdout,check=True)
        if js.wait(): raise RuntimeError("Ошибка отрисовки")
    frames=sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries',
                           'stream=nb_frames','-of','csv=p=0',str(tmp/'picture.mp4')]).strip()
    if frames != b'46': raise RuntimeError(f"Ожидалось 46 кадров, получено {frames!r}")
    ff('-i',tmp/'picture.mp4','-i',EDIT/'Original.m4a','-map','0:v','-map','1:a',
       '-c:v','copy','-af','atrim=end=3.833333333','-c:a','aac','-b:a','256k',
       '-movflags','+faststart',OUT/'01-Kapitan.mp4')
    for i in range(46,56):
        copyfile(EDIT/f'motion/{i}.png',tmp/f'{i}.png')
    for i in range(56,60):
        ff('-i',EDIT/'frames/22b.png','-vf','scale=1280:720:flags=lanczos,format=rgba',tmp/f'{i}.png')
    ff('-i',tmp/'picture.mp4','-framerate','12','-start_number','46','-i',tmp/'%d.png',
       '-i',EDIT/'Original.m4a','-filter_complex',
       '[0:v]scale=1280:720:flags=lanczos,setsar=1[a];[1:v]scale=1280:720:flags=lanczos,setsar=1,format=yuv420p[b];[a][b]concat=n=2:v=1:a=0[film]',
       '-map','[film]','-map','2:a','-t','5','-c:v','libx264','-crf','19','-threads','4',
       '-pix_fmt','yuv420p','-af','atrim=end=5,afade=t=out:st=4.91:d=0.09',
       '-c:a','aac','-b:a','192k','-movflags','+faststart',OUT/'01-Preview.mp4')
