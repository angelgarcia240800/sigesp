<?php
$dirsrvrpc = "";
$dirsrvrpc = dirname(__FILE__);
$dirsrvrpc = str_replace("\\","/",$dirsrvrpc);
$dirsrvrpc = str_replace("/modelo/servicio/scb","",$dirsrvrpc); 
require_once ($dirsrvrpc."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvrpc."/modelo/servicio/scb/sigesp_srv_scb_irconciliacion.php");
require_once ($dirsrvrpc."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioConciliacion implements irconciliacion {
	private $daoConciliacion;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioConciliacion() {
		$this->daoConciliacion = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
	}
	
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function buscarConciliaciones($codemp)
	{
		$cadenasql = "	SELECT 	scb_banco.codban as codban, scb_banco.nomban as nomban, scb_ctabanco.ctaban as ctaban, scb_ctabanco.dencta as dencta, ".
                     "			scb_conciliacion.mesano as mesano, scb_conciliacion.salseglib as salseglib, scb_conciliacion.salsegbco as salsegbco, scb_conciliacion.estcon ".
			   		 "	FROM scb_banco, scb_ctabanco, scb_conciliacion ".
			  		 "	WHERE scb_conciliacion.estcon=1 ".
			    	 "	AND scb_banco.codemp='".$codemp."' ". 
					 "	AND scb_banco.codban=scb_ctabanco.codban ".				
					 "	AND scb_banco.codban=scb_conciliacion.codban ". 
					 "	AND scb_ctabanco.codban=scb_conciliacion.codban ".
					 "	AND scb_ctabanco.ctaban=scb_conciliacion.ctaban";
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