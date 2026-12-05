from PIL import Image
import numpy as np
img = Image.open('public/images/logo.png').convert('RGBA')
a = np.array(img)
# get non-transparent pixels
mask = a[...,3] > 20
px = a[mask][:,:3]
# quantize to find main colors
# simple kmeans-like by rounding
from collections import Counter
rounded = [(int(r/10)*10,int(g/10)*10,int(b/10)*10) for r,g,b in px]
c = Counter(rounded).most_common(20)
for color,count in c:
    print(color, count)
