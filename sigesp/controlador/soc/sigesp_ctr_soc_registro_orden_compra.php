<?php
session_start();
/**
 * @author 
 * @desc   Controlador para el manejo del registro de ordenes de compra
 */

require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida)) {	
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once ($dirsrv.'/base/librerias/php/general/Json.php');
	require_once ($dirsrv.'/modelo/servicio/soc/sigesp_srv_soc_comun.php');
	require_once ($dirsrv.'/modelo/servicio/soc/sigesp_srv_soc_registro_orden_compra.php');
	
	$_SESSION['session_activa']=time();
    $submit = str_replace('\\', '', $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {
    
    	case 'buscarNumOrdCom':
    		$servicioRegistroOrdenCompra = new ServicioRegistroOrdenCompra();
    		echo $servicioRegistroOrdenCompra->buscarNumeroOrdenCompra($_SESSION['la_empresa']['codemp'],$objetoJson->estcondat);
    		unset($servicioRegistroOrdenCompra);
    		break;
    		
    	case 'buscarModalidadClausulas':
    		$servicioRegistroOrdenCompra = new ServicioRegistroOrdenCompra();
    		$dataModCla = $servicioRegistroOrdenCompra->buscarModCla($_SESSION['la_empresa']['codemp'], $objetoJson->codtipmod, $objetoJson->denmodcla);
    		echo generarJson($dataModCla);
    		unset($servicioRegistroOrdenCompra);
    		unset($dataModCla);
    		break;
    	
		case "catalogocombopais":
    		$servicioRegistroOrdenCompra =  new servicioRegistroOrdenCompra();
    		$dataPais = $servicioRegistroOrdenCompra->buscarPais();
    		echo generarJson($dataPais);
    		unset($servicioRegistroOrdenCompra);
    		break;
		
		case 'catalogocomboestado':
			$servicioRegistroOrdenCompra =  new servicioRegistroOrdenCompra();
			$restriccion[0][0]= 'codpai';
			$restriccion[0][1]= '=';
			$restriccion[0][2]= $objetoJson->codpai;
			$restriccion[0][3]= 2;
			
			$dataEstado = $servicioRegistroOrdenCompra->buscarEstado($restriccion);
			unset($servicioRegistroOrdenCompra);
    		echo generarJson($dataEstado);
    		break;
			
		case 'catalogocombomuni':
			$servicioRegistroOrdenCompra =  new servicioRegistroOrdenCompra();
			$restriccion[0][0]= 'codpai';
			$restriccion[0][1]= '=';
			$restriccion[0][2]= $objetoJson->codpai;
			$restriccion[0][3]= 0;
			$restriccion[1][0]= 'codest';
			$restriccion[1][1]= '=';
			$restriccion[1][2]= $objetoJson->codest;
			$restriccion[1][3]= 2;
			
			$dataMunicipio = $servicioRegistroOrdenCompra->buscarMunicipio($restriccion);
			unset($servicioRegistroOrdenCompra);
    		echo generarJson($dataMunicipio);
    		break;
			
		case 'catalogocomboparroquia':
		
			$servicioRegistroOrdenCompra =  new servicioRegistroOrdenCompra();
			$restriccion[0][0]= 'codpai';
			$restriccion[0][1]= '=';
			$restriccion[0][2]= $objetoJson->codpai;
			$restriccion[0][3]= 0;
			$restriccion[1][0]= 'codest';
			$restriccion[1][1]= '=';
			$restriccion[1][2]= $objetoJson->codest;
			$restriccion[1][3]= 0;
			$restriccion[2][0]= 'codmun';
			$restriccion[2][1]= '=';
			$restriccion[2][2]= $objetoJson->codmun;
			$restriccion[2][3]= 2;
			
			$dataParroquia = $servicioRegistroOrdenCompra->buscarParroquia($restriccion);
			unset($servicioRegistroOrdenCompra);
    		echo generarJson($dataParroquia);
    		break;
    		
    	case 'buscar_existe_cuenta':
    		$servicio = new ServicioRegistroOrdenCompra();
    		echo $servicio->buscarExistenciaCuenta($_SESSION['la_empresa']['codemp'], $objetoJson->codestpro1, $objetoJson->codestpro2, $objetoJson->codestpro3, $objetoJson->codestpro4, $objetoJson->codestpro5, $objetoJson->estcla);
    		unset($servicio);
    		break;
    		
    	case 'buscar_bienes':
    		$servicioComunSOC = new ServicioComunSOC();
    		$dataBienes = $servicioComunSOC->buscarBienes($_SESSION['la_empresa']['codemp'], $objetoJson->origenCat, $objetoJson->codart, $objetoJson->denart, $objetoJson->codtipart, $objetoJson->tipobien, $objetoJson->codestpro1, $objetoJson->codestpro2, $objetoJson->codestpro3, $objetoJson->codestpro4, $objetoJson->codestpro5, $objetoJson->estcla);
    		if($dataBienes !== false){
    			echo generarJson($dataBienes);
    		}
    		else {
    			echo '0';
    		}
    		unset($servicioComunSOC);
    		unset($dataBienes);
    		break;
    	
    	case 'buscar_servicio':
    		$servicioComunSOC = new ServicioComunSOC();
    		$dataServicios = $servicioComunSOC->buscarServicios($_SESSION['la_empresa']['codemp'], $objetoJson->origenCat, $objetoJson->codser, $objetoJson->denser, $objetoJson->codestpro1, $objetoJson->codestpro2, $objetoJson->codestpro3, $objetoJson->codestpro4, $objetoJson->codestpro5, $objetoJson->estcla);
    		echo generarJson($dataServicios);
    		unset($servicioComunSOC);
    		unset($dataServicios);
    		break;
    		
    	case "guardar":
    		$servicioROC = new ServicioRegistroOrdenCompra();
    		$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
			$arrevento ['codusu']  = $_SESSION['la_logusr'];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = $objetoJson->codsis;
			$arrevento ['evento']  = $objetoJson->evento;
			$arrevento ['nomven']  = $objetoJson->nomven;
			$arrevento ['desevetra'] = 'Inserto la orden de compra con el numero'.$objetoJson->numordcom.', asociado a la empresa '.$_SESSION['la_empresa']['codemp'];
    		$valido = $servicioROC->guardarOrdCom($_SESSION['la_empresa']['codemp'],$objetoJson,$arrevento);
    		$resultado['mensaje'] = $servicioROC->mensaje;  
			$resultado['valido']  = $valido;    		
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
			unset($servicioROC);
    		break;
    		
    	case "eliminar":
    		$servicioEOC = new ServicioRegistroOrdenCompra();
    		$arrevento ['codemp']  = $_SESSION['la_empres']['codemp'];
    		$arrevento ['codusu']  = $_SESSION['la_logusr'];
    		$arrevento ['codsis']  = "SOC";
    		$arrevento ['evento']  = "DELETE";
    		$arrevento ['nomven']  = "sigesp_vis_soc_registro_orden_compra.html";
    		$arrevento ['desevetra'] = "Elimino la orden de compra con numero ".$objetoJson->numordcom.", asociado a la empresa ".$_SESSION['la_empres']['codemp'];
    		$valido = $servicioEOC->eliminarOrdCom($_SESSION['la_empresa']['codemp'],$objetoJson,$arrevento);
    		$resultado['mensaje'] = $servicioEOC->mensaje;  
			$resultado['valido']  = $valido;    		
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
    		unset($servicioEOC);
    		break;
    		
    	case 'buscar_tipomoneda':
    		$servicioRegistroOrdenCompra =  new servicioRegistroOrdenCompra();
			$restriccion[0][0]= 'codpai';
			$restriccion[0][1]= '=';
			$restriccion[0][2]= $objetoJson->codpai;
			$restriccion[0][3]= 2;
			
			$dataMon = $servicioRegistroOrdenCompra->buscarTipoMoneda($restriccion);
			unset($servicioRegistroOrdenCompra);
    		echo generarJson($dataMon);
    		break;
    		
    	case 'buscar_denmon':
    		$servicioRegistroOrdenCompra =  new servicioRegistroOrdenCompra();
    		echo generarJson($servicioRegistroOrdenCompra->buscarDenomMoneda($objetoJson->codpai));
    		unset($servicioRegistroOrdenCompra);
    		break;
    		
    	case 'buscar_ordenes_compra':
    		$servicio = new ServicioRegistroOrdenCompra();
    		$dataOrdenCompra = $servicio->buscarOrdenCompra($_SESSION['la_empresa']['codemp'],$objetoJson->numeordcom,$objetoJson->tipbieser,$objetoJson->codpro,
    														$objetoJson->fecordcomdes,$objetoJson->fecordcomhas,$objetoJson->tipope,$objetoJson->codmon,
    														$objetoJson->codfuefin,$objetoJson->codtipmod,$objetoJson->estsegcom,$objetoJson->porsegcom,
    														$objetoJson->forpagcom,$objetoJson->estcom,$objetoJson->diaplacom,$objetoJson->concom,
    														$objetoJson->obscom,$objetoJson->estpenalm,$objetoJson->codpai,$objetoJson->codest,$objetoJson->codmun,
									 					 	$objetoJson->codpar,$objetoJson->lugentnomdep,$objetoJson->lugentdir,$objetoJson->estlugcom, $objetoJson->origenCat);
    		echo generarJson($dataOrdenCompra);
    		unset($servicio);
    		unset($dataOrdenCompra);
    		break;
    	
    	case 'cargar_bieserordcom':
    		$servicioRegOrdCom= new ServicioRegistroOrdenCompra();
    		echo $servicioRegOrdCom->cargarBieSerOrdCom($_SESSION['la_empresa']['codemp'], $objetoJson->numordcom, $objetoJson->estcondat);
    		unset($servicioRegOrdCom);
    		break;
    	
    	case 'cargar_cargosbienes':
    		$servicioCarBie= new ServicioRegistroOrdenCompra();
    		$dataCarBie = $servicioCarBie->cargarCargosBienes($_SESSION['la_empresa']['codemp'], $objetoJson->codart, $objetoJson->codestpro1, $objetoJson->codestpro2, $objetoJson->codestpro3, $objetoJson->codestpro4, $objetoJson->codestpro5, $objetoJson->estcla);
    		echo generarJson($dataCarBie);
    		unset($servicioCarBie);
    		unset($dataCarBie);
    		break;
    		
    	case 'cargar_cargosservicios':
    		$servicioCarSer= new ServicioRegistroOrdenCompra();
    		$dataCarSer = $servicioCarSer->cargarCargosServicios($_SESSION['la_empresa']['codemp'], $objetoJson->codser,$objetoJson->codestpro1, $objetoJson->codestpro2, $objetoJson->codestpro3, $objetoJson->codestpro4, $objetoJson->codestpro5, $objetoJson->estcla);
    		echo generarJson($dataCarSer);
    		unset($servicioCarSer);
    		unset($dataCarSer);
    		break;
    		
    	case 'cargar_cargos': 
    		$servicioCarBie= new ServicioRegistroOrdenCompra();
    		$dataCarBie = $servicioCarBie->cargarCargos($_SESSION['la_empresa']['codemp'], $objetoJson->tipo, $objetoJson->numero);
    		echo generarJson($dataCarBie);
    		unset($servicioCarBie);
    		unset($dataCarBie);
    		break;
    	
    	case 'cargar_cuentas':
    		$servicioCuentas = new ServicioRegistroOrdenCompra();
    		$dataCuentas = $servicioCuentas->cargarCuentas($_SESSION['la_empresa']['codemp'], $objetoJson->numero, $objetoJson->estcondat, $objetoJson->tipsol);
    		echo generarJson($dataCuentas);
    		unset($servicioCuentas);
    		unset($dataCuentas);
    		break;
    		
    	case 'cargar_cuentas_creditos':
    		$servicioCueCre = new ServicioRegistroOrdenCompra();
    		if($_SESSION['la_empresa']['confiva']=='P'){
    			$dataCueCre = $servicioCueCre->cargarCuentasCreditos($_SESSION['la_empresa']['codemp'], $objetoJson->numero, $objetoJson->estcondat, $objetoJson->tipsol);
    		}
    		else{
    			$dataCueCre = '';
    		}
    		echo generarJson($dataCueCre);
    		unset($servicioCueCre);
    		unset($dataCueCre);
    		break;
    		
    	case "buscarUltimoNumero":
    		$servicio = new ServicioRegistroOrdenCompra();
    		echo $servicio->buscarUltimaOrden($_SESSION['la_empresa']['codemp'],$objetoJson->tipo);
			unset($servicio);
    		break;
    		
    	case "validarFecha":
    		$servicioRegOrdCom = new ServicioRegistroOrdenCompra();
    		echo $servicioRegOrdCom->validarFecha($_SESSION['la_empresa']['codemp']);
			unset($servicioRegOrdCom);
    		break;
    		
    	case 'catalogo_cuentas_spg':
    		$servicioCuentas = new ServicioRegistroOrdenCompra();
    		$dataCuentas = $servicioCuentas->buscarCuentasSpg($_SESSION['la_empresa']['codemp'],$objetoJson->tipo,$objetoJson->spg_cuenta,$objetoJson->codestpro1,$objetoJson->codestpro2,$objetoJson->codestpro3,$objetoJson->codestpro4,$objetoJson->codestpro5,$objetoJson->estcla,$objetoJson->codfuefin);
    		if($dataCuentas !== false){
    			echo generarJson($dataCuentas);
    		}
    		else {
    			echo '0';
    		}
    		unset($servicioCuentas);
    		unset($dataCuentas);
    		break;	
	}
}
?>