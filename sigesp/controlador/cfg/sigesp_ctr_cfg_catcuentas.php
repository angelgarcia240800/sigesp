<?php
session_start(); 
$datosempresa=$_SESSION["la_empresa"];
require_once ('../../base/librerias/php/general/Json.php');
require_once ('sigesp_ctr_cfg_servicio.php');

if ($_POST['ObjSon'])
{
	$submit  = str_replace ( "\\", "", $_POST['ObjSon'] );
	$json = new Services_JSON ( );
	$arrjson = $json->decode ( $submit );
		
	switch ($arrjson->operacion)
	{
		case 'catalogo' :
			$oservicio	= new ServicioCfg ('scg_cuentas');
			$datos		= $oservicio->buscarCuentasContables($datosempresa["codemp"],$arrjson->codcue,$arrjson->dencue,'C');
			echo generarJson($datos);
			unset($datos);
			unset($oservicio);
			break;
		
		case 'catalogoctacob' :
			$oservicio	= new ServicioCfg ('scg_cuentas');
			$datos		= $oservicio->buscarCuentasContables($datosempresa["codemp"],$arrjson->codcuecob,$arrjson->dencuecob,'C');
			echo generarJson($datos);
			unset($datos);
			unset($oservicio);
			break;
		
		case 'catspicuenta' :
			$oservicio	= new ServicioCfg ('spi_cuentas');
			$datos		= $oservicio->buscarSpiCuentas($datosempresa["codemp"],$arrjson->codcuenta,$arrjson->dencuenta,'C');
			echo generarJson($datos);
			unset($datos);
			unset($oservicio);
			break;
	}
}
?>