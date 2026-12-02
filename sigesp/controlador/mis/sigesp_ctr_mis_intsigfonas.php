<?php
session_start();
/**
 * @author Ing. Gerardo Cordero
 * @desc   Controlador para el manejo de la interfaz SIGESP - GESTOR BANAVIH
 */

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida)) {	
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once ($dirsrv.'/base/librerias/php/general/Json.php');
	require_once ($dirsrv.'/modelo/servicio/mis/sigesp_srv_mis_intsigfonas.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {
    	case 'BUS_PER':
    		$servicioIntSigFonas = new ServicioIntSigFonas();
    		$dataPersonal = $servicioIntSigFonas->buscarPersonalSIGESP($objetoJson->cedper, $objetoJson->nomper, $objetoJson->apeper, $objetoJson->codact);
    		echo generarJson($dataPersonal);
    		unset($dataPersonal);
    		unset($servicioIntSigFonas);
    		break;
    		
    	case 'PRO_PER':
    		$servicioIntSigFonas = new ServicioIntSigFonas();
    		$respuesta = $servicioIntSigFonas->procesarPersonal($objetoJson);
    		$resultado['mensaje'] = $servicioIntSigFonas->mensaje;
    		$resultado['valido']  = $respuesta;
    		echo  json_encode(array('raiz'=>$resultado));
    		unset($servicioIntSigFonas);
    		break;
    }
}
?>