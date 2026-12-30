#!/usr/bin/env python3
"""Builds the JNI-branded PDFs in assets/pdf/ (price list + three sample reports).

Edit PRICES / the report data below, then run:  python3 tools/pdf/build.py
Needs Node with Playwright (Chromium) to print the pages.
The AIIC logo is shown while assets/images/aiic-logo.svg exists. Remove that file and rebuild to take it off.
"""
import html, pathlib, subprocess, tempfile

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / "assets/pdf"
IMG = ROOT / "assets/images"
AIIC = IMG / "aiic-logo.svg"

PHONE = "+44 7544 011035"
EMAIL = "info@jniinventories.com"
WEB = "www.jniinventories.com"
PRICES = [(1, 130), (2, 150), (3, 170), (4, 190), (5, 210)]
MID_TERM = 45

e = html.escape
uri = lambda p: pathlib.Path(p).as_uri()
photo = lambda n: uri(HERE / "photos" / f"{n}.jpg")
aiic = lambda cls="aiic": f'<img class="{cls}" src="{uri(AIIC)}" alt="AIIC">' if AIIC.exists() else ""

CSS = """
@font-face{font-family:Lato;font-weight:400;src:url(%(f)s/lato-latin-400-normal.woff2)}
@font-face{font-family:Lato;font-weight:700;src:url(%(f)s/lato-latin-700-normal.woff2)}
@font-face{font-family:Lato;font-weight:900;src:url(%(f)s/lato-latin-900-normal.woff2)}
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font:400 9.6pt/1.5 Lato;color:#2b343a;-webkit-print-color-adjust:exact}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;padding:34mm 18mm 24mm}
.page:last-child{page-break-after:auto}
.head{position:absolute;left:18mm;right:18mm;top:12mm;display:flex;justify-content:space-between;align-items:center;padding-bottom:5mm;border-bottom:.35mm solid #e8dfcf}
.head img.logo{height:10mm}.head .r{display:flex;align-items:center;gap:4mm;font-size:8.2pt;color:#5f6971;text-align:right}
.head .aiic{height:7.5mm}
.foot{position:absolute;left:18mm;right:18mm;bottom:10mm;display:flex;justify-content:space-between;font-size:7.8pt;color:#5f6971;border-top:.35mm solid #e8dfcf;padding-top:3mm}
h1{font-weight:900;font-size:31pt;line-height:1.05;letter-spacing:-.02em;color:#2f383f}
h2{font-weight:900;font-size:16pt;line-height:1.2;letter-spacing:-.01em;color:#2f383f;margin-bottom:3mm}
h3{font-weight:700;font-size:10.5pt;color:#2f383f;margin:6mm 0 2mm}
p{margin-bottom:2.5mm}
table{width:100%%;border-collapse:collapse;font-size:8.7pt;line-height:1.42}
th{background:#2f383f;color:#fff;font-weight:700;text-align:left;padding:2mm 2.5mm}
td{padding:2.1mm 2.5mm;vertical-align:top;border-bottom:.25mm solid #ece5d8}
td:first-child{font-weight:700;color:#2f383f}
tr.sec td{background:#fbf3e2}
.kv td:first-child{width:42mm;color:#5f6971;font-weight:400}.kv td:last-child{font-weight:700}
.two{display:grid;grid-template-columns:1fr 1fr;gap:8mm}
.three{display:grid;grid-template-columns:1fr 1.1fr 1.2fr;gap:6mm}
.photos{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-bottom:6mm}
figure{position:relative}figure img{width:100%%;height:56mm;object-fit:cover;display:block}
.stamp{position:absolute;right:2mm;bottom:8.5mm;background:rgba(35,43,48,.82);color:#fff;font-size:7.4pt;padding:.8mm 2mm}
figcaption{font-size:7.8pt;color:#5f6971;padding-top:1.4mm;height:6.5mm}
.tag{display:inline-block;font-weight:700;font-size:8pt;padding:.4mm 2mm;white-space:nowrap;background:#f7e6c4;color:#57400f}
.tag.w{background:#efc26c;color:#3f2d06}.tag.b{background:#f4dcd6;color:#7d2a1a}.tag.n{background:#e4e7ea;color:#3c464d}
.note{background:#fbf3e2;padding:4mm 5mm;font-size:8.8pt;margin-top:5mm}.note p:last-child{margin:0}
.sign{display:grid;grid-template-columns:1fr 1fr;gap:10mm;margin-top:8mm}
.sign div{border-top:.35mm solid #5f6971;padding-top:2mm;font-size:8.4pt;color:#5f6971;margin-top:14mm}
/* cover */
.cover{padding:0;background:#fff}
.cover .top{position:absolute;left:18mm;right:18mm;top:17mm;display:flex;justify-content:space-between;align-items:center}
.cover .top img.logo{height:19mm}.cover .aiic{height:13mm}
.roof{position:absolute;left:18mm;top:50mm;width:174mm;height:132mm}
.roof svg{position:absolute;inset:0;width:100%%;height:100%%}
.roof .ph{position:absolute;left:0;right:0;top:27mm;bottom:0;clip-path:polygon(50%% 0,100%% 31%%,100%% 100%%,0 100%%,0 31%%);background-size:cover;background-position:center}
.cover .txt{position:absolute;left:0;right:0;top:158mm;bottom:0;padding:34mm 18mm 0;background:#e7bd70;color:#232b30}
.cover .kv td{border-color:#c99b48;padding-left:0}.cover .kv td:first-child{color:#232b30}
.cover .txt p{font-size:11.5pt;color:#232b30;margin:2.5mm 0 6mm}
.cover .foot{color:#232b30;border-color:#c99b48}
.roof{z-index:1}
.sample{display:inline-block;background:#2f383f;color:#fff;font-weight:900;font-size:9pt;padding:1mm 3.5mm;margin-bottom:4mm}
""" % {"f": uri(ROOT / "assets/fonts")}

