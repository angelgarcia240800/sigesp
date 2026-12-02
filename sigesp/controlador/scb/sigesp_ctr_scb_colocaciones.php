<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_colocaciones.php");
require_once ($dirctrscb."/modelo/servicio/cfg/sigesp_srv_cfg_planctainstitucional.php");


if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{
		case "catalogo_ctabandes":
    		$servicioBancos = new servicioBanco();
		$resultado = $servicioBancos->buscarCtasBancariasDes($objetoJson->codbandes, $objetoJson->codbanhas,
															 $objetoJson->ctabanhas, $objetoJson->denctahas);
			$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioBancos);
    	break;
		
		case "catalogo_ctabanhas":
    		$servicioBancos = new servicioBanco();
		$resultado = $servicioBancos->buscarCtasBancariasHas($objetoJson->codbandes, $objetoJson->codbanhas,
															 $objetoJson->ctasbandes, $objetoJson->densbandes);
			$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioBancos);
    	break;
	}	       
}