<?php
session_start(); 
$datosempresa=$_SESSION["la_empresa"];
$codusu=$_SESSION["la_logusr"];
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../base/librerias/php/general/sigesp_lib_funciones.php'); 
require_once ('sigesp_ctr_sst_servicio.php');

$arreve [1] = $datosempresa["codemp"];
$arreve [2] = 'CFG';
$arreve [3] = 'SIGESP';
$arreve [4] = 'sigesp_spg_d_planctas.php';

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $arrjson = $json->decode($submit);
	
	switch ($arrjson->operacion) {
		case 'buscarcodigo':
			$oservicio = new ServicioSst ();
			$cad = $oservicio->buscarNumtramite($datosempresa["codemp"]);
			echo "|{$cad}";
			unset($oservicio);
			break;
        case 'incluir':
			$oservicio = new ServicioSst ();
			$respuesta = $oservicio->registrarTramite($datosempresa["codemp"],$codusu,$arrjson);
			echo "|".$respuesta;
			unset($oservicio);
			break;
		case 'modificar':
			$oservicio = new ServicioSst ();
			$respuesta = $oservicio->modificarTramite($datosempresa["codemp"],$arrjson);
			echo "|".$respuesta;
			unset($oservicio);
			break;
		case 'eliminar':
			$oservicio = new ServicioSst ();
			$respuesta = $oservicio->eliminarTramite($datosempresa["codemp"],$arrjson);
			echo "|".$respuesta;
			unset($oservicio);
			break;
		case 'catalogo':
			$oservicio = new ServicioSst ();
			$data      = $oservicio->buscarTramiteCatalogo($datosempresa["codemp"],$codusu,$arrjson->catnumtramite,$arrjson->tipo_destino,$arrjson->codprovben,$arrjson->catnumdoc,$arrjson->fecdescat,$arrjson->fechascat);
			$objson    = generarJson($data);
			echo $objson;
			unset($oservicio);
			break;
	}
}




?>
