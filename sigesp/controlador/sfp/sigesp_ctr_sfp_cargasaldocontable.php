<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_cargasaldocontable.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case "catalogo":
    		$servicioCargaSaldoContable = new ServicioCargaSaladoContable();
    		$resultado = $servicioCargaSaldoContable->buscarSaldosIniciales($datosempresa['codemp'], $_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
    		echo generarJson($resultado);
    		unset($servicioCargaSaldoContable);
    		break;
    	
    	case "incluir":
    		$servicioCargaSaldoContable = new ServicioCargaSaladoContable();
    		echo $servicioCargaSaldoContable->procesarSaldos($_SESSION["codemp"], $_SESSION["ano_presupuesto"],$objetoJson->datos);
    		unset($servicioCargaSaldoContable);
    		break;
    }
}
?>