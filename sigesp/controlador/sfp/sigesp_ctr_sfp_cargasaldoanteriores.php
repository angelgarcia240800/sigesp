<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_cargasaldoanteriores.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case "catalogo":
    		$servicioCargaSaldoAnterior = new ServicioCargaSaladoAnterior();
    		$resultado = $servicioCargaSaldoAnterior->buscarCuentas($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
    		echo generarJson($resultado);
    		unset($servicioCargaSaldoAnterior);
    		break;
    	
    	case "incluirMontos":
    		//por implementar
    		$servicioCargaSaldoAnterior = new ServicioCargaSaladoAnterior();
    		echo $servicioCargaSaldoAnterior->guardarMontos($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->datos);
    		break;
    }
}
?>