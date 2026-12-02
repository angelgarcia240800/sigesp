<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_relacion_sel_docs.php");

if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{
		case 'buscar_datos':
    		$servicioBancos = new servicioBanco();
			$data = $servicioBancos->buscarDatos($_SESSION['la_empresa']['codemp'], $objetoJson->codban, $objetoJson->ctaban, 
												$objetoJson->fecdes, $objetoJson->fechas, $objetoJson->codope);
			echo generarJson($data);
			unset($servicioBancos);
			unset($data);
    	break;  
     }
}