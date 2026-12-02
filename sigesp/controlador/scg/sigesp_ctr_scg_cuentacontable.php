<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/sss/dao/sigesp_mod_sss_dao_registroevento.php');
require_once ('sigesp_ctr_scg_servicio.php');

if ($_POST['ObjSon']) {
	$submit = str_replace ( "\\", "", $_POST ['ObjSon'] );
	$json = new Services_JSON();
	$ArJson = $json->decode($submit);
	$oregevent = new registroEventoDao ();
	$oservicio = new ServicioScg('scg_cuentas');
	
	switch ($ArJson->operacion) {
		
		case 'catalogo' :
			$datos = $oservicio->buscarCuentasSCG($_SESSION["la_empresa"]["codemp"], $ArJson->codcuenta, $ArJson->dencuenta);
			echo generarJson($datos);
			break;
			
		case 'catalogocuentamovimiento' :
			$oservicio->setCodemp($_SESSION["la_empresa"]["codemp"]);
			$datos = $oservicio->buscarCuentasConMovimiento();
			echo generarJson($datos);
			break;
			
		case 'catalogocuentaresultado':
			$oservicio->setCodemp($_SESSION["la_empresa"]["codemp"]);
			$datos = $oservicio->buscarCuentasResultado();
			echo generarJson($datos);
			break;
			
		case 'catalogocuentafinanciera':
			$oservicio->setCodemp($_SESSION["la_empresa"]["codemp"]);
			$datos = $oservicio->buscarCuentasFinancieras();
			echo generarJson($datos);
			break;
			
		case 'catalogocuentafiscal':
			$oservicio->setCodemp($_SESSION["la_empresa"]["codemp"]);
			$datos = $oservicio->buscarCuentasFiscales();
			echo generarJson($datos);
			break;
	}
	unset($json);
	unset($ArJson);
	unset($oregevent);
	unset($oservicio);
}
?>