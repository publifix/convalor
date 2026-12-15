---
name: redactar-articulo
description: Redacta y publica el siguiente artículo del blog de CONVALOR (o uno que se indique) con SEO completo y sus piezas para redes. Úsalo con "redacta el siguiente artículo", "escribe el artículo de la semana" o "redacta un artículo sobre…".
---

# Redactar un artículo del blog CONVALOR

## 1. Elegir el tema
- Lee `contenido/matriz-temas.md`.
- "Redacta el siguiente artículo" → primera fila del calendario con estado `pendiente`
  (salta `voces-reales` si no hay testimonio autorizado y dilo en la respuesta).
- Si piden un tema concreto, úsalo y agrégalo a la matriz en la fecha libre más próxima.
- Revisa los artículos existentes en `web/src/content/blog/` para no repetir y para enlazarlos.

## 2. Escribir `web/src/content/blog/<slug>.md`
Slug: minúsculas, sin acentos, con guiones, que contenga la palabra clave (máx. ~60 caracteres).

Frontmatter (lo valida `web/src/content.config.ts`; el build falla si no cumple):
```yaml
---
title: 'Título con la palabra clave al inicio (máx. 60–70 caracteres, límite 80)'
description: 'Meta description de 140–160 caracteres (límite 80–170) con la palabra clave y un beneficio.'
pubDate: AAAA-MM-DD        # la fecha del calendario; si es futura, el artículo no se muestra hasta ese día
pillar: aprende            # aprende | asi-funciona | voces-reales | detras-de-convalor
keyword: palabra clave principal
tags: [tag1, tag2, tag3]
audience: general          # negocio | liquidez | cripto | general
cover: ./_img/<slug>.jpg
coverAlt: 'Descripción literal de la foto'
faq:                       # 2–4 preguntas reales; generan acordeón + datos estructurados FAQPage
  - q: '¿Pregunta?'
    a: 'Respuesta corta (1–3 frases).'
reel: 3-mitos              # opcional: nombre en web/public/reels/ (mp4 + jpg con el mismo nombre)
---
```

Cuerpo (Markdown):
- 900–1,400 palabras. Primer párrafo: responde la intención de búsqueda e incluye la palabra clave.
- Solo `##` y `###` (el `#` es el título). 4–7 secciones `##`: forman el índice lateral automático.
- Palabra clave en al menos un `##`, sin forzarla. Variantes naturales en el texto.
- Párrafos de 2–4 líneas, listas, **negritas** para ideas clave, una tabla si compara algo.
- 2–3 enlaces internos con rutas que empiezan con `/` (el base path se agrega solo):
  `/simulador`, `/como-funciona`, `/soluciones/negocio`, `/soluciones/liquidez`, `/cripto`,
  `/preguntas-frecuentes`, `/contacto` y otros artículos `/blog/<slug>`.
- Cierra con una sección de resumen o "siguiente paso" (el CTA del simulador y el formulario
  de contacto ya los pone la plantilla; no los repitas).

## 3. Imagen de portada
- Guarda la portada en `web/src/content/blog/_img/<slug>.jpg`, horizontal, mínimo 1600 px de ancho,
  máx. ~400 KB (`magick in.jpg -resize 1800x -quality 80 out.jpg` o PIL).
- Orden de preferencia: foto que entregue Jerry → foto de stock libre (Unsplash/Pexels, anota el
  crédito en el PR) → una sola generación con ElevenLabs (cuida créditos; nunca repetir).
- Personas reales en contexto; nada de clichés de billetes, llaves o alcancías.

## 4. Piezas para redes: `contenido/redes/<slug>.md`
Sigue "Piezas derivadas por artículo" de la matriz: carrusel (6–8 slides), guion de reel
(voz en off si es Aprende, motion con música si no) con nombre `AAAAMMDD-pilar-tema.mp4` y
`-portada.jpg`, 3 historias, copy para Facebook/Instagram con hashtags, texto para WhatsApp
y una frase para quote card. Enlace al artículo: `https://publifix.github.io/convalor/blog/<slug>`
(cambiar cuando haya dominio).

## 5. Reglas de marca y cumplimiento
- Marca: solo **CONVALOR** / Convalor. Nunca menciones marcas anteriores del equipo.
  Sí se puede decir "+11 años de experiencia".
- Tono: cercano, claro, en "tú", sin tecnicismos sin explicar, sin promesas absolutas
  ("aprobación garantizada", "sin riesgo").
- No inventes tasas, CAT, comisiones, plazos ni montos. Si hacen falta, escribe sin cifra y
  marca `TODO(convalor)` en el PR. Datos confirmados: respuesta en máx. 48 h, WhatsApp 442 817 2372.
- Cripto Convalor está en etapa "Próximamente": habla de cómo funcionaría, sin condiciones finales.
- Testimonios (`voces-reales`) solo con autorización escrita del cliente.

## 6. Verificar y publicar
1. `cd web && npm ci && npm run build` → debe terminar con 0 errores.
2. Cambia el estado del tema en la matriz a `en PR`.
3. Rama `claude/blog-<slug>`, commit, push y PR a `main` con: título, palabra clave, pilar,
   enlaces internos usados, créditos de la imagen y pendientes `TODO(convalor)`.
4. Responde con el enlace al PR y un resumen (título, descripción y la lista de piezas para redes).
   Al fusionar el PR, el artículo se publica solo (GitHub Pages).
