import re
t=open('src/lib/translations.ts',encoding='utf-8').read()
# find footer blocks
for m in re.finditer(r'footer\s*:\s*\{', t):
    # show line number
    line = t[:m.start()].count('\n')+1
    print('footer at line', line)
