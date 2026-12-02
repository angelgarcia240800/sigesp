<?php
$dirsrvsfp = "";
$dirsrvsfp = dirname(__FILE__);
$dirsrvsfp = str_replace("\\","/",$dirsrvsfp);
$dirsrvsfp = str_replace("/modelo/servicio/sfp","",$dirsrvsfp);
require_once ($dirsrvsfp."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvsfp."/modelo/servicio/sfp/sigesp_srv_sfp_iconfiguracionplan.php");

class ServicioConfiguracionPlan implements IConfiguracionPlan{
	private $daoPlan;
	
	public function ServicioConfiguracionPlan() {
		$this->daoPlan = null;
	}
	
	public function guardarPlan($codemp,$anpresupuesto,$arrjson,$ultimo=false) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		switch ($arrjson->numest) {
			case "1":
				$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro1");
				$this->daoPlan->setData($arrjson->datos[0]);
				$this->daoPlan->codemp          = $codemp;
				$this->daoPlan->ano_presupuesto = $anpresupuesto;
				$this->daoPlan->incluir();
				break;
			case "2":
				$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro2");
				$this->daoPlan->setData($arrjson->datos[0]);
				$this->daoPlan->codemp          = $codemp;
				$this->daoPlan->ano_presupuesto = $anpresupuesto;
				if($this->daoPlan->incluir()){
					if ($ultimo) {
						$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro3");
						$this->daoPlan->setData($arrjson->datos[0]);
						$this->daoPlan->codemp          = $codemp;
						$this->daoPlan->ano_presupuesto = $anpresupuesto;
						$this->daoPlan->codest3      = "0000000000000000000000000";
						$this->daoPlan->denest3      = "NO TIENE";
						if ($this->daoPlan->incluir()) {
							$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro4");
							$this->daoPlan->setData($arrjson->datos[0]);
							$this->daoPlan->codemp          = $codemp;
							$this->daoPlan->ano_presupuesto = $anpresupuesto;
							$this->daoPlan->codest3      = "0000000000000000000000000";
							$this->daoPlan->codest4      = "0000000000000000000000000";
							$this->daoPlan->denest4      = "NO TIENE";
							if ($this->daoPlan->incluir()) {
								$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro5");
								$this->daoPlan->setData($arrjson->datos[0]);
								$this->daoPlan->codemp          = $codemp;
								$this->daoPlan->ano_presupuesto = $anpresupuesto;
								$this->daoPlan->codest3      = "0000000000000000000000000";
								$this->daoPlan->codest4      = "0000000000000000000000000";
								$this->daoPlan->codest5      = "0000000000000000000000000";
								$this->daoPlan->denest5      = "NO TIENE";
								$this->daoPlan->incluir();
							}
						}
					}
				}
				break;
			case "3":
				$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro3");
				$this->daoPlan->setData($arrjson->datos[0]);
				$this->daoPlan->codemp          = $codemp;
				$this->daoPlan->ano_presupuesto = $anpresupuesto;
				if ($this->daoPlan->incluir()) {
					if ($ultimo) {
						$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro4");
						$this->daoPlan->setData($arrjson->datos[0]);
						$this->daoPlan->codemp          = $codemp;
						$this->daoPlan->ano_presupuesto = $anpresupuesto;
						$this->daoPlan->codest4      = "0000000000000000000000000";
						$this->daoPlan->denest4      = "NO TIENE";
						if ($this->daoPlan->incluir()) {
							$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro5");
							$this->daoPlan->setData($arrjson->datos[0]);
							$this->daoPlan->codemp          = $codemp;
							$this->daoPlan->ano_presupuesto = $anpresupuesto;
							$this->daoPlan->codest4      = "0000000000000000000000000";
							$this->daoPlan->codest5      = "0000000000000000000000000";
							$this->daoPlan->denest5      = "NO TIENE";
							$this->daoPlan->incluir();
						}
					}
				}
				break;
			case "4":
				$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro4");;
				$this->daoPlan->setData($arrjson->datos[0]);
				$this->daoPlan->codemp          = $codemp;
				$this->daoPlan->ano_presupuesto = $anpresupuesto;
				if($this->daoPlan->incluir()){
					if ($ultimo) {
						$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro5");
						$this->daoPlan->setData($arrjson->datos[0]);
						$this->daoPlan->codemp          = $codemp;
						$this->daoPlan->ano_presupuesto = $anpresupuesto;
						$this->daoPlan->codest5      = "0000000000000000000000000";
						$this->daoPlan->denest5      = "NO TIENE";
						if(!$this->daoPlan->incluir()){
							return $this->daoPlan->ErrorMsg();
						}
					}
				}
				else {
					return $this->daoPlan->ErrorMsg();
				}
				break;
			case "5":
				$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro5");;
				$this->daoPlan->setData($arrjson->datos[0]);
				$this->daoPlan->codemp          = $codemp;
				$this->daoPlan->ano_presupuesto = $anpresupuesto;
				$this->daoPlan->incluir();
				break;
		}
		
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
    	
    	return $procesado;
	}
	
	public function buscarPlan($codemp,$anpresupuesto,$objetoJson) {
		$cadenasql = "";
		$conbd     = ConexionBaseDatos::getInstanciaConexion();
		
		if($numest!=1) {
			$arrniveles   = $this->obtenerConfiguracionPlan($codemp, $anpresupuesto);
		}
		
		
		switch ($objetoJson->numest) {
			case "1":
				$cadenasql = "SELECT substr(codest1,length(codest1)-niv.numcar+1,length(codest1) ) as codest1, estcla_p, coduac, denest1
  								FROM spe_estpro1 plan
  								INNER JOIN sfp_conf_niveles niv ON plan.codemp=niv.codemp AND plan.ano_presupuesto=niv.ano_presupuesto
  								WHERE plan.codemp='".$codemp."' AND plan.ano_presupuesto=".$anpresupuesto." and niv.nivel=1 and niv.tipo='PL'";
				break;
			
			case "2":
				$cadenasql = "SELECT substr(codest1,length(codest1)-".$arrniveles[0]["numcar"]."+1,length(codest1) ) as codest1,
       								 substr(codest2,length(codest2)-".$arrniveles[1]["numcar"]."+1,length(codest2) ) as codest2,estcla_p, denest2
									FROM spe_estpro2 plan
									WHERE plan.codemp='".$codemp."' AND plan.ano_presupuesto=".$anpresupuesto." AND codest1='".$objetoJson->cod1."'";
				break;
			
			case "3":
				$cadenasql = "SELECT substr(codest1,length(codest1)-".$arrniveles[0]["numcar"]."+1,length(codest1) ) as codest1,
       								 substr(codest2,length(codest2)-".$arrniveles[1]["numcar"]."+1,length(codest2) ) as codest2,
       								 substr(codest3,length(codest3)-".$arrniveles[2]["numcar"]."+1,length(codest3) ) as codest3,estcla_p, denest3
									FROM spe_estpro3 plan
									WHERE plan.codemp='".$codemp."' AND plan.ano_presupuesto=".$anpresupuesto." AND codest1='".$objetoJson->cod1."' 
									AND codest2='".$objetoJson->cod2."'";
				break;
			
			case "4":
				$cadenasql = "SELECT substr(codest1,length(codest1)-".$arrniveles[0]["numcar"]."+1,length(codest1) ) as codest1,
       								 substr(codest2,length(codest2)-".$arrniveles[1]["numcar"]."+1,length(codest2) ) as codest2,
       								 substr(codest3,length(codest3)-".$arrniveles[2]["numcar"]."+1,length(codest3) ) as codest3,
       								 substr(codest4,length(codest4)-".$arrniveles[3]["numcar"]."+1,length(codest4) ) as codest4,estcla_p, denest4
									FROM spe_estpro4 plan
									WHERE plan.codemp='".$codemp."' AND plan.ano_presupuesto=".$anpresupuesto." AND codest1='".$objetoJson->cod1."' 
									AND codest2='".$objetoJson->cod2."' AND codest3='".$objetoJson->cod3."'";
				break;
				
			case "5":
				$cadenasql = "SELECT substr(codest1,length(codest1)-".$arrniveles[0]["numcar"]."+1,length(codest1) ) as codest1,
       								 substr(codest2,length(codest2)-".$arrniveles[1]["numcar"]."+1,length(codest2) ) as codest2,
       								 substr(codest3,length(codest3)-".$arrniveles[2]["numcar"]."+1,length(codest3) ) as codest3,
       								 substr(codest4,length(codest4)-".$arrniveles[3]["numcar"]."+1,length(codest4) ) as codest4,
       								 substr(codest5,length(codest5)-".$arrniveles[4]["numcar"]."+1,length(codest5) ) as codest5,estcla_p, denest5
									FROM spe_estpro5 plan
									WHERE plan.codemp='".$codemp."' AND plan.ano_presupuesto=".$anpresupuesto." AND codest1='".$objetoJson->cod1."' 
									AND codest2='".$objetoJson->cod2."' AND codest3='".$objetoJson->cod3."' AND codest4='".$objetoJson->cod4."'";
				break;
		}
		
		$data  = $conbd->Execute ( $cadenasql );
		unset($conbd);
		return $data;
	}
	
	public function actualizarPlan($codemp,$anpresupuesto,$arrjson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		switch ($arrjson->numest) {
			case "1":
				foreach ($arrjson->datos as $dataplan) {
					$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro1");
					$this->daoPlan->setData($dataplan);
					$this->daoPlan->codemp          = $codemp;
					$this->daoPlan->ano_presupuesto = $anpresupuesto;
					if (!$this->daoPlan->modificar()) {
						break;
					}
					
				}
				break;
			case "2":
				foreach ($arrjson->datos as $dataplan) {
					$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro2");
					$this->daoPlan->setData($dataplan);
					$this->daoPlan->codemp          = $codemp;
					$this->daoPlan->ano_presupuesto = $anpresupuesto;
					if (!$this->daoPlan->modificar()) {
						break;
					}
				}
				break;
			case "3":
				foreach ($arrjson->datos as $dataplan) {
					$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro3");
					$this->daoPlan->setData($dataplan);
					$this->daoPlan->codemp          = $codemp;
					$this->daoPlan->ano_presupuesto = $anpresupuesto;
					if (!$this->daoPlan->modificar()) {
						break;
					}
				}
				break;
			case "4":
				foreach ($arrjson->datos as $dataplan) {
					$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro4");
					$this->daoPlan->setData($dataplan);
					$this->daoPlan->codemp          = $codemp;
					$this->daoPlan->ano_presupuesto = $anpresupuesto;
					if (!$this->daoPlan->modificar()) {
						break;
					}
				}
				break;
			case "5":
				foreach ($arrjson->datos as $dataplan) {
					$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro5");;
					$this->daoPlan->setData($dataplan);
					$this->daoPlan->codemp          = $codemp;
					$this->daoPlan->ano_presupuesto = $anpresupuesto;
					if (!$this->daoPlan->modificar()) {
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
	
	public function eliminarPlan($codemp,$anpresupuesto,$arrjson,$ultimo=false) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		switch ($arrjson->numest) {
			case "1":
				if (!$this->validarRelaciones($codemp, $anpresupuesto, $arrjson)) {
					$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro1");
					$this->daoPlan->setData($arrjson->datos[0]);
					$this->daoPlan->codemp          = $codemp;
					$this->daoPlan->ano_presupuesto = $anpresupuesto;
					$this->daoPlan->eliminar();
				}
				else {
					return false;
				}
				break;
			case "2":
				if($ultimo){
					$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro5");
					$this->daoPlan->setData($arrjson->datos[0]);
					$this->daoPlan->codemp          = $codemp;
					$this->daoPlan->ano_presupuesto = $anpresupuesto;
					$this->daoPlan->codest3      = "0000000000000000000000000";
					$this->daoPlan->codest4      = "0000000000000000000000000";
					$this->daoPlan->codest5      = "0000000000000000000000000";
					$this->daoPlan->denest5      = "NO TIENE";
					if ($this->daoPlan->eliminar()){
						$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro4");
						$this->daoPlan->setData($arrjson->datos[0]);
						$this->daoPlan->codemp          = $codemp;
						$this->daoPlan->ano_presupuesto = $anpresupuesto;
						$this->daoPlan->codest3      = "0000000000000000000000000";
						$this->daoPlan->codest4      = "0000000000000000000000000";
						$this->daoPlan->denest4      = "NO TIENE";
						if ($this->daoPlan->eliminar()) {
							$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro3");
							$this->daoPlan->setData($arrjson->datos[0]);
							$this->daoPlan->codemp          = $codemp;
							$this->daoPlan->ano_presupuesto = $anpresupuesto;
							$this->daoPlan->codest3      = "0000000000000000000000000";
							$this->daoPlan->denest3      = "NO TIENE";
							if($this->daoPlan->eliminar()){
								$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro2");
								$this->daoPlan->setData($arrjson->datos[0]);
								$this->daoPlan->codemp          = $codemp;
								$this->daoPlan->ano_presupuesto = $anpresupuesto;
								if(!$this->daoPlan->eliminar()){
									return $this->daoPlan->ErrorMsg();
								}
							}
							else{
								return $this->daoPlan->ErrorMsg();
							}
						}
						else{
							return $this->daoPlan->ErrorMsg();
						}
					}
					else{
						$this->daoPlan->ErrorMsg();
					}
				}
				else{
					if (!$this->validarRelaciones($codemp, $anpresupuesto, $arrjson)) {
						$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro2");
						$this->daoPlan->setData($arrjson->datos[0]);
						$this->daoPlan->codemp          = $codemp;
						$this->daoPlan->ano_presupuesto = $anpresupuesto;
						$this->daoPlan->eliminar();
					}
					else {
						return false;
					}
				}
				break;
			case "3":
				if ($ultimo) {
					$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro5");
					$this->daoPlan->setData($arrjson->datos[0]);
					$this->daoPlan->codemp          = $codemp;
					$this->daoPlan->ano_presupuesto = $anpresupuesto;
					$this->daoPlan->codest4      = "0000000000000000000000000";
					$this->daoPlan->codest5      = "0000000000000000000000000";
					$this->daoPlan->denest5      = "NO TIENE";
					if ($this->daoPlan->eliminar()){
						$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro4");
						$this->daoPlan->setData($arrjson->datos[0]);
						$this->daoPlan->codemp          = $codemp;
						$this->daoPlan->ano_presupuesto = $anpresupuesto;
						$this->daoPlan->codest4      = "0000000000000000000000000";
						$this->daoPlan->denest4      = "NO TIENE";
						if ($this->daoPlan->eliminar()) {
							$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro3");
							$this->daoPlan->setData($arrjson->datos[0]);
							$this->daoPlan->codemp          = $codemp;
							$this->daoPlan->ano_presupuesto = $anpresupuesto;
							if(!$this->daoPlan->eliminar()){
								return $this->daoPlan->ErrorMsg();
							}
						}
						else{
							return $this->daoPlan->ErrorMsg();
						}
					}
					else{
						return $this->daoPlan->ErrorMsg();
					}
				}
				else {
					if(!$this->validarRelaciones($codemp, $anpresupuesto, $arrjson)){
						$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro3");
						$this->daoPlan->setData($arrjson->datos[0]);
						$this->daoPlan->codemp          = $codemp;
						$this->daoPlan->ano_presupuesto = $anpresupuesto;
						if(!$this->daoPlan->eliminar()){
							return $this->daoPlan->ErrorMsg();
						}
					}
				}
				break;
			case "4":
				if ($ultimo) {
					$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro5");
					$this->daoPlan->setData($arrjson->datos[0]);
					$this->daoPlan->codemp          = $codemp;
					$this->daoPlan->ano_presupuesto = $anpresupuesto;
					$this->daoPlan->codest5      = "0000000000000000000000000";
					$this->daoPlan->denest5      = "NO TIENE";
					if ($this->daoPlan->eliminar()){
						$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro4");
						$this->daoPlan->setData($arrjson->datos[0]);
						$this->daoPlan->codemp          = $codemp;
						$this->daoPlan->ano_presupuesto = $anpresupuesto;
						if(!$this->daoPlan->eliminar()){
							return $this->daoPlan->ErrorMsg();
						}
					}
					else {
						return $this->daoPlan->ErrorMsg();
					}
				}
				else {
					if (!$this->validarRelaciones($codemp, $anpresupuesto, $arrjson)) {
						$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro4");
						$this->daoPlan->setData($arrjson->datos[0]);
						$this->daoPlan->codemp          = $codemp;
						$this->daoPlan->ano_presupuesto = $anpresupuesto;
						$this->daoPlan->eliminar();
					}
					else {
						return false;
					}
				}
				break;
			case "5":
				if (!$this->validarRelaciones($codemp, $anpresupuesto, $arrjson)) {
					$this->daoPlan = FabricaDao::CrearDAO("N", "spe_estpro5");
					$this->daoPlan->setData($arrjson->datos[0]);
					$this->daoPlan->codemp          = $codemp;
					$this->daoPlan->ano_presupuesto = $anpresupuesto;
					$this->daoPlan->eliminar();
				}
				else {
					return false;
				}
				break;
		}
		
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
    	
    	return $procesado;
	}
	
	public function validarRelaciones($codemp, $anpresupuesto, $arrjson) {
		$existe = false;
		$cadenaSql         = "";
		switch ($arrjson->numest) {
			case "1":
				$cadenaSql = "SELECT codest1
								FROM spe_estpro2
								WHERE codemp = '{$codemp}' AND ano_presupuesto='{$anpresupuesto}' AND
									  codest1 = '{$arrjson->codest1}'";
				break;
			case "2":
				$cadenaSql = "SELECT codest2
								FROM spe_estpro3
								WHERE codemp = '{$codemp}' AND ano_presupuesto='{$anpresupuesto}' AND
									  codest1 = '{$arrjson->codest1}' AND codest2 = '{$arrjson->codest2}'";
				break;
			case "3":
				$cadenaSql = "SELECT codest3
								FROM spe_estpro4
								WHERE codemp = '{$codemp}' AND ano_presupuesto='{$anpresupuesto}' AND
									  codest1 = '{$arrjson->codest1}' AND codest2 = '{$arrjson->codest2}' AND 
									  codest3 = '{$arrjson->codest3}'";
				break;
			case "4":
				$cadenaSql = "SELECT codest4
								FROM spe_estpro5
								WHERE codemp = '{$codemp}' AND ano_presupuesto='{$anpresupuesto}' AND
									  codest1 = '{$arrjson->codest1}' AND codest2 = '{$arrjson->codest2}' AND 
									  codest3 = '{$arrjson->codest3}' AND codest4 = '{$arrjson->codest4}'";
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
	
	public function obtenerConfiguracionPlan($codemp,$anpresupuesto) {
		$conbd     = ConexionBaseDatos::getInstanciaConexion();
		$cadenasql = "select numcar  
    		  		  from sfp_conf_niveles
    		  		  where codemp='{$codemp}' and ano_presupuesto={$anpresupuesto} AND tipo='PL'
    		  		  order by nivel";
		$arrniveles   = array();
		$dataniveles  = $conbd->Execute ( $cadenasql );
		$arrniveles   = $dataniveles->GetArray();
		
		unset($dataniveles);
		unset($conbd);
		
		return $arrniveles;
	}
	
	public function obtenerPlanMostrar($codemp, $anPresupuesto) {
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$arrnivelesPlan    = $this->obtenerConfiguracionPlan($codemp, $anPresupuesto);
		
		switch (count($arrnivelesPlan)) {
			case 1:
				$cadenaSelect .="p1.codest1,substr(p1.codest1,length(p1.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p1.codest1) ) as codigo,p1.denest1 as descripcion";
				$cadenaFrom   .=" INNER JOIN spe_estpro1 as p1 ON p1.codemp=i.codemp and p1.ano_presupuesto=i.ano_presupuesto and p1.codest1=i.codest1";
				break;
			case 2:
				$strCodigo     =$conexionBaseDatos->Concat("substr(p2.codest1,length(p2.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p2.codest1) )","'-'",
														   "substr(p2.codest2,length(p2.codest2)-".$arrnivelesPlan[1]["numcar"]."+1,length(p2.codest2) )");
				$cadenaSelect .="p2.codest1,p2.codest2,{$strCodigo} as codigo,p2.denest2 as descripcion";
				$cadenaFrom   .=" INNER JOIN spe_estpro2 as p2 ON p2.codemp=i.codemp and p2.ano_presupuesto=i.ano_presupuesto and p2.codest1=i.codest1 and p2.codest2=i.codest2";
				break;
			case 3:
				$strCodigo     =$conexionBaseDatos->Concat("substr(p3.codest1,length(p3.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p3.codest1) )","'-'",
														   "substr(p3.codest2,length(p3.codest2)-".$arrnivelesPlan[1]["numcar"]."+1,length(p3.codest2) )","'-'",
														   "substr(p3.codest3,length(p3.codest3)-".$arrnivelesPlan[2]["numcar"]."+1,length(p3.codest3) )");
				$cadenaSelect .="p3.codest1,p3.codest2,p3.codest3,{$strCodigo} as codplan,p3.denest3 as descripcion";
				$cadenaFrom   .=" INNER JOIN spe_estpro3 as p3 ON p3.codemp=i.codemp and p3.ano_presupuesto=i.ano_presupuesto and p3.codest1=i.codest1 and p3.codest2=i.codest2 and p3.codest3=i.codest3";
				break;
			case 4:
				$strCodigo     =$conexionBaseDatos->Concat("substr(p4.codest1,length(p4.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p4.codest1) )","'-'",
														   "substr(p4.codest2,length(p4.codest2)-".$arrnivelesPlan[1]["numcar"]."+1,length(p4.codest2) )","'-'",
														   "substr(p4.codest3,length(p4.codest3)-".$arrnivelesPlan[2]["numcar"]."+1,length(p4.codest3) )","'-'",
														   "substr(p4.codest4,length(p4.codest4)-".$arrnivelesPlan[3]["numcar"]."+1,length(p4.codest4) )");
				$cadenaSelect .="p4.codest1,p4.codest2,p4.codest3,p4.codest4,{$strCodigo} as codigo,p4.denest4 as descripcion";
				$cadenaFrom   .=" INNER JOIN spe_estpro4 as p4 ON p4.codemp=i.codemp and p4.ano_presupuesto=i.ano_presupuesto and p4.codest1=i.codest1 and p4.codest2=i.codest2 and p4.codest3=i.codest3 and p4.codest4=i.codest4";
				break;
		    case 5:
		    	$strCodigo     =$conexionBaseDatos->Concat("substr(p5.codest1,length(p5.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p5.codest1) )","'-'",
														   "substr(p5.codest2,length(p5.codest2)-".$arrnivelesPlan[1]["numcar"]."+1,length(p5.codest2) )","'-'",
														   "substr(p5.codest3,length(p5.codest3)-".$arrnivelesPlan[2]["numcar"]."+1,length(p5.codest3) )","'-'",
														   "substr(p5.codest4,length(p5.codest4)-".$arrnivelesPlan[3]["numcar"]."+1,length(p5.codest4) )","'-'",
														   "substr(p5.codest4,length(p5.codest4)-".$arrnivelesPlan[3]["numcar"]."+1,length(p5.codest4) )");
				$cadenaSelect .="p5.codest1,p5.codest2,p5.codest3,p5.codest4,p5.codest5,{$strCodigo} as codigo,p5.denest5 as descripcion";
				$cadenaFrom   .=" INNER JOIN spe_estpro5 as p5 ON p5.codemp=i.codemp and p5.ano_presupuesto=i.ano_presupuesto and p5.codest1=i.codest1 and p5.codest2=i.codest2 and p5.codest3=i.codest3 and p5.codest4=i.codest4 and p5.codest5=i.codest5";
				break;
		}
		
		$cadenaSql = "SELECT {$cadenaSelect} 
						FROM spe_relacion_es as i {$cadenaFrom} 
						WHERE i.codemp='{$codemp}' and i.ano_presupuesto={$anPresupuesto}";
		$dataSet   = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		return $dataSet;
	}

}