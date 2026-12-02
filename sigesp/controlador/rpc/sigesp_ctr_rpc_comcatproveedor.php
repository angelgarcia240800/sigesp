<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrrpc = "";
$dirctrrpc = dirname(__FILE__);
$dirctrrpc = str_replace("\\","/",$dirctrrpc); 
$dirctrrpc = str_replace("/controlador/rpc","",$dirctrrpc);
require_once ($dirctrrpc."/base/librerias/php/general/Json.php");
require_once ($dirctrrpc."/modelo/servicio/rpc/sigesp_srv_rpc_cambioestatus.php");
require_once ($dirctrrpc.'/base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();

if (($_POST['ObjSon']) && ($sessionvalida))
{
    $_SESSION['session_activa'] = time();
	$submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    switch ($objetoJson->operacion)
    {
    	case "buscarProveedores": 
    		$servicioCambioEstatus = new servicioCambioEstatus();
    		$resultado = $servicioCambioEstatus->buscarProveedor($objetoJson->catcodprov,$objetoJson->catnomprov,$objetoJson->catdirprov,$objetoJson->catrifprov);
			echo generarJson($resultado);
			unset($resultado);
			unset($servicioCambioEstatus);
    	break;
    }	
}   
