<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrspi = "";
$dirctrspi = dirname(__FILE__);
$dirctrspi = str_replace("\\","/",$dirctrspi); 
$dirctrspi = str_replace("/controlador/spi","",$dirctrspi);
require_once ($dirctrspi."/base/librerias/php/general/Json.php");
require_once ($dirctrspi."/modelo/servicio/spi/sigesp_srv_spi_mod_presupuestaria.php");


if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {
		
    	case 'buscarUltNumCom':
			$servicio = new ServicioModificacionPresupuestaria();
    		echo $servicio->buscarUltNumCom($_SESSION['la_empresa']['codemp'],$objetoJson->procede);
    		unset($servicio);
		break;
    	
    	case "guardar":
			$servicio = new ServicioModificacionPresupuestaria();
    		$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
			$arrevento ['codusu']  = $_SESSION['la_logusr'];
			$arrevento ['codsis']  = $objetoJson->codsis;
			$arrevento ['evento']  = 'PROCESAR';
			$arrevento ['nomfisico']  = $objetoJson->nomven; 
			$arrevento ['desevetra'] = 'Guardar la modificación presupuestaria de aumento';
    		$valido = $servicio->guardar($_SESSION['la_empresa']['codemp'],$objetoJson,$arrevento);
    		$resultado['mensaje'] = $servicio->mensaje;  
			$resultado['valido']  = $valido;    		
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
			unset($servicio); 
    		break;
    		
    	case "eliminar":
    		$servicioCmp = new ServicioModificacionPresupuestaria();
    		$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
			$arrevento ['codusu']  = $_SESSION['la_logusr'];
			$arrevento ['codsis']  = $objetoJson->codsis;
			$arrevento ['evento']  = 'DELETE';
			$arrevento ['nomfisico']  = $objetoJson->nomven; 
			$arrevento ['desevetra'] = 'Elimino el comprobante de modificacion presupuestaria con el número'.$objetoJson->comprobante.', asociado a la empresa '.$_SESSION['la_empresa']['codemp'];
    		$valido = $servicioCmp->eliminar($_SESSION['la_empresa']['codemp'],$objetoJson,$arrevento);
    		$resultado['mensaje'] = $servicioCmp->mensaje;  
			$resultado['valido']  = $valido;    		
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
			unset($servicioCmp);
    		break;

    	case "buscarComprobante":
    		$servicio = new ServicioModificacionPresupuestaria();
    		echo generarJson($servicio->buscarComprobantes($_SESSION['la_empresa']['codemp'],$objetoJson->comprobante,$objetoJson->procede,$objetoJson->fecdes,$objetoJson->fechas));
    		unset($servicio);
    		break;
    		
    	case "buscarDtComprobante":
    		$servicio = new ServicioModificacionPresupuestaria();
    		echo generarJson($servicio->buscarDetalleComprobantes($_SESSION['la_empresa']['codemp'],$objetoJson->comprobante,$objetoJson->procede,$objetoJson->fecha));
    		unset($servicio);
    		break;
    		
    	case "buscarDtContable":
    		$servicio = new ServicioModificacionPresupuestaria();
    		echo generarJson($servicio->buscarDetalleContable($_SESSION['la_empresa']['codemp'],$objetoJson->comprobante,$objetoJson->procede,$objetoJson->fecha));
    		unset($servicio);
    		break;
	}   
	
	
}