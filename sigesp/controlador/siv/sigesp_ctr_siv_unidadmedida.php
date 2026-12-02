<?php
session_start();
require_once('../../base/librerias/php/general/Json.php');
require_once('sigesp_ctr_siv_servicio.php');

if ($_POST['ObjSon']) 	
{
	$submit = str_replace("\\","",$_POST['ObjSon']);
	$json = new Services_JSON;	
	$ArJson = $json->decode($submit);
	$oservicio = new ServicioSiv ('siv_unidadmedida');
	$Evento = $ArJson->oper;
	
	switch ($Evento)
	{
		case 'catalogo':
			$Datos = $oservicio->buscarTodos('codunimed');					
			$ObjSon = generarJson($Datos);
			echo $ObjSon;	
			break;
		
	}
}
?>