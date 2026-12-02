<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/sss/dao/sigesp_mod_sss_dao_registroevento.php');
require_once ('sigesp_ctr_spi_servicio.php');

if ($_POST['ObjSon']) {
	$submit = str_replace ( "\\", "", $_POST ['ObjSon'] );
	$json = new Services_JSON();
	$ArJson = $json->decode($submit);
	$oregevent = new registroEventoDao ();
	$oservicio = new ServicioSpi('spi_cuentas');
	
	switch ($ArJson->operacion) {
		
		case 'catalogo' :
			$datos = $oservicio->buscarCuentasSPI($_SESSION["la_empresa"]["codemp"], $ArJson->spi_cuenta, $ArJson->denominacion);
			echo generarJson($datos);
			break;
	}
	unset($json);
	unset($ArJson);
	unset($oregevent);
	unset($oservicio);
}
?>