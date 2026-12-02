-- ============================================================================
-- SCRIPT DE SANEAMIENTO TOTAL SIGESP LEGACY (DEJAR EN 0 PARA NUEVA EMPRESA)
-- Fuente: db_junreca_2026 -> Plantilla Limpia 2026 (LATIN9)
-- ============================================================================

SET client_encoding = 'UTF8';

BEGIN;

-- ============================================================================
-- 1. NOMINA Y RECURSOS HUMANOS (0 nominas, 0 personal, 0 historicos)
--    Se conservan catalogos oficiales IVSS, bancos, profesiones, sueldo minimo
-- ============================================================================
TRUNCATE TABLE
    sno_thsalida,
    sno_thresumen,
    sno_thvacacpersonal,
    sno_thconceptopersonal,
    sno_thconstantepersonal,
    sno_thpersonalnomina,
    sno_thconcepto,
    sno_thconstante,
    sno_thcargo,
    sno_thasignacioncargo,
    sno_thgrado,
    sno_thtabulador,
    sno_thunidadadmin,
    sno_thclasificacionobrero,
    sno_thsubnomina,
    sno_thperiodo,
    sno_thnomina,
    sno_hsalida,
    sno_hresumen,
    sno_hvacacpersonal,
    sno_hconceptopersonal,
    sno_hconstantepersonal,
    sno_hpersonalnomina,
    sno_hconcepto,
    sno_hconstante,
    sno_hcargo,
    sno_hasignacioncargo,
    sno_hgrado,
    sno_htabulador,
    sno_hunidadadmin,
    sno_hclasificacionobrero,
    sno_hsubnomina,
    sno_hperiodo,
    sno_hnomina,
    sno_salida,
    sno_resumen,
    sno_vacacpersonal,
    sno_conceptopersonal,
    sno_constantepersonal,
    sno_personalisr,
    sno_personalnomina,
    sno_dt_scg,
    sno_dt_spg,
    sno_concepto,
    sno_constante,
    sno_cargo,
    sno_asignacioncargo,
    sno_grado,
    sno_tabulador,
    sno_unidadadmin,
    sno_ubicacionfisica,
    sno_subnomina,
    sno_periodo,
    sno_nomina,
    sno_personal,
    sno_dedicacion,
    sno_tipopersonal,
    sno_tipopersonalsss,
    sno_clasificaciondocente,
    sno_clasificacionobrero,
    sno_escaladocente,
    sno_programacionreporte,
    sno_archivotxtcampo,
    sno_archivotxt,
    srh_gerencia,
    srh_organigrama
CASCADE;

-- ============================================================================
-- 2. MOVIMIENTOS TRANSACCIONALES (CXP, SOC, SEP, SIV, SCB, SAF, SPG, SPI, SCG)
--    Se vacian primero las tablas hijas/movimientos antes de proveedores y bancos
-- ============================================================================
TRUNCATE TABLE
    scb_movbco_fuefinanciamiento,
    scb_movbco_scg,
    scb_movbco_spg,
    scb_movbco_spi,
    scb_movbco,
    scb_conciliacion,
    scb_errorconcbco,
    scb_prog_pago,
    scb_ctabanco,
    scb_agencias,
    cxp_sol_banco,
    cxp_historico_solicitud,
    cxp_historico_rd,
    cxp_dt_solicitudes,
    cxp_solicitudes,
    cxp_rd_scg,
    cxp_rd_spg,
    cxp_rd_cargos,
    cxp_rd_deducciones,
    cxp_rd,
    soc_enlace_sep,
    soc_dta_cargos,
    soc_dts_cargos,
    soc_dt_bienes,
    soc_dt_servicio,
    soc_cuentagasto,
    soc_solicitudcargos,
    soc_ordencompra,
    soc_serviciocargo,
    soc_servicios,
    soc_tiposervicio,
    soc_modalidadclausulas,
    sep_dta_cargos,
    sep_dt_articulos,
    sep_solicitudcargos,
    sep_cuentagasto,
    sep_solicitud,
    sep_conceptocargos,
    sep_conceptos,
    siv_cargosarticulo,
    siv_articulo,
    siv_tipoarticulo,
    siv_almacen,
    rpc_espexprov,
    saf_dta,
    saf_activo,
    spg_dt_cmp,
    spg_dtmp_cmp,
    spi_dt_cmp,
    spi_dtmp_cmp,
    spg_cuenta_fuentefinanciamiento,
    spg_dt_fuentefinanciamiento,
    spg_cuentas,
    spg_dt_unidadadministrativa,
    spg_unidadadministrativa,
    spg_ministerio_ua,
    apr_contable,
    apr_nomina,
    apr_presupuesto,
    scg_dt_cmp,
    scg_saldos,
    scg_casa_presu,
    sigesp_cmp,
    sigesp_cmp_md
