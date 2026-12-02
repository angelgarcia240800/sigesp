<?php
session_start();
$datosEmpresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_conciliacion.php");

if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {
    	case 'catalogo_banco':
    		$servicioConciliacion = new ServicioConciliacion();
			$dataBanco = $servicioConciliacion->buscarBanco($datosEmpresa['codemp'], $objetoJson->codiban, $objetoJson->nombban);
			echo generarJson($dataBanco);
			unset($dataBanco);
			unset($servicioConciliacion);
    		break;
		
    	case 'catalogo_ctabanco':
    		$servicioConciliacion = new ServicioConciliacion();
			$dataCtabanco = $servicioConciliacion->buscarCuentaBanco($datosEmpresa['codemp'], $objetoJson->codban, $_SESSION["la_logusr"]);
			echo generarJson($dataCtabanco);
			unset($dataCtabanco);
			unset($servicioConciliacion);
    		break;
    		
    	case 'obtener_saldo':
    		$servicioConciliacion = new ServicioConciliacion();
			echo $servicioConciliacion->obtenerSaldoCuentaBanco($datosEmpresa['codemp'], $objetoJson->codban, $objetoJson->ctaban);
			unset($servicioConciliacion);
    		break;

    	case 'movimiento_conciliar':
    		$servicioConciliacion = new ServicioConciliacion();
    		$periodo    = substr($objetoJson->periodo, 0,2).substr($objetoJson->periodo, 3,4);
    		$fechaDesde = substr($objetoJson->periodo, 3,4).'-'.substr($objetoJson->periodo, 0,2).'-01';
    		$fechaHasta = ultimoDiaMes(substr($objetoJson->periodo, 0,2), substr($objetoJson->periodo, 3,4));
    		$dataMovimiento = $servicioConciliacion->buscarMovimientoConciliar($datosEmpresa['codemp'], $objetoJson->codban, $objetoJson->ctaban, $fechaDesde, 
    																		   $fechaHasta, $objetoJson->codope);
    		$arrConciliacion = $servicioConciliacion->buscarConciliacion($datosEmpresa['codemp'], $objetoJson->codban, $objetoJson->ctaban, $periodo);
    		if(empty($arrConciliacion)) {
    			$estConciliacion = '0';
				$saldoSegBanco   = '0,00';
				$saldoConcilia   = '0,00';
    			$saldoSegLibro = $servicioConciliacion->obtenerSaldoSegunLibro($datosEmpresa['codemp'], $objetoJson->codban, $objetoJson->ctaban, $fechaHasta);
    		}																   
    		else {
    			$estConciliacion = $arrConciliacion['estcon'];
				$saldoSegBanco   = number_format($arrConciliacion['salsegbco'],2,',','.');
				$saldoConcilia   = number_format($arrConciliacion['conciliacion'],2,',','.');
    			$saldoSegLibro   = number_format($arrConciliacion['salseglib'],2,',','.');
    		}
    		$saldoTansNoRegLibro = $servicioConciliacion->obtenerTransNoRegLibro($datosEmpresa['codemp'], $objetoJson->codban, $objetoJson->ctaban, $fechaDesde, $fechaHasta);
    		$saldoErrorBanco     = $servicioConciliacion->obtenerErrorBanco($datosEmpresa['codemp'], $objetoJson->codban, $objetoJson->ctaban, $periodo);
    		$saldoErrorLibro     = $servicioConciliacion->obtenerErrorLibro($datosEmpresa['codemp'], $objetoJson->codban, $objetoJson->ctaban, $fechaDesde, $fechaHasta);
    		$respueta = $estConciliacion.'|'.$saldoSegBanco.'|'.$saldoSegLibro.'|'.$saldoConcilia;
			$respueta .= '|'.$saldoTansNoRegLibro.'|'.$saldoErrorBanco.'|'.$saldoErrorLibro.'|'.generarJsonArreglo($dataMovimiento);
			echo $respueta;
    		unset($dataMovimiento);
			unset($servicioConciliacion);
    		break;

    	case 'guardar_conciliacion':
    		$servicioConciliacion = new ServicioConciliacion();
    		$arrEvento ['codsis']  = 'SCB';
			$arrEvento ['nomven']  = 'sigesp_vis_scb_conciliacion.html';
			echo $servicioConciliacion->procesarConciliacion($datosEmpresa['codemp'], $objetoJson, $arrEvento);
			unset($servicioConciliacion); 
			break;
			
		case 'abrir_conciliacion':
    		$servicioConciliacion = new ServicioConciliacion();
    		$periodo    = str_replace('/','',$objetoJson->periodo);
    		echo $servicioConciliacion->abrirConciliacion($datosEmpresa['codemp'], $objetoJson->codban, $objetoJson->ctaban, $periodo);
    		unset($servicioConciliacion);
    		break;
	}	       
}