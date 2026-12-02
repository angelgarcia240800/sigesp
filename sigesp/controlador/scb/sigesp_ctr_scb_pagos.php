<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_pagos.php");

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {
			
		case 'buscar_proveedores':
    		$servicioPagos = new servicioPago();
			$data = $servicioPagos->buscarProveedores($_SESSION['la_empresa']['codemp']);
			echo generarJson($data);
			unset($servicioPagos);
			unset($data);
    	break;  
				
		case 'buscar_beneficiarios':
    		$servicioPagos = new servicioPago();
			$data = $servicioPagos->buscarBeneficiarios($_SESSION['la_empresa']['codemp']);
			echo generarJson($data);
			unset($servicioPagos);
			unset($data);
    	break;  
  	    	
    	case "incluir":
    		$servicioPagos = new servicioDocumento();
    		$arrevento ['codemp']  = $datosempresa["codemp"];
    		$arrevento ['codusu']  = $_SESSION["la_logusr"];
    		$arrevento ['codsis']  = $objetoJson->codsis;
    		$arrevento ['evento']  = "INSERT";
            $arrevento['nomfisico'] = $objetoJson->nomven;    		
            $arrevento ['desevetra'] = "Inserto el beneficiario con codigo ".$objetoJson->ced_bene.", asociado a la empresa ".$datosempresa["codemp"];
    		$resultado = $servicioPagos->guardarBeneficiario($datosempresa["codemp"],$objetoJson,$arrevento);
    		if ($resultado === 1) {
    			echo "1";
    		}
    		else{
    			echo "0";
    		}
    		unset($servicioPagos);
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