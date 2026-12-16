"""Featured image for the CTO email address guide. 1600x900 WebP under 100 KB, no data in it.
Run: python3 scripts/buyguide-blog/build.py   Needs playwright (chromium), Pillow."""
import io, pathlib, base64
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parents[2]
F9,F7,F5,F1="#0F2A1D","#1B4332","#2D6A4F","#D8EADF"
S50,S200,S300="#FBF8F1","#E8DEC6","#D8C9A3"; P6="#7C3AED"
font=base64.b64encode((ROOT/"node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2").read_bytes()).decode()
logo=(ROOT/"public/brand/svg/beigeleads-horizontal-light.svg").read_text()
html=f'''<html><head><style>
@font-face{{font-family:B;src:url(data:font/woff2;base64,{font});font-weight:200 800}}
*{{box-sizing:border-box;margin:0}} body{{width:1600px;height:900px;background:{S50};font-family:B;position:relative;overflow:hidden}}
.glow{{position:absolute;left:900px;top:-240px;width:900px;height:900px;border-radius:50%;background:radial-gradient(closest-side,{F1},transparent)}}
h1{{position:absolute;left:90px;top:200px;font-size:104px;line-height:.98;font-weight:800;color:{F9};letter-spacing:-3px;width:1300px}}
h1 em{{font-style:normal;color:{P6}}}
.card{{position:absolute;left:90px;top:610px;height:120px;width:760px;border-radius:28px;background:{F9};display:flex;align-items:center;padding:0 40px;gap:26px;box-shadow:0 22px 40px -20px rgba(15,42,29,.6)}}
.card svg{{flex:none}}
.card span{{font-size:44px;font-weight:700;color:{S50};letter-spacing:-.5px}}
.card i{{font-style:normal;color:{S300}}}
.tag{{position:absolute;left:880px;top:640px;font-size:30px;font-weight:700;color:{F7};background:{F1};border-radius:999px;padding:16px 30px}}
</style></head><body><div class="glow"></div>
<div style="position:absolute;left:80px;top:64px;width:260px">{logo}</div>
<h1>How to Find<br><em>CTO Email</em> Addresses</h1>
<div class="card"><svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="{S50}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11a8 8 0 1 0 16 0a8 8 0 1 0-16 0M21 21l-4.3-4.3"/></svg><span>cto@<i>company.com</i></span></div>
<div class="tag">7 methods &middot; 2027</div>
</body></html>'''
out=ROOT/"public/blog-images/how-to-find-cto-email-addresses.webp"
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={"width":1600,"height":900}); pg.set_content(html); pg.wait_for_timeout(400)
    png=pg.screenshot(); b.close()
im=Image.open(io.BytesIO(png)).convert("RGB")
for q in (86,80,74,68,60,52):
    im.save(out,"WEBP",quality=q,method=6)
    if out.stat().st_size<100_000: break
print(out,out.stat().st_size//1024,"KB",q)
