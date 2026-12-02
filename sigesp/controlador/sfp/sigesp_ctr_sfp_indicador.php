<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_tipoindicador.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_indicador.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case 'incluir':
    		$servicioIndicador = new ServicioIndicador();
    		echo '|'.$servicioIndicador->incluirIndicador($_SESSION["codemp"], $objetoJson);
    		break;
    		
    	case 'buscarcodigo':
    		$servicioIndicador = new ServicioIndicador();
    		$codigo = $servicioIndicador->buscarCodigoIndicador($_SESSION["codemp"]);
    		
    		unset($servicioIndicador);
    		echo $codigo;
    		break;
    	
    	case 'catalogo':
    		$servicioIndicador= new ServicioIndicador();
    		$data = $servicioIndicador->buscarIndicadores($_SESSION["codemp"]);
    		
    		unset($servicioMeta);
    		echo generarJson($data);
    		unset($data);
    		break;
    	
    	case 'actualizar':
    		$servicioIndicador = new ServicioIndicador();
    		echo '|'.$servicioIndicador->modificarIndicador($_SESSION["codemp"], $objetoJson);
    		break;
    	
    	case 'eliminar':
    		$servicioIndicador = new ServicioIndicador();
    		echo '|'.$servicioIndicador->eliminarIndicador($_SESSION["codemp"], $objetoJson);
    		break;
    	
    	case 'combotipoindicador':
    		$servicioTipoIndicador = new ServicioTipoIndicador();
    		$data = $servicioTipoIndicador->buscarTipoInidacadores($_SESSION["codemp"]);
    		
    		unset($servicioTipoIndicador);
    		echo generarJson($data);
    		break;
    }
}
?>