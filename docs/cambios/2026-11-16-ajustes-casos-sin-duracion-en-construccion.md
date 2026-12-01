# Ajustes de casos: sin duración y "En construcción"

## Qué se cambió

- Se quitó la "Duración" de los metadatos de todos los casos.
- En el agente de WhatsApp se sacaron la frase de derivación a una persona y el stack pendiente.
- Los casos en desarrollo (Carga de visitas, agente de WhatsApp y peluquería) ahora dicen "En construcción". Carga de visitas dejó de mostrar cifras.

## Por qué

Jorge no fijó duraciones ni las llevó registradas, así que la fila solo mostraba `[COMPLETAR]` o una fecha sin respaldo. Mostrar un dato pendiente en tres casos publicados restaba credibilidad.

La derivación a una persona y el stack del agente de WhatsApp no están decididos. Es preferible no mostrarlos que dejarlos como pendientes visibles. Las cifras de Carga de visitas (perfiles y pruebas automáticas) tampoco están confirmadas.

"En construcción" comunica mejor que "En desarrollo" que el trabajo avanza pero todavía no es un producto terminado.

## Cómo funciona ahora

- `src/content.types.ts`: `MetadatosCaso` y `TextosDetalle.metadatos` ya no tienen `duracion`. El stack vacío significa "todavía no se publica".
- `src/content.ts`: `casoBase()` y cada caso dejaron de declarar `duracion`. La constante `ESTADO_EN_CONSTRUCCION` es el estado de `casoBase()` y de los tres casos en desarrollo. La etiqueta del Laboratorio (`inicio.casos.laboratorio.etiqueta`) pasó a "EN CONSTRUCCIÓN".
- `src/components/case/CaseHeader.tsx`: la fila de metadatos arma Rol, Stack (solo si hay tecnologías) y Estado. Como el contenedor es un `flex` con `flexWrap`, la grilla se acomoda sola con un elemento menos.
- `carga-visitas-contactos` ya no tiene `resultados`. Igual que la Plataforma, el detalle no dibuja la fila de tarjetas (`CaseResults`).
- `agente-whatsapp-ferreteria` quedó con 2 decisiones en "La solución" y `stack: []`, así que su cabecera muestra solo Rol y Estado.

## Decisiones y alternativas descartadas

- **Cambio global de etiqueta.** Los tres casos con estado `'en-desarrollo'` son exactamente los que deben decir "En construcción", así que no hizo falta una etiqueta por caso. El valor interno `'en-desarrollo'` no se tocó: es una clave del tipo, no un texto visible, y renombrarla obligaba a cambiar filtros en `Cases.tsx` y `Lab.tsx` sin beneficio visible.
- **Stack vacío en lugar de opcional.** Se descartó hacer `stack` opcional en el tipo. Basta con que `CaseHeader` omita la fila cuando el arreglo está vacío, y el tipo sigue igual para el resto de los casos.
- **Duración de la Plataforma.** Tenía una fecha escrita ("Marzo – septiembre de 2026"). Se quitó también, porque la decisión de Jorge es no publicar duraciones en ningún caso.
- **Tests.** Se reemplazaron las comprobaciones de `duracion` por otras que verifican que no existe (`content.test.ts` y `CaseDetail.test.tsx`), para que no vuelva sin querer.

## Qué revisar o tener en cuenta a futuro

- Aprendizajes de Carga de visitas: se quitó la mención a los "2,4 segundos" de arranque en frío en Neon, porque es un dato técnico que no aporta a un dueño de negocio. Como la plantilla completa exige al menos 2 aprendizajes, quedó un `COMPLETAR` en su lugar hasta que Jorge pase el texto.
- El agente de WhatsApp tiene ahora 2 decisiones y la plantilla completa no exige un mínimo mayor. Si se publica la derivación o el stack, hay que volver a agregarlos en `content.ts`.
- Los avisos `[COMPLETAR]` que reporta `scripts/verificar-build.mjs --pendientes=aviso` bajaron de 24 a 15. Siguen pendientes aprendizajes, stack de la peluquería, rol de Carga de visitas, imágenes y datos de la Plataforma.
