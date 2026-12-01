# Pirámide SENATI 3D

El proyecto activo de `main` está en [fachada-1/](fachada-1/). La rama independiente `keniber_piramide` no se modifica.

## Abrir en Laragon

Clona el repositorio en `C:\laragon\www\Tarea-67`, inicia Apache en Laragon y abre:

- http://localhost/Tarea-67/ — acceso directo a la fachada exterior.
- http://localhost/Tarea-67/fachada-1/login.php — acceso al proyecto completo.
- http://localhost/Tarea-67/fachada-1/VISTA_DIMENSIONES_V10.html — plano de dimensiones.

Si Apache usa el puerto 8080, añade `:8080` después de `localhost`. Si instalaste solo la carpeta fachada-1 directamente en www, usa `http://localhost/fachada-1/` y las rutas correspondientes.

Para actualizar los recursos 3D compilados:

```powershell
cd "C:\laragon\www\Tarea-67\fachada-1"
npm ci
npm run check
npm run build
```

Recarga con Ctrl+F5. La fachada exterior no requiere MySQL; el acceso completo sí. Consulta [la guía de instalación](fachada-1/README.md).

Se conservan el código fuente, recursos compilados, fotografías de referencia y base de datos. Las vistas y guías obsoletas se retiraron del árbol activo; permanecen en el historial de Git.
