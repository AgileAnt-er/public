from f04 import panel,pts
from PIL import Image,ImageDraw,ImageFont
W=1200
out=Image.new('RGB',(W,1198),'#fcf9f1')
d=ImageDraw.Draw(out)
def font(size,b=True):return ImageFont.truetype('C:/Windows/Fonts/arial'+('bd' if b else '')+'.ttf',size)
ink='#103b37';accent='#ba174c'
def text(x,y,s,size=25,b=True,fill=ink):d.text((x,y),s,font=font(size,b),fill=fill)
text(24,13,'F04   /   Weidestrook aan de Grote Hoofdgracht',39)
text(25,65,'Zelfde uitsnede op alle kaarten   •   350 × 275 m   •   Noord boven   •   Roze contour = F04',23,False)
box=(535,586,675,696)
for j,(n,name) in enumerate([('beverlo','1848–1853   /   Kaartblad Balen'),('grb','Huidige percelen en wegen'),('relief','2015   /   LiDAR'),('recent','Recente luchtfoto')]):
 u=24+582*(j%2);v=149+490*(j//2)
 im=panel(n,box,6).resize((560,440),Image.Resampling.LANCZOS)
 out.paste(im,(u,v));text(u,v-37,name,25)
 def p(x,y):return (u+(x-box[0])*4,v+(y-box[1])*4)
 ring=[p(x,y) for x,y in pts+[pts[0]]]
 for col,w in [('white',6),(accent,4)]:d.line(ring,fill=col,width=w,joint='curve')
 for label,(x,y),(dx,dy) in [
 ('A',(588,609),(-58,-42)),('B',(594,655),(-56,42)),('C',(641,642),(58,-20)),('D',(614,686),(62,-32))]:
  if j==0:
   x,y={'A':(588,611),'B':(595,655),'C':(648,649),'D':(605,685)}[label]
  if j in [2,3] and label=='D':continue
  if j==3 and label=='A':continue
  X,Y=p(x,y);xx=X+dx;yy=Y+dy
  for col,w in [('white',6),(ink,3)]:d.line((xx,yy,X,Y),fill=col,width=w)
  d.ellipse((X-4,Y-4,X+4,Y+4),fill=ink,outline='white')
  d.ellipse((xx-17,yy-17,xx+17,yy+17),fill=ink,outline='white',width=2)
  d.text((xx,yy),label,font=font(22),anchor='mm',fill='white')
text(24,1092,'A   Bocht in de Grote Hoofdgracht',24)
text(606,1092,'B   Schuine perceelsgrens',24)
text(24,1126,'C   Brede Dam, ten oosten van F04',24)
text(606,1126,'D   Bebouwing ten zuiden van F04',24)
text(24,1168,'Bronnen   Digitaal Vlaanderen en aangeleverd kaartblad Balen. Historische lijnen kunnen plaatselijk verschuiven.',18,False)
out.save('F04.png')
out.resize((800,799)).save('work/F04.jpg',quality=95)
