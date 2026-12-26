from pathlib import Path
from PIL import Image
folder=Path('sheets')
folder.mkdir(exist_ok=True)
for k in ['B01','B02','S01','S02','S03','F02-F08']:
 im=Image.open('review/'+k+'.jpg')
 assert im.width==1340
 if k=='F02-F08':im=im.crop((0,100,1340,1232))
 else: im=im.crop((0,111,1340,1221))
 im.save(folder/(k+'.jpg'),quality=96,subsampling=0)
 if k=='B01':im.resize((670,555)).save('work/sampleB.jpg',quality=95)
