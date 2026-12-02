<?php
$dirsrvrpc = "";
$dirsrvrpc = dirname(__FILE__);
$dirsrvrpc = str_replace("\\","/",$dirsrvrpc);
$dirsrvrpc = str_replace("/modelo/servicio/scb","",$dirsrvrpc); 
require_once ($dirsrvrpc."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvrpc."/modelo/servicio/scb/sigesp_srv_scb_idocumentos.php");
require_once ($dirsrvrpc."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioDocumento implements idocumentos 
{
	private $daoDocumento;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioDocumento() 
	{
		$this->daoDocumento = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
	}
	
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarCodigoParametro()
	 */
	public function buscarConceptos() 
	{
		$this->daoConcepto = FabricaDao::CrearDAO("N", "scb_concepto");
		$datacon = $this->daoConcepto->leerTodos();
		unset($this->daoConcepto);
		return $datacon;
	}
	
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function buscarDocumentos($codemp, $as_codban, $as_ctaban)
	{
		$cadenasql = "	SELECT 	scb_movbco.numdoc as numdoc, scb_movbco.conmov as conmov, ".
					 "			scb_movbco.ctaban as ctaban ".
					 "	FROM scb_movbco ".
					 "	WHERE scb_movbco.codemp='".$codemp."' ".
					 "	AND codban='".$as_codban."' ".
					 "	AND ctaban='".$as_ctaban."' ".
					 "	ORDER BY numdoc ASC";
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
		
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function buscarDatos($codemp, $as_codban, $as_ctaban, $as_numdoc, $as_codope, $as_codconmov, $as_fecdes, $as_fechas, $as_estmov)
	{
	  if ($as_fecdes!='' && $as_fechas!='') 
	  {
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
					 " 	AND scb_movbco.numdoc like '%".$as_numdoc."%' ".
					 " 	AND scb_movbco.codope like '%".$as_codope."%' ".
					 " 	AND scb_movbco.codconmov like '%".$as_codconmov."%' ".
					 " 	AND scb_movbco.fecmov BETWEEN '".$as_fecdes."' AND '".$as_fechas."' ".
					 " 	AND scb_movbco.estmov like '%".$as_estmov."%' ".				 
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