LOGO = f'<img class="logo" src="{uri(IMG / "jni-logo.svg")}" alt="JNI Inventories">'
ROOF = ('<svg viewBox="0 0 174 132" preserveAspectRatio="none">'
        '<path d="M87 0L174 32.5V48L87 15.5L0 48V32.5Z" fill="#5f6971"/></svg>')


def foot(n, label):
    return f'<div class="foot"><span>{PHONE} &nbsp; {EMAIL} &nbsp; {WEB}</span><span>{label}</span><span>Page {n}</span></div>'


def page(n, title, body):
    return (f'<section class="page"><div class="head">{LOGO}<div class="r"><span>{title}<br>Sample report</span>{aiic()}</div></div>'
            f'{body}{foot(n, "Fictional property, for illustration only")}</section>')


def cover(title, sub, pic, rows):
    kv = "".join(f"<tr><td>{a}</td><td>{b}</td></tr>" for a, b in rows)
    half = len(rows) // 2
    t = lambda rs: '<table class="kv">' + "".join(f"<tr><td>{a}</td><td>{b}</td></tr>" for a, b in rs) + "</table>"
    return (f'<section class="page cover"><div class="top">{LOGO}{aiic()}</div>'
            f'<div class="roof">{ROOF}<div class="ph" style="background-image:url({photo(pic)})"></div></div>'
            f'<div class="txt"><span class="sample">SAMPLE</span><h1>{title}</h1><p>{sub}</p><div class="two">{t(rows[:half])}{t(rows[half:])}</div></div>'
            f'{foot(1, "Fictional property, for illustration only")}</section>')


def table(head, rows, widths=()):
    cols = "".join(f'<col style="width:{w}%">' for w in widths)
    th = "".join(f"<th>{h}</th>" for h in head)
    tr = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    return f"<table><colgroup>{cols}</colgroup><tr>{th}</tr>{tr}</table>"


