"""Featured image for the "What Is BeigeLeads?" article. 1600x900 WebP under 100 KB.
Run: python3 scripts/whatis-blog/build.py   Needs playwright (chromium), Pillow."""
import io, pathlib, base64
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parents[2]
F9,F7,F5,F1="#0F2A1D","#1B4332","#2D6A4F","#D8EADF"
S50,S100,S200,S300="#FBF8F1","#F4EEDF","#E8DEC6","#D8C9A3"; P6="#7C3AED"
font=base64.b64encode((ROOT/"node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2").read_bytes()).decode()
sym=base64.b64encode((ROOT/"public/brand/png/beigeleads-symbol-light.png").read_bytes()).decode()
logo=(ROOT/"public/brand/svg/beigeleads-horizontal-light.svg").read_text()
cx,cy=1130,450
sats=[(870,170,"Dentists","chip"),(1330,150,"Real estate","chip"),(1450,430,"Germany","chip"),(1330,740,"Australia","chip"),(900,740,"United States","chip"),(830,450,"j***@","mask")]
lines="".join(f'<line x1="{cx}" y1="{cy}" x2="{x}" y2="{y}" stroke="{S300}" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>' for x,y,_,_ in sats)
sat="".join(f'<div class="{k}" style="left:{x}px;top:{y}px">{t}</div>' for x,y,t,k in sats)
rows="".join(f'<i style="width:{w}px"></i>' for w in (170,130,150,110))
html=f'''<html><head><style>
@font-face{{font-family:B;src:url(data:font/woff2;base64,{font});font-weight:200 800}}
*{{box-sizing:border-box;margin:0}} body{{width:1600px;height:900px;background:{S50};font-family:B;position:relative;overflow:hidden}}
.glow{{position:absolute;left:{cx-420}px;top:{cy-420}px;width:840px;height:840px;border-radius:50%;background:radial-gradient(closest-side,{F1},transparent)}}
h1{{position:absolute;left:90px;top:300px;font-size:112px;line-height:.95;font-weight:800;color:{F9};letter-spacing:-3px}}
h1 em{{font-style:normal;color:{P6}}}
svg{{position:absolute;left:0;top:0}}
.core{{position:absolute;left:{cx-95}px;top:{cy-95}px;width:190px;height:190px}} .core img{{width:100%;height:100%;display:block;border-radius:44px;box-shadow:0 30px 60px -20px rgba(15,42,29,.55)}}
.chip,.mask{{position:absolute;transform:translate(-50%,-50%);background:#fff;border:2px solid {S200};color:{F7};padding:14px 26px;border-radius:999px;font-size:30px;font-weight:700;white-space:nowrap;box-shadow:0 10px 24px -14px rgba(15,42,29,.4)}}
.mask{{background:{F9};color:{F1};border-color:{F9};font-family:monospace;font-size:28px}}
.sheet{{position:absolute;left:1060px;top:520px;width:150px}}
</style></head><body><div class="glow"></div>
<svg width="1600" height="900">{lines}</svg>
<div style="position:absolute;left:80px;top:64px;width:260px">{logo}</div>
<h1>What Is<br><em>BeigeLeads?</em></h1>
{sat}
<div class="core"><img src="data:image/png;base64,{sym}"></div>
</body></html>'''
out=ROOT/"public/blog-images/what-is-beigeleads.webp"
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={"width":1600,"height":900}); pg.set_content(html); pg.wait_for_timeout(400)
    png=pg.screenshot(); b.close()
im=Image.open(io.BytesIO(png)).convert("RGB")
for q in (86,80,74,68,60,52):
    im.save(out,"WEBP",quality=q,method=6)
    if out.stat().st_size<100_000: break
print(out,out.stat().st_size//1024,"KB",q)
