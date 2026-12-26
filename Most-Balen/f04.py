from geo import *
import json
pts=json.load(open('fields.json'))[3]['pts']
def panel(n,box,s):
 a,b,c,d=box
 if n in ['relief','sky','recent','dhmvOrtho','vdm','atlas','ferraris']:return view(n,box,s)
 src=Image.open(n+'.png').convert('RGB')
 return src.transform(((c-a)*s,(d-b)*s),Image.Transform.EXTENT,(a*src.width/960,b*src.height/840,c*src.width/960,d*src.height/840),Image.Resampling.BICUBIC)
if __name__=='__main__':
 box=(510,550,710,750)
 for j,ns in enumerate([['beverlo','vdm','atlas','grb'],['air71','recent','relief','sky']]):
  o=Image.new('RGB',(960,960))
  for i,n in enumerate(ns):
   im=panel(n,box,4)
   ImageDraw.Draw(im).polygon([((x-510)*4,(y-550)*4) for x,y in pts],outline='red',width=3)
   o.paste(im.resize((480,480)),(480*(i%2),480*(i//2)))
  o.save(f'work/f{j}.jpg',quality=97)
