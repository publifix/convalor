"""Vista de calendario (cuadrícula) 21 dic 2026 – 19 ene 2027 → ../calendario-vista.png"""
import datetime as dt, subprocess, os
P='/mnt/project-files'; D=os.path.dirname(os.path.abspath(__file__))
FONTS=f'{P}/motion/fuente/mitos/assets/fonts'
PZ=f'{D}/../piezas'
feed={ '2026-12-21':('Aprende','Reel voz · 3 mitos',f'{P}/01-lunes-aprende-mitos.png'),
 '2026-12-23':('Así funciona','Reel motion · 3 pasos',f'{P}/02-miercoles-asifunciona-3pasos.png'),
 '2026-12-25':('Navidad','Estático festivo',f'{PZ}/20261225-detras-navidad.png'),
 '2026-12-26':('Voces reales','Testimonio negocio',f'{P}/03-viernes-voces-negocio.png'),
 '2026-12-28':('Aprende','Reel voz · Glosario',f'{P}/05-lunes-aprende-glosario.png'),
 '2026-12-30':('Así funciona','Reel motion · Requisitos',f'{P}/06-miercoles-asifunciona-requisitos.png'),
 '2027-01-01':('Año Nuevo','Estático festivo',f'{PZ}/20270101-detras-anonuevo.png'),
 '2027-01-02':('Voces reales','Quote · +11 años',f'{P}/07-viernes-voces-11anios.png'),
 '2027-01-04':('Aprende','Reel voz · vs. banco',f'{P}/09-lunes-aprende-vsbanco.png'),
 '2027-01-06':('Así funciona','Reel motion · 48 h',f'{P}/10-miercoles-asifunciona-48h.png'),
 '2027-01-08':('Voces reales','Testimonio urgencia',f'{P}/11-viernes-voces-urgencia.png'),
 '2027-01-09':('Detrás','Por qué Querétaro',f'{P}/04-sabado-detras-queretaro.png'),
 '2027-01-11':('Aprende','Reel voz · 3 preguntas',f'{P}/13-lunes-aprende-3preguntas.png'),
 '2027-01-13':('Así funciona','Reel motion · Cálculo',f'{P}/14-miercoles-asifunciona-calculo.png'),
 '2027-01-15':('Voces reales','Quote · Un mes más',f'{P}/15-viernes-voces-cierremes.png'),
 '2027-01-16':('Detrás','Un día en Convalor',f'{P}/08-sabado-detras-undia.png'),
 '2027-01-18':('Aprende','Reel voz · ¿Qué es?',None)}
hist={'2026-12-22':'Blog nuevo','2026-12-24':'Nochebuena · horario','2026-12-27':'CTA WhatsApp',
 '2026-12-28':'+ Santos Inocentes','2026-12-29':'Blog nuevo','2026-12-31':'Gracias 2026','2027-01-03':'Metas 2027',
 '2027-01-05':'Blog nuevo','2027-01-06':'+ Día de Reyes','2027-01-10':'CTA WhatsApp','2027-01-12':'Blog nuevo',
 '2027-01-17':'CTA WhatsApp','2027-01-19':'Blog nuevo'}
MES=['','ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic']
start=dt.date(2026,12,21); end=dt.date(2027,1,19)
cells=''
for i in range(35):
    d=start+dt.timedelta(i); k=d.isoformat(); off=d>end
    inner=f'<div class="n">{d.day} <small>{MES[d.month]}</small></div>'
    if k in feed:
        p,t,img=feed[k]
        th=f'<img src="file://{img}">' if img else '<div class="ph">Guion listo</div>'
        inner+=f'{th}<div class="p">{p}</div><div class="t">{t}</div>'
    if k in hist: inner+=f'<div class="h">Historia · {hist[k]}</div>'
    cls='cell off' if off else ('cell fest' if k in('2026-12-25','2027-01-01') else 'cell')
    cells+=f'<div class="{cls}">{inner}</div>'
ff=''.join(f"@font-face{{font-family:'{a}';font-weight:{w};src:url('file://{FONTS}/{f}')}}" for a,w,f in[('Inter',400,'inter-latin-400-normal.woff2'),('Inter',600,'inter-latin-600-normal.woff2'),('Space Grotesk',700,'space-grotesk-latin-700-normal.woff2')])
html=f'''<!doctype html><meta charset="utf-8"><style>{ff}*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:1800px;background:#FBFBF8;font-family:Inter;padding:60px;color:#0A0A0A}}
h1{{font:700 56px/1 'Space Grotesk';letter-spacing:-.02em}} h1 span{{color:#01C7B8}}
.sub{{font:400 22px/1.4 Inter;color:#3D4547;margin:14px 0 36px}}
.g{{display:grid;grid-template-columns:repeat(7,1fr);gap:12px}}
.dn{{font:600 16px/1 Inter;letter-spacing:.16em;text-transform:uppercase;color:#8B9598;padding-bottom:4px}}
.cell{{background:#fff;border:1px solid #E3E6E7;border-radius:14px;padding:12px;min-height:250px}}
.cell.off{{opacity:.3}} .cell.fest{{border:2px solid #01C7B8}}
.n{{font:700 22px/1 'Space Grotesk';margin-bottom:8px}} .n small{{font:600 14px Inter;color:#8B9598;text-transform:uppercase}}
img{{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:8px;display:block}}
.ph{{width:100%;aspect-ratio:4/5;border-radius:8px;background:#0A1F2E;color:#01C7B8;display:flex;align-items:center;justify-content:center;font:600 16px Inter}}
.p{{font:600 13px/1 Inter;letter-spacing:.12em;text-transform:uppercase;color:#018F84;margin-top:10px}}
.t{{font:400 15px/1.3 Inter;margin-top:4px}}
.h{{font:500 13px/1.3 Inter;color:#3D4547;margin-top:8px;background:#E0FAF7;border-radius:6px;padding:5px 8px}}
</style><h1>Calendario de redes · <span>21 dic – 19 ene</span></h1>
<p class="sub">CONVALOR · Facebook e Instagram · 4 publicaciones por semana (lun Aprende · mié Así funciona · vie Voces reales · sáb Detrás) + historias. Recuadro aqua = festivo.</p>
<div class="g">{''.join(f'<div class="dn">{x}</div>' for x in ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'])}{cells}</div>'''
open('/tmp/vista.html','w').write(html)
subprocess.run(['google-chrome','--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars','--force-device-scale-factor=1',
 '--window-size=1800,2330','--virtual-time-budget=4000','--allow-file-access-from-files',f'--screenshot={D}/../calendario-vista.png','file:///tmp/vista.html'],check=True,capture_output=True)
print('ok')
