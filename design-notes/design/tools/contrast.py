import math
def oklch(L,C,h):
    a=C*math.cos(math.radians(h)); b=C*math.sin(math.radians(h))
    l=(L+0.3963377774*a+0.2158037573*b)**3
    m=(L-0.1055613458*a-0.0638541728*b)**3
    s=(L-0.0894841775*a-1.2914855480*b)**3
    r=4.0767416621*l-3.3077115913*m+0.2309699292*s
    g=-1.2684380046*l+2.6097574011*m-0.3413193965*s
    bl=-0.0041960863*l-0.7034186147*m+1.7076147010*s
    return [max(0,min(1,x)) for x in (r,g,bl)]  # linear
def hexlin(h):
    h=h.lstrip('#'); v=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return [x/12.92 if x<=0.04045 else ((x+0.055)/1.055)**2.4 for x in v]
def lum(c): return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]
def cr(a,b):
    x,y=lum(a),lum(b)
    if x<y:x,y=y,x
    return (x+0.05)/(y+0.05)
def enc(c):
    return '#%02x%02x%02x'%tuple(round(255*(12.92*x if x<=0.0031308 else 1.055*x**(1/2.4)-0.055)) for x in c)
W=hexlin('#ffffff')
lbg=oklch(.984,.003,248); ltext=oklch(.208,.04,266); lmut=oklch(.46,.035,262); lbor=oklch(.929,.013,255)
lpri=oklch(.511,.262,269.3)
dbg=oklch(.2101,.0318,264.6645); dtext=oklch(.9842,.0034,247.8575); dmut=oklch(.76,.025,258); dpri=oklch(.5461,.2152,262.8809)
dcard=oklch(.25,.03,265)
rows=[
('light text on bg',ltext,lbg),('light muted on bg',lmut,lbg),('white on primary (button)',W,lpri),
('link #3443f9 on bg',hexlin('#3443f9'),lbg),('success #056b40 on bg',hexlin('#056b40'),lbg),
('warning #93370d on bg',hexlin('#93370d'),lbg),('code text on code bg',hexlin('#e2e8f0'),hexlin('#020617')),
('primary on bg (focus ring, 3:1 needed)',lpri,lbg),('border on bg (1.4 ok, decorative)',lbor,lbg),
('dark text on bg',dtext,dbg),('dark muted on bg',dmut,dbg),('white on dark primary (button)',W,dpri),
('dark link #8fa0ff on bg',hexlin('#8fa0ff'),dbg),('dark text on card',dtext,dcard),
('dark primary on dark bg (needs 3:1 as ring)',dpri,dbg),
]
print('hex light bg',enc(lbg),'text',enc(ltext),'muted',enc(lmut),'primary',enc(lpri),'| dark bg',enc(dbg),'text',enc(dtext),'muted',enc(dmut),'primary',enc(dpri),'card',enc(dcard))
for n,a,b in rows: print('%5.2f  %s'%(cr(a,b),n))
