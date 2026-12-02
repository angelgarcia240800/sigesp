<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_emision_chq.php");
require_once ($dirctrscb."/modelo/servicio/cfg/sigesp_srv_cfg_planctainstitucional.php");


if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) {
		
		case "comboconcepto":
    		$servicioBancos = new servicioBanco();
    		$resultado = $servicioBancos->buscarConceptosScb($objetoJson->mov);

			$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioBancos);
    		break;
		
		case "buscarcontablecta":
    		$servicioBancos = new servicioBanco();
    		echo $servicioBancos->buscarContableCta($objetoJson->codban,$objetoJson->codcta);
			unset($servicioBancos);
    	break;
		
		case "buscarvoucher":
    		$servicioBancos = new servicioBanco();
    		$codigo = $servicioBancos->buscarVoucherNuevo($datosempresa["codemp"]);
    		echo $codigo;
    		unset($servicioBancos);
    		break;
		
		case "verificar_voucher":
    		$servicioBancos = new servicioBanco();
    		echo $servicioBancos->buscarVoucheExistente($objetoJson->chevau);
			unset($servicioBancos);
    	break;
		
		case 'buscar_prog_prov':
    		$servicioBancos = new servicioBanco();
    		echo generarJsonArreglo($servicioBancos->buscarSolicitudesProgProv($objetoJson->numsol,$objetoJson->fecdes,$objetoJson->fechas));
			unset($servicioBancos);
    	break;
		
		case 'buscar_prog_ben':
    		$servicioBancos = new servicioBanco();
    		echo generarJsonArreglo($servicioBancos->buscarSolicitudesProgBen($objetoJson->numsol,$objetoJson->fecdes,$objetoJson->fechas));
			unset($servicioBancos);
    	break;  
		
		case "verificar_estatus_ciespg":
    		$servicioBancos = new servicioBanco();
    		$estciespg = $datosempresa["estciespg"];
    		echo $estciespg;
    		unset($servicioBancos);
    	break;
		
		case "verificar_estatus_ciespi":
    		$servicioBancos = new servicioBanco();
    		$estciespi = $datosempresa["estciespi"];
    		echo $estciespi;
    		unset($servicioBancos);
    	break;
		
		case "verificar_estatus_ciescg":
    		$servicioBancos = new servicioBanco();
    		$estciescg = $datosempresa["estciescg"];
    		echo $estciescg;
    		unset($servicioBancos);
    	break;
		
		case "verificar_estatus_cfch":
    		$servicioBancos = new servicioBanco();
    		$estconfi_ch = $datosempresa["confi_ch"];
    		echo $estconfi_ch;
    		unset($servicioBancos);
    	break;
		
		case "verificar_estatus_modageret":
    		$servicioBancos = new servicioBanco();
    		$modageret = $datosempresa["modageret"];
    		echo $modageret;
    		unset($servicioBancos);
    	break;
		
		case "verificar_estatus_retmil":
    		$servicioBancos = new servicioBanco();
    		$estretmil = $datosempresa["estretmil"];
    		echo $estretmil;
    		unset($servicioBancos);
    	break;
		
		case "buscar_reporte":
    		$servicioBancos = new servicioBanco();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = $objetoJson->codsis;
    		$arrevento ['evento']  = "INSERT";
    		$arrevento ['nomfisico'] = $objetoJson->nomven;
    		$arrevento ['desevetra'] = "Inserto un nuevo cheque a la configuración, asociado a la empresa ".$datosempresa["codemp"];
    		$reporte = $servicioBancos->buscarReporteCfg("SCB","REPORTE","CHEQUE_VOUCHER","sigesp_scb_rpp_voucher_pdf.php","C",$arrevento);
    		echo $reporte;
    		unset($servicioBancos);
    	break;
		
		case "catalogo_ctabanco_numpag":
    		$servicioBancos = new servicioBanco();
    		$resultado = $servicioBancos->buscarCtasBancariasPagmin($objetoJson->catcodban,$objetoJson->ctaiban2,$objetoJson->deniban2);

			$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioBancos);
    	break;
		
		case 'buscar_ordpagmin':
    		$servicioBancos = new servicioBanco();
    		echo generarJsonArreglo($servicioBancos->buscarMovNumpagmin($objetoJson->numpagmin,$objetoJson->opepagmin,$objetoJson->fecpagmin,$objetoJson->banpagmin,$objetoJson->ctapagmin));
			unset($servicioBancos);
    	break;
		
		case 'solicitudes_programadas':
    		$servicioBancos = new servicioBanco();
			$numche=$servicioBancos->buscarChequeraDoc($objetoJson->codban,$objetoJson->ctaban,$_SESSION["la_logusr"]);
			$numchequera=$servicioBancos->buscarChequera($objetoJson->codban,$objetoJson->ctaban,$_SESSION["la_logusr"]);
			$Arrsol=generarJsonArreglo($servicioBancos->buscarSolicitudesProgCheques($objetoJson->codban,$objetoJson->ctaban,$objetoJson->codigopb,$objetoJson->numpagmin,$objetoJson->codtipfon,$objetoJson->tipproben,$objetoJson->fechadhoy));
			echo $numche."|".$numchequera."|".$Arrsol;
			unset($servicioBancos);
    	break;
		
		case 'buscar_numdoc_chq':
    		$servicioBancos = new servicioBanco();
			echo generarJsonArreglo($servicioBancos->buscarNumdocCheques($objetoJson->banco,$objetoJson->cuenta));
			unset($servicioBancos);
    	break; 
		
		case "llenar_numdoc":
    		$servicioBancos = new servicioBanco();
    		$numdoc = str_pad($objetoJson->numdoc,15,"0",LEFT); 
    		echo $numdoc;
    		unset($servicioBancos);
    	break;
		
		case "comprobar_numdoc":
    		$servicioBancos = new servicioBanco();
    		echo $servicioBancos->buscarDocumentoExistente($objetoJson->numdoc,$objetoJson->codban,$objetoJson->ctaban,$objetoJson->ope);
			unset($servicioBancos);
    	break;
		
		case "emitirch":
    		$servicioBancos = new servicioBanco();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = $objetoJson->codsis;
    		$arrevento ['evento']  = "INSERT";
    		$arrevento ['nomfisico'] = $objetoJson->nomven;
    		$arrevento ['desevetra'] = "Inserto el movimiento de banco ".$objetoJson->numdoc.", asociado a la empresa ".$datosempresa["codemp"];
    		$lb_valido = $servicioBancos->emitirCheque($objetoJson->tipproben,$objetoJson->codproben,$objetoJson->codban,$objetoJson->ctaban,
													   $objetoJson->numdoc,$objetoJson->fecmov,$objetoJson->codope,$objetoJson->estmov,$objetoJson->montomov,
													   $objetoJson->monobjret,$objetoJson->monret,$objetoJson->concepto,$objetoJson->codconmov,$objetoJson->chevau,
													   $objetoJson->nomproben,$objetoJson->numordpagmin,$objetoJson->modageret,$objetoJson->estretmil,
													   $objetoJson->sc_cuenta,$objetoJson->numchequera,$objetoJson->emisionch,
													   $objetoJson->deducciones,$arrevento);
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