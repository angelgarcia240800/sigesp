<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_conf.php");

if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{
		case "buscar_formato":
    		$servicioNumOrdPag =  new servicioNumOrdPag();
    		echo $dataFor = $servicioNumOrdPag->buscarFormato($_SESSION["codemp"]);
    		unset($servicioNumOrdPag);
    	break;
				
		case "guardar_numordpag":
    		$servicioNumOrdPag = new servicioNumOrdPag();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = "SCB";
    		$arrevento ['evento']  = "UPDATE";
    		$arrevento ['nomfisico'] = "sigesp_vis_scb_conf.html";
    		$arrevento ['desevetra'] = "Modificó el Formato Nº Orde de Pago ".$objetoJson->numordpag.", asociado a la empresa ".$datosempresa["codemp"];
    		$resultado = $servicioNumOrdPag->actualizarNumOrdPag($objetoJson->numordpag);
    		if ($resultado) {
    			echo "1";
    		}
    		else{
    			echo "0";
    		}
    		unset($servicioNumOrdPag);
    	break;
     }
}