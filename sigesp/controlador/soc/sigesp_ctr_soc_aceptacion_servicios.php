<?php
session_start();
/**
 *  Ing. Maryoly Caceres
 *  Controlador para el manejo de aceptacion de servicios
 **/

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida)) {	
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once ($dirsrv.'/base/librerias/php/general/Json.php');
	require_once ($dirsrv.'/modelo/servicio/soc/sigesp_srv_soc_comun.php');
	require_once ($dirsrv.'/modelo/servicio/soc/sigesp_srv_soc_aceptacion_servicios.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {

    	case "actualizar_estatus":
    		$servicioEstAcepRevSer = new ServicioAceptacionSer();
    		$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
    		$arrevento ['codusu']  = $_SESSION['la_logusr'];
    		$arrevento ['codsis']  = "SOC";
    		$arrevento ['evento']  = "UPDATE";
    		$arrevento ['nomfisico']  = "sigesp_vis_soc_aceptacion_servicios.html";
    		$arrevento ['desevetra'] = "Modifico la orden de compra con numero ".$objetoJson->numordcom.", asociado a la empresa ".$_SESSION['la_empresa']['codemp'];
    		$resultado = $servicioEstAcepRevSer->actualizarEstatus($_SESSION['la_empresa']['codemp'],$objetoJson->arrOrdenCompra,$objetoJson->estcom,$arrevento);
    		if ($resultado === 1) {
    			echo "1";
    		}
    		else{
    			echo "0";
    		}
    		unset($servicioEstAcepRevSer);
    		break;
    }
}
?>