<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_retencionesiva.php");

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {
			
		case 'validar_seguridad':
    		$servicioRetenciones = new servicioRetencion();
    		$resultado = $servicioRetenciones->validacionSeguridad();
    		if ($resultado) 
			{
    			echo "1";
    		}
    		else
			{
    			echo "0";
    		}
    		unset($servicioRetenciones);
		break;
			
		case 'buscar_datos':
    		$servicioRetenciones = new servicioRetencion();
			$data = $servicioRetenciones->buscarDatos($_SESSION['la_empresa']['codemp'], $objetoJson->fecmes, $objetoJson->fecano,
														$objetoJson->fecdes, $objetoJson->fechas, $objetoJson->prov_bene, 
														$objetoJson->cat_prov, $objetoJson->cat_bene);
			echo generarJson($data);
			unset($servicioRetenciones);
			unset($data);
    	break;  
				    	    	
    	case "incluir":
    		$servicioDocumentos = new servicioDocumento();
    		$arrevento ['codemp']  = $datosempresa["codemp"];
    		$arrevento ['codusu']  = $_SESSION["la_logusr"];
    		$arrevento ['codsis']  = $objetoJson->codsis;
    		$arrevento ['evento']  = "INSERT";
            $arrevento['nomfisico'] = $objetoJson->nomven;    		
            $arrevento ['desevetra'] = "Inserto el beneficiario con codigo ".$objetoJson->ced_bene.", asociado a la empresa ".$datosempresa["codemp"];
    		$resultado = $servicioDocumentos->guardarBeneficiario($datosempresa["codemp"],$objetoJson,$arrevento);
    		if ($resultado === 1) {
    			echo "1";
    		}
    		else{
    			echo "0";
    		}
    		unset($servicioDocumentos);
    	break;
    		
		case "actualizar":
			$servicioBancos = new servicioBanco();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codsis']  = $objetoJson->codsis;
			$arrevento ['evento']  = "UPDATE";
			$arrevento ['nomfisico']  = $objetoJson->nomven; 
			$arrevento ['desevetra'] = "Modifico el beneficiario con codigo ".$objetoJson->ced_bene.", asociado a la empresa ".$datosempresa["codemp"];
			$resultado = $servicioBancos->modificarBeneficiario($datosempresa["codemp"],$objetoJson,$arrevento);
			if ($resultado === 1) {
				echo "1";
			}
			else{
				echo "0";
			}
			unset($servicioBancos);
		break;
    			 
		case "eliminar":
			$servicioBancos = new servicioBanco();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codsis']  = "RPC";
			$arrevento ['evento']  = "DELETE";
			$arrevento ['nomven']  = "sigesp_vis_rpc_beneficiario.html";
			$arrevento ['desevetra'] = "Modifico el parametro de clasificacion con codigo ".$objetoJson->ced_bene.", asociado a la empresa ".$datosempresa["codemp"];
			$resultado = $servicioBancos->eliminarBeneficiario($datosempresa["codemp"],$objetoJson,$arrevento);
			if ($resultado === 1) {
				echo "1";
			}
			else{
				echo "0";
			}
			unset($servicioBancos);
		break;
     }
       
}