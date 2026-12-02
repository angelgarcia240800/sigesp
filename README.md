# sigesp

Paquete Docker autocontenido de **SIGESP Legacy (PHP 5.2 + Apache 2.4 + PostgreSQL 15 en LATIN9)** con base de datos saneada en 0 lista para desplegar en un servidor nuevo (Linux o Windows).

## Inicio rápido

```bash
git clone https://github.com/angelgarcia240800/sigesp.git
cd sigesp
docker compose up -d --build
```

Luego abre en el navegador: **`http://localhost:8080/sigesp/inicio.html`**

## Documentación incluida
- `INSTRUCCIONES_WINDOWS.txt` — Qué descargar e instalar en Windows + comandos y firewall.
- `INSTRUCCIONES_LINUX.txt` — Instalación en Ubuntu/Debian + comandos y firewall.
- `GUIA_DATOS_NUEVA_EMPRESA.txt` — Checklist de recaudos para la nueva empresa y paso a paso dentro de SIGESP.
- `CREDENCIALES_ACCESO.txt` — Usuario único `ADMINISTRADOR` y credenciales de PostgreSQL.
- `README_DESPLIEGUE.md` — Referencia completa de arquitectura y operación.
