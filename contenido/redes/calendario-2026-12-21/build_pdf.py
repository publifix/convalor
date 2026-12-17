"""PDF de aprobación del calendario 21 dic 2026 – 19 ene 2027. Uso: python3 -I build_pdf.py"""
import os, sys, subprocess, html
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
from copys import FEED, HIST, WA
P = '/mnt/project-files'
FONTS = f'{P}/motion/fuente/mitos/assets/fonts'
SVG = f'{P}/manual-redes/entrega/Manual_Redes_Sociales_Convalor_v1/assets'
OUT = f'{D}/../Calendario_Redes_Convalor_21dic-19ene_aprobacion.pdf'
LOGO_NEG = open(f'{SVG}/convalor-logo-tagline-negativo.svg').read()
LOGO_COL = open(f'{SVG}/convalor-logo-tagline-color.svg').read()
e = html.escape
ff = ''.join(f"@font-face{{font-family:'{a}';font-weight:{w};src:url('file://{FONTS}/{f}')}}" for a, w, f in [
    ('Inter', 400, 'inter-latin-400-normal.woff2'), ('Inter', 500, 'inter-latin-500-normal.woff2'), ('Inter', 600, 'inter-latin-600-normal.woff2'),
    ('Inter', 700, 'inter-latin-700-normal.woff2'), ('Space Grotesk', 500, 'space-grotesk-latin-500-normal.woff2'), ('Space Grotesk', 700, 'space-grotesk-latin-700-normal.woff2')])
