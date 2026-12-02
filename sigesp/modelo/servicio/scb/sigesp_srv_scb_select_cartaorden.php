<?php
$dirsrvrpc = "";
$dirsrvrpc = dirname(__FILE__);
$dirsrvrpc = str_replace("\\","/",$dirsrvrpc);
$dirsrvrpc = str_replace("/modelo/servicio/scb","",$dirsrvrpc); 
require_once ($dirsrvrpc."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvrpc."/modelo/servicio/scb/sigesp_srv_scb_iselect_cartaorden.php");
require_once ($dirsrvrpc."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioCartaOrden implements iselect_cartaorden 
{
	private $daoCartaOrden;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	private $conexionbd;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioCartaOrden() 
	{
		$this->daoCartaOrden = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
		$this->conexionbd = ConexionBaseDatos::getInstanciaConexion();		
	}
	
	 /* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarCodigoParametro()
	 */
	public function buscarFormato($codemp) 
	{
		$this->daoCartaOrden = FabricaDao::CrearDAO("N", "scb_cartaorden");
		$dataFor = $this->daoCartaOrden->leerTodos("status", 2);
		unset($this->daoCartaOrden);
		return $dataFor;
	}
	
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::modificarParametro()
	 */
	public function actualizarCartaOrden($as_codigo)	
	{
		$tabla='scb_cartaorden';
		$ls_codigo='';
		$ls_codemp=$this->daoCartaOrden->codemp;
		$cadenasql = " 	SELECT codigo ".
					 " 	FROM scb_cartaorden ". 
					 " 	WHERE codemp='".$_SESSION['la_empresa']['codemp']."' ". 
					 " 	AND status='1'";
		$data = $this->conexionbd->Execute ( $cadenasql );
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionbd->ErrorMsg();
			$this->valido = false;
		}
		else
		{
			if(!$data->EOF)
			{
				$ls_codigo=$data->fields['codigo'];
			}
		}
		if($as_codigo!=$ls_codigo)
		{
			$strPk = "codemp='{$_SESSION['la_empresa']['codemp']}' AND codigo='{$ls_codigo}'";
			$this->daoCartaOrden = FabricaDao::CrearDAO("C", "scb_cartaorden", '', $strPk);
			$this->daoCartaOrden->status = 0 ;
			$resultado = $this->daoCartaOrden->modificar(); 
			if($resultado===false)
			{
				return false;		
			}
			else
			{
				$strPk = "codemp='{$_SESSION['la_empresa']['codemp']}' AND codigo='{$as_codigo}'";
				unset($this->daoCartaOrden);
				$this->daoCartaOrden = FabricaDao::CrearDAO("C", "scb_cartaorden", '', $strPk);
				$this->daoCartaOrden->status = 1 ;
				$resultado = $this->daoCartaOrden->modificar(); 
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
		else
		{
			return true;
		}
	}	
}
?>