<?php
$dirsrvsfp = "";
$dirsrvsfp = dirname(__FILE__);
$dirsrvsfp = str_replace("\\","/",$dirsrvsfp);
$dirsrvsfp = str_replace("/modelo/servicio/sfp","",$dirsrvsfp);
require_once ($dirsrvsfp."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvsfp."/modelo/servicio/sfp/sigesp_srv_sfp_iconfiguraciontasa.php");

class ServicioConfiguracionTasa implements IConfiguracionTasa{
	private $daoConfiguracionTasa;
	
	public function ServicioIndicador() {
		$this->daoConfiguracionTasa = null;
	}
	
	public function incluirTasa($codemp, $anPresupuesto, $objson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		$this->daoConfiguracionTasa = FabricaDao::CrearDAO('N', 'spe_conf_tasas');
		$this->daoConfiguracionTasa->setData($objson);
		$this->daoConfiguracionTasa->codemp = $codemp;
		$this->daoConfiguracionTasa->ano_presupuesto  = $anPresupuesto;
		$this->daoConfiguracionTasa->incluir();
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}
	
	public function buscarTasas($paramentros) {
		$this->daoConfiguracionTasa = FabricaDao::CrearDAO('N', 'spe_conf_tasas');
		$dataSet = $this->daoConfiguracionTasa->buscarCampoRestriccion($paramentros);

		unset($this->daoConfiguracionTasa);
		return $dataSet;
	}
	
	public function buscarTasaCatalogo($codemp, $anPresupuesto, $criterio, $valor) {
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSql         = "SELECT cuenta as codigo, denominacion, tipotasa, enero, febrero, marzo, abril, 
       								 mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre 
  								FROM spe_conf_tasas tasa
     								INNER JOIN sigesp_sfp_plancuentas plan ON tasa.codemp=plan.codemp AND 
     								                                          tasa.ano_presupuesto=plan.ano_presupuesto AND 
     								                                          tasa.cuenta=plan.sig_cuenta 
								WHERE tasa.codemp='{$codemp}' AND tasa.ano_presupuesto={$anPresupuesto} AND 
								      {$criterio} LIKE '%{$valor}%'   
								ORDER BY cuenta";		
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		unset($cadenaSql);
		return $dataSet;
	} 
	/*public function buscarIndicadores($codemp) {
		$this->daoIndicador = FabricaDao::CrearDAO('N', 'sig_indicador');
		$this->daoIndicador->codemp  = $codemp;
		$dataMeta = $this->daoIndicador->leerTodos('cod_ind',1,$codemp);
		
		unset($this->daoIndicador);
		return $dataMeta;
	}
	
	public function modificarIndicador($codemp, $objson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		$this->daoIndicador = FabricaDao::CrearDAO('N', 'sig_indicador');
		$this->daoIndicador->setData($objson);
		$this->daoIndicador->codemp          = $codemp;
		$this->daoIndicador->modificar();
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}
	
	public function eliminarIndicador($codemp, $objson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		$this->daoIndicador = FabricaDao::CrearDAO('N', 'sig_indicador');
		$this->daoIndicador->setData($objson);
		$this->daoIndicador->codemp          = $codemp;
		$this->daoIndicador->eliminar();
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}*/
	
}