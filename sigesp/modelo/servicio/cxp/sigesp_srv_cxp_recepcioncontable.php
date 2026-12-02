<?php
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv.'/modelo/servicio/cxp/sigesp_srv_cxp_irecepcioncontable.php');
require_once ($dirsrv.'/modelo/servicio/sss/sigesp_srv_sss_evento.php');

class ServicioRecepcionDocumento implements IRecepcionDocumento 
{

	public  $mensaje; 
	public  $valido; 
	public  $conexionBaseDatos;
	public  $servicioComprobante;
		
	public function ServicioRecepcionDocumento() 
	{
		$this->mensaje = '';
		$this->valido = true;
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();	
		$this->confiva = $_SESSION['la_empresa']['confiva'];	
	}
	
	public function buscarTipoDocumento($codemp)
	{
		$estope= "(CASE estpre WHEN '1'         ".
   				"			THEN                ".
                "      		    'C' ".
     			"			   WHEN '2'         ".
   				"			THEN                ".
     			"				'P'    ".
     			"			   WHEN '3'         ".
   				"			THEN                ".
     			"				'N'             ".
				"			   WHEN '4'         ".
   				"			THEN                ".
     			"				'S'             ".
   				"			END)";
		$cadenaCodigo = $this->conexionBaseDatos->Concat('codtipdoc',$estope,'estpre','estcon');
		$cadenasql="SELECT $cadenaCodigo as codtipdoc, dentipdoc ".
				   "FROM cxp_documento WHERE codemp='".$codemp."' ".
				   "ORDER BY codtipdoc ";
		$data = $this->conexionBaseDatos->Execute ( $cadenasql );
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;
	}
	
	public function buscarClasificacionConcepto($codemp)
	{
		$cadenasql="SELECT codcla, dencla ".
				   "FROM cxp_clasificador_rd WHERE codemp='".$codemp."' ".
				   "ORDER BY codcla ";
		$data = $this->conexionBaseDatos->Execute ( $cadenasql );
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;
	}
	
	public function  montoConsumido($numordpagmin,$codtipfon)
   	{
		$totmoncon = 0;//Sumatoria de los Consumos de Movimientos asociados a la Orden de Pago Ministerio.
		$moncon = 0;
		$cadena1 = $this->conexionBaseDatos->Concat('cxp_rd.codemp','cxp_rd.numrecdoc','cxp_rd.codtipdoc','cxp_rd.cod_pro','cxp_rd.ced_bene');
		$aux_where=" AND $cadena1 NOT IN (SELECT $cadena1 ".
				   "	   FROM cxp_rd,cxp_dt_solicitudes,cxp_sol_banco".
				   "	  WHERE cxp_rd.codemp=cxp_dt_solicitudes.codemp".
				   "		AND cxp_rd.numrecdoc=cxp_dt_solicitudes.numrecdoc".
				   "		AND cxp_rd.codtipdoc=cxp_dt_solicitudes.codtipdoc".
				   "		AND cxp_rd.cod_pro=cxp_dt_solicitudes.cod_pro".
				   "		AND cxp_rd.ced_bene=cxp_dt_solicitudes.ced_bene".
				   "		AND cxp_dt_solicitudes.codemp=cxp_sol_banco.codemp".
				   "		AND cxp_dt_solicitudes.numsol=cxp_sol_banco.numsol) ";
		$cadenasql="SELECT SUM(monto) as moncon ".
				   "FROM scb_movbco ".
				   "WHERE numordpagmin<>'-'".
				   "  AND numordpagmin<>''".
				   "  AND numordpagmin = '".$numordpagmin."'".
				   "  AND codtipfon = '".$codtipfon."'".
				   "  AND (codope='CH' OR codope='ND') ".
				   "GROUP BY numordpagmin,codtipfon ".
				   "UNION ".
				   "SELECT SUM(montotdoc) as moncon ".
				   "FROM cxp_rd ".
				   "WHERE numordpagmin = '".$numordpagmin."'".
				   "  AND codtipfon='".$codtipfon."'".
				   "  $aux_where ".
				   "GROUP BY numordpagmin";
   		$data = $this->conexionBaseDatos->Execute($cadenasql);
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		else
		{
			while(!$data->EOF)
			{
				$moncon = $data->fields["moncon"];
				$totmoncon += $moncon;
				$data->MoveNext();
			}
		}
	  	return $totmoncon;
	}// end function montoConsumido
	
