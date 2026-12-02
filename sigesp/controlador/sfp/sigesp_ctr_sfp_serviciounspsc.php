<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../base/librerias/php/general/sigesp_lib_crearreporte.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_serviciounspsc.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
        
    switch ($objetoJson->operacion) {
    	case 'catalogoServicio':
    		$servicioServicioUNSPSC =  new ServicioServicioUNSPSC();
    		$dataServicio = $servicioServicioUNSPSC->buscarServicioSIGESP($_SESSION["la_empresa"]["codemp"], $objetoJson->codseri, $objetoJson->denseri);
    		echo generarJson($dataServicio);
    		unset($dataServicio);
    		unset($servicioServicioUNSPSCUNSPSC);
    		break;
    		
    	case 'catalogoUNSPSC':
    		$servicioServicioUNSPSC =  new ServicioServicioUNSPSC();
    		$dataUNSPSC = $servicioServicioUNSPSC->buscarProductoUNSPSC($objetoJson->codigop, $objetoJson->descrip);
    		echo generarJson($dataUNSPSC);
    		unset($dataUNSPSC);
    		unset($servicioServicioUNSPSC);
    		break;
    
    	case 'grabarConf':
    		$servicioServicioUNSPSC =  new ServicioServicioUNSPSC();
    		echo $servicioServicioUNSPSC->guardarServicioUNSPSC($_SESSION["la_empresa"]["codemp"], $objetoJson->codser, $objetoJson->codigo);
    		unset($servicioServicioUNSPSC);
    		break;
    	
    	case 'eliminarConf':
    		$servicioServicioUNSPSC =  new ServicioServicioUNSPSC();
    		echo $servicioServicioUNSPSC->eliminarServicioUNSPSC($_SESSION["la_empresa"]["codemp"], $objetoJson->codser);
    		unset($servicioServicioUNSPSC);
    		break;
    	
    }
}