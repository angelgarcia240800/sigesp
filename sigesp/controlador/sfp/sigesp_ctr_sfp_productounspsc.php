<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../base/librerias/php/general/sigesp_lib_crearreporte.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_productounspsc.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
        
    switch ($objetoJson->operacion) {
    	case 'catalogoArticulo':
    		$servicioProductoUNSPSC =  new ServicioProductoUNSPSC();
    		$dataArticulos = $servicioProductoUNSPSC->buscarArticuloSIGESP($_SESSION["la_empresa"]["codemp"], $objetoJson->codarti, $objetoJson->denarti);
    		echo generarJson($dataArticulos);
    		unset($dataArticulos);
    		unset($servicioProductoUNSPSC);
    		break;
    		
    	case 'catalogoUNSPSC':
    		$servicioProductoUNSPSC =  new ServicioProductoUNSPSC();
    		$dataUNSPSC = $servicioProductoUNSPSC->buscarProductoUNSPSC($objetoJson->codigop, $objetoJson->descrip);
    		echo generarJson($dataUNSPSC);
    		unset($dataUNSPSC);
    		unset($servicioProductoUNSPSC);
    		break;
    
    	case 'grabarConf':
    		$servicioProductoUNSPSC =  new ServicioProductoUNSPSC();
    		echo $servicioProductoUNSPSC->guardarArticuloUNSPSC($_SESSION["la_empresa"]["codemp"], $objetoJson->codart, $objetoJson->codigo);
    		unset($servicioProductoUNSPSC);
    		break;
    	
    	case 'eliminarConf':
    		$servicioProductoUNSPSC =  new ServicioProductoUNSPSC();
    		echo $servicioProductoUNSPSC->eliminarArticuloUNSPSC($_SESSION["la_empresa"]["codemp"], $objetoJson->codart);
    		unset($servicioProductoUNSPSC);
    		break;
    	
    }
}