	public function buscarOrdPagMin($codemp,$numordpagmin)
	{
		$arreglo = array();
		$arrDet = array();
		$cadenasql="SELECT scb_movbco.numordpagmin,scb_movbco.codban,scb_movbco.ctaban,scb_banco.nomban, ".
		           "       scb_ctabanco.dencta,scb_tipofondo.porrepfon,scb_movbco.fecmov,scb_tipocuenta.codtipcta, ".
		           "       scb_tipocuenta.nomtipcta,trim(scb_ctabanco.sc_cuenta) as sc_cuenta,scb_movbco.monto, ".
		           "       scb_movbco.codtipfon,scb_tipofondo.dentipfon ".
		           "FROM scb_movbco, scb_banco, scb_ctabanco, scb_tipocuenta, scb_tipofondo ".
				   "WHERE scb_movbco.codemp = '".$codemp."' ".
				   "  AND trim(scb_movbco.numordpagmin) <>'' ".
				   "  AND trim(scb_movbco.numordpagmin) <>'-' ".
				   "  AND (scb_movbco.codope = 'DP' OR scb_movbco.codope = 'NC') ".		
				   "  AND scb_movbco.codtipfon<>'----' ".
				   "  AND scb_movbco.numordpagmin like '%".$numordpagmin."%' ".
				   "  AND scb_movbco.codemp = scb_banco.codemp ".
				   "  AND scb_movbco.codban = scb_banco.codban	".				
				   "  AND scb_movbco.codemp = scb_ctabanco.codemp ".
				   "  AND scb_movbco.codban = scb_ctabanco.codban ".
				   "  AND scb_movbco.ctaban = scb_ctabanco.ctaban ".
				   "  AND scb_ctabanco.codtipcta=scb_tipocuenta.codtipcta ".
				   "  AND scb_movbco.codemp=scb_tipofondo.codemp ".
				   "  AND scb_movbco.codtipfon=scb_tipofondo.codtipfon ".
				   "ORDER BY scb_movbco.numordpagmin, scb_movbco.fecmov ASC ";
		$data = $this->conexionBaseDatos->Execute ( $cadenasql );
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		else{
			$arrDet = object_to_array($data);
			$total = count($arrDet);
			for($j=0; $j<$total; $j++){
				$codban = $arrDet[$j]["codban"];
				$ctaban = $arrDet[$j]["ctaban"];
				$scgcta = $arrDet[$j]["sc_cuenta"];					
				$nomban = $arrDet[$j]["nomban"];
				$fecmov = $arrDet[$j]["fecmov"];
				$denctaban = $arrDet[$j]["dencta"];
				$codtipcta = $arrDet[$j]["codtipcta"];
				$dentipcta = $arrDet[$j]["nomtipcta"];					 
				$numordpagmin = $arrDet[$j]["numordpagmin"];
				$monordpagmin = $arrDet[$j]["monto"];//Monto Total de la Orden de Pago Ministerio.
				$codtipfon = $arrDet[$j]["codtipfon"];
				$dentipfon = $arrDet[$j]["dentipfon"];
				$porrepfon = $arrDet[$j]["porrepfon"];//Porcentaje de Reposición.
				$totmoncon = $this->montoConsumido($numordpagmin,$codtipfon);//Monto Consumido del Monto Original.
				$totporcon = (($totmoncon*100)/$monordpagmin);//Porcentaje Consumido.
				$totmondis = (($monordpagmin*($porrepfon/100))-$totmoncon);
				$totporcon = number_format($totporcon,2,'.','');
				$monmaxmov = 0;
				$monmaxmov = ($monordpagmin-$totmoncon);
				$arreglo["numordpagmin"][$j] = $numordpagmin;
				$arreglo["nomban"][$j] = $nomban;
				$arreglo["ctaban"][$j] = $ctaban;
				$arreglo["monto"][$j] = $monordpagmin;
				$arreglo["porrepfon"][$j] = $porrepfon;
				$arreglo["consumido"][$j] = $totporcon;
				$arreglo["disponible"][$j] = $totmondis;
			}
		}
		return $arreglo;
	}
	
