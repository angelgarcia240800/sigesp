<?php
session_start();
/**
 * 
 *  Controlador para el manejo de la aprobacion de la recepcion de documento
 **/

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida)) {	
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once ($dirsrv.'/base/librerias/php/general/Json.php');
	require_once ($dirsrv.'/modelo/servicio/soc/sigesp_srv_soc_comun.php');
	require_once ($dirsrv.'/modelo/servicio/cxp/sigesp_srv_cxp_aprobacionrecepcion.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {

    	case "actualizar_estatus":
    		$servicio = new ServicioAprobacionRecDoc();
    		echo $servicio->ActualizarEstatus($objetoJson);
    		unset($servicio);
    		break;
    }
}
?>