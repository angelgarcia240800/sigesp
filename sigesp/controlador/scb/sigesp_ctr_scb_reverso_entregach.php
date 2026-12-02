<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_reverso_entregach.php");

if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{
		case 'cargar_datos':
    		$servicioCheques = new servicioCheque();
			$data = $servicioCheques->cargarDatos($_SESSION['la_empresa']['codemp'], $objetoJson->proben, $objetoJson->codproben,
													$objetoJson->cedula, $objetoJson->nombre);
			echo generarJson($data);
			unset($servicioCheques);
			unset($data);
    	break;
		
		case 'guardar_datos':
    		$servicioCheques = new servicioCheque();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = "SCB";
    		$arrevento ['evento']  = "UPDATE";
    		$arrevento ['nomfisico'] = "sigesp_vis_scb_reverso_entregach.html";
    		$arrevento ['desevetra'] = "Realizo la entrega de cheque ".$objetoJson->numdoc.", asociado a la empresa ".$datosempresa["codemp"];
    		$resultado = $servicioCheques->guardarDatos($objetoJson->proben, $objetoJson->codproben, $objetoJson->cedula, 
														$objetoJson->nombre, $objetoJson->fecent, $objetoJson->numdoc,
														$objetoJson->codban, $objetoJson->ctaban, $objetoJson->estpro, $arrevento);
    		if ($resultado) 
			{
    			echo "1";
    		}
    		else
			{
    			echo "0";
    		}
    		unset($servicioCheques);
    	break;
     }
}