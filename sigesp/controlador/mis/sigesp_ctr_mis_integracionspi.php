<?php
session_start();
/**
 * @author Ing. Maryoly Caceres
 * @desc   Controlador para el manejo de la integración de los Ingresos 
 * 			y ordenes de pago directo
 */

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida))
{	
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once ($dirsrv.'/base/librerias/php/general/Json.php');
	require_once ($dirsrv.'/modelo/servicio/mis/sigesp_srv_mis_integracionspi.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
    {
    	case 'buscar_cmpspi':
    		$servicioIntegracionSpi = new servicioIntegracionSPI();
    		echo generarJson($servicioIntegracionSpi->buscarCmpSpi($objetoJson->codcmp,$objetoJson->procede,$objetoJson->fecha,$objetoJson->estatus));
			unset($servicioIntegracionSpi);
    	break; 

    	case 'buscar_detspi':
    		$servicioIntegracionSpi = new servicioIntegracionSPI();
    		echo generarJsonArreglo($servicioIntegracionSpi->buscarDetalleSpi($objetoJson->codcom,$objetoJson->procede));
			unset($servicioIntegracionSpi);
    	break;
    	
    	case 'buscar_detscg':
    		$servicioIntegracionSpi = new servicioIntegracionSPI();
    		echo generarJsonArreglo($servicioIntegracionSpi->buscarDetalleScg($objetoJson->codcom,$objetoJson->procede));
    		unset($servicioIntegracionSpi);
    	break;
    	
    	case 'contabilizar_spi':
    		$servicioIntegracionSpi = new servicioIntegracionSPI();
    		echo $servicioIntegracionSpi->ContabilizarSPI($objetoJson);
    	break; 
    	
    	case 'rev_contabilizar_spi':
    		$servicioIntegracionSpi = new servicioIntegracionSPI();
    		echo $servicioIntegracionSpi->RevContabilizarSPI($objetoJson);
    	break;
    }
}

?>