	public function buscarCargos($codemp,$confiva,$montosub)
	{
		$arreglo = array();
		$arrDet = array();
		$monto = "0,00";
		if($confiva=="C")
		{
			$cadenasql = "SELECT sigesp_cargos.codcar, sigesp_cargos.dencar, sigesp_cargos.spg_cuenta,  ".
					   "         sigesp_cargos.formula, sigesp_cargos.porcar, '' as codestpro, '' as sc_cuenta, '' as estcla,'".$montosub."' as monbasimp,'".$monto."' as monimp, '".$monto."' as monaju  ".
					   "  FROM sigesp_cargos, scg_cuentas  ".
					   "  WHERE sigesp_cargos.codemp='".$codemp."'  ".
					   "    AND sigesp_cargos.codemp=scg_cuentas.codemp  ".
					   "    AND trim(sigesp_cargos.spg_cuenta)=trim(scg_cuentas.sc_cuenta)  ".
					   "  ORDER BY sigesp_cargos.codcar";
		}
		else
		{
		    $cadenasql="SELECT sigesp_cargos.codcar,sigesp_cargos.dencar,sigesp_cargos.codestpro,sigesp_cargos.spg_cuenta,".
				     "         sigesp_cargos.formula,spg_cuentas.sc_cuenta,spg_cuentas.estcla,sigesp_cargos.porcar,'".$montosub."' as monbasimp,'".$monto."' as monimp, '".$monto."' as monaju ".
				     "  FROM sigesp_cargos, spg_cuentas".
				     "  WHERE sigesp_cargos.codemp='".$codemp."'".
				     "    AND sigesp_cargos.codemp=spg_cuentas.codemp ".
				     "    AND substr(sigesp_cargos.codestpro,1,25) = spg_cuentas.codestpro1 ".
				     "    AND substr(sigesp_cargos.codestpro,26,25) = spg_cuentas.codestpro2 ".
				     "    AND substr(sigesp_cargos.codestpro,51,25) = spg_cuentas.codestpro3 ".
				     "    AND substr(sigesp_cargos.codestpro,76,25) = spg_cuentas.codestpro4 ".
				     "    AND substr(sigesp_cargos.codestpro,101,25) = spg_cuentas.codestpro5 ".
				     "    AND trim(sigesp_cargos.spg_cuenta)=trim(spg_cuentas.spg_cuenta) ".
					 "    AND sigesp_cargos.estcla=spg_cuentas.estcla ".
				     "  ORDER BY sigesp_cargos.codcar";
		}
		$data = $this->conexionBaseDatos->Execute ( $cadenasql );
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;
	}
	
	public function buscarDeducciones($codemp,$confiva,$codproben)
	{
		if($dedconproben=="1")
		{
			$disabled="true";
			switch ($tipdes)
			{
				case "P";
					$deduccion="  INNER JOIN rpc_deduxprov ".
								  "    ON rpc_deduxprov.cod_pro = '".$codproben."' ".
								  "   AND sigesp_deducciones.codemp = rpc_deduxprov.codemp ".
								  "   AND sigesp_deducciones.codded = rpc_deduxprov.codded ";
				break;
				case "B":
					$deduccion="  INNER JOIN rpc_deduxbene ".
								  "    ON rpc_deduxbene.ced_bene = '".$codproben."' ".
								  "   AND sigesp_deducciones.codemp = rpc_deduxbene.codemp ".
								  "   AND sigesp_deducciones.codded = rpc_deduxbene.codded ";
				break;
			}
		}
		if($modageret=='C')
		{
			$aux="";
			$aux2=" OR estretmun=1 OR estretmil='1' "	;		
		}
		else
		{
			$aux=" WHERE estretmun<>1  OR estretmil='1' ";
			$aux2="";		
		}
		if($estretmil=='C')
		{
			$aux="";
			$aux2="  OR estretmil='1' "	;		
		}
		if($tipo=='CMPRETIVA') 
		{
		    $aux = " WHERE iva=1 AND estretmun=0 AND islr=0 AND estretmil='0'";
		}
		elseif($tipo=='CMPRETMUN')
		{
		    $aux = " WHERE estretmun=1 AND iva=0 AND islr=0  AND estretmil='0'";
		}
		elseif($tipo=='CMPRETAPO')
		{
		   $aux = " WHERE estretmun=0 AND iva=0 AND islr=0 AND retaposol=1  AND estretmil='0'";
		}
		elseif($tipo=='CMPRETMIL')
		{
		   $aux = " WHERE estretmun=0 AND iva=0 AND islr=0 AND retaposol=0 AND estretmil='1'";
		}
		elseif($tipo=='ISLR')
		{
		   $aux = " WHERE estretmun=0 AND iva=0 AND islr=1 AND retaposol=0 AND estretmil='0'";
		}
		if(($contable=="1")&&(($presupuestario=="3")||($presupuestario=="4")))
		{
			$cadenasql="SELECT sigesp_deducciones.codded,dended,formula,porded,monded,sc_cuenta,islr,iva,estretmun,retaposol,estretmil ".
					"  FROM sigesp_deducciones ".
					$deduccion.
					" WHERE islr=1 ".
					$aux2."  ".
					" ORDER BY codded ASC ";
		}
		else
		{
			$cadenasql="SELECT sigesp_deducciones.codded,dended,formula,porded,monded,sc_cuenta,islr,iva,estretmun,retaposol,estretmil ".
					"  FROM sigesp_deducciones ".
					$deduccion.
					$aux.							   
					" ORDER BY codded ASC ";
		}
	}
	
