<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_plancuenta.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_configuraciontasa.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case 'plancuentas':
    		$servicioPlanCuenta = new ServicioPlanCuenta();
    		$parametro[0][0] = 'codemp';
        	$parametro[0][1] = '=';
        	$parametro[0][2] = $_SESSION["codemp"];
        	$parametro[0][3] = 0;
	        $parametro[1][0] = 'ano_presupuesto';
	        $parametro[1][1] = '=';
	        $parametro[1][2] = $_SESSION["ano_presupuesto"];
	        $parametro[1][3] = 0;
	        $parametro[2][0] = 'estatus';
	        $parametro[2][1] = '=';
	        $parametro[2][2] = 'C';
	        $parametro[2][3] = 0;
	        $parametro[3][0] = $objetoJson->criterio;
	        $parametro[3][1] = 'LIKE';
	        $parametro[3][2] = '%'.$objetoJson->cadena.'%';
	        $parametro[3][3] = 2;
	        $parametro[4][0] = 'sig_cuenta';
	        $parametro[4][1] = 'ORDER BY';
	        $parametro[4][2] = 'ASC';
	        $parametro[4][3] = 2;
    		$resultado = $servicioPlanCuenta->buscarPlanCuentaInstitucion($parametro);
    		echo generarJson($resultado);
    		unset($servicioPlanCuenta);
    		unset($resultado);
    		break;
    	case 'grabarconf':
    		$servicioConfiguracionTasa = new ServicioConfiguracionTasa();
    		echo $servicioConfiguracionTasa->incluirTasa($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		unset($servicioConfiguracionTasa);
    		break;
    	case 'datostasas2':
    		$servicioConfiguracionTasa = new ServicioConfiguracionTasa();
    		$parametro[0][0] = 'codemp';
        	$parametro[0][1] = '=';
        	$parametro[0][2] = $_SESSION["codemp"];
        	$parametro[0][3] = 0;
	        $parametro[1][0] = 'ano_presupuesto';
	        $parametro[1][1] = '=';
	        $parametro[1][2] = $_SESSION["ano_presupuesto"];
	        $parametro[1][3] = 0;
	        $parametro[2][0] = 'tipotasa';
	        $parametro[2][1] = '=';
	        $parametro[2][2] = 'OTR';
	        $parametro[2][3] = 2;
	        
	        $dataTasa = $servicioConfiguracionTasa->buscarTasas($parametro);
	        echo generarJson($dataTasa);
	        unset($servicioConfiguracionTasa);
	        unset($dataTasa);
    		break;
    	case 'datostasas':
    		$servicioConfiguracionTasa = new ServicioConfiguracionTasa();
    		$dataTasaCatalogo = $servicioConfiguracionTasa->buscarTasaCatalogo($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->criterio, $objetoJson->cadena);
    		echo generarJson($dataTasaCatalogo);
    		unset($servicioConfiguracionTasa);
	        unset($dataTasaCatalogo);
    		break;
    }
}
?>