from PIL import Image
o=Image.new('RGB',(960,720))
for i,n in enumerate('air71 air79 y00 y05 y12 y18 y24 relief grb'.split()):
 im=Image.open(n+'.png').convert('RGB'); im=im.crop((0,round(im.height*312/1312),im.width,im.height)).resize((1920,1280))
 o.paste(im.crop((440,630,760,870)),(320*(i%3),240*(i//3)))
o.save('seq-sm.jpg',quality=97)
