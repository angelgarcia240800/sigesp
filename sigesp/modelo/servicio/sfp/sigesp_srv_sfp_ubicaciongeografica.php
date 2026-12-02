<?php
$dirsrvsfp = "";
$dirsrvsfp = dirname(__FILE__);
$dirsrvsfp = str_replace("\\","/",$dirsrvsfp);
$dirsrvsfp = str_replace("/modelo/servicio/sfp","",$dirsrvsfp);
require_once ($dirsrvsfp."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvsfp."/modelo/servicio/sfp/sigesp_srv_sfp_iubicaciongeografica.php");

class ServicioUbicacionGeografica implements IUbicacionGeografica {
	private $daoUbicacion;
	
	public function ServicioUbicacionGeografica() {
		$this->daoUbicacion = null;
	}
	
	public function buscarUbicacion($codemp,$anpresupuesto,$objetoJson) {
		$cadenasql = "";
		$conbd     = ConexionBaseDatos::getInstanciaConexion();
		switch ($objetoJson->numest) {
			case "1":
				$cadenasql = "SELECT *
  								FROM sigesp_ub1
  								WHERE codemp='".$codemp."'";
				break;
			
			case "2":
				$cadenasql = "SELECT *
  								FROM sigesp_ub2 
  								WHERE codemp='".$codemp."'  AND codubgeo1='".$objetoJson->cod1."'";
				break;
			
			case "3":
				$cadenasql = "SELECT *
								FROM sigesp_ub3
								WHERE codemp='".$codemp."' AND codubgeo1='".$objetoJson->cod1."' AND codubgeo2='".$objetoJson->cod2."'";
				break;
			
			case "4":
				$cadenasql = "SELECT *
								FROM sigesp_ub4
								WHERE codemp='".$codemp."' AND codubgeo1='".$objetoJson->cod1."' AND codubgeo2='".$objetoJson->cod2."'
									AND codubgeo3='".$objetoJson->cod3."'";
				break;
				
			case "5":
				$cadenasql = "SELECT *
								FROM sigesp_ub5
								WHERE codemp='".$codemp."' AND codubgeo1='".$objetoJson->cod1."' AND codubgeo2='".$objetoJson->cod2."'
									AND codubgeo3='".$objetoJson->cod3."' AND codubgeo4='".$objetoJson->cod4."'";
				break;
				
			case "6":
				$cadenasql = "SELECT *
								FROM sigesp_ub6
								WHERE codemp='".$codemp."' AND codubgeo1='".$objetoJson->cod1."' AND codubgeo2='".$objetoJson->cod2."'
									AND codubgeo3='".$objetoJson->cod3."' AND codubgeo4='".$objetoJson->cod4."' AND codubgeo5='".$objetoJson->cod5."'";
				break;
		}
		$data  = $conbd->Execute ( $cadenasql );
		unset($conbd);
		return $data;
	}
	
	public function guardarUbicacionGeografica($codemp,$anpresupuesto,$arrjson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		switch ($arrjson->numest) {
			case "1":
				$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub1");
				$this->daoUbicacion->setData($arrjson->datos[0]);
				$this->daoUbicacion->codemp          = $codemp;
				$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
				$this->daoUbicacion->incluir();
				break;
			case "2":
				$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub2");
				$this->daoUbicacion->setData($arrjson->datos[0]);
				$this->daoUbicacion->codemp          = $codemp;
				$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
				$this->daoUbicacion->incluir();
				break;
			case "3":
				$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub3");
				$this->daoUbicacion->setData($arrjson->datos[0]);
				$this->daoUbicacion->codemp          = $codemp;
				$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
				$this->daoUbicacion->incluir();
				break;
			case "4":
				$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub4");
				$this->daoUbicacion->setData($arrjson->datos[0]);
				$this->daoUbicacion->codemp          = $codemp;
				$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
				$this->daoUbicacion->incluir();
				break;
			case "5":
				$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub5");
				$this->daoUbicacion->setData($arrjson->datos[0]);
				$this->daoUbicacion->codemp          = $codemp;
				$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
				$this->daoUbicacion->incluir();
				break;
			case "6":
				$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub6");
				$this->daoUbicacion->setData($arrjson->datos[0]);
				$this->daoUbicacion->codemp          = $codemp;
				$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
				$this->daoUbicacion->incluir();
				break;
		}
		
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
    	unset($this->daoUbicacion);
    	return $procesado;
	}
	
	public function actualizarUbicacionGeografica($codemp,$anpresupuesto,$arrjson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		switch ($arrjson->numest) {
			case "1":
				$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub1");
				$this->daoUbicacion->setData($arrjson->datos[0]);
				$this->daoUbicacion->codemp          = $codemp;
				$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
				$this->daoUbicacion->modificar();
				break;
			case "2":
				$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub2");
				$this->daoUbicacion->setData($arrjson->datos[0]);
				$this->daoUbicacion->codemp          = $codemp;
				$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
				$this->daoUbicacion->modificar();
				break;
			case "3":
				$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub3");
				$this->daoUbicacion->setData($arrjson->datos[0]);
				$this->daoUbicacion->codemp          = $codemp;
				$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
				$this->daoUbicacion->modificar();
				break;
			case "4":
				$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub4");
				$this->daoUbicacion->setData($arrjson->datos[0]);
				$this->daoUbicacion->codemp          = $codemp;
				$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
				$this->daoUbicacion->modificar();
				break;
			case "5":
				$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub5");
				$this->daoUbicacion->setData($arrjson->datos[0]);
				$this->daoUbicacion->codemp          = $codemp;
				$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
				$this->daoUbicacion->modificar();
				break;
			case "6":
				$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub6");
				$this->daoUbicacion->setData($arrjson->datos[0]);
				$this->daoUbicacion->codemp          = $codemp;
				$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
				$this->daoUbicacion->modificar();
				break;
		}
		
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
    	unset($this->daoUbicacion);
    	return $procesado;
	}
	
	public function validarRelaciones($codemp, $numest, $objetoJson) {
		$existe = false;
		$cadenasql = "";
		$conbd     = ConexionBaseDatos::getInstanciaConexion();
		switch ($numest) {
			case "1":
				$cadenasql = "SELECT *
  								FROM sigesp_ub2 
  								WHERE codemp='".$codemp."'  AND codubgeo1='".$objetoJson->codubgeo1."'";
				break;
			
			case "2":
				$cadenasql = "SELECT *
								FROM sigesp_ub3
								WHERE codemp='".$codemp."' AND codubgeo1='".$objetoJson->codubgeo1."' AND codubgeo2='".$objetoJson->codubgeo2."'";
				break;
			
			case "3":
				$cadenasql = "SELECT *
								FROM sigesp_ub4
								WHERE codemp='".$codemp."' AND codubgeo1='".$objetoJson->codubgeo1."' AND codubgeo2='".$objetoJson->codubgeo2."'
									AND codubgeo3='".$objetoJson->codubgeo3."'";
				break;
				
			case "4":
				$cadenasql = "SELECT *
								FROM sigesp_ub5
								WHERE codemp='".$codemp."' AND codubgeo1='".$objetoJson->codubgeo1."' AND codubgeo2='".$objetoJson->codubgeo2."'
									AND codubgeo3='".$objetoJson->codubgeo3."' AND codubgeo4='".$objetoJson->codubgeo4."'";
				break;
				
			case "5":
				$cadenasql = "SELECT *
								FROM sigesp_ub6
								WHERE codemp='".$codemp."' AND codubgeo1='".$objetoJson->codubgeo1."' AND codubgeo2='".$objetoJson->codubgeo2."'
									AND codubgeo3='".$objetoJson->codubgeo3."' AND codubgeo4='".$objetoJson->codubgeo4."' AND codubgeo5='".$objetoJson->codubgeo5."'";
				break;
		}
		$conbd->Execute ( $cadenasql );
		if ($data->_numOfRows > 0) {
			$existe = true;
		}
		unset($conbd);
		unset($data);
		
		return $existe;
	}
	
	public function eliminarUbicacionGeografica($codemp,$anpresupuesto,$arrjson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		switch ($arrjson->numest) {
			case "1":
				if (!$this->validarRelaciones($codemp, $arrjson->numest, $arrjson->datos[0])) {
					$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub1");
					$this->daoUbicacion->setData($arrjson->datos[0]);
					$this->daoUbicacion->codemp          = $codemp;
					$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
					if(!$this->daoUbicacion->eliminar()){
						return $this->daoUbicacion->ErrorMsg();
					}
				}
				else {
					return false;
				}
				break;
			case "2":
				if (!$this->validarRelaciones($codemp, $arrjson->numest, $arrjson->datos[0])) {
					$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub2");
					$this->daoUbicacion->setData($arrjson->datos[0]);
					$this->daoUbicacion->codemp          = $codemp;
					$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
					$this->daoUbicacion->eliminar();
				}
				else {
					return false;
				}
				break;
			case "3":
				if (!$this->validarRelaciones($codemp, $arrjson->numest, $arrjson->datos[0])) {
					$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub3");
					$this->daoUbicacion->setData($arrjson->datos[0]);
					$this->daoUbicacion->codemp          = $codemp;
					$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
					$this->daoUbicacion->eliminar();
				}
				else {
					return false;
				}
				break;
			case "4":
				if (!$this->validarRelaciones($codemp, $arrjson->numest, $arrjson->datos[0])) {
					$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub4");
					$this->daoUbicacion->setData($arrjson->datos[0]);
					$this->daoUbicacion->codemp          = $codemp;
					$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
					$this->daoUbicacion->eliminar();
				}
				else {
					return false;
				}
				break;
			case "5":
				if (!$this->validarRelaciones($codemp, $arrjson->numest, $arrjson->datos[0])) {
					$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub5");
					$this->daoUbicacion->setData($arrjson->datos[0]);
					$this->daoUbicacion->codemp          = $codemp;
					$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
					$this->daoUbicacion->eliminar();
				}
				else {
					return false;
				}
				break;
			case "6":
				if (!$this->validarRelaciones($codemp, $arrjson->numest, $arrjson->datos[0])) {
					$this->daoUbicacion = FabricaDao::CrearDAO("N", "sigesp_ub6");
					$this->daoUbicacion->setData($arrjson->datos[0]);
					$this->daoUbicacion->codemp          = $codemp;
					$this->daoUbicacion->ano_presupuesto = $anpresupuesto;
					$this->daoUbicacion->eliminar();
				}
				else {
					return false;
				}
				break;
		}
		
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
    	unset($this->daoUbicacion);
    	return $procesado;
	}
}
