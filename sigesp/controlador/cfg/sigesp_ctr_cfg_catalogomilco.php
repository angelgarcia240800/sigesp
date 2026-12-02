<?php
session_start();

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida))
{
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once($dirsrv.'/base/librerias/php/general/Json.php');
	require_once($dirsrv.'/modelo/servicio/sss/sigesp_srv_sss_evento.php');
	require_once('sigesp_ctr_cfg_servicio.php');
	$_SESSION['session_activa'] = time();	
	if ($_POST['ObjSon']) 	
	{
		$submit = str_replace("\\","",$_POST['ObjSon']);
		$json = new Services_JSON;	
		$ArJson = $json->decode($submit);
		$oservicio = new ServicioCfg ('sigesp_catalogo_milco'); 
		
		switch ($ArJson->oper)
		{
			case 'catalogoMilco':
				$dataMilco = $oservicio->buscarTodos();					
				echo generarJson($dataMilco);
				unset($dataMilco);	
				break;
		}
		
		unset($oservicio);
	}
}
?>