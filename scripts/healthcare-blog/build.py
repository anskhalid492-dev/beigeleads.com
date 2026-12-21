"""Featured image for the healthcare database providers article. 1600x900 WebP under 100 KB, no data in it.
Run: python3 scripts/healthcare-blog/build.py   Needs playwright (chromium), Pillow."""
import io, pathlib, base64
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parents[2]
F9,F7,F5,F1="#0F2A1D","#1B4332","#2D6A4F","#D8EADF"
S50,S200,S300="#FBF8F1","#E8DEC6","#D8C9A3"; P6="#7C3AED"
font=base64.b64encode((ROOT/"node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2").read_bytes()).decode()
fav=(ROOT/"public/brand/favicon/favicon.svg").read_text()
logo=(ROOT/"public/brand/svg/beigeleads-horizontal-light.svg").read_text()
def ic(d,c="#fff",w=40):
    return f'<svg width="{w}" height="{w}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{d}</svg>'
HOUSE='<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>'
HEART='<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>'
UT='<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>'
PH='<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>'
GL='<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'
ML='<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 8l8 6 8-6"/>'
def card(x,y,icon,name,sub,hl=False):
    bg=F1 if hl else "#fff"
    chips=f'<i class="k">{ic(PH,F7,24)}</i><i class="k">{ic(GL,F7,24)}</i><i class="k m">{ic(ML,"#fff",24)}</i>'
    return f'''<div class="c" style="left:{x}px;top:{y}px;background:{bg}"><div class="b">{ic(icon,"#fff",46)}</div><div class="t"><span>{name}</span><b>{sub}</b></div><div class="ks">{chips}</div></div>'''
STETH='<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>'
SMILE='<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/>'
cards=card(900,190,STETH,"Doctors","Family medicine")+card(850,410,HEART,"Cardiologists","Specialists",True)+card(920,630,SMILE,"Dentists","Dental practices")
html=f'''<html><head><style>
@font-face{{font-family:B;src:url(data:font/woff2;base64,{font});font-weight:200 800}}
*{{box-sizing:border-box;margin:0}} body{{width:1600px;height:900px;background:{S50};font-family:B;position:relative;overflow:hidden}}
.glow{{position:absolute;left:820px;top:-260px;width:1000px;height:1000px;border-radius:50%;background:radial-gradient(closest-side,{F1},transparent)}}
.ring{{position:absolute;left:1090px;top:330px;width:620px;height:620px;border-radius:50%;border:2px solid {S200}}}
.ring2{{position:absolute;left:760px;top:60px;width:300px;height:300px;border-radius:50%;border:2px solid {S200}}}
h1{{position:absolute;left:90px;top:262px;font-size:106px;line-height:1;font-weight:800;color:{F9};letter-spacing:-3.5px;display:flex;flex-direction:column;align-items:flex-start;gap:20px;width:780px}}
h1 em{{font-style:normal;color:#fff;background:{P6};padding:6px 24px 14px;border-radius:26px;display:inline-block}}
h1 span{{display:block}}
.c{{position:absolute;width:640px;height:176px;border-radius:36px;border:2px solid {S200};display:flex;align-items:center;gap:26px;padding:0 34px;box-shadow:0 28px 46px -24px rgba(15,42,29,.5)}}
.b{{flex:none;width:96px;height:96px;border-radius:28px;background:{F9};display:flex;align-items:center;justify-content:center}}
.t{{flex:1}} .t span{{display:block;font-size:50px;font-weight:800;color:{F9};letter-spacing:-1.2px}}
.t b{{display:block;font-size:28px;font-weight:600;color:{F5};margin-top:2px}}
.ks{{display:flex;flex-direction:column;gap:10px}}
.ks{{flex-direction:row;position:absolute;right:30px;bottom:22px}}
.k{{width:44px;height:44px;border-radius:50%;background:#fff;border:2px solid {S200};display:flex;align-items:center;justify-content:center}}
.k.m{{background:{P6};border-color:{P6}}}
</style></head><body><div class="glow"></div><div class="ring"></div><div class="ring2"></div>
<div style="position:absolute;left:80px;top:64px;width:260px">{logo}</div>
<h1><span>10 Best</span><em>Healthcare</em><span>Database Providers</span></h1>
{cards}
</body></html>'''
out=ROOT/"public/blog-images/best-healthcare-database-providers.webp"
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={"width":1600,"height":900}); pg.set_content(html); pg.wait_for_timeout(400)
    png=pg.screenshot(); b.close()
im=Image.open(io.BytesIO(png)).convert("RGB")
for q in (86,80,74,68,60,52):
    im.save(out,"WEBP",quality=q,method=6)
    if out.stat().st_size<100_000: break
im.save("/home/claude/out/preview.png")
print(out,out.stat().st_size//1024,"KB",q)