def photos(*items):
    return '<div class="photos">' + "".join(
        f'<figure><img src="{photo(n)}"><span class="stamp">{t}</span><figcaption>{c}</figcaption></figure>' for n, t, c in items) + "</div>"


G = '<span class="tag">Good</span>'
N = '<span class="tag">As new</span>'
F = '<span class="tag w">Fair</span>'
P = '<span class="tag b">Poor</span>'
OK = '<span class="tag">None seen</span>'
SAME = '<span class="tag">No change</span>'
TEN = '<span class="tag b">Tenant</span>'
LL = '<span class="tag n">Landlord</span>'
FWT = '<span class="tag w">Fair wear and tear</span>'
ADDR = "Flat 4, Example House, London"
W = (7, 21, 46, 13, 13)
H = ("Ref", "Item", "Description", "Condition", "Clean")


def check_in():
    T = "Inventory and Check-In Report"
    d = "12 Jan 2026"
    s = cover("Inventory &amp;<br>Check-In Report", ADDR, "living", [
        ("Inspection date", "12 January 2026"), ("Property type", "1 bedroom flat, furnished"),
        ("Prepared for", "Sample Landlord"), ("Tenancy starts", "12 January 2026")])
    s += page(2, T, f"""
<h2>About this report</h2>
<p>This is an independent record of the property, its contents and their condition on the date of inspection. It is the reference point for the check-out report at the end of the tenancy.</p>
<p>Tenants should read it carefully and tell us in writing about anything they disagree with within seven days of moving in.</p>
<div class="two"><div><h3>Condition</h3>{table(("Rating","Meaning"),[(N,"Unused, no marks"),(G,"Light signs of use"),(F,"Visible wear, still serviceable"),(P,"Damaged or not working")],(34,66))}</div>
<div><h3>Cleanliness</h3>{table(("Rating","Meaning"),[('<span class="tag">Professional</span>',"Cleaned to a professional standard"),('<span class="tag">Domestic</span>',"Clean to a good household standard"),('<span class="tag w">Needs cleaning</span>',"Dust, marks or residue present")],(42,58))}</div></div>
<h3>Summary of condition</h3>
{table(("Area","Overview","Condition","Clean"),[
("Walls and ceilings","Painted throughout. Minor scuffs in the living room, noted at 1.1.",G,"Professional"),
("Flooring","Carpet in living room and bedroom, wood-effect floor in kitchen, tiles in bathroom.",G,"Professional"),
("Windows","Double glazed. All open, close and lock.",G,"Professional"),
("Appliances","Powered on and seen working at the time of inspection.",G,"Professional")],(22,50,13,15))}
<div class="three"><div><h3>Meter readings</h3>{table(("Meter","Reading"),[("Electric","04182.6"),("Gas","01937.2"),("Water","00415.0")])}</div>
<div><h3>Keys handed over</h3>{table(("Key","Qty"),[("Communal door fob","2"),("Front door, mortice","2"),("Front door, cylinder","2"),("Window keys","1")],(76,24))}</div>
<div><h3>Safety alarms</h3>{table(("Alarm","Tested"),[("Smoke, hallway","Sounded"),("Heat, kitchen","Sounded"),("Carbon monoxide, boiler","Sounded")],(64,36))}</div></div>""")
    s += page(3, T, "<h2>1. Living room</h2>" + photos(("living", f"{d} 10:14", "1. General view"), ("sofa", f"{d} 10:16", "1.5 Sofa, 1.6 coffee tables")) + table(H, [
        ("1.1", "Walls", "Painted pale green. Two light scuffs at waist height, left of window.", G, "Yes"),
        ("1.2", "Ceiling and lights", "Painted white. Fitting tested and working.", G, "Yes"),
        ("1.3", "Flooring", "Woven carpet, natural colour. No stains or burns.", G, "Yes"),
        ("1.4", "Curtains", "Pair, beige, full length, on a pole. All hooks present.", G, "Yes"),
        ("1.5", "Sofa", "Three-seat, grey fabric, wooden legs. Four scatter cushions and one white throw.", G, "Yes"),
        ("1.6", "Coffee tables", "Two round, brown wood. Faint ring mark to top of the smaller table.", F, "Yes"),
        ("1.7", "Floor lamp", "Fabric shade. Tested and working.", G, "Yes"),
        ("1.8", "Framed prints", "Two, wooden frames, glazed. No chips to frames.", N, "Yes"),
        ("1.9", "House plants", "Two large, in pots. Healthy.", G, "Yes")], W))
    s += page(4, T, "<h2>2. Kitchen</h2>" + photos(("kitchen", f"{d} 10:31", "2. General view"), ("hob", f"{d} 10:33", "2.4 Hob and worktop")) + table(H, [
        ("2.1", "Walls and splashback", "Painted grey. No grease marks.", G, "Yes"),
        ("2.2", "Units", "White gloss wall and base units. All doors and hinges aligned.", G, "Yes"),
        ("2.3", "Worktop", "Marble effect. Small chip to front edge, about 5 mm, right of hob.", F, "Yes"),
        ("2.4", "Hob", "Gas, stainless steel. All burners lit. No burnt residue.", G, "Yes"),
        ("2.5", "Oven", "Built in, white. Interior, racks and door glass clean.", G, "Yes"),
        ("2.6", "Microwave", "Built in, white. Turntable present. Powered on.", G, "Yes"),
        ("2.7", "Extractor", "Runs on all speeds. Filter clean.", G, "Yes"),
        ("2.8", "Cookware", "One orange casserole with lid, one steel stockpot with lid.", G, "Yes")], W))
    s += page(5, T, "<h2>3. Bedroom</h2>" + photos(("bedroom", f"{d} 10:47", "3. General view"), ("bed", f"{d} 10:49", "3.3 Bed and headboard")) + table(H, [
        ("3.1", "Walls", "Painted charcoal. One filled hole above the headboard.", G, "Yes"),
        ("3.2", "Curtains", "Grey, full length. All hooks present.", G, "Yes"),
        ("3.3", "Bed", "King size, cream upholstered frame and headboard. No marks.", N, "Yes"),
        ("3.4", "Mattress", "King size. Protector fitted. No stains.", G, "Yes"),
        ("3.5", "Bedside tables", "Two, white, two drawers each. Drawers run freely.", G, "Yes"),
        ("3.6", "Table lamps", "Two, white shades. Tested and working.", G, "Yes"),
        ("3.7", "Stools", "Two, grey faux fur, gold-coloured legs.", G, "Yes"),
        ("3.8", "Rug", "Striped, grey and white. Light flattening at the foot of the bed.", F, "Yes")], W))
    s += page(6, T, "<h2>4. Bathroom</h2>" + photos(("bathroom", f"{d} 11:02", "4. General view"), ("basin", f"{d} 11:04", "4.3 Basin and mirror")) + table(H, [
        ("4.1", "Walls and tiles", "White tiles. Grout and sealant intact, no mould.", G, "Yes"),
        ("4.2", "Shower", "Glass enclosure, black fittings. Drains freely.", G, "Yes"),
        ("4.3", "Basin and vanity", "White top, navy drawers. No chips.", G, "Yes"),
        ("4.4", "Mirror", "Large, dark wood frame.", G, "Yes"),
        ("4.5", "WC", "White, soft-close seat. Flushes correctly.", G, "Yes")], W) + """
<h3>Declaration</h3><p>I have read this report and agree that it is a fair record of the property and its contents, apart from any comments I have sent in writing.</p>
<div class="sign"><div>Tenant signature and date</div><div>Clerk signature and date</div></div>""")
    return s


