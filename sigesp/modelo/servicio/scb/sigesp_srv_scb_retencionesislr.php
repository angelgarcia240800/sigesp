<?php
$dirsrvrpc = "";
$dirsrvrpc = dirname(__FILE__);
$dirsrvrpc = str_replace("\\","/",$dirsrvrpc);
$dirsrvrpc = str_replace("/modelo/servicio/scb","",$dirsrvrpc); 
require_once ($dirsrvrpc."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvrpc."/modelo/servicio/scb/sigesp_srv_scb_iretencionesislr.php");
require_once ($dirsrvrpc."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioRetencion implements iretencionesislr {
	private $daoRetencion;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioRetencion() {
		$this->daoRetencion = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
	}
	
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::modificarParametro()
	 */
	public function validacionSeguridad()	
	{
		//$ls_estretiva = $_SESSION["la_empresa"]["estretiva"];
		//echo ls_estretiva;
		//break;
		$strPk = "codemp='{$_SESSION['la_empresa']['codemp']}'";
		$this->daoRetencion = FabricaDao::CrearDAO("C", "sigesp_empresa", '', $strPk);
		$ls_estretiva = $this->daoRetencion->estretiva;
		if($ls_estretiva =='C')
		{
			return false;		
		}
		else
		{
			return true;					
		}
	} 	
	
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function buscarDatos($codemp, $as_fecdes, $as_fechas, $as_prov_bene, $as_cat_prov, $as_cat_bene)
	{
	  $ls_criterio = "";
	  $ls_criterio2 = "";
	  $ls_codprovdes = "";
	  $ls_codprovhas = "";
	  $ls_codbenedes = "";
	  $ls_codbenedes = "";
	  
	  if ($as_fecdes!='' && $as_fechas!='') {
	  	 $as_fecdes = convertirFechaBd($as_fecdes);
	     $as_fechas = convertirFechaBd($as_fechas);
		 }
		 	  
	  switch($as_prov_bene)
	  {
		case "P":
			$ls_codprovdes = $as_cat_prov;
			$ls_codprovhas = $as_cat_bene;
		break;

		case "B":
			$ls_cedbenedes = $as_cat_prov;
			$ls_cedbenehas = $as_cat_bene;
		break;
	  }
	  
	  if($ls_codprovdes != "")
	  {
		  $ls_criterio = $ls_criterio."	AND cxp_solicitudes.cod_pro >= '".$ls_codprovdes."' ";
		  $ls_criterio2 = $ls_criterio2." AND scb_movbco.cod_pro >= '".$ls_codprovdes."' ";
	  }
	  if($ls_codprovhas != "")
	  {
		  $ls_criterio = $ls_criterio."	AND cxp_solicitudes.cod_pro <= '".$ls_codprovhas."' ";
		  $ls_criterio2 = $ls_criterio2." AND scb_movbco.cod_pro <= '".$ls_codprovhas."' ";
	  }
	  if($ls_cedbenedes != "")
	  {
		  $ls_criterio = $ls_criterio."	AND cxp_solicitudes.ced_bene >= '".$ls_cedbenedes."' ";
		  $ls_criterio2=$ls_criterio2."	AND scb_movbco.ced_bene >= '".$ls_cedbenedes."' ";
	  }
	  if($ls_cedbenehas != "")
	  {
		  $ls_criterio = $ls_criterio."	AND cxp_solicitudes.ced_bene <= '".$ls_cedbenehas."' ";
		  $ls_criterio2=$ls_criterio2."	AND scb_movbco.ced_bene <= '".$ls_cedbenehas."' ";
	  }

		$cadenasql = " 	SELECT DISTINCT cxp_solicitudes.numsol as numero, cxp_solicitudes.consol as concepto, ".
					 " 					cxp_rd.procede as procede  ".
             		 " 	FROM cxp_solicitudes, cxp_dt_solicitudes, cxp_rd, cxp_rd_deducciones, sigesp_deducciones ".
					 " 	WHERE cxp_solicitudes.codemp= '".$codemp."' ".
					 " 	AND sigesp_deducciones.islr = 1 ".
					 " 	AND cxp_solicitudes.fecemisol BETWEEN '".$as_fecdes."' AND '".$as_fechas."' ".
					 	$ls_criterio.
					 " 	AND cxp_solicitudes.estprosol<>'A'".
					 " 	AND cxp_solicitudes.codemp = cxp_dt_solicitudes.codemp ".
					 " 	AND cxp_solicitudes.cod_pro = cxp_dt_solicitudes.cod_pro ".
					 " 	AND cxp_solicitudes.ced_bene = cxp_dt_solicitudes.ced_bene ".
					 " 	AND cxp_dt_solicitudes.codemp = cxp_rd.codemp ".
					 " 	AND cxp_dt_solicitudes.numrecdoc = cxp_rd.numrecdoc ".
					 " 	AND cxp_dt_solicitudes.codtipdoc = cxp_rd.codtipdoc ".
					 " 	AND cxp_dt_solicitudes.cod_pro = cxp_rd.cod_pro ".
					 " 	AND cxp_dt_solicitudes.ced_bene = cxp_rd.ced_bene ".
					 " 	AND cxp_rd.codemp = cxp_rd_deducciones.codemp ".
					 " 	AND cxp_rd.numrecdoc = cxp_rd_deducciones.numrecdoc ".
					 " 	AND cxp_rd.codtipdoc = cxp_rd_deducciones.codtipdoc ".
					 " 	AND cxp_rd.cod_pro = cxp_rd_deducciones.cod_pro ".
					 " 	AND cxp_rd.ced_bene = cxp_rd_deducciones.ced_bene ".
					 " 	AND cxp_rd_deducciones.codemp = sigesp_deducciones.codemp ".
					 " 	AND cxp_rd_deducciones.codded = sigesp_deducciones.codded ".
					 " 	UNION ".
					 " 	SELECT scb_movbco.numdoc as numero, MAX(scb_movbco.conmov) as concepto, MAX(scb_movbco.procede) as procede ".
					 " 	FROM scb_movbco, sigesp_deducciones, scb_movbco_scg ".
					 " 	WHERE scb_movbco.codemp = '".$codemp."' ".
					 " 	AND scb_movbco.codope = 'CH' ".
					 " 	AND scb_movbco.estmov <> 'A' ".
					 " 	AND scb_movbco.estmov <> 'O' ".
					 " 	AND scb_movbco.monret <> 0 ".
					 " 	AND sigesp_deducciones.islr = 1".
					 " 	AND scb_movbco.fecmov BETWEEN '".$as_fecdes."' AND '".$as_fechas."' ".				 
					 	$ls_criterio2.
					 " 	AND scb_movbco.codemp = scb_movbco_scg.codemp ".
					 " 	AND scb_movbco.codban = scb_movbco_scg.codban ".
					 " 	AND scb_movbco.ctaban = scb_movbco_scg.ctaban ".
					 " 	AND scb_movbco.numdoc = scb_movbco_scg.numdoc ".
					 " 	AND scb_movbco.codope = scb_movbco_scg.codope ".
					 " 	AND scb_movbco.estmov = scb_movbco_scg.estmov ".
					 " 	AND scb_movbco_scg.codemp = sigesp_deducciones.codemp ".
					 " 	AND scb_movbco_scg.codded = sigesp_deducciones.codded ".
					 " 	GROUP BY scb_movbco.numdoc ".
					 " 	UNION ".
					 " 	SELECT cxp_cmp_islr.numsol AS numero, cxp_cmp_islr.consol AS concepto, 'INT' AS procede".
					 " 	FROM cxp_cmp_islr".
					 " 	WHERE cxp_cmp_islr.codemp = '".$ls_codemp."' ".
					 " 	ORDER BY numero ";	
		//echo $cadenasql;
		//break;
		$conexionbd = ConexionBaseDatos::getInstanciaConexion();
		$resultado = $conexionbd->Execute ( $cadenasql );
		if ($resultado===false)
		{
			$mensaje .= '  ->'.$conexionbd->ErrorMsg();
		}
		return $resultado;
	}
}
?>