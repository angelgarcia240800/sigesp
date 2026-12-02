<?php
$dirsrvrpc = "";
$dirsrvrpc = dirname(__FILE__);
$dirsrvrpc = str_replace("\\","/",$dirsrvrpc);
$dirsrvrpc = str_replace("/modelo/servicio/scb","",$dirsrvrpc); 
require_once ($dirsrvrpc."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvrpc."/modelo/servicio/scb/sigesp_srv_scb_iretencionesiva.php");
require_once ($dirsrvrpc."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioRetencion implements iretencionesiva {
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
	public function buscarDatos($codemp, $as_fecmes, $as_fecano, $as_fecdes, $as_fechas, $as_prov_bene, $as_cat_prov, $as_cat_bene)
	{
	  $ls_criterio = "";
	  $ls_codprovdes = "";
	  $ls_codprovhas = "";
	  $ls_codbenedes = "";
	  $ls_codbenedes = "";
	  
	  if ($as_fecdes!='' && $as_fechas!='') {
	  	 $as_fecdes = convertirFechaBd($as_fecdes);
	     $as_fechas = convertirFechaBd($as_fechas);
		 }
		 
	  $ls_fecini = $as_fecano-$as_fecmes-01;
	  $ls_fecfin = ultimoDiaMes($as_fecmes, $as_fecano);
	  $ls_periodofiscal = $as_fecano.$as_fecmes;
	  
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
	  }
	  if($ls_codprovhas != "")
	  {
		  $ls_criterio = $ls_criterio."	AND cxp_solicitudes.cod_pro <= '".$ls_codprovhas."' ";
	  }
	  if($ls_cedbenedes != "")
	  {
		  $ls_criterio = $ls_criterio."	AND cxp_solicitudes.ced_bene >= '".$ls_cedbenedes."' ";
	  }
	  if($ls_cedbenehas != "")
	  {
		  $ls_criterio = $ls_criterio."	AND cxp_solicitudes.ced_bene <= '".$ls_cedbenehas."' ";
	  }

		$cadenasql = " 	SELECT DISTINCT scb_cmp_ret.numcom, scb_cmp_ret.fecrep, scb_cmp_ret.nomsujret ".
             		 " 	FROM scb_cmp_ret, scb_dt_cmp_ret, cxp_solicitudes ".
					 " 	WHERE scb_cmp_ret.codemp='".$codemp."' ".
					 " 	AND scb_cmp_ret.codret = '0000000001' ".
					 " 	AND scb_cmp_ret.fecrep BETWEEN '".$as_fecdes."' AND '".$as_fechas."' ".
					 " 	AND scb_cmp_ret.perfiscal = '".$ls_periodofiscal."' ".
					 	$ls_criterio.
					 " 	AND scb_cmp_ret.codemp = scb_dt_cmp_ret.codemp  ".
					 " 	AND scb_cmp_ret.codret = scb_dt_cmp_ret.codret ".
					 " 	AND scb_cmp_ret.numcom = scb_dt_cmp_ret.numcom ".
					 " 	ORDER BY numcom ASC ";
	//	echo $cadenasql;
	//	break;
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