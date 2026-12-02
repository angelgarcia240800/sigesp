<?php
session_start();
require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();

if (($_POST['ObjSon'])&& ($sessionvalida))
{
	$dirctrrpc = "";
	$dirctrrpc = dirname(__FILE__);
	$dirctrrpc = str_replace("\\","/",$dirctrrpc); 
	$dirctrrpc = str_replace("/controlador/sep","",$dirctrrpc);
	require_once ($dirctrrpc."/base/librerias/php/general/Json.php");
	require_once ($dirctrrpc."/modelo/servicio/sep/sigesp_srv_sep_reporte.php");
	
	$submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    switch ($objetoJson->operacion)
	{
		case "buscarUsuarios":
     		$servicioReporte = new servicioReporte();
     		$resultado = $servicioReporte->buscarUsuarios($_SESSION['la_empresa']['codemp']);
    		$ObjSon    = generarJson($resultado);
			echo $ObjSon;
      		unset($servicioReporte);
		break;	

		case "buscarSolicitudes":
    	 	$servicioReporte = new servicioReporte();
     		$resultado = $servicioReporte->buscarSolicitudes($_SESSION['la_empresa']['codemp'],$objetoJson->numsoldes,
    	 																$objetoJson->numsolhas,$objetoJson->tipproben,$objetoJson->codprobendes,
    	 																$objetoJson->codprobenhas,$objetoJson->fegregdes,$objetoJson->fegreghas,
    	 																$objetoJson->codunides,$objetoJson->codunihas,$objetoJson->tipsol,
    	 																$objetoJson->codusudes,$objetoJson->codusuhas,$objetoJson->registrada,
    	 																$objetoJson->emitida,$objetoJson->contabilizada,$objetoJson->procesada,
    	 																$objetoJson->anulada,$objetoJson->despachada,$objetoJson->aprobada,
    	 																$objetoJson->pagada,$objetoJson->orden);
    		$ObjSon    = generarJson($resultado);
			echo $ObjSon;
    	  	unset($servicioReporte);
		break;
	}   
}