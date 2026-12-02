<?php
session_start();
$dirctrrpc = "";
$dirctrrpc = dirname(__FILE__);
$dirctrrpc = str_replace("\\","/",$dirctrrpc); 
$dirctrrpc = str_replace("/controlador/sep","",$dirctrrpc);
require_once ($dirctrrpc."/base/librerias/php/general/Json.php");
require_once ($dirctrrpc."/modelo/servicio/sep/sigesp_srv_sep_solicitud.php");

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);   
    switch ($objetoJson->operacion)
    {
		case 'buscarUnidadEjecutora':
			$servicioSolicitud = new servicioSolicitud();
			$dataUnidEjecutora = $servicioSolicitud->buscarUnidadEjecutora($_SESSION['la_empresa']['codemp'],$_SESSION['la_logusr'],
																		   $objetoJson->cod_uni, $objetoJson->den_uni, $objetoJson->origen);
			echo generarJson($dataUnidEjecutora);
			unset($servicioSolicitud);
			unset($dataUnidEjecutora);
		break;

		case 'buscarFuenteFinanciamiento':
			$servicioSolicitud = new servicioSolicitud();
			$dataFuenteFinanciamiento = $servicioSolicitud->buscarFuenteFinanciamiento($_SESSION['la_empresa']['codemp'],$objetoJson->codestpro1,
																					   $objetoJson->codestpro2,$objetoJson->codestpro3,
																					   $objetoJson->codestpro4, $objetoJson->codestpro5,
																					   $objetoJson->estcla,$objetoJson->origen_catalogo);
			echo generarJson($dataFuenteFinanciamiento);
			unset($servicioSolicitud);
			unset($dataFuenteFinanciamiento);
		break;
	    	   		
		case "buscarTipoSolicitud":
			$servicioSolicitud = new servicioSolicitud();
			echo generarJson($servicioSolicitud->buscarTipoSolicitud($_SESSION['la_empresa']['codemp']));
			unset($servicioSolicitud);
		break;
    	   		
		case "buscarcodigo":
			$servicioSolicitud = new servicioSolicitud();
			$dataSolicitudes = $servicioSolicitud->buscarCodigoSolicitud($_SESSION['la_empresa']['codemp']);
			unset($servicioSolicitud);
		break;
    		
		case "buscarUltimoNumero":
			$servicioSolicitud = new servicioSolicitud();
			echo $servicioSolicitud->buscarUltimaSolicitud();
			unset($servicioSolicitud);
		break;
    			
		case "validarFecha":
			$servicioSolicitud = new servicioSolicitud();
			echo $servicioSolicitud->ValidarFecha($_SESSION['la_empresa']['codemp']);
			unset($servicioSolicitud);
		break;
    
    	case "buscarConceptos":
			$servicioSolicitud = new servicioSolicitud();
			$dataBuscarConceptos = $servicioSolicitud->buscarConceptos($_SESSION['la_empresa']['codemp'],'SC',$objetoJson->codconsep,
																	   $objetoJson->denconsep, $objetoJson->codestpro1,$objetoJson->codestpro2,
																	   $objetoJson->codestpro3, $objetoJson->codestpro4,
																	   $objetoJson->codestpro5, $objetoJson->estcla);
			$ObjSon    = generarJson($dataBuscarConceptos);
			echo $ObjSon;
			unset($servicioSolicitud);
	    break;
    
		case "buscarBienes":
			$servicioSolicitud = new servicioSolicitud();
			$dataBuscarBienes = $servicioSolicitud->buscarBienes($_SESSION['la_empresa']['codemp'],'SC',$objetoJson->codart,$objetoJson->denart,
																 $objetoJson->codtipart, $objetoJson->tipobien, $objetoJson->codestpro1,
																 $objetoJson->codestpro2, $objetoJson->codestpro3, $objetoJson->codestpro4,
																 $objetoJson->codestpro5, $objetoJson->estcla,$objetoJson->denunimed);
			$ObjSon    = generarJson($dataBuscarBienes);
			echo $ObjSon;
			unset($servicioSolicitud);
		break;
    		
		case "buscarServicios":
			$servicioSolicitud = new servicioSolicitud();
			$dataServicios = $servicioSolicitud->buscarServicios($_SESSION['la_empresa']['codemp'], 'SC', $objetoJson->codser, 
																 $objetoJson->denser, $objetoJson->codestpro1, $objetoJson->codestpro2, 
																 $objetoJson->codestpro3, $objetoJson->codestpro4, $objetoJson->codestpro5, 
																 $objetoJson->estcla);
			$ObjSon    = generarJson($dataServicios);
			echo $ObjSon;
			unset($servicioSolicitud);
		break;
    		
		case "buscarDetalleUnidades":
			$servicioSolicitud = new servicioSolicitud();
			$dataDetalleUnidades = $servicioSolicitud->buscarDetalleUnidades($_SESSION['la_empresa']['codemp']);
			echo generarJson($dataDetalleUnidades);
			unset($servicioSolicitud);
		break;

		case 'buscarTipoBienes':
			$servicioSolicitud = new servicioSolicitud();
			$dataTipoBienes = $servicioSolicitud->buscarTipoBienes($_SESSION['la_empresa']['codemp']);
			echo generarJson($dataTipoBienes);
			unset($servicioSolicitud);
			unset($dataTipoBienes);
		break;

		case 'cargarArticulos':
			$servicioSolicitud = new servicioSolicitud();
			$dataArticulos = $servicioSolicitud->cargarArticulos($_SESSION['la_empresa']['codemp'],$objetoJson->numsol);
			echo generarJson($dataArticulos);
			unset($servicioSolicitud);
			unset($dataArticulos);
		break;

		case 'cargarCargosArticulos':
			$servicioSolicitud = new servicioSolicitud();
			$dataArticulos = $servicioSolicitud->cargarCargosArticulos($objetoJson->codart,$objetoJson->codestpro1, $objetoJson->codestpro2, 
																	   $objetoJson->codestpro3, $objetoJson->codestpro4,
																	   $objetoJson->codestpro5, $objetoJson->estcla);
			echo generarJson($dataArticulos);
			unset($servicioSolicitud);
			unset($dataArticulos);
		break;

		case 'cargarServicios':
			$servicioSolicitud = new servicioSolicitud();
			$dataServicios = $servicioSolicitud->cargarServicios($_SESSION['la_empresa']['codemp'],$objetoJson->numsol);
			echo generarJson($dataServicios);
			unset($servicioSolicitud);
			unset($dataServicios);
		break;	
		
		case 'cargarCargosServicios':
			$servicioSolicitud = new servicioSolicitud();
			$dataServicios = $servicioSolicitud->cargarCargosServicios($objetoJson->codser,$objetoJson->codestpro1, $objetoJson->codestpro2, 
																	   $objetoJson->codestpro3, $objetoJson->codestpro4, 
																	   $objetoJson->codestpro5, $objetoJson->estcla);
			echo generarJson($dataServicios);
			unset($servicioSolicitud);
			unset($dataServicios);
		break;
			
		case 'cargarConceptos':
			$servicioSolicitud = new servicioSolicitud();
			$dataConceptos = $servicioSolicitud->cargarConceptos($_SESSION['la_empresa']['codemp'],$objetoJson->numsol);
			echo generarJson($dataConceptos);
			unset($servicioSolicitud);
			unset($dataConceptos);
		break;	
		
		case 'cargarCargosConceptos':
			$servicioSolicitud = new servicioSolicitud();
			$dataConceptos = $servicioSolicitud->cargarCargosConceptos($objetoJson->codconsep,$objetoJson->codestpro1, $objetoJson->codestpro2, 
																	   $objetoJson->codestpro3, $objetoJson->codestpro4, $objetoJson->codestpro5,
																	   $objetoJson->estcla);
			echo generarJson($dataConceptos);
			unset($servicioSolicitud);
			unset($dataConceptos);
		break;
		
		case 'cargarCuentas':
			$servicioSolicitud = new servicioSolicitud();
			$dataCuentas = $servicioSolicitud->cargarCuentas($_SESSION['la_empresa']['codemp'],$objetoJson->numsol);
			echo generarJson($dataCuentas);
			unset($servicioSolicitud);
			unset($dataCuentas);
		break;
		
		case 'cargarCuentasCargos':
			$servicioSolicitud = new servicioSolicitud();
			$dataCuentasCargos = $servicioSolicitud->cargarCuentasCargo($_SESSION['la_empresa']['codemp'],$objetoJson->numsol);
			echo generarJson($dataCuentasCargos);
			unset($servicioSolicitud);
			unset($dataCuentasCargos);
		break;
		
		case 'buscarFormato':
			$servicioSolicitud = new servicioSolicitud();
			$dataFormato = $servicioSolicitud->SelectConfig($objetoJson->codsis,$objetoJson->seccion, $objetoJson->entry);	
			echo $dataFormato;
			unset($servicioSolicitud);
			unset($dataFormato);
		break;
			
		case 'buscarSolicitudes':
			$servicioSolicitud = new servicioSolicitud();
			$dataSolicitudes = $servicioSolicitud->buscarSolicitudes($_SESSION['la_empresa']['codemp'], $objetoJson->numsol,$objetoJson->codtipsol,
																	 $objetoJson->coduniadm,$objetoJson->fechadesd,$objetoJson->fechahas,
																	 $objetoJson->tipooperacion,$objetoJson->tipsepbie,$objetoJson->concepto,$objetoJson->destino,
																	 $objetoJson->tipo,$objetoJson->codpro,$objetoJson->cedbene,$objetoJson->descripcion,$objetoJson->origen_catalogo);
			echo generarJson($dataSolicitudes);
			unset($servicioSolicitud);
			unset($dataSolicitudes);
		break;
		
		case 'catalogo_cuentas':
			$servicioSolicitud = new servicioSolicitud();
			$dataCuentas = $servicioSolicitud->buscarCuentasSpg($_SESSION['la_empresa']['codemp'],$objetoJson->tipo,$objetoJson->spg_cuenta,
																$objetoJson->codestpro1,$objetoJson->codestpro2,$objetoJson->codestpro3,
																$objetoJson->codestpro4,$objetoJson->codestpro5,$objetoJson->estcla,$objetoJson->codfuefin);
			if($dataCuentas !== false)
			{
				echo generarJson($dataCuentas);
			}
			else
			{
				echo '0';
			}
			unset($servicioCuentas);
			unset($dataCuentas);
		break;
		
		case 'validarOrigen':
			$servicioSolicitud = new servicioSolicitud();
			$data = $servicioSolicitud->validarOrigen($objetoJson->codtipsol,$objetoJson->destino,$objetoJson->codpro,$objetoJson->numdocori);
			echo $data;
			unset($servicioSolicitud);
			unset($data);
		break;
		
		case 'incluir':
			$servicioSolicitud = new servicioSolicitud();
			$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
			$arrevento ['codusu']  = $_SESSION['la_logusr'];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = 'SEP';
			$arrevento ['evento']  = 'INSERT';
			$arrevento ['nomven']  = 'sigesp_vis_sep_solicitud.html';
			$arrevento ['desevetra'] = 'Inserto la solicitud con el numero'.$objetoJson->numsol.', asociado a la empresa '.$_SESSION['la_empresa']['codemp'];
			echo $servicioSolicitud->guardarSolicitud($_SESSION['la_empresa']['codemp'],$objetoJson,$arrevento);
			unset($servicioSolicitud);
		break;
			
		case 'actualizar':
			$servicioSolicitud = new servicioSolicitud();
			$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
			$arrevento ['codusu']  = $_SESSION['la_logusr'];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = 'SEP';
			$arrevento ['evento']  = 'UPDATE';
			$arrevento ['nomven']  = 'sigesp_vis_sep_solicitud.html';
			$arrevento ['desevetra'] = 'Modifico la solicitud con el numero'.$objetoJson->numsol.', asociado a la empresa '.$_SESSION['la_empresa']['codemp'];
			echo  $servicioSolicitud->modificarSolicitud($_SESSION['la_empresa']['codemp'],$objetoJson,$arrevento);
			unset($servicioSolicitud);
		break;
			
		case 'eliminar':
			$servicioSolicitud = new servicioSolicitud();
			$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
			$arrevento ['codusu']  = $_SESSION['la_logusr'];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = 'SEP';
			$arrevento ['evento']  = 'DELETE';
			$arrevento ['nomven']  = 'sigesp_vis_sep_solicitud.html';
			$arrevento ['desevetra'] = 'Elimino la solicitud con el numero'.$objetoJson->numsol.', asociado a la empresa '.$_SESSION['la_empresa']['codemp'];
			$resultado = $servicioSolicitud->eliminarSolicitud($_SESSION['la_empresa']['codemp'],$objetoJson,$arrevento);
			if ($resultado === 1)
			{
				echo "1";
			}
			else
			{
				echo "0";
			}
			unset($servicioSolicitud);
		break;
			
			
		case 'cargarCargos':
			$servicioSolicitud = new servicioSolicitud();
			$dataSolicitudes = $servicioSolicitud->cargarCargos($objetoJson->numsol,$objetoJson->tabla,$objetoJson->campo);
			echo generarJson($dataSolicitudes);
			unset($servicioSolicitud);
			unset($dataSolicitudes);
		break;
    }
}