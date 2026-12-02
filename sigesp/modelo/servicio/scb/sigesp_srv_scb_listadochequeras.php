<?php
$dirsrvrpc = "";
$dirsrvrpc = dirname(__FILE__);
$dirsrvrpc = str_replace("\\","/",$dirsrvrpc);
$dirsrvrpc = str_replace("/modelo/servicio/scb","",$dirsrvrpc); 
require_once ($dirsrvrpc."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvrpc."/modelo/servicio/scb/sigesp_srv_scb_ilistadochequeras.php");
require_once ($dirsrvrpc."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioCheque implements ilistadochequeras {
	private $daoCheque;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioCheque() {
		$this->daoCheque = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
	}
		
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function buscarCheques($codemp, $as_codban, $as_ctaban)
	{
		$cadenasql = " 	SELECT DISTINCT scb_cheques.numchequera as numchequera, scb_cheques.codban, ". 
					 " 					scb_cheques.ctaban, scb_banco.nomban as nomban, scb_ctabanco.dencta as dencta, ". 
					 " 					scb_tipocuenta.codtipcta as codtipcta, scb_tipocuenta.nomtipcta as nomtipcta ".
					 " 	FROM scb_cheques, scb_banco, scb_ctabanco, scb_tipocuenta ".
					 " 	WHERE scb_cheques.codemp='".$codemp."' ".
					 " 	AND scb_cheques.codemp = scb_banco.codemp ".
					 " 	AND scb_cheques.codemp = scb_ctabanco.codemp ".
					 " 	AND scb_cheques.codban = scb_banco.codban ".
					 " 	AND scb_banco.codban = scb_ctabanco.codban ".
					 " 	AND scb_cheques.ctaban = scb_ctabanco.ctaban ".
					 " 	AND scb_ctabanco.codtipcta = scb_tipocuenta.codtipcta ".
					 " 	AND scb_cheques.codban='{$as_codban}'".
					 " 	AND scb_cheques.ctaban='{$as_ctaban}'".
					 " 	ORDER BY numchequera ASC";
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