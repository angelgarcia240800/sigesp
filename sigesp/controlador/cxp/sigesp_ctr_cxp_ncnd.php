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
	require_once ($dirsrv.'/modelo/servicio/cxp/sigesp_srv_cxp_ncnd.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);           
    
    switch ($objetoJson->tipooperacion) 
    { 
    	case 'buscar_solicitud': 
    		$servicio = new ServicioNCND();
    		$resultado = $servicio->buscarSolicitudes($_SESSION['la_empresa']['codemp'],$objetoJson->numsol,$objetoJson->fecsoldes,$objetoJson->fecsolhas,$objetoJson->catalogo,$objetoJson->tipo,$objetoJson->codigodestino,$objetoJson->proben,$objetoJson->tipooperacion,$objetoJson->concepto,$objetoJson->catalogo);
    		$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicio);
    	break;

        case 'buscardetallesolicitud':
            $servicio = new ServicioNCND();
            $resultado = $servicio->buscarDetalleSolicitud($_SESSION['la_empresa']['codemp'],$objetoJson->numsol,$objetoJson->tipodestino,$objetoJson->codigodestino);
            $ObjSon    = generarJson($resultado);
            echo $ObjSon;
            unset($servicio);
        break;
        case 'buscardetallecontable':
            $servicio = new ServicioNCND();
            $resultado = $servicio->buscarDetalleContable($_SESSION['la_empresa']['codemp'],$objetoJson->numrecdoc,$objetoJson->codproben,$objetoJson->tipproben,$objetoJson->codtipdoc);
            $ObjSon    = generarJson($resultado);
            echo $ObjSon;
            unset($servicio);
        break;
        case 'buscardetallepresupuestario':
            $servicio = new ServicioNCND();
            $resultado = $servicio->buscarDetallePresupuestario($_SESSION['la_empresa']['codemp'],$objetoJson->numrecdoc,$objetoJson->codproben,$objetoJson->tipproben,$objetoJson->codtipdoc);
          	$ObjSon    = generarJson($resultado);
            echo $ObjSon;
            unset($servicio);
        break;
        case 'buscardetallepresupuestarionota':
            $servicio = new ServicioNCND();
            $resultado = $servicio->buscarDtpresupuestarionota($_SESSION['la_empresa']['codemp'],$objetoJson->numrecdoc,$objetoJson->codproben,$objetoJson->tipproben,$objetoJson->codtipdoc);
          	$ObjSon    = generarJson($resultado);
            echo $ObjSon;
            unset($servicio);
        break;
        case 'buscar_ncnd':
            $servicio = new ServicioNCND();
            $resultado = $servicio->buscarncnd($_SESSION['la_empresa']['codemp'],$objetoJson->numdc,$objetoJson->denominacion,$objetoJson->tipo,$objetoJson->codigodestino,$objetoJson->fecsoldes,$objetoJson->fecsolhas);
            $ObjSon    = generarJson($resultado);
            echo $ObjSon;
            unset($servicio);
        break;
    }
}
?>

                                                                                                                            