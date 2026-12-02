<?php
session_start();
/**
 * @author 
 * @desc   Controlador para el manejo del reporte de orden de compra
 */

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida)) {	
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once ($dirsrv.'/base/librerias/php/general/Json.php');
	require_once ($dirsrv.'/modelo/servicio/soc/sigesp_srv_soc_comun.php');
	require_once ($dirsrv.'/modelo/servicio/soc/sigesp_srv_soc_reporte_OrdenCompra.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {
    		
    	case 'buscar_orden_compra':
    		$servicioReporteOrdenCompra = new ServicioReporteOrdenCompra();
    		$dataOrdenCompra = $servicioReporteOrdenCompra->buscarRepOrdCom($_SESSION['la_empresa']['codemp'],$objetoJson->numordcomdes,$objetoJson->numordcomhas,$objetoJson->tipo,$objetoJson->codprodes,$objetoJson->codprohas,$objetoJson->fecordcomdes,$objetoJson->fecordcomhas,$objetoJson->coduniejedes,$objetoJson->coduniejehas,$objetoJson->codartdes,$objetoJson->codarthas,$objetoJson->codserdes,$objetoJson->codserhas,$objetoJson->esttip,$objetoJson->estemi,$objetoJson->estemiapro,$objetoJson->estcom,$objetoJson->estanu,$objetoJson->estentcom);
    		echo generarJson($dataOrdenCompra);
    		unset($servicioReporteOrdenCompra);
    		unset($dataOrdenCompra);
    		break;
	}
}
?>