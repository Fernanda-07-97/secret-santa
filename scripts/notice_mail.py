import html, sys
def build(name, link):
    e = html.escape
    return f'''<!DOCTYPE html><html><body style="margin:0;background:#f3ead6;padding:20px 0">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#f3ead6">Ahora puedes cambiar tu carta hasta el 12 de diciembre&#8204;&nbsp;&#8204;&nbsp;&#8204;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#f7f0e1;border:3px solid #d23b2e;font-family:'Courier New',Courier,monospace;color:#1d1b17">
<tr><td style="padding:24px 26px 14px;text-align:center">
<div style="font-size:13px;letter-spacing:3px;text-transform:uppercase;color:#2f6b33">Amico Segreto · Natale 2026</div>
<div style="font-size:26px;margin-top:10px">¡Hola, {e(name)}!</div>
<div style="font-size:16px;line-height:24px;color:#3b372f;margin-top:8px">Tu carta ya está colgada en tu bota. ¡Gracias!</div>
</td></tr>
<tr><td><a href="{e(link)}"><img src="cid:att0" width="600" alt="Las botas de la familia colgadas en la chimenea" style="display:block;width:100%;height:auto;border:0"></a></td></tr>
<tr><td style="padding:22px 30px 8px;text-align:center;font-size:16px;line-height:25px">
Buenas noticias: ahora puedes <b>cambiar tu carta</b> hasta el <b style="color:#d23b2e">12 de diciembre</b>, el día del sorteo.<br><br>
Si se te olvidó algo o cambiaste de idea, entra a tu link y toca <b>“Cambiar mi carta”</b>. Si ya está perfecta, no tienes que hacer nada.
</td></tr>
<tr><td align="center" style="padding:14px 26px 8px">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td align="center" bgcolor="#b8322a" style="background-color:#b8322a;border:2px solid #1d1b17;border-radius:30px;mso-padding-alt:14px 30px">
<a href="{e(link)}" target="_blank" style="display:inline-block;padding:14px 30px;font-family:'Courier New',Courier,monospace;font-size:17px;font-weight:bold;letter-spacing:1px;color:#ffffff !important;text-decoration:none;border-radius:30px"><span style="color:#ffffff !important">VER MI CARTA</span></a>
</td></tr></table>
</td></tr>
<tr><td align="center" style="padding:6px 26px 16px;font-size:13px;color:#5e574b">¿No funciona el botón? Abre este link:<br><a href="{e(link)}" style="color:#b8322a;word-break:break-all">{e(link)}</a></td></tr>
<tr><td style="padding:0 26px 24px;text-align:center;font-size:13px;color:#5e574b">Después del 12 la carta queda fija para que quien te regale compre con calma.<br>Con cariño, Fer</td></tr>
</table></td></tr></table></body></html>'''
def plain(name, link):
    return f"¡Hola, {name}!\n\nTu carta ya está colgada en tu bota. ¡Gracias!\n\nBuenas noticias: ahora puedes cambiar tu carta hasta el 12 de diciembre, el día del sorteo. Si se te olvidó algo o cambiaste de idea, entra a tu link y toca \"Cambiar mi carta\". Si ya está perfecta, no tienes que hacer nada.\n\n{link}\n\nDespués del 12 la carta queda fija para que quien te regale compre con calma.\n\nCon cariño, Fer"
