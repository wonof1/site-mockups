from PIL import Image
import numpy as np
boxes={'w07-khaki':(1506,628,1562,650),'w07-light-purple':(1508,656,1560,679),'w07-pink':(1495,611,1560,635),'w08-gray-apricot':(1515,642,1564,664),'w08-pink':(1058,428,1096,446)}
for n,(x0,y0,x1,y1) in boxes.items():
    im=np.asarray(Image.open(f'out/{n}-model.orig.png' if __import__('os').path.exists(f'out/{n}-model.orig.png') else f'out/{n}-model.png').convert('RGB')).astype(float)
    Image.fromarray(im.astype('uint8')).save(f'out/{n}-model.orig.png')
    sub=im[y0:y1,x0:x1]
    border=np.concatenate([sub[0],sub[-1],sub[:,0],sub[:,-1]])
    fab=np.median(border,0); fL=fab.mean(); L=sub.mean(2)
    a=np.clip((fL-L-3)/(fL-L.min()-3),0,1)
    a2=np.clip(a*1.6,0,1)[...,None]; m=(a>0.0)[...,None]
    tex=sub+(fab-sub)*m
    im[y0:y1,x0:x1]=tex*(1-a2)+np.array([250,250,249.])*a2
    Image.fromarray(im.clip(0,255).astype('uint8')).save(f'out/{n}-model.png')
    print(n,fab.round())
