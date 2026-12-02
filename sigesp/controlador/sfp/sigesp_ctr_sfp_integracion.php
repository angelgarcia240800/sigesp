<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../base/librerias/php/general/sigesp_lib_crearreporte.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_integracion.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_configuracionnivel.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case "incluirInt":
    		$servicioIntegracion = new ServicioIntegracion();
    		$respuesta=$servicioIntegracion->guardarIntegracion($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		if (!$respuesta) {
    			echo '0';
    		}
    		else{
    			echo '1';
    		}
    		
    		unset($servicioIntegracion);
    		break;
    		
    	case "buscaruna":
    		$servicioIntegracion        = new ServicioIntegracion();
    		$servicioConfiguracionNivel = new ServicioConfiguracionNivel();
    		$dataIntPlanEst    = $servicioIntegracion->obtenerIntegracion($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		if($dataIntPlanEst->_numOfRows > 0){
    			$nivelesPlan       = $servicioConfiguracionNivel->buscarNiveles($_SESSION["codemp"], $_SESSION["ano_presupuesto"], 'PL');
    			$nivelesEstructura = $servicioConfiguracionNivel->buscarNiveles($_SESSION["codemp"], $_SESSION["ano_presupuesto"], 'PR');
    			$arrUbicacion      = $servicioIntegracion->buscarIntegracionUbicaciones($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $dataIntPlanEst->fields['codinte']);
    			$dataIntUnidad     = $servicioIntegracion->buscarIntegracionUnidades($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $dataIntPlanEst->fields['codinte']);
    			
    			$jsonIntPlanEst = generarJson($dataIntPlanEst);
    			$jsonPlan       = generarJson($nivelesPlan);
    			$jsonEstructura = generarJson($nivelesEstructura);
    			$jsonUbicacion  = generarJson($arrUbicacion[0]);
    			$jsonUnidad     = generarJson($dataIntUnidad);
    			echo "{$jsonIntPlanEst}|{$jsonEstructura}|{$jsonPlan}|{$jsonUbicacion}|{$jsonUnidad}|$arrUbicacion[1]";	
    		}
    		else{
    			echo '|0';
    		}
    		
    		unset($servicioIntegracion);
    		unset($servicioConfiguracionNivel);
    		break;
    		
    	case "LeerTodos":
    		$servicioIntegracion = new ServicioIntegracion();
    		$libReporte          = new crearReporte('sfp');
    		$dataReporte = $servicioIntegracion->buscarTodosImprimir($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
    		$libReporte->crearXml("planpresupuesto",$dataReporte);
			$libReporte->nomRep = "planpresupuesto";
			echo $libReporte->mostrarReporte();
    		unset($servicioIntegracion);
			unset($libReporte);
    		break;
    		
    	case "eliminarUnis":
    		$servicioIntegracion = new ServicioIntegracion();
    		echo $servicioIntegracion->eliminarIntegracionUnidad($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->DatosAd);
    		unset($servicioIntegracion);
			break;
		
		case "actualizarInt":
    		$servicioIntegracion = new ServicioIntegracion();
    		$respuesta = $servicioIntegracion->actualizarIntegracion($_SESSION["codemp"], $_SESSION["ano_presupuesto"],$objetoJson->DatosAd[0] ,$objetoJson->DatosUb[0],$objetoJson->NivelUb);
    		if (!$respuesta) {
    			echo '0';
    		}
    		else{
    			echo '1';
    		}
    		unset($servicioIntegracion);
    		break;
    	
    	case "eliminarUbs":
    		$servicioIntegracion = new ServicioIntegracion();
    		echo $servicioIntegracion->eliminarIntegracionUbicacion($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		unset($servicioIntegracion);
			break;
		
		case "EliminarInt":
    		$servicioIntegracion = new ServicioIntegracion();
    		$respuesta = $servicioIntegracion->eliminarIntegracion($_SESSION["codemp"], $_SESSION["ano_presupuesto"],$objetoJson->codinte);
    		if (!$respuesta) {
    			echo '0';
    		}
    		else{
    			echo '1';
    		}
    		unset($servicioIntegracion);
    		break;
    }
}
?>