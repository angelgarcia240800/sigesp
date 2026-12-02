<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_controldocumentos.php");

if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{
		case 'cargar_datos':
    		$servicioDocumentos = new servicioDocumento();
			$data = $servicioDocumentos->cargarDatos($_SESSION['la_empresa']['codemp'], $objetoJson->codban, $objetoJson->ctaban,
													$objetoJson->fecdes, $objetoJson->fechas, $objetoJson->operac);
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
    		$arrevento ['nomfisico'] = "sigesp_vis_scb_controldocumentos.html";
    		$arrevento ['desevetra'] = "Actualizado el estado del documento ".$objetoJson->numdoc.", asociado a la empresa ".$datosempresa["codemp"];
    		$resultado = $servicioDocumentos->guardarDatos($objetoJson->codban, $objetoJson->ctaban, $objetoJson->numdoc, 
														   $objetoJson->codope, $objetoJson->estmov, $objetoJson->estatus, $arrevento);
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