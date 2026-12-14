"""Featured image for 'Best B2B data providers without subscription' (Dec 2026): 1600x900 WebP under 100 KB.
Official favicons / wordmarks only (public/compare-logos), BeigeLeads brand symbol. No numbers on the image.
Run: python3 scripts/subfree-blog/build.py   Needs playwright (chromium), Pillow."""
import io, pathlib, base64
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parents[2]
F9,F7="#0F2A1D","#1B4332"; S50,S200="#FBF8F1","#E8DEC6"; P6="#7C3AED"
b64=lambda p:base64.b64encode(p.read_bytes()).decode()
font=b64(ROOT/"node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2")
logo=(ROOT/"public/brand/svg/beigeleads-horizontal-light.svg").read_text()
L=lambda n:b64(ROOT/f"public/compare-logos/{n}")
sym=b64(ROOT/"public/brand/png/beigeleads-symbol-light.png")
tiles=[(840,230,"png",sym,True),(1090,230,"png",L("bookyourdata.png"),False),(1340,230,"png",L("happierleads.png"),False),
       (965,490,"png",L("leadsplease.png"),False),(1215,490,"png",L("contactlists.png"),False)]
t="".join(f'<div class="logo" style="left:{x}px;top:{y}px"><img src="data:image/{ty};base64,{d}" class="{"full" if f else ""}"></div>' for x,y,ty,d,f in tiles)
html=f'''<html><head><style>
@font-face{{font-family:B;src:url(data:font/woff2;base64,{font});font-weight:200 800}}
*{{box-sizing:border-box;margin:0}} body{{width:1600px;height:900px;background:{S50};font-family:B;position:relative;overflow:hidden;color:{F9}}}
h1{{position:absolute;left:90px;top:250px;font-weight:800;font-size:92px;line-height:1;letter-spacing:-2.5px}} h1 em{{font-style:normal;color:{P6}}}
.logo{{position:absolute;width:200px;height:200px;background:#fff;border:2px solid {S200};border-radius:34px;display:flex;align-items:center;justify-content:center;box-shadow:0 18px 40px -22px rgba(15,42,29,.5);overflow:hidden}}
.logo img{{max-width:82%;max-height:70%;display:block}} .logo img.full{{max-width:100%;max-height:100%}}
</style></head><body><div style="position:absolute;left:80px;top:64px;width:260px">{logo}</div>
<h1>5 Best B2B<br>Data Providers<br><em>Without</em><br>Subscriptions</h1>{t}</body></html>'''
out=ROOT/"public/blog-images/best-b2b-data-providers-without-subscription.webp"
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={"width":1600,"height":900}); pg.set_content(html); pg.wait_for_timeout(400); png=pg.screenshot(); b.close()
im=Image.open(io.BytesIO(png)).convert("RGB")
for q in (86,80,74,68,60,52):
    im.save(out,"WEBP",quality=q,method=6)
    if out.stat().st_size<100_000: break
print(out.name,out.stat().st_size//1024,"KB")
