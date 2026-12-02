<?php
session_start();
error_reporting(E_ALL);
ini_set('display_errors', '1');
/****************************************************************************** 	
* @Controlador para las funciones de nomina.
* @versión: 1.0  
* @fecha creación: 09/10/2008
* @autor: Ing. Gusmary Balza
*******************************************************************************
* @fecha modificacion  15/10/2008
* @autor  Ing. Yesenia Moreno de Lang
* @descripcion  Se agrego la opción de seguridad
********************************************************************************/

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida))
{
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once($dirsrv.'/base/librerias/php/general/Json.php');
	require_once('sigesp_ctr_srh_servicio.php');

	$_SESSION['session_activa']=time();
	$submit = str_replace("\\","",$_POST['ObjSon']);
	$json = new Services_JSON;	
	$ArJson = $json->decode($submit);	
	$oservicio      = new ServicioSrh('srh_odi');
	
	switch ($ArJson->oper)
	{
		case 'obtenerODI' :
			$oservicio->setCodemp ($_SESSION["la_empresa"]["codemp"]);
			$cadenaSql="SELECT nroreg ". 
					   " FROM srh_odi ". 
					   " WHERE codemp  = '".$_SESSION["la_empresa"]["codemp"]."'  ".
					   " GROUP BY nroreg ".
					   " ORDER BY nroreg ";
			$dataUsuario = $oservicio->buscarSql($cadenaSql);
			echo generarJson($dataUsuario);
			unset($oservicio);
			unset($dataUsuario); 
			break;
	}
	unset($objSistemaVentana);
	unset($objNomina);
}		
?>