<?php
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv.'/modelo/servicio/cxp/sigesp_srv_cxp_incnd.php');
require_once ($dirsrv.'/modelo/servicio/sss/sigesp_srv_sss_evento.php');

class ServicioNCND implements INcnd
{

	public  $mensaje; 
	public  $valido; 
	public  $conexionBaseDatos;
	public  $servicioComprobante;
		
	public function ServicioNCND() 
	{
		$this->mensaje = '';
		$this->valido = true;
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();		
	}

	public function buscarSolicitudes($empresa,$numsol,$fecsoldes,$fecsolhas,$catalogo,$tipo,$codigodestino,$proben,$tipooperacion,$concepto,$catalogo)
	{
		if(!empty($tipo)){
			if($tipo=='P')
			{
				$ls_aux_sql=	" AND cxp_sol_dc.cod_pro like'%".$codigodestino."%'  ";
			}
			else
			{
				$ls_aux_sql=	" AND cxp_sol_dc.ced_bene like '%".$codigodestino."%'  ";
			}
		}
		if(!empty($numsol))
		{
			$ls_aux_sql=	$ls_aux_sql." AND cxp_sol_dc.numsol like '%".$numsol."%' ";
		}
		if(!empty($concepto))
		{
			$ls_aux_sql=	$ls_aux_sql." AND cxp_sol_dc.desope like '%".$concepto."%' ";
		}
		if((!empty($fecsoldes)) && (!empty($fecsolhas)))
		{
			$ls_aux_sql=	$ls_aux_sql." AND cxp_sol_dc.fecope BETWEEN '".convertirFechaBd($fecsoldes)."' AND '".convertirFechaBd($fecsolhas)."' ";
		}
		$cadena = $this->conexionBaseDatos->Concat('nombene',"' '",'apebene');
		$cadenasql="SELECT *, (CASE WHEN cxp_sol_dc.cod_pro='----------' THEN ".
				   "      (SELECT $cadena FROM rpc_beneficiario    ".                                          
				   "       WHERE cxp_sol_dc.codemp=rpc_beneficiario.codemp   ".
			       "       AND cxp_sol_dc.ced_bene=rpc_beneficiario.ced_bene)  ".
			       "      WHEN cxp_sol_dc.ced_bene='----------' THEN  ".
			  	   "      (SELECT nompro FROM rpc_proveedor            ".                                 
			       "       WHERE cxp_sol_dc.codemp=rpc_proveedor.codemp    ".                                          
			       "       AND cxp_sol_dc.cod_pro=rpc_proveedor.cod_pro)  ".
				   "      ELSE 'NINGUNO' END) as nombre, ".
			       "      (CASE WHEN cxp_sol_dc.cod_pro='----------' THEN ".
				   "      (SELECT rifben FROM rpc_beneficiario     ".                                         
				   "       WHERE cxp_sol_dc.codemp=rpc_beneficiario.codemp  ". 
			       "       AND cxp_sol_dc.ced_bene=rpc_beneficiario.ced_bene)  ".
				   "      WHEN cxp_sol_dc.ced_bene='----------' THEN ".
			       "      (SELECT rifpro FROM rpc_proveedor ".                                          
			       "       WHERE cxp_sol_dc.codemp=rpc_proveedor.codemp   ".                                           
			       "       AND cxp_sol_dc.cod_pro=rpc_proveedor.cod_pro) END) as rif ".
				   "FROM cxp_sol_dc WHERE codemp='".$empresa."' ".$ls_aux_sql.
				   "ORDER BY numsol ";
		$data = $this->conexionBaseDatos->Execute ( $cadenasql );
		//echo $cadenasql;
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;
	}

