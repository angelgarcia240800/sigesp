<?php
$dirsrvsfp = "";
$dirsrvsfp = dirname(__FILE__);
$dirsrvsfp = str_replace("\\","/",$dirsrvsfp);
$dirsrvsfp = str_replace("/modelo/servicio/sfp","",$dirsrvsfp);
require_once ($dirsrvsfp."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvsfp."/modelo/servicio/sfp/sigesp_srv_sfp_iestructurapresupuestaria.php");

class ServicioEstructuraPresupuestaria implements IEstructuraPresupuestaria{
	private $daoEstructura;
	
	public function ServicioEstructuraPresupuestaria() {
		$this->daoEstructura= null;
	}
	
	public function guardarEstructura($codemp,$anpresupuesto,$arrjson,$ultimo=false) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		switch ($arrjson->numest) {
			case "1":
				$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro1");
				$this->daoEstructura->setData($arrjson->datos[0]);
				$this->daoEstructura->codemp          = $codemp;
				$this->daoEstructura->ano_presupuesto = $anpresupuesto;
				if($this->daoEstructura->incluir()){
					if ($ultimo) {
						$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro2");
						$this->daoEstructura->setData($arrjson->datos[0]);
						$this->daoEstructura->codemp          = $codemp;
						$this->daoEstructura->ano_presupuesto = $anpresupuesto;
						$this->daoEstructura->codestpro2      = "0000000000000000000000000";
						$this->daoEstructura->denestpro2      = "NO TIENE";
						if($this->daoEstructura->incluir()) {
							$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro3");
							$this->daoEstructura->setData($arrjson->datos[0]);
							$this->daoEstructura->codemp          = $codemp;
							$this->daoEstructura->ano_presupuesto = $anpresupuesto;
							$this->daoEstructura->codestpro2      = "0000000000000000000000000";
							$this->daoEstructura->codestpro3      = "0000000000000000000000000";
							$this->daoEstructura->denestpro3      = "NO TIENE";
							if($this->daoEstructura->incluir()) {
								$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro4");
								$this->daoEstructura->setData($arrjson->datos[0]);
								$this->daoEstructura->codemp          = $codemp;
								$this->daoEstructura->ano_presupuesto = $anpresupuesto;
								$this->daoEstructura->codestpro3      = "0000000000000000000000000";
								$this->daoEstructura->codestpro4      = "0000000000000000000000000";
								$this->daoEstructura->denestpro4      = "NO TIENE";
								if($this->daoEstructura->incluir()) {
									$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro5");
									$this->daoEstructura->setData($arrjson->datos[0]);
									$this->daoEstructura->codemp          = $codemp;
									$this->daoEstructura->ano_presupuesto = $anpresupuesto;
									$this->daoEstructura->codestpro4      = "0000000000000000000000000";
									$this->daoEstructura->codestpro5      = "0000000000000000000000000";
									$this->daoEstructura->denestpro5      = "NO TIENE";
									$this->daoEstructura->incluir();
								}
							}
						}
					}
				}
				break;
			case "2":
				$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro2");
				$this->daoEstructura->setData($arrjson->datos[0]);
				$this->daoEstructura->codemp          = $codemp;
				$this->daoEstructura->ano_presupuesto = $anpresupuesto;
				if($this->daoEstructura->incluir()) {
					if ($ultimo) {
						$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro3");
						$this->daoEstructura->setData($arrjson->datos[0]);
						$this->daoEstructura->codemp          = $codemp;
						$this->daoEstructura->ano_presupuesto = $anpresupuesto;
						$this->daoEstructura->codestpro3      = "0000000000000000000000000";
						$this->daoEstructura->denestpro3      = "NO TIENE";
						if($this->daoEstructura->incluir()) {
							$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro4");
							$this->daoEstructura->setData($arrjson->datos[0]);
							$this->daoEstructura->codemp          = $codemp;
							$this->daoEstructura->ano_presupuesto = $anpresupuesto;
							$this->daoEstructura->codestpro3      = "0000000000000000000000000";
							$this->daoEstructura->codestpro4      = "0000000000000000000000000";
							$this->daoEstructura->denestpro4      = "NO TIENE";
							if($this->daoEstructura->incluir()) {
								$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro5");
								$this->daoEstructura->setData($arrjson->datos[0]);
								$this->daoEstructura->codemp          = $codemp;
								$this->daoEstructura->ano_presupuesto = $anpresupuesto;
								$this->daoEstructura->codestpro3      = "0000000000000000000000000";
								$this->daoEstructura->codestpro4      = "0000000000000000000000000";
								$this->daoEstructura->codestpro5      = "0000000000000000000000000";
								$this->daoEstructura->denestpro5      = "NO TIENE";
								$this->daoEstructura->incluir();
							}
						}
					}
				}
				break;
			case "3":
				$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro3");
				$this->daoEstructura->setData($arrjson->datos[0]);
				$this->daoEstructura->codemp          = $codemp;
				$this->daoEstructura->ano_presupuesto = $anpresupuesto;
				if($this->daoEstructura->incluir()) {
					if ($ultimo) {
						$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro4");
						$this->daoEstructura->setData($arrjson->datos[0]);
						$this->daoEstructura->codemp          = $codemp;
						$this->daoEstructura->ano_presupuesto = $anpresupuesto;
						$this->daoEstructura->codestpro4      = "0000000000000000000000000";
						$this->daoEstructura->denestpro4      = "NO TIENE";
						if($this->daoEstructura->incluir()) {
							$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro5");
							$this->daoEstructura->setData($arrjson->datos[0]);
							$this->daoEstructura->codemp          = $codemp;
							$this->daoEstructura->ano_presupuesto = $anpresupuesto;
							$this->daoEstructura->codestpro4      = "0000000000000000000000000";
							$this->daoEstructura->codestpro5      = "0000000000000000000000000";
							$this->daoEstructura->denestpro5      = "NO TIENE";
							$this->daoEstructura->incluir();
						}
					}
				}
				
				break;
			case "4":
				$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro4");
				$this->daoEstructura->setData($arrjson->datos[0]);
				$this->daoEstructura->codemp          = $codemp;
				$this->daoEstructura->ano_presupuesto = $anpresupuesto;
				$this->daoEstructura->incluir();
				if($ultimo) {
					$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro5");
					$this->daoEstructura->setData($arrjson->datos[0]);
					$this->daoEstructura->codemp          = $codemp;
					$this->daoEstructura->ano_presupuesto = $anpresupuesto;
					$this->daoEstructura->codestpro4      = "0000000000000000000000000";
					$this->daoEstructura->codestpro5      = "0000000000000000000000000";
					$this->daoEstructura->denestpro5      = "NO TIENE";
					$this->daoEstructura->incluir();
				}
				break;
			case "5":
				$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro5");
				$this->daoEstructura->setData($arrjson->datos[0]);
				$this->daoEstructura->codemp          = $codemp;
				$this->daoEstructura->ano_presupuesto = $anpresupuesto;
				$this->daoEstructura->incluir();
				break;
		}
		
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
    	unset($this->daoEstructura);
    	return $procesado;
	}
	
	public function actualizarEstructura($codemp, $anpresupuesto, $arrjson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		switch ($arrjson->numest) {
			case "1":
				foreach ($arrjson->datos as $registro) {
					$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro1");
					$this->daoEstructura->setData($registro);
					$this->daoEstructura->codemp          = $codemp;
					$this->daoEstructura->ano_presupuesto = $anpresupuesto;
					$this->daoEstructura->costototal      = number_format($this->daoEstructura->costototal,2,'.','');
					if (!$this->daoEstructura->modificar()) {
						return $this->daoEstructura->ErrorMsg();
						//break;
					}
					
				}
				break;
			case "2":
				foreach ($arrjson->datos as $registro) {
					$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro2");
					$this->daoEstructura->setData($registro);
					$this->daoEstructura->codemp          = $codemp;
					$this->daoEstructura->ano_presupuesto = $anpresupuesto;
					if (!$this->daoEstructura->modificar()) {
						break;
					}
				}
				break;
			case "3":
				foreach ($arrjson->datos as $registro) {
					$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro3");
					$this->daoEstructura->setData($registro);
					$this->daoEstructura->codemp          = $codemp;
					$this->daoEstructura->ano_presupuesto = $anpresupuesto;
					if (!$this->daoEstructura->modificar()) {
						break;
					}
				}
				break;
			case "4":
				foreach ($arrjson->datos as $registro) {
					$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro4");
					$this->daoEstructura->setData($registro);
					$this->daoEstructura->codemp          = $codemp;
					$this->daoEstructura->ano_presupuesto = $anpresupuesto;
					if (!$this->daoEstructura->modificar()) {
						break;
					}
				}
				break;
			case "5":
				foreach ($arrjson->datos as $registro) {
					$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro5");;
					$this->daoEstructura->setData($registro);
					$this->daoEstructura->codemp          = $codemp;
					$this->daoEstructura->ano_presupuesto = $anpresupuesto;
					if (!$this->daoEstructura->modificar()) {
						break;
					}
				}
				break;
		}
		
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
    	
    	return $procesado;
	}
	
	public function eliminarEstructura($codemp,$anpresupuesto,$arrjson,$ultimo=false) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		switch ($arrjson->numest) {
			case "1":
				if (!$this->validarRelaciones($codemp, $anpresupuesto, $arrjson)) {
					$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro1");
					$this->daoEstructura->setData($arrjson->datos[0]);
					$this->daoEstructura->codemp          = $codemp;
					$this->daoEstructura->ano_presupuesto = $anpresupuesto;
					$this->daoEstructura->eliminar();
				}
				else {
					return false;
				}
				break;
			case "2":
				if($ultimo){
					$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro5");
					$this->daoEstructura->setData($arrjson->datos[0]);
					$this->daoEstructura->codemp          = $codemp;
					$this->daoEstructura->ano_presupuesto = $anpresupuesto;
					$this->daoEstructura->codestpro3      = "0000000000000000000000000";
					$this->daoEstructura->codestpro4      = "0000000000000000000000000";
					$this->daoEstructura->codestpro5      = "0000000000000000000000000";
					$this->daoEstructura->denestpro5      = "NO TIENE";
					if($this->daoEstructura->eliminar()){
						$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro4");
						$this->daoEstructura->setData($arrjson->datos[0]);
						$this->daoEstructura->codemp          = $codemp;
						$this->daoEstructura->ano_presupuesto = $anpresupuesto;
						$this->daoEstructura->codestpro3      = "0000000000000000000000000";
						$this->daoEstructura->codestpro4      = "0000000000000000000000000";
						$this->daoEstructura->denestpro4      = "NO TIENE";
						if($this->daoEstructura->eliminar()) {
							$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro3");
							$this->daoEstructura->setData($arrjson->datos[0]);
							$this->daoEstructura->codemp          = $codemp;
							$this->daoEstructura->ano_presupuesto = $anpresupuesto;
							$this->daoEstructura->codestpro3      = "0000000000000000000000000";
							$this->daoEstructura->denestpro3      = "NO TIENE";
							if($this->daoEstructura->eliminar()) {
								$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro2");
								$this->daoEstructura->setData($arrjson->datos[0]);
								$this->daoEstructura->codemp          = $codemp;
								$this->daoEstructura->ano_presupuesto = $anpresupuesto;
								if(!$this->daoEstructura->eliminar()){
									return $this->daoEstructura->ErrorMsg();
								}
							}
							else{
								return $this->daoEstructura->ErrorMsg();
							}
						}
						else{
							return $this->daoEstructura->ErrorMsg();
						}
					}
					else{
						return $this->daoEstructura->ErrorMsg();
					}
				}
				else {
					if (!$this->validarRelaciones($codemp, $anpresupuesto, $arrjson)) {
						$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro2");
						$this->daoEstructura->setData($arrjson->datos[0]);
						$this->daoEstructura->codemp          = $codemp;
						$this->daoEstructura->ano_presupuesto = $anpresupuesto;
						if(!$this->daoEstructura->eliminar()){
							return $this->daoEstructura->ErrorMsg();
						}
					}
					else {
						return false;
					}
				}
				break;
			case "3":
				if($ultimo){
					$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro5");
					$this->daoEstructura->setData($arrjson->datos[0]);
					$this->daoEstructura->codemp          = $codemp;
					$this->daoEstructura->ano_presupuesto = $anpresupuesto;
					$this->daoEstructura->codestpro4      = "0000000000000000000000000";
					$this->daoEstructura->codestpro5      = "0000000000000000000000000";
					$this->daoEstructura->denestpro5      = "NO TIENE";
					if($this->daoEstructura->eliminar()){
						$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro4");
						$this->daoEstructura->setData($arrjson->datos[0]);
						$this->daoEstructura->codemp          = $codemp;
						$this->daoEstructura->ano_presupuesto = $anpresupuesto;
						$this->daoEstructura->codestpro4      = "0000000000000000000000000";
						$this->daoEstructura->denestpro4      = "NO TIENE";
						if($this->daoEstructura->eliminar()) {
							$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro3");
							$this->daoEstructura->setData($arrjson->datos[0]);
							$this->daoEstructura->codemp          = $codemp;
							$this->daoEstructura->ano_presupuesto = $anpresupuesto;
							if(!$this->daoEstructura->eliminar()){
								return $this->daoEstructura->ErrorMsg();
							}
						}
						else{
							return $this->daoEstructura->ErrorMsg();
						}
					}
					else{
						return $this->daoEstructura->ErrorMsg();
					}
				}
				else{
					if (!$this->validarRelaciones($codemp, $anpresupuesto, $arrjson)) {
						$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro3");
						$this->daoEstructura->setData($arrjson->datos[0]);
						$this->daoEstructura->codemp          = $codemp;
						$this->daoEstructura->ano_presupuesto = $anpresupuesto;
						$this->daoEstructura->eliminar();
					}
					else {
						return false;
					}
				}
				break;
			case "4":
				if (!$this->validarRelaciones($codemp, $anpresupuesto, $arrjson)) {
					$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro4");
					$this->daoEstructura->setData($arrjson->datos[0]);
					$this->daoEstructura->codemp          = $codemp;
					$this->daoEstructura->ano_presupuesto = $anpresupuesto;
					$this->daoEstructura->eliminar();
				}
				else {
					return false;
				}
				break;
			case "5":
				if (!$this->validarRelaciones($codemp, $anpresupuesto, $arrjson)) {
					$this->daoEstructura = FabricaDao::CrearDAO("N", "sfp_estpro5");
					$this->daoEstructura->setData($arrjson->datos[0]);
					$this->daoEstructura->codemp          = $codemp;
					$this->daoEstructura->ano_presupuesto = $anpresupuesto;
					$this->daoEstructura->eliminar();
				}
				else {
					return false;
				}
				break;
		}
		
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
    	unset($this->daoEstructura);
    	return $procesado;
	}
	
	public function buscarEstructura($codemp,$anpresupuesto,$objetoJson) {
		$cadenasql  = "";
		$arrniveles = array();
		$conbd      = ConexionBaseDatos::getInstanciaConexion();
		$arrniveles   = $this->obtenerConfiguracionEstructura($codemp, $anpresupuesto);
		
		switch ($objetoJson->numest) {
			case "1":
				$cadenasql = "SELECT substr(codestpro1,length(codestpro1)-".$arrniveles[0]["numcar"]."+1,length(codestpro1) ) as codestpro1,codemp, ano_presupuesto, estcla, denestpro1, fecha_ini, 
       							fecha_fin, responsable, costototal
  								FROM sfp_estpro1
  								WHERE codemp='".$codemp."' AND ano_presupuesto=".$anpresupuesto;
				break;
			
			case "2":
				$cadenasql = "SELECT codemp, ano_presupuesto, substr(codestpro1,length(codestpro1)-".$arrniveles[0]["numcar"]."+1,length(codestpro1) ) as codestpro1, 
									substr(codestpro2,length(codestpro2)-".$arrniveles[1]["numcar"]."+1,length(codestpro2) ) as codestpro2, estcla, denestpro2
  								FROM sfp_estpro2 
  								WHERE codemp='".$codemp."' AND ano_presupuesto=".$anpresupuesto." AND codestpro1='".$objetoJson->cod1."'";
				break;
			
			case "3":
				$cadenasql = "SELECT substr(codestpro1,length(codestpro1)-".$arrniveles[0]["numcar"]."+1,length(codestpro1) ) as codestpro1,
       								 substr(codestpro2,length(codestpro2)-".$arrniveles[1]["numcar"]."+1,length(codestpro2) ) as codestpro2,
       								 substr(codestpro3,length(codestpro3)-".$arrniveles[2]["numcar"]."+1,length(codestpro3) ) as codestpro3,estcla, denestpro3
								FROM sfp_estpro3 
								WHERE codemp='".$codemp."' AND ano_presupuesto=".$anpresupuesto." AND codestpro1='".$objetoJson->cod1."' AND codestpro2='".$objetoJson->cod2."'";
				break;
			
			case "4":
				$cadenasql = "SELECT substr(codestpro1,length(codestpro1)-".$arrniveles[0]["numcar"]."+1,length(codestpro1) ) as codestpro1,
       								 substr(codestpro2,length(codestpro2)-".$arrniveles[1]["numcar"]."+1,length(codestpro2) ) as codestpro2,
       								 substr(codestpro3,length(codestpro3)-".$arrniveles[2]["numcar"]."+1,length(codestpro3) ) as codestpro3,
       								 substr(codestpro4,length(codestpro4)-".$arrniveles[3]["numcar"]."+1,length(codestpro4) ) as codestpro4,estcla, denestpro4
								FROM sfp_estpro4
								WHERE codemp='".$codemp."' AND ano_presupuesto=".$anpresupuesto." AND codestpro1='".$objetoJson->cod1."' AND codestpro2='".$objetoJson->cod2."'
									AND codestpro3='".$objetoJson->cod3."'";
				break;
				
			case "5":
				$cadenasql = "SELECT substr(codestpro1,length(codestpro1)-".$arrniveles[0]["numcar"]."+1,length(codestpro1) ) as codestpro1,
       								 substr(codestpro2,length(codestpro2)-".$arrniveles[1]["numcar"]."+1,length(codestpro2) ) as codestpro2,
       								 substr(codestpro3,length(codestpro3)-".$arrniveles[2]["numcar"]."+1,length(codestpro3) ) as codestpro3,
       								 substr(codestpro4,length(codestpro4)-".$arrniveles[3]["numcar"]."+1,length(codestpro4) ) as codestpro4,
       								 substr(codestpro5,length(codestpro5)-".$arrniveles[4]["numcar"]."+1,length(codestpro5) ) as codestpro5,estcla, denestpro5
								FROM sfp_estpro5
								WHERE codemp='".$codemp."' AND ano_presupuesto=".$anpresupuesto." AND codestpro1='".$objetoJson->cod1."' AND codestpro2='".$objetoJson->cod2."'
									AND codestpro3='".$objetoJson->cod3."' AND codestpro4='".$objetoJson->cod4."'";
				break;
		}
		
		$data  = $conbd->Execute ( $cadenasql );
		unset($conbd);
		return $data;
	}
	
	public function obtenerConfiguracionEstructura($codemp,$anpresupuesto) {
		$conbd     = ConexionBaseDatos::getInstanciaConexion();
		$cadenasql = "select numcar  
    		  		  from sfp_conf_niveles
    		  		  where codemp='{$codemp}' and ano_presupuesto={$anpresupuesto} AND tipo='PR'
    		  		  order by nivel";
		$arrniveles   = array();
		$dataniveles  = $conbd->Execute ( $cadenasql );
		$arrniveles   = $dataniveles->GetArray();
		
		unset($dataniveles);
		unset($conbd);
		
		return $arrniveles;
	}
	
