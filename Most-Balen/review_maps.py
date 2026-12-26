from f04 import panel
from PIL import Image,ImageDraw,ImageFont
import json,math
from pathlib import Path
F=json.load(open('fields.json'))
zones=json.load(open('registration.json'))['zones']
points={f['id']:f['pts'] for f in F}
for i,ring in enumerate(zones):points['S0'+str(i+1)]=ring
for i,(x,y) in enumerate([(469,281),(733,328)]):points['B0'+str(i+1)]=[(x+9*math.cos(j*math.pi/30),y+9*math.sin(j*math.pi/30)) for j in range(60)]
regions=[(628,627,160),(550,265,160),(343,269,160),(535,586,144),(816,472,144),(201,355,160),(66,590,160),(570,253,144),(210,440,320),(215,470,320),(462,420,224),(420,245,96),(685,292,96)]
boxes={k:(x,y,x+w,y+w*3//4) for k,(x,y,w) in zip(points,regions)}
def get(k,n):
 path=Path(f'work/review/{k}-{n}.png')
 if not path.exists():
  box=boxes[k];s=math.ceil(640/(box[2]-box[0]))
  im=panel(n,box,s).resize((640,480),Image.Resampling.LANCZOS)
  im.save(path,compress_level=1)
 return Image.open(path).convert('RGB')
def xy(k,x,y):
 a,b,c,d=boxes[k];return (round(640*(x-a)/(c-a)),round(480*(y-b)/(d-b)))
def preview(k,ns,tag=''):
 o=Image.new('RGB',(960,480))
 for j,n in enumerate(ns):
  im=get(k,n);d=ImageDraw.Draw(im);d.polygon([xy(k,*v) for v in points[k]],outline='#fc0057',width=4)
  d.text((6,6),n,font=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',26),fill='white',stroke_width=2,stroke_fill='black')
  o.paste(im.resize((320,240)),(j%3*320,j//3*240))
 o.save('work/'+k+tag+'.jpg',quality=95)
if __name__=='__main__':
 for k in points:
  preview(k,['beverlo','atlas','vdm','air71','relief','recent'])
 for k in points:
  preview(k,['grb','sky','air79','y00','dhmvOrtho','y24'],'b')
