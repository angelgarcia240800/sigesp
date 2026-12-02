<?php
session_start();
/**
 * @author Ing. Maryoly Caceres
 * @desc   Controlador para el manejo de los comprobantes
 */

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida))
{	
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once ($dirsrv.'/base/librerias/php/general/Json.php');
	require_once ($dirsrv.'/modelo/servicio/scg/sigesp_srv_scg_comprobante_contable.php');
	require_once ($dirsrv.'/modelo/servicio/spg/sigesp_srv_spg_comprobante.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
    {
    	case "buscarComprobantes": 
    		$servicioCueCon = new ServicioComprobanteContable();
    		$resultado = $servicioCueCon->buscarComprobantes($_SESSION["la_empresa"]["codemp"],$objetoJson->comprobante,$objetoJson->procede,'','',
    				                                         $objetoJson->fecdesde,$objetoJson->fechasta,$objetoJson->tipcom);
			echo generarJson($resultado);
			unset($resultado);
			unset($servicioCueCon);
    		break;
			
    	case "buscarComprobantesPresupuestarios":
    		$servicioCmp = new ServicioComprobantePresupuestarioGasto();
    		echo generarJson($servicioCmp->buscarComprobantes($_SESSION['la_empresa']['codemp'],$objetoJson->comprobante,$objetoJson->procede,$objetoJson->tipo,$objetoJson->provben,$objetoJson->fecdesde,$objetoJson->fechasta,''));
    		unset($servicioCmp);
    	break;
    }
}
?>
