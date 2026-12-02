<?php
session_start(); 
require_once('../../base/librerias/php/general/Json.php');
require_once('sigesp_ctr_cfg_servicio.php');

if ($_POST['ObjSon']) {
	$submit = str_replace("\\","",$_POST['ObjSon']);
	$json = new Services_JSON;	
	$ArJson = $json->decode($submit);
	$oservicio = new ServicioCfg('spg_cuentas');
	$oservicio->setCodemp ($_SESSION["la_empresa"]["codemp"]);
	
	switch ($ArJson->oper){
		
		case 'buscar_cuenta':
			$datos  = $oservicio->buscarCuentasSpg($_SESSION["la_empresa"]["codemp"],$ArJson->codcue,$ArJson->dencue);
			echo generarJson($datos);
			unset($datos);
			break;
			
		case 'buscar_cuenta_servicio':
			$datos  = $oservicio->buscarCuentasSpg($_SESSION["la_empresa"]["codemp"],$ArJson->codcue,$ArJson->dencue,$_SESSION["la_empresa"]["soc_servic"]);
			echo generarJson($datos);
			unset($datos);
			break;
	}
	unset($oservicio);
	unset($json);
	unset($ArJson);
}

?>