"""Piezas festivas del calendario 21 dic 2026 – 19 ene 2027 (estilo de las piezas 01–15).
Uso: python3 build_festivos.py  → PNG en ../piezas/ (Chrome headless)."""
import os, subprocess
P = '/mnt/project-files'
FONTS = f'{P}/motion/fuente/mitos/assets/fonts'
SVG = f'{P}/manual-redes/entrega/Manual_Redes_Sociales_Convalor_v1/assets'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'piezas')
TMP = '/tmp/festivos'; os.makedirs(TMP, exist_ok=True)

def svg(n): return open(f'{SVG}/{n}').read()
LOGO_NEG = svg('convalor-logo-tagline-negativo.svg')
LOGO_COLOR = svg('convalor-logo-tagline-color.svg')
ISO = svg('convalor-isotipo-aqua.svg')
FF = ''.join(f"@font-face{{font-family:'{fam}';font-weight:{w};src:url('file://{FONTS}/{f}')}}" for fam, w, f in [
    ('Inter', 400, 'inter-latin-400-normal.woff2'), ('Inter', 500, 'inter-latin-500-normal.woff2'),
    ('Inter', 600, 'inter-latin-600-normal.woff2'), ('Space Grotesk', 500, 'space-grotesk-latin-500-normal.woff2'),
    ('Space Grotesk', 700, 'space-grotesk-latin-700-normal.woff2')])
CSS = FF + '''*{margin:0;padding:0;box-sizing:border-box}
body{width:var(--W);height:var(--H);overflow:hidden;font-family:Inter;-webkit-font-smoothing:antialiased}
.c{position:relative;width:100%;height:100%;overflow:hidden}
.k{position:absolute;left:80px;top:84px;font:600 24px/1 Inter;letter-spacing:.22em;text-transform:uppercase;color:#01C7B8}
.cta{position:absolute;left:80px;font:600 22px/1 Inter;letter-spacing:.2em;text-transform:uppercase}
.logo{position:absolute;left:80px;width:290px}.logo svg{width:100%;height:auto;display:block}
.rule{width:120px;height:4px;background:#3D4F5C}
h1{font-family:'Space Grotesk';font-weight:700;letter-spacing:-.02em;line-height:1.05}
.hl{color:#01C7B8}
.ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'''

def render(name, w, h, body):
    html = f'<!doctype html><meta charset="utf-8"><style>{CSS}:root{{--W:{w}px;--H:{h}px}}</style><body>{body}</body>'
    p = f'{TMP}/{name}.html'; open(p, 'w').write(html)
    subprocess.run(['google-chrome', '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
                    '--force-device-scale-factor=1', f'--window-size={w},{h}', '--virtual-time-budget=3000',
                    '--allow-file-access-from-files', f'--screenshot={OUT}/{name}.png', f'file://{p}'],
                   check=True, capture_output=True)
    print('ok', name)

NAVY = '#0A1F2E'
# 25 dic · Navidad (Detrás de Convalor) · foto familia + degradado navy
render('20261225-detras-navidad', 1080, 1350, f'''<div class="c" style="background:{NAVY};color:#FBFBF8">
<img class="ph" src="file://{P}/vitaly-gariev-tdkQ_CLYtCc-unsplash.jpg" style="height:860px;object-position:30% 40%;-webkit-mask-image:linear-gradient(#000 62%,transparent 98%)">
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,31,46,.8) 0%,rgba(10,31,46,0) 20%,rgba(10,31,46,0) 38%,rgba(10,31,46,.9) 58%,{NAVY} 66%)"></div>
<div class="k" style="color:#FBFBF8">Feliz Navidad</div>
<div style="position:absolute;left:80px;right:80px;top:820px">
<h1 style="font-size:66px">Que esta Navidad tu casa esté llena de <span class="hl">lo que más vale.</span></h1>
<p style="font:400 28px/1.45 Inter;color:#BFD8D5;margin-top:26px;max-width:800px">Gracias por confiarnos lo que más te importa. Te desea todo el equipo Convalor.</p></div>
<div class="logo" style="bottom:84px">{LOGO_NEG}</div></div>''')

# 1 ene · Año Nuevo (Detrás de Convalor) · plasta navy, 2027 grande
render('20270101-detras-anonuevo', 1080, 1350, f'''<div class="c" style="background:{NAVY};color:#FBFBF8">
<div style="position:absolute;right:-170px;top:120px;width:820px;opacity:.09">{ISO.replace('<svg', '<svg style="width:820px;height:auto"')}</div>
<div class="k">Feliz Año Nuevo</div>
<div style="position:absolute;left:72px;top:330px;font-family:'Space Grotesk';font-weight:700;font-size:330px;line-height:.8;letter-spacing:-.05em;color:#01C7B8">2027</div>
<div class="rule" style="position:absolute;left:80px;top:650px"></div>
<h1 style="position:absolute;left:80px;right:80px;top:700px;font-size:68px">Que tu patrimonio trabaje para tus metas.</h1>
<p style="position:absolute;left:80px;right:120px;top:890px;font:400 30px/1.45 Inter;color:#BFD8D5">Este año, cuenta con nosotros para dar el siguiente paso, con condiciones claras.</p>
<div class="logo" style="bottom:84px">{LOGO_NEG}</div></div>''')

# 6 ene · Día de Reyes · historia 1080x1920 en aqua
render('20270106-historia-reyes', 1080, 1920, f'''<div class="c" style="background:#01C7B8;color:#0A0A0A">
<div class="k" style="top:220px;color:#0A1F2E;font-size:30px">Día de Reyes</div>
<h1 style="position:absolute;left:80px;right:80px;top:420px;font-size:100px">¿Te salió el muñeco?</h1>
<p style="position:absolute;left:80px;right:100px;top:700px;font-family:'Space Grotesk';font-weight:500;font-size:54px;line-height:1.2;color:#0A1F2E">Los tamales del 2 de febrero van por tu cuenta.<br><br>Las condiciones claras de tu préstamo, por la nuestra.</p>
<div style="position:absolute;left:80px;right:80px;top:1240px;background:#FBFBF8;border-radius:36px;padding:40px;text-align:center;font:600 30px/1.3 Inter;color:#3D4547">Zona para sticker de encuesta<br><b style="font-size:40px;color:#0A0A0A">¿Te salió? · Sí / Esta vez no</b></div>
<div class="logo" style="bottom:300px;width:380px">{LOGO_COLOR.replace('#01C7B8','#0A1F2E').replace('#01c7b8','#0A1F2E')}</div></div>''')
