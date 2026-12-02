<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_unidadmedida.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case 'incluir':
    		$servicioUnidadMedida = new ServicioUnidadMedida();
    		echo '|'.$servicioUnidadMedida->incluirUnidad($_SESSION["codemp"], $objetoJson);
    		break;
    		
    	case 'buscarcodigo':
    		$servicioUnidadMedida = new ServicioUnidadMedida();
    		$codigo = $servicioUnidadMedida->buscarCodigoUnidad($_SESSION["codemp"]);
    		
    		unset($servicioUnidadMedida);
    		echo $codigo;
    		break;
    	
    	case 'catalogo':
    		$servicioUnidadMedida = new ServicioUnidadMedida();
    		$dataUnidad = $servicioUnidadMedida->buscarUnidades($_SESSION["codemp"]);
    		
    		unset($servicioUnidadMedida);
    		echo generarJson($dataUnidad);
    		break;
    	
    	case 'actualizar':
    		$servicioUnidadMedida = new ServicioUnidadMedida();
    		echo '|'.$servicioUnidadMedida->modificarUnidad($_SESSION["codemp"], $objetoJson);
    		break;
    	
    	case 'eliminar':
    		$servicioUnidadMedida = new ServicioUnidadMedida();
    		echo '|'.$servicioUnidadMedida->eliminarUnidad($_SESSION["codemp"], $objetoJson);
    		break;
    }
}
?>