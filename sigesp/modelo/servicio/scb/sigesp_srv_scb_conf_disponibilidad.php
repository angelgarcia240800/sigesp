<?php
$dirsrvrpc = "";
$dirsrvrpc = dirname(__FILE__);
$dirsrvrpc = str_replace("\\","/",$dirsrvrpc);
$dirsrvrpc = str_replace("/modelo/servicio/scb","",$dirsrvrpc); 
require_once ($dirsrvrpc."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvrpc."/modelo/servicio/scb/sigesp_srv_scb_iconf_disponibilidad.php");
require_once ($dirsrvrpc."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioDispoFinan implements iconf_disponibilidad 
{
	private $daoDispoFinan;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	private $conexionbd;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioDispoFinan() 
	{
		$this->daoDispoFinan = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
		$this->conexionbd = ConexionBaseDatos::getInstanciaConexion();		
	}
		
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::modificarParametro()
	 */
	public function actualizarDispoFinan($as_estatus)	
	{
		//echo"paso";
		//echo $as_estatus;
		//$tabla='sigesp_empresa';
		//$ls_estatus='';
		$strPk = "codemp='{$_SESSION['la_empresa']['codemp']}'";
		//echo $strPk;
		$this->daoDispoFinan = FabricaDao::CrearDAO("C", "sigesp_empresa", '', $strPk);
		$this->daoDispoFinan->estvaldisfin = $as_estatus;
		$resultado = $this->daoDispoFinan->modificar();
		//echo $resultado;
		if($resultado===false)
		{
			return false;		
		}
		else
		{
			return true;					
		}
	} 	
}
?>