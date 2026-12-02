# Fase 3 — Entorno interactivo

Integración sin modificar los tres módulos arquitectónicos V20. E selecciona el objetivo cercano del mismo piso. El editor y recorrido individual permiten escoger destino de ascensor con teclas 1–6 y Q para cerrar el panel. El multijugador conserva reservas de PC y viajes compartidos existentes. Bancas utilizables en los tres recorridos; silla, ventilador, computadora (tres preguntas didácticas y cambio temporal de pantalla) y señales en editor. E vuelve a levantar; no se guardan cambios temporales de muebles. Las puertas de aula no se cierran encima del jugador. Puertas multijugador locales, no sincronizadas; banca sin reserva servidor, comprobación de proximidad local. No se añade acceso posterior jugable ni cambia el modelo. Validar con navegador y LAN real; paneles con teclado, no mouse.

Ajuste: el recorrido individual incluye ventiladores, señales y sillas guardadas; al usar una PC se oculta temporalmente el alumno decorativo que ocupaba ese asiento y se restaura al levantarse o cambiar de planta. La cámara de tercera persona de los asientos utiliza la posición anterior del jugador. Se conserva el estado de guardado.

## Fase 3 reforzada — asientos y ProximityPrompt

Registro de tres plazas por banca exterior y superficies reales de bancas del hall (16 negras y banca azul subdividida), con altura del asiento, planta y orientación. Sillas colocadas con rotación y escala. Indicador flotante proyectado en pantalla, tecla E y Espacio para levantarse. No se modifica geometría V20. En multijugador la ocupación se verifica contra jugadores conocidos localmente; no es reserva atómica en servidor. Prueba automática sobre el modelo real V20.

Postura con rodilla articulada y altura real, E/Espacio para levantarse, V disponible mientras está sentado. En editor se oculta temporalmente el NPC decorativo que ocupa una silla, se restaura al levantarse y salir. Se excluyen las plazas ocupadas por jugadores remotos de la selección multijugador. Instrumentación de prueba disponible únicamente en la compilación CI específica VITE_SEAT_TEST=1.
