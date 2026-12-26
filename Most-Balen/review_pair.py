from review_sheets import *
out=Image.new('RGB',(1340,1290),'#faf8ef')
d=ImageDraw.Draw(out)
write(d,(24,12),'F02 en F08   /   Eén onderzoeksvraag aan de Pelterweg',39,limit=1290)
write(d,(26,70),'Dezelfde uitsnede van 400 × 300 m. Boven ligt F08, onder F02. De pijlen volgen de aanwijzingen op elke kaart.',23,False,limit=1290)
for i,n in enumerate(['atlas','vdm','relief','y24']):
 u=22+656*(i%2);v=153+550*(i//2)
 write(d,(u,v-38),titles[n],25)
 out.paste(panel(n,(552,255,712,375),4),(u,v))
 for k in ['F02','F08']:
  ring=[(u+(x-552)*4,v+(y-255)*4) for x,y in points[k]+[points[k][0]]]
  for col,w in [('white',6),(rose,4)]: d.line(ring,fill=col,width=w,joint='curve')
  x,y=(u+188,v+402) if k=='F02' else (u+478,v+195)
  d.rounded_rectangle((x-29,y-17,x+29,y+17),5,fill=rose)
  d.text((x,y),k,font=font(21),anchor='mm',fill='white')
 for x,y,dx,dy in [[(377,252,95,46),(325,373,99,-18)],[(273,211,0,-68)],[(298,381,-35,-82)],[(325,230,-83,-42)]][i]:
  x+=u;y+=v
  for col,w in [('white',7),(ink,3)]:d.line((x,y,x+dx,y+dy),fill=col,width=w)
  d.ellipse((x-5,y-5,x+5,y+5),fill=ink,outline='white')
  d.ellipse((x+dx-18,y+dy-18,x+dx+18,y+dy+18),fill=ink,outline='white',width=2)
  d.text((x+dx,y+dy),chr(65+i),font=font(21),fill='white',anchor='mm')
 write(d,(u,v+487),['A   Rechthoek bij F08, geknikte lijn door F02.','B   De gebouwen staan westelijker getekend.','C   In F02 is geen duidelijk gebouwspoor te zien.','D   De lichte cirkel ligt buiten F08.'][i],22)
write(d,(24,1240),'Verschillende kaartposities laten geen precieze toewijzing aan één veld toe. Bronnen: Digitaal Vlaanderen, Histcart, DHM II en winterfoto 2024.',18,False,limit=1280)
out.save('review/F02-F08.jpg',quality=95,subsampling=0)
out.resize((804,774)).save('work/together.jpg',quality=95)
