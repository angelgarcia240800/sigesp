<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_movbco.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_emision_chq.php");
require_once ($dirctrscb."/modelo/servicio/cfg/sigesp_srv_cfg_planctainstitucional.php");


if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {
		case "catalogo_tipofondo":
    		$servicioBancos = new servicioMovimientoBanco();
    		$resultado = $servicioBancos->buscarTipoFondo($datosempresa["codemp"],$objetoJson->c_codtipfon,$objetoJson->d_dentipfon);
			$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioBancos);
   		break;
    	     	    
    	    case "buscarbanco":
    	    $servicioBeneficiarios = new servicioBeneficiario();
    	   	echo generarJson($servicioBeneficiarios->buscarBanco($datosempresa['codemp']));
    	   	unset($servicioBeneficiarios);
    	   	break;

    	   	case "buscarCuenta":
    	   		$servicioBeneficiarios = new servicioBeneficiario();
    	   		echo generarJson($servicioBeneficiarios->buscarTipoCuenta($datosempresa['codemp']));
    	   		unset($servicioBeneficiarios);
    	   		break;
    	   	
    	   	
    	 case "buscarTodasCuenta":
    	    	$ServicioPlanCuentaInstitucional = new ServicioPlanCuentaInstitucional();
    	    	echo generarJson($ServicioPlanCuentaInstitucional->buscarTodasCuenta($datosempresa['codemp']));
    	    	unset($ServicioPlanCuentaInstitucional);
    	    	break;
    	    	
	    	case "incluir":
	    		$servicio = new servicioMovimientoBanco();
	    		$arrevento ['codemp']  = $datosempresa["codemp"];
	    		$arrevento ['codusu']  = $_SESSION["la_logusr"];
	    		$arrevento ['codmenu'] = $objetoJson->codmenu;
	    		$arrevento ['codsis']  = "SCB";
	    		$arrevento ['evento']  = "INSERT";
	            $arrevento['nomfisico'] = "sigesp_vis_scb_movimientobanco.php";    		
	            $arrevento ['desevetra'] = "Incluyo el movimiento de banco ";
	    		$valido = $servicio->guardar_movbco($datosempresa["codemp"],$objetoJson,$arrevento);
    			if($valido){
    				$mensaje = 'Registro Guardado Exitosamente';
    			}
    			else{
    				$mensaje = $servicio->mensaje;
    			}
	    		$resultado['mensaje'] = $mensaje;  
				$resultado['valido']  = $servicio->valido; 
				unset($servicio);   		
				$respuesta  =  json_encode(array('raiz'=>$resultado));
				echo $respuesta;
	    		break;
    			 
    		case "eliminar":
    			$servicio = new servicioMovimientoBanco();
    			$arrevento ['codemp']  = $datosempresa["codemp"];
    			$arrevento ['codusu']  = $_SESSION["la_logusr"];
    			$arrevento ['codmenu'] = $objetoJson->codmenu;
    			$arrevento ['codsis']  = "SCB";
    			$arrevento ['evento']  = "DELETE";
    			$arrevento ['nomven']  = "sigesp_vis_scb_movimientobanco.php";
    			$arrevento ['desevetra'] = "Eliminacion del movimiento de banco, asociado a la empresa".$datosempresa["codemp"];
    			$valido = $servicio->eliminarMovBco($datosempresa["codemp"],$objetoJson,$arrevento);
    			if($valido){
    				$mensaje = 'Registro Eliminado Exitosamente';
    			}
    			else{
    				$mensaje = $servicio->mensaje;
    			}
    			$resultado['mensaje'] = $mensaje;  
				$resultado['valido']  = $servicio->valido; 
				unset($servicio);   		
				$respuesta  =  json_encode(array('raiz'=>$resultado));
				echo $respuesta;
    			break;
    			
    		case "catalo_afectacion":
    			$servicioBancos = new servicioMovimientoBanco();
    			$data = $servicioBancos->buscarAfectaciones($objetoJson->codope,0,"");
    			$resultado = generarJsonArreglo($data);
    			echo $resultado;
    			unset($servicioBancos);
    			unset($resultado);
    			break;
    			
    		case "buscar_ctascont":
	    		$servicioCtasCont = new servicioMovimientoBanco();
				$data = $servicioCtasCont->buscarCtasCont($_SESSION['la_empresa']['codemp'],$objetoJson->cuenta,$objetoJson->denominacion);
				echo generarJson($data);
				unset($servicioCtasCont);
				unset($data);
				break;
				
			case "buscar_ctasing":
	    		$servicioCtasIng = new servicioMovimientoBanco();
				$data = $servicioCtasIng->buscarCtasIng($_SESSION['la_empresa']['codemp'],$objetoJson->estpreing,$objetoJson->codestpro1,$objetoJson->codestpro2,
								                        $objetoJson->codestpro3,$objetoJson->codestpro4,$objetoJson->  codestpro5,$objetoJson->estcla,$objetoJson->estmodest,
								                        $objetoJson->spicta,$objetoJson->denspicta,$objetoJson->scgcta);
				echo generarJson($data);
				unset($servicioCtasIng);
				unset($data);
				break;
				
			case "buscar_ctasgas":
	    		$servicioCtasGas = new servicioMovimientoBanco();
				$data = $servicioCtasGas->buscarCtasGas($_SESSION['la_empresa']['codemp'],$objetoJson->estmodest,$objetoJson->spgcta,$objetoJson->denctaspg,$objetoJson->scgcta,$objetoJson->codestpro1,
	                                                    $objetoJson->codestpro2,$objetoJson->codestpro3,$objetoJson->codestpro4,$objetoJson->codestpro5,$objetoJson->estcla);
				echo generarJson($data);
				unset($servicioCtasGas);
				unset($data);
				break;
				
			case "buscar_movbco":
	    		$servicioMovBco = new servicioMovimientoBanco();
				$data = $servicioMovBco->buscarMovBco($_SESSION['la_empresa']['codemp'],$objetoJson->documento,$objetoJson->fecdesde,$objetoJson->fechasta,$objetoJson->codope,
				                                      $objetoJson->tipo,$objetoJson->provben,$objetoJson->estmov,$objetoJson->opener,$objetoJson->cartaorden);
				echo generarJson($data);
				unset($servicioMovBco);
				unset($data);
				break;
				
			case "cargar_detscg":
	    		$servicioDetScg = new servicioMovimientoBanco();
				$data = $servicioDetScg->cargar_detscg($_SESSION['la_empresa']['codemp'],$objetoJson->numdoc,$objetoJson->codban,$objetoJson->ctaban,$objetoJson->codope,$objetoJson->estmov);
				echo generarJson($data);
				unset($servicioDetScg);
				unset($data);
				break;
				
			case "cargar_detspg":
	    		$servicioDetSpg = new servicioMovimientoBanco();
				$data = $servicioDetSpg->cargar_detspg($_SESSION['la_empresa']['codemp'],$objetoJson->numdoc,$objetoJson->codban,$objetoJson->ctaban,$objetoJson->codope,$objetoJson->estmov);
				echo generarJson($data);
				unset($servicioDetSpg);
				unset($data);
				break;
				
			case "cargar_detspi":
	    		$servicioDetSpi = new servicioMovimientoBanco();
				$data = $servicioDetSpi->cargar_detspi($_SESSION['la_empresa']['codemp'],$objetoJson->numdoc,$objetoJson->codban,$objetoJson->ctaban,$objetoJson->codope,$objetoJson->estmov);
				echo generarJson($data);
				unset($servicioDetSpi);
				unset($data);
				break;
			
			case 'verificar_estatus':
				$resultado['estmodest'] = $_SESSION["la_empresa"]["estmodest"];
				$resultado['estpreing'] = $_SESSION["la_empresa"]["estpreing"];
				$resultado['loncodestpro1'] = $_SESSION["la_empresa"]["loncodestpro1"];
				$resultado['loncodestpro2'] = $_SESSION["la_empresa"]["loncodestpro2"];
				$resultado['loncodestpro3'] = $_SESSION["la_empresa"]["loncodestpro3"];
				$resultado['loncodestpro4'] = $_SESSION["la_empresa"]["loncodestpro4"];
				$resultado['loncodestpro5'] = $_SESSION["la_empresa"]["loncodestpro5"];
				$resultado['contintmovban'] = $_SESSION["la_empresa"]["contintmovban"];
				$resultado['numniv'] = $_SESSION["la_empresa"]["numniv"];
	    		$respuesta  =  json_encode(array('raiz'=>$resultado));
	    		echo $respuesta;
				break;
				
			case "buscar_reporte":
				$servicioBancos = new servicioBanco(); //CAMBIAR
				$arrevento ['codemp']  = $datosempresa["codemp"];
				$arrevento ['codusu']  = $_SESSION["la_logusr"];
				$arrevento ['codmenu'] = $objetoJson->codmenu;
				$arrevento ['codsis']  = "SCB";
				$arrevento ['evento']  = "INSERT";
				$arrevento ['nomfisico'] = "sigesp_vis_scb_movimientobanco.php";
				$arrevento ['desevetra'] = "Inserto un nuevo cheque a la configuración, asociado a la empresa ".$datosempresa["codemp"];
				$reporte = $servicioBancos->buscarReporteCfg("SCB","REPORTE",$objetoJson->tipo,$objetoJson->archivo,"C",$arrevento);
				echo $reporte;
				break;
			
			case "buscarFuenteFinanciamiento":
			$servicioBancos = new servicioMovimientoBanco();
			$dataFuenteFinanciamiento = $servicioBancos->buscarFuenteFinanciamiento($_SESSION['la_empresa']['codemp'],$objetoJson->codest10cat,
																					   $objetoJson->codest11cat,$objetoJson->codest12cat,
																					   $objetoJson->codest13cat, $objetoJson->codest14cat,
																					   $objetoJson->estcla1cat,$objetoJson->origen_catalogo);
			echo generarJson($dataFuenteFinanciamiento);
			unset($servicioBancos);
			unset($dataFuenteFinanciamiento);
			break;
	     }
       
}