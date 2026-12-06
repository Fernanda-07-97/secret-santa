"""Render the letter and the gift-idea cards as paper-cut images for the draw email."""
import json, sys, html, random
from icons2 import ICONS2, DEFS
from playwright.sync_api import sync_playwright

FONT = '<link href="https://fonts.googleapis.com/css2?family=Special+Elite&family=Abril+Fatface&display=swap" rel="stylesheet">'
def torn(seed, j=2.4, steps=24):
    r = random.Random(seed); pts = []
    for i in range(steps + 1): pts.append(f"{i/steps*100:.1f}% {r.random()*j:.2f}%")
    for i in range(1, steps//2 + 1): pts.append(f"{100-r.random()*j*.6:.2f}% {i/(steps/2)*100:.1f}%")
    for i in range(steps, -1, -1): pts.append(f"{i/steps*100:.1f}% {100-r.random()*j:.2f}%")
    for i in range(steps//2 - 1, 0, -1): pts.append(f"{r.random()*j*.6:.2f}% {i/(steps/2)*100:.1f}%")
    return "polygon(" + ",".join(pts) + ")"

ICONS = {
 "slipper": '''<g><path d="M24 118 h150 q10 0 10 10 q0 8 -10 8 h-150 q-8 0 -8 -8 q0 -10 8 -10z" fill="#8a5a3a" stroke="#1d1b17" stroke-width="3"/><path d="M28 118 Q26 86 54 82 L80 80 Q112 52 150 70 Q184 86 176 118z" fill="#c9a06a" stroke="#1d1b17" stroke-width="3"/><path d="M30 92 Q52 70 84 80" fill="none" stroke="#fbf7ee" stroke-width="16" stroke-linecap="round"/><path d="M30 92 Q52 70 84 80" fill="none" stroke="#1d1b17" stroke-width="2" stroke-dasharray="1 5"/><path d="M104 76 q20 10 22 40 M128 72 q18 14 18 44" stroke="#8a6a3a" stroke-width="3" fill="none" stroke-dasharray="4 5"/></g>''',
 "pot": '''<g><ellipse cx="100" cy="128" rx="64" ry="10" fill="#1d1b17" opacity=".15"/><path d="M42 74 h116 v38 q0 24 -24 24 h-68 q-24 0 -24 -24z" fill="#d23b2e" stroke="#1d1b17" stroke-width="3"/><rect x="26" y="80" width="18" height="12" rx="5" fill="#d23b2e" stroke="#1d1b17" stroke-width="3"/><rect x="156" y="80" width="18" height="12" rx="5" fill="#d23b2e" stroke="#1d1b17" stroke-width="3"/><path d="M36 74 q64 -30 128 0z" fill="#b8322a" stroke="#1d1b17" stroke-width="3"/><circle cx="100" cy="52" r="9" fill="#1d1b17"/><path d="M60 92 h80" stroke="#f3ead6" stroke-width="3" opacity=".6"/></g>''',
 "chef": '''<g><path d="M58 96 Q30 90 40 62 Q52 40 74 50 Q82 24 108 30 Q132 22 140 50 Q166 44 166 72 Q164 94 142 96z" fill="#fbf7ee" stroke="#1d1b17" stroke-width="3"/><rect x="58" y="94" width="84" height="34" rx="4" fill="#fbf7ee" stroke="#1d1b17" stroke-width="3"/><path d="M80 98 v26 M100 98 v26 M120 98 v26" stroke="#1d1b17" stroke-width="2" opacity=".4"/><path d="M58 112 h84" stroke="#d23b2e" stroke-width="6"/></g>''',
 "spices": '''<g><rect x="34" y="62" width="40" height="66" rx="6" fill="#f3ead6" stroke="#1d1b17" stroke-width="3"/><rect x="34" y="90" width="40" height="38" fill="#d9692b"/><rect x="30" y="52" width="48" height="14" rx="3" fill="#2f6b33" stroke="#1d1b17" stroke-width="3"/><rect x="82" y="48" width="40" height="80" rx="6" fill="#f3ead6" stroke="#1d1b17" stroke-width="3"/><rect x="82" y="80" width="40" height="48" fill="#b8322a"/><rect x="78" y="38" width="48" height="14" rx="3" fill="#c99a2e" stroke="#1d1b17" stroke-width="3"/><rect x="130" y="70" width="40" height="58" rx="6" fill="#f3ead6" stroke="#1d1b17" stroke-width="3"/><rect x="130" y="96" width="40" height="32" fill="#6f7d2c"/><rect x="126" y="60" width="48" height="14" rx="3" fill="#2c3f7a" stroke="#1d1b17" stroke-width="3"/></g>''',
 "notebook": '''<g><rect x="52" y="30" width="96" height="104" rx="6" fill="#b8322a" stroke="#1d1b17" stroke-width="3"/><rect x="132" y="30" width="8" height="104" fill="#1d1b17" opacity=".8"/><rect x="64" y="52" width="58" height="26" fill="#f3ead6" stroke="#1d1b17" stroke-width="2"/><path d="M70 62 h46 M70 70 h34" stroke="#1d1b17" stroke-width="2"/><path d="M96 134 l0 16 l8 -6 l8 6 l0 -16" fill="#2f6b33" stroke="#1d1b17" stroke-width="2"/></g>''',
}
PAPERS = ["#f7f0e1", "#e9c2bb", "#cfd5b8", "#e6d6bb", "#f3ead6"]
TAPES = ["#e7a497", "#9fb59a", "#e2b84a", "#8fa3c9"]

def letter_html(text, name):
    items = "".join(f"<li>{html.escape(x)}</li>" for x in [l.strip() for l in text.split("\n")] if x)
    return f'''<html><head>{FONT}<style>body{{margin:0;background:transparent}}
.wrap{{width:560px;padding:26px 20px 30px}}
.p{{position:relative;padding:34px 30px 30px 62px;background:#fdfcf7;clip-path:{torn("letter"+name,1.6)};font-family:"Special Elite",monospace;color:#1d1b17;font-size:19px;line-height:36px;
background-image:linear-gradient(90deg,transparent 46px,rgba(210,59,46,.5) 46px,rgba(210,59,46,.5) 48px,transparent 48px),linear-gradient(transparent 35px,rgba(44,63,122,.22) 35px,rgba(44,63,122,.22) 36px);background-size:100% 100%,100% 36px;background-position:0 0,0 16px;transform:rotate(-1deg)}}
.sh{{filter:drop-shadow(2px 4px 4px rgba(60,40,20,.3))}}
.t{{position:absolute;top:8px;width:110px;height:30px;opacity:.85;z-index:2}}
.s{{color:#d23b2e}} ul{{margin:0;padding-left:22px}} .sign{{text-align:right;margin-top:6px}}</style></head>
<body><div class="wrap" id="x"><div class="t" style="left:40px;background:#e2b84a;transform:rotate(-6deg)"></div><div class="t" style="right:40px;background:#9fb59a;transform:rotate(5deg)"></div>
<div class="sh"><div class="p"><div class="s">Querido Santa Secreto:</div><ul>{items}</ul><div class="sign">Con cariño, {html.escape(name)}</div></div></div></div></body></html>'''

def sign_html():
    return f'''<html><head>{FONT}<style>body{{margin:0}}.wrap{{width:560px;padding:18px 30px}}
.k{{background:#b99a6b;clip-path:{torn("sign",5,14)};padding:22px 28px 20px;font-family:"Special Elite",monospace;font-size:19px;line-height:28px;color:#1d1b17;text-align:center;transform:rotate(1.5deg);
background-image:repeating-linear-gradient(90deg,rgba(90,60,30,.08) 0 2px,transparent 2px 9px)}}
.k b{{display:block;font-family:"Abril Fatface",serif;font-weight:400;font-size:26px;color:#b8322a;margin-bottom:4px}}
.sh{{filter:drop-shadow(2px 4px 4px rgba(60,40,20,.3))}}</style></head><body><div class="wrap" id="x"><div class="sh"><div class="k"><b>Psst… de parte de los duendes</b>Te juntamos algunas ideas aquí abajo, por si te inspiran. Toca la que te guste.</div></div></div></body></html>'''

def card_html(i, s):
    paper = PAPERS[i % len(PAPERS)]; tape = TAPES[i % len(TAPES)]; rot = [-2.5, 2, -1.5, 2.5, -2][i % 5]
    return f'''<html><head>{FONT}<style>body{{margin:0}}.wrap{{width:270px;padding:20px 14px 18px}}
.c{{position:relative;background:{paper};clip-path:{torn("card"+str(i),3,16)};padding:26px 18px 18px;text-align:center;font-family:"Special Elite",monospace;color:#1d1b17;transform:rotate({rot}deg)}}
.sh{{filter:drop-shadow(2px 4px 4px rgba(60,40,20,.3))}}
.t{{position:absolute;top:6px;left:50%;margin-left:-45px;width:90px;height:26px;background:{tape};opacity:.85;transform:rotate({-rot*2}deg);z-index:3}}
svg{{width:150px;height:130px;display:block;margin:0 auto 6px}}
.n{{font-size:16px;line-height:21px;min-height:42px}} .st{{font-size:12px;color:#5e574b;margin-top:6px;line-height:16px}}
.go{{display:inline-block;margin-top:10px;font-size:13px;background:#b8322a;color:#fff;padding:5px 14px 3px;border-radius:20px;border:2px solid #1d1b17}}</style></head>
<body><div class="wrap" id="x"><div class="t"></div><div class="sh"><div class="c"><svg viewBox="0 0 200 160">{DEFS}{ICONS2[s["icon"]]}</svg>
<div class="n">{html.escape(s["title"])}</div><div class="st">{html.escape(s["store"])}</div><div class="go">Ver aquí →</div></div></div></div></body></html>'''

def render(d, prefix):
    out = []
    with sync_playwright() as p:
        import os
        b = p.chromium.launch(proxy={"server": os.environ["HTTPS_PROXY"]})
        pg = b.new_page(device_scale_factor=2, viewport={"width": 600, "height": 900})
        def shot(htm, path):
            pg.set_content(htm); pg.wait_for_timeout(1200); pg.locator("#x").screenshot(path=path, omit_background=True); out.append(path)
        shot(letter_html("\n".join(d["wishlist"]), d["giftee"]), f"parts/{prefix}_letter.png")
        shot(sign_html(), f"parts/{prefix}_sign.png")
        for i, s in enumerate(d["suggestions"]):
            shot(card_html(i, s), f"parts/{prefix}_card{i}.png")
        b.close()
    return out

if __name__ == "__main__":
    d = json.load(open(sys.argv[1])); print(render(d, sys.argv[2]))
