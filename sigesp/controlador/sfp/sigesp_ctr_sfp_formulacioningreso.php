<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_formulacioningreso.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_comprobante.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case 'CatPlanIn':
    		$servicioFormulacionIngreso = new ServicioFormulacionIngreso();
    		$dataPlan = $servicioFormulacionIngreso->buscarCuentaDistribucion($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
    		echo generarJson($dataPlan);
    		unset($dataPlan);
    		unset($servicioFormulacionIngreso);
    		break;
    	
    	case 'buscarcadena':
    		$servicioFormulacionIngreso = new ServicioFormulacionIngreso();
    		$dataCuenta = $servicioFormulacionIngreso->buscarCuenta($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->criterio, $objetoJson->cadena);
    		echo generarJson($dataCuenta);
    		unset($dataCuenta);
    		unset($servicioFormulacionIngreso);
    		break;
    	
    	case 'leersesion':
			echo generarJsonSesion();
			break;
    	
    	case 'grabarPlan':
    		$servicioFormulacionIngreso = new ServicioFormulacionIngreso();
			echo $servicioFormulacionIngreso->procesarFormulacionIngreso($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
			unset($servicioFormulacionIngreso);
    		break;
    		
    	case 'eliminarPlan':
    		$servicioFormulacionIngreso = new ServicioFormulacionIngreso();
    		echo $servicioFormulacionIngreso->procesarEliminacionPlanIngreso($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		unset($servicioFormulacionIngreso);
    		break;
    	
    	case 'leerAsientos':
    		$servicioComprobante = new ServicioComprobante();
    		$dataDetalleComprobante     = $servicioComprobante->buscarDetalles($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->sig_cuenta);
    		$dataDetalleCAIFComprobante = $servicioComprobante->buscarDetallesCAIF($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->sig_cuenta);
    		echo generarJson($dataDetalleComprobante).'|'.generarJson($dataDetalleCAIFComprobante);
    		unset($dataDetalleComprobante);
    		unset($servicioComprobante);
    		break;

    	case 'modificarPlan':
    		$servicioFormulacionIngreso = new ServicioFormulacionIngreso();
    		echo $servicioFormulacionIngreso->modificarFormulacionIngreso($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		unset($servicioComprobante);
    		break;	
    	
    }
}