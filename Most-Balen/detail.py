import subprocess,concurrent.futures,sys
from PIL import Image
def fetch(item):
 name,service,layer=item
 url='https://geo.api.vlaanderen.be/'+service+'/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST='
 if layer:
  url+=f'GetMap&SRS=EPSG:4326&BBOX=5.22480,51.16755,5.23166,51.17043&WIDTH=1920&HEIGHT=1280&FORMAT=image/png&STYLES=&LAYERS={layer}'
 else:url+='GetCapabilities'
 f=name+('.png' if layer else '.xml')
 subprocess.run(['curl.exe','-LsS','--max-time','55',url,'-o',f])
 try:
  im=Image.open(f);print(name,im.size,im.getextrema());im.convert('RGB').resize((960,640)).save(name+'-sm.jpg',quality=90)
 except Exception:print(name,open(f,'rb').read(120))
items=[tuple(s.split(':')) for s in sys.argv[1:]]
with concurrent.futures.ThreadPoolExecutor(5) as pool:list(pool.map(fetch,items))
