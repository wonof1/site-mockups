import sys, os
from PIL import Image, ImageChops
G='/private/tmp/claude-501/-Users-kepler-Documents-code-wonofone/c95b4adb-6c2c-455b-bcb8-4452b421b4d3/scratchpad/legs/gen/out'
R='/Users/kepler/Documents/code/wonofone/site-mockups/public/storefront'
names=sys.argv[1:]
for n in names:
    m=Image.open(f'{G}/{n}-model.png').convert('RGB'); w,h=m.size
    for side,box in (('front',(0,0,w//2,h)),('back',(w-w//2,0,w,h))):
        half=m.crop(box).resize((724,1086),Image.LANCZOS)
        half.save(f'{R}/womens/{n}-{side}.webp','WEBP',quality=86)
    p=Image.open(f'{G}/{n}-product.png').convert('RGB'); w,h=p.size
    for side,box in (('front',(0,0,w//2,h)),('back',(w-w//2,0,w,h))):
        half=p.crop(box)
        cs=[half.getpixel(xy) for xy in [(3,3),(half.width-4,3),(3,half.height-4),(half.width-4,half.height-4)]]
        bgc=[sorted(c[i] for c in cs)[2] for i in range(3)]
        half=Image.merge('RGB',[ch.point(lambda v,b=b:min(255,round(v*255/b))) for ch,b in zip(half.split(),bgc)])
        diff=ImageChops.difference(half,Image.new('RGB',half.size,(255,255,255))).convert('L').point(lambda v:255 if v>14 else 0)
        bb=diff.getbbox(); fg=half.crop(bb)
        s=min(1160/fg.height,1100/fg.width); fg=fg.resize((round(fg.width*s),round(fg.height*s)),Image.LANCZOS)
        c=Image.new('RGB',(1254,1254),(254,254,254)); c.paste(fg,((1254-fg.width)//2,(1254-fg.height)//2))
        c.save(f'{R}/products/{n}-{side}.webp','WEBP',quality=86)
    print(n,'ok')
