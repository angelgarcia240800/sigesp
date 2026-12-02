<?php
$dirsrvrpc = "";
$dirsrvrpc = dirname(__FILE__);
$dirsrvrpc = str_replace("\\","/",$dirsrvrpc);
$dirsrvrpc = str_replace("/modelo/servicio/scb","",$dirsrvrpc); 
require_once ($dirsrvrpc."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvrpc."/modelo/servicio/scb/sigesp_srv_scb_irelacion_sel_docs.php");
require_once ($dirsrvrpc."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioBanco implements irelacion_sel_docs {
	private $daoBanco;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioBanco() {
		$this->daoBanco = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
	}
	
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function buscarDatos($codemp, $as_codban, $as_ctaban, $as_fecdes, $as_fechas, $as_codope)
	{
	  if ($as_fecdes!='' && $as_fechas!='') 
	  {
	  	 $as_fecdes = convertirFechaBd($as_fecdes);
	     $as_fechas = convertirFechaBd($as_fechas);
		 }
		 
	  if ($as_codope != 'TD')
	  {
	  	 $ls_aux="AND codope='".$as_codope."' ";
	  }
	  else
	  {
	  	 $ls_aux = "";
	  }

		$cadenasql = " 	SELECT 	scb_movbco.codban, scb_movbco.ctaban, scb_movbco.numdoc, ".
					 " 			scb_movbco.codope, scb_movbco.conmov, scb_movbco.numcarord, ".
					 " 			scb_movbco.fecmov, (scb_movbco.monto - scb_movbco.monret) as monto ". 
             		 " 	FROM scb_movbco ".
					 " 	WHERE scb_movbco.codemp='".$codemp."' ".
					 " 	AND scb_movbco.codban='".$as_codban."' ".
					 " 	AND scb_movbco.ctaban='".$as_ctaban."' ".
					 " 	AND scb_movbco.codope!='CH' ".$ls_aux." ". 
					 " 	AND scb_movbco.fecmov BETWEEN '".$as_fecdes."' AND '".$as_fechas."' ".
					 " 	ORDER BY codban ASC ";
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
	
}
?>