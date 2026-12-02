# Guía de Despliegue y Uso en el Nuevo Servidor — SIGESP Legacy en Docker

Esta carpeta (`sigesp-docker-deploy/`) contiene **todo** lo necesario para montar SIGESP Legacy (PHP 5.2 + Apache + PostgreSQL 15 en `LATIN9` + Base de Datos limpia en 0) en cualquier servidor nuevo con Docker.

---

## 1. Requisitos en el Nuevo Servidor

Solo necesitas tener **Docker** y **Docker Compose** instalados:

### En Linux (Ubuntu / Debian — Recomendado)
```bash
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
# Cierra sesión y vuelve a entrar, luego verifica:
docker --version
docker compose version
```

### En Windows Server / Windows 10-11
Instala **Docker Desktop** y asegúrate de que esté en ejecución.

---

## 2. Cómo Copiar y Montar en el Nuevo Servidor

1. **Copia la carpeta completa `sigesp-docker-deploy/`** al nuevo servidor (por USB, `scp`, `rsync`, WinSCP, etc.), por ejemplo en `/opt/sigesp-docker-deploy`.
2. Abre una terminal dentro de esa carpeta:
   ```bash
   cd /opt/sigesp-docker-deploy
   ```
3. *(Solo en Linux)* Asegura permisos de escritura para reportes temporales/exportaciones de SIGESP:
   ```bash
   chmod -R 775 sigesp/backup
   ```
4. **Levanta todo el sistema con un solo comando**:
   ```bash
   docker compose up -d --build
   ```
   > En el **primer arranque**, PostgreSQL creará automáticamente la base de datos `db_sigesp_2026` en codificación **`LATIN9`** e importará `postgres/initdb/01_sigesp_limpia_latin9.sql`. Esto tarda entre 10 y 30 segundos.

5. **Verifica que los 3 contenedores estén arriba (`Up` / `healthy`)**:
   ```bash
   docker compose ps
   ```
   Debes ver:
   - `sigesp-db` (`healthy`) — PostgreSQL 15 en `LATIN9`
   - `sigesp-php` (`Up`) — PHP 5.2.17 con `pgsql`, `gd`, `mbstring`, `mcrypt`, `xml`, `zip`, `soap`, etc.
   - `sigesp-web` (`Up`) — Apache 2.4 en el puerto `8080`

6. **Abre SIGESP en el navegador**:
   - Desde el mismo servidor: `http://localhost:8080/sigesp/inicio.html`
   - Desde otra PC en la red: `http://<IP_DEL_SERVIDOR>:8080/sigesp/inicio.html`
   - Ingresa con las credenciales guardadas en `CREDENCIALES_ACCESO.txt`:
     - **Usuario**: `ADMINISTRADOR`
     - **Clave**: `Nuevo2026**`

---

## 3. Cómo Configurar tu Nueva Empresa (Paso a Paso dentro de SIGESP)

La base de datos inicia con `NUEVA EMPRESA C.A.` en 0 operaciones. Sigue este orden dentro de SIGESP:

### Paso A — Editar los datos de la Empresa y Nombres de Estructura
1. Entra al módulo **Configuración (`CFG`)** -> menú **Definiciones -> Empresa**.
2. Haz clic en **Buscar** (lupa en la barra superior) y selecciona el código `0001` (`NUEVA EMPRESA C.A.`).
3. Modifica los datos de tu institución:
   - **Nombre**, **Título**, **Siglas**, **RIF**, **Dirección**, **Teléfono**, **Correo** y **Período** (ej. `01/01/2026`).
   - En la pestaña de **Presupuesto de Gasto / Estructuras**, ya viene configurado en modalidad **5 niveles** (`Sector -> Programa -> Subprograma -> Proyecto -> Actividad`) con nombres genéricos editables. Puedes dejarlos así o renombrar cada nivel a gusto.
4. Haz clic en **Guardar** en la barra superior.
5. *(Opcional)* Para cambiar el logo de los reportes, reemplaza la imagen `sigesp/shared/imagebank/logo.jpg` (o ajusta el nombre del archivo en `sigesp/sigesp_config.php`).

### Paso B — Crear tu Estructura Presupuestaria (Libre: múltiples actividades por proyecto)
1. En **Configuración (`CFG`)** -> **Presupuesto de Gasto -> Estructura Presupuestaria**.
2. Crea tus niveles en orden:
   - Nivel 1 (`Sector`) -> Nivel 2 (`Programa`) -> Nivel 3 (`Subprograma`) -> Nivel 4 (`Proyecto`) -> Nivel 5 (`Actividad`).
   - Puedes crear tantas actividades como necesites debajo de un mismo proyecto (ej. Proyecto `01` con Actividad `01`, Actividad `02`, etc.).

### Paso C — Cargar Cuentas Presupuestarias de Egreso
1. Una vez creada tu estructura, ve a **Configuración (`CFG`) -> Presupuesto de Gasto -> Plan de Cuentas Presupuestario**.
2. Selecciona tu estructura y agrega las partidas que necesites desde el **Catálogo de Recursos y Egresos ONAPRE** (`sigesp_plan_unico_re`, que ya viene precargado con 1.770 partidas).
3. El **Plan de Ingresos (`SPI`)** y el **Plan de Cuentas Patrimoniales / Institucionales (`SCG`)** ya vienen cargados y limpios (sin cuentas bancarias ni proveedores de la empresa anterior).

### Paso D — Crear Bancos, Cuentas Bancarias y Usuarios
1. **Bancos**: En **Configuración -> Bancos -> Bancos / Cuentas Bancarias** (y crea sus cuentas contables hijas bajo `111010201000000` Bancos Públicos o `111010202000000` Bancos Privados).
2. **Usuarios**: En **Seguridad (`SSS`) -> Usuarios**, crea los usuarios de tu equipo y asígnalos a cualquiera de los **23 grupos** que ya quedaron conservados.

---

## 4. Comandos Útiles de Operación en el Servidor

### Ver logs en tiempo real
```bash
docker compose logs -f
```

### Detener o reiniciar sin perder datos
```bash
docker compose stop
docker compose start
docker compose restart
```

### Hacer respaldo diario de la Base de Datos (en LATIN9)
```bash
docker exec sigesp-db pg_dump -U sigesp_admin -d db_sigesp_2026 --encoding=LATIN9 -F c -f /tmp/respaldo.backup
docker cp sigesp-db:/tmp/respaldo.backup ./respaldo_$(date +%Y%m%d_%H%M).backup
```

### Restaurar un respaldo en Docker
```bash
docker cp ./mi_respaldo.backup sigesp-db:/tmp/mi_respaldo.backup
docker exec -it sigesp-db pg_restore -U sigesp_admin -d db_sigesp_2026 --clean --if-exists --no-owner /tmp/mi_respaldo.backup
```

### Reiniciar la base de datos a 0 nuevamente (re-importando la plantilla limpia)
> **Cuidado**: Esto borra todos los datos actuales en el volumen de PostgreSQL.
```bash
docker compose down -v
docker compose up -d
```
