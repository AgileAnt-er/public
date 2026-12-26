import subprocess
for service,l in [('OKZ','OKZRGB79_90VL_vdc'),('OMW','OMWRGB00_03VL_vdc'),('DHMV','DHMVII_vdc')]:
 url=f'https://geo.api.vlaanderen.be/{service}/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetFeatureInfo&SRS=EPSG:4326&BBOX=5.21623,51.1626,5.25053,51.1770&WIDTH=1500&HEIGHT=1000&FORMAT=image/png&STYLES=&LAYERS={l}&QUERY_LAYERS={l}&X=470&Y=582&INFO_FORMAT=text/plain'
 subprocess.run(['curl.exe','-LsS',url])
