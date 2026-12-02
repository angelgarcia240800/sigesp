<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_plancuenta.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case "catalogoplacuentas":
    		$servicioPlanCuenta =  new ServicioPlanCuenta();
    		$dataPlan = $servicioPlanCuenta->buscarPlanCuenta($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
    		echo generarJson($dataPlan);
    		unset($dataPlan);
    		unset($servicioPlanCuenta);
    		break;
    	
    	case "catalogofiltro":
    		$servicioPlanCuenta =  new ServicioPlanCuenta();
    		$dataPlanGeneral = $servicioPlanCuenta->obtenerCuentaPlanGeneral($objetoJson->criterio, $objetoJson->valor);
    		echo generarJson($dataPlanGeneral);
    		unset($dataPlanGeneral);
    		unset($servicioPlanCuenta);
    		break;
    		break;
    	
    	case "pasaregistro":
    		$servicioPlanCuenta =  new ServicioPlanCuenta();
    		$procesado = $servicioPlanCuenta->guardarPlanCuenta($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		if ($procesado) {
    			echo "|1";
    		}
    		break;
    	
    	case "eliminar":
    		$servicioPlanCuenta =  new ServicioPlanCuenta();
    		$procesado = $servicioPlanCuenta->eliminarCuenta($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		if ($procesado) {
    			echo "|1";
    		}
    		break;
    	
    	case 'grabarnuevacuenta':
    		$servicioPlanCuenta =  new ServicioPlanCuenta();
    		$procesado = $servicioPlanCuenta->procesarCuenta($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		if ($procesado) {
    			echo "|1";
    		}
    		break;
    }
}
?>