<?php
$dirsrvscb = "";
$dirsrvscb = dirname(__FILE__);
$dirsrvscb = str_replace("\\","/",$dirsrvscb);
$dirsrvscb = str_replace("/modelo/servicio/scb","",$dirsrvscb); 
require_once ($dirsrvscb."/base/librerias/php/general/sigesp_lib_fabricadao.php");
//require_once ($dirsrvscb.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrvscb."/modelo/servicio/scb/sigesp_srv_scb_ipago_directo.php");
require_once ($dirsrvscb."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioBanco implements ipago_directo 
{
	private $daoBanco;
	private $daoPagoDirecto;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioBanco() 
	{
		$this->daoBanco = null;
		$this->daoPagoDirecto = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
	}
	
	 /* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function buscarAfectacion($as_reservado, $as_seleccionado, $as_codope) 
	{
		$cadenasql = " 	SELECT 	operacion, denominacion, asignar, aumento, disminucion, precomprometer, comprometer, causar, ".
					 "			pagar, reservado ".
			     	 " 	FROM spg_operaciones ".
				 	 " 	WHERE reservado = ".$as_reservado." ".
					 "	AND operacion = 'CCP' OR operacion = 'PG' ".
					 "	ORDER BY operacion";
	//	echo $cadenasql;
	//	break;		   
		$conexionbd = ConexionBaseDatos::getInstanciaConexion();
		$resultado = $conexionbd->Execute ( $cadenasql );

		unset($conexionbd);
		return($resultado);
	}

}
?>