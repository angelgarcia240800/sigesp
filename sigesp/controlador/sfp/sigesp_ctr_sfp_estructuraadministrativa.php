<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_configuracionnivel.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_estructuraadministrativa.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case "getSesion":
    		$servicioConfiguracionNivel = new ServicioConfiguracionNivel();
    		$resultado = $servicioConfiguracionNivel->buscarNiveles($_SESSION["codemp"], $_SESSION["ano_presupuesto"], 'EA');
    		$ObjSon    = generarJson($resultado);
			echo $resultado->_numOfRows."|".$ObjSon;
    		unset($servicioConfiguracionNivel);
    		break;
    	
    	case "catestpro":
    		$servicioEstructuraAdministrativa = new ServicioEstructuraAdministrativa();
    		$dataest = $servicioEstructuraAdministrativa->buscarEstructuraAdministrativa($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->numest);
    		$ObjSon  = generarJson($dataest);
    		echo $ObjSon;
    		break;
    	
    	case "incluirestpro":
    		$servicioEstructuraAdministrativa= new ServicioEstructuraAdministrativa();
    		$resultado = $servicioEstructuraAdministrativa->guardarEstructuraAdministrativa($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->datos[0]);
    		if($resultado) {
    			echo "1";
    		}
    		else {
    			echo "0";
    		}
    		unset($servicioEstructuraAdministrativa);
    		break;
    	
    	case "filtrarEst":
    		$servicioEstructuraAdministrativa = new ServicioEstructuraAdministrativa();
    		$dataest = $servicioEstructuraAdministrativa->filtrarEstructuraAdministrativa($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->nivel_p,$objetoJson->coduac_p);
    		$ObjSon  = generarJson($dataest);
    		echo $ObjSon;
    		break;
    		
    	case "actualizarvarios":
    		$servicioEstructuraAdministrativa= new ServicioEstructuraAdministrativa();
    		echo $servicioEstructuraAdministrativa->actualizarEstructuraAdministrativa($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		break;
    	
    	case "eliminar":
    		$servicioEstructuraAdministrativa= new ServicioEstructuraAdministrativa();
    		echo $servicioEstructuraAdministrativa->eliminarEstructuraAdministrativa($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->datos[0]);
    		break;
    }
}
?>
