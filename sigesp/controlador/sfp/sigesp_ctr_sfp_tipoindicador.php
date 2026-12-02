<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_tipoindicador.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case 'incluir':
    		$servicioTipoIndicador = new ServicioTipoIndicador();
    		echo '|'.$servicioTipoIndicador->incluirTipoIndicador($_SESSION["codemp"], $objetoJson);
    		break;
    		
    	case 'buscarcodigo':
    		$servicioTipoIndicador = new ServicioTipoIndicador();
    		$codigo = $servicioTipoIndicador->buscarCodigoTipoIndicador($_SESSION["codemp"]);
    		
    		unset($servicioTipoIndicador);
    		echo $codigo;
    		break;
    	
    	case 'catalogo':
    		$servicioTipoIndicador = new ServicioTipoIndicador();
    		$data = $servicioTipoIndicador->buscarTipoInidacadores($_SESSION["codemp"]);
    		
    		unset($servicioTipoIndicador);
    		echo generarJson($data);
    		break;
    	
    	case 'actualizar':
    		$servicioTipoIndicador = new ServicioTipoIndicador();
    		echo '|'.$servicioTipoIndicador->modificarTipoIndicador($_SESSION["codemp"], $objetoJson);
    		break;
    	
    	case 'eliminar':
    		$servicioTipoIndicador = new ServicioTipoIndicador();
    		echo '|'.$servicioTipoIndicador->eliminarTipoIndicador($_SESSION["codemp"], $objetoJson);
    		break;
    }
}
?>