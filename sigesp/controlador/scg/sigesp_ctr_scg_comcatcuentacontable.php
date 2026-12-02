<?php
session_start();
/**
 * @author Ing. Maryoly Caceres
 * @desc   Controlador para el manejo de las cuentas contables
 */

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida))
{	
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once ($dirsrv.'/base/librerias/php/general/Json.php');
	require_once ($dirsrv.'/modelo/servicio/scg/sigesp_srv_scg_comprobante_contable.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
    {
    	case "buscarCuentaContables": 
    		$servicioCueCon = new ServicioComprobanteContable();
    		$resultado = $servicioCueCon->buscarCtasCont($_SESSION["la_empresa"]["codemp"],$objetoJson->sc_cuenta,$objetoJson->denominacion,$objetoJson->status);
			echo generarJson($resultado);
			unset($resultado);
			unset($servicioCueCon);
    		break;
    }
}
?>
