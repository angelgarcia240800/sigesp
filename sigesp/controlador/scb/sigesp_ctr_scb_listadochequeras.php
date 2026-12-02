<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_listadochequeras.php");

if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{
		case 'catalogo_chequera':
    		$servicioCheques = new servicioCheque();
			$data = $servicioCheques->buscarCheques($_SESSION['la_empresa']['codemp'], $objetoJson->codban, $objetoJson->ctaban);
			echo generarJson($data);
			unset($servicioCheques);
			unset($data);
    	break;  
     }
}