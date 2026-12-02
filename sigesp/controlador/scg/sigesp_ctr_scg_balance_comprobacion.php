<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscg = "";
$dirctrscg = dirname(__FILE__);
$dirctrscg = str_replace("\\","/",$dirctrscg); 
$dirctrscg = str_replace("/controlador/scg","",$dirctrscg);
require_once ($dirctrscg."/base/librerias/php/general/Json.php");
require_once ($dirctrscg."/modelo/servicio/scg/sigesp_srv_scg_balance_comprobacion.php");
require_once ($dirctrscg.'/base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();

if (($_POST['ObjSon']) && ($sessionvalida))
{
	$_SESSION['session_activa'] = time();
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);

    switch ($objetoJson->operacion)
	{
		case 'buscarFormato':
   			echo selectConfig($objetoJson->sistema,$objetoJson->seccion,$objetoJson->variable,$objetoJson->valor,$objetoJson->tipo);
    	break;
		
		case "verificar_estatus_estcencos":
    		$servicioBalanceC = new servicioBalanceComp();
    		$estcencos = $datosempresa["estcencos"];
    		echo $estcencos;
    		unset($servicioBalanceC);
    	break;
		
		case "buscarCentroCostos":
    		$servicioBalanceC = new servicioBalanceComp();
    		$resultado = $servicioBalanceC->buscarCentroCostos();

			$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioBalanceC);
    	break;	  
	}
}