	public function buscarRecepciones($codemp,$numsol,$fecregdes,$fecreghas,$tipo,$proben,$tipooperacion,
	                                  $repcon,$catalogo,$numordpagmin,$codtipfon,$repcajchi) 
	{
		$cadena_filtro=""; 
		$cadenasql="";
		$criterio="";
//		//FILTRO POR ESTRUCTURA CASO BAER 
//		$ls_filtroest="";
//		$ls_filtrofrom="";
//		if($_SESSION["la_empresa"]["estfilpremod"]=='1' && $repcon=='0') {
//			$estconcat = $this->conexionBaseDatos->Concat('cxp_rd_spg.codestpro','cxp_rd_spg.estcla');
//			$filtroest = " AND {$estconcat} IN (SELECT codintper FROM sss_permisos_internos 
//			                   							WHERE sss_permisos_internos.codemp='{$codemp}' 
//			                     						  AND codsis='SPG' AND codusu='{$_SESSION["la_logusr"]}' AND enabled=1) ".
//							" AND cxp_rd_spg.codemp = cxp_rd.codemp ".
//							" AND cxp_rd_spg.numrecdoc = cxp_rd.numrecdoc ".
//							" AND cxp_rd_spg.codtipdoc = cxp_rd.codtipdoc ".
//							" AND cxp_rd_spg.ced_bene = cxp_rd.ced_bene ".
//							" AND cxp_rd_spg.cod_pro = cxp_rd.cod_pro ";
//			$filtrofrom = ",cxp_rd_spg ";
//		}
//		//FILTRO POR ESTRUCTURA CASO BAER
		//FILTRAR REPCIONES CONTABLES
		if (!empty($fecregdes) && !empty($fecreghas)){
			$fecregdes = convertirFechaBd($fecregdes);
			$fecreghas = convertirFechaBd($fecreghas);
		}
		if($repcon=='1') {
			$filtrofrom = ",cxp_documento ";
			$filtroest = " AND cxp_rd.codtipdoc = cxp_documento.codtipdoc AND cxp_documento.estcon=1 AND cxp_documento.estpre=4 ";	
		}
		//FILTRAR REPCIONES CONTABLES
		$cadena = $this->conexionBaseDatos->Concat('nombene',"' '",'apebene');
		if(!empty($tipo)){
			if($tipo=="B")
			{
				$cadena_filtro= $cadena_filtro." AND cxp_rd.ced_bene LIKE '".$proben."' ";
			}
			else
			{
				$cadena_filtro= $cadena_filtro." AND cxp_rd.cod_pro LIKE'".$proben."' ";
			}
		}
		if($catalogo=='Aprobacion'){
			$cadena_filtro = $cadena_filtro."   AND cxp_rd.estprodoc='R'".
			                                "   AND cxp_rd.estaprord='".$tipooperacion."'  ";
		}
		if($catalogo=='Anulacion'){
			$cadena_filtro = $cadena_filtro."   AND (cxp_rd.estprodoc='R' OR cxp_rd.estprodoc='E')".
				"   AND cxp_rd.procede<> 'SCVSOV'".
				"   AND cxp_rd.numrecdoc IN (SELECT cxp_dt_solicitudes.numrecdoc ".
				"						       FROM cxp_solicitudes,cxp_dt_solicitudes".
				"						      WHERE cxp_dt_solicitudes.numrecdoc like '%".$numrecdoc."%'".
				"								AND cxp_dt_solicitudes.codemp=cxp_solicitudes.codemp".
				"								AND cxp_dt_solicitudes.numsol=cxp_solicitudes.numsol".
				"								AND (cxp_solicitudes.estprosol='A' OR cxp_solicitudes.estprosol='N'))".
				"   AND cxp_rd.numrecdoc NOT IN (SELECT cxp_sol_dc.numrecdoc ".
				"						           FROM cxp_sol_dc ".
				"						          WHERE cxp_sol_dc.codemp = cxp_rd.codemp".
				"						            AND cxp_sol_dc.numrecdoc = cxp_rd.numrecdoc".
				"						            AND cxp_sol_dc.codtipdoc = cxp_rd.codtipdoc".
				"						            AND cxp_sol_dc.ced_bene = cxp_rd.ced_bene".
				"						            AND cxp_sol_dc.cod_pro = cxp_rd.cod_pro)";
		}
		if($catalogo=='SolicitudPago'){
			if ($repcajchi==1)
			{
				if(($numordpagmin!="")&&($codtipfon!="")&&($numordpagmin!="-")&&($codtipfon!="----"))
				{
					$criterio=$criterio."AND cxp_rd.numordpagmin='".$numordpagmin."' AND cxp_rd.codtipfon='".$codtipfon."' AND cxp_rd.repcajchi='".$repcajchi."'";
				}
				else
				{
					$criterio=$criterio."AND cxp_rd.estprodoc<> 'E' AND cxp_rd.estprodoc<> 'C' AND cxp_rd.repcajchi='".$repcajchi."'";
				}
			}
			else
			{
				if(($numordpagmin!="")&&($codtipfon!="")&&($numordpagmin!="-")&&($codtipfon!="----"))
				{
					$criterio=$criterio."AND cxp_rd.numordpagmin='".$numordpagmin."' AND cxp_rd.codtipfon='".$codtipfon."' AND cxp_rd.repcajchi='0' ";
				}
				else
				{
					$criterio=$criterio."AND cxp_rd.repcajchi='".$repcajchi."'";
				}
			}
		}
		$cadenasql="SELECT DISTINCT cxp_rd.*,".
				"       (CASE WHEN cxp_rd.tipproben='B' THEN (SELECT ".$cadena." ".
				"                                               FROM rpc_beneficiario".
				"                                              WHERE cxp_rd.codemp=rpc_beneficiario.codemp".
				"                                                AND cxp_rd.ced_bene=rpc_beneficiario.ced_bene)".
				"             WHEN cxp_rd.tipproben='P' THEN (SELECT nompro".
				"                                               FROM rpc_proveedor".
				"                                              WHERE cxp_rd.codemp=rpc_proveedor.codemp".
				"                                                AND cxp_rd.cod_pro=rpc_proveedor.cod_pro)".
				"                                       ELSE 'NINGUNO'".
				"         END) AS nombre,".
				"       (CASE WHEN cxp_rd.tipproben='B' THEN (SELECT rifben ".
				"                                               FROM rpc_beneficiario".
				"                                              WHERE cxp_rd.codemp=rpc_beneficiario.codemp".
				"                                                AND cxp_rd.ced_bene=rpc_beneficiario.ced_bene)".
				"             WHEN cxp_rd.tipproben='P' THEN (SELECT rifpro".
				"                                               FROM rpc_proveedor".
				"                                              WHERE cxp_rd.codemp=rpc_proveedor.codemp".
				"                                                AND cxp_rd.cod_pro=rpc_proveedor.cod_pro)".
				"                                       ELSE 'NINGUNO'".
				"         END) AS rif,".
				"		(SELECT count(cxp_rd_spg.numrecdoc) ".
				"		   FROM cxp_rd_spg ".
				"		  WHERE cxp_rd.codemp=cxp_rd_spg.codemp ".
				"			AND cxp_rd.numrecdoc=cxp_rd_spg.numrecdoc ".
				"			AND cxp_rd.codtipdoc=cxp_rd_spg.codtipdoc ".
				"			AND cxp_rd.cod_pro=cxp_rd_spg.cod_pro".
				"			AND cxp_rd.ced_bene=cxp_rd_spg.ced_bene) as rowspg,".
				"		(SELECT count(cxp_rd_scg.numrecdoc) ".
				"		   FROM cxp_rd_scg ".
				"		  WHERE cxp_rd.codemp=cxp_rd_scg.codemp ".
				"			AND cxp_rd.numrecdoc=cxp_rd_scg.numrecdoc ".
				"			AND cxp_rd.codtipdoc=cxp_rd_scg.codtipdoc ".
				"			AND cxp_rd.cod_pro=cxp_rd_scg.cod_pro".
				"			AND cxp_rd.ced_bene=cxp_rd_scg.ced_bene) as rowscg, ".
				"		(SELECT estpre ".
				"		   FROM cxp_documento ".
				"		  WHERE cxp_documento.codemp=cxp_rd.codemp ".
				"			AND cxp_documento.codtipdoc=cxp_rd.codtipdoc) as estpre, ".
				"		(SELECT estcon ".
				"		   FROM cxp_documento ".
				"		  WHERE cxp_documento.codemp=cxp_rd.codemp ".
				"			AND cxp_documento.codtipdoc=cxp_rd.codtipdoc) as estcon,  ".
				"		(SELECT dentipdoc ".
				"		   FROM cxp_documento ".
				"		  WHERE cxp_documento.codemp=cxp_rd.codemp ".
				"			AND cxp_documento.codtipdoc=cxp_rd.codtipdoc) as dentipdoc  ".
				"  FROM cxp_rd ".$filtrofrom.
				" WHERE cxp_rd.codemp = '".$codemp."'".
				"   AND cxp_rd.numrecdoc LIKE '%".$numsol."%' ".
				"   AND cxp_rd.fecregdoc >= '".$fecregdes."' ".
				"   AND cxp_rd.fecregdoc <= '".$fecreghas."' ".$cadena_filtro.$filtroest.$criterio.
				" ORDER BY cxp_rd.numrecdoc ";
		$data = $this->conexionBaseDatos->Execute($cadenasql);
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;
	}
	
