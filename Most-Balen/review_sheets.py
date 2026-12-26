from review_maps import *
from PIL import ImageFilter
import base64,zipfile
# Every callout is specified in the same 320 by 240 local panel coordinates.
rows=[]
def row(k,title,verdict,layers,labels,marks,note):
 rows.append((k,title,verdict,layers.split(),labels,marks,note))
row('F01','Bocht bij de Brede Dam','Schrappen','vdm atlas relief recent',
['De bocht ligt ten zuidwesten.','Het gebouw ligt zuidelijker.','De veldrand loopt verder dan F01.','Het binnenvlak is gewoon grasland.'],
[(138,208),(245,207),(151,79),(169,128)],
'Mijn vroegere nummer één steunde op de nabijheid van een bocht en een gebouw. Geen van beide valt overtuigend in F01. De kaarten tonen geen toegang die juist dit stuk onderscheidt.')
row('F02','Weide ten zuiden van de Pelterweg','Samenvoegen met F08','atlas vdm relief air71',
['Een smalle lijn met knik raakt F02.','De zwarte symbolen liggen noordelijker.','De sterke zuidrand ligt buiten F02.','In 1971 was de open weide groter.'],
[(172,178),(146,86),(145,217),(230,157)],
'Een mogelijke oude toegang kruist in de Atlas de oostzijde van F02. De lijn is in het reliëf niet eenduidig te volgen. Bewaar de vraag naar het tracé samen met F08. De bronnen dragen geen aparte veldrang.')
row('F03','Weide aan de noordelijke dreef','Schrappen','vdm beverlo air71 relief',
['Het smalle vak ligt grotendeels westelijk.','De kaart toont bomen en een dwarse lijn.','De hoeve staat oostelijk van de contour.','Binnen F03 is het terrein vrij vlak.'],
[(91,108),(139,143),(233,158),(148,140)],
'Ik koppelde een oud rechthoekig vak en een latere hoeve te gemakkelijk aan één weide. De historische kaarten verschillen onderling en de foto van 1971 toont geen gebouw in F03.')
row('F04','Weide aan de Grote Hoofdgracht','Schrappen','beverlo grb relief recent',
['De gebouwsymbolen staan zuidelijker.','De Brede Dam ligt ten oosten van F04.','De gracht buigt langs de noordrand.','De schuine perceelsrand loopt onder F04.'],
[(160,220),(239,123),(120,53),(154,149)],
'De oude perceelsindeling is herkenbaar. De kruising en bebouwing die de eerdere selectie moesten verklaren, liggen buiten het gemarkeerde binnenvlak.')
row('F05','Oostelijke landbouwstrook','Schrappen','atlas vdm relief y24',
['De waterloop ligt boven de strook.','Ook de buren hebben lange percelen.','De sterkste ribbels liggen over het water.','De kale bodem toont recente bewerking.'],
[(183,74),(257,116),(151,54),(198,153)],
'De strook past in een ouder landbouwpatroon, maar springt er niet uit. Bijna heel F05 valt buiten het aangeleverde kaartfragment. Daarom zijn hier twee andere historische kaarten gebruikt.')
row('F06','Rechthoekig perceel in het westen','Schrappen als POI','beverlo atlas air71 sky',
['De gebogen lijn is geen bewezen pad.','De Atlas deelt de strook verder op.','In 1971 liep er een dwarsgrens door.','De huidige omtrek valt het meeste op.'],
[(128,143),(136,120),(151,123),(209,169)],
'De strakke rechthoek overtuigt vooral op het moderne reliëfbeeld. De oudere indeling verschilt. Hooguit bruikbaar als referentie voor normale landbouw, zonder eigen historische claim.')
row('F07','Smalle strook bij de westelijke bocht','Schrappen','beverlo atlas relief recent',
['Op het oude blad raakt F07 de waterlijn.','De oversteek ligt oostelijker.','De gracht ligt net buiten de contour.','Een groene strook volgt het water.'],
[(125,152),(193,74),(120,141),(115,140)],
'De gemarkeerde strook is ongeveer 10–14 m breed. De afwijking tussen de kaarten is van dezelfde orde. Het is niet verantwoord om de oude waterlijn aan juist deze smalle strook te koppelen.')
row('F08','Open plek bij de Pelterweg','Samenvoegen met F02','atlas vdm dhmvOrtho y24',
['Een rechthoekje raakt de zuidwesthoek.','De symbolen liggen hier verder westelijk.','In 2015 is hier nog veel boomdek.','De lichte cirkel ligt ten westen van F08.'],
[(168,145),(121,119),(176,117),(139,133)],
'Het historische gebouwtje is een interessante aanwijzing, maar de kaartposities verschillen. De lichte cirkel ligt erbuiten. Onderzoek het geheel met F02 als één vraag over bebouwing en toegang.')
row('B01','Zwart streepje aan de Pelterweg','Archiveren','beverlo atlas vdm relief',
['Eén lang zwart teken bij een begrenzing.','Geen duidelijke gebouwcontour.','De weg is zichtbaar, het gebouw niet.','Een lijn door het bos, geen helder grondplan.'],
[(163,120),(146,158),(150,119),(150,121)],
'Een tijdelijk gebouw blijft mogelijk. De functie en zelfs de interpretatie als gebouw zijn onzeker. Bewaar de uitsnede in het onderzoekslog en verwijder de actieve gebouwmarkering.')
row('B02','Vermoedelijk gebouw aan de bosrand','Behouden','beverlo atlas vdm relief',
['Zwart teken bij de schuine weg.','Een klein getekend grondplan.','Een gebouwsymbool iets noordelijker.','Een rechthoekige vorm van onbekende datum.'],
[(161,120),(176,133),(159,82),(171,126)],
'Het sterkste gebouwspoor. Drie kaarten wijzen op vroegere bebouwing in dezelfde omgeving. Ze kunnen gemeenschappelijke bronnen hebben. De huidige rechthoek is geen bewezen fundering van dit gebouw.')
row('S01','Westelijke stuwweiden','Behouden','beverlo relief air79 y00',
['Dwarse vakken boven de middenas.','De gebogen noordrand blijft herkenbaar.','In 1988 zie je hier landbouwstroken.','In 2003 is de vierkante vijver zichtbaar.'],
[(108,109),(122,68),(91,134),(91,134)],
'De buitenvorm en de middenas verbinden de kaart met het reliëf. De vijver is veel jonger in zijn zichtbare vorm. Bewaar het gehele historische blok zonder de vijver als oud dijkwerk te benoemen.')
row('S02','Zuidelijke strook stuwweiden','Behouden','beverlo vdm relief air71',
['Grove dwarslijnen in een taps blok.','Een lange dubbele lijn langs de strook.','Veel fijnere ribbels binnen de randen.','Veel boomdek in de strook in 1971.'],
[(151,132),(151,108),(131,140),(138,133)],
'De beste overeenkomst van de buitenranden. De ribbels herhalen zich lokaal om de 7 à 8 m. De zware lijnen op het oude blad liggen tientallen meters uit elkaar. Ook drainage en bosbouw kunnen die fijne structuur verklaren.')
row('S03','Oostelijke stuwweiden','Behouden met voorbehoud','beverlo air71 relief y24',
['De vakken lopen hier in de lengterichting.','Brede stroken op de luchtfoto van 1971.','Enkele korte lijnen in het oosten.','De bedekking is sterk veranderd.'],
[(153,112),(150,118),(197,100),(181,119)],
'Het kaartblad ondersteunt de historische functie. In het reliëf herken ik vooral de buitenbocht. De binnenvakken zijn minder goed te volgen dan bij S02. Teken dit blok bij voorkeur met een stippellijn.')
titles=dict(beverlo='1848–53   /   Balen',atlas='ca. 1840   /   Atlas der Buurtwegen',vdm='1846–54   /   Vandermaelen',relief='2015   /   LiDAR',sky='2015   /   LiDAR, sky view',air71='1971   /   Luchtfoto',air79='1988   /   Luchtfoto',y00='2003   /   Luchtfoto',y24='2024   /   Luchtfoto',grb='GRB   /   Percelen en wegen',recent='Recente luchtfoto',dhmvOrtho='2015   /   Luchtfoto')
ink='#123b36';rose='#c01752'
def font(size,b=True):return ImageFont.truetype('C:/Windows/Fonts/arial'+('bd' if b else '')+'.ttf',size)
def write(d,xy,s,size=22,b=True,col=ink,limit=620):
 while d.textlength(s,font(size,b))>limit:size-=1
 d.text(xy,s,font=font(size,b),fill=col)
