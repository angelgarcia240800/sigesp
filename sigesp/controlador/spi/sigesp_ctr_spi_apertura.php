<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscg = "";
$dirctrscg = dirname(__FILE__);
$dirctrscg = str_replace("\\","/",$dirctrscg); 
$dirctrscg = str_replace("/controlador/spi","",$dirctrscg);
require_once ($dirctrscg."/base/librerias/php/general/Json.php");
require_once ($dirctrscg."/modelo/servicio/spi/sigesp_srv_spi_apertura.php");


if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {
		
    	case "buscarCuentasApertura":
    		$servicio = new ServicioComprobanteAperturaSPI();
    		echo generarJson($servicio->buscarCuentasApertura($_SESSION['la_empresa']['codemp']));
    		unset($servicio);
    	break;
    	
    	case "buscarComprobantesPresupuestarios":
    		$servicio = new ServicioComprobanteAperturaSPI();
    		echo generarJson($servicio->buscarComprobantes($_SESSION['la_empresa']['codemp'],$objetoJson->comprobante,$objetoJson->procede,$objetoJson->tipo,$objetoJson->provben,$objetoJson->fecdesde,$objetoJson->fechasta));
    		unset($servicio);
    	break;
    	
    	case "buscarRepComprobantes":
    		$servicio = new ServicioComprobanteAperturaSPI();
    		echo generarJson($servicio->buscarRepComprobantes($_SESSION['la_empresa']['codemp'],$objetoJson->comprobante,$objetoJson->procede,$objetoJson->tipo,$objetoJson->provben,$objetoJson->fecdesde,$objetoJson->fechasta,$objetoJson->operacion_a_na));
    		unset($servicio);
    	break;
    	
    	case "guardar":
			$servicioCmp = new ServicioComprobanteAperturaSPI();
    		$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
			$arrevento ['codusu']  = $_SESSION['la_logusr'];
			$arrevento ['codsis']  = $objetoJson->codsis;
			$arrevento ['evento']  = 'PROCESAR';
			$arrevento ['nomfisico']  = $objetoJson->nomven; 
			$arrevento ['desevetra'] = '';
    		$valido = $servicioCmp->guardar($_SESSION['la_empresa']['codemp'],$objetoJson,$arrevento);
    		$resultado['mensaje'] = $servicioCmp->mensaje;  
			$resultado['valido']  = $valido;    		
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
			unset($servicioCmp);
    		break;	
	}   
	
	
}