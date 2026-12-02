<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_modifnumdoc.php");

if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{
		case 'cargar_datos':
    		$servicioBancos = new servicioBanco();
			$data = $servicioBancos->cargarDocumentos($datosempresa['codemp'], $objetoJson->codope, $objetoJson->numdoc, 
														$objetoJson->fecdes, $objetoJson->fechas);
			echo generarJson($data);
			unset($servicioBancos);
			unset($data);
    	break;
		
		case 'procesar_datos':
    		$servicioBancos = new servicioBanco();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = "SCB";
    		$arrevento ['evento']  = "UPDATE";
    		$arrevento ['nomfisico'] = "sigesp_vis_scb_modifnumdoc.html";
    		$arrevento ['desevetra'] = "Realizo la actualización del documento ".$objetoJson->numdoc.", asociado a la empresa ".$datosempresa["codemp"];
    		$resultado = $servicioBancos->actualizarDocumento($datosempresa['codemp'], $objetoJson->numdoc, $objetoJson->codban, 
																$objetoJson->ctaban, $objetoJson->codope, $objetoJson->estmov, 
																$objetoJson->newdoc, $arrevento);
    		if ($resultado) 
			{
    			echo "1";
    		}
    		else
			{
    			echo "0";
    		}
    		unset($servicioBancos);
    	break;
     }
}