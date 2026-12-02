<?php
$dirsrvrpc = "";
$dirsrvrpc = dirname(__FILE__);
$dirsrvrpc = str_replace("\\","/",$dirsrvrpc);
$dirsrvrpc = str_replace("/modelo/servicio/scb","",$dirsrvrpc); 
require_once ($dirsrvrpc."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvrpc."/modelo/servicio/scb/sigesp_srv_scb_iconf.php");
require_once ($dirsrvrpc."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioNumOrdPag implements iconf 
{
	private $daoNumOrdPag;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	private $conexionbd;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioNumOrdPag() 
	{
		$this->daoNumOrdPag = null;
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
		$strPk = "codemp='{$_SESSION['la_empresa']['codemp']}'";
		$this->daoCartaOrden = FabricaDao::CrearDAO("C", "scb_config", '', $strPk);
		$dataFor = $this->daoCartaOrden->buscarCodigo('numordpag', true, 4);
		unset($this->daoCartaOrden);
		return $dataFor - 1;
	}
		
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::modificarParametro()
	 */
	public function actualizarNumOrdPag($as_numordpag)	
	{
		//echo"paso";
		$ls_numordpag='';
		$ls_codemp=$this->daoCartaOrden->codemp;
		$cadenasql = " 	SELECT numordpag ".
					 " 	FROM scb_config ". 
					 " 	WHERE codemp='".$_SESSION['la_empresa']['codemp']."' ". 
					 " 	AND id='1'";
		$data = $this->conexionbd->Execute ( $cadenasql );
		//echo $cadenasql;
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionbd->ErrorMsg();
			$this->valido = false;
		}
		else
		{
			if(!$data->EOF)
			{
				$ls_numordpag=$data->fields['numordpag'];
			}
		}
		if($ls_numordpag==='')
		{
			$strPk = "codemp='{$_SESSION['la_empresa']['codemp']}'";
			//echo $strPk;
			$this->daoNumOrdPag = FabricaDao::CrearDAO("C", "scb_config", '', $strPk);
			$this->daoNumOrdPag->numordpag = $as_numordpag;
			$resultado = $this->daoNumOrdPag->incluir();
			if($resultado===false)
			{
				return false;
			}
			else
			{
				return true;
			}
		}
		else
		{
			$strPk = "codemp='{$_SESSION['la_empresa']['codemp']}'";
			//echo $strPk;
			$this->daoNumOrdPag = FabricaDao::CrearDAO("C", "scb_config", '', $strPk);
			$this->daoNumOrdPag->numordpag = $as_numordpag;
			$resultado = $this->daoNumOrdPag->modificar();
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
}
?>