import sys
d = sys.argv[1]

def sub(path, pairs):
    s = open(path, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s:
            print('MISSING in', path, ':', a[:60])
            continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf-8').write(s)

sub(d + '/mock/parts/1-head.html', [
('.pill{position:absolute;right:20px;top:12px;display:flex;', '.pill{align-self:flex-end;margin-top:14px;display:flex;'),
('.day{margin:20px 0 0;', '.day{margin:14px 0 0;'),
('.meta{margin-top:14px;', '.meta{margin:14px 0 16px;'),
('.cap{margin:12px 0 0;font-size:13px;color:var(--muted);display:flex;gap:8px 16px;flex-wrap:wrap}', '.cap{margin:12px 0 0;font-size:13px;color:var(--muted)}'),
('.body{display:grid;grid-template-columns:48px 244px', '.body{display:grid;grid-template-columns:48px 264px'),
('@media (max-width:1100px){.body{grid-template-columns:48px 210px minmax(0,1fr) 0}.rail.r{display:none}.step .cm{display:none}}', '@media (max-width:1100px){.body{grid-template-columns:48px 220px minmax(0,1fr) 0}.rail.r{display:none}}'),
('.menu{display:block}.top .btn{margin-left:12px}', '.menu{display:block;margin-left:0}.top .btn{margin-left:auto}.top .wrap{gap:12px}'),
('.top .wrap{gap:10px;height:60px}.top .btn{display:none}.menu{margin-left:auto}\n  .pill{position:static;align-self:flex-start;margin-top:14px;font-size:11.5px}', '.top .wrap{gap:10px;height:60px}\n  .pill{font-size:11.5px}'),
('.step .t{display:none}.cta .btn', '.step{display:grid;grid-template-columns:24px minmax(0,1fr) auto;gap:2px 10px}.step .si{grid-column:1;grid-row:1/3;align-self:start}.step b{grid-column:2;grid-row:1}.step .t{grid-column:3;grid-row:1;margin:0}.step .cm{grid-column:2/4;grid-row:2;display:block}.cta .btn'),
('.step b{white-space:normal}', '.step b{white-space:normal}.hero-grid{gap:18px}'),
('.btn-sm{min-height:36px;padding:0 14px;font-size:14px}', '.btn-sm{min-height:36px;padding:0 14px;font-size:14px}\n.btn .q{font-weight:450}'),
])
sub(d + '/mock/parts/2-body.html', [
('<span>Fix the date parsing bug</span><em>now', '<span>Fix date parsing bug</span><em>now'),
('<figcaption class="cap" id="cap"><b>Illustration.</b><span>Drawn in HTML. The project, files and branch are invented.</span></figcaption>', '<figcaption class="cap" id="cap"><b>Illustration.</b> Drawn in HTML. The project, files and branch are invented.</figcaption>'),
('</svg>Auto<svg style="width:13px;height:13px">', '</svg>Model<svg style="width:13px;height:13px">'),
('<div class="meta">Auto &middot; 10:42', '<div class="meta">10:42'),
('Download for macOS<span class="vh"> (Apple silicon)</span></a>', 'Download for macOS <span class="q">(Apple silicon)</span></a>'),
('<a class="btn btn-s" href="#download">Intel Mac</a>', '<a class="btn btn-s" href="#download">Intel Mac</a>'),
])
print('patched')
