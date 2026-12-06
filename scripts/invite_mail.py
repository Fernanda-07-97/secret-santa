import html, sys
def build(name, link):
    e = html.escape
    return f'''<!DOCTYPE html><html><body style="margin:0;background:#f3ead6;padding:20px 0">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#f3ead6">Ven al intercambio!&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#f7f0e1;border:3px solid #d23b2e;font-family:'Courier New',Courier,monospace;color:#1d1b17">
<tr><td style="padding:24px 26px 14px;text-align:center">
<div style="font-size:13px;letter-spacing:3px;text-transform:uppercase;color:#2f6b33">Amico Segreto · Natale 2026</div>
<div style="font-size:26px;margin-top:10px">¡Hola, {e(name)}!</div>
<div style="font-size:16px;line-height:24px;color:#3b372f;margin-top:8px">Estás invitad@ a nuestro intercambio de regalos.<br>Nos vemos el <b style="color:#d23b2e">24 de diciembre</b> en Nochebuena.</div>
</td></tr>
<tr><td><a href="{e(link)}"><img src="cid:att0" width="600" alt="Invitación Amico Segreto · Natale 2026" style="display:block;width:100%;height:auto;border:0"></a></td></tr>
<tr><td style="padding:22px 26px 8px;text-align:center;font-size:16px;line-height:24px">
Entra a tu link personal para ver la invitación, las botas de la familia y escribir tu carta para Santa antes del <b>12 de diciembre</b>.
</td></tr>
<tr><td align="center" style="padding:12px 26px 8px">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td align="center" bgcolor="#b8322a" style="background-color:#b8322a;border:2px solid #1d1b17;border-radius:30px;mso-padding-alt:14px 30px">
<a href="{e(link)}" target="_blank" style="display:inline-block;padding:14px 30px;font-family:'Courier New',Courier,monospace;font-size:17px;font-weight:bold;letter-spacing:1px;color:#ffffff !important;text-decoration:none;border-radius:30px"><span style="color:#ffffff !important">ABRIR MI INVITACIÓN</span></a>
</td></tr></table>
</td></tr>
<tr><td align="center" style="padding:6px 26px 16px;font-size:13px;color:#5e574b">¿No funciona el botón? Abre este link:<br><a href="{e(link)}" style="color:#b8322a;word-break:break-all">{e(link)}</a></td></tr>
<tr><td style="padding:0 26px 24px;text-align:center;font-size:13px;color:#5e574b">Este link es solo tuyo, no lo compartas.<br>Con cariño, Fer</td></tr>
</table></td></tr></table></body></html>'''
def plain(name, link):
    return f"¡Hola, {name}!\n\nEstás invitad@ al Amico Segreto · Natale 2026, nuestro intercambio de regalos. Nos vemos el 24 de diciembre en Nochebuena.\n\nEntra a tu link personal para ver la invitación, las botas de la familia y escribir tu carta para Santa antes del 12 de diciembre:\n{link}\n\nEste link es solo tuyo, no lo compartas.\n\nCon cariño, Fer"
if __name__ == "__main__":
    print(build(sys.argv[1], sys.argv[2]))
