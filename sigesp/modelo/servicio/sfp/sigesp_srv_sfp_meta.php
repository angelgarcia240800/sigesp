<?php
$dirsrvsfp = "";
$dirsrvsfp = dirname(__FILE__);
$dirsrvsfp = str_replace("\\","/",$dirsrvsfp);
$dirsrvsfp = str_replace("/modelo/servicio/sfp","",$dirsrvsfp);
require_once ($dirsrvsfp."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvsfp."/modelo/servicio/sfp/sigesp_srv_sfp_imeta.php");

class ServicioMeta implements IMeta{
	private $daoMeta;
	
	public function ServicioUnidadMedida() {
		$this->daoMeta = null;
	}
	
	public function buscarCodigoMeta($codemp) {
		$this->daoMeta = FabricaDao::CrearDAO('N', 'sig_variables');
		$this->daoMeta->codemp  = $codemp;
		$codigo = $this->daoMeta->buscarCodigo('cod_var',true,10);
		
		unset($this->daoMeta);
		return $codigo;
	}
	
	public function incluirMeta($codemp, $objson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		$this->daoMeta = FabricaDao::CrearDAO('N', 'sig_variables');
		$this->daoMeta->setData($objson);
		$this->daoMeta->codemp  = $codemp;
		$this->daoMeta->incluir();
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}
	
	public function buscarMetas($codemp) {
		$this->daoMeta = FabricaDao::CrearDAO('N', 'sig_variables');
		$this->daoMeta->codemp  = $codemp;
		$dataMeta = $this->daoMeta->leerTodos('cod_var',1,$codemp);
		
		unset($this->daoMeta);
		return $dataMeta;
	}
	
	public function modificarMeta($codemp, $objson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		$this->daoMeta = FabricaDao::CrearDAO('N', 'sig_variables');
		$this->daoMeta->setData($objson);
		$this->daoMeta->codemp          = $codemp;
		$this->daoMeta->modificar();
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}
	
	public function eliminarMeta($codemp, $objson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		$this->daoMeta = FabricaDao::CrearDAO('N', 'sig_variables');
		$this->daoMeta->setData($objson);
		$this->daoMeta->codemp          = $codemp;
		$this->daoMeta->eliminar();
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}
	
	public function function_name() {
		;
	}
	
}