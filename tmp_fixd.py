p='src/data/dictionary.ts'
t=open(p,encoding='utf-8').read()
t=t.replace("    gallery: \"Gallery\",", "    gallery: \"Gallery\",\n    qrSiteCaption: \"Scan to visit our site\",",1)
t=t.replace("    gallery: \"Galerie\",", "    gallery: \"Galerie\",\n    qrSiteCaption: \"Scannez pour visiter notre site\",",1)
open(p,'w',encoding='utf-8',newline='\n').write(t)
print('ok')
