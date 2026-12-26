from geo import *
from PIL import ImageFont
def panel(n,box,s):
 a,b,c,d=box
 if n in ['relief','sky','recent','dhmvOrtho','vdm','atlas','ferraris']:return view(n,box,s)
 return Image.open(n+'.png').convert('RGB').transform(((c-a)*s,(d-b)*s),Image.Transform.EXTENT,(a*Image.open(n+'.png').width/960,b*Image.open(n+'.png').height/840,c*Image.open(n+'.png').width/960,d*Image.open(n+'.png').height/840),Image.Resampling.BICUBIC)
for k,(x,y) in enumerate([(468,281),(733,328)]):
 o=Image.new('RGB',(1260,1080),'#143b38')
 for i,n in enumerate(['beverlo','atlas','vdm','relief','sky','grb','air71','air79','recent']):
  im=panel(n,(x-70,y-55,x+70,y+55),3)
  dr=ImageDraw.Draw(im);dr.ellipse((185,140,235,190),outline='red',width=2)
  u=i%3*420;v=i//3*360
  o.paste(im,(u,v+30));ImageDraw.Draw(o).text((u+10,v+4),n,font=ImageFont.truetype('C:/Windows/Fonts/arial.ttf',18))
 o.save('work/b'+str(k)+'.jpg',quality=95)
