import sys
d=sys.argv[1]
p=d+'/tools/shot.mjs'
s=open(p,encoding='utf-8').read()
a="  if (flags.dark) features.push({ name: 'prefers-color-scheme', value: 'dark' });"
b="  features.push({ name: 'prefers-color-scheme', value: flags.dark ? 'dark' : 'light' });"
if a in s:
    s=s.replace(a,b); open(p,'w',encoding='utf-8').write(s); print('done')
else:
    print('MISSING')
