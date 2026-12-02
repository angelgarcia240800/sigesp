<?php
session_start(); 
require_once('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/sss/dao/sigesp_mod_sss_dao_registroevento.php');
require_once('sigesp_ctr_cfg_servicio.php');

if ($_POST['ObjSon']) 	
{
	$submit = str_replace("\\","",$_POST['ObjSon']);
	$json = new Services_JSON;	
	$ArJson = $json->decode($submit);
	$oregevent = new registroEventoDao ();
	$oservicio = new ServicioCfg('sigesp_plan_unico');
	
	switch ($ArJson->oper) {
		case 'catalogo':
			$Datos = $oservicio->buscarTodos ();
			$ObjSon = generarJson ( $Datos );
			echo $ObjSon;
			break;	
						
	}
}

?>