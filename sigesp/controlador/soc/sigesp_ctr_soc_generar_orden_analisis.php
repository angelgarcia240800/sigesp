<?php
session_start();
/**
 * 
 *  Controlador para el manejo de la generacion de las ordenes de analisis de cotizacion
 **/

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida)) {	
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once ($dirsrv.'/base/librerias/php/general/Json.php');
	require_once ($dirsrv.'/modelo/servicio/soc/sigesp_srv_soc_comun.php');
	require_once ($dirsrv.'/modelo/servicio/soc/sigesp_srv_soc_generar_orden_analisis.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {

    	case 'generar_orden_compra':
    		$servicioGenOrdAna = new ServicioGeneracionOrdAna();
    		echo $servicioGenOrdAna->generarOrdCom($_SESSION['la_empresa']['codemp'],$objetoJson);
    		unset($servicioGenOrdAna);
    		break;
    }
}
?>