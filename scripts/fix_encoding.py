import sys
paths = ['src/lib/translations.ts','src/data/dictionary.ts','src/app/page.tsx']
reps = [
    ('\u00e2\u20ac\u2122', '\u2019'),
    ('\u00e2\u20ac\u0153', '\u201C'),
    ('\u00e2\u20ac\u009d', '\u201D'),
    ('\u00e2\u20ac\u201c', '\u2013'),
    ('\u00e2\u20ac\u201d', '\u2014'),
    ('\u00c2\u00b7', '\u00B7'),
    ('\u00c2\u00ab', '\u00AB'),
    ('\u00c2\u00bb', '\u00BB'),
    ('\u00e2\u02dc\u2026', '\u2605'),
    ('\u00c3\u00a9', 'e'),
    ('\u00c3\u00a8', 'e'),
    ('\u00c3\u00aa', 'e'),
    ('\u00c3\u00ab', 'e'),
    ('\u00c3\u00a0', 'a'),
    ('\u00c3\u00a2', 'a'),
    ('\u00c3\u00b9', 'u'),
    ('\u00c3\u00bb', 'u'),
    ('\u00c3\u00b4', 'o'),
    ('\u00c3\u00ae', 'i'),
    ('\u00c3\u00af', 'i'),
    ('\u00c3\u00a7', 'c'),
    ('\u00c3\u2030', 'E'),
    ('\u00c3\u20ac', 'A'),
    ('\u00c5\u201c', 'oe'),
    ('\u00c2', ''),
]
for p in paths:
    s = open(p, encoding='utf-8').read()
    before = s
    for a,b in reps:
        s = s.replace(a,b)
    if s != before:
        open(p,'w',encoding='utf-8',newline='\n').write(s)
        print('FIXED',p)
    else:
        print('OK',p)
