<?php
$dirsrvsfp = "";
$dirsrvsfp = dirname(__FILE__);
$dirsrvsfp = str_replace("\\","/",$dirsrvsfp);
$dirsrvsfp = str_replace("/modelo/servicio/sfp","",$dirsrvsfp);
require_once ($dirsrvsfp."/base/librerias/php/general/sigesp_lib_fabricadao.php");

class ServicioServicioUNSPSC {
	private $daoServicio;
	
	public function ServicioServicioUNSPSC() {
		$this->daoServicio = null;
	}
	
	public function buscarServicioSIGESP($codempSIGESP, $codigo, $descripcion ) {
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSql = "SELECT codser, denser, codigo_unspsc as codigo, descripcion
  						FROM soc_servicios 
  							LEFT OUTER JOIN sfp_sncproducto ON codigo_unspsc=codigo 
						WHERE codemp like '%{$codempSIGESP}%' AND
						      codser like '%{$codigo}%' AND 
						      denser like '%{$descripcion}%' 
  						ORDER BY codser";		
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		unset($cadenaSql);
		return $dataSet;
	}
	
	public function buscarProductoUNSPSC($codigo, $descripcion) {
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSql         = "SELECT *  
  								FROM sfp_sncproducto
     							WHERE codigo LIKE '%{$codigo}%' AND descripcion LIKE '%{$descripcion}%'";		
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		unset($cadenaSql);
		return $dataSet;
	}
	
	public function guardarServicioUNSPSC($codempSIGESP, $codser, $codigoUNSPSC) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		$cadenaPk = "codemp='{$codempSIGESP}' AND codser='{$codser}'";
		$this->daoServicio = FabricaDao::CrearDAO('C', 'soc_servicios', null, $cadenaPk);
		$this->daoServicio->codigo_unspsc = $codigoUNSPSC;
		$this->daoServicio->modificar();
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}

		unset($this->daoServicio);
		return $procesado;
	}
	
	public function eliminarServicioUNSPSC($codempSIGESP, $codser) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		$cadenaPk = "codemp='{$codempSIGESP}' AND codser='{$codser}'";
		$this->daoServicio = FabricaDao::CrearDAO('C', 'soc_servicios', null, $cadenaPk);
		$this->daoServicio->codigo_unspsc = NULL;
		$this->daoServicio->modificar();
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}

		unset($this->daoServicio);
		return $procesado;
	}
	
	
}