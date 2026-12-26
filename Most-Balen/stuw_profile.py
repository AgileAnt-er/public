from geo import *
from statistics import mean
im=view('relief',(300,550,400,650),10).convert('L')
# transverse transect along the middle of S2. Average 12.5 m along ridges.
vals=[mean(im.getpixel((int(50+i+j*.30),int(720-i*.29+j))) for j in range(-25,26)) for i in range(830)]
def corr(k):
 a=vals[:-k];b=vals[k:];ma=mean(a);mb=mean(b)
 return sum((x-ma)*(y-mb) for x,y in zip(a,b))/(sum((x-ma)**2 for x in a)*sum((y-mb)**2 for y in b))**.5
print([(k,round(corr(k),2)) for k in range(15,100) if corr(k)>corr(k-1) and corr(k)>corr(k+1)])
