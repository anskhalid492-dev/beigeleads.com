"""Featured image (1600x900 WebP, <100 KB) + prospecting template for the marketing-agencies article.
Run: python3 scripts/agency-blog/build.py   Needs playwright (chromium), Pillow, openpyxl."""
import io, pathlib, base64
from playwright.sync_api import sync_playwright
from PIL import Image
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment

ROOT = pathlib.Path(__file__).resolve().parents[2]
F9, F7, F5 = "#0F2A1D", "#1B4332", "#2D6A4F"
S50, S100, S200, S300 = "#FBF8F1", "#F4EEDF", "#E8DEC6", "#D8C9A3"
P6 = "#7C3AED"
font = base64.b64encode((ROOT/"node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2").read_bytes()).decode()
logo = (ROOT/"public/brand/svg/beigeleads-horizontal-light.svg").read_text()
chips = ["Dentists","Restaurants","Hotels","HVAC","Real estate","Med spas","Roofing","Plumbing","Gyms","E-commerce"]
chip_html = "".join(f'<span class="chip">{c}</span>' for c in chips)
rows = "".join(f'<div class="r"><i></i><b style="width:{w}px"></b><b class="s" style="width:{v}px"></b></div>' for w,v in [(150,70),(120,90),(170,60),(100,80),(140,100)])
html = f'''<html><head><style>
@font-face{{font-family:B;src:url(data:font/woff2;base64,{font});font-weight:200 800}}
*{{box-sizing:border-box;margin:0}} body{{width:1600px;height:900px;background:{S50};font-family:B;position:relative;overflow:hidden}}
.logo{{position:absolute;left:80px;top:64px;width:260px}} .logo svg{{width:100%;height:auto}}
h1{{position:absolute;left:80px;top:190px;width:820px;font-size:92px;line-height:.98;font-weight:800;color:{F9};letter-spacing:-2px}}
h1 em{{font-style:normal;color:{P6}}}
.chips{{position:absolute;left:80px;bottom:80px;width:780px;display:flex;flex-wrap:wrap;gap:12px}}
.chip{{background:{S100};border:2px solid {S200};color:{F7};padding:10px 20px;border-radius:999px;font-size:26px;font-weight:600}}
.panel{{position:absolute;right:70px;top:90px;width:560px;height:720px;border-radius:40px;background:{F9};padding:44px}}
.panel .t{{color:{S200};font-size:26px;font-weight:600;margin-bottom:26px}}
.r{{display:flex;align-items:center;gap:16px;background:{F7};border-radius:20px;padding:20px 24px;margin-bottom:16px}}
.r i{{width:42px;height:42px;border-radius:50%;background:{F5}}} .r b{{height:14px;border-radius:7px;background:{S200}}} .r b.s{{background:{S300};opacity:.6}}
.pin{{position:absolute;right:120px;bottom:130px;background:{P6};color:#fff;border-radius:22px;padding:18px 28px;font-size:30px;font-weight:700}}
</style></head><body>
<div class="logo">{logo}</div>
<h1>How Marketing Agencies Can Use BeigeLeads to <em>Find Prospects</em></h1>
<div class="chips">{chip_html}</div>
<div class="panel"><div class="t">Prospect list: one industry, one place</div>{rows}</div>
<div class="pin">Campaign plan</div></body></html>'''
out = ROOT/"public/blog-images/marketing-agencies-find-prospects.webp"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width":1600,"height":900}); pg.set_content(html); pg.wait_for_timeout(400)
    png = pg.screenshot(); b.close()
im = Image.open(io.BytesIO(png)).convert("RGB")
for q in (82,72,62,52):
    im.save(out, "WEBP", quality=q, method=6)
    if out.stat().st_size < 100_000: break
print(out, out.stat().st_size)

cols = ["Business name","Website","Industry","City","State or region","Contact name","Contact role","Email","Phone","Observation","Offer","Status","Last contacted","Next step"]
wb = openpyxl.Workbook(); ws = wb.active; ws.title = "Prospects"; ws.append(cols)
ws.append(["EXAMPLE ONLY: Sample Dental Practice","example-practice.test","Dentists","Springfield","IL","Dr. Example","Owner","name@example-practice.test","(555) 010-0000","Opening hours not shown on mobile","Local SEO audit","Contacted","2027-01-05","Follow up in 4 days"])
for i,c in enumerate(cols,1):
    x = ws.cell(1,i); x.font = Font(bold=True,color="FFFFFF"); x.fill = PatternFill("solid",fgColor="1B4332"); x.alignment = Alignment(wrap_text=True,vertical="center")
    ws.column_dimensions[x.column_letter].width = 22
ws.freeze_panes = "A2"
wb.save(ROOT/"public/downloads/agency-prospecting-template.xlsx"); print("xlsx ok")
