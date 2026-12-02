<?php
$dirsrvsfp = "";
$dirsrvsfp = dirname(__FILE__);
$dirsrvsfp = str_replace("\\","/",$dirsrvsfp);
$dirsrvsfp = str_replace("/modelo/servicio/sfp","",$dirsrvsfp);
require_once ($dirsrvsfp."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvsfp."/modelo/servicio/sfp/sigesp_srv_sfp_iestructuraadministrativa.php");

class ServicioEstructuraAdministrativa implements IEstructuraAdministrativa {
	private $daoEstructuraAdministrativa;
	
	public function ServicioEstructuraAdministrativa() {
		$this->daoEstructuraAdministrativa = null;
	}
	
	public function buscarEstructuraAdministrativa($codemp,$anpresupuesto,$nivel) {
		$cadenaSql         = "";
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSql         = "SELECT * 
								FROM sfp_estructura_ad 
								WHERE codemp='".$codemp."' and ano_presupuesto=".$anpresupuesto." and nivel=".$nivel;		
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		return $dataSet;
	}
	
	public function guardarEstructuraAdministrativa($codemp,$anpresupuesto,$data){
		$procesado = true;
		DaoGenerico::iniciarTrans();
		$this->daoEstructuraAdministrativa = FabricaDao::CrearDAO("N", "sfp_estructura_ad");
		$this->daoEstructuraAdministrativa->setData($data);
		$this->daoEstructuraAdministrativa->codemp          = $codemp;
		$this->daoEstructuraAdministrativa->ano_presupuesto = $anpresupuesto;
		$this->daoEstructuraAdministrativa->incluir();
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}
	
	public function filtrarEstructuraAdministrativa($codemp,$anpresupuesto,$nivel,$codigo) {
		$cadenaSql         = "";
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSql         = "SELECT * 
								FROM sfp_estructura_ad 
								WHERE codemp='".$codemp."' and ano_presupuesto=".$anpresupuesto." and nivel_p=".$nivel." and coduac_p='".$codigo."'";		
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		return $dataSet;
	}
	
	public function actualizarEstructuraAdministrativa($codemp, $anpresupuesto, $arrjson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		
		foreach ($arrjson->datos as $registro) {
			$this->daoEstructuraAdministrativa = FabricaDao::CrearDAO("N", "sfp_estructura_ad");
			$this->daoEstructuraAdministrativa->setData($registro);
			$this->daoEstructuraAdministrativa->codemp          = $codemp;
			$this->daoEstructuraAdministrativa->ano_presupuesto = $anpresupuesto;
			if(!$this->daoEstructuraAdministrativa->modificar()){
				return $this->daoEstructuraAdministrativa->ErrorMsg();
			}
		}
						
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}
	
	public function validarRelaciones($codemp, $anpresupuesto, $registro) {
		$existe = false;
		$cadenaSql         = "SELECT coduac 
  								FROM sfp_estructura_ad 
  								WHERE codemp='{$codemp}' AND ano_presupuesto={$anpresupuesto} AND coduac_p='{$registro->coduac}' AND
  								      nivel_p='{$registro->nivel}'";
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
				
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		if ($dataSet->_numOfRows > 0) {
			$existe = true;
		}
		unset($conexionBaseDatos);
		unset($dataSet);
		return $existe;
	}
	
	public function eliminarEstructuraAdministrativa($codemp,$anpresupuesto,$registro){
		$procesado = true;
		DaoGenerico::iniciarTrans();
		if (!$this->validarRelaciones($codemp, $anpresupuesto, $registro)) {
			$this->daoEstructuraAdministrativa = FabricaDao::CrearDAO("N", "sfp_estructura_ad");
			$this->daoEstructuraAdministrativa->setData($registro);
			$this->daoEstructuraAdministrativa->codemp          = $codemp;
			$this->daoEstructuraAdministrativa->ano_presupuesto = $anpresupuesto;
			$this->daoEstructuraAdministrativa->eliminar();
		}
		else {
			return false;
		}
		
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}
}
?>