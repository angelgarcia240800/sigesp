<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_transferencias.php");

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {
		
		case 'buscar_deducciones':
    		$servicioDeducciones = new servicioTransferencia();
    		echo generarJsonArreglo($servicioDeducciones->buscarDeducciones($_SESSION['la_empresa']['codemp'], 
																			$objetoJson->documento,$objetoJson->objret));
			unset($servicioDeducciones);
    	break;
		
		case 'calcular_montobjret':
    		$servicioDeducciones = new servicioTransferencia();
    		echo $resultado = $servicioDeducciones->calcularMonto($_SESSION['la_empresa']['codemp'], $objetoJson->objret,
																$objetoJson->codded);
			unset($servicioDeducciones);
    	break;
		
		case "transferir":
    		$servicioBancos = new servicioTransferencia();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = $objetoJson->codsis;
    		$arrevento ['evento']  = "INSERT";
    		$arrevento ['nomfisico'] = $objetoJson->nomven;
    		$arrevento ['desevetra'] = "Inserto la transferencia de el documento ".$objetoJson->numdocori." al documento ".$objetoJson->numdocdes.", asociado a la empresa ".$datosempresa["codemp"];
    		$lb_valido = $servicioBancos->Transferir($objetoJson->estmov,$objetoJson->numdocori,$objetoJson->numdocdes,$objetoJson->codbanori,
													 $objetoJson->codbandes,$objetoJson->ctabanori,$objetoJson->ctabandes,$objetoJson->sc_cuentaori,
													 $objetoJson->sc_cuentades,$objetoJson->codopeori,$objetoJson->codopedes,
													 $objetoJson->voucher,$objetoJson->conmov,$objetoJson->fecmov,$objetoJson->monto,$arrevento);
			if($lb_valido)
			{
				$mensaje= utf8_encode('La transferencia fue realizada con exito!');
			}
			else
			{
				$mensaje= utf8_encode('La transferencia no pudo ser realizada. '.$servicioBancos->mensaje);
			}
			unset($servicioBancos);
			$resultado['mensaje'] = $mensaje;  
			$resultado['valido']  = $lb_valido;    		
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
			break;  
     }
       
}