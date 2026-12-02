<?php 
session_start();
$dirctr = "";
$dirctr = dirname(__FILE__);
$dirctr = str_replace("\\","/",$dirctr); 
$dirctr = str_replace("/controlador/sep","",$dirctr);
require_once ($dirctr."/base/librerias/php/general/Json.php");
require_once ($dirctr."/modelo/servicio/sep/sigesp_srv_sep_aprobacion.php");
require_once ($dirctr."/modelo/servicio/sep/sigesp_srv_sep_solicitud.php");

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    switch ($objetoJson->operacion){
    	   		
		case "aprobar":
			$arrevento['codemp']    = $_SESSION['la_empresa']['codemp'];
			$arrevento['codusu']    = $_SESSION['la_logusr'];
			$arrevento['codsis']    = $objetoJson->codsis;
			$arrevento['evento']    = 'PROCESAR';
			$arrevento['nomfisico'] = $objetoJson->nomven;
			if($objetoJson->tipooperacion==1){
				$arrevento['desevetra'] = 'Aprobó la SEP '.$objetoJson->numsol.' con fecha '.$objetoJson->fecaprsep.', asociado a la empresa '.$_SESSION['la_empresa']['codemp'];
			}
			else{
				$arrevento['desevetra'] = 'Reversó la SEP '.$objetoJson->numsol.', asociado a la empresa '.$_SESSION['la_empresa']['codemp'];
			}
			$servicioAprobacion = new servicioAprobacion();
			$valido = $servicioAprobacion->modificarSolicitud($objetoJson->numsol,$objetoJson->tipooperacion,$objetoJson->fecha,$arrevento);
			if($valido){
				if($objetoJson->tipooperacion==1){
					$mensaje= utf8_encode('La Solicitud de Ejecución Presupuestaria '.$objetoJson->numsol.', Fue aprobada.');
				}
				else{
					$mensaje= utf8_encode('La Aprobacion de la Solicitud de Ejecución Presupuestaria '.$objetoJson->numsol.', Fue reversada.');
				}
			}
			else{
				if($objetoJson->tipooperacion==1){
					$mensaje= utf8_encode('La Solicitud de Ejecución Presupuestaria '.$objetoJson->numsol.', no se pudo aprobar.'.$servicioAprobacion->mensaje);
				}
				else{
					$mensaje= utf8_encode('La Aprobacion de la Solicitud de Ejecución Presupuestaria '.$objetoJson->numsol.', no se pudo reversar.'.$servicioAprobacion->mensaje);
				}
			}
			$resultado['mensaje'] = $mensaje;  
			$resultado['valido']  = $valido;    		
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
			unset($servicioAprobacion);
		break;
	}
}