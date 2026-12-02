<?php
$dirsrvsfp = "";
$dirsrvsfp = dirname(__FILE__);
$dirsrvsfp = str_replace("\\","/",$dirsrvsfp);
$dirsrvsfp = str_replace("/modelo/servicio/sfp","",$dirsrvsfp);
require_once ($dirsrvsfp."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvsfp."/modelo/servicio/sfp/sigesp_srv_sfp_ireporte.php");

class ServicioReporte implements IReporte {
	private $daoReporte;
		
	public function ServicioReporte() {
		$this->daoReporte = null;
	}
	
	public function buscarReportes($codemp) {
		$this->daoReporte = FabricaDao::CrearDAO('N', 'sigesp_sfp_reporte');
		$dataReporte = $this->daoReporte->leerTodos();
		unset($this->daoReporte);		
		return $dataReporte;
	}
	
	public function obtenerEncabezado($codemp, $anPresupuesto) {
		$cadenaSql = "select sigesp_empresa.nomorgads, sfp_empresa.nombre  
    		  			from sfp_empresa 
    		  			inner join sigesp_empresa on sfp_empresa.emprin=sigesp_empresa.codemp 
    		  			where sfp_empresa.codemp='{$codemp}'";
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		if(!$dataSet->EOF){
			$arrEnc["codente"] = $codemp; 
			$arrEnc["anopre"]  = $anPresupuesto; 
			$arrEnc["denente"] = $dataSet->fields["nombre"];
			$arrEnc["organo"]  =  $dataSet->fields["nomorgads"]; 
		}
		
		if(is_array($arrEnc)){
			return $arrEnc;
		}
		else{
			return false;	
		}
	}
}
?>