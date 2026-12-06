"""Build the draw email (HTML) for one giver. The card image is referenced as cid:att0 when sent,
or as a local file path for previews."""
import html, json, sys

def build(giver, giftee, wishlist, suggestions, img_src):
    e = html.escape
    items = "".join(f'<li style="margin:0 0 6px">{e(x)}</li>' for x in wishlist)
    sug = "".join(
        f'''<tr><td style="padding:10px 0;border-top:1px dashed #b99a6b">
        <a href="{e(s["url"])}" style="color:#d23b2e;font-weight:bold;text-decoration:none">{e(s["title"])}</a><br>
        <span style="color:#5e574b;font-size:13px">{e(s["store"])} · para «{e(s["for"])}»</span></td></tr>''' for s in suggestions)
    return f'''<!DOCTYPE html><html><body style="margin:0;background:#f3ead6;padding:24px 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#f7f0e1;border:3px solid #d23b2e;outline:2px solid #d23b2e;outline-offset:4px;font-family:'Courier New',Courier,monospace;color:#1d1b17">
<tr><td style="padding:22px 26px 6px;text-align:center">
  <div style="font-size:13px;letter-spacing:3px;text-transform:uppercase;color:#2f6b33">Amico Segreto · Natale 2026</div>
  <div style="font-size:26px;margin-top:8px">¡Hola, {e(giver)}!</div>
  <div style="font-size:15px;color:#5e574b;margin-top:6px">Ya se hizo el sorteo. Esta es tu persona secreta:</div>
</td></tr>
<tr><td style="padding:16px 0 0"><img src="{img_src}" width="600" alt="Te tocó regalarle a {e(giftee)}" style="display:block;width:100%;height:auto;border:0"></td></tr>
<tr><td style="padding:24px 30px 8px">
  <div style="background:#fffdf6;border-left:3px solid rgba(210,59,46,.6);padding:16px 18px;background-image:repeating-linear-gradient(transparent 0 27px,#d6dbe8 27px 28px)">
    <div style="color:#d23b2e;font-size:17px;margin-bottom:8px">Querido Santa Secreto:</div>
    <ul style="margin:0;padding-left:20px;font-size:16px;line-height:28px">{items}</ul>
    <div style="text-align:right;margin-top:8px">Con cariño, {e(giftee)}</div>
  </div>
</td></tr>
<tr><td style="padding:14px 30px 6px">
  <div style="font-size:14px;letter-spacing:2px;text-transform:uppercase;color:#2f6b33;margin-bottom:4px">Ideas para inspirarte</div>
  <div style="font-size:13px;color:#5e574b;margin-bottom:6px">Opciones parecidas a lo que pidió, en tiendas oficiales.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px">{sug}</table>
</td></tr>
<tr><td style="padding:18px 30px 26px;text-align:center;font-size:14px;color:#5e574b">
  Nos vemos el <b style="color:#d23b2e">24 de diciembre</b> en Nochebuena.<br>Trae tu regalo envuelto… y shh, que sea secreto.
</td></tr>
</table></td></tr></table></body></html>'''

if __name__ == "__main__":
    d = json.load(open(sys.argv[1]))
    open(sys.argv[2], "w").write(build(d["giver"], d["giftee"], d["wishlist"], d["suggestions"], d["img"]))
