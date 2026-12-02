<?php
session_start();
/**
 * @author Ing. Maryoly Caceres
 * @desc   Controlador para el manejo del Modulo Cuentas por Pagar 
 */

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida))
{	
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once ($dirsrv.'/base/librerias/php/general/Json.php');
	require_once ($dirsrv.'/modelo/servicio/cxp/sigesp_srv_cxp_recepcioncontable.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
    {
    	case 'buscar_tipodocumento':
    		$servicio = new ServicioRecepcionDocumento();
    		$resultado = $servicio->buscarTipoDocumento($_SESSION['la_empresa']['codemp']);
    		$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicio);
    	break;
    	
    	case 'buscarClasificacionConcepto':
    		$servicio = new ServicioRecepcionDocumento();
    		$resultado = $servicio->buscarClasificacionConcepto($_SESSION['la_empresa']['codemp']);
    		$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicio);
    	break;
    	
    	case 'buscarOrdPagMin':
    		$servicio = new ServicioRecepcionDocumento();
    		$resultado = $servicio->buscarOrdPagMin($_SESSION['la_empresa']['codemp'],$objetoJson->numordpagmin);
    		$respuesta = json_encode(array('raiz'=>$resultado));
			echo $respuesta;
			unset($servicio);
    	break;
    	
    	case 'buscarCargos':
    		$servicio = new ServicioRecepcionDocumento();
    		$resultado = $servicio->buscarCargos($_SESSION['la_empresa']['codemp'],$_SESSION["la_empresa"]["confiva"],$objetoJson->montosub);
    		$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicio);
    	break;
    	
    	case 'buscarDeducciones':
    		$servicio = new ServicioRecepcionDocumento();
    		$resultado = $servicio->buscarDeducciones($_SESSION['la_empresa']['codemp'],$_SESSION["la_empresa"]["confiva"]);
    		$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicio);
    	break; 
    	
    	case 'buscar_recepcion':
    		$servicio = new ServicioRecepcionDocumento();
    		$resultado = $servicio->buscarRecepciones($_SESSION['la_empresa']['codemp'],$objetoJson->numsol,$objetoJson->fecregdes,$objetoJson->fecreghas,$objetoJson->tipo,$objetoJson->proben,$objetoJson->tipooperacion,$objetoJson->repcon,$objetoJson->catalogo,$objetoJson->numordpagmin,$objetoJson->codtipfon,$objetoJson->repcajchi);
    		$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicio);
    	break;
    	
    	case 'buscar_cuenta_presupuestaria':
    		$servicio = new ServicioRecepcionDocumento();
    		$resultado = $servicio->buscar_cuentas_presupuestarias($_SESSION['la_empresa']['codemp'],$objetoJson->numrecdoc,$objetoJson->codtipdoc,$objetoJson->cedbene,$objetoJson->codpro);
    		$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicio);
    	break;
    	
    	case 'buscar_cuenta_contable':
    		$servicio = new ServicioRecepcionDocumento();
    		$resultado = $servicio->buscar_cuentas_contables($_SESSION['la_empresa']['codemp'],$objetoJson->numrecdoc,$objetoJson->codtipdoc,$objetoJson->cedbene,$objetoJson->codpro);
    		$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicio);
    	break;
    	
    	case 'buscar_dt_cargos':
    		$servicio = new ServicioRecepcionDocumento();
    		$resultado = $servicio->buscar_dt_cargos($_SESSION['la_empresa']['codemp'],$objetoJson->numrecdoc,$objetoJson->codtipdoc,$objetoJson->cedbene,$objetoJson->codpro);
    		$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicio);
    	break;
    }
}
?>