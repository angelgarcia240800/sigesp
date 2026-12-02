<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_procesar_no_contabilizables.php");

if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{
		case 'cargar_datos':
    		$servicioDocumentos = new servicioDocumento();
			$data = $servicioDocumentos->cargarDatos($_SESSION['la_empresa']['codemp'], $objetoJson->codacc, $objetoJson->numdoc,
													$objetoJson->fecmov, $objetoJson->codope, $objetoJson->codban, 
													$objetoJson->ctaban);
			echo generarJson($data);
			unset($servicioDocumentos);
			unset($data);
    	break;
		
		case 'guardar_datos':
    		$servicioDocumentos = new servicioDocumento();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = "SCB";
    		$arrevento ['evento']  = "UPDATE";
    		$arrevento ['nomfisico'] = "sigesp_vis_scb_procesar_no_contabilizables.html";
    		$arrevento ['desevetra'] = "Realizo la entrega de cheque ".$objetoJson->numdoc.", asociado a la empresa ".$datosempresa["codemp"];
    		$resultado = $servicioDocumentos->guardarDatos($objetoJson->codacc, $objetoJson->numdoc, $objetoJson->codban, 
														   $objetoJson->ctaban, $objetoJson->codope);
    		if ($resultado) 
			{
    			echo "1";
    		}
    		else
			{
    			echo "0";
    		}
    		unset($servicioDocumentos);
    	break;
     }
       
}