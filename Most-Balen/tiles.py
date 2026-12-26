from pathlib import Path
from PIL import Image
import io,subprocess,concurrent.futures
sources={'recent':('OMWRGBMRVL','Ortho'),'dhmvOrtho':('OGW','OGWRGB13_15VL'),'relief':('DHMV','DHMV_II_HILL_25cm'),'sky':('DHMV','DHMV_II_SVF_25cm')}
historical={'ferraris':('histcart','ferraris'),'vdm':('histcart','vandermaelen'),'atlas':('histcart','abw')}
sources.update(historical)
Path('tiles').mkdir(exist_ok=True)
def fetch(job):
 n,x,y=job
 f=Path(f'tiles/{n}-{x}-{y}.webp')
 if f.exists():return
 svc,k=sources[n]
 west=5.21623+.03430*x/5
 north=51.181495-.018895*y/5
 url=f'https://geo.api.vlaanderen.be/{svc}/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&SRS=EPSG:4326&BBOX={west:.8f},{north-.003779:.8f},{west+.00686:.8f},{north:.8f}&WIDTH=1920&HEIGHT=1680&FORMAT=image/png&STYLES=&LAYERS={k}'
 try:
  im=Image.open(io.BytesIO(subprocess.check_output(['curl.exe','-fsSL','--max-time','60','--retry','2',url]))).convert('RGB')
  assert im.size==(1920,1680) and im.getextrema()[0][0]<im.getextrema()[0][1]
  im.save(f,quality=93,method=3,lossless=n in historical)
 except Exception as e:print(job,e,flush=True)
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(4) as pool:list(pool.map(fetch,[(n,x,y) for x in range(5) for y in range(5) for n in sources]))
print(len(list(Path('tiles').glob('*.webp'))))
