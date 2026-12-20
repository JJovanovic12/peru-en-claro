# Perú en claro

Guía interactiva de los decretos legislativos peruanos 1742 a 1761, publicados bajo la Ley 32743. **Corte al 20 de diciembre de 2026.**

[Abrir la guía](https://jjovanovic12.github.io/peru-en-claro/) · [Análisis crítico](https://jjovanovic12.github.io/peru-en-claro/#analisis) · [Cronología](https://jjovanovic12.github.io/peru-en-claro/#cronologia) · [Datos en CSV](decretos-32743.csv)

## Qué puedes consultar

Los 20 decretos se pueden filtrar por materia, número, texto y firma presidencial. Cada ficha incluye un ejemplo hipotético, sus límites y un enlace directo a la publicación en El Peruano. El análisis distingue beneficios posibles, grupos que podrían verse perjudicados, derechos en juego, medidas de control e indicadores de evaluación.

- [D. Leg. 1744 · Extorsión y billeteras digitales](https://jjovanovic12.github.io/peru-en-claro/#dl-1744)
- [D. Leg. 1757 · Datos de llamadas y control judicial](https://jjovanovic12.github.io/peru-en-claro/#analisis-1757)
- [D. Leg. 1759 · Servidumbres y patrimonio arqueológico](https://jjovanovic12.github.io/peru-en-claro/#analisis-1759)
- [D. Leg. 1761 · Vigilancia después de la condena](https://jjovanovic12.github.io/peru-en-claro/#analisis-1761)

## Método y alcance

Se comprobó en cada publicación la invocación de la [Ley 32743](https://busquedas.elperuano.pe/dispositivo/EX/2567343-1), el voto aprobatorio del Consejo de Ministros, la fecha y la firma. La [fe de erratas](https://busquedas.elperuano.pe/dispositivo/EX/2568120-1) corrigió el encabezado de la ley. Se incluyen las ediciones extraordinarias. Hay 12 normas en materia de seguridad ciudadana y 8 vinculadas al fenómeno El Niño. Keiko Fujimori suscribió 17 y Luis Galarreta firmó 3 como encargado del despacho presidencial.

La guía toma como punto de partida el texto publicado de cada norma. Los riesgos son valoraciones jurídicas y los indicadores son propuestas de evaluación. Los precedentes se distinguen de las demandas presentadas. Un cuestionamiento no acredita por sí mismo una infracción constitucional. La guía no mide resultados de ejecución ni certifica la vigencia consolidada tras el corte.

## Uso y mantenimiento

El sitio es estático. Abre `index.html` en un navegador para usarlo localmente. La consulta de los documentos externos requiere conexión.

- La interfaz se define en `index.html`, `estilo.css` y `app.js`.
- En `fuentes/` se encuentran los metadatos, las fichas, las referencias y los análisis en texto editable. Cada análisis ocupa siete líneas. La primera identifica el decreto, el tema, los artículos de la Constitución y la norma. Las otras seis contienen la ventaja, los dos grupos afectados, el riesgo, los controles y el indicador.
- Ejecuta `python3 fuentes/generar.py` para regenerar `datos.js` y el CSV. Comprueba el resultado con `node --check app.js` y `node fuentes/verificar.cjs` en Node.js 22 o superior.
- El archivo `palacio.webp` es una ilustración generada del Palacio de Gobierno, de carácter decorativo.

La publicación en GitHub Pages usa la raíz de la rama `main`. El conjunto de datos y las pruebas corresponden a la fecha de corte indicada.
