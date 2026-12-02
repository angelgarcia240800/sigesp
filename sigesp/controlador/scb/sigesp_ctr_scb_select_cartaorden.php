<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_select_cartaorden.php");

if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{
		case "catalogocomboformato":
    		$servicioCartasOrden =  new servicioCartaOrden();
    		$dataFor = $servicioCartasOrden->buscarFormato($_SESSION["codemp"]);

    		unset($servicioCartasOrden);
    		echo generarJson($dataFor);
    	break;
			
		case "guardar_cartaorden":
    		$servicioCartasOrden = new servicioCartaOrden();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = "SCB";
    		$arrevento ['evento']  = "UPDATE";
    		$arrevento ['nomfisico'] = "sigesp_vis_scb_select_cartaorden.html";
    		$arrevento ['desevetra'] = "Modificó el Formato de Impresion de la Carta Orden ".$objetoJson->codigo.", asociado a la empresa ".$datosempresa["codemp"];
    		$resultado = $servicioCartasOrden->actualizarCartaOrden($objetoJson->codigo);
    		if ($resultado) {
    			echo "1";
    		}
    		else{
    			echo "0";
    		}
    		unset($servicioCartasOrden);
    	break;
     }
}