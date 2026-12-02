<?php
$dirctrscg = "";
$dirctrscg = dirname(__FILE__);
$dirctrscg = str_replace("\\","/",$dirctrscg);
$dirsrvrpc = str_replace("/modelo/servicio/scg","",$dirctrscg); 
$dirctrscg = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirctrscg."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirctrscg."/modelo/servicio/sss/sigesp_srv_sss_evento.php");
require_once ($dirctrscg."/modelo/servicio/scg/sigesp_srv_scg_imayor_analitico.php");


/**
 * @author Ingeniero Carlos Zambrano
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioMayorAnalitico implements iMayorAnalitico {
	private $daoPago;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioMayorAnalitico() {
		$this->daoPago = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
	}
	
}
?>