def mid_term():
    T = "Mid-Term Inspection Report"
    d = "14 Jul 2026"
    HM = ("Room", "What we saw", "Condition", "Action")
    WM = (17, 49, 13, 21)
    s = cover("Mid-Term<br>Inspection Report", ADDR, "kitchen", [
        ("Inspection date", "14 July 2026"), ("Property type", "1 bedroom flat, furnished"),
        ("Prepared for", "Sample Landlord"), ("Access", "Tenant present")])
    s += page(2, T, f"""
<h2>Summary</h2>
<p>The property is being looked after well. Two maintenance points need the landlord's attention. There is no sign of a breach of the tenancy agreement.</p>
{table(("Check","What we looked for","Result"),[
("Smoking","Odour, burns, ash or discolouration",OK),
("Pets","Hair, odour, scratches or feeding bowls",OK),
("Subletting","Extra beds, locks on internal doors, more occupants than named",OK),
("Damage","Anything beyond normal use",OK),
("Damp and mould","Window reveals, bathroom sealant, behind furniture",'<span class="tag w">Early signs</span>'),
("Illegal activity","Tampered meters, blocked vents, unusual equipment",OK),
("Safety alarms","Test buttons pressed",'<span class="tag">All sounded</span>')],(22,56,22))}
<h3>Room by room</h3>
{table(HM,[
("Living room","Clean and tidy. Carpet in good order, no new marks to walls.",G,"None"),
("Kitchen","Clean. Extractor filter has started to collect grease.",G,"Tenant to clean filter"),
("Bedroom","Clean and tidy. Room ventilated, no condensation.",G,"None"),
("Bathroom","Clean. Sealant darkening along the shower tray, about 20 cm.",F,"Landlord to renew sealant"),
("Hallway","Clean. Smoke alarm sounded when tested.",G,"None")],WM)}
<h3>Actions</h3>
{table(("Priority","Action","For"),[
("Within 28 days","Renew shower tray sealant before water gets behind it",LL),
("Within 28 days","Check bathroom extractor fan, which is running quietly but slowly",LL),
("Routine","Clean the kitchen extractor filter",TEN.replace("tag b","tag w"))],(22,58,20))}
<div class="note"><p>A mid-term inspection is a visual check. It does not replace a gas, electrical or building survey.</p></div>""")
    s += page(3, T, "<h2>Photographs</h2>" + photos(("living", f"{d} 14:05", "Living room"), ("kitchen", f"{d} 14:11", "Kitchen"),
        ("bedroom", f"{d} 14:16", "Bedroom"), ("bathroom", f"{d} 14:20", "Bathroom")) + """
<h3>Comments from the tenant</h3><p>The tenant reported no problems and asked for the bathroom extractor fan to be looked at.</p>
<div class="sign"><div>Clerk signature and date</div><div>Next inspection recommended: January 2027</div></div>""")
    return s


