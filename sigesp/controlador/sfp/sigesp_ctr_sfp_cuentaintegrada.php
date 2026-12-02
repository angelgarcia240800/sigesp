<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_cuentaintegrada.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {
    	case "catcuentapresupuestaria":
    		$servicioCuentaIntegrada = new ServicioCuentaIntegrada();
    		$dataCuentaPresupuesto   = $servicioCuentaIntegrada->buscarCuentaPresupuestaria('', '');
    		echo generarJson($dataCuentaPresupuesto);
    		unset($servicioCuentaIntegrada);
    		break;
    	
    	case "catcuentacontable":
    		$servicioCuentaIntegrada = new ServicioCuentaIntegrada();
    		$dataCuentaContable      = $servicioCuentaIntegrada->buscarCuentaContable('', '');
    		echo generarJson($dataCuentaContable);
    		unset($servicioCuentaIntegrada);
    		break;

    	case "catcuentacaif":
    		$servicioCuentaIntegrada = new ServicioCuentaIntegrada();
    		$dataCuentaCaif          = $servicioCuentaIntegrada->buscarCuentaCaif('', '');
    		echo generarJson($dataCuentaCaif);
    		unset($servicioCuentaIntegrada);
    		break;
    	
    	case "procesar":
    		$servicioCuentaIntegrada = new ServicioCuentaIntegrada();
    		echo $servicioCuentaIntegrada->procesarCuenta($datosempresa['codemp'], $objetoJson);
    		unset($servicioCuentaIntegrada);
    		break;
    	
    	case "catalogo":
    		$servicioCuentaIntegrada = new ServicioCuentaIntegrada();
    		$dataCuentaIntegrada     = $servicioCuentaIntegrada->buscarCuentasIntegradas();
    		echo generarJson($dataCuentaIntegrada);
    		unset($servicioCuentaIntegrada);
    		break;
    }
}
?>