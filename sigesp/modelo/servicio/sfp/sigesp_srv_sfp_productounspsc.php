<?php
$dirsrvsfp = "";
$dirsrvsfp = dirname(__FILE__);
$dirsrvsfp = str_replace("\\","/",$dirsrvsfp);
$dirsrvsfp = str_replace("/modelo/servicio/sfp","",$dirsrvsfp);
require_once ($dirsrvsfp."/base/librerias/php/general/sigesp_lib_fabricadao.php");

class ServicioProductoUNSPSC {
	private $daoArticulo;
	
	public function ServicioProductoUNSPSC() {
		$this->daoArticulo = null;
	}
	
	public function buscarArticuloSIGESP($codempSIGESP, $codigo, $descripcion ) {
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSql = "SELECT codart, denart, codigo_unspsc as codigo, descripcion
  						FROM siv_articulo 
    						LEFT OUTER JOIN sfp_sncproducto ON codigo_unspsc=codigo 
						WHERE codemp like '%{$codempSIGESP}%' AND
						      codart like '%{$codigo}%' AND 
						      denart like '%{$descripcion}%' 
  						ORDER BY codart";		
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
	
	public function guardarArticuloUNSPSC($codempSIGESP, $codart, $codigoUNSPSC) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		$cadenaPk = "codemp='{$codempSIGESP}' AND codart='{$codart}'";
		$this->daoArticulo = FabricaDao::CrearDAO('C', 'siv_articulo', null, $cadenaPk);
		$this->daoArticulo->codigo_unspsc = $codigoUNSPSC;
		$this->daoArticulo->modificar();
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}

		unset($this->daoArticulo);
		return $procesado;
	}
	
	public function eliminarArticuloUNSPSC($codempSIGESP, $codart) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		$cadenaPk = "codemp='{$codempSIGESP}' AND codart='{$codart}'";
		$this->daoArticulo = FabricaDao::CrearDAO('C', 'siv_articulo', null, $cadenaPk);
		$this->daoArticulo->codigo_unspsc = NULL;
		$this->daoArticulo->modificar();
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}

		unset($this->daoArticulo);
		return $procesado;
	}
	
	
}