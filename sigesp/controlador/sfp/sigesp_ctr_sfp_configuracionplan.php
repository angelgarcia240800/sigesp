<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_configuracionnivel.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_configuracionplan.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case "getSesion":
    		$servicioConfiguracionNivel = new ServicioConfiguracionNivel();
    		$resultado = $servicioConfiguracionNivel->buscarNiveles($_SESSION["codemp"], $_SESSION["ano_presupuesto"], 'PL');
    		$ObjSon    = generarJson($resultado);
			echo $resultado->_numOfRows."|".$ObjSon;
    		unset($servicioConfiguracionNivel);
    		break;
    	
    	case "incluirestpro":
    		$servicioConfiguracionPlan = new ServicioConfiguracionPlan();
    		$resultado = $servicioConfiguracionPlan->guardarPlan($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		if($resultado) {
    			echo "1";
    		}
    		else {
    			echo "0";
    		}
    		unset($servicioConfiguracionPlan);
    		break;
    	
    	case "filtrarEst":
    		$servicioConfiguracionPlan = new ServicioConfiguracionPlan();
    		$resultado = $servicioConfiguracionPlan->buscarPlan($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		$ObjSon    = generarJson($resultado);
    		echo $ObjSon;
    		unset($servicioConfiguracionPlan);
    		break;
    		
    	case "incluirUltimo":
    		$servicioConfiguracionPlan = new ServicioConfiguracionPlan();
    		echo $servicioConfiguracionPlan->guardarPlan($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson, TRUE);
    		
    		unset($servicioConfiguracionPlan);
    		break;
    	
    	case "actualizarvarios":
    		$servicioConfiguracionPlan = new ServicioConfiguracionPlan();
    		$resultado = $servicioConfiguracionPlan->actualizarPlan($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		if($resultado) {
    			echo "1";
    		}
    		else {
    			echo "0";
    		}
    		unset($servicioConfiguracionPlan);
    		break;
    	case "eliminar":
    		$servicioConfiguracionPlan = new ServicioConfiguracionPlan();
    		$resultado = $servicioConfiguracionPlan->eliminarPlan($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		if($resultado) {
    			echo "1";
    		}
    		else {
    			echo "0";
    		}
    		unset($servicioConfiguracionPlan);
    		break;
    	case "eliminarUltimo":
    		$servicioConfiguracionPlan = new ServicioConfiguracionPlan();
    		echo $servicioConfiguracionPlan->eliminarPlan($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson, true);
    		unset($servicioConfiguracionPlan);
    		break;
    }
}
?>