public function validarRelaciones($codemp, $anpresupuesto, $arrjson) {
		$existe = false;
		$cadenaSql         = "";
		switch ($arrjson->numest) {
			case "1":
				$cadenaSql = "SELECT codestpro1
								FROM sfp_estpro2
								WHERE codemp = '{$codemp}' AND ano_presupuesto={$anpresupuesto} AND
									  codestpro1 = '{$arrjson->codestpro1}'";
				break;
			case "2":
				$cadenaSql = "SELECT codestpro2
								FROM sfp_estpro3
								WHERE codemp = '{$codemp}' AND ano_presupuesto={$anpresupuesto} AND
									  codestpro1 = '{$arrjson->codestpro1}' AND codestpro2 = '{$arrjson->codestpro2}'";
				break;
			case "3":
				$cadenaSql = "SELECT codestpro3
								FROM sfp_estpro4
								WHERE codemp = '{$codemp}' AND ano_presupuesto='{$anpresupuesto}' AND
									  codestpro1 = '{$arrjson->codestpro1}' AND codestpro2 = '{$arrjson->codestpro2}' AND 
									  codestpro3 = '{$arrjson->codestpro3}'";
				break;
			case "4":
				$cadenaSql = "SELECT codestpro4
								FROM sfp_estpro5
								WHERE codemp = '{$codemp}' AND ano_presupuesto='{$anpresupuesto}' AND
									  codestpro1 = '{$arrjson->codestpro1}' AND codestpro2 = '{$arrjson->codestpro2}' AND 
									  codestpro3 = '{$arrjson->codestpro3}' AND codestpro4 = '{$arrjson->codestpro4}'";
				break;
		}
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
				
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		if ($dataSet->_numOfRows > 0) {
			$existe = true;
		}
		unset($conexionBaseDatos);
		unset($dataSet);
		return $existe;
	}

}