<?php
$dirsrvrpc = "";
$dirsrvrpc = dirname(__FILE__);
$dirsrvrpc = str_replace("\\","/",$dirsrvrpc);
$dirsrvrpc = str_replace("/modelo/servicio/scb","",$dirsrvrpc); 
require_once ($dirsrvrpc."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvrpc."/modelo/servicio/scb/sigesp_srv_scb_iselectivos_cheques_co.php");
require_once ($dirsrvrpc."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioSelectivos_cheques_co implements iselectivos_cheques_co {
	private $daoDocumento;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioSelectivos_cheques_co() {
		$this->daoDocumento = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
	}
	
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function buscarDatos($codemp, $as_codban, $as_ctaban, $as_fecdes, $as_fechas)
	{
	  if ($as_fecdes!='' && $as_fechas!='') {
	  	 $as_fecdes = convertirFechaBd($as_fecdes);
	  	 $as_fechas = convertirFechaBd($as_fechas);
		 }

		$cadenasql = " 	SELECT 	scb_movbco.codemp, scb_movbco.codban, scb_movbco.ctaban, scb_movbco.numdoc, ".
					 " 			scb_movbco.codope, scb_movbco.estmov, scb_movbco.cod_pro, scb_movbco.ced_bene, scb_movbco.tipo_destino, ".
					 " 			scb_movbco.nomproben, scb_movbco.codconmov, (scb_movbco.monto - scb_movbco.monret) as monto, ".
					 " 			scb_movbco.fecmov ". 
             		 " 	FROM scb_movbco ".
					 " 	WHERE scb_movbco.codemp='".$codemp."' ".
					 " 	AND scb_movbco.codban='".$as_codban."' ".
					 " 	AND scb_movbco.ctaban='".$as_ctaban."' ".
					 " 	AND ((scb_movbco.codope='CH' OR scb_movbco.codope='ND') AND (scb_movbco.codope<>'DP'))".
					 " 	AND scb_movbco.fecmov BETWEEN '".$as_fecdes."' AND '".$as_fechas."' ".
					 " 	ORDER BY numdoc ASC ";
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