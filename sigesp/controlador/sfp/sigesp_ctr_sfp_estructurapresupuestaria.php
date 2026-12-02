<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_configuracionnivel.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_estructurapresupuestaria.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case "getSesion":
    		$servicioConfiguracionNivel = new ServicioConfiguracionNivel();
    		$resultado = $servicioConfiguracionNivel->buscarNiveles($_SESSION["codemp"], $_SESSION["ano_presupuesto"], 'PR');
    		$ObjSon    = generarJson($resultado);
			echo $resultado->_numOfRows."|".$ObjSon;
    		unset($servicioConfiguracionNivel);
    		break;
    	
    	case "incluirestpro":
    		$servicioEstructuraPresupuestaria = new ServicioEstructuraPresupuestaria();
    		$resultado = $servicioEstructuraPresupuestaria->guardarEstructura($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		if($resultado) {
    			echo "1";
    		}
    		else {
    			echo "0";
    		}
    		unset($servicioEstructuraPresupuestaria);
    		break;
    	
    	case "filtrarEst":
    		$servicioEstructuraPresupuestaria = new ServicioEstructuraPresupuestaria();
    		$resultado = $servicioEstructuraPresupuestaria->buscarEstructura($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		$ObjSon    = generarJson($resultado);
    		echo $ObjSon;
    		unset($servicioEstructuraPresupuestaria);
    		break;
    	
    	case "incluirUltimo":
    		$servicioEstructuraPresupuestaria = new ServicioEstructuraPresupuestaria();
    		$resultado = $servicioEstructuraPresupuestaria->guardarEstructura($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson,TRUE);
    		if($resultado) {
    			echo "1";
    		}
    		else {
    			echo "0";
    		}
    		unset($servicioEstructuraPresupuestaria);
    		break;
    	
    	case "actualizarvarios":
    		$servicioEstructuraPresupuestaria = new ServicioEstructuraPresupuestaria();
    		echo $servicioEstructuraPresupuestaria->actualizarEstructura($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		unset($servicioEstructuraPresupuestaria);
    		break;
    	
    	case "eliminar":
    		$servicioEstructuraPresupuestaria = new ServicioEstructuraPresupuestaria();
    		echo $servicioEstructuraPresupuestaria->eliminarEstructura($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		unset($servicioEstructuraPresupuestaria);
    		break;
    	
    	case "eliminarUltimo":
    		$servicioEstructuraPresupuestaria = new ServicioEstructuraPresupuestaria();
    		echo $servicioEstructuraPresupuestaria->eliminarEstructura($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson,true);
    		unset($servicioEstructuraPresupuestaria);
    		break;
    		
    }
}
?>
