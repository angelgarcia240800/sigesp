<?php
$dirsrvrpc = "";
$dirsrvrpc = dirname(__FILE__);
$dirsrvrpc = str_replace("\\","/",$dirsrvrpc);
$dirsrvrpc = str_replace("/modelo/servicio/sep","",$dirsrvrpc); 
require_once ($dirsrvrpc."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvrpc."/modelo/servicio/sep/sigesp_srv_sep_ireporte.php");

/**
 * @author 
 * @desc clase que sirve a la pantalla de Anulacion de Solicitudes presupuetarias, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioReporte implements ireporte
{
	private $daoSolicitud;
	private $conexionBaseDatos;
	
	public function servicioReporte()
	{
		$this->daoSolicitud = null;
		$this->conexionBaseDatos  = ConexionBaseDatos::getInstanciaConexion();
		$this->valido = true;
		$this->mensaje = '';
	}
  
    public function buscarUsuarios($codemp)
    {
    	$cadenasql="SELECT * ".
    			   "  FROM sss_usuarios".
				   " WHERE codemp LIKE '".$codemp."'";
    	$dataSEP=$this->conexionBaseDatos->Execute ( $cadenasql );
		if ($dataSEP===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
    	return $dataSEP;
    }
    
    public function buscarSolicitudes($codemp,$numsoldes,$numsolhas,$tipproben,$codprobendes,$codprobenhas,
    								  $fegregdes,$fegreghas,$codunides,$codunihas,$tipsol,$codusudes,
    								  $codusuhas,$registrada,$emitida,$contabilizada,$procesada,$anulada,
    								  $despachada,$aprobada,$pagada,$orden)
    {
		$criterio="";
		$cadenasql="";
		$criteusu="";
		$cadena="";
		$sql="";
    
    	if(!empty($numsoldes))
    	{
			$criterio.=" AND sep_solicitud.numsol>='{$numsoldes}'";
		}
		if(!empty($numsolhas))
		{
			$criterio.=" AND sep_solicitud.numsol<='{$numsolhas}'";
		}
		if(!empty($tipproben))
		{
			$criterio.=" AND sep_solicitud.tipo_destino='{$tipproben}'";
		}
		if(!empty($codprobendes))
		{
			if($tipproben=='P')
			{
				$criterio.=" AND sep_solicitud.cod_pro>='{$codprobendes}'";
			}
			else
			{
				$criterio.=" AND sep_solicitud.ced_bene>='{$codprobendes}'";
			}
		}
		if(!empty($codprobenhas))
		{
			if($tipproben=='P')
			{
				$criterio.=" AND sep_solicitud.cod_pro<='{$codprobenhas}'";
			}
			else
			{
				$criterio.=" AND sep_solicitud.ced_bene<='{$codprobenhas}'";
			}
		}
		if(!empty($fegregdes))
		{
			$fegregdes= convertirFechaBd($fegregdes);
			$criterio.=" AND sep_solicitud.fecregsol>='{$fegregdes}'";
		}
		if(!empty($fegreghas))
		{
			$fegreghas=convertirFechaBd($fegreghas);
			$criterio.=" AND sep_solicitud.fecregsol<='{$fegreghas}'";
		}
		if(!empty($codunides))
		{
			$criterio.=" AND sep_solicitud.coduniadm>='{$codunides}'";
		}
		if(!empty($codunihas))
		{
			$criterio.="  AND sep_solicitud.coduniadm<='{$codunihas}'";
		}
		if(!empty($tipsol))
		{
			$criterio.=" AND sep_solicitud.codemp=sep_tiposolicitud.codemp ".
					   " AND sep_solicitud.codtipsol=sep_tiposolicitud.codtipsol ".
					   " AND sep_tiposolicitud.modsep='{$as_tipsol}'";
		}
		if(!empty($codusudes)&&!empty($codusuhas))
		{
		   $criteusu.=" AND sep_solicitud.codemp=sss_usuarios.codemp ".
		   			  " AND sep_solicitud.codaprusu=sss_usuarios.codusu ".   
		              " AND sss_usuarios.codusu>='{$codusudes}' ".
		   			  " AND sss_usuarios.codusu<='{$as_codusuhas}' AND";
		}
		else{
		  $criteusu.=" AND sep_solicitud.codemp=sss_usuarios.codemp";
		}
		
		if(($registrada==1)or($emitida==1)or($contabilizada==1)or($procesada==1)or($anulada==1)or($despachada==1)or($aprobada==1))
		{
			$anterior=false;
			if($registrada==1)
			{
				if(!$anterior)
				{
					$criterio.=" AND (sep_solicitud.estsol='R'";
					$anterior=true;
				}
			}
			if($emitida==1)
			{
				if(!$anterior)
				{
					$criterio.=" AND (sep_solicitud.estsol='E' AND sep_solicitud.estapro='0'";
					$anterior=true;
				}
				else
				{
					$criterio.=" OR sep_solicitud.estsol='E' AND sep_solicitud.estapro='0'";
				}
			}
			if($contabilizada==1)
			{
				if(!$anterior)
				{
					$criterio.=" AND (sep_solicitud.estsol='C'";
					$anterior=true;
				}
				else
				{
					$criterio.=" OR sep_solicitud.estsol='C'";
				}
			}
			if($procesada==1)
			{
				if(!$anterior)
				{
					$criterio.=" AND (sep_solicitud.estsol='P'";
					$anterior=true;
				}
				else
				{
					$criterio.=" OR sep_solicitud.estsol='P'";
				}
			}
			if($anulada==1)
			{
				if(!$anterior)
				{
					$criterio.=" AND (sep_solicitud.estsol='A'";
					$anterior=true;
				}
				else
				{
					$criterio.=" OR sep_solicitud.estsol='A'";
				}
			}
			if($despachada==1)
			{
				if(!$anterior)
				{
					$criterio.=" AND (sep_solicitud.estsol='D'";
					$anterior=true;
				}
				else
				{
					$criterio.=" OR sep_solicitud.estsol='D'";
				}
			}
			if($aprobada==1)
			{
				if(!$anterior)
				{
					$criterio.=" AND (sep_solicitud.estsol='E' AND sep_solicitud.estapro='1' ";
					$anterior=true;
				}
				else
				{
					$criterio.=" OR sep_solicitud.estsol='E' AND sep_solicitud.estapro='1' ";
				}
			}
			if($anterior)
			{
				$criterio.=")";
			}
		}
		$cadena = $this->conexionBaseDatos->Concat("rpc_beneficiario.nombene","''","rpc_beneficiario.apebene");

		$cadenasql2='';
		if($pagada==1)
		{
			$cadenasql2="SELECT sep_solicitud.numsol,sep_solicitud.codtipsol,sep_solicitud.coduniadm,sep_solicitud.codfuefin,".
						"		cast('PA' AS char(2)) as estsol,sep_solicitud.estapro,sep_solicitud.consol, sep_solicitud.monto,". 
						"	    sep_solicitud.monbasinm, sep_solicitud.montotcar, sep_solicitud.tipo_destino, sep_solicitud.cod_pro,". 
						"	   	sep_solicitud.ced_bene,spg_unidadadministrativa.denuniadm AS denuniadm,sep_solicitud.fecregsol, ".
						"		sep_solicitud.codaprusu, sep_solicitud.codestpro1, sep_solicitud.codestpro2,sep_solicitud.codestpro3, ".
						"	    sep_solicitud.codestpro4,sep_solicitud.codestpro5, ".
       				   	"       (CASE WHEN sep_solicitud.tipo_destino='B' ".
						"			  THEN (SELECT {$cadena} ".
				        "        	  		  FROM rpc_beneficiario ".
				        "        			 WHERE sep_solicitud.codemp=rpc_beneficiario.codemp ".
				        "					   AND sep_solicitud.ced_bene=rpc_beneficiario.ced_bene ".
				        "         			 GROUP BY sep_solicitud.ced_bene, rpc_beneficiario.nombene, rpc_beneficiario.apebene)".
	                    "             WHEN sep_solicitud.tipo_destino='P' ".
						"			  THEN (SELECT rpc_proveedor.nompro ".
				        "                     FROM rpc_proveedor ".
				        "                     WHERE sep_solicitud.codemp=rpc_proveedor.codemp ".
				        "                       AND sep_solicitud.cod_pro=rpc_proveedor.cod_pro ".
				        "                     GROUP BY sep_solicitud.cod_pro, rpc_proveedor.nompro) ". 
				        "    	      ELSE 'NINGUNO' END) AS nombre ".
  						"  FROM  sep_solicitud ".
  						"  JOIN spg_unidadadministrativa ".
  						"    ON spg_unidadadministrativa.codemp=sep_solicitud.codemp ".
						"   AND sep_solicitud.coduniadm=spg_unidadadministrativa.coduniadm ".
						"  JOIN soc_enlace_sep ".
						"    ON soc_enlace_sep.codemp=sep_solicitud.codemp ".
						"   AND soc_enlace_sep.numsol=sep_solicitud.numsol ".
						"  JOIN soc_ordencompra ".
						"    ON soc_ordencompra.codemp=soc_enlace_sep.codemp ".
						"	AND soc_ordencompra.numordcom=soc_enlace_sep.numordcom ".
						"  JOIN cxp_rd ".
						"    ON cxp_rd.codemp=soc_enlace_sep.codemp ".
						"	AND cxp_rd.cod_pro=soc_ordencompra.cod_pro ".
						"	AND cxp_rd.codtipdoc='00001' ".
						"  JOIN cxp_solicitudes ". 
						"    ON cxp_solicitudes.codemp=cxp_rd.codemp ".
						"	AND cxp_solicitudes.cod_pro=cxp_rd.cod_pro ".
						"	AND cxp_solicitudes.ced_bene=cxp_rd.ced_bene ".
						"  JOIN cxp_sol_banco ".
						"    ON cxp_sol_banco.codemp=cxp_solicitudes.codemp ".
						"	AND cxp_sol_banco.numsol=cxp_solicitudes.numsol ".
						"	AND cxp_sol_banco.codope='CH'".
						"  JOIN scb_movbco ".
						"    ON scb_movbco.codemp=cxp_sol_banco.codemp ".
						"	AND scb_movbco.numdoc=cxp_sol_banco.numdoc ".
						"	AND scb_movbco.estmov='C' ".
						"	AND scb_movbco.codope='CH' ".
						"	AND scb_movbco.cod_pro=cxp_rd.cod_pro ".
						"	AND scb_movbco.ced_bene=cxp_rd.ced_bene ".
						" GROUP BY sep_solicitud.numsol,sep_solicitud.codtipsol,sep_solicitud.coduniadm,sep_solicitud.codfuefin, estsol, ".
						"		sep_solicitud.estapro,sep_solicitud.consol,sep_solicitud.monto, sep_solicitud.monbasinm, sep_solicitud.montotcar,". 
						"	    sep_solicitud.tipo_destino, sep_solicitud.cod_pro, sep_solicitud.ced_bene,spg_unidadadministrativa.denuniadm, ".
						"	    sep_solicitud.fecregsol, sep_solicitud.codaprusu,sep_solicitud.codestpro1,sep_solicitud.codestpro2, ".
						"		sep_solicitud.codestpro3, sep_solicitud.codestpro4, sep_solicitud.codestpro5 ".	
						"HAVING SUM(scb_movbco.monto)=sep_solicitud.monto ". 
					    " UNION ". 
					  	"SELECT sep_solicitud.numsol,sep_solicitud.codtipsol,sep_solicitud.coduniadm,sep_solicitud.codfuefin,". 
					    "      	cast('PA' AS char(2)) as estsol,sep_solicitud.estapro,sep_solicitud.consol, sep_solicitud.monto,". 
						"	  	sep_solicitud.monbasinm, sep_solicitud.montotcar, sep_solicitud.tipo_destino, sep_solicitud.cod_pro,". 
						"	  	sep_solicitud.ced_bene,spg_unidadadministrativa.denuniadm AS denuniadm,sep_solicitud.fecregsol,".  
						"	 	sep_solicitud.codaprusu,sep_solicitud.codestpro1, sep_solicitud.codestpro2,sep_solicitud.codestpro3,".  
						"	    sep_solicitud.codestpro4,sep_solicitud.codestpro5,". 
       				   	"       (CASE WHEN sep_solicitud.tipo_destino='B' ".
						"			  THEN (SELECT {$cadena} ".
				        "        	  		  FROM rpc_beneficiario ".
				        "        			 WHERE sep_solicitud.codemp=rpc_beneficiario.codemp ".
				        "					   AND sep_solicitud.ced_bene=rpc_beneficiario.ced_bene ".
				        "         			 GROUP BY sep_solicitud.ced_bene, rpc_beneficiario.nombene, rpc_beneficiario.apebene)".
	                    "             WHEN sep_solicitud.tipo_destino='P' ".
						"			  THEN (SELECT rpc_proveedor.nompro ".
				        "                     FROM rpc_proveedor ".
				        "                     WHERE sep_solicitud.codemp=rpc_proveedor.codemp ".
				        "                       AND sep_solicitud.cod_pro=rpc_proveedor.cod_pro ".
				        "                     GROUP BY sep_solicitud.cod_pro, rpc_proveedor.nompro) ". 
				        "    	      ELSE 'NINGUNO' END) AS nombre ".
  						"  FROM  sep_solicitud ".
  						"  JOIN spg_unidadadministrativa ".
  						"    ON spg_unidadadministrativa.codemp=sep_solicitud.codemp ".
						"   AND sep_solicitud.coduniadm=spg_unidadadministrativa.coduniadm ".
						"  JOIN cxp_rd ".
						"    ON cxp_rd.codemp=sep_solicitud.codemp ".
						"	AND cxp_rd.cod_pro=sep_solicitud.cod_pro ".
						"	AND cxp_rd.codtipdoc='00001' ".
						"  JOIN cxp_solicitudes ". 
						"    ON cxp_solicitudes.codemp=cxp_rd.codemp ".
						"	AND cxp_solicitudes.cod_pro=cxp_rd.cod_pro ".
						"	AND cxp_solicitudes.ced_bene=cxp_rd.ced_bene ".
						"  JOIN cxp_sol_banco ".
						"    ON cxp_sol_banco.codemp=cxp_solicitudes.codemp ".
						"	AND cxp_sol_banco.numsol=cxp_solicitudes.numsol ".
						"	AND cxp_sol_banco.codope='CH'".
						"  JOIN scb_movbco ".
						"    ON scb_movbco.codemp=cxp_sol_banco.codemp ".
						"	AND scb_movbco.numdoc=cxp_sol_banco.numdoc ".
						"	AND scb_movbco.estmov='C' ".
						"	AND scb_movbco.codope='CH' ".
						"	AND scb_movbco.cod_pro=cxp_rd.cod_pro ".
						"	AND scb_movbco.ced_bene=cxp_rd.ced_bene ".
						" GROUP BY sep_solicitud.numsol,sep_solicitud.codtipsol,sep_solicitud.coduniadm,sep_solicitud.codfuefin, estsol, ".
						"		sep_solicitud.estapro,sep_solicitud.consol,sep_solicitud.monto, sep_solicitud.monbasinm, sep_solicitud.montotcar,". 
						"	    sep_solicitud.tipo_destino, sep_solicitud.cod_pro, sep_solicitud.ced_bene,spg_unidadadministrativa.denuniadm, ".
						"	    sep_solicitud.fecregsol, sep_solicitud.codaprusu,sep_solicitud.codestpro1,sep_solicitud.codestpro2, ".
						"		sep_solicitud.codestpro3, sep_solicitud.codestpro4, sep_solicitud.codestpro5 ".	
						"HAVING SUM(scb_movbco.monto)=sep_solicitud.monto "; 
		}
		$cadenasql ="SELECT numsol, sep_solicitud.codtipsol, sep_solicitud.coduniadm, codfuefin, estsol, estapro,consol, monto, ".
					"		monbasinm, montotcar, tipo_destino, sep_solicitud.cod_pro, sep_solicitud.ced_bene, ".
					"  		spg_unidadadministrativa.denuniadm AS denuniadm, sep_solicitud.fecregsol, sep_solicitud.codaprusu, ".
					"       sep_solicitud.codestpro1, sep_solicitud.codestpro2,sep_solicitud.codestpro3,sep_solicitud.codestpro4, ".
					"		sep_solicitud.codestpro5, ".
       			   	"       (CASE WHEN sep_solicitud.tipo_destino='B' ".
					"			  THEN (SELECT {$cadena} ".
			        "        	  		  FROM rpc_beneficiario ".
			        "        			 WHERE sep_solicitud.codemp=rpc_beneficiario.codemp ".
			        "					   AND sep_solicitud.ced_bene=rpc_beneficiario.ced_bene ".
			        "         			 GROUP BY sep_solicitud.ced_bene, rpc_beneficiario.nombene, rpc_beneficiario.apebene)".
                    "             WHEN sep_solicitud.tipo_destino='P' ".
					"			  THEN (SELECT rpc_proveedor.nompro ".
			        "                     FROM rpc_proveedor ".
			        "                     WHERE sep_solicitud.codemp=rpc_proveedor.codemp ".
			        "                       AND sep_solicitud.cod_pro=rpc_proveedor.cod_pro ".
			        "                     GROUP BY sep_solicitud.cod_pro, rpc_proveedor.nompro) ". 
			        "    	      ELSE 'NINGUNO' END) AS nombre ".
					" FROM sep_solicitud, sep_tiposolicitud,spg_unidadadministrativa, spg_dt_unidadadministrativa, sss_usuarios ".
					"WHERE sep_solicitud.codemp='{$codemp}'".
					"  AND sep_solicitud.codemp=spg_unidadadministrativa.codemp ".
					"  AND sep_solicitud.coduniadm=spg_unidadadministrativa.coduniadm ".
					"  AND sep_solicitud.codestpro1=spg_dt_unidadadministrativa.codestpro1 ".
					"  AND sep_solicitud.codestpro2=spg_dt_unidadadministrativa.codestpro2 ".
					"  AND sep_solicitud.codestpro3=spg_dt_unidadadministrativa.codestpro3 ".
					"  AND sep_solicitud.codestpro4=spg_dt_unidadadministrativa.codestpro4 ".
					"  AND sep_solicitud.codestpro5=spg_dt_unidadadministrativa.codestpro5 ".
					"  AND sep_solicitud.estcla=spg_dt_unidadadministrativa.estcla  ".
					"  ".$criteusu." ".
					"  ".$criterio." ".
					"GROUP BY sep_solicitud.codemp, sep_solicitud.numsol, sep_solicitud.codtipsol, sep_solicitud.coduniadm, codfuefin, fecregsol, ".
					"         estsol, estapro, consol, monto, monbasinm, montotcar, tipo_destino, sep_solicitud.cod_pro, sep_solicitud.ced_bene, ".
					"		  spg_unidadadministrativa.denuniadm, sep_solicitud.codestpro1,sep_solicitud.codestpro2,sep_solicitud.codestpro3, ".
					"	      sep_solicitud.codestpro4,sep_solicitud.codestpro5,sep_solicitud.codaprusu ". 
					"ORDER BY sep_solicitud.numsol";
					
		if(($registrada==1)or($emitida==1)or($contabilizada==1)or($procesada==1)or($anulada==1)or($despachada==1)or($aprobada==1)or($pagada==1))
		{
			if($cadenasql2!='')
			{
				$cadenasql=$cadenasql2.' UNION '.$cadenasql;
			}
		} 			
		if(($registrada==0)&&($emitida==0)&&($contabilizada==0)&&($procesada==0)&&($anulada==0)&&($despachada==0)&&($aprobada==0)&&($pagada==1))
		{
			$cadenasql=$cadenasql2;
		}
    	$dataSEP=$this->conexionBaseDatos->Execute ( $cadenasql );
		if ($dataSEP===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
    	return $dataSEP;
    }
}
		
	
?>