CASCADE;

-- Proveedores, Beneficiarios y Bancos (conservar solo fila por defecto si existe)
DELETE FROM rpc_proveedor WHERE cod_pro <> '----------';
DELETE FROM rpc_beneficiario WHERE ced_bene <> '----------';
DELETE FROM scb_banco WHERE codban <> '---';

-- ============================================================================
-- 3. ESTRUCTURAS PRESUPUESTARIAS (0 estructuras) Y PLAN DE INGRESOS (en 0)
--    Se conserva Plan Unico ONAPRE (sigesp_plan_unico_re / sigesp_plan_unico)
-- ============================================================================
DELETE FROM spg_ep5 WHERE codestpro1 <> '-------------------------';
DELETE FROM spg_ep4 WHERE codestpro1 <> '-------------------------';
DELETE FROM spg_ep3 WHERE codestpro1 <> '-------------------------';
DELETE FROM spg_ep2 WHERE codestpro1 <> '-------------------------';
DELETE FROM spg_ep1 WHERE codestpro1 <> '-------------------------';

-- Conservar Plan de Ingresos (spi_cuentas y spi_cuentas_estructuras) pero con montos en 0
UPDATE spi_cuentas SET
    previsto = 0,
    aumento = 0,
    disminucion = 0,
    devengado = 0,
    cobrado = 0,
    cobrado_anticipado = 0,
    enero = 0, febrero = 0, marzo = 0, abril = 0, mayo = 0, junio = 0,
    julio = 0, agosto = 0, septiembre = 0, octubre = 0, noviembre = 0, diciembre = 0;

UPDATE spi_cuentas_estructuras SET
    previsto = 0,
    enero = 0, febrero = 0, marzo = 0, abril = 0, mayo = 0, junio = 0,
    julio = 0, agosto = 0, septiembre = 0, octubre = 0, noviembre = 0, diciembre = 0;

-- ============================================================================
-- 4. CONTABILIDAD: SANEAMIENTO QUIRURGICO DE scg_cuentas
-- ============================================================================
DROP TABLE IF EXISTS scg_cuentas_bak_2026;

-- 6.1 Quitar cuentas bancarias especificas y con numeros de cuenta (niveles 7 y 8)
--     Se conservan los abuelos: 111010200000000 (BANCOS), 111010201000000 (BANCOS PUBLICOS),
--     111010202000000 (BANCOS PRIVADOS) y 111020100000000 (INVERSIONES EN FIDEICOMISO)
DELETE FROM scg_cuentas
WHERE (sc_cuenta LIKE '111010201%' AND sc_cuenta <> '111010201000000')
   OR (sc_cuenta LIKE '111010202%' AND sc_cuenta <> '111010202000000')
   OR (sc_cuenta LIKE '111020101%' AND sc_cuenta <> '111020101000000')
   OR (sc_cuenta LIKE '111020102%' AND sc_cuenta <> '111020102000000')
   OR sc_cuenta IN (
       '119990101010001', -- Banco Patria
       '112039901030001', -- Banco Bicentenario
       '112039901030002', -- Banco de Venezuela
       '112030101010001', -- CUENTAS POR COBRAR JUNRECA
       '211040101010204'  -- Comisiones Bancarias Banco de Venezuela
   );

-- 6.2 Quitar cuentas auxiliares de proveedores y contratistas especificos de la otra empresa
--     Se conservan los abuelos (status='S') y la cuenta generica 211040101010203 (Cuentas por Pagar Proveedores)
DELETE FROM scg_cuentas
WHERE status = 'C'
  AND (
      (sc_cuenta LIKE '21104010101%' AND sc_cuenta <> '211040101010203')
      OR (sc_cuenta LIKE '21104020101%')
  );