	public function buscarDetalleSolicitud($empresa,$numsol,$tipo,$codigodestino)
	{
		if($tipo=='Proveedor')
		{
			$ls_aux_sql=	" AND cxp_solicitudes.cod_pro like'%".$codigodestino."%'  ";
		}
		else
		{
			$ls_aux_sql=	" AND cxp_solicitudes.ced_bene like '%".$codigodestino."%'  ";
		}

		if($numsol!="")
		{
			$ls_aux_sql=	$ls_aux_sql." AND cxp_solicitudes.numsol like '%".$numsol."%' ";
		}
		$cadenasql="SELECT * FROM cxp_solicitudes,cxp_dt_solicitudes,cxp_documento WHERE cxp_dt_solicitudes.codtipdoc = cxp_documento.codtipdoc AND cxp_solicitudes.codemp = cxp_dt_solicitudes.codemp AND  cxp_solicitudes.numsol = cxp_dt_solicitudes.numsol AND cxp_dt_solicitudes.codemp='".$empresa."' ".$ls_aux_sql.
				   	"ORDER BY cxp_solicitudes.numsol ";
		$data = $this->conexionBaseDatos->Execute ( $cadenasql );
		//echo $cadenasql;
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;

	}
	public function buscarDetalleContable($codemp,$numrecdoc,$codproben,$tipproben,$codtipdoc)
	{
		$arreglo=array();
		if(!empty($tipproben))
		{
			if($tipproben=='P'){
				$aux=" AND rd.cod_pro='".$codproben."' ";
			}
			else{
				$aux=" AND rd.ced_bene='".$codproben."' ";
			}
		}
		if(!empty($numrecdoc))
		{
			$aux_sql=$aux_sql." AND rd.numrecdoc like '%".$numrecdoc."%' ";
		}
		if(!empty($codtipdoc)){
			$aux_sql=$aux_sql."  AND rd.codtipdoc='".$codtipdoc."' ";
		}
		$cadenasql= "SELECT rd.codemp, trim(rd.numrecdoc) as numrecdoc, rd.codtipdoc, trim(rd.ced_bene) as ced_bene, ".
		            "       rd.cod_pro, rd.procede_doc, trim(rd.numdoccom) as numdoccom, rd.debhab, trim(rd.sc_cuenta) as sc_cuenta, ".
		            "       rd.estgenasi, scg.denominacion, ".
		            "       (CASE WHEN rd.debhab='D' THEN rd.monto ELSE '0' END) as debecontable, ".
					"       (CASE WHEN rd.debhab='H' THEN rd.monto ELSE '0' END) as habercontable ".
				    "FROM cxp_rd_scg rd,scg_cuentas scg ".
				    "WHERE rd.codemp='".$codemp."' $aux_sql $aux ".
					"  AND rd.codemp=scg.codemp ".
					"  AND rd.sc_cuenta=scg.sc_cuenta";
		$data = $this->conexionBaseDatos->Execute ( $cadenasql );
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;
	}

	public function buscarDetallePresupuestario($codemp,$numrecdoc,$codproben,$tipproben,$codtipdoc)
	{
		$arreglo=array();
		if(!empty($tipproben))
		{
			if($tipproben=='P'){
				$aux=" AND rd.cod_pro='".$codproben."' ";
			}
			else{
				$aux=" AND rd.ced_bene='".$codproben."' ";
			}
		}
		if(!empty($numrecdoc))
		{
			$aux_sql=$aux_sql." AND rd.numrecdoc like '%".$numrecdoc."%' ";
		}
		if(!empty($codtipdoc)){
			$aux_sql=$aux_sql."  AND rd.codtipdoc='".$codtipdoc."' ";
		}
		$cadena = $this->conexionBaseDatos->Concat('spg.codestpro1','spg.codestpro2','spg.codestpro3','spg.codestpro4','spg.codestpro5');
		switch($_SESSION["la_empresa"]["estmodest"]) {
			case "1": // Modalidad por Proyecto
				$codest1 = "SUBSTR(spg.codestpro1,length(spg.codestpro1)-{$_SESSION["la_empresa"]["loncodestpro1"]})";
				$codest2 = "SUBSTR(spg.codestpro2,length(spg.codestpro2)-{$_SESSION["la_empresa"]["loncodestpro2"]})";
				$codest3 = "SUBSTR(spg.codestpro3,length(spg.codestpro3)-{$_SESSION["la_empresa"]["loncodestpro3"]})";
				$cadenaEstructura = $this->conexionBaseDatos->Concat($codest1,"'-'",$codest2,"'-'",$codest3);
				break;
			case "2": // Modalidad por Programatica
				$codest1 = "SUBSTR(spg.codestpro1,length(spg.codestpro1)-{$_SESSION["la_empresa"]["loncodestpro1"]})";
				$codest2 = "SUBSTR(spg.codestpro2,length(spg.codestpro2)-{$_SESSION["la_empresa"]["loncodestpro2"]})";
				$codest3 = "SUBSTR(spg.codestpro3,length(spg.codestpro3)-{$_SESSION["la_empresa"]["loncodestpro3"]})";
				$codest4 = "SUBSTR(spg.codestpro4,length(spg.codestpro4)-{$_SESSION["la_empresa"]["loncodestpro4"]})";
				$codest5 = "SUBSTR(spg.codestpro5,length(spg.codestpro5)-{$_SESSION["la_empresa"]["loncodestpro5"]})";
				$cadenaEstructura = $this->conexionBaseDatos->Concat($codest1,"'-'",$codest2,"'-'",$codest3,"'-'",$codest4,"'-'",$codest5);
				break;
		}
		$cadenasql=" SELECT rd.codemp, trim(rd.numrecdoc) as numrecdoc, rd.codtipdoc, trim(rd.ced_bene) as ced_bene, rd.cod_pro, ".
		           "        rd.procede_doc, trim(rd.numdoccom) as numdoccom, rd.codestpro,trim(rd.spg_cuenta) as spg_cuenta, ".
				   "		rd.monto,rd.estcla,spg.denominacion, rd.codfuefin, {$cadenaEstructura} as codprog ".
				   " FROM cxp_rd_spg rd,spg_cuentas spg  ".
				   " WHERE rd.codemp='".$codemp."' $aux_sql $aux  ".
				   "  AND rd.codemp=spg.codemp ".
				   "	 AND rd.spg_cuenta=spg.spg_cuenta ".
				   "	 AND rd.codestpro=$cadena ";
		$data = $this->conexionBaseDatos->Execute($cadenasql);
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;
	}
	
