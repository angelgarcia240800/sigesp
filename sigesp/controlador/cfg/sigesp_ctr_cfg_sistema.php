<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/sss/dao/sigesp_mod_sss_dao_registroevento.php');
require_once ('sigesp_ctr_cfg_servicio.php');

if ($_POST['ObjSon']) 	
{

	$submit = str_replace ( "\\", "", $_POST ['ObjSon'] );
	$json = new Services_JSON();
	$ArJson = $json->decode($submit);
	$oregevent = new registroEventoDao ();
	$oservicio = new ServicioCfg('sss_sistemas');
	$Evento = $ArJson->operacion;
	
	switch ($Evento)
	{  	
		
		case 'catalogo':
			$oservicio->setCodemp ($_SESSION["la_empresa"]["codemp"]);
			$datos = $oservicio->buscarTodos();
			$ObjSon = generarJson($datos);
			echo $ObjSon;
			break;
		
	}
}

?>