CSS = ff + '''@page{size:Letter;margin:0}*{margin:0;padding:0;box-sizing:border-box}
body{font-family:Inter;color:#0A0A0A;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:8.5in;height:11in;position:relative;overflow:hidden;padding:.6in .6in .7in;page-break-after:always;background:#FBFBF8}
.pg:last-child{page-break-after:auto}
.k{font:600 9pt/1 Inter;letter-spacing:.2em;text-transform:uppercase;color:#018F84}
h1,h2,h3{font-family:'Space Grotesk';font-weight:700;letter-spacing:-.02em;line-height:1.05}
h2{font-size:24pt;margin:8px 0 18px}
.foot{position:absolute;left:.6in;right:.6in;bottom:.35in;display:flex;justify-content:space-between;align-items:center;font:500 7.5pt Inter;color:#8B9598;border-top:1px solid #E3E6E7;padding-top:8px}
.foot svg{height:18px;width:auto}
.lg svg{width:100%;height:auto;display:block}
p{font-size:10pt;line-height:1.5}
.card{display:flex;gap:20px;background:#fff;border:1px solid #E3E6E7;border-radius:14px;padding:16px;margin-bottom:14px;height:4.55in}
.card .th{flex:none;width:2.35in}
.card .th img{width:100%;border-radius:8px;display:block}
.card .ph{width:100%;aspect-ratio:4/5;border-radius:8px;background:#0A1F2E;color:#FBFBF8;display:flex;flex-direction:column;justify-content:center;padding:18px;font:700 15pt/1.1 'Space Grotesk'}
.card .ph small{font:600 7pt Inter;letter-spacing:.16em;color:#01C7B8;text-transform:uppercase;margin-bottom:10px}
.card .tx{flex:1;display:flex;flex-direction:column;min-width:0}
.card h3{font-size:14pt;margin:4px 0 2px}
.meta{font:500 8.5pt Inter;color:#3D4547;margin-bottom:8px}
.lbl{font:600 7pt/1 Inter;letter-spacing:.16em;text-transform:uppercase;color:#8B9598;margin:8px 0 4px}
.pz{font:500 8.5pt/1.4 Inter;color:#3D4547;background:#F2F3F3;border-radius:6px;padding:6px 8px}
.cp{font:400 8.8pt/1.45 Inter;white-space:pre-line}
.tg{font:500 8pt/1.4 Inter;color:#018F84}
.ok{margin-top:auto;display:flex;gap:16px;font:500 8pt Inter;color:#3D4547;border-top:1px dashed #C9CFD1;padding-top:8px}
.ok span{display:inline-flex;align-items:center;gap:6px}.ok i{width:11px;height:11px;border:1.5px solid #3D4547;border-radius:2px;display:inline-block}
.ok .line{flex:1;border-bottom:1px solid #C9CFD1}
table{width:100%;border-collapse:collapse;font-size:9pt}
td,th{text-align:left;padding:8px 10px;border-bottom:1px solid #E3E6E7;vertical-align:top;line-height:1.4}
th{font:600 7.5pt Inter;letter-spacing:.14em;text-transform:uppercase;color:#8B9598}
td:first-child{white-space:nowrap;font-weight:600}
.chip{display:inline-block;font:600 7pt Inter;letter-spacing:.12em;text-transform:uppercase;padding:3px 7px;border-radius:99px;background:#E0FAF7;color:#015B54}
'''
foot = lambda n: f'<div class="foot"><div>{LOGO_COL}</div><div>Calendario de redes · 21 dic 2026 – 19 ene 2027 · Para aprobación</div><div>{n}</div></div>'
pages = []
# Portada
pages.append(f'''<div class="pg" style="background:#0A1F2E;color:#FBFBF8;padding:.8in">
<div class="lg" style="width:2.6in">{LOGO_NEG}</div>
<div style="position:absolute;left:.8in;right:.8in;top:3.4in">
<div class="k" style="color:#01C7B8">Propuesta para aprobación</div>
<h1 style="font-size:46pt;margin-top:16px">Calendario de redes sociales</h1>
<p style="font:500 18pt/1.3 'Space Grotesk';color:#01C7B8;margin-top:14px">21 de diciembre de 2026 – 19 de enero de 2027</p>
<p style="font-size:11pt;color:#BFD8D5;margin-top:26px;max-width:5.4in">Facebook e Instagram · @prestamoconvalor<br>17 publicaciones en el feed, historias de apoyo y los copys de cada una.</p></div>
<div style="position:absolute;left:.8in;bottom:.7in;font:500 9pt Inter;color:#8B9598">Querétaro, México · Diciembre 2026</div></div>''')
# Resumen
n = 2
pages.append(f'''<div class="pg"><div class="k">01 · Cómo leer este calendario</div><h2>Un mes con ritmo fijo y fechas que importan</h2>
<p>Publicamos <b>4 veces por semana</b> en Facebook e Instagram, siempre con el mismo orden para que la audiencia sepa qué esperar:</p>
<table style="margin:14px 0 22px"><tr><th>Día</th><th>Pilar</th><th>Para qué</th></tr>
<tr><td>Lunes</td><td>Aprende</td><td>Educar: qué es un préstamo con garantía inmobiliaria, mitos, glosario.</td></tr>
<tr><td>Miércoles</td><td>Así funciona</td><td>Bajar la fricción: proceso, requisitos, 48 horas.</td></tr>
<tr><td>Viernes</td><td>Voces reales</td><td>Confianza: testimonios y respaldo de +11 años.</td></tr>
<tr><td>Sábado</td><td>Detrás de Convalor</td><td>Cercanía: equipo, Querétaro, fechas de la comunidad.</td></tr></table>
<div class="k" style="margin-top:6px">Ajustes por temporada</div>
<p style="margin-top:8px">• <b>Navidad (25 dic) y Año Nuevo (1 ene)</b> tienen su propia pieza de felicitación, sin mensaje de venta. Ese fin de semana Voces reales pasa al sábado.<br>
• <b>Nochebuena, 31 de diciembre, Santos Inocentes y Día de Reyes</b> se acompañan con historias.<br>
• En enero hablamos de la <b>cuesta de enero</b> como planeación, nunca como "dinero fácil".<br>
• Cada martes se anuncia en historias el artículo nuevo del blog.</p>
<div class="k" style="margin-top:22px">Cómo aprobar</div>
<p style="margin-top:8px">Cada publicación tiene su ficha con la pieza, el texto que lleva la imagen o el video, el copy y los hashtags. Marca <b>Aprobado</b> o <b>Con cambios</b> y escribe el comentario en la línea. Al final hay una hoja con los datos que necesitamos que nos confirmen y el espacio de firma.</p>
<p style="margin-top:12px;font-size:9pt;color:#3D4547">Los reels se presentan con su pieza estática de referencia; el video conserva textos, colores y cierre con logo.</p>
{foot(n)}</div>''')
# Vista mensual
n += 1
pages.append(f'''<div class="pg"><div class="k">02 · Vista del mes</div><h2>21 dic – 19 ene</h2>
<img src="file://{D}/../calendario-vista.png" style="width:100%;max-height:8.4in;object-fit:contain;object-position:top">{foot(n)}</div>''')
# Fichas, 2 por página
def card(i, it):
    th = f'<img src="file://{it["img"]}">' if it['img'] else '<div class="ph"><small>Reel · portada en producción</small>¿Qué es un préstamo con garantía inmobiliaria?</div>'
    return f'''<div class="card"><div class="th">{th}</div><div class="tx">
<div class="k">{i:02d} · {e(it["pilar"])}</div><h3>{e(it["fecha"])}</h3><div class="meta">{e(it["formato"])}</div>
<div class="lbl">Texto en la pieza</div><div class="pz">{e(it["pieza"])}</div>
<div class="lbl">Copy Facebook / Instagram</div><div class="cp">{e(it["copy"])}</div>
<div class="tg" style="margin-top:6px">{e(it["tags"])}</div>
<div class="ok"><span><i></i>Aprobado</span><span><i></i>Con cambios</span><span class="line"></span></div></div></div>'''
for k in range(0, len(FEED), 2):
    n += 1
    head = '<div class="k" style="margin-bottom:12px">03 · Publicaciones del feed</div>' if k == 0 else ''
    pages.append(f'<div class="pg" style="padding-top:.5in">{head}{"".join(card(k+j+1, FEED[k+j]) for j in range(2) if k+j < len(FEED))}{foot(n)}</div>')
