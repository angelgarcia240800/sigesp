<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
require_once('../../base/librerias/php/general/Json.php');
require_once ('sigesp_ctr_cfg_servicio.php');


if ($_POST['ObjSon']) {
	$submit = str_replace("\\","",$_POST['ObjSon']);
	$json = new Services_JSON;
	$arrjson = $json->decode($submit);
	$oservicio = new ServicioCfg('scb_ctabanco');
	
	switch ($arrjson->operacion) {    			
		case 'catalogocol':
			$dataCuentaBanco = $oservicio->buscarCuentasBanco($datosempresa["codemp"],$arrjson->codban);
			echo generarJson($dataCuentaBanco);
			unset($dataCuentaBanco);
			break;					
	}
	unset($oservicio);
}

?>
