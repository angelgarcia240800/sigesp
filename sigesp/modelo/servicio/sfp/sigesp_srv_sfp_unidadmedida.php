<?php
$dirsrvsfp = "";
$dirsrvsfp = dirname(__FILE__);
$dirsrvsfp = str_replace("\\","/",$dirsrvsfp);
$dirsrvsfp = str_replace("/modelo/servicio/sfp","",$dirsrvsfp);
require_once ($dirsrvsfp."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvsfp."/modelo/servicio/sfp/sigesp_srv_sfp_iunidadmedida.php");

class ServicioUnidadMedida implements IUnidadMedida{
	private $daoUnidadMedida;
	
	public function ServicioUnidadMedida() {
		$this->daoUnidadMedida = null;
	}
	
	public function incluirUnidad($codemp,$objson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		$this->daoUnidadMedida = FabricaDao::CrearDAO('N', 'sig_unidademedidas');
		$this->daoUnidadMedida->setData($objson);
		$this->daoUnidadMedida->codemp          = $codemp;
		if ($objson->genero == '') {
			$this->daoUnidadMedida->genero = 'N';
		}
		$this->daoUnidadMedida->incluir();
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}

		unset($this->daoUnidadMedida);
		return $procesado;
	}
	
	public function buscarCodigoUnidad($codemp) {
		$this->daoUnidadMedida = FabricaDao::CrearDAO('N', 'sig_unidademedidas');
		$this->daoUnidadMedida->codemp  = $codemp;
		$codigo = $this->daoUnidadMedida->buscarCodigo('cod_uni',true,10);
		
		unset($this->daoUnidadMedida);
		return $codigo;
		
	}
	
	public function buscarUnidades($codemp) {
		$this->daoUnidadMedida = FabricaDao::CrearDAO('N', 'sig_unidademedidas');
		$this->daoUnidadMedida->codemp  = $codemp;
		$dataUnidad = $this->daoUnidadMedida->leerTodos('cod_uni',1,$codemp);
		
		unset($this->daoUnidadMedida);
		return $dataUnidad;
	}
	
	public function modificarUnidad($codemp, $objson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		$this->daoUnidadMedida = FabricaDao::CrearDAO('N', 'sig_unidademedidas');
		$this->daoUnidadMedida->setData($objson);
		$this->daoUnidadMedida->codemp  = $codemp;
		if ($objson->genero == '') {
			$this->daoUnidadMedida->genero = 'N';
		}
		$this->daoUnidadMedida->modificar();
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}
	
	public function eliminarUnidad($codemp, $objson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		$this->daoUnidadMedida = FabricaDao::CrearDAO('N', 'sig_unidademedidas');
		$this->daoUnidadMedida->setData($objson);
		$this->daoUnidadMedida->codemp          = $codemp;
		$this->daoUnidadMedida->eliminar();
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}
	
}