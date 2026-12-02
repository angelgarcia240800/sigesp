<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscg = "";
$dirctrscg = dirname(__FILE__);
$dirctrscg = str_replace("\\","/",$dirctrscg);
$dirctrscg = str_replace("/controlador/spi","",$dirctrscg);
require_once ($dirctrscg."/base/librerias/php/general/Json.php");
require_once ($dirctrscg."/modelo/servicio/spi/sigesp_srv_spi_comprobante.php");


if ($_POST['ObjSon']) {
	$submit = str_replace("\\", "", $_POST['ObjSon']);
	$json = new Services_JSON;
	$objetoJson = $json->decode($submit);

	switch ($objetoJson->operacion) {

		/*    	case "buscarNivel":
		 $numniv = $_SESSION['la_empresa']['numniv'];
		 echo $numniv;
		 break;
		 */
		case "buscarComprobantesPresupuestarios":
			$servicioCmp = new ServicioComprobantePresupuestarioIngreso();
			echo generarJson($servicioCmp->buscarComprobantes($_SESSION['la_empresa']['codemp'],$objetoJson->comprobante,$objetoJson->procede,$objetoJson->tipo,$objetoJson->provben,$objetoJson->fecdesde,$objetoJson->fechasta));
			unset($servicioCmp);
			break;
				
			 
		case "buscarDetallesContables":
			$servicioCmp = new ServicioComprobantePresupuestarioIngreso();
			echo generarJson($servicioCmp->cargarDetalleContable($_SESSION['la_empresa']['codemp'],$objetoJson->procede,$objetoJson->comprobante,$objetoJson->fecha,$objetoJson->codban,$objetoJson->ctaban));
			unset($servicioCmp);
			break;
		case "buscarDetallesPresupuestario":
			$servicioCmp = new ServicioComprobantePresupuestarioIngreso();
			echo generarJson($servicioCmp->cargarDetallePresupuestario($_SESSION['la_empresa']['codemp'],$objetoJson->procede,$objetoJson->comprobante,$objetoJson->fecha,$objetoJson->codban,$objetoJson->ctaban));
			unset($servicioCmp);
			break;
		case "buscarCtas":
			$servicioCmp = new ServicioComprobantePresupuestarioIngreso();
			echo generarJson($servicioCmp->buscarCuentas($_SESSION['la_empresa']['codemp']));
			unset($servicioCmp);
			break;
		case "buscarOperacion":
			$servicioCmp = new ServicioComprobantePresupuestarioIngreso();
			echo generarJson($servicioCmp->buscarOperaciones());
			unset($servicioCmp);
			break;

			 
		case "guardar":
			$servicioCmp = new ServicioComprobantePresupuestarioIngreso();
			$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
			$arrevento ['codusu']  = $_SESSION['la_logusr'];
			$arrevento ['codsis']  = $objetoJson->codsis;
			$arrevento ['evento']  = 'PROCESAR';
			$arrevento ['nomfisico'] = $objetoJson->nomven;
			$arrevento ['desevetra'] = 'Guardo el comprobante presupuestario de ingreso con el numero'.$objetoJson->comprobante.', asociado a la empresa '.$_SESSION['la_empresa']['codemp'];
			$valido = $servicioCmp->guardar($_SESSION['la_empresa']['codemp'],$objetoJson,$arrevento);
			$resultado['mensaje'] = $servicioCmp->mensaje;
			$resultado['valido']  = $valido;
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
			unset($servicioCmp);
			break;
			 
		case "eliminar":
			$servicioCmp = new ServicioComprobantePresupuestarioIngreso();
			$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
			$arrevento ['codusu']  = $_SESSION['la_logusr'];
			$arrevento ['codsis']  = $objetoJson->codsis;
			$arrevento ['evento']  = 'DELETE';
			$arrevento ['nomfisico']  = $objetoJson->nomven;
			$arrevento ['desevetra'] = 'Elimino el comprobante presupuestario de ingreso con el número'.$objetoJson->comprobante.', asociado a la empresa '.$_SESSION['la_empresa']['codemp'];
			$valido = $servicioCmp->eliminar($_SESSION['la_empresa']['codemp'],$objetoJson,$arrevento);
			$resultado['mensaje'] = $servicioCmp->mensaje;
			$resultado['valido']  = $valido;
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
			unset($servicioCmp);
			break;

	}
}