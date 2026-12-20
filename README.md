# Perú en claro

Guía interactiva de los decretos legislativos publicados por el Poder Ejecutivo peruano en virtud de la Ley 32743.

[Abrir la guía](https://jjovanovic12.github.io/peru-en-claro/) · [Análisis crítico](https://jjovanovic12.github.io/peru-en-claro/#analisis) · [Cronología](https://jjovanovic12.github.io/peru-en-claro/#cronologia) · [Datos en CSV](https://jjovanovic12.github.io/peru-en-claro/decretos-32743.csv)

## Qué puedes consultar

Los decretos se pueden filtrar por materia, número, texto y firma presidencial. Cada ficha incluye un ejemplo hipotético, sus límites y un enlace directo a la publicación en El Peruano. El análisis distingue beneficios posibles, grupos que podrían verse perjudicados, derechos en juego, medidas de control e indicadores de evaluación.

- [D. Leg. 1744 · Extorsión y billeteras digitales](https://jjovanovic12.github.io/peru-en-claro/#dl-1744)
- [D. Leg. 1757 · Datos de llamadas y control judicial](https://jjovanovic12.github.io/peru-en-claro/#analisis-1757)
- [D. Leg. 1759 · Servidumbres y patrimonio arqueológico](https://jjovanovic12.github.io/peru-en-claro/#analisis-1759)
- [D. Leg. 1761 · Vigilancia después de la condena](https://jjovanovic12.github.io/peru-en-claro/#analisis-1761)

## Método y alcance

Se comprobó en cada publicación la invocación de la [Ley 32743](https://busquedas.elperuano.pe/dispositivo/EX/2567343-1), el voto aprobatorio del Consejo de Ministros, la fecha y la firma. La [fe de erratas](https://busquedas.elperuano.pe/dispositivo/EX/2568120-1) corrigió el encabezado de la ley. Se incluyen las ediciones extraordinarias. Al 20 de diciembre de 2026 había 12 normas en materia de seguridad ciudadana y 8 vinculadas al fenómeno El Niño. Keiko Fujimori suscribió 17 y Luis Galarreta firmó 3 como encargado del despacho presidencial.

La guía toma como punto de partida el texto publicado de cada norma. Los riesgos son valoraciones jurídicas y los indicadores son propuestas de evaluación. Los precedentes se distinguen de las demandas presentadas. Un cuestionamiento no acredita por sí mismo una infracción constitucional. La guía no mide resultados de ejecución ni certifica la vigencia consolidada tras el corte.

## Actualización

Una tarea programada en ChatGPT consulta las ediciones ordinarias y extraordinarias de El Peruano durante la delegación. La tarea requiere acceso de escritura a este repositorio. GitHub Pages vuelve a generar el sitio cuando cambia la rama `main`. La portada muestra la fecha de publicación de la norma más reciente incorporada. La verificación del texto oficial y la publicación pueden tomar tiempo. Los análisis se preparan con ayuda de IA.

### Cómo se incorpora una ficha

1. Verificar el decreto completo en El Peruano. Comprobar número, materia delegada, plazo de emisión, fecha de publicación, artículos, firma, condiciones de vigencia y límites. No contar anuncios, proyectos ni fe de erratas como nuevos decretos.
2. Revisar el [índice publicado](https://jjovanovic12.github.io/peru-en-claro/indice.json) y la carpeta [decretos](_data/decretos). Cada número y código de publicación se incluyen una sola vez.
3. Añadir un archivo UTF-8 en `_data/decretos/dlNUMERO.json` con los mismos campos que [el ejemplo 1759](_data/decretos/dl1759.json). El campo `id` es un entero. Usar fechas ISO y texto plano. Usar como área principal «Seguridad ciudadana» o «Fenómeno El Niño» según los numerales del artículo 2. Incluir en `cites` todos los numerales invocados. Usar un icono de `app.js` o `file`.
4. Escribir un ejemplo propio, la ventaja potencial, los posibles beneficiados y perjudicados, el riesgo constitucional específico, la salvaguarda y un indicador comprobable. En `sources` van primero la Constitución y la ley delegante, luego las referencias pertinentes. Usar `note` solo para controversias documentadas, de lo contrario dejar la cadena vacía.
5. Verificar los datos, el despliegue de Pages, el enlace directo `#analisis-NUMERO` y el nuevo total. La publicación de una norma no acredita su ejecución ni equivale a una decisión sobre su constitucionalidad.

### Desarrollo y consulta local

- GitHub Pages usa Jekyll desde la raíz de `main`. Genera `datos.js`, `indice.json` y `decretos-32743.csv` a partir de las fichas JSON. El navegador calcula totales, fechas, firmas, filtros y cronología.
- Ejecuta `node --check app.js` y `node fuentes/verificar.cjs` en Node.js 22 o superior. La prueba comprueba el grupo inicial y simula una incorporación sin publicarla.
- Para trabajar sin Jekyll, ejecuta `python3 fuentes/generar.py` y abre `_site/index.html`. Los enlaces externos requieren conexión.
- Los archivos de texto y JSON de `fuentes/` se conservan como archivo histórico de los veinte primeros decretos. Las fichas vigentes están en `_data/decretos/`. La imagen `palacio.webp` es una ilustración generada del Palacio de Gobierno.
