<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_meta.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_unidadmedida.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case 'incluir':
    		$servicioMeta = new ServicioMeta();
    		echo '|'.$servicioMeta->incluirMeta($_SESSION["codemp"], $objetoJson);
    		break;
    		
    	case 'buscarcodigo':
    		$servicioMeta = new ServicioMeta();
    		$codigo = $servicioMeta->buscarCodigoMeta($_SESSION["codemp"]);
    		
    		unset($servicioMeta);
    		echo $codigo;
    		break;
    	
    	case 'catalogo':
    		$servicioMeta = new ServicioMeta();
    		$dataMeta = $servicioMeta->buscarMetas($_SESSION["codemp"]);
    		
    		unset($servicioMeta);
    		echo generarJson($dataMeta);
    		break;
    	
    	case 'actualizar':
    		$servicioMeta = new ServicioMeta();
    		echo '|'.$servicioMeta->modificarMeta($_SESSION["codemp"], $objetoJson);
    		break;
    	
    	case 'eliminar':
    		$servicioMeta = new ServicioMeta();
    		echo '|'.$servicioMeta->eliminarMeta($_SESSION["codemp"], $objetoJson);
    		break;
    	
    	case 'combounidad':
    		$servicioUnidad = new ServicioUnidadMedida();
    		$dataUnidad = $servicioUnidad->buscarUnidades($_SESSION["codemp"]);
    		
    		unset($servicioUnidad);
    		echo generarJson($dataUnidad);
    		break;
    }
}
?>