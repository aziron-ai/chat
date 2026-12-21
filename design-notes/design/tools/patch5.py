import sys
d=sys.argv[1]
def sub(path,pairs):
    s=open(path,encoding='utf-8').read()
    for a,b in pairs:
        if a not in s: print('MISSING',path.split('/')[-1],':',a[:70]); continue
        s=s.replace(a,b)
    open(path,'w',encoding='utf-8').write(s)
sub(d+'/mock/parts/2-body.html',[
('</svg>Download for macOS <span class="q">(Apple silicon)</span></a>','</svg><span>Download for macOS <span class="q">(Apple silicon)</span></span></a>'),
])
sub(d+'/mock/parts/1-head.html',[
('@media (max-width:420px){.btn{','@media (max-width:370px){.btn .q{display:block}}\n@media (max-width:420px){.btn{'),
])
sub(d+'/02-design.md',[
('Unsigned line, directly beside the table:','Unsigned line (`id="unsigned"`, the target of the hero fine-print link), directly beside the table:'),
(' Test widths at 1440, 768 and 375, including 200% zoom and long text. Do not hide',' Do not hide'),
('Version, release links and install commands belong in one small data file when the real site is built; the design mock does not implement that future config.','Version, release links and install commands live in one file, `downloads.html` (section 3.8); the design mock does not implement it.'),
('3. Confirm the copy "Aziron signs in to an Aziron server" and "Requests to the model go through your Aziron server" for public wording.','3. Confirm the copy "You need an account on an Aziron server. Enter the server address when you sign in." and "Aziron sends model requests to the server you signed in to." for public wording.'),
('only three local requests (about 73 KB) at checked viewports.','only three local requests (about 74 KB) at 1440, 768, 375 and 320 px.'),
('Labels may wrap on narrow phones.','Labels may wrap on narrow phones; below 370 px "(Apple silicon)" goes on its own line.'),
])
print('done')
