<?php
$dirsrvrpc = "";
$dirsrvrpc = dirname(__FILE__);
$dirsrvrpc = str_replace("\\","/",$dirsrvrpc);
$dirsrvrpc = str_replace("/modelo/servicio/scb","",$dirsrvrpc); 
require_once ($dirsrvrpc."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvrpc."/modelo/servicio/scb/sigesp_srv_scb_ireg_contables.php");
require_once ($dirsrvrpc."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioCuenta implements ireg_contables {
	private $daoCuentas;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	private $conexionbd;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioCuenta() {
		$this->daoCuentas = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
		$this->conexionbd = ConexionBaseDatos::getInstanciaConexion();		
	}
	
	 /* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarCodigoParametro()
	 */
	/*	public function buscarTipoCuenta($codban,$ctaban) {
		$strPk = "codemp='{$_SESSION['la_empresa']['codemp']}'";
		$this->daoCuentas = FabricaDao::CrearDAO("C", "scb_tipocuenta", '', $strPk);
		$dataFor = $this->daoCuentas->buscarCodigo('nomtipcta', true, 4);
		unset($this->daoCuentas);
		return $dataFor;
	}	*/
	
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function buscarTipoCuenta($as_codban, $as_ctaban)
	{
	  $ls_cadaux = "";
	  
		$cadenasql = "	SELECT 	scb_tipocuenta.nomtipcta as nomtipcta, scb_ctabanco.codtipcta as codtipctabanco, ". 
					 "			scb_ctabanco.codban as codban, scb_ctabanco.ctaban as ctaban ".
					 "	FROM scb_ctabanco, scb_tipocuenta ".
					 "	WHERE scb_tipocuenta.codemp='".$_SESSION["la_empresa"]["codemp"]."' ".
					 "	AND codban='{$as_codban}'".
					 "	AND ctaban='{$as_ctaban}'".
					 "	AND scb_ctabanco.codtipcta=scb_tipocuenta.codtipcta ".
					 "	AND scb_tipocuenta.codtipcta<>'---'";
						//"ORDER BY numdoc ASC";
		
		//echo $cadenasql;
		//break;
		$conexionbd = ConexionBaseDatos::getInstanciaConexion();
		$resultado = $conexionbd->Execute ( $cadenasql );
		if ($resultado===false)
		{
			$mensaje .= '  ->'.$conexionbd->ErrorMsg();
		}
		else
		{
			while((!$resultado->EOF))
			{
				$ls_nomtipcta = $resultado->fields["nomtipcta"];
				$resultado->MoveNext();
			}
		}
		unset($conexionbd);
		unset($resultado);
		return $ls_nomtipcta;
	}
		
}
?>