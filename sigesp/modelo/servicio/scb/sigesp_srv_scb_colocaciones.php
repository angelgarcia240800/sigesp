<?php
$dirsrvscb = "";
$dirsrvscb = dirname(__FILE__);
$dirsrvscb = str_replace("\\","/",$dirsrvscb);
$dirsrvscb = str_replace("/modelo/servicio/scb","",$dirsrvscb); 
require_once ($dirsrvscb."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvscb.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrvscb."/modelo/servicio/scb/sigesp_srv_scb_icolocaciones.php");
require_once ($dirsrvscb."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioBanco implements icolocaciones {
	private $daoBanco;
	private $daoProgramacion;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioBanco() {
		$this->daoBanco = null;
		$this->daoProgramacion = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
	}
	
	 /* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function buscarCtasBancariasDes($as_codbandes, $as_codbanhas, $as_ctasbandes, $as_densbandes) 
	{
		$conexionbd = ConexionBaseDatos::getInstanciaConexion();
	//	$cadena = $conexionbd->Concat('scb_ctabanco.codban',"-",'scb_ctabanco.ctaban');
  	//	$ls_sql_seguridad = " AND trim(sss_permisos_internos.codintper)=trim({$cadena}) ";
		$ls_gestor = $_SESSION["ls_gestor"];
		 if ((strtoupper($ls_gestor) == "MYSQLT") || (strtoupper($ls_gestor) == "MYSQLI"))
		 {
			  $ls_sql_seguridad = " AND trim(sss_permisos_internos.codintper)=trim(CONCAT(scb_ctabanco.codban,'-',scb_ctabanco.ctaban)) ";
		 }
		 else
		 {
			  $ls_sql_seguridad = " AND  trim(sss_permisos_internos.codintper)=trim(scb_ctabanco.codban||'-'||scb_ctabanco.ctaban) ";
		 }
		 
		$cadenasql = "	SELECT 	scb_ctabanco.ctaban as ctaban,scb_ctabanco.dencta as dencta,TRIM(scb_ctabanco.sc_cuenta) as sc_cuenta, ".
					 " 			scg_cuentas.denominacion as denominacion,scb_ctabanco.codban as codban,scb_banco.nomban as nomban, ".
					 " 			scb_ctabanco.codtipcta as codtipcta,scb_tipocuenta.nomtipcta as nomtipcta,scb_ctabanco.fecapr as fecapr, ".
					 " 			scb_ctabanco.feccie as feccie,scb_ctabanco.estact as estact ".
					 " 	FROM scb_ctabanco, scb_tipocuenta, scb_banco, scg_cuentas, sss_permisos_internos ".
				     " 	WHERE scb_ctabanco.codemp='".$_SESSION["la_empresa"]["codemp"]."' ".
				     " 	AND scb_ctabanco.codban BETWEEN '".$as_codbandes."' AND '".$as_codbanhas."' ".
					 " 	AND scb_ctabanco.ctaban like '".$as_ctasbandes."%' ".
					 " 	AND scb_ctabanco.estact='1' ".
					 " 	AND UPPER(scb_ctabanco.dencta) like '%".strtoupper($as_densbandes)."%' ".
					 " 	AND scb_ctabanco.codtipcta=scb_tipocuenta.codtipcta ".
					 " 	AND scb_ctabanco.codban=scb_banco.codban ".
					 " 	AND scb_ctabanco.sc_cuenta=scg_cuentas.sc_cuenta ".
					 " 	AND scb_ctabanco.codemp=scg_cuentas.codemp ".
					 " 	".$ls_sql_seguridad." ".
					 " 	ORDER BY codban ASC ";
		//echo $cadenasql;
		//break;
		$resultado = $conexionbd->Execute ( $cadenasql );
		unset($conexionbd);
		return $resultado;
	}
	
	public function buscarCtasBancariasHas($as_codbandes, $as_codbanhas, $as_ctasbandes, $as_densbandes) 
	{
		$ls_gestor = $_SESSION["ls_gestor"];
		 if ((strtoupper($ls_gestor) == "MYSQLT") || (strtoupper($ls_gestor) == "MYSQLI"))
		 {
			  $ls_sql_seguridad = " AND trim(sss_permisos_internos.codintper)=trim(CONCAT(scb_ctabanco.codban,'-',scb_ctabanco.ctaban)) ";
		 }
		 else
		 {
			  $ls_sql_seguridad = " AND  trim(sss_permisos_internos.codintper)=trim(scb_ctabanco.codban||'-'||scb_ctabanco.ctaban) ";
		 }
		$cadenasql = "	SELECT 	scb_ctabanco.ctaban as ctaban,scb_ctabanco.dencta as dencta,TRIM(scb_ctabanco.sc_cuenta) as sc_cuenta, ".
					 " 			scg_cuentas.denominacion as denominacion,scb_ctabanco.codban as codban,scb_banco.nomban as nomban, ".
					 " 			scb_ctabanco.codtipcta as codtipcta,scb_tipocuenta.nomtipcta as nomtipcta,scb_ctabanco.fecapr as fecapr, ".
					 " 			scb_ctabanco.feccie as feccie,scb_ctabanco.estact as estact ".
					 " 	FROM scb_ctabanco, scb_tipocuenta, scb_banco, scg_cuentas, sss_permisos_internos ".
				     " 	WHERE scb_ctabanco.codemp='".$_SESSION["la_empresa"]["codemp"]."' ".
				     " 	AND scb_ctabanco.codban BETWEEN '".$as_codbandes."' AND '".$as_codbanhas."' ".
					 " 	AND scb_ctabanco.ctaban like '".$as_ctasbandes."%' ".
					 " 	AND scb_ctabanco.estact='1' ".
					 " 	AND UPPER(scb_ctabanco.dencta) like '%".strtoupper($as_densbandes)."%' ".
					 " 	AND scb_ctabanco.codtipcta=scb_tipocuenta.codtipcta ".
					 " 	AND scb_ctabanco.codban=scb_banco.codban ".
					 " 	AND scb_ctabanco.sc_cuenta=scg_cuentas.sc_cuenta ".
					 " 	AND scb_ctabanco.codemp=scg_cuentas.codemp ".
					 " 	".$ls_sql_seguridad." ".
					 " 	ORDER BY codban ASC ";
		//echo $cadenasql;
		//break;
		$conexionbd = ConexionBaseDatos::getInstanciaConexion();
		$resultado = $conexionbd->Execute ( $cadenasql );
		unset($conexionbd);
		return $resultado;
	}
	
}
?>