<?php
session_start();
/**
 * @author Vianel Rodriguez
 * @desc   Controlador para el manejo del Modulo Cuentas por Pagar 
 */

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida))
{	
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once ($dirsrv.'/base/librerias/php/general/Json.php');
	require_once ($dirsrv.'/modelo/servicio/cxp/sigesp_srv_cxp_aprobacionnotadebcre.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
    {
    	case 'buscar_aprobaciondenota':
    		$servicio = new ServicioAprobacionNota();
    		$resultado = $servicio->buscarNota($_SESSION['la_empresa']['codemp'],$objetoJson->numdc,$objetoJson->numsol,$objetoJson->tipo,$objetoJson->fecregdes,$objetoJson->fecreghas,$objetoJson->repcon,$objetoJson->estapr,$objetoJson->codigodestino);
    		$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicio);
    	break;

    }
}
?>
