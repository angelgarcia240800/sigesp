<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_progpago.php");
require_once ($dirctrscb.'/base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();

if (($_POST['ObjSon']) && ($sessionvalida))
{
    $_SESSION['session_activa'] = time();
	$submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    switch ($objetoJson->operacion)
    {
    	case "catalogo_ctabanco":
    		$servicioBancos = new servicioBanco();
    		$resultado = $servicioBancos->buscarCtasBancarias($objetoJson->codban,$objetoJson->ctaiban,$objetoJson->deniban);

			$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioBancos);
    	break;
    }	
}   
