# Fachada-1 · Pirámide SENATI 3D

Proyecto didáctico de visualización exterior, editor de escenarios, recorrido de seis pisos y simulador de emergencias. Incluye inicio de sesión y base de datos MySQL.

## Instalación

Requisitos: Laragon o XAMPP con Apache, PHP 8.1 o posterior y MySQL/MariaDB (PDO MySQL habilitado); navegador con WebGL. Node.js para recompilar el frontend.

1. Clona Tarea-67 en `C:\laragon\www\Tarea-67` o copia solo esta carpeta en `C:\laragon\www\fachada-1`.
2. Inicia Apache y MySQL. Para una instalación nueva, importa `database/schema.sql` en phpMyAdmin. Si ya tienes la base `aula3d`, consérvala y revisa las migraciones necesarias (`database/ACTUALIZAR_BD_EXISTENTE.sql` y `database/usuarios.sql`). Haz copia de seguridad antes de aplicar migraciones.
3. Desde la carpeta fachada-1, recompila el frontend para incluir los cambios más recientes:

```powershell
npm ci
npm run check
npm run build
```

4. Abre http://localhost/Tarea-67/fachada-1/FACHADA_EXTERIOR.html o http://localhost/fachada-1/FACHADA_EXTERIOR.html según la ubicación. Usa el puerto de Apache que corresponda. Recarga con Ctrl+F5.

## Accesos

- [FACHADA_EXTERIOR.html](FACHADA_EXTERIOR.html): visor exterior sin inicio de sesión ni MySQL.
- [login.php](login.php): inicio de sesión y acceso al sistema.
- [registro.php](registro.php): registro; la primera cuenta desde localhost es administradora.
- [recorrer.php](recorrer.php): recorrido tridimensional.
- [index.php](index.php): editor de escenarios.
- [simulador.php](simulador.php): simulador para administradores.
- [VISTA_DIMENSIONES_V10.html](VISTA_DIMENSIONES_V10.html): plano vigente.
- [diagnostico.php](diagnostico.php): diagnóstico para administradores desde localhost.

## Estructura

- `src/`: código fuente Three.js y recursos de entrada de Vite.
- `public/assets/`: frontend compilado que cargan las páginas; no eliminar aunque existan archivos similares en src.
- `assets/`: estilos y datos usados directamente por las páginas.
- `config/`, `api/`, `database/`: autenticación, persistencia y SQL.
- `referencias/`: fotografías y planos de referencia.
- `scripts/`: verificaciones vigentes, ejecutadas mediante npm run check.

## Documentación vigente

- [FACHADA_EXTERIOR.md](FACHADA_EXTERIOR.md)
- [INSTRUCCIONES_V10.md](INSTRUCCIONES_V10.md)
- [INTERIORES_V11.md](INTERIORES_V11.md) (incluye los cambios V13).

Las maquetas y rutas son aproximaciones didácticas, no planos arquitectónicos certificados ni evaluaciones profesionales de seguridad. No publiques esta instalación en Internet sin revisar la seguridad. No solicita credenciales institucionales SENATI.

Las versiones anteriores permanecen en el historial de Git.
