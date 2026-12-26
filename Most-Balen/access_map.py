"""Draw the ANB management polygons over the GRB WMS extent in fetch.py."""
from PIL import Image,ImageDraw,ImageFont
import json
from pathlib import Path
Path("work").mkdir(exist_ok=True)
geo=json.load(open('anb_frame.geojson'))
base=Image.open('grb.png').convert('RGB').resize((1500,1312),Image.Resampling.LANCZOS)
W,H=base.size
def point(p):
 return (round((p[0]-5.21623)/.03430*W),round((51.181495-p[1])/.018895*H))
edges=[]
total=Image.new('L',base.size)
for f in geo['features']:
 layer=Image.new('L',base.size)
 d=ImageDraw.Draw(layer)
 for poly in f['geometry']['coordinates']:
  for j,ring in enumerate(poly):
   xy=list(map(point,ring))
   d.polygon(xy,fill=0 if j else 255)
   edges.append(xy)
 n=layer.histogram()[-1]
 if n:print(f['properties']['id'],n,n/W/H)
 total.paste(255,mask=layer)
print(total.histogram()[-1]/W/H)
total.save("work/mask.png")
base.paste((0,129,122),mask=total.point(lambda a:a*.50))
d=ImageDraw.Draw(base)
for edge in edges:d.line(edge,fill='#05635F',width=2)
out=Image.new('RGB',(W,H+202),'#142E3B')
out.paste(base,(0,112))
d=ImageDraw.Draw(out)
def say(x,y,s,size=25,color='white',bold=False):
 d.text((x,y),s,font=ImageFont.truetype('C:/Windows/Fonts/arial'+('bd' if bold else '')+'.ttf',size),fill=color)
say(32,13,'De Most   /   Land managed by Natuur en Bos',39,bold=True)
say(32,66,'Balen, Antwerp     •     Official ANB management outlines on GRB     •     26 December 2026',23,'#BDE2E2')
say(1380,36,'N  ↑',32,bold=True)
d.rectangle((32,1446,72,1487),fill='#80C0AD')
say(90,1451,'ANB  •  check specific authority',25,bold=True)
say(603,1451,'Unshaded land still requires separate checks and permission.',24)
d.rectangle((1250,1344,1470,1407),fill='#142E3B')
d.line((1282,1392,1438,1392),fill='white',width=5)
say(1324,1352,'250 m',22)
out.save('access.png')
out.resize((750,757)).save('work/access-check.png')

