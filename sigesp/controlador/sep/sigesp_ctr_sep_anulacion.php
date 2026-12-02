<?php
session_start();
$dirctrrpc = "";
$dirctrrpc = dirname(__FILE__);
$dirctrrpc = str_replace("\\","/",$dirctrrpc); 
$dirctrrpc = str_replace("/controlador/sep","",$dirctrrpc);
require_once ($dirctrrpc."/base/librerias/php/general/Json.php");
require_once ($dirctrrpc."/modelo/servicio/sep/sigesp_srv_sep_anulacion.php");
require_once ($dirctrrpc."/modelo/servicio/sep/sigesp_srv_sep_solicitud.php");

if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
	$objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion){
     
    	case "anular_reversoanular":
			$arrevento['codemp']    = $_SESSION['la_empresa']['codemp'];
			$arrevento['codusu']    = $_SESSION['la_logusr'];
			$arrevento['codsis']    = $objetoJson->codsis;
			$arrevento['evento']    = 'PROCESAR';
			$arrevento['nomfisico'] = $objetoJson->nomven;
			if($objetoJson->tipooperacion==1){
				$arrevento['desevetra'] = 'Anuló la SEP '.$objetoJson->numsol.' con fecha '.$objetoJson->fecanusep.', asociado a la empresa '.$_SESSION['la_empresa']['codemp'];
			}
			else{
				$arrevento['desevetra'] = 'Reversó la SEP '.$objetoJson->numsol.', asociado a la empresa '.$_SESSION['la_empresa']['codemp'];
			}
			$servicioAnulacion = new servicioAnulacion();
			$valido = $servicioAnulacion->modificarSolicitud($objetoJson->numsol,$objetoJson->tipooperacion,$objetoJson->fecha,$arrevento);
			if($valido){
				if($objetoJson->tipooperacion==0){
					$mensaje= utf8_encode('La Solicitud de Ejecución Presupuestaria '.$objetoJson->numsol.', Fue anulada.');
				}
				else{
					$mensaje= utf8_encode('La Anulacion de la Solicitud de Ejecución Presupuestaria '.$objetoJson->numsol.', Fue reversada.');
				}
			}
			else{
				if($objetoJson->tipooperacion==0){
					$mensaje= utf8_encode('La Solicitud de Ejecución Presupuestaria '.$objetoJson->numsol.', no se pudo anular.'.$servicioAprobacion->mensaje);
				}
				else{
					$mensaje= utf8_encode('La Anulacion de la Solicitud de Ejecución Presupuestaria '.$objetoJson->numsol.', no se pudo reversar.'.$servicioAprobacion->mensaje);
				}
			}
			$resultado['mensaje'] = $mensaje;  
			$resultado['valido']  = $valido;    		
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
			unset($servicioAnulacion);
		break;    
    }
}