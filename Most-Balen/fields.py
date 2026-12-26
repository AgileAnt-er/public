import json
from PIL import Image,ImageDraw
from pathlib import Path
fields=[
('Southern lane bend',[(699,687),(718,680),(728,695),(710,703)],'Vandermaelen shows a bend and a building in this road corridor. The 1971 field edge follows the bend. LiDAR shows a gently divided interior. The best overlap of repeated farm access and open ground.'),
('East road meadow',[(602,344),(642,336),(648,358),(613,371)],'Two early maps show a road and small building symbols nearby. The 1971 photo shows a wider open plot. LiDAR preserves a distinct diagonal boundary to the south. The buildings cannot be placed precisely.'),
('North approach paddock',[(397,323),(435,329),(437,353),(397,358)],'Vandermaelen shows an enclosed strip and the north approach. This paddock was open beside farm buildings in 1971. The LiDAR surface is relatively even. Modern fittings may dominate.'),
('Grote Hoofdgracht meadow',[(583,616),(591,615),(600,647),(585,653)],'This is a low-priority comparison strip. Follow the bend of the Grote Hoofdgracht just north of the field and the diagonal plot edge to its south. Brede Dam lies east and the historical building symbols lie farther south. LiDAR shows a flat interior without a clear building or crossing.'),
('Eastern valley strip',[(890,522),(917,514),(931,558),(908,566)],'The parcel sits along the southern edge of the historic meadow belt. Parallel plots in 1971 and a straight northern bank in LiDAR suggest repeated farm work. The 2024 image shows exposed soil.'),
('West rectangular field',[(255,395),(287,384),(304,446),(274,457)],'The early maps give weak evidence for traffic here. A clear rectangular field in 1971 matches a strong outline in the sky view. Useful for comparing ordinary cultivation with the lane fields.'),
('Western bend field',[(120,667),(136,661),(139,666),(121,672)],'The old road bends at the valley crossing farther east. The 1971 photo shows open agricultural strips and LiDAR retains angled boundaries. The field itself has a weaker route connection.'),
('North road clearing',[(643,297),(657,296),(663,317),(646,322)],'The Atlas road and Vandermaelen route run along this clearing. The 1971 view is open. Fine ridges and a circular disturbance in later imagery make continuity uncertain. Avoid disturbed features and exclude this area if it is restored habitat.')]
features=json.load(open('work/adp.json' if Path('work/adp.json').exists() else 'parcels.geojson'))['features']
def xy(p):return (round((p[0]-5.21623)/.03430*3840),round((51.181495-p[1])/.018895*3360))
mask=Image.open('work/mask.png').resize((3840,3360),Image.Resampling.NEAREST)
im=Image.open('y24.png').resize((960,840))
draw=ImageDraw.Draw(im)
from collections import Counter
land=Image.new('I',mask.size)
d=ImageDraw.Draw(land)
for i,f in enumerate(features,1):
 for j,ring in enumerate(f['geometry']['coordinates']):d.polygon(list(map(xy,ring)),fill=0 if j else i)
out=[]
for i,(name,pts,why) in enumerate(fields,1):
 p=Image.new('1',mask.size)
 ImageDraw.Draw(p).polygon([(4*x,4*y) for x,y in pts],fill=1)
 b=p.getbbox()
 pixels=[(x,y) for x in range(b[0],b[2]) for y in range(b[1],b[3]) if p.getpixel((x,y))]
 keys=Counter(land.getpixel(t) for t in pixels)
 anb=sum(mask.getpixel(t)>0 for t in pixels)/len(pixels)
 ids=[(features[k-1]['properties']['CAPAKEY'] if k else '?',round(v/len(pixels)*100,1)) for k,v in keys.most_common()]
 print(i,name,round(anb,3),ids)
 draw.polygon(pts,outline='yellow',width=2)
 draw.text(pts[0],str(i),fill='white')
 out.append(dict(id=f'F{i:02}',name=name,pts=pts,why=why,anb=round(anb*100),keys=[k for k,v in ids if v>0]))
im.save('work/fields-sm.jpg',quality=95)
Path('fields.json').write_text(json.dumps(out,indent=2))