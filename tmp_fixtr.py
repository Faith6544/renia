p='src/lib/translations.ts'
t=open(p,encoding='utf-8').read()
bad = """    signature: \"RENIA SERVICES\",\n    qrSiteCaption: \"Scannez pour visiter notre site\",\n    qrSiteCaption: \"Scan to visit our site\",\n    cta: \"Contact us\","""
good = """    signature: \"RENIA SERVICES\",\n    cta: \"Contact us\","""
if bad not in t:
    print('NOT FOUND')
    raise SystemExit(1)
open(p,'w',encoding='utf-8',newline='\n').write(t.replace(bad,good))
print('ok')
