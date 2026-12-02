<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_orden_pago_directo_cp.php");

if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{
		case "catalogo_unidades_administradoras":
    		$servicioOrdenPagos = new servicioOrdenPago();
    		$resultado = $servicioOrdenPagos->buscarUnidadesAdministradoras($datosempresa['codemp']);

			$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioOrdenPagos);
    	break;	
	
		case 'catalogo_proyecto':
    		$servicioOrdenPagos = new servicioOrdenPago();
    		echo generarJsonArreglo($servicioOrdenPagos->buscarProyectos($datosempresa['codemp'], $datosempresa['loncodestpro1'], 
																		$objetoJson->coduac, $objetoJson->tipuac));
			unset($servicioOrdenPagos);
    	break;
		
		case 'catalogo_banco_origen':
    		$servicioOrdenPagos = new servicioOrdenPago();
    		echo generarJsonArreglo($servicioOrdenPagos->buscarBancosOrigen($datosempresa['codemp'], $objetoJson->codban, 
																		$objetoJson->denban));
			unset($servicioOrdenPagos);
    	break;
		
		case 'buscar_compromisos':
    		$servicioOrdenPagos = new servicioOrdenPago();
    		echo generarJsonArreglo($servicioOrdenPagos->buscarCompromisos($_SESSION['la_empresa']['codemp'], 
									$objetoJson->modalidad, $objetoJson->extserext, $objetoJson->numdoc, $objetoJson->fecmov,
									$objetoJson->coduac, $objetoJson->denuac, $objetoJson->tipuac, $objetoJson->proyecto,
									$objetoJson->nombproy, $objetoJson->codbanori, $objetoJson->denbanori, $objetoJson->ctaban,
									$objetoJson->dencta, $objetoJson->tipo_destino, $objetoJson->codproben, $objetoJson->nomproben,
									$objetoJson->codbanco, $objetoJson->nombanco, $objetoJson->codcuenta, $objetoJson->dencuenta,
									$objetoJson->sc_cuenta, $objetoJson->codope, $objetoJson->codafe, $objetoJson->conordpag,
									$objetoJson->nocont, $objetoJson->codmov, $objetoJson->monto, $objetoJson->monobjret,
									$objetoJson->monret, $objetoJson->tipdocres, $objetoJson->numdocres, $objetoJson->fecordpag,
									$objetoJson->tipregres, $objetoJson->codfuefin, $objetoJson->denfuefin, $objetoJson->codorigen,
									$objetoJson->formapago, $objetoJson->mediopago, $objetoJson->numcontrol, $objetoJson->codban,
									$objetoJson->nomban, $objetoJson->nomcob, $objetoJson->rifcob, $objetoJson->ctacob,
									$objetoJson->procede, $objetoJson->codtipdoc));
			unset($servicioOrdenPagos);
    	break;
		
		case 'aceptar_compromisos':
    		$servicioOrdenPagos = new servicioOrdenPago();
    		$ArrPres = generarJsonArreglo($servicioOrdenPagos->llenarGridCompromisos($_SESSION['la_empresa']['codemp'], 
										  $objetoJson->comprobante, $objetoJson->procede, $objetoJson->feccomp,  
										  $objetoJson->tipo_destino, $objetoJson->codproben, $objetoJson->fecmov, $objetoJson->codtipdoc, 
										  $objetoJson->numdoc, $objetoJson->sc_cuenta, $objetoJson->codafe));						
			$Arreglo = $servicioOrdenPagos->llenarGridContables($_SESSION['la_empresa']['codemp'], 
											$objetoJson->comprobante, $objetoJson->procede, $objetoJson->feccomp,  
											$objetoJson->tipo_destino, $objetoJson->codproben, $objetoJson->fecmov, 
											$objetoJson->codtipdoc, $objetoJson->numdoc, $objetoJson->sc_cuenta);		
			$ArrCont = generarJsonArreglo($Arreglo[0]);						
			echo $ArrPres."|".$ArrCont."|".$Arreglo[1]."|".$Arreglo[2];
			unset($servicioOrdenPagos);
    	break;
		
		case "buscar_ordpagdircp":
			$servicioOrdenPagos = new servicioOrdenPago();
			$data = $servicioOrdenPagos->buscarOrdPagDirCP($_SESSION['la_empresa']['codemp'], $objetoJson->documento, 
													  	   $objetoJson->fecdesde,$objetoJson->fechasta, $objetoJson->codope, 
													       $objetoJson->tipo, $objetoJson->provben, $objetoJson->estmov, 
													       $objetoJson->opener, $objetoJson->cartaorden);
			echo generarJson($data);
			unset($servicioOrdenPagos);
			unset($data);
		break;
				
		case "incluir":
			$servicio = new servicioOrdenPago();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = "SCB";
			$arrevento ['evento']  = "INSERT";
			$arrevento['nomfisico'] = "sigesp_vis_scb_orden_pago_directo_cp.html";    		
			$arrevento ['desevetra'] = "Incluyo la orden de pago directa con compromiso previo";
			$valido = $servicio->guardarOrdenPagoDCP($datosempresa["codemp"], $_SESSION["la_logusr"],
									$objetoJson->estmodordpag, $objetoJson->estserext, $objetoJson->numdoc, $objetoJson->fecmov,
									$objetoJson->coduac, $objetoJson->codestprosig, $objetoJson->codbanori, $objetoJson->ctaban,
									$objetoJson->tipo_destino, $objetoJson->codproben, $objetoJson->nomproben, $objetoJson->codbanco, 
									$objetoJson->nombanco, $objetoJson->codcuenta, $objetoJson->dencuenta, $objetoJson->sc_cuenta, 
									$objetoJson->codope, $objetoJson->codafe, $objetoJson->conordpag, $objetoJson->estmov, 
									$objetoJson->conmov, $objetoJson->monto, $objetoJson->monobjret, $objetoJson->monret, 
									$objetoJson->tipdocres, $objetoJson->numdocres, $objetoJson->fecordpag, $objetoJson->tipregres, 
									$objetoJson->codfuefin, $objetoJson->codorigen, $objetoJson->formapago, $objetoJson->mediopago, 
									$objetoJson->numcontrol, $objetoJson->codban, $objetoJson->nomban, $objetoJson->nomcob, 
									$objetoJson->rifcob, $objetoJson->ctacob, $objetoJson->procede, $objetoJson->codtipdoc, 
									$objetoJson->detallesScg, $objetoJson->detallesSpg, $arrevento);
			if($valido)
			{
				$mensaje= utf8_encode('La Orden de Pago Directo con Compromiso Previo  '.$objetoJson->numdoc.', Fue Guardada.');
			}
			else
			{
				$mensaje= utf8_encode('La Orden de Pago Directo con Compromiso Previo '.$objetoJson->numdoc.', no pudo ser guardada.'.$servicioBancos->mensaje);
			}
			unset($servicioBancos);
			$resultado['mensaje'] = $mensaje;  
			$resultado['valido']  = $valido;    		
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
		break;
		
		case "eliminar":
			$servicio = new servicioOrdenPago();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = "SCB";
			$arrevento ['evento']  = "DELETE";
			$arrevento ['nomven']  = "sigesp_vis_scb_orden_pago_directo_cp.html";
			$arrevento ['desevetra'] = "Eliminacion la orden de pago directa con compromiso previo, asociado a la empresa".$datosempresa["codemp"];
			$valido = $servicio->eliminarOrdenPagoDCP($datosempresa["codemp"], $objetoJson->estbpd, $objetoJson->procede, 
									$objetoJson->numdoc, $objetoJson->codbanori, $objetoJson->ctaban, $objetoJson->codope, 
									$objetoJson->estmov, $objetoJson->fecmov, $arrevento);
			if($valido)
			{
				$mensaje = 'Registro Eliminado Exitosamente';
			}
			else
			{
				$mensaje = $servicio->mensaje;
			}
			$resultado['mensaje'] = $mensaje;  
			$resultado['valido']  = $servicio->valido; 
			unset($servicio);   		
			$respuesta = json_encode(array('raiz'=>$resultado));
			echo $respuesta;
		break;
	}			
}