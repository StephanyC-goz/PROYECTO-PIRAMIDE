# PROYECTO PIRÁMIDE | SENATI WORLD

Campus virtual 3D educativo inspirado en las instalaciones de SENATI. Incluye recorridos individuales, multijugador, avatares, NPC, interacciones con el campus, actividades educativas, editor de escenarios, inventario, tienda virtual y minijuegos.

**Versión de origen:** [Tarea-67 · a954230c](https://github.com/StephanyC-goz/Tarea-67/commit/a954230c0be9355314e4bf533a7cb30cc4ce6f6a). El código corresponde a la integración del ZIP original con R50.

## Descargar el proyecto

[**Descargar PROYECTO PIRÁMIDE (.ZIP)**](https://github.com/StephanyC-goz/PROYECTO-PIRAMIDE/archive/refs/heads/main.zip)

## 1. Requisitos

- Windows 10 u 11.
- Laragon con Apache 2.4, PHP 8.1 o superior, MySQL/MariaDB y extensión PDO MySQL.
- Navegador moderno compatible con WebGL 2 y aceleración gráfica.
- Git (opcional, para clonar y actualizar).
- Node.js 22 y npm (solo para desarrollo y compilación).

## 2. Instalación en Laragon

### Opción A: ZIP

1. Descarga y extrae el ZIP.
2. Renombra la carpeta extraída a `PROYECTO-PIRAMIDE`.
3. Colócala dentro de `C:\laragon\www\`. Comprueba que exista `C:\laragon\www\PROYECTO-PIRAMIDE\fachada-1\inicio.php`.
4. Abre Laragon y pulsa **Start All** para iniciar Apache y MySQL.
5. Configura MySQL según el apartado siguiente.
6. Abre http://localhost/PROYECTO-PIRAMIDE/fachada-1/inicio.php.

Si Apache utiliza el puerto 8080, usa http://localhost:8080/PROYECTO-PIRAMIDE/fachada-1/inicio.php.

El ZIP incluye los recursos compilados en `fachada-1/public/assets/`. No es necesario descargar node_modules para utilizar los recursos incluidos. No abras los archivos PHP mediante doble clic.

### Opción B: Git

En la terminal de Laragon:

```cmd
cd /d C:\laragon\www
git clone --branch main https://github.com/StephanyC-goz/PROYECTO-PIRAMIDE.git
```

Inicia Apache y MySQL y continúa con la configuración.

## 3. Base de datos

Para una instalación nueva, abre HeidiSQL o el gestor MySQL de Laragon y ejecuta el archivo [INSTALAR_TODO.sql](fachada-1/database/INSTALAR_TODO.sql). Prepara las bases `aula3d` y `senati_world`.

Si ya tienes estas bases, realiza una copia de seguridad y revisa las migraciones necesarias. No vuelvas a importar indiscriminadamente ni elimines cuentas, escenarios o datos de jugadores.

La configuración local predeterminada utiliza 127.0.0.1, usuario root y contraseña vacía. Si tu configuración es diferente, ajusta las variables de entorno del servidor `AULA_DB_HOST`, `AULA_DB_NAME`, `AULA_DB_USER`, `AULA_DB_PASS` y, para multijugador, `SENATI_DB_HOST`, `SENATI_DB_PORT`, `SENATI_DB_USER`, `SENATI_DB_PASS`. Utiliza cuentas con permisos mínimos y no publiques credenciales.

Con una base de usuarios vacía, registra la primera cuenta desde localhost para obtener el rol administrador según el flujo existente. Las cuentas posteriores de alumno o visitante requieren aprobación administrativa. Las experiencias compatibles ofrecen acceso de invitado.

## 4. Rutas principales

| Función | Ruta relativa a http://localhost/PROYECTO-PIRAMIDE/ |
| --- | --- |
| Inicio | fachada-1/inicio.php |
| Iniciar sesión | fachada-1/login.php |
| Registro | fachada-1/registro.php |
| Recorrido individual | fachada-1/recorrer.php?guest=1 |
| Multijugador | fachada-1/multiplayer-valery.php |
| Arcade | fachada-1/arcade.html |
| Visor exterior | fachada-1/FACHADA_EXTERIOR.html |
| Visor de dimensiones | fachada-1/VISTA_DIMENSIONES.html |
| Editor (administrador) | fachada-1/index.php |
| Simulador (administrador) | fachada-1/simulador.php |
| Administración | fachada-1/admin.php |

## 5. Controles

| Tecla | Acción |
| --- | --- |
| WASD / flechas | Desplazarse |
| Mouse | Orientar cámara |
| Shift | Correr |
| Espacio | Saltar o levantarse |
| C / Ctrl | Agacharse |
| E | Interactuar |
| V | Cambiar cámara |
| F3 | Liberar / recuperar cursor |
| H | Tableta ETI |
| 1 / 2 / 3 | Carnet / mochila / tableta |
| 4 / 5 / 6 | Foto / gestos / tienda |
| T / B | Chat / voz en multijugador, cuando estén disponibles |
| N | Sonido |
| F2 / Q | Menú / cerrar menú |

Los menús contextuales pueden utilizar otras teclas. Los créditos, recompensas y carnet son virtuales.

## 6. Conexión multijugador LAN

1. Conecta los equipos a la misma red local autorizada.
2. En el equipo anfitrión ejecuta `ipconfig` y localiza la IPv4 del adaptador activo.
3. Comprueba que Apache y MySQL estén iniciados.
4. Desde otro equipo, abre la IP del anfitrión y el puerto real de Apache. Ejemplo ilustrativo: `http://192.168.1.20:8080/PROYECTO-PIRAMIDE/fachada-1/inicio.php`.
5. Accede al multijugador desde el portal.

Configura Apache y el firewall para permitir únicamente el puerto necesario desde la red privada autorizada. No desactives el firewall ni expongas MySQL. Si la red institucional restringe conexiones, solicita autorización. No publiques la instalación en Internet ni utilices túneles sin una auditoría de seguridad específica.

## 7. Actualizaciones

Si clonaste el repositorio:

```cmd
cd /d C:\laragon\www\PROYECTO-PIRAMIDE
git status
git pull --ff-only origin main
```

Si instalaste desde ZIP, descarga la nueva versión en una carpeta separada y conserva tu configuración y base de datos. Recarga el navegador con Ctrl+F5.

## 8. Desarrollo y pruebas

```cmd
cd /d C:\laragon\www\PROYECTO-PIRAMIDE\fachada-1
npm ci
npm run check
npm run build
```

**Estado conocido:** la comprobación histórica de integridad de `senati-atrio.js` falló en la versión fusionada. El flujo de compilación se detuvo antes de recompilar. Se conservan los recursos compilados del ZIP original, pero no se garantiza su equivalencia completa con el código fuente fusionado. Las pruebas de audio y multijugador PHP/MySQL pasaron en el repositorio de origen; la versión no está certificada para producción ni se ha comprobado aquí la LAN física. No se han desactivado verificaciones ni modificado hashes para ocultar diferencias.

Consulta el [resultado de la compilación](https://github.com/StephanyC-goz/Tarea-67/actions/runs/47742963061) y la [documentación histórica R50](fachada-1/FASE13_AUDITORIA_R50.md).

## 9. Estructura del proyecto

- `fachada-1/src/`: código fuente Three.js, modelos e interacciones.
- `fachada-1/public/assets/`: recursos compilados.
- `fachada-1/assets/`: interfaz y estilos.
- `fachada-1/api/` y `config/`: lógica del servidor y configuración.
- `fachada-1/database/`: scripts SQL.
- `fachada-1/referencias/`: fotografías y planos.
- `fachada-1/scripts/`: verificaciones técnicas.

## 10. Seguridad y alcance

Proyecto educativo desarrollado con PHP, MySQL, JavaScript, Three.js y Vite. El modelo no constituye un plano constructivo ni una ruta de evacuación certificada. GitHub aloja el código, pero no ejecuta el servidor PHP/MySQL mediante GitHub Pages. Usa Laragon para la ejecución local y LAN autorizada.
