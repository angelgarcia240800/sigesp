<?php
session_start();
/**
 * @author Ing. Yesenia Morenoo
 * @desc   Controlador para el manejo de la integracion de las Nominas
 */

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida))
{	
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once ($dirsrv.'/base/librerias/php/general/Json.php');
	require_once ($dirsrv.'/modelo/servicio/mis/sigesp_srv_mis_integracionsno.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
    {
    	case 'buscar_nominas':
    		$servicioIntegracionSNO = new ServicioIntegracionSNO();
    		$resultado = $servicioIntegracionSNO->buscarContabilizar($objetoJson->codcom,$objetoJson->codnom,$objetoJson->codperi,$objetoJson->tipnom,$objetoJson->estatus);
    		$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioIntegracionSNO);
    	break; 
    	
    	case 'select_config':
    		$Serviciosobcon = new ServicioIntegracionSNO();
    		echo $Serviciosobcon->SelectConfig($objetoJson->sistema,$objetoJson->seccion,$objetoJson->variable,$objetoJson->valor,$objetoJson->tipo,"");
    		unset($Serviciosobcon);
    		break;
    		
    	case 'insertar_config':
    		$Serviciosobcon = new ServicioIntegracionSNO();
    		echo $Serviciosobcon->insertarConfig($objetoJson->sistema,$objetoJson->seccion,$objetoJson->variable,$objetoJson->valor,$objetoJson->tipo,"");
    		unset($Serviciosobcon);
    		break;
		
		case 'catalogo_nomina':
    		$servicioIntegracionSNO = new ServicioIntegracionSNO();
    		$resultado = $servicioIntegracionSNO->buscarNominas($objetoJson->mcodnom,$objetoJson->mdesnom,'0');
			$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioIntegracionSNO);
    	break;

		case 'catalogo_nomina_rev':
    		$servicioIntegracionSNO = new ServicioIntegracionSNO();
    		$resultado = $servicioIntegracionSNO->buscarNominas($objetoJson->mcodnom,$objetoJson->mdesnom,'1');
			$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioIntegracionSNO);
    	break;
		
		case 'catalogo_periodo':
    		$servicioIntegracionSNO = new ServicioIntegracionSNO();
			$resultado = $servicioIntegracionSNO->buscarPeriodos($objetoJson->codnom,'0');
			$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioIntegracionSNO);
    	break;   
		
		case 'catalogo_periodo_rev':
    		$servicioIntegracionSNO = new ServicioIntegracionSNO();
			$resultado = $servicioIntegracionSNO->buscarPeriodos($objetoJson->codnom,'1');
			$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioIntegracionSNO);
    	break;   
    	   	
    	case 'contabilizar':
    		$servicioIntegracionSNO = new ServicioIntegracionSNO();
    		echo $servicioIntegracionSNO->procesoContabilizarSNO($objetoJson);
    	break;
    	
    	case 'rev_contabilizar':
    		$servicioIntegracionSNO = new ServicioIntegracionSNO();
    		echo $servicioIntegracionSNO->procesoRevContabilizarSNO($objetoJson);
    	break;
		
		case 'buscar_detalles_gasto_ing':
    		$servicioIntegracionSNO = new ServicioIntegracionSNO();
    		echo generarJsonArreglo($servicioIntegracionSNO->buscarInformacionDetalle($objetoJson->codcom, $objetoJson->codcomapo, $objetoJson->fecha));
			unset($servicioIntegracionSNO);
    	break; 
		
		case 'buscar_detalles_contable':
    		$servicioIntegracionSNO = new ServicioIntegracionSNO();
    		echo generarJson($servicioIntegracionSNO->detalleContable($objetoJson->codcom, $objetoJson->codcomapo));
			unset($servicioIntegracionSNO);
    	break; 
    }
}
?>