<?php
session_start();
/**
 * 
 *  Controlador para el manejo de cierre de servicios
 **/

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida)) {	
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once ($dirsrv.'/base/librerias/php/general/Json.php');
	require_once ($dirsrv.'/modelo/servicio/soc/sigesp_srv_soc_comun.php');
	require_once ($dirsrv.'/modelo/servicio/soc/sigesp_srv_soc_cierre_servicios.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {
    	
    	case 'cargar_ordenes':
    		$servicio = new ServicioCierreServicios();
    		$data = $servicio->cargarOrdenes($_SESSION['la_empresa']['codemp'],$objetoJson->estpenalm,$objetoJson->fecdesde,$objetoJson->fechasta);
    		echo generarJsonArreglo($data);
    		unset($servicio);
    		unset($data);
    		break;
    }
}
?>