def check_out():
    T = "Check-Out Report"
    d = "11 Jan 2027"
    HC = ("Ref", "Item", "At check-in", "At check-out", "Responsibility")
    WC = (6, 16, 27, 31, 20)
    s = cover("Check-Out<br>Report", ADDR, "bedroom", [
        ("Inspection date", "11 January 2027"), ("Property type", "1 bedroom flat, furnished"),
        ("Prepared for", "Sample Landlord"), ("Compared with", "Check-in, 12 January 2026")])
    s += page(2, T, f"""
<h2>Summary of changes</h2>
<p>Every item was compared with the check-in report. Items not listed here have not changed. We record responsibility and suggest an action. The landlord or agent decides on any deduction.</p>
{table(("Ref","Change","Responsibility","Suggested action"),[
("1.3","Red wine stain to carpet, about 12 cm, in front of sofa",TEN,"Specialist carpet clean"),
("1.6","Second ring mark to smaller coffee table",FWT,"None"),
("2.5","Burnt residue to oven base and door glass",TEN,"Professional oven clean"),
("3.8","Rug flattened at foot of bed",FWT,"None"),
("4.1","Sealant along the shower tray has failed",LL,"Renew sealant")],(8,45,21,26))}
<div class="two"><div><h3>Meter readings</h3>{table(("Meter","Check-in","Check-out"),[("Electric","04182.6","06240.1"),("Gas","01937.2","02688.9"),("Water","00415.0","00502.3")])}</div>
<div><h3>Keys returned</h3>{table(("Key","Issued","Returned"),[("Communal door fob","2","2"),("Front door, mortice","2","2"),("Front door, cylinder","2","2"),("Window keys","1","1")])}</div></div>
<h3>Cleanliness</h3>
{table(("Area","At check-in","At check-out"),[("Living room","Professional","Domestic, carpet needs specialist clean"),("Kitchen","Professional","Domestic, oven needs cleaning"),("Bedroom","Professional","Professional"),("Bathroom","Professional","Domestic")],(24,30,46))}
<h3>How responsibility is assigned</h3>
<p>{TEN} &nbsp;damage, loss or cleaning beyond normal use. &nbsp; {FWT} &nbsp;gradual change expected for the length of the tenancy and number of occupants. &nbsp; {LL} &nbsp;maintenance or repair.</p>""")
    s += page(3, T, "<h2>Living room and kitchen</h2>" + photos(("sofa", f"{d} 09:42", "1. Seating area"), ("hob", f"{d} 09:58", "2. Hob and worktop")) + table(HC, [
        ("1.1", "Walls", "Two light scuffs", "Two light scuffs", SAME),
        ("1.3", "Flooring", "No stains or burns", "Red wine stain, about 12 cm", TEN),
        ("1.5", "Sofa", "Good, four cushions, one throw", "Good, all items present", SAME),
        ("1.6", "Coffee tables", "One faint ring mark", "Two faint ring marks", FWT),
        ("1.7", "Floor lamp", "Working", "Working", SAME),
        ("2.3", "Worktop", "Chip of about 5 mm", "Chip of about 5 mm", SAME),
        ("2.4", "Hob", "Clean, all burners lit", "Clean, all burners lit", SAME),
        ("2.5", "Oven", "Clean throughout", "Burnt residue to base and glass", TEN),
        ("2.8", "Cookware", "Casserole and stockpot", "Both present", SAME)], WC))
    s += page(4, T, "<h2>Bedroom and bathroom</h2>" + photos(("bed", f"{d} 10:10", "3. Bed and headboard"), ("basin", f"{d} 10:21", "4. Basin and mirror")) + table(HC, [
        ("3.1", "Walls", "One filled hole", "One filled hole", SAME),
        ("3.3", "Bed", "As new", "Good, no marks", SAME),
        ("3.4", "Mattress", "No stains", "No stains", SAME),
        ("3.8", "Rug", "Light flattening", "More pronounced flattening", FWT),
        ("4.1", "Tiles and sealant", "Sealant intact", "Sealant failed along shower tray", LL),
        ("4.3", "Basin and vanity", "No chips", "No chips", SAME),
        ("4.5", "WC", "Flushes correctly", "Flushes correctly", SAME)], WC) + """
<h3>Declaration</h3><p>This report is an independent and impartial record of the property on the date of inspection.</p>
<div class="sign"><div>Clerk signature and date</div><div>Tenant forwarding address supplied: Yes</div></div>""")
    return s