# Historias + pendientes
n += 1
rows = ''.join(f'<tr><td>{e(a)}</td><td>{e(b)}</td><td style="width:1.3in"><span style="display:inline-flex;gap:10px;font-size:8pt"><span>☐ Sí</span><span>☐ Cambios</span></span></td></tr>' for a, b in HIST)
pages.append(f'''<div class="pg"><div class="k">04 · Historias de apoyo</div><h2>Historias del mes</h2>
<p style="margin-bottom:10px">Además, cada día con publicación en el feed se comparte la pieza en historias con una encuesta o caja de preguntas, y los domingos llevan el botón a WhatsApp ({WA}).</p>
<table><tr><th>Fecha</th><th>Contenido</th><th>Aprobación</th></tr>{rows}</table>{foot(n)}</div>''')
n += 1
pages.append(f'''<div class="pg"><div class="k">05 · Para confirmar</div><h2>Lo que necesitamos de Convalor</h2>
<table><tr><th>Tema</th><th>Qué necesitamos</th><th>Afecta</th></tr>
<tr><td>Horario de fin de año</td><td>Horario de atención del 24, 25 y 31 de diciembre y 1 de enero.</td><td>Historias 24 y 31 dic</td></tr>
<tr><td>Testimonios *</td><td>Autorización por escrito de los clientes para usar su historia en video. Sin autorización, se publica la quote card estática con la frase representativa.</td><td>26 dic y 8 ene</td></tr>
<tr><td>Cálculo del préstamo</td><td>Confirmar si se puede mencionar el porcentaje de garantía o se deja genérico.</td><td>13 ene</td></tr>
<tr><td>Cripto Convalor</td><td>Visto bueno para anunciar el artículo del blog.</td><td>Historia 12 ene</td></tr></table>
<div style="margin-top:.7in;display:flex;gap:.5in">
<div style="flex:1"><div style="border-bottom:1px solid #0A0A0A;height:.6in"></div><p style="font-size:9pt;margin-top:6px">Nombre y firma · Convalor</p></div>
<div style="width:2in"><div style="border-bottom:1px solid #0A0A0A;height:.6in"></div><p style="font-size:9pt;margin-top:6px">Fecha</p></div></div>
<p style="margin-top:.4in;font-size:9pt;color:#3D4547">Para publicar a tiempo el lunes 21 de diciembre, necesitamos la aprobación a más tardar el viernes 18 de diciembre.</p>
{foot(n)}</div>''')
src = '/tmp/cal_pdf.html'
open(src, 'w').write(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style>' + ''.join(pages))
subprocess.run(['google-chrome', '--headless=new', '--no-sandbox', '--disable-gpu', '--allow-file-access-from-files', '--no-pdf-header-footer',
                '--virtual-time-budget=5000', f'--print-to-pdf={OUT}', f'file://{src}'], check=True, capture_output=True)
print('ok', OUT)
