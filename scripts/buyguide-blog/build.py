"""Featured image for the first-time buyer's guide. 1600x900 WebP under 100 KB, no data in it.
Run: python3 scripts/buyguide-blog/build.py   Needs playwright (chromium), Pillow."""
import io, pathlib, base64
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parents[2]
F9,F7,F5,F1="#0F2A1D","#1B4332","#2D6A4F","#D8EADF"
S50,S200,S300="#FBF8F1","#E8DEC6","#D8C9A3"; P6="#7C3AED"
font=base64.b64encode((ROOT/"node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2").read_bytes()).decode()
logo=(ROOT/"public/brand/svg/beigeleads-horizontal-light.svg").read_text()
steps=[("Find","M3 11a8 8 0 1 0 16 0a8 8 0 1 0-16 0M21 21l-4.3-4.3"),("Preview","M2 12s4-7 10-7s10 7 10 7s-4 7-10 7s-10-7-10-7M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0"),("Cart","M3 4h2l2 11h11l2-8H6M9 20a1 1 0 1 0 2 0a1 1 0 1 0-2 0M16 20a1 1 0 1 0 2 0a1 1 0 1 0-2 0"),("Pay once","M5 12l4 4L19 7"),("Email","M3 6h18v12H3zM3 7l9 7l9-7"),("Download","M12 4v11M7 11l5 5l5-5M5 20h14")]
x0,gap,y=110,262,640
nodes="";lines=""
for i,(t,d) in enumerate(steps):
    cx=x0+i*gap+60
    if i<len(steps)-1: lines+=f'<line x1="{cx+46}" y1="{y}" x2="{cx+gap-46}" y2="{y}" stroke="{S300}" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>'
    last=i==len(steps)-1
    bg=P6 if i==3 else F9
    nodes+=f'<div class="n" style="left:{cx}px;top:{y}px"><b style="background:{bg}"><svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="{S50}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="{d}"/></svg></b><span>{t}</span></div>'
html=f'''<html><head><style>
@font-face{{font-family:B;src:url(data:font/woff2;base64,{font});font-weight:200 800}}
*{{box-sizing:border-box;margin:0}} body{{width:1600px;height:900px;background:{S50};font-family:B;position:relative;overflow:hidden}}
.glow{{position:absolute;left:880px;top:-260px;width:900px;height:900px;border-radius:50%;background:radial-gradient(closest-side,{F1},transparent)}}
h1{{position:absolute;left:90px;top:190px;font-size:104px;line-height:.98;font-weight:800;color:{F9};letter-spacing:-3px;width:1300px}}
h1 em{{font-style:normal;color:{P6}}}
svg.l{{position:absolute;left:0;top:0}}
.n{{position:absolute;transform:translate(-50%,-50%);text-align:center}}
.n b{{display:flex;width:92px;height:92px;border-radius:26px;align-items:center;justify-content:center;margin:0 auto;box-shadow:0 18px 34px -16px rgba(15,42,29,.55)}}
.n span{{display:block;margin-top:16px;font-size:28px;font-weight:700;color:{F7}}}
</style></head><body><div class="glow"></div>
<svg class="l" width="1600" height="900">{lines}</svg>
<div style="position:absolute;left:80px;top:64px;width:260px">{logo}</div>
<h1>Buying B2B Data<br>for the <em>First Time?</em></h1>
{nodes}
</body></html>'''
out=ROOT/"public/blog-images/how-to-buy-b2b-email-lists.webp"
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={"width":1600,"height":900}); pg.set_content(html); pg.wait_for_timeout(400)
    png=pg.screenshot(); b.close()
im=Image.open(io.BytesIO(png)).convert("RGB")
for q in (86,80,74,68,60,52):
    im.save(out,"WEBP",quality=q,method=6)
    if out.stat().st_size<100_000: break
print(out,out.stat().st_size//1024,"KB",q)
