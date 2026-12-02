<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrrpc = "";
$dirctrrpc = dirname(__FILE__);
$dirctrrpc = str_replace("\\","/",$dirctrrpc); 
$dirctrrpc = str_replace("/controlador/sno","",$dirctrrpc);
require_once ($dirctrrpc."/base/librerias/php/general/Json.php");
require_once ($dirctrrpc."/modelo/servicio/sno/sigesp_srv_sno_personal.php");
require_once ($dirctrrpc.'/base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();

if (($_POST['ObjSon']) && ($sessionvalida))
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion)
	{
    	case "buscarPersonal": 
    		$servicioPersonal = new servicioPersonal();
    		$resultado = $servicioPersonal->buscarPersonal($datosempresa['codemp'],$objetoJson->mcodper,$objetoJson->mcedper,$objetoJson->mnomper,$objetoJson->mapeper,$objetoJson->mesbeneficiario);
			$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioPersonal);
		break;
    }	
}   