def lines(d,s,y):
 buf=''
 for word in s.split():
  if d.textlength(buf+' '+word,font(24,False))>1250:
   write(d,(30,y),buf,24,False,limit=1250);buf='';y+=31
  buf=(buf+' '+word).strip()
 write(d,(30,y),buf,24,False,limit=1250)
 assert y<1370
def plate(row):
 k,title,verdict,ns,labels,marks,note=row
 a,b,c,e=boxes[k]
 o=Image.new('RGB',(1340,1430),'#faf8ef');d=ImageDraw.Draw(o)
 color='#12604c' if verdict.startswith('Behouden') else '#a23921' if verdict.startswith('Schrappen') else '#76500a'
 write(d,(24,16),k+'   /   '+title,39,limit=868)
 w=d.textlength(verdict,font(23))
 d.rounded_rectangle((1290-w,17,1318,61),radius=6,fill=color)
 write(d,(1304-w,25),verdict,23,True,'white')
 legend='historische zone' if k.startswith('S') else 'benaderde positie' if k.startswith('B') else 'gemarkeerd binnenvlak'
 write(d,(24,72),f'Roze contour = {legend}    •    {(c-a)*2.5:g} × {(e-b)*2.5:g} m per beeld    •    Noord boven',23,False,limit=1260)
 for j,n in enumerate(ns):
  im=get(k,n)
  if k=='S03':im=im.crop((0,0,640,480))
  u=22+656*(j%2);v=153+548*(j//2)
  write(d,(u,v-38),titles[n],25)
  o.paste(im,(u,v))
  ring=[(u+xy(k,*p)[0],v+xy(k,*p)[1]) for p in points[k]]
  for col,thick in [('white',6),(rose,4)]:d.line(ring+[ring[0]],fill=col,width=thick,joint='curve')
  X,Y=marks[j];x,y=u+2*X,v+2*Y
  dx=76 if X>155 else -76;dy=-62 if Y>100 else 62
  xx,yy=x+dx,y+dy
  for col,w in [('white',6),(ink,3)]:d.line((xx,yy,x,y),fill=col,width=w)
  d.ellipse((x-5,y-5,x+5,y+5),fill=ink,outline='white',width=2)
  d.ellipse((xx-19,yy-19,xx+19,yy+19),fill=ink,outline='white',width=2)
  d.text((xx,yy),chr(65+j),font=font(23),fill='white',anchor='mm')
  write(d,(u+3,v+485),chr(65+j)+'   '+labels[j],22,True,limit=635)
 d.line((25,1227,1315,1227),fill='#98b0a7',width=2)
 lines(d,note,1241)
 write(d,(29,1390),'Digitaal Vlaanderen  /  kaartblad Balen waar getoond     •     Oude kaarten verschuiven onderling. Grijze vlakken vallen buiten het kaartblad.',18,False,limit=1280)
 o.save('review/'+k+'.jpg',quality=94,subsampling=0)
 return o
if __name__=='__main__':
 allp=Image.new('RGB',(4*335,4*358),'#faf8ef')
 for i,r in enumerate(rows):
  im=plate(r);allp.paste(im.resize((335,358)),(i%4*335,i//4*358))
 allp.save('work/checkpoi.jpg',quality=94)