def price_list():
    towers = ""
    for n, p in PRICES:
        h = 30 + n * 11
        wins = "".join('<i></i>' for _ in range(n))
        towers += (f'<div class="t"><b>£{p}</b><div class="tw" style="height:{h}mm"><div>{wins}</div></div><span>{n} bed</span></div>')
    css = """<style>
.pl{padding:0}.pl .top{position:absolute;left:18mm;right:18mm;top:17mm;display:flex;justify-content:space-between;align-items:center}
.pl .top .logo{height:19mm}.pl .aiic{height:13mm}
.pl h1{position:absolute;left:18mm;top:51mm;font-size:44pt}
.pl .intro{position:absolute;left:18mm;top:70mm;width:120mm;font-size:11.5pt;color:#5f6971}
.pl h2{position:absolute;left:18mm;top:94mm;font-size:17pt;color:#232b30}
.pl .band{position:absolute;left:0;right:0;top:86mm;height:143mm;background:#e7bd70}
.pl .row{position:absolute;left:18mm;right:18mm;top:106mm;height:114mm;display:grid;grid-template-columns:repeat(5,1fr);gap:6mm;align-items:end}
.t{text-align:center}.t b{display:block;font-weight:900;font-size:23pt;letter-spacing:-.02em;color:#2f383f;margin-bottom:2mm}
.tw{background:#2f383f;clip-path:polygon(50% 0,100% 11mm,100% 100%,0 100%,0 11mm);display:flex;align-items:flex-end;justify-content:center;padding-bottom:7mm}
.tw i{display:block;width:9mm;height:7mm;background:#e7bd70;margin-top:3.4mm}
.t span{display:block;font-weight:700;font-size:12pt;padding-top:3mm;color:#2f383f}
.mid{position:absolute;left:0;right:0;top:229mm;height:34mm;background:#2f383f;color:#fff;padding:0 18mm;display:flex;justify-content:space-between;align-items:center}
.mid strong{font-size:17pt;font-weight:900}.mid p{margin:1mm 0 0;color:#f5dfb3;font-size:10pt}.mid b{color:#e7bd70;font-size:34pt;font-weight:900;letter-spacing:-.02em}
</style>"""
    return css + (f'<section class="page pl"><div class="top">{LOGO}{aiic()}</div><h1>Price list</h1>'
        f'<p class="intro">Inventory reports across London, priced by the number of bedrooms.</p>'
        f'<div class="band"></div><h2>Furnished or unfurnished</h2><div class="row">{towers}</div>'
        f'<div class="mid"><div><strong>Mid-term inspection</strong><p>One visit during the tenancy, with a written report and photographs</p></div><b>£{MID_TERM}</b></div>'
        f'<div class="foot"><span>To book, call <strong>{PHONE}</strong> or email <strong>{EMAIL}</strong></span><span>{WEB}</span></div></section>')


