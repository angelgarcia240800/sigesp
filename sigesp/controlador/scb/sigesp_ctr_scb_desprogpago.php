<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_desprogpago.php");
require_once ($dirctrscb."/modelo/servicio/cfg/sigesp_srv_cfg_planctainstitucional.php");


if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{
		case 'buscar_solicitudes_des':
    		$servicioBancos = new servicioBanco();
    		echo generarJsonArreglo($servicioBancos->buscarSolicitudesDes($datosempresa['codemp'], $objetoJson->tipproben, 
																		  $objetoJson->codban, $objetoJson->ctaban, 
																		  $objetoJson->fecmov));
			unset($servicioBancos);
    	break;  
		
		case "desprogramar":
    		$servicioBancos = new servicioBanco();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = "SCB";
    		$arrevento ['evento']  = "UPDATE";
    		$arrevento ['nomfisico'] = "sigesp_vis_scb_desprogpago.html";
    		$arrevento ['desevetra'] = "Desprogramo la solicitud ".$objetoJson->numsol.", asociado a la empresa ".$datosempresa["codemp"];
    		$resultado = $servicioBancos->insertarDesprogramacion($objetoJson->numsol,$objetoJson->fecpropag,$objetoJson->estmov,$objetoJson->codban,$objetoJson->ctaban,$objetoJson->tipproben,$arrevento);
    		if ($resultado) 
			{
    			echo "1";
    		}
    		else
			{
    			echo "0";
    		}
    		unset($servicioBancos);
    	break;
     }
       
}