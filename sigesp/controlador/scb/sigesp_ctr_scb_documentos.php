<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_documentos.php");

if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{
		case "catalogo_concepto":
    		$servicioDocumentos = new servicioDocumento();
    		$resultado = $servicioDocumentos->buscarConceptos();

			$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioDocumentos);
    	break;
		
		case 'buscar_documentos':
    		$servicioDocumentos = new servicioDocumento();
			$data = $servicioDocumentos->buscarDocumentos($_SESSION['la_empresa']['codemp'], $objetoJson->codban, $objetoJson->ctaban);
			echo generarJson($data);
			unset($servicioDocumentos);
			unset($data);
    	break;  
		
		case 'buscar_datos':
    		$servicioDocumentos = new servicioDocumento();
			$data = $servicioDocumentos->buscarDatos($_SESSION['la_empresa']['codemp'], $objetoJson->codban, $objetoJson->ctaban, 
													$objetoJson->numdoc, $objetoJson->codope, $objetoJson->codconmov, 
													$objetoJson->fecdes, $objetoJson->fechas, $objetoJson->estmov);
			echo generarJson($data);
			unset($servicioDocumentos);
			unset($data);
    	break;
     }
}