DOCS = {
    "JNI-Price-List": ("JNI Inventories price list", price_list),
    "JNI-Sample-Inventory-Check-In-Report": ("JNI Inventories sample inventory and check-in report", check_in),
    "JNI-Sample-Mid-Term-Report": ("JNI Inventories sample mid-term report", mid_term),
    "JNI-Sample-Check-Out-Report": ("JNI Inventories sample check-out report", check_out),
}

PRINT = r"""
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
await Promise.all(process.argv.slice(2).map(async a=>{const [src,out]=a.split('::');const p=await b.newPage();
await p.goto('file://'+src);await p.evaluate(()=>document.fonts.ready);
const bad=await p.evaluate(()=>[...document.querySelectorAll('.page:not(.cover):not(.pl)')].map((s,i)=>{const f=s.querySelector('.foot').getBoundingClientRect().top;
const m=Math.max(...[...s.children].filter(c=>!c.classList.contains('foot')).map(c=>c.getBoundingClientRect().bottom));return m>f?`content page ${i+2} overflows by ${Math.round(m-f)}px`:''}).filter(Boolean));
bad.forEach(x=>console.log(out,x));await p.pdf({path:out,preferCSSPageSize:true,printBackground:true,tagged:true});}));await b.close()})();
"""

if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        tmp = pathlib.Path(tmp)
        jobs = []
        for name, (title, fn) in DOCS.items():
            f = tmp / f"{name}.html"
            f.write_text(f'<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>{e(title)}</title><style>{CSS}</style></head><body>{fn()}</body></html>')
            jobs.append(f"{f}::{OUT / (name + '.pdf')}")
        (tmp / "print.js").write_text(PRINT)
        subprocess.run(["node", str(tmp / "print.js"), *jobs], check=True)
    print("Built", ", ".join(DOCS))
