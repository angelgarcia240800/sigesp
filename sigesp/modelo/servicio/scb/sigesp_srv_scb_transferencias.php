<?php
$dirsrvscb = "";
$dirsrvscb = dirname(__FILE__);
$dirsrvscb = str_replace("\\","/",$dirsrvscb);
$dirsrvscb = str_replace("/modelo/servicio/scb","",$dirsrvscb); 
require_once ($dirsrvscb."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvscb."/base/librerias/php/general/sigesp_lib_formula.php");
require_once ($dirsrvscb."/modelo/servicio/scb/sigesp_srv_scb_itransferencias.php");
require_once ($dirsrvscb."/modelo/servicio/sss/sigesp_srv_sss_evento.php");
require_once ($dirsrvscb.'/modelo/servicio/scb/sigesp_srv_scb_movimientos_scb.php');



/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioTransferencia implements itransferencias {
	private $daoConciliacion;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioTransferencia() {
		$this->daoConciliacion = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
		//$this->conexionBaseDatos->debug=true;
	}
	
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function buscarDeducciones($codemp, $as_documento, $as_objret)
	{
	  	$arrDeducciones = array();
		$ls_sqlaux = "";
	//	$ldec_objret = 0;
		$ldec_montoret = 0;
		$ldec_monded = 0;
		 
		if ($ls_municipal!="0")
		{
			$ls_sqlaux = "	AND estretmun='1'";
		}
		
		if  ($ls_1x1000!="0")
		{
			if ($ls_municipal!="0")
			{
				$ls_sqlaux = $ls_sqlaux." OR estretmil='1'";
			}
			else
			{
				$ls_sqlaux = "	AND estretmil='1'";
			}
		}	

		$cadenasql = "	SELECT	sigesp_deducciones.codded, sigesp_deducciones.dended, sigesp_deducciones.formula, ".
					 "			sigesp_deducciones.islr, sigesp_deducciones.estretmun, sigesp_deducciones.iva, ".
					 "			sigesp_deducciones.monded, TRIM(sigesp_deducciones.sc_cuenta) as sc_cuenta ".
			   		 "	FROM sigesp_deducciones ".
					 " 	WHERE sigesp_deducciones.codemp='".$codemp."' ".
					 "  ".$ls_sqlaux." ".
					 "	ORDER BY codded";		
	//	echo $cadenasql;
	//	break;
		$conexionbd = ConexionBaseDatos::getInstanciaConexion();
		$resultado = $conexionbd->Execute ( $cadenasql );
		if ($resultado===false)
		{
			$mensaje .= '  ->'.$conexionbd->ErrorMsg();
		}
		else
		{
			$j=0;
			while((!$resultado->EOF))
			{
				$ls_codded = $resultado->fields["codded"];
				$ls_dended = $resultado->fields["dended"];
				$ls_formula = $resultado->fields["formula"];
				$li_status_islr = $resultado->fields["islr"];
				$li_status_iva = $resultado->fields["iva"];
				$li_status_retmun = $resultado->fields["estretmun"];
				$ldec_monded = $resultado->fields["monded"];
				$ls_cuenta = $resultado->fields["sc_cuenta"];
				if($li_status_islr==1)
				{
					$chk_islr="checked";
				}
				else
				{
				
					$chk_islr="";
				}
				
				$arrDeducciones[$j]['codded'] = $ls_codded;
				$arrDeducciones[$j]['dended'] = $ls_dended;
				$arrDeducciones[$j]['formula'] = $ls_formula;
				$arrDeducciones[$j]['islr'] = $li_status_islr;
				$arrDeducciones[$j]['iva'] = $li_status_iva;
				$arrDeducciones[$j]['estretmun'] = $li_status_retmun;
				$arrDeducciones[$j]['sc_cuenta'] = $ls_cuenta;
		//		$arrDeducciones[$j]['objret'] = number_format($as_objret,2,",",".");
		//		$arrDeducciones[$j]['montoret'] = number_format($ldec_montoret,2,",",".");
				$arrDeducciones[$j]['monded'] = $ldec_monded;
				$arrDeducciones[$j]['documento'] = $as_documento;
				$arrDeducciones[$j]['objret'] = $as_objret;
		//		print($arrDeducciones[$j]);
		//		break;
				$j++;
				$resultado->MoveNext();
			}
		}
		unset($conexionbd);
		unset($resultado);
		return $arrDeducciones;
	}
	
		/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function calcularMonto($codemp, $as_objret, $as_codded)
	{
	  	$objeva = new evalurFormula();
		$ls_sqlaux = "";
		$ldec_totret = 0;
		
		if ($ls_municipal!="0")
		{
			$ls_sqlaux = " WHERE estretmun='1'";
		}
		
		if  ($ls_1x1000!="0")
		{
			if ($ls_municipal!="0")
			{
				$ls_sqlaux = $ls_sqlaux." OR estretmil='1'";
			}
			else
			{
				$ls_sqlaux = "WHERE estretmil='1'";
			}
		}	

		$cadenasql = "	SELECT	sigesp_deducciones.codded, sigesp_deducciones.dended, sigesp_deducciones.formula, ".
					 "			sigesp_deducciones.islr, sigesp_deducciones.estretmun, sigesp_deducciones.iva, ".
					 "			sigesp_deducciones.monded, TRIM(sigesp_deducciones.sc_cuenta) as sc_cuenta ".
			   		 "	FROM sigesp_deducciones ".
					 " 	WHERE sigesp_deducciones.codemp='".$codemp."' ".
					 " 	AND sigesp_deducciones.codded='".$as_codded."' ".
				//	 "  ".$ls_sqlaux." ".
					 "	ORDER BY codded";		
		//echo $cadenasql;
		//break;
		$conexionbd = ConexionBaseDatos::getInstanciaConexion();
		$resultado = $conexionbd->Execute ( $cadenasql );
		if ($resultado===false)
		{
			$mensaje .= '  ->'.$conexionbd->ErrorMsg();
		}
		else
		{
			$ls_formula = $resultado->fields["formula"];
			$ls_codded = $resultado->fields["codded"];
			$ldec_monded = $resultado->fields["monded"];
			$li_status_islr = $resultado->fields["islr"];
			if($ls_codded == $as_codded)
			{
				$lb_bool=true;
				$ldec_montoret = $objeva->evaluar($ls_formula,$as_objret,$lb_bool);
				$ldec_montoret = number_format($ldec_montoret,2,",",".");
			//	print($ldec_montoret);
			//	print("--- SRV");
			//	break;
				if($li_status_islr==1)
				{
					$ldec_montoret = $ldec_montoret - $ldec_monded;
				//	print($ldec_montoret);
				//	break;
				}
				$ldec_totret = $ldec_totret + $ldec_montoret;
			}
			else
			{
				$ldec_montoret = 0;
			}
		//	$concat = $ldec_montoret.">>>".$ldec_totret;
		}
	//	$ldec_montoret = number_format($ldec_montoret,2,",",".");
		unset($conexionbd);
		unset($resultado);
		return  $ldec_montoret;
	}
	
	//--------------------------------------------------------------------------------------------------------------------------------------
	 /* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()*/
	public function Transferir($estmov,$numdocori,$numdocdes,$codbanori,$codbandes,$ctabanori,$ctabandes,$sc_cuentaori,
							   $sc_cuentades,$codopeori,$codopedes,$voucher,$conmov,$fecmov,$monto,$arrevento)
	{
		//////////////////////////////////////////////////////////////////////////////
		//	Function:	uf_procesar_programacion
		// Access:		public
		//	Returns:	Boolean Retorna si proceso correctamente
		//	Description:	Funcion que se encarga de guardar el movimiento bien sea 
		//						insertando o actualizando
		//////////////////////////////////////////////////////////////////////////////
		$arrCabeceraScb=array();
		$arrDetalleScg=array();
		$arrDetalleSpg=array();
		$arrDetalleSpi=array();
		$resultado = 0;
		$li_cont = 0;
		$lb_valido=true;
		
		$ls_codemp 	  = $_SESSION["la_empresa"]["codemp"];
		$monto	  = str_replace(".","",$monto);
		$monto     = str_replace(",",".",$monto);
		$fecmov		  = convertirFechaBd($fecmov);
		//$numdoc=str_pad($numdoc,15,"0",LEFT); 
		
		//Iniciar transacción
		DaoGenerico::iniciarTrans();
		$servicioEvento = new ServicioEvento();
		
		//Creación del Arreglo de Cabecera Origen
		$arrCabeceraScbOrigen["codemp"]	 = $ls_codemp;
		$arrCabeceraScbOrigen["numdoc"]	 = $numdocori;
		$arrCabeceraScbOrigen["codban"]	 = $codbanori;
		$arrCabeceraScbOrigen["ctaban"]	 = $ctabanori;
		$arrCabeceraScbOrigen["codope"]	 = $codopeori;
		$arrCabeceraScbOrigen["fecmov"]	 = $fecmov;
		$arrCabeceraScbOrigen["conmov"]	   = $conmov;
		$arrCabeceraScbOrigen["codconmov"] = '---';
		$arrCabeceraScbOrigen["cod_pro"]   = '----------';
		$arrCabeceraScbOrigen["ced_bene"]  = '----------';
		$arrCabeceraScbOrigen["nomproben"] = '----------';
		$arrCabeceraScbOrigen["monto"]	   = $monto;
		$arrCabeceraScbOrigen["monobjret"] = 0;
		$arrCabeceraScbOrigen["monret"]	   = 0;
		$arrCabeceraScbOrigen["chevau"]	   = $chevau;
		$arrCabeceraScbOrigen["estmov"]	   = $estmov;
		$arrCabeceraScbOrigen["estmovint"] = 0;
		$arrCabeceraScbOrigen["estcobing"] = 1;
		$arrCabeceraScbOrigen["estbpd"]	   = 'M';
		$arrCabeceraScbOrigen["procede"]   = 'SCBTRA';
		$arrCabeceraScbOrigen["estreglib"] = "";
		$arrCabeceraScbOrigen["tipo_destino"] = '-';
		$arrCabeceraScbOrigen["numordpagmin"] = "";
		$arrCabeceraScbOrigen["codfuefin"] = '--';
		$arrCabeceraScbOrigen["codtipfon"] = '----';
		$arrCabeceraScbOrigen["estmovcob"] = 0;
		$arrCabeceraScbOrigen["numconint"] = "";
		$arrCabeceraScbOrigen["tranoreglib"]  = 0;
		$arrCabeceraScbOrigen["numchequera"]  = "";
		$arrCabeceraScbOrigen["tiptrans"]  = 1;
		$arrCabeceraScbOrigen["docdestrans"]  = $numdocdes;
		//Creación del Arreglo de Cabecera
		
		//Creación del Arreglo de Cabecera Destino
		$arrCabeceraScbDestino["codemp"]	 = $ls_codemp;
		$arrCabeceraScbDestino["numdoc"]	 = $numdocdes;
		$arrCabeceraScbDestino["codban"]	 = $codbandes;
		$arrCabeceraScbDestino["ctaban"]	 = $ctabandes;
		$arrCabeceraScbDestino["codope"]	 = $codopedes;
		$arrCabeceraScbDestino["fecmov"]	 = $fecmov;
		$arrCabeceraScbDestino["conmov"]	   = $conmov;
		$arrCabeceraScbDestino["codconmov"] = '---';
		$arrCabeceraScbDestino["cod_pro"]   = '----------';
		$arrCabeceraScbDestino["ced_bene"]  = '----------';
		$arrCabeceraScbDestino["nomproben"] = '----------';
		$arrCabeceraScbDestino["monto"]	   = $monto;
		$arrCabeceraScbDestino["monobjret"] = 0;
		$arrCabeceraScbDestino["monret"]	   = 0;
		$arrCabeceraScbDestino["chevau"]	   = $chevau;
		$arrCabeceraScbDestino["estmov"]	   = 'L';
		$arrCabeceraScbDestino["estmovint"] = 0;
		$arrCabeceraScbDestino["estcobing"] = 1;
		$arrCabeceraScbDestino["estbpd"]	   = 'M';
		$arrCabeceraScbDestino["procede"]   = 'SCBTRA';
		$arrCabeceraScbDestino["estreglib"] = "";
		$arrCabeceraScbDestino["tipo_destino"] = '-';
		$arrCabeceraScbDestino["numordpagmin"] = "";
		$arrCabeceraScbDestino["codfuefin"] = '--';
		$arrCabeceraScbDestino["codtipfon"] = '----';
		$arrCabeceraScbDestino["estmovcob"] = 0;
		$arrCabeceraScbDestino["numconint"] = "";
		$arrCabeceraScbDestino["tranoreglib"]  = 0;
		$arrCabeceraScbDestino["numchequera"]  = "";
		$arrCabeceraScbDestino["tiptrans"]  = 1;
		$arrCabeceraScbDestino["docdestrans"]  = '---------------';
		//Creación del Arreglo de Cabecera
		$li_cont_dtscg=0;
		if ($lb_valido==true)
		{
				$arrDetalleScg["scg_cuenta"][$li_cont_dtscg]	= $sc_cuentaori;
				$arrDetalleScg["procede_doc"][$li_cont_dtscg] 	= 'SCBTRA';
				$arrDetalleScg["desmov"][$li_cont_dtscg]	 	= $conmov;
				$arrDetalleScg["documento"][$li_cont_dtscg]	 	= $numdocori;
				$arrDetalleScg["debhab"][$li_cont_dtscg]	 	= 'H';
				$arrDetalleScg["monto"][$li_cont_dtscg]	 	    = $monto;
				$arrDetalleScg["monobjret"][$li_cont_dtscg]	 	= $monto;
				$arrDetalleScg["codded"][$li_cont_dtscg]	 	= '00000';
				$li_cont_dtscg++;
				if($li_cont_dtscg!=0)
				{
					$arrDetalleScg["scg_cuenta"][$li_cont_dtscg]	= $sc_cuentades;
					$arrDetalleScg["procede_doc"][$li_cont_dtscg] 	= 'SCBTRA';
					$arrDetalleScg["desmov"][$li_cont_dtscg]	 	= $conmov;
					$arrDetalleScg["documento"][$li_cont_dtscg]	 	= $numdocdes;
					$arrDetalleScg["debhab"][$li_cont_dtscg]	 	= 'D';
					$arrDetalleScg["monto"][$li_cont_dtscg]	 	    = $monto;
					$arrDetalleScg["monobjret"][$li_cont_dtscg]	 	= $monto;
					$arrDetalleScg["codded"][$li_cont_dtscg]	 	= '00000';
				}
		}
		if ($lb_valido)
		{
			// Llamado al Servicio de Movimientos Bancarios
			$servicioBancario = new ServicioMovimientoScb();
			$lb_valido = $servicioBancario->GuardarAutomatico($arrCabeceraScbOrigen,$arrDetalleScg,$arrDetalleSpg,$arrDetalleSpi,$arrevento);
			$this->mensaje.= $servicioBancario->mensaje;
			if ($lb_valido)
			{
				$arrDetalleScg=array();
				$arrDetalleSpg=array();
				$arrDetalleSpi=array();
				$lb_valido = $servicioBancario->GuardarAutomatico($arrCabeceraScbDestino,$arrDetalleScg,$arrDetalleSpg,$arrDetalleSpi,$arrevento);
				$this->mensaje.= $servicioBancario->mensaje;
			}
			// Llamado al Servicio de Movimientos Bancarios
		}

		if (DaoGenerico::completarTrans($lb_valido)) 
		{
			$resultado = 1;
			$servicioEvento->tipoevento=true;
			$servicioEvento->incluirEvento();
			$lb_valido=true; 		
		}
		else
		{
			$arrevento ['desevetra'] = $this->mensaje;
			$servicioEvento->tipoevento=false;
			$servicioEvento->desevetra=$arrevento['desevetra'];
			$servicioEvento->incluirEvento();
			$lb_valido=false;
		}  
		//liberando variables y retornando el resultado de la operacion
		//unset($this->daoEmisionChq);	
		return $lb_valido;
	}

}
?>