-- 6.3 Limpieza de seguridad adicional: anticipos a contratistas especificos, intereses bancarios con nro de cuenta y cuentas propias
DELETE FROM scg_cuentas
WHERE (sc_cuenta LIKE '12203010101%' AND status = 'C')
   OR (sc_cuenta LIKE '12203020101%' AND status = 'C')
   OR (sc_cuenta LIKE '51502010101%')
   OR (sc_cuenta LIKE '51502010102%')
   OR (sc_cuenta LIKE '51502020101%')
   OR sc_cuenta IN (
       '213010101010001' -- Ingresos por intereses Fideicomiso de Administracion Bicentenario
   )
   OR (status = 'C' AND denominacion ~* '(junreca|cortulara|cta\.|cta cte|n°|nº|0102-|c\.a\.?$|s\.a\.?$|r\.l\.?$|coop\.)');

-- ============================================================================
-- 7. LIMPIEZA FINA DE CATALOGOS BASE (MONEDAS, PREFIJOS, CARGOS, DEDUCCIONES)
-- ============================================================================
-- Eliminar moneda de prueba GG
DELETE FROM sigesp_dt_moneda WHERE codmon = '003';
DELETE FROM sigesp_moneda WHERE codmon = '003';

-- Eliminar prefijo de prueba 0000GG y reiniciar correlativos a 1
DELETE FROM sigesp_dt_prefijos WHERE id = '0006' OR codusu <> 'ADMINISTRADOR';
DELETE FROM sigesp_prefijos WHERE id = '0006';
UPDATE sigesp_prefijos
SET nro_actual = prefijo || '000000001';

-- Eliminar cargo y deduccion especificos de buseta Ford de JUNRECA
DELETE FROM sigesp_cargos WHERE codcar = '00006';
DELETE FROM sigesp_deducciones WHERE codded = '00011';

-- Eliminar marcas de apertura para iniciar en 0 apertura
DELETE FROM sigesp_config WHERE seccion = 'APERTURA';

-- ============================================================================
-- 8. SEGURIDAD: SOLO 1 USUARIO (ADMINISTRADOR) + CONSERVAR GRUPOS
--    Clave de ADMINISTRADOR: Nuevo2026**  -> b64_sha1('sigespNuevo2026**')
-- ============================================================================
TRUNCATE TABLE
    sss_registro_eventos,
    sss_registro_fallas,
    sss_historico_cambio_pwd
CASCADE;

DELETE FROM sss_usuarios_en_grupos WHERE codusu <> 'ADMINISTRADOR';
DELETE FROM sss_derechos_usuarios WHERE codusu <> 'ADMINISTRADOR';
DELETE FROM sss_permisos_internos WHERE codusu <> 'ADMINISTRADOR';
DELETE FROM sss_usuario_sistema WHERE codusu <> 'ADMINISTRADOR';
DELETE FROM sss_usuariosdetalle WHERE codusu <> 'ADMINISTRADOR';
DELETE FROM sss_usuarios WHERE codusu <> 'ADMINISTRADOR';

UPDATE sss_usuarios
SET pwdusu    = 'nAic9PtYT2xSYsJCVoaB+RMjibs',
    estatus   = 1,
    ultingusu = '2026-01-01',
    nomusu    = 'ADMINISTRADOR',
    apeusu    = 'SISTEMA'
WHERE codusu = 'ADMINISTRADOR';

-- ============================================================================
-- 9. EMPRESA: PLANTILLA GENERICA "NUEVA EMPRESA C.A." CON ESTRUCTURA LIBRE
-- ============================================================================
UPDATE sigesp_empresa
SET nombre     = 'NUEVA EMPRESA C.A.',
    titulo     = 'NUEVA EMPRESA C.A.',
    sigemp     = 'NUEVA',
    direccion  = 'DIRECCION DE LA EMPRESA',
    telemp     = '0000-0000000',
    faxemp     = '',
    email      = 'contacto@nuevaempresa.com',
    website    = '',
    rifemp     = 'J-00000000-0',
    nitemp     = '',
    periodo    = '2026-01-01',
    estmodest  = 2,
    nomestpro1 = 'Sector',
    nomestpro2 = 'Programa',
    nomestpro3 = 'Subprograma',
    nomestpro4 = 'Proyecto',
    nomestpro5 = 'Actividad'
WHERE codemp = '0001';

COMMIT;
