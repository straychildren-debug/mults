from reportlab import rl_config
rl_config.useA85=0
from functools import lru_cache
from PIL import Image
from reportlab.lib.utils import ImageReader
@lru_cache(maxsize=6)
def jpg(p):
 with Image.open(p) as im:
  buf=io.BytesIO()
  im.convert("RGB").save(buf, "JPEG", quality=92)
  buf.seek(0)
  return ImageReader(buf)

from rebuild import *
import zipfile,io
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
Path('../Proofs').mkdir(exist_ok=True)
fonts = [
 ('/usr/share/fonts/truetype/dejavu/DejaVuSans', '-Bold'),
 ('C:/Windows/Fonts/arial', 'bd'),
 ('/System/Library/Fonts/Supplemental/Arial', ' Bold'),
 ('fonts/DejaVuSans', '-Bold')
]
for base, suffix in fonts:
 if all(Path(base+style+'.ttf').is_file() for style in ('',suffix)):
  for name,style in [('r',''),('b',suffix)]:
   fm.registerFont(TTFont(name,base+style+'.ttf'))
  break
else:
 raise SystemExit('Place DejaVuSans.ttf and DejaVuSans-Bold.ttf in Edit/fonts')
C='#183844';R='#AF401E';S='#455961';paper='#FFF6E5'
def label(x,y,t,k=15,b='r',col=C,w=1500,right=False):
 k=min(k,w/fm.stringWidth(t,b,1));c.setFont(b,k);c.setFillColor(HexColor(col))
 (c.drawRightString if right else c.drawString)(x,y,t)
def page(n,total,title,kind,h=900):
 c.setFillColor(HexColor(paper));c.rect(0,0,1200,h,stroke=0,fill=1)
 c.bookmarkPage(str(n));c.addOutlineEntry(f'{n:02}   {title}',str(n))
 label(40,h-45,'ДВА КАПИТАНА',19,'b',R);label(244,h-46,title,23,'b',C,630)
 label(1160,h-44,f'{kind}     /     {n:02} из {total}',15,'b',S,right=True)
def shot(a,x,y,w,z=0):
 h=w*9/16;t=1+z*.01 if z>=10 else 1
 ax,ay={'23a':(1,.15),'23b':(1,0),'21b':(.66,.36),'22b':(.62,.27),'26d':(.46,.51),'27a':(.55,.78),'30a':(.4,.42)}.get(a,(.5,.5))
 c.saveState();p=c.beginPath();p.rect(x,y,w,h);c.clipPath(p,stroke=0)
 c.drawImage(jpg(frame(a)),x-(t-1)*ax*w,y-(t-1)*(1-ay)*h,t*w,t*h);c.restoreState()
titles=['Кто капитан?','Подушки в воздухе','Родители на пороге','Ссора','По разным комнатам','У Розового Носика есть план','Две записки','Печать и подпись','Бумажный самолётик','Письмо на кухню','Встречный курс','Прости меня!','Спор наоборот','Полный вперёд!','Тайна Розового Носика']
def cam(z):return 'Наезд' if 0<z<10 else 'Отъезд' if z<0 else 'Укрупнение' if z>=10 else 'Статика'
c=Canvas('../Proofs/Storyboard.pdf',pagesize=(1200,900));c.setTitle('Два капитана • Раскадровка');c.setAuthor('Два капитана')
for n,title in enumerate(titles):
 page(n+1,17,title,'РАСКАДРОВКА')
 for j,(i,f,g,a,z,d,s) in enumerate(rows[4*n:4*n+4]):
  x=40+j%2*574;y=528-j//2*396
  shot(a,x,y,546,z)
  label(x,y-24,f'{i:02}',18,'b',R);label(x+45,y-24,d,16,'b',C,500)
  label(x+45,y-46,s,15,'r',S,495)
  label(x,y-69,tc(f)+'  —  '+tc(g),13,'b',R);label(x+198,y-69,str(g-f)+' кадр.',13,'r',S)
  label(x+546,y-69,cam(z),13,'r',S,right=True)
 c.setStrokeColor(HexColor('#D6BB99'));c.line(40,45,1160,45)
 label(40,21,'12 кадров/с     •     Минуты и секунды + номер кадра в секунде',13,'r',S)
 label(1160,21,'Конец плана совпадает с началом следующего',13,'r',S,right=True);c.showPage()
extra=[
('Дуршлаг и самолётик',[(46,46,'Из облака влево'),(51,51,'Первый удар о пол'),(53,53,'Небольшой отскок'),(55,55,'Остановка у комода'),(422,'land','Элина ещё не видит самолётик'),(427,'27d','Взгляд на стол')]),
('Подмигивание и очки',[(679,679,'Пауза после щелчка'),(691,691,'Подмигивание зрителю'),(703,703,'Обе лапки поднимают очки'),(707,707,'Оправа чуть выше глаз'),(711,711,'Лапки отпускают оправу'),(716,716,'Блик')])]
for num,(name,keys) in enumerate(extra,16):
 page(num,17,name,'ФАЗЫ ДВИЖЕНИЯ')
 for j,(f,k,t) in enumerate(keys):
  x=96+(j%2)*555;y=619-(j//2)*270
  c.drawImage(jpg(cel(k)),x,y,396,222.75)
  label(x,y-24,tc(f),14,'b',R);label(x+96,y-24,t,15,'b',C,345)
 c.showPage()
c.save()
out=io.StringIO();w=csv.writer(out,delimiter=';');w.writerow(['План','Начало','Конец','Первый кадр с нуля','Длина в кадрах','PNG','Камера','Изменение масштаба, %','Действие','Звук или пауза'])
for i,f,g,a,z,d,s in rows:w.writerow([i,tc(f),tc(g),f,g-f,a+'.png',cam(z),z,d,s])

Path('../Proofs/Timeline.csv').write_text(out.getvalue(),encoding='utf-8-sig',newline='')
with Path('../Proofs/Phases.csv').open('w', encoding='utf-8-sig',newline='') as stream:
 w=csv.writer(stream,delimiter=';')
 w.writerow(['План','Кадр','Время','Рисунок от каталога Edit'])
 for i,keys in seq.items():
  for j,k in enumerate(keys):
   f=rows[i-1][1]+j
   w.writerow([i,f,tc(f),cel(k).as_posix()])
