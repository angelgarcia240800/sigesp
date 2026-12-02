<?php
session_start();
/**
 * 
 *  Controlador para el manejo de anulacion de analisis de cotizacion
 **/

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida)) {	
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once ($dirsrv.'/base/librerias/php/general/Json.php');
	require_once ($dirsrv.'/modelo/servicio/soc/sigesp_srv_soc_comun.php');
	require_once ($dirsrv.'/modelo/servicio/soc/sigesp_srv_soc_anulacion_registro_cotizacion.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {

    	case 'buscar_registro_cotizacion':
    		$servicioAnuRegCot= new ServicioAnulacionRegCot();
    		$dataRegCot = $servicioAnuRegCot->buscarRegCot($_SESSION['la_empresa']['codemp'], $objetoJson->numcot, $objetoJson->codpro, $objetoJson->fecdes, $objetoJson->fechas);
    		echo generarJson($dataRegCot);
    		unset($servicioAnuRegCot);
    		unset($dataRegCot);
    		break;
    		
    	case "actualizar_estatus":
    		$servicioEstAnu = new ServicioAnulacionRegCot();
    		$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
    		$arrevento ['codusu']  = $_SESSION['la_logusr'];
    		$arrevento ['codsis']  = "SOC";
    		$arrevento ['evento']  = "UPDATE";
    		$arrevento ['nomfisico']  = "sigesp_vis_soc_anulacion_registro_cotizacion.html";
    		$arrevento ['desevetra'] = "Modifico la cotizacion con numero ".$objetoJson->numcot.", asociado a la empresa ".$_SESSION['la_empresa']['codemp'];
    		$resultado = $servicioEstAnu->actualizarEstatus($_SESSION['la_empresa']['codemp'],$objetoJson->arrRegCot,$objetoJson->estcot,$arrevento);
    		if ($resultado === 1) {
    			echo "1";
    		}
    		else{
    			echo "0";
    		}
    		unset($servicioEstAnu);
    		break;
    }
}
?>