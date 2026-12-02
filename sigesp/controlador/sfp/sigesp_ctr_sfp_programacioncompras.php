<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../base/librerias/php/general/sigesp_lib_crearreporte.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_formulaciongasto.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_programacioncompras.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case 'catalogoEstInt':
    		$servicioFormulacionGasto = new ServicioFormulacionGasto();
    		$dataEstructura = $servicioFormulacionGasto->buscarEstructuraIntegrada($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
    		echo generarJson($dataEstructura);
    		unset($dataEstructura);
    		unset($servicioFormulacionGasto);
    		break;
    	
    	case 'catalogoArticulo':
    		$servicioProgramacionCompra =  new ServicioProgramacionCompra();
    		$dataArticulos = $servicioProgramacionCompra->buscarArticulos($_SESSION["la_empresa"]["codemp"],$objetoJson->codart, $objetoJson->denart);
    		echo generarJson($dataArticulos);
    		unset($dataArticulos);
    		unset($servicioProgramacionCompra);
    		break;
    	
    	case 'catalogoServicio':
    		$servicioProgramacionCompra =  new ServicioProgramacionCompra();
    		$dataServicios = $servicioProgramacionCompra->buscarServicios($_SESSION["la_empresa"]["codemp"],$objetoJson->codart, $objetoJson->denart);
    		echo generarJson($dataServicios);
    		unset($dataServicios);
    		unset($servicioProgramacionCompra);
    		break;
    		
    	case 'obtenerIPC':
    		$servicioProgramacionCompra =  new ServicioProgramacionCompra();
    		$dataIPC = $servicioProgramacionCompra->buscarIPC($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->spg_cuenta);
    		echo generarJson($dataIPC);
    		unset($dataIPC);
    		unset($servicioProgramacionCompra);
    		break;
    		
    	case 'obtenerArticuloProgramado':
    		$servicioProgramacionCompra =  new ServicioProgramacionCompra();
    		$dataArticuloProgramado = $servicioProgramacionCompra->buscarArticuloProgramado($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->codinte);
    		echo generarJson($dataArticuloProgramado);
    		unset($dataArticuloProgramado);
    		unset($servicioProgramacionCompra);
    		break;
    	
    	case 'catalogoMoneda':
    		$servicioProgramacionCompra =  new ServicioProgramacionCompra();
    		$dataMoneda = $servicioProgramacionCompra->buscarMoneda($objetoJson->codmoneda, $objetoJson->denmoneda);
    		echo generarJson($dataMoneda);
    		unset($dataMoneda);
    		unset($servicioProgramacionCompra);
    		break;
    		
    	case 'catalogoUnidad':
    		$servicioProgramacionCompra =  new ServicioProgramacionCompra();
    		$dataUnidad = $servicioProgramacionCompra->buscarUnidadMedida($objetoJson->codunidad, $objetoJson->denunidad);
    		echo generarJson($dataUnidad);
    		unset($dataUnidad);
    		unset($servicioProgramacionCompra);
    		break;
    		
    	case 'catalogoMunicipio':
    		$servicioProgramacionCompra =  new ServicioProgramacionCompra();
    		$dataMunicipio = $servicioProgramacionCompra->buscarMunicipio(utf8_decode($objetoJson->estado));
    		echo generarJson($dataMunicipio);
    		unset($dataMunicipio);
    		unset($servicioProgramacionCompra);
    		break;
    		
    	case 'catalogoParroquia':
    		$servicioProgramacionCompra =  new ServicioProgramacionCompra();
    		$dataParroquia = $servicioProgramacionCompra->buscarParroquia(utf8_decode($objetoJson->estado),utf8_decode($objetoJson->municipio));
    		echo generarJson($dataParroquia);
    		unset($dataParroquia);
    		unset($servicioProgramacionCompra);
    		break;
    	
    	case 'registrarProgramacion':
    		$servicioProgramacionCompra =  new ServicioProgramacionCompra();
    		echo $servicioProgramacionCompra->guardarProgramacion($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		unset($servicioProgramacionCompra);
    		break;
    		
    	case 'elminarProgramacion':
    		$servicioProgramacionCompra =  new ServicioProgramacionCompra();
    		echo $servicioProgramacionCompra->eliminarProgramacion($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		unset($servicioProgramacionCompra);
    		break;
    		
    	case 'generarXML':
    		$servicioProgramacionCompra =  new ServicioProgramacionCompra();
    		$dataArticuloSNC = $servicioProgramacionCompra->buscarArticuloSNC($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
    		$respuesta = $servicioProgramacionCompra->generarXmlSNC($_SESSION["nombre"], $_SESSION["ano_presupuesto"], $dataArticuloSNC);
    		if($respuesta === false){
    			echo '0';
    		}
    		else{
    			echo '1';
    		}
    		unset($dataArticuloSNC);
    		unset($servicioProgramacionCompra);
    		break;
    	
    	case 'generarFormulacion':
    		$servicioProgramacionCompra =  new ServicioProgramacionCompra();
    		$dataFormulacion = $servicioProgramacionCompra->obtenerDataFormulacion($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
    		echo $servicioProgramacionCompra->generarFormulacionGasto($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $dataFormulacion);
    		unset($dataFormulacion);
    		unset($servicioProgramacionCompra);
    		break;
    }
}