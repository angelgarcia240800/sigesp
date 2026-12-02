<?php
session_start();
/**
 * @author Ing. Maryoly Caceres
 * @desc   Controlador para el manejo del Modulo Cuentas por Pagar 
 */

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida))
{	
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once ($dirsrv.'/base/librerias/php/general/Json.php');
	require_once ($dirsrv.'/modelo/servicio/cxp/sigesp_srv_cxp_solicitudpago.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);           
    
    switch ($objetoJson->operacion) 
    { 
    	case 'buscar_solicitud': 
    		$servicio = new ServicioSolicitudPago();
    		$resultado = $servicio->buscarSolicitudes($_SESSION['la_empresa']['codemp'],$objetoJson->numsol,$objetoJson->fecsoldes,$objetoJson->fecsolhas,$objetoJson->tipo,$objetoJson->proben,$objetoJson->tipooperacion,$objetoJson->repcon,$objetoJson->catalogo);
    		$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicio);
    	break;
    	
    	case 'buscar_recepciones': 
    		$servicio = new ServicioSolicitudPago();
    		$resultado = $servicio->buscarRecepciones($_SESSION['la_empresa']['codemp'],$objetoJson->numsol);
    		$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicio);
    	break;
    	
    	case "guardar":
    		$servicio = new ServicioSolicitudPago();
    		$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
			$arrevento ['codusu']  = $_SESSION['la_logusr'];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = $objetoJson->codsis;
			$arrevento ['evento']  = $objetoJson->evento;
			$arrevento ['nomven']  = $objetoJson->nomven; 
			$arrevento ['desevetra'] = 'Inserto la solicitud de pago con el numero'.$objetoJson->numsol.', asociado a la empresa '.$_SESSION['la_empresa']['codemp'];
    		$valido = $servicio->guardarSolPag($_SESSION['la_empresa']['codemp'],$objetoJson,$arrevento);
    		$resultado['mensaje'] = $servicio->mensaje;  
			$resultado['valido']  = $valido;    		
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
			unset($servicio);
    		break;
    		
    	case "eliminar":
    		$servicio = new ServicioSolicitudPago();
    		$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
			$arrevento ['codusu']  = $_SESSION['la_logusr'];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = $objetoJson->codsis;
			$arrevento ['evento']  = $objetoJson->evento;
			$arrevento ['nomven']  = $objetoJson->nomven; 
			$arrevento ['desevetra'] = 'Elimino la solicitud de pago con el numero'.$objetoJson->numsol.', asociado a la empresa '.$_SESSION['la_empresa']['codemp'];
    		$valido = $servicio->eliminarSolPag($_SESSION['la_empresa']['codemp'],$objetoJson,$arrevento);
    		$resultado['mensaje'] = $servicio->mensaje;  
			$resultado['valido']  = $valido;    		
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
			unset($servicio);
    		break;
    }
}
?>