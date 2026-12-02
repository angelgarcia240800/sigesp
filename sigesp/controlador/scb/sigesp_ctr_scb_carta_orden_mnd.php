<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_carta_orden_mnd.php");
require_once ($dirctrscb."/modelo/servicio/cfg/sigesp_srv_cfg_planctainstitucional.php");


if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {
		
		case "catalogo_metbanco":
    		$servicioBancos = new servicioCartaOrden();
    		$resultado = $servicioBancos->buscarMetBancos();

			$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioBancos);
    	break;

		case "verificar_estvaldis":
    		$servicioBancos = new servicioBanco();
    		$estvaldisfin = $datosempresa["estvaldisfin"];
    		echo $estvaldisfin;
    		unset($servicioBancos);
    	break;
		
		case "verificar_reporte_carta":
    		$servicioBancos = new servicioCartaOrden();
    		$reporte = $servicioBancos->buscarReporteC();
    		echo $reporte;
    		unset($servicioBancos);
    	break;
		
		case "buscar_reporte_carta":
    		$servicioBancos = new servicioCartaOrden();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = $objetoJson->codsis;
    		$arrevento ['evento']  = "INSERT";
    		$arrevento ['nomfisico'] = $objetoJson->nomven;
    		$arrevento ['desevetra'] = "Inserto una nueva carta orden a la configuración, asociado a la empresa ".$datosempresa["codemp"];
    		$reporte = $servicioBancos->buscarReporteCarta("SCB","REPORTE","CARTA_ORDEN","sigesp_scb_rpp_cartaorden_pdf.php","C",$arrevento);
    		echo $reporte;
    		unset($servicioBancos);
    	break;
		
		case 'solicitudes_programadas':
    		$servicioBancos = new servicioCartaOrden();
			echo generarJsonArreglo($servicioBancos->buscarSolicitudesProgCarta($objetoJson->provbene,$objetoJson->tviatico,$objetoJson->numordpagmin));
			unset($servicioBancos);
    	break;
		
		case "emiticarord":
    		$servicioBancos = new servicioCartaOrden();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = $objetoJson->codsis;
    		$arrevento ['evento']  = "INSERT";
    		$arrevento ['nomfisico'] = $objetoJson->nomven;
    		$arrevento ['desevetra'] = "Inserto el movimiento de banco ".$objetoJson->numdoc.", asociado a la empresa ".$datosempresa["codemp"];
    		$lb_valido = $servicioBancos->emitirCartaOrden($objetoJson->codban,$objetoJson->ctaban,$objetoJson->codmet,$objetoJson->numdoc,
													   $objetoJson->fecmov,$objetoJson->codope,$objetoJson->estmov,$objetoJson->montomov,$objetoJson->tipodes,
													   $objetoJson->monobjret,$objetoJson->monret,$objetoJson->concepto,$objetoJson->codconmov,$objetoJson->numordpagmin,
													   $objetoJson->desmet,$objetoJson->modageret,$objetoJson->estretmil,$objetoJson->sc_cuenta,
													   $objetoJson->cartamnd,$objetoJson->deducciones,$arrevento);
			if($lb_valido)
			{
				$mensaje= utf8_encode('El Documento  '.$objetoJson->numdoc.', Fue emitido.');
			}
			else
			{
				$mensaje= utf8_encode('El Documento '.$objetoJson->numdoc.', no pudo ser emitido.'.$servicioBancos->mensaje);
			}
			unset($servicioBancos);
			$resultado['mensaje'] = $mensaje;  
			$resultado['valido']  = $lb_valido;    		
			$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
			break;

     }
       
}