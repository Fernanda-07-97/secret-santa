"""Draw email v2: card, the person's letter as a paper image, the elves' note, and paper-cut idea cards.
Images are referenced as cid:att0..attN when sending, or local paths for previews."""
import html, json, sys
def build(d, srcs):
    e = html.escape
    card, letter, sign, cards = srcs[0], srcs[1], srcs[2], srcs[3:]
    rows = ""
    for i in range(0, len(cards), 2):
        cells = ""
        for j in (i, i + 1):
            if j < len(cards):
                s = d["suggestions"][j]
                cells += f'<td width="50%" align="center" valign="top"><a href="{e(s["url"])}" target="_blank"><img src="{cards[j]}" width="270" alt="{e(s["title"])}, {e(s["store"])}" style="display:block;width:100%;max-width:270px;height:auto;border:0"></a></td>'
            else:
                cells = cells.replace('<td width="50%"', '<td colspan="2" width="100%"', 1)
        rows += f"<tr>{cells}</tr>"
    links = "".join(f'<li style="margin:0 0 4px"><a href="{e(s["url"])}" style="color:#b8322a">{e(s["title"])}</a> · {e(s["store"])}</li>' for s in d["suggestions"])
    return f'''<!DOCTYPE html><html><body style="margin:0;background:#f3ead6;padding:20px 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#f7f0e1;border:3px solid #d23b2e;font-family:'Courier New',Courier,monospace;color:#1d1b17">
<tr><td style="padding:22px 26px 6px;text-align:center">
<div style="font-size:13px;letter-spacing:3px;text-transform:uppercase;color:#2f6b33">Amico Segreto · Natale 2026</div>
<div style="font-size:26px;margin-top:8px">¡Hola, {e(d["giver"])}!</div>
<div style="font-size:15px;color:#5e574b;margin-top:6px">Ya se hizo el sorteo. Esta es tu persona secreta:</div></td></tr>
<tr><td style="padding:14px 0 0"><img src="{card}" width="600" alt="Te tocó regalarle a {e(d["giftee"])}" style="display:block;width:100%;height:auto;border:0"></td></tr>
<tr><td style="padding:22px 20px 0;text-align:center;font-size:15px;color:#5e574b">Esta es la carta que le escribió a Santa:</td></tr>
<tr><td align="center" style="padding:4px 10px 0"><img src="{letter}" width="560" alt="Carta de {e(d["giftee"])}" style="display:block;width:100%;max-width:560px;height:auto;border:0"></td></tr>
<tr><td align="center" style="padding:10px 10px 0"><img src="{sign}" width="560" alt="Psst… de parte de los duendes: te juntamos algunas ideas aquí abajo" style="display:block;width:100%;max-width:560px;height:auto;border:0"></td></tr>
<tr><td style="padding:4px 10px 6px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">{rows}</table></td></tr>
<tr><td style="padding:6px 30px 4px;font-size:12px;color:#5e574b"><ul style="margin:0;padding-left:18px">{links}</ul></td></tr>
<tr><td style="padding:16px 30px 24px;text-align:center;font-size:14px;color:#5e574b">Nos vemos el <b style="color:#d23b2e">24 de diciembre</b> en Nochebuena.<br>Trae tu regalo envuelto… y shh, que sea secreto.</td></tr>
</table></td></tr></table></body></html>'''
if __name__ == "__main__":
    d = json.load(open(sys.argv[1])); p = sys.argv[2]
    n = len(d["suggestions"])
    local = [f"card_{sys.argv[3]}.jpg", f"parts/{p}_letter.png", f"parts/{p}_sign.png"] + [f"parts/{p}_card{i}.png" for i in range(n)]
    open(f"{p}_preview.html", "w").write(build(d, local))
    open(f"{p}_send.html", "w").write(build(d, [f"cid:att{i}" for i in range(len(local))]))
