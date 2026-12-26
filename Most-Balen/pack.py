from pathlib import Path
import zipfile
with zipfile.ZipFile("De-Most-sources.zip","w",zipfile.ZIP_DEFLATED) as z:
 for pat in ['*.md','*.geojson','*.png','sequence.jpg','historical-comparison.jpg','Pelterweg-comparison.jpg','*.py','*.js','*.json','*.css','tiles/*.webp','sheets/*.jpg','review/De-Most-review.html','review/*.jpg','De-Most.html','short.html']:
  for f in Path('.').glob(pat):
   if f.name not in ['access-check.png','popp.png','point.py','pack.py']:z.write(f,f.as_posix(),compress_type=zipfile.ZIP_STORED if f.suffix in ['.png','.webp','.jpg'] else zipfile.ZIP_DEFLATED)
with zipfile.ZipFile("De-Most-sources.zip") as z:print(z.testzip(),len(z.namelist()))



