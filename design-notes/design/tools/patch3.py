import sys
d=sys.argv[1]
def sub(path,pairs):
    s=open(path,encoding='utf-8').read()
    for a,b in pairs:
        if a not in s: print('MISSING',path.split('/')[-1],':',a[:70]); continue
        s=s.replace(a,b)
    open(path,'w',encoding='utf-8').write(s)

sub(d+'/mock/parts/1-head.html',[
('--primary:oklch(0.5461 0.2152 262.8809);--link:#8fa0ff}','--primary:oklch(0.5461 0.2152 262.8809);--link:#8fa0ff;--ok:#42c58a;--warn:#ff9b70}'),
('.top .wrap{display:flex;align-items:center;gap:28px;height:64px}','.top .wrap{display:flex;align-items:center;gap:28px;min-height:64px;padding-top:8px;padding-bottom:8px}'),
('.menu{display:none;margin-left:auto}','.menu{display:none;margin-left:auto;position:relative}'),
('.menu summary{list-style:none;cursor:pointer;padding:8px 12px;border:1px solid var(--border);','.menu summary{list-style:none;cursor:pointer;padding:8px 12px;border:1px solid oklch(0.63 0.03 260);'),
('.menu summary::-webkit-details-marker{display:none}','.menu summary::-webkit-details-marker{display:none}\n.menu[open] summary{background:var(--card)}'),
('.menu nav{position:absolute;right:var(--pad);top:60px;','.menu nav{position:absolute;right:0;top:calc(100% + 8px);'),
('.fine{margin:6px 0 0;font-size:13px;color:var(--muted)}','.fine{margin:6px 0 0;font-size:13px;color:var(--muted)}\n.fine a{color:inherit}\n.phone{display:none;margin:12px 0 0;font-size:14px;color:var(--muted)}'),
('  height:640px;border:1px solid var(--w-line)','  min-height:640px;border:1px solid var(--w-line)'),
('.side{background:var(--w-bg);','.side{background:oklch(0.972 0.005 250);'),
('.sess .ad{font:11px var(--mono);color:var(--w-ok);text-align:right}','.sess .ad{font:11px var(--mono);color:var(--w-ok);text-align:right}\n.sess .ad .d{color:var(--w-err)}'),
('.pill{align-self:flex-end;margin-top:14px;display:flex;','.pill{align-self:flex-end;max-width:100%;min-width:0;margin-top:14px;display:flex;'),
('.pill .a{color:var(--w-ok)}.pill .d{color:var(--w-err)}','.pill .a{color:var(--w-ok)}.pill .d{color:var(--w-err)}\n.pill .br{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pill .a,.pill .d,.pill .pr{flex:none;white-space:nowrap}'),
('.step .cm{font:11.5px var(--mono);color:var(--w-mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}','.step .cm{font:12px var(--mono);color:var(--w-mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}\n.step .ex{font:12px var(--mono);color:var(--w-mute);white-space:nowrap;flex:none;background:oklch(0.95 0.008 255);padding:1px 6px;border-radius:5px}\n.step .ex.bad{background:oklch(0.95 0.03 30);color:var(--w-err)}'),
('.step .t{margin-left:auto;font:11.5px var(--mono)','.step .t{margin-left:auto;font:12px var(--mono)'),
('.top .wrap{gap:10px;height:60px}','.top .wrap{gap:10px;min-height:60px}'),
('.step .cm{grid-column:2/4;grid-row:2;display:block}','.step .cm{grid-column:2;grid-row:2;display:block}.step .ex{grid-column:3;grid-row:2;justify-self:end}'),
('@media (max-width:420px){.btn{','@media (max-width:560px),(hover:none) and (pointer:coarse){.phone{display:block}}\n@media (max-width:420px){.btn{'),
])
sub(d+'/mock/parts/2-body.html',[
('        <a href="#control">Control</a>\n        <a href="#download">Downloads</a>\n','        <a href="#control">Control</a>\n'),
('          <p class="more">','          <p class="phone">Aziron is a desktop app. These links are for your computer.</p>\n          <p class="more">'),
('Requires an account on an Aziron server. The installers are not signed yet.</p>','Requires an account on an Aziron server. <a href="#unsigned">The installers are not signed yet.</a></p>'),
('<figure class="stage" aria-labelledby="cap">','<figure class="stage" aria-labelledby="cap" aria-describedby="desc">'),
('        <figcaption class="cap" id="cap"><b>Illustration.</b> The project, messages and timings are examples.</figcaption>\n        <p class="vh">Example Aziron Code session. A person asks for a date parsing fix. The first test run fails. After the change, the tests pass. The message box shows Ask mode.</p>','        <p class="vh" id="desc">Example Aziron Code session. A person asks for a date parsing fix. The first test run fails. After the change, the tests pass. The message box shows Ask mode.</p>\n        <figcaption class="cap" id="cap"><b>Illustration.</b> The project, messages and timings are examples.</figcaption>'),
('</svg>fix/date-parsing <span class="a">+14</span>','</svg><span class="br">fix/date-parsing</span><span class="a">+14</span>'),
('<span class="ad">+14 &minus;3</span>','<span class="ad">+14 <span class="d">&minus;3</span></span>'),
('rg parseDate src &middot; exit 0</span>','rg parseDate src</span><span class="ex">exit 0</span>'),
('npm test &middot; exit 1</span>','npm test</span><span class="ex bad">exit 1</span>'),
('npm test &middot; exit 0</span>','npm test</span><span class="ex">exit 0</span>'),
])
print('done')
