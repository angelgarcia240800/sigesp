<?php
$dirsrvrpc = "";
$dirsrvrpc = dirname(__FILE__);
$dirsrvrpc = str_replace("\\","/",$dirsrvrpc);
$dirsrvrpc = str_replace("/modelo/servicio/scb","",$dirsrvrpc); 
require_once ($dirsrvrpc."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvrpc."/modelo/servicio/scb/sigesp_srv_scb_ispg_x_banco.php");
require_once ($dirsrvrpc."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioCtasPresu implements ispg_x_banco {
	private $daoCtasPresu;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	private $conexionbd;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioCtasPresu() {
		$this->daoCtasPresu = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
		$this->conexionbd = ConexionBaseDatos::getInstanciaConexion();		
	}
	
	public function buscarCtasPresu($codemp,$cuenta,$denominacion)
	{
		$cadenasql = " 	SELECT 	trim(spg_cuentas.spg_cuenta) as spg_cuenta, max(spg_cuentas.denominacion) as denominacion, ". 
					 " 			max(spg_cuentas.estcla) as estcla, max(spg_cuentas.status) as status ".
					 " 	FROM spg_cuentas ".
					 " 	WHERE spg_cuentas.codemp='".$codemp."' ".
					 "  AND spg_cuentas.spg_cuenta LIKE '%".$cuenta."%' ".
					 "  AND spg_cuentas.denominacion LIKE '%".$denominacion."%' ".
				 	 " 	GROUP BY spg_cuenta ".
				 	 " 	ORDER BY spg_cuenta ASC";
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