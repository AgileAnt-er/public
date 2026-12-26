from PIL import Image,ImageDraw
def view(n,box=(100,270,800,770),s=2):
 a,b,c,d=box
 im=Image.new('RGB',((c-a)*10,(d-b)*10))
 for i in range(a//192,(c-1)//192+1):
  for j in range(b//168,(d-1)//168+1):im.paste(Image.open(f'tiles/{n}-{i}-{j}.webp'),(i*1920-a*10,j*1680-b*10))
 return im.resize(((c-a)*s,(d-b)*s),Image.Resampling.LANCZOS)
def grid(im,a,b,s,step):
 dr=ImageDraw.Draw(im)
 for i in range(0,im.width,s*step):
  for j in range(0,im.height,s*step):
   dr.text((i,j),f'{a+i//s},{b+j//s}',fill='red')
 return im
if __name__=='__main__':
 grid(view('sky'),100,270,2,50).save('work/ref.jpg',quality=95)
 grid(Image.open('work/sheet.png').convert('RGB').crop((439,185,1538,953)),0,0,1,100).save('work/src.jpg',quality=95)
