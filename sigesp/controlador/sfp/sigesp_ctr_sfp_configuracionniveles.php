<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_configuracionnivel.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case "catalogo":
    		$servicioConfiguracionNivel = new ServicioConfiguracionNivel();
    		$resultado = $servicioConfiguracionNivel->buscarNiveles($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->tipo);
    		if(!$resultado->EOF){
    			echo generarJson($resultado);
    		}
    		unset($servicioConfiguracionNivel);
    		break;
    	
    	case "incluirvarios":
    		$servicioConfiguracionNivel = new ServicioConfiguracionNivel();
    		$procesado = $servicioConfiguracionNivel->incluirVariosNiveles($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		if ($procesado) {
    			echo "|1";
    		}
    		else {
    			echo "|0";
    		}
    		break;
    	
    	case "actualizarvarios":
    		$servicioConfiguracionNivel = new ServicioConfiguracionNivel();
    		$procesado = $servicioConfiguracionNivel->actualizarVariosNiveles($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		if ($procesado) {
    			echo "|1";
    		}
    		else {
    			echo "|0";
    		}
    		break;
    	
    	case "eliminar":
    		$servicioConfiguracionNivel = new ServicioConfiguracionNivel();
    		$procesado = $servicioConfiguracionNivel->eliminarNivel($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		if ($procesado) {
    			echo "|1";
    		}
    		else {
    			echo "|0";
    		}
    		break;
    }
}
?>