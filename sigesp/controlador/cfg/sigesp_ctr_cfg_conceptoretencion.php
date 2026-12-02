<?php
session_start();
require_once('../../base/librerias/php/general/Json.php');
require_once ('sigesp_ctr_cfg_servicio.php');


if ($_POST['ObjSon']) {
	$submit = str_replace("\\","",$_POST['ObjSon']);
	$json = new Services_JSON;
	$ArJson = $json->decode($submit);
	$oservicio = new ServicioCfg('sigesp_conceptoretencion');
		
	switch ($ArJson->operacion) {
		case 'catalogo':
			$oservicio->setCodemp ($_SESSION["la_empresa"]["codemp"]);
			$dataConceptoRet = $oservicio->buscarTodos("codconret");
			echo generarJson($dataConceptoRet);
			unset($dataConceptoRet);
			break;		
	}
	
	unset($json);
	unset($ArJson);
	unset($oservicio);
}