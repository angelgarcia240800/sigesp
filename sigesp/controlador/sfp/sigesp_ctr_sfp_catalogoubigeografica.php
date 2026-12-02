<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_configuracionnivel.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_ubicaciongeografica.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case "getSesion":
    		$servicioConfiguracionNivel = new ServicioConfiguracionNivel();
    		$resultado = $servicioConfiguracionNivel->buscarNiveles($_SESSION["codemp"], $_SESSION["ano_presupuesto"], 'UG');
    		$ObjSon    = generarJson($resultado);
			echo $resultado->_numOfRows."|".$ObjSon;
			unset($resultado);
    		unset($servicioConfiguracionNivel);
    		break;
    	
    	case "catestpro":
    		$servicioUbicacionGeografica = new ServicioUbicacionGeografica();
    		$resultado = $servicioUbicacionGeografica->buscarUbicacion($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		$ObjSon    = generarJson($resultado);
    		echo $ObjSon;
    		unset($resultado);
    		unset($servicioUbicacionGeografica);
    		break;
    	
    	case "filtrarEst":
    		$servicioUbicacionGeografica = new ServicioUbicacionGeografica();
    		$data = $servicioUbicacionGeografica->buscarUbicacion($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		$ObjSon    = generarJson($data);
			echo $ObjSon;
			unset($data);
    		unset($servicioUbicacionGeografica);
    		break;
    }
}
?>
