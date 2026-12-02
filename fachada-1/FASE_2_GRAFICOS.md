# SENATI WORLD · Fase 2 — gráficos

El modelo arquitectónico, las dimensiones, materiales base, distribuciones, rutas y colisiones permanecen intactos. Las mejoras se aplican en el renderizado: editor y su recorrido, recorrido individual, multijugador, simulador y visor exterior.

- Iluminación diurna equilibrada, sombras con cobertura del campus (multijugador tenía frustum de avatar), mapas de 2048–4096 según GPU.
- Reflejos ambientales PMREM procedurales, sin archivos externos; fallback si no se pueden generar.
- Filtrado anisotrópico y microrrelieve procedural del concreto existente; no se desplazan vértices.
- Cuatro perfiles compartidos, preferencia local, resolución adaptativa opcional, límites de píxeles y presupuesto de sombras. No afecta las físicas.
- Editor y simulador conservan ajustes guardados de iluminación y sombras; el selector de calidad puede sobrescribirlos por decisión del usuario.
- Pruebas matemáticas y compilación CI. Validar visualmente sombras, reflejos, FPS, avatares y recorridos en navegador; no se ha medido FPS real ni implementado ray tracing, SSAO o texturas externas.

## Revisión Fase 2+

Normales y rugosidad procedurales de concreto, baldosas y ropa; albedo original intacto. Avatares de recorrido redondeados, escritorio con radio de cantos corregido. Oclusión de contacto aproximada opcional basada en profundidad, no SSAO físicamente exacta. Se desactiva en Bajo o con escala adaptativa inferior al 79%. En Bajo no se genera el entorno de reflejos; se revisan solo materiales visibles cada 3,5 s y se deduplican texturas. Sesgo de sombras ajustado. Sin prometer FPS ni coincidencia fotográfica.
