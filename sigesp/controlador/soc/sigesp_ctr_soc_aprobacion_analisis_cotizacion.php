<?php
session_start();
/**
 * 
 *  Controlador para el manejo de la aprobacion de analisis de cotizacion
 **/

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida)) {	
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once ($dirsrv.'/base/librerias/php/general/Json.php');
	require_once ($dirsrv.'/modelo/servicio/soc/sigesp_srv_soc_comun.php');
	require_once ($dirsrv.'/modelo/servicio/soc/sigesp_srv_soc_aprobacion_analisis_cotizacion.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {
    		
    	case "actualizar_estatus":
    		$servicioAproAnaCot = new ServicioAprobacionAnaCot();
    		$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
    		$arrevento ['codusu']  = $_SESSION['la_logusr'];
    		$arrevento ['codsis']  = "SOC";
    		$arrevento ['evento']  = "UPDATE";
    		$arrevento ['nomfisico']  = "sigesp_vis_soc_aprobacion_analisis_cotizacion.html";
    		$arrevento ['desevetra'] = "Modifico la orden de compra con numero ".$objetoJson->numanacot.", asociado a la empresa ".$_SESSION['la_empresa']['codemp'];
    		$resultado = $servicioAproAnaCot->actualizarEstatus($_SESSION['la_empresa']['codemp'],$objetoJson->tipope,$objetoJson,$arrevento);
    		if ($resultado === 1) {
    			echo "1";
    		}
    		else{
    			echo "0";
    		}
    		unset($servicioAproAnaCot);
    		break;
    }
}
?>