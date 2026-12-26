import subprocess,concurrent.futures,sys
from PIL import Image
def fetch(item):
 name,service,layer=item
 url='https://geo.api.vlaanderen.be/'+service+'/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST='
 if layer:
  url+=f'GetMap&SRS=EPSG:4326&BBOX=5.21623,51.1626,5.25053,51.181495&WIDTH=1500&HEIGHT=1312&FORMAT=image/png&STYLES=&LAYERS={layer}'
 else:url+='GetCapabilities'
 f='work/'+name+('.png' if layer else '.xml')
 subprocess.run(['curl.exe','-LsS','--max-time','55',url,'-o',f])
 try:
  im=Image.open(f);print(name,im.size,im.getextrema());im.convert('RGB').resize((960,840)).save('work/'+name+'-sm.jpg',quality=90)
 except Exception:print(name,open(f,'rb').read(120))
items=[tuple(s.split(':')) for s in sys.argv[1:]]
with concurrent.futures.ThreadPoolExecutor(5) as pool:list(pool.map(fetch,items))

