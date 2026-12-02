<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_modcmpret.php");

if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{		
		case 'buscar_comprobante':
    		$servicioDocumentos = new servicioEdiComRet();
			$data = $servicioDocumentos->buscar_comprobante($objetoJson->fecmes,$objetoJson->fecano,$objetoJson->prov_bene,
						 									$objetoJson->cat_prov,$objetoJson->cat_bene,$objetoJson->fecdes,
    														$objetoJson->fechas,$objetoJson->numcom,$objetoJson->tipo);
			echo generarJson($data);
    		unset($servicioDocumentos);
			unset($data);
    	break;

		case 'buscar_solicitudpago': 
			$servicioDocumentos = new servicioEdiComRet();
			$data = $servicioDocumentos->buscar_solicitudpago($objetoJson->tipo_destino,$objetoJson->cod_proben,$objetoJson->fecdes,
    														  $objetoJson->fechas,$objetoJson->numsol,$objetoJson->consol,$objetoJson->tipo);
			echo generarJson($data);
			unset($servicioDocumentos);
			unset($data);
			break;
			
		case 'buscar_detcmpret': 
			$servicioDocumentos = new servicioEdiComRet();
			$data = $servicioDocumentos->buscar_detcmpret($objetoJson->numcom,$objetoJson->codret);
			echo generarJson($data);
			unset($servicioDocumentos);
			unset($data);
			break;
			
		case 'eliminar':
    		$servicioDocumentos = new servicioEdiComRet();
    		$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
			$arrevento ['codusu']  = $_SESSION['la_logusr'];
			$arrevento ['codmenu'] = $_SESSION['la_empresa']['codemp'];
			$arrevento ['codsis']  = 'SCB';
			$arrevento ['evento']  = 'DELETE'; 
			$arrevento ['nomven']  = 'sigesp_vis_scb_modcmpret.html';
			$arrevento ['desevetra'] = 'Eliminó el comprobante de retencion con numero '.$objetoJson->numcom.', asociado a la empresa '.$_SESSION['la_empresa']['codemp'];
    		$valido = $servicioDocumentos->eliminarComprobante($_SESSION['la_empresa']['codemp'],$objetoJson,$arrevento);
    		if($valido)
    		{
    			$mensaje= utf8_encode('El comprobante de retencion '.$objetoJson->numcom.', '.$servicioDocumentos->mensaje);
    		}
    		else
    		{
    			$mensaje= utf8_encode('El comprobante de retencion '.$objetoJson->numcom.', no pudo ser eliminado. '.$servicioDocumentos->mensaje);
    		}
    		unset($servicioDocumentos);
			$resultado['mensaje'] = $mensaje;  
			$resultado['valido']  = $valido;    		
    		$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
     }
       
}