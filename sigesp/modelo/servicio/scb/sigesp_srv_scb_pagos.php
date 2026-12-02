<?php
$dirsrvrpc = "";
$dirsrvrpc = dirname(__FILE__);
$dirsrvrpc = str_replace("\\","/",$dirsrvrpc);
$dirsrvrpc = str_replace("/modelo/servicio/scb","",$dirsrvrpc); 
require_once ($dirsrvrpc."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvrpc."/modelo/servicio/scb/sigesp_srv_scb_ipagos.php");
require_once ($dirsrvrpc."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioPago implements ipagos {
	private $daoPago;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioPago() {
		$this->daoPago = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
	}
	
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarCodigoParametro()
	 */
	public function buscarProveedores($codemp)
	{
		$cadenasql = "	SELECT 	rpc_proveedor.cod_pro as cod_pro, rpc_proveedor.nompro as nompro, rpc_proveedor.rifpro as rifpro, ".
					 "			rpc_proveedor.dirpro as dirpro ".
					 "	FROM rpc_proveedor ".
					 "	WHERE rpc_proveedor.codemp='".$codemp."' ".
					 "	AND cod_pro<>'----------' ".
					 "	ORDER BY cod_pro ASC";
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
	
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarCodigoParametro()
	 */
	public function buscarBeneficiarios($codemp)
	{
		$cadenasql = "	SELECT 	rpc_beneficiario.ced_bene as ced_bene, rpc_beneficiario.nombene as nombene, ".
					 " 			rpc_beneficiario.dirbene as dirbene ".
					 "	FROM rpc_beneficiario ".
					 "	WHERE rpc_beneficiario.codemp='".$codemp."' ".
					 "	AND ced_bene<>'----------' ".
					 "	ORDER BY ced_bene ASC";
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