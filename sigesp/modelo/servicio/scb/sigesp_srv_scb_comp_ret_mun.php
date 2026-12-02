<?php
$dirsrvrpc = "";
$dirsrvrpc = dirname(__FILE__);
$dirsrvrpc = str_replace("\\","/",$dirsrvrpc);
$dirsrvrpc = str_replace("/modelo/servicio/scb","",$dirsrvrpc); 
require_once ($dirsrvrpc."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvrpc."/modelo/servicio/scb/sigesp_srv_scb_icomp_ret_mun.php");
require_once ($dirsrvrpc."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioComprobante implements icomp_ret_mun 
{
	private $daoComprobante;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioComprobante() 
	{
		$this->daoComprobante = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
	}
	
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function buscarDatos($codemp, $as_fecmes, $as_fecano)
	{
	  	$ls_fecini = "$as_fecano-$as_fecmes-01";
	  	$ls_fecfin = ultimoDiaMes($as_fecmes, $as_fecano);
	  
		$cadenasql = " 	SELECT 	scb_cmp_ret.numcom, scb_cmp_ret.codsujret, scb_cmp_ret.nomsujret, ".
					 " 			scb_cmp_ret.dirsujret, scb_cmp_ret.rif ".
             		 " 	FROM scb_cmp_ret ".
					 " 	WHERE scb_cmp_ret.codemp='".$codemp."' ".
					 " 	AND scb_cmp_ret.fecrep BETWEEN '".$ls_fecini."' AND '".$ls_fecfin."' ".
					 " 	AND scb_cmp_ret.codret='0000000003' ".
					 " 	ORDER BY numcom ASC ";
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