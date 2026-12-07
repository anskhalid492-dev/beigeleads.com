"""Builds lib/ceo-sample.ts from the owner's CEO_Database_USA.xlsx. Only MASKED values are written.
Usage: python3 scripts/ceo-sample/build.py <path-to-xlsx>"""
import sys, re, json, openpyxl
src = sys.argv[1]
N = 25
wb = openpyxl.load_workbook(src, read_only=True)
ws = wb.active
it = ws.iter_rows(values_only=True)
head = list(next(it))
want = [h for h in head]
ix = {h: i for i, h in enumerate(head)}
pool = []
for k, r in enumerate(it):
    if k >= 120000: break
    if r[ix["Email Status"]] == "Verified" and r[ix["Email"]] and r[ix["Industry"]] and r[ix["Website"]]:
        pool.append(r)
step = max(1, len(pool) // (N + 5))
seen, rows = set(), []
for r in pool[::step]:
    c = r[ix["Company"]]
    if c in seen: continue
    seen.add(c); rows.append(r)
    if len(rows) == N: break

def s(v): return "" if v is None or str(v).strip() in ("", "N/A") else str(v).strip()
def mask_email(e):
    e = s(e)
    if "@" not in e: return ""
    return e[0] + "***@" + e.split("@", 1)[1]
def mask_phone(p):
    p = s(p).lstrip("'")
    return re.sub(r"\d(?=\D*\d{0,3}\D*$)", "*", p) if len(re.sub(r"\D", "", p)) >= 4 else ""
def mask_addr(a):
    return re.sub(r"^\s*\d+[\w-]*\s+", "***  ", s(a)).replace("***  ", "*** ")
def mask_li(u):
    u = s(u)
    return "linkedin.com/in/" + u.rstrip("/").split("/")[-1][:1] + "***" if u else ""
def trim(t, n): t = s(t); return t if len(t) <= n else t[:n].rsplit(" ", 1)[0] + "..."
cols = [h for h in head]
out = []
for r in rows:
    row = []
    for h in head:
        v = r[ix[h]]
        if h == "Last Name": row.append(s(v)[:1] + "***" if s(v) else "")
        elif h == "Email": row.append(mask_email(v))
        elif h == "Company Phone": row.append(mask_phone(v))
        elif h == "Company Address": row.append(mask_addr(v))
        elif h == "Person Linkedin Url": row.append(mask_li(v))
        elif h == "Annual Revenue($)": row.append(f"{int(v):,}" if isinstance(v, (int, float)) else "")
        elif h in ("Keywords", "Technologies", "SEO Description"): row.append(trim(v, 160))
        else: row.append(s(v))
    out.append(row)
labels = {"Person Linkedin Url": "Person LinkedIn URL", "Company Linkedin Url": "Company LinkedIn URL", "Facebook Url": "Facebook URL", "Twitter Url": "Twitter URL", "Annual Revenue($)": "Annual Revenue"}
cols = [labels.get(h, h) for h in head]
body = "// Masked sample for the homepage 'Look inside' section (owner-supplied CEO_Database_USA file, 7 Dec 2026).\n// Only masked values are stored: emails x***@domain, last names initial only, personal LinkedIn slug hidden, last four phone digits and house numbers hidden.\n"
body += "export const CEO_COLUMNS = " + json.dumps(cols, indent=1) + " as const;\n"
body += "export const CEO_ROWS: readonly (readonly string[])[] = " + json.dumps(out, indent=1, ensure_ascii=False) + ";\n"
open("lib/ceo-sample.ts", "w").write(body)
print(len(out), "rows", len(cols), "cols")
