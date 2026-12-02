<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../base/librerias/php/general/sigesp_lib_crearreporte.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_formulaciongasto.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_formulacioningreso.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_plancuenta.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case 'catalogoEstInt':
    		$servicioFormulacionGasto = new ServicioFormulacionGasto();
    		$dataEstructura = $servicioFormulacionGasto->buscarEstructuraIntegrada($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
    		echo generarJson($dataEstructura);
    		unset($dataEstructura);
    		unset($servicioFormulacionGasto);
    		break;
    		
    	case 'CatCuenGasCad':
    		$servicioFormulacionGasto = new ServicioFormulacionGasto();
    		$dataCuenta = $servicioFormulacionGasto->buscarCuentasGasto($_SESSION["codemp"], $_SESSION["ano_presupuesto"],$objetoJson->criterio, $objetoJson->cadena);
    		echo generarJson($dataCuenta);
    		unset($dataCuenta);
    		unset($servicioFormulacionGasto);
    		break;
    	
    	case 'leersesion':
			echo generarJsonSesion();
			break;
			
    	case 'CatPlanContGas':
    		$servicioPlancuenta = new ServicioPlanCuenta();
    		$dataCuentaContable = $servicioPlancuenta->buscarCuentasContables();
    		echo generarJson($dataCuentaContable);
    		unset($dataCuentaContable);
    		unset($servicioPlancuenta);
    		break;
    	
    	case 'leerecursos':
			$servicioFormulacionIngreso = new ServicioFormulacionIngreso();
			$dataCuentaIngreso = $servicioFormulacionIngreso->buscarCuentaDistribucion($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
			echo generarJson($dataCuentaIngreso);
    		unset($dataCuentaIngreso);
    		unset($servicioFormulacionIngreso);
    		break;
    	
    	case 'actualizarInt':
    		$servicioFormulacionGasto = new ServicioFormulacionGasto();
    		echo $servicioFormulacionGasto->procesarFormulacionGasto($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
    		unset($servicioFormulacionGasto);
    		break;
    		
    	case 'catalogo':
    		$servicioFormulacionGasto = new ServicioFormulacionGasto();
    		$dataMeta = $servicioFormulacionGasto->buscarMetas($_SESSION["codemp"]);
    		echo generarJson($dataMeta);
    		unset($servicioFormulacionGasto);
    		break;
    		
    	case 'catalogoindicador':
    		$servicioFormulacionGasto = new ServicioFormulacionGasto();
    		$dataIndicadores = $servicioFormulacionGasto->buscarIndicadores($_SESSION["codemp"]);
    		echo generarJson($dataIndicadores);
    		unset($servicioFormulacionGasto); 
    		break;
    	
    	case 'leermetas':
    		$servicioFormulacionGasto = new ServicioFormulacionGasto();
    		$dataMeta = $servicioFormulacionGasto->buscarMetaIntegracion($_SESSION["codemp"], $objetoJson->codinte);
    		echo generarJson($dataMeta);
    		unset($servicioFormulacionGasto);
			break;
		
    	case 'buscardetalles':
    		$servicioFormulacionGasto = new ServicioFormulacionGasto();
    		$dataMeta = $servicioFormulacionGasto->buscarMetaIntegracion($_SESSION["codemp"], $objetoJson->codinte);
    		$jsonMeta = generarJson($dataMeta);
    		
    		$dataIndicador = $servicioFormulacionGasto->buscarIndicadoresIntegracion($_SESSION["codemp"], $objetoJson->codinte);
    		$jsonIndicador = generarJson($dataIndicador);
    		
    		$dataCuentas = $servicioFormulacionGasto->buscarCuentasIntegracion($_SESSION["codemp"], $objetoJson->codinte);
    		$jsonCuentas = generarJson($dataCuentas);
    		
    		echo "{$jsonMeta}|{$jsonCuentas}|{$jsonIndicador}";
    		break;
    	
    	case 'eliminarMetas':
    		$servicioFormulacionGasto = new ServicioFormulacionGasto();
    		echo $servicioFormulacionGasto->eliminarFormulacionMeta($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->DatosMetas[0]);
    		unset($servicioFormulacionGasto);
			break;
			
		case 'comprobarformula':
			$total=0;
			foreach($objetoJson->mesesformula as $obj){
				foreach($obj as $mes=>$formula){
					$formula = '$resultado='.str_replace("|@@@|","+",$formula).";";
					$resp=eval($formula);
					if($resp===false){
						echo "0";
						break;
					}
					else{
						$result[$mes]=$resultado;
						$total+=$resultado;
					}					
				}
			}
			
			$TextJso = array("raiz"=>$result,"total"=>$total);
			$TextJson = $json->encode($TextJso);
			echo $TextJson;
			break;
		
		case 'eliminarIndi':
    		$servicioFormulacionGasto = new ServicioFormulacionGasto();
    		echo $servicioFormulacionGasto->eliminarFormulacionIndicador($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->DatosIndi[0]);
    		unset($servicioFormulacionGasto);
			break;
		
		case 'eliminarCuentas':
    		$servicioFormulacionGasto = new ServicioFormulacionGasto();
    		echo $servicioFormulacionGasto->eliminarFormulacionCuenta($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->DatosGas);
    		unset($servicioFormulacionGasto);
			break;
			
		case 'LeerTodosRep':
			$servicioFormulacionGasto = new ServicioFormulacionGasto();
			$libReporte               = new crearReporte('sfp');
    		
			$dataReporte = $servicioFormulacionGasto->obtenerGastosEstructura($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
    		$libReporte->crearXml("cuentasporestructura",$dataReporte);
			$libReporte->nomRep = "cuentasporestructuras";
			echo $libReporte->mostrarReporte();
			
    		unset($servicioFormulacionGasto);
			unset($libReporte);
    		break;
    		
    	case 'leerAsientos':
    		$servicioComprobante = new ServicioComprobante();
    		$dataDetalleComprobante     = $servicioComprobante->buscarDetalles($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->sig_cuenta, $objetoJson->codinte);
    		$dataDetalleCAIFComprobante = $servicioComprobante->buscarDetallesCAIF($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->sig_cuenta, $objetoJson->codinte);
    		echo generarJson($dataDetalleComprobante).'|'.generarJson($dataDetalleCAIFComprobante);
    		unset($dataDetalleComprobante);
    		unset($servicioComprobante);
    		break;
		
    }
}
?>