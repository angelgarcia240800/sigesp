<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_conf_disponibilidad.php");

if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{
		case "guardar_dispofinan":
    		$servicioDispoFinan = new servicioDispoFinan();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = "SCB";
    		$arrevento ['evento']  = "UPDATE";
    		$arrevento ['nomfisico'] = "sigesp_vis_scb_conf_disponibilidad.html";
    		$arrevento ['desevetra'] = "Modificó el Tipo de Disponibilidad Financiera ".$objetoJson->estvaldisfin.", asociado a la empresa ".$datosempresa["codemp"];
    		$resultado = $servicioDispoFinan->actualizarDispoFinan($objetoJson->estvaldisfin);
    		if ($resultado) {
    			echo "1";
    		}
    		else{
    			echo "0";
    		}
    		unset($servicioDispoFinan);
    	break;
     }
}