<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_empresa.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case "incluir":
    		$servicioEmpresa = new ServicioEmpresa();
    		$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
			$arrevento ['codusu']  = $_SESSION['la_logusr'];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = $objetoJson->codsis; 
			$arrevento ['evento']  = $objetoJson->evento;
			$arrevento ['nomven']  = $objetoJson->nomven;
			$arrevento ['desevetra'] = 'Inserto la empresa con el codigo'.$objetoJson->codemp.', asociado a la empresa '.$datosempresa['codemp'];
    		$valido = $servicioEmpresa->guardarEmpresa($datosempresa['codemp'],$objetoJson,$arrevento);
    		$resultado['mensaje'] = $servicioEmpresa->mensaje;   
    		$resultado['valido']  = $valido;   		
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
			unset($servicioEmpresa);
    		break;
    	
    	case "leerempresa":
    		$servicioEmpresa = new ServicioEmpresa();
    		$resultado = $servicioEmpresa->buscarEmpresas();
    		$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioEmpresa);
    		break;
    	
    	case "nuevo":
    		$servicioEmpresa = new ServicioEmpresa();
    		$arrnuevo = $servicioEmpresa->nuevaEmpresa($datosempresa["codemp"]);
    		echo $arrnuevo[0]."|".$arrnuevo[1]."|".$arrnuevo[2];
    		unset($servicioEmpresa);
    		break;
    		
    	case "eliminar":
    		$servicioEmpresa = new ServicioEmpresa();
    		$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
			$arrevento ['codusu']  = $_SESSION['la_logusr'];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = $objetoJson->codsis; 
			$arrevento ['evento']  = $objetoJson->evento;
			$arrevento ['nomven']  = $objetoJson->nomven;
			$arrevento ['desevetra'] = 'Eliminar la empresa con el codigo'.$objetoJson->codemp.', asociado a la empresa '.$datosempresa['codemp'];
    		$valido = $servicioEmpresa->eliminarEmpresa($datosempresa['codemp'],$objetoJson,$arrevento);
    		$resultado['mensaje'] = $servicioEmpresa->mensaje;   
    		$resultado['valido']  = $valido;   		
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
			unset($servicioEmpresa);
    		break;
    	
    	case "actualizar":
    		$servicioEmpresa = new ServicioEmpresa();
    		$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
			$arrevento ['codusu']  = $_SESSION['la_logusr'];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = $objetoJson->codsis; 
			$arrevento ['evento']  = $objetoJson->evento;
			$arrevento ['nomven']  = $objetoJson->nomven;
			$arrevento ['desevetra'] = 'Modificar la empresa con el codigo'.$objetoJson->codemp.', asociado a la empresa '.$datosempresa['codemp'];
    		$valido = $servicioEmpresa->modificarEmpresa($datosempresa['codemp'],$objetoJson,$arrevento);
    		$resultado['mensaje'] = $servicioEmpresa->mensaje;   
    		$resultado['valido']  = $valido;   		
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
			unset($servicioEmpresa);
    		break;
    }
}