	public function buscar_cuentas_presupuestarias($codemp,$numrecdoc,$codtipdoc,$cedbene,$codpro)
	{
		$cadena = $this->conexionBaseDatos->Concat('cxp_rd_cargos.codestpro1','cxp_rd_cargos.codestpro2','cxp_rd_cargos.codestpro3','cxp_rd_cargos.codestpro4','cxp_rd_cargos.codestpro5');
		$cadena_sql="SELECT cxp_rd_spg.numdoccom, cxp_rd_spg.codestpro, cxp_rd_spg.spg_cuenta, cxp_rd_spg.monto AS monto, spg_cuentas.sc_cuenta, ".
				"		    cxp_rd_spg.procede_doc, cxp_rd_spg.codfuefin, cxp_rd_spg.estcla, '' AS cargo ".
				" FROM cxp_rd_spg, spg_cuentas ".
				" WHERE cxp_rd_spg.codemp = '".$codemp."'".
				"	AND trim(cxp_rd_spg.numrecdoc) = '".trim($numrecdoc)."'".
				"	AND cxp_rd_spg.codtipdoc = '".$codtipdoc."'".
				"	AND trim(cxp_rd_spg.ced_bene) = '".trim($cedbene)."'".
				"	AND trim(cxp_rd_spg.cod_pro) = '".$codpro."'".
				"   AND cxp_rd_spg.codemp = spg_cuentas.codemp ".
				"   AND substr(cxp_rd_spg.codestpro,1,25) = spg_cuentas.codestpro1 ".
				"   AND substr(cxp_rd_spg.codestpro,26,25) = spg_cuentas.codestpro2 ".
				"   AND substr(cxp_rd_spg.codestpro,51,25) = spg_cuentas.codestpro3 ".
				"   AND substr(cxp_rd_spg.codestpro,76,25) = spg_cuentas.codestpro4 ".
				"   AND substr(cxp_rd_spg.codestpro,101,25) = spg_cuentas.codestpro5 ".
				"   AND cxp_rd_spg.estcla = spg_cuentas.estcla ".
				"   AND trim(cxp_rd_spg.spg_cuenta) = trim(spg_cuentas.spg_cuenta) ".
				" UNION ".
				"SELECT cxp_rd_cargos.numdoccom,  ".$cadena." AS codestpro,".
				"       cxp_rd_cargos.spg_cuenta, -cxp_rd_cargos.monret AS monto, spg_cuentas.sc_cuenta, ".
				"		cxp_rd_cargos.procede_doc,".
				"      (SELECT cxp_rd_spg.codfuefin FROM cxp_rd_spg".
				" 		 WHERE cxp_rd_spg.codemp=cxp_rd_cargos.codemp AND cxp_rd_spg.numrecdoc=cxp_rd_cargos.numrecdoc".
				"          AND cxp_rd_spg.codtipdoc=cxp_rd_cargos.codtipdoc AND cxp_rd_spg.cod_pro=cxp_rd_cargos.cod_pro".
				"          AND cxp_rd_spg.ced_bene=cxp_rd_cargos.ced_bene AND cxp_rd_spg.spg_cuenta=cxp_rd_cargos.spg_cuenta".
				"		   AND substr(cxp_rd_spg.codestpro,1,25) = cxp_rd_cargos.codestpro1  AND substr(cxp_rd_spg.codestpro,26,25) = cxp_rd_cargos.codestpro2 ".
				" 		   AND substr(cxp_rd_spg.codestpro,51,25) = cxp_rd_cargos.codestpro3  AND substr(cxp_rd_spg.codestpro,76,25) = cxp_rd_cargos.codestpro4 ".
				"   AND substr(cxp_rd_spg.codestpro,101,25) = cxp_rd_cargos.codestpro5 AND cxp_rd_spg.estcla = cxp_rd_cargos.estcla) AS codfuefin,".
				"       cxp_rd_cargos.estcla,  '' AS cargo".
				"  FROM cxp_rd_cargos, spg_cuentas ".
				" WHERE cxp_rd_cargos.codemp = '".$codemp."'".
				"	AND trim(cxp_rd_cargos.numrecdoc) = '".trim($numrecdoc)."'".
				"	AND cxp_rd_cargos.codtipdoc = '".$codtipdoc."'".
				"	AND trim(cxp_rd_cargos.ced_bene) = '".trim($cedbene)."'".
				"	AND trim(cxp_rd_cargos.cod_pro) = '".$codpro."'".
				"   AND cxp_rd_cargos.codemp = spg_cuentas.codemp ".
				"   AND cxp_rd_cargos.codestpro1 = spg_cuentas.codestpro1 ".
				"   AND cxp_rd_cargos.codestpro2 = spg_cuentas.codestpro2 ".
				"   AND cxp_rd_cargos.codestpro3 = spg_cuentas.codestpro3 ".
				"   AND cxp_rd_cargos.codestpro4 = spg_cuentas.codestpro4 ".
				"   AND cxp_rd_cargos.codestpro5 = spg_cuentas.codestpro5 ".
				"   AND cxp_rd_cargos.estcla = spg_cuentas.estcla ".
				"   AND trim(cxp_rd_cargos.spg_cuenta) = trim(spg_cuentas.spg_cuenta) ".
				" ORDER BY numdoccom ";	
		$data = $this->conexionBaseDatos->Execute($cadena_sql);
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;
	}
	
