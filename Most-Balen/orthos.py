from PIL import Image
from pathlib import Path
import concurrent.futures, subprocess,io
Path('work').mkdir(exist_ok=True)
def tile(args):
 name,svc,layer,i,j=args
 x=5.21623+.01715*i
 y=51.1626+.0094475*j
 url=f'https://geo.api.vlaanderen.be/{svc}/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&SRS=EPSG:4326&BBOX={x:.8f},{y:.8f},{x+.01715:.8f},{y+.0094475:.8f}&WIDTH=1500&HEIGHT=1312&FORMAT=image/png&STYLES=&LAYERS={layer}'
 raw=subprocess.check_output(['curl.exe','-fsSL','--retry','2',url])
 im=Image.open(io.BytesIO(raw)).convert('RGB')
 assert im.size==(1500,1312) and im.getextrema()[0][0]<im.getextrema()[0][1]
 return name,i,j,im
sources=[('recent','OMWRGBMRVL','Ortho'),('dhmvOrtho','OGW','OGWRGB13_15VL')]
maps={n:Image.new('RGB',(3000,2624)) for n,_,_ in sources}
with concurrent.futures.ThreadPoolExecutor(4) as pool:
 for n,i,j,im in pool.map(tile,[(*s,i,j) for s in sources for i in range(2) for j in range(2)]):
  maps[n].paste(im,(1500*i,1312*(1-j)))
for n,im in maps.items():
 im.save(n+'.png')
 im.resize((480,420)).save('work/'+n+'.jpg')
