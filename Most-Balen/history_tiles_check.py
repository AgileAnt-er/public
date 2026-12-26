from pathlib import Path
from PIL import Image,ImageStat
import math
maps=['ferraris','vdm','atlas']
for name in maps:
    overview=Image.new('RGB',(1500,1312))
    dev=[]
    for y in range(5):
        for x in range(5):
            f=Path(f'tiles/{name}-{x}-{y}.webp')
            with Image.open(f) as im:
                im.load()
                assert im.size==(1920,1680)
                a,b=round(y*1312/5),round((y+1)*1312/5)
                sm=im.resize((300,b-a),Image.Resampling.LANCZOS)
                dev.append(round(ImageStat.Stat(sm.convert('L')).stddev[0],1))
                overview.paste(sm,(x*300,a))
    print(name,min(dev),max(dev))
    overview.resize((750,656)).save(f'work/{name}-check.jpg',quality=95)
    if name=='atlas':overview.save('atlasDetail.png')
