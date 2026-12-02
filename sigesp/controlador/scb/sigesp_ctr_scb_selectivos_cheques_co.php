<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_selectivos_cheques_co.php");

if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{
		case 'buscar_datos':
    		$servicioSelectivos_cheques_cos = new servicioSelectivos_cheques_co();
			$data = $servicioSelectivos_cheques_cos->buscarDatos($_SESSION['la_empresa']['codemp'], $objetoJson->codban, 
																$objetoJson->ctaban, $objetoJson->fecdes, $objetoJson->fechas);
			echo generarJson($data);
			unset($servicioSelectivos_cheques_cos);
			unset($data);
    	break;  
     }
}