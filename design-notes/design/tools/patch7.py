import sys
d=sys.argv[1]
def sub(path,pairs):
    s=open(path,encoding='utf-8').read()
    for a,b in pairs:
        if a not in s: print('MISSING',path.split('/')[-1],':',a[:70]); continue
        s=s.replace(a,b)
    open(path,'w',encoding='utf-8').write(s)
sub(d+'/mock/parts/1-head.html',[
('display:grid;grid-template-columns:1fr auto;gap:0 8px;font-size:12.5px}','display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 8px;font-size:12.5px}\n.sess>span:first-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'),
('.sess small{font:11px var(--mono);color:var(--w-mute);display:flex;align-items:center;gap:4px}','.sess small{font:11px var(--mono);color:var(--w-mute);display:flex;align-items:center;gap:4px;white-space:nowrap;overflow:hidden;min-width:0}'),
('.body{grid-template-columns:48px 220px minmax(0,1fr) 0}','.body{grid-template-columns:48px 248px minmax(0,1fr) 0}'),
])
sub(d+'/02-design.md',[
('`shot-320.png`, `shot-1440-dark.png`','`shot-320.png`, `shot-1024.png`, `shot-1440-dark.png`, `shot-1440-reduce.png` (all light except the dark one; "reduce" is reduced motion)'),
('- [ ] Not yet tested: keyboard order, 200% zoom, reduced motion in a live browser.','- [x] Reduced motion rendered in headless Chrome (`shot-1440-reduce.png`, taken 0.2 s after load: everything is visible at once).\n- [ ] Not yet tested: keyboard order, screen reader, 200% zoom, and the widths 360, 560, 860, 861, 1100 and 1200 px.'),
])
print('done')