	public function buscar_cuentas_contables($codemp,$numrecdoc,$codtipdoc,$cedbene,$codpro)
	{
		$cadena_sql="SELECT numdoccom, debhab, sc_cuenta, estasicon AS estatus, monto, procede_doc ".
				"  FROM cxp_rd_scg ".
				" WHERE codemp = '".$codemp."'".
				"	AND trim(numrecdoc) = '".trim($numrecdoc)."'".
				"	AND codtipdoc = '".$codtipdoc."'".
				"	AND trim(ced_bene) = '".trim($cedbene)."'".
				"	AND trim(cod_pro) = '".$codpro."'".
				" ORDER BY numdoccom, debhab ";	
		$data = $this->conexionBaseDatos->Execute($cadena_sql);
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;
	}
	
	public function buscar_dt_cargos($codemp,$numrecdoc,$codtipdoc,$cedbene,$codpro)
	{
		$cadena_sql="";
		if ($_SESSION["la_empresa"]["confiva"]=='P')
		{
			$cadena_sql= "SELECT cxp_rd_cargos.codcar, cxp_rd_cargos.numdoccom, cxp_rd_cargos.monobjret, cxp_rd_cargos.monret, ".
					  "		cxp_rd_cargos.codestpro1, cxp_rd_cargos.codestpro2, cxp_rd_cargos.codestpro3, cxp_rd_cargos.codestpro4, ".
				  	  "		cxp_rd_cargos.codestpro5, cxp_rd_cargos.spg_cuenta, cxp_rd_cargos.porcar, cxp_rd_cargos.formula, ".
					  "		cxp_rd_cargos.procede_doc, trim(spg_cuentas.sc_cuenta) as sc_cuenta, cxp_rd_cargos.estcla, cxp_rd_cargos.codfuefin ".
					  " FROM cxp_rd_cargos, spg_cuentas ".
					  " WHERE cxp_rd_cargos.codemp = '".$codemp."'".
					  "	  AND trim(cxp_rd_cargos.numrecdoc) = '".trim($numrecdoc)."'".
					  "	  AND cxp_rd_cargos.codtipdoc = '".$codtipdoc."'".
				  	  "	  AND trim(cxp_rd_cargos.ced_bene) = '".trim($cedbene)."'".
					  "   AND trim(cxp_rd_cargos.cod_pro) = '".$codpro."'".
					  "   AND cxp_rd_cargos.codemp = spg_cuentas.codemp ".
					  "   AND trim(cxp_rd_cargos.spg_cuenta) = trim(spg_cuentas.spg_cuenta) ".
				  	  "	  AND cxp_rd_cargos.codestpro1 = spg_cuentas.codestpro1 ".
					  "	  AND cxp_rd_cargos.codestpro2 = spg_cuentas.codestpro2 ".
					  "	  AND cxp_rd_cargos.codestpro3 = spg_cuentas.codestpro3 ".
					  "	  AND cxp_rd_cargos.codestpro4 = spg_cuentas.codestpro4 ".
					  "	  AND cxp_rd_cargos.codestpro5 = spg_cuentas.codestpro5 ".
					  "	  AND cxp_rd_cargos.estcla = spg_cuentas.estcla ".
					  " ORDER BY numdoccom ";	
		}
		else if($_SESSION["la_empresa"]["confiva"]=='C')
		{
			$cadena_sql = "SELECT cxp_rd_cargos.codcar, cxp_rd_cargos.numdoccom, cxp_rd_cargos.monobjret, cxp_rd_cargos.monret, cxp_rd_cargos.codestpro1, ".
						"	   cxp_rd_cargos.codestpro2, cxp_rd_cargos.codestpro3, cxp_rd_cargos.codestpro4, cxp_rd_cargos.codestpro5, cxp_rd_cargos.spg_cuenta, ".
						"	   cxp_rd_cargos.porcar, cxp_rd_cargos.formula, cxp_rd_cargos.procede_doc, cxp_rd_cargos.estcla, trim(scg_cuentas.sc_cuenta) as sc_cuenta , cxp_rd_cargos.codfuefin ".
						"  FROM cxp_rd_cargos, spg_ep5, scg_cuentas ".
						"  WHERE cxp_rd_cargos.codemp = '".$codemp."'  ".
						"	 AND trim(cxp_rd_cargos.numrecdoc) = '".trim($numrecdoc)."'  ".
						"	 AND cxp_rd_cargos.codtipdoc = '".$codtipdoc."' ".
						"	 AND trim(cxp_rd_cargos.ced_bene) = '".trim($cedbene)."' ".
						"	 AND trim(cxp_rd_cargos.cod_pro) = '".$codpro."' ".
						"	 AND cxp_rd_cargos.codemp = scg_cuentas.codemp ".
						"	 AND trim(cxp_rd_cargos.spg_cuenta) = trim(scg_cuentas.sc_cuenta) ".
						"	 AND cxp_rd_cargos.codemp = spg_ep5.codemp ".
						"	 AND cxp_rd_cargos.codestpro1 = spg_ep5.codestpro1 ".
						"	 AND cxp_rd_cargos.codestpro2 = spg_ep5.codestpro2 ".
						"	 AND cxp_rd_cargos.codestpro3 = spg_ep5.codestpro3 ".
						"	 AND cxp_rd_cargos.codestpro4 = spg_ep5.codestpro4 ".
						"	 AND cxp_rd_cargos.codestpro5 = spg_ep5.codestpro5 ".
						"	 AND cxp_rd_cargos.estcla = spg_ep5.estcla ".
						" ORDER BY numdoccom";		   
		}
		$data = $this->conexionBaseDatos->Execute($cadena_sql);
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;
	}
	
}
?>