	public function buscarDtpresupuestarionota($codemp,$numrecdoc,$codproben,$tipproben,$codtipdoc)
	{
		$aux='';
		$cadena1='';
		$aux_estpro='';
		$cadenaEstructura='';
		if(!empty($numrecdoc)){
			$aux=" AND rd.numrecdoc='".$numrecdoc."' ";
		}
		if(!empty($codtipdoc)){
			$aux=$aux." AND rd.codtipdoc='".$codtipdoc."' ";
		}
		if($tipproben=='P')
		{
			$destino="Proveedor";
			$cedbene="";
			$codpro=$codproben;
			$aux=$aux." AND rd.cod_pro='".$codproben."' ";
		}
		else if($tipproben=='B')
		{
			$destino="Beneficiario";
			$codpro="";
			$cedbene=$codproben;
			$aux=$aux." AND rd.ced_bene='".$codproben."' ";
		}
		$cadena1=$this->conexionBaseDatos->Concat('spg.codestpro1','spg.codestpro2','spg.codestpro3','spg.codestpro4','spg.codestpro5');
		$aux_estpro=" AND rd.codestpro={$cadena1} ";
		$cadena2=$this->conexionBaseDatos->Concat('rd.codestpro','rd.spg_cuenta','rd.ced_bene','rd.cod_pro','rd.codtipdoc','rd.numrecdoc','rd.numdoccom');
		$cadena3=$this->conexionBaseDatos->Concat('x.codestpro1','x.codestpro2','x.codestpro3','x.codestpro4','x.codestpro5','x.spg_cuenta','x.ced_bene','x.cod_pro','x.codtipdoc','x.numrecdoc','x.numdoccom');
		$aux_where =" AND {$cadena2} NOT IN (SELECT {$cadena3} FROM cxp_rd_cargos x) ";
		switch($_SESSION["la_empresa"]["estmodest"]) {
			case "1": // Modalidad por Proyecto
				$codest1 = "SUBSTR(spg.codestpro1,length(spg.codestpro1)-{$_SESSION["la_empresa"]["loncodestpro1"]})";
				$codest2 = "SUBSTR(spg.codestpro2,length(spg.codestpro2)-{$_SESSION["la_empresa"]["loncodestpro2"]})";
				$codest3 = "SUBSTR(spg.codestpro3,length(spg.codestpro3)-{$_SESSION["la_empresa"]["loncodestpro3"]})";
				$cadenaEstructura = $this->conexionBaseDatos->Concat($codest1,"'-'",$codest2,"'-'",$codest3);
				break;
			case "2": // Modalidad por Programatica
				$codest1 = "SUBSTR(spg.codestpro1,length(spg.codestpro1)-{$_SESSION["la_empresa"]["loncodestpro1"]})";
				$codest2 = "SUBSTR(spg.codestpro2,length(spg.codestpro2)-{$_SESSION["la_empresa"]["loncodestpro2"]})";
				$codest3 = "SUBSTR(spg.codestpro3,length(spg.codestpro3)-{$_SESSION["la_empresa"]["loncodestpro3"]})";
				$codest4 = "SUBSTR(spg.codestpro4,length(spg.codestpro4)-{$_SESSION["la_empresa"]["loncodestpro4"]})";
				$codest5 = "SUBSTR(spg.codestpro5,length(spg.codestpro5)-{$_SESSION["la_empresa"]["loncodestpro5"]})";
				$cadenaEstructura = $this->conexionBaseDatos->Concat($codest1,"'-'",$codest2,"'-'",$codest3,"'-'",$codest4,"'-'",$codest5);
				break;
		}
		//FILTRO POR ESTRUCTURA CASO BAER 
//		$ls_filtroest = '';
//		$ls_filtrofrom = '';
//		if($_SESSION["la_empresa"]["estfilpremod"]=='1') 
//		{
//			$ls_estconcat1 = $io_conexion->Concat('rd.codestpro','rd.estcla');
//			$ls_filtroest = " AND {$ls_estconcat1} IN (SELECT codintper FROM sss_permisos_internos ".
//			                " 						   WHERE sss_permisos_internos.codemp='{$ls_codemp}' ".
//			                "     					   AND codsis='SPG' AND codusu='{$_SESSION["la_logusr"]}' AND enabled=1) ";
//		}
		//FILTRO POR ESTRUCTURA CASO BAER 
		$cadenasql=" SELECT rd.codemp,rd.numrecdoc,rd.codtipdoc,rd.ced_bene,rd.cod_pro,rd.procede_doc, ".
		           "        rd.numdoccom,rd.codestpro,trim(rd.spg_cuenta) as spg_cuenta,rd.monto,rd.estcla, ".
		           "        spg.denominacion,trim(spg.sc_cuenta) as sc_cuenta,scg.denominacion as denscg, ".
		           "        rd.procede_doc,rd.codfuefin, {$cadenaEstructura} as codprog ".
				   " FROM cxp_rd_spg rd,spg_cuentas spg,scg_cuentas scg  ".
				   " WHERE rd.codemp='".$codemp."' ".$aux. 
				   "   AND rd.codemp=spg.codemp AND rd.spg_cuenta=spg.spg_cuenta AND rd.codemp=scg.codemp ".
				   "   AND spg.sc_cuenta=scg.sc_cuenta $aux_estpro $aux_where ".
			       " ORDER BY rd.spg_cuenta ASC" ;
		$data = $this->conexionBaseDatos->Execute($cadenasql);
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;
	}
	
	public function buscarncnd($empresa,$numdc,$denominacion,$tipo,$codigodestino,$fecdesde,$fecchasta)
	{

		if($tipo=='P')
		{
			$ls_aux_sql=	" AND cxp_sol_dc.cod_pro like'%".$codigodestino."%'  ";
		}
		else
		{
			$ls_aux_sql=	" AND cxp_sol_dc.ced_bene like '%".$codigodestino."%'  ";
		}

		if($numdc!="")
		{
			$ls_aux_sql=	$ls_aux_sql." AND cxp_sol_dc.numdc like '%".$numdc."%' ";
		}
		if($denominacion!="")
		{
			$ls_aux_sql=	$ls_aux_sql." AND cxp_sol_dc.desope like '%".$denominacion."%' ";
		}
		if($fecdesde!="" && $fecchasta!="" )
		{
			$ls_aux_sql=	$ls_aux_sql." AND cxp_sol_dc.fecope BETWEEN '".convertirFechaBd($fecdesde)."' AND '".convertirFechaBd($fecchasta)."' ";
		}
		if($_SESSION["ls_gestor"]=="MYSQL")
		{
			$ls_aux=" CONCAT(rpc_beneficiario.nombene,' ',rpc_beneficiario.apebene) ";
		}
		else
		{
			$ls_aux=" (rpc_beneficiario.nombene||' '||rpc_beneficiario.apebene) ";
		}

	
		$cadenasql="SELECT *, (CASE 
			WHEN cxp_sol_dc.cod_pro='----------' THEN 
				    (SELECT nombene||' '||apebene  FROM rpc_beneficiario                                              
					WHERE cxp_sol_dc.codemp=rpc_beneficiario.codemp   
			               AND cxp_sol_dc.ced_bene=rpc_beneficiario.ced_bene)
			WHEN cxp_sol_dc.ced_bene='----------' THEN 
			      (SELECT nompro FROM rpc_proveedor                                            
			           WHERE cxp_sol_dc.codemp=rpc_proveedor.codemp                                               
			         AND cxp_sol_dc.cod_pro=rpc_proveedor.cod_pro)  
			ELSE 'NINGUNO'
			END) as nombre
		
		".
				   "FROM cxp_sol_dc WHERE codemp='".$empresa."' ".$ls_aux_sql.
				   "ORDER BY numdc ";
		$cadena = $this->conexionBaseDatos->Concat('nombene',"' '",'apebene');

	
		$data = $this->conexionBaseDatos->Execute ( $cadenasql );
		//echo $cadenasql;
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;

	}

	
	
	
}
?>