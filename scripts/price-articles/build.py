"""Images for the two pricing articles (Dec 2026): 2 featured images (1600x900) + 2 charts (1600x900), WebP.
All numbers on the charts are published plan prices as recorded in lib/compare/* (read 5-6 Dec 2026) or plain arithmetic on them.
Run: python3 scripts/price-articles/build.py   Needs playwright (chromium), Pillow."""
import io, pathlib, base64
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parents[2]
F9,F7,F5,F1="#0F2A1D","#1B4332","#2D6A4F","#D8EADF"
S50,S100,S200,S300="#FBF8F1","#F4EEDF","#E8DEC6","#D8C9A3"; P6="#7C3AED"
b64=lambda p:base64.b64encode(p.read_bytes()).decode()
font=b64(ROOT/"node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2")
sym=b64(ROOT/"public/brand/png/beigeleads-symbol-light.png")
apollo=b64(ROOT/"public/compare-logos/apollo.webp"); uplead=b64(ROOT/"public/compare-logos/uplead.png"); lusha=b64(ROOT/"public/compare-logos/lusha.png")
logo=(ROOT/"public/brand/svg/beigeleads-horizontal-light.svg").read_text()
LG=f'<div style="position:absolute;left:80px;top:64px;width:260px">{logo}</div>'
CSS=f'''@font-face{{font-family:B;src:url(data:font/woff2;base64,{font});font-weight:200 800}}
*{{box-sizing:border-box;margin:0}} body{{width:1600px;height:900px;background:{S50};font-family:B;position:relative;overflow:hidden;color:{F9}}}
h1{{position:absolute;left:90px;font-weight:800;line-height:.98;letter-spacing:-3px;color:{F9}}} h1 em{{font-style:normal;color:{P6}}}
.logo{{position:absolute;background:#fff;border:2px solid {S200};border-radius:36px;display:flex;align-items:center;justify-content:center;box-shadow:0 18px 40px -22px rgba(15,42,29,.5)}}
.logo img{{max-width:78%;max-height:60%;display:block}}'''
def shot(html,name):
    out=ROOT/f"public/blog-images/{name}.webp"
    with sync_playwright() as p:
        b=p.chromium.launch(); pg=b.new_page(viewport={"width":1600,"height":900}); pg.set_content(html); pg.wait_for_timeout(400)
        png=pg.screenshot(); b.close()
    im=Image.open(io.BytesIO(png)).convert("RGB")
    for q in (86,80,74,68,60,52):
        im.save(out,"WEBP",quality=q,method=6)
        if out.stat().st_size<100_000: break
    print(out.name,out.stat().st_size//1024,"KB")

# 1. featured: What $100 gets you (three real logos)
lg="".join(f'<div class="logo" style="left:{x}px;top:{y}px;width:230px;height:230px"><img src="data:image/{t};base64,{d}"></div>' for x,y,t,d in ((900,150,"png",sym),(1170,150,"webp",apollo),(1035,420,"png",uplead)))
shot(f'<html><head><style>{CSS} h1{{top:250px;font-size:118px}} .logo:first-child img{{max-width:100%;max-height:100%;border-radius:36px}}</style></head><body>{LG}<h1>What <em>$100</em><br>Gets You in<br>B2B Data</h1>{lg}'
     f'<div style="position:absolute;left:900px;top:700px;font-size:34px;font-weight:700;color:{F7}">BeigeLeads · Apollo · UpLead</div></body></html>',"what-100-dollars-b2b-data")

# 2. featured: one-time vs subscription (flat line vs rising steps, no numbers)
pts_sub=" ".join(f"{900+i*60},{700-i*40}" for i in range(0,11))
shot(f'<html><head><style>{CSS} h1{{top:230px;font-size:104px}}</style></head><body>{LG}<h1>One-Time<br>vs <em>Subscription</em><br>B2B Data</h1>'
     f'<svg width="1600" height="900" style="position:absolute;left:0;top:0"><line x1="880" y1="720" x2="1540" y2="720" stroke="{S300}" stroke-width="3"/>'
     f'<polyline points="{pts_sub}" fill="none" stroke="{P6}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'
     f'<line x1="900" y1="640" x2="1320" y2="640" stroke="{F9}" stroke-width="10" stroke-linecap="round"/></svg>'
     f'<div class="logo" style="left:1500px;top:530px;width:0;height:0;border:0;box-shadow:none"></div>'
     f'<div style="position:absolute;left:900px;top:560px;font-size:30px;font-weight:700;color:{F9}">Pay once</div>'
     f'<div style="position:absolute;left:1020px;top:290px;font-size:30px;font-weight:700;color:{P6}">Pay every month</div>'
     f'<div class="logo" style="left:1360px;top:560px;width:130px;height:130px;border-radius:30px;background:{F9}"><img src="data:image/png;base64,{sym}" style="max-width:100%;max-height:100%;border-radius:30px"></div></body></html>',"one-time-vs-subscription-b2b-data")

# 3. chart: cash needed to start
bars=[("BeigeLeads: Germany list, Starter package",49,F5),("Lusha Starter, monthly billing",49.9,S300),("UpLead Essentials, monthly billing",99,S300),("Lusha Starter, billed annually",449.1,S300),("Apollo Basic, billed annually (1 user)",588,S300),("UpLead Essentials, billed annually",888,S300)]
mx=900; rows="".join(f'<div style="position:absolute;left:90px;top:{190+i*100}px;width:1420px"><div style="font-size:26px;font-weight:600;color:{F7};margin-bottom:8px">{n}</div><div style="display:flex;align-items:center;gap:20px"><div style="height:34px;border-radius:17px;background:{c};width:{max(v/mx*1000,14):.0f}px"></div><div style="font-size:30px;font-weight:800">${v:,.2f}</div></div></div>' for i,(n,v,c) in enumerate(bars))
shot(f'<html><head><style>{CSS}</style></head><body><div style="position:absolute;left:90px;top:56px;font-size:48px;font-weight:800;letter-spacing:-1px">Cash needed to start, in US dollars</div><div style="position:absolute;left:90px;top:118px;font-size:24px;color:{F7}">Published plan prices as read 5-6 Dec 2026. One list is not the same product as a plan. Check each vendor page.</div>{rows}</body></html>',"chart-cash-to-start")

# 4. chart: cumulative cost over 24 months
W,H,x0,y0=1300,480,200,640
def X(m): return x0+m/24*W*0.9
def Y(v): return y0-v/2500*H
def line(f,c,w=8): return f'<polyline points="{" ".join(f"{X(m):.0f},{Y(f(m)):.0f}" for m in range(0,25))}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>'
def steps(v): 
    pts=[];  
    for m in range(0,25): pts.append((m,v*(1 if m<12 else 2) if m>0 else v))
    return pts
ap=" ".join(f"{X(m):.0f},{Y(v):.0f}" for m,v in [(0,588),(11.99,588),(12,1176),(24,1176)])
grid="".join(f'<line x1="{x0}" y1="{Y(v):.0f}" x2="{x0+W*0.9:.0f}" y2="{Y(v):.0f}" stroke="{S200}" stroke-width="2"/><text x="{x0-16}" y="{Y(v)+8:.0f}" text-anchor="end" font-size="24" fill="{F7}">${v:,}</text>' for v in (0,500,1000,1500,2000,2500))
xl="".join(f'<text x="{X(m):.0f}" y="{y0+44}" text-anchor="middle" font-size="24" fill="{F7}">{m}</text>' for m in (0,6,12,18,24))
leg=[("UpLead Essentials, monthly: $99 a month",P6),("Lusha Pro, monthly: $69.90 a month",F5),("Apollo Basic, annual billing: $588 a year",S300),("BeigeLeads Germany list, Starter: $49 once",F9)]
lg="".join(f'<div style="display:flex;align-items:center;gap:14px;font-size:26px;font-weight:600;color:{F7}"><span style="width:34px;height:10px;border-radius:5px;background:{c};display:inline-block"></span>{t}</div>' for t,c in leg)
shot(f'<html><head><style>{CSS}</style></head><body><div style="position:absolute;left:90px;top:40px;font-size:48px;font-weight:800;letter-spacing:-1px">Total spent over 24 months, one seat or one list</div>'
     f'<div style="position:absolute;left:90px;top:104px;font-size:24px;color:{F7}">Published prices read 5-6 Dec 2026. Arithmetic only: price x months. Month 0 = the first payment.</div>'
     f'<svg width="1600" height="900" style="position:absolute;left:0;top:0;font-family:B">{grid}{xl}<text x="{x0+W*0.45:.0f}" y="{y0+78}" text-anchor="middle" font-size="24" fill="{F7}">Months</text>'
     f'{line(lambda m:99*max(m,1) if m>0 else 99,P6)}{line(lambda m:69.9*max(m,1) if m>0 else 69.9,F5)}<polyline points="{ap}" fill="none" stroke="{S300}" stroke-width="8"/>{line(lambda m:49,F9)}</svg>'
     f'<div style="position:absolute;left:{x0}px;top:770px;display:flex;gap:18px 40px;flex-wrap:wrap;width:1300px;font-size:22px">{lg}</div></body></html>',"chart-24-month-cost")
