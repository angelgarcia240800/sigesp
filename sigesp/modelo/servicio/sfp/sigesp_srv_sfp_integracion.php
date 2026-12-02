<?php
$dirsrvsfp = "";
$dirsrvsfp = dirname(__FILE__);
$dirsrvsfp = str_replace("\\","/",$dirsrvsfp);
$dirsrvsfp = str_replace("/modelo/servicio/sfp","",$dirsrvsfp);
require_once ($dirsrvsfp."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvsfp."/modelo/servicio/sfp/sigesp_srv_sfp_iintegracion.php");
require_once ($dirsrvsfp."/modelo/servicio/sfp/sigesp_srv_sfp_configuracionplan.php");
require_once ($dirsrvsfp."/modelo/servicio/sfp/sigesp_srv_sfp_estructurapresupuestaria.php");
require_once ($dirsrvsfp.'/modelo/servicio/sfp/sigesp_srv_sfp_configuracionnivel.php');

class ServicioIntegracion implements IIntegracion {
	private $daoIntegracion;
	private $daoIntegracionUnidad;
	private $daoIntegracionUbicacion;
	private $servicioConfiguracionPlan;
	private $servicioEstructuraPresupuestaria;
	private $servicioConfiguracionNivel;
	
	public function ServicioIntegracion() {
		$this->daoIntegracion = null;
		$this->daoIntegracionUnidad = null;
		$this->daoIntegracionUbicacion = null;
		$this->servicioConfiguracionPlan = null;
		$this->servicioConfiguracionNivel = null;
		$this->servicioEstructuraPresupuestaria = null;
	}
	
	public function buscarCodigoIntegracion($codemp, $anPresupuesto) {
		$codigo            = 0; 
		$cadenaSql         = "";
		
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSql = "select max(codinte) as codigo from spe_relacion_es where codemp='".$codemp."' and ano_presupuesto=".$anPresupuesto;      		
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		if ($dataSet->fields ['codigo'] != '') {
			$codigo = agregarUno($dataSet->fields ['codigo']);
		}
				
		unset($dataSet);
		unset($conexionBaseDatos);
		return $codigo;
		
	}
	
	public function guardarIntegracion($codemp, $anPresupuesto, $objetoJson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		$this->daoIntegracion = FabricaDao::CrearDAO("N", "spe_relacion_es");
		$this->daoIntegracion->setData($objetoJson->ArrEst[0]);
		$this->daoIntegracion->codinte         = $this->buscarCodigoIntegracion($codemp, $anPresupuesto);
		$this->daoIntegracion->codemp          = $codemp;
		$this->daoIntegracion->ano_presupuesto = $anPresupuesto;
		if ($this->daoIntegracion->incluir()) {
			$this->daoIntegracionUnidad = FabricaDao::CrearDAO("N", "spe_inte_unadmin");
			$this->daoIntegracionUnidad->setData($objetoJson->DatosAd[0]);
			$this->daoIntegracionUnidad->codinte         = $this->daoIntegracion->codinte;
			$this->daoIntegracionUnidad->codemp          = $codemp;
			$this->daoIntegracionUnidad->ano_presupuesto = $anPresupuesto;
			if ($this->daoIntegracionUnidad->incluir()) {
				switch ($objetoJson->NivelUb) {
					case "1":
						$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub1");
						$this->daoIntegracionUbicacion->setData($objetoJson->DatosUb[0]);
						$this->daoIntegracionUbicacion->codinte         = $this->daoIntegracion->codinte;
						$this->daoIntegracionUbicacion->codemp          = $codemp;
						$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
						$this->daoIntegracionUbicacion->incluir();
					break;
					
					case "2":
						$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub2");
						$this->daoIntegracionUbicacion->setData($objetoJson->DatosUb[0]);
						$this->daoIntegracionUbicacion->codinte         = $this->daoIntegracion->codinte;
						$this->daoIntegracionUbicacion->codemp          = $codemp;
						$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
						$this->daoIntegracionUbicacion->incluir();
					break;
					
					case "3":
						$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub3");
						$this->daoIntegracionUbicacion->setData($objetoJson->DatosUb[0]);
						$this->daoIntegracionUbicacion->codinte         = $this->daoIntegracion->codinte;
						$this->daoIntegracionUbicacion->codemp          = $codemp;
						$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
						$this->daoIntegracionUbicacion->incluir();
					break;
					
					case "4":
						$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub4");
						$this->daoIntegracionUbicacion->setData($objetoJson->DatosUb[0]);
						$this->daoIntegracionUbicacion->codinte         = $this->daoIntegracion->codinte;
						$this->daoIntegracionUbicacion->codemp          = $codemp;
						$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
						$this->daoIntegracionUbicacion->incluir();
					break;
					
					case "5":
						$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub5");
						$this->daoIntegracionUbicacion->setData($objetoJson->DatosUb[0]);
						$this->daoIntegracionUbicacion->codinte         = $this->daoIntegracion->codinte;
						$this->daoIntegracionUbicacion->codemp          = $codemp;
						$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
						$this->daoIntegracionUbicacion->incluir();
					break;
					
					case "6":
						$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub6");
						$this->daoIntegracionUbicacion->setData($objetoJson->DatosUb[0]);
						$this->daoIntegracionUbicacion->codinte         = $this->daoIntegracion->codinte;
						$this->daoIntegracionUbicacion->codemp          = $codemp;
						$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
						$this->daoIntegracionUbicacion->incluir();
					break;
				}
			}
			else{
				//para depuracion
				//return $this->daoIntegracionUnidad->ErrorMsg();
			}
		}
		else{
			//para depuracion
			//return $this->daoIntegracion->ErrorMsg();
		}
		
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}
	
	public function obtenerCondicionIntegracion($codemp, $anpresupuesto, $arrJson) {
		$arrCondicion = array();
		$cadenaSelect = '';
		$cadenaFrom   = '';
		$cadenaWhere  = '';
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$this->servicioConfiguracionPlan = new  ServicioConfiguracionPlan();
		$this->servicioEstructuraPresupuestaria = new  ServicioEstructuraPresupuestaria();
		
		$arrnivelesPlan       = $this->servicioConfiguracionPlan->obtenerConfiguracionPlan($codemp, $anpresupuesto);
		$arrnivelesEstructura = $this->servicioEstructuraPresupuestaria->obtenerConfiguracionEstructura($codemp, $anpresupuesto);
		switch (count($arrnivelesPlan)) {
			case 1:
				$cadenaSelect .=",substr(p1.codest1,length(p1.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p1.codest1) ) as codest1,p1.denest1";
				$cadenaFrom.=" INNER JOIN spe_estpro1 as p1 ON p1.codemp=i.codemp and p1.ano_presupuesto=i.ano_presupuesto and p1.codest1=i.codest1";
				break;
			case 2:
				$cadenaSelect .=",substr(p1.codest1,length(p1.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p1.codest1) ) as codest1,p1.denest1 
				              ,substr(p2.codest2,length(p2.codest2)-".$arrnivelesPlan[1]["numcar"]."+1,length(p2.codest2) ) as codest2,p2.denest2";
				$cadenaFrom.=" INNER JOIN spe_estpro1 as p1 ON p1.codemp=i.codemp and p1.ano_presupuesto=i.ano_presupuesto and p1.codest1=i.codest1
				            INNER JOIN spe_estpro2 as p2 ON p2.codemp=i.codemp and p2.ano_presupuesto=i.ano_presupuesto and p2.codest1=i.codest1 and p2.codest2=i.codest2";
				break;
			case 3:
				$cadenaSelect .=",substr(p1.codest1,length(p1.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p1.codest1) ) as codest1,p1.denest1 
				              ,substr(p2.codest2,length(p2.codest2)-".$arrnivelesPlan[1]["numcar"]."+1,length(p2.codest2) ) as codest2,p2.denest2 
				              ,substr(p3.codest3,length(p3.codest3)-".$arrnivelesPlan[2]["numcar"]."+1,length(p3.codest3) ) as codest3,p3.denest3";
				$cadenaFrom.=" INNER JOIN spe_estpro1 as p1 ON p1.codemp=i.codemp and p1.ano_presupuesto=i.ano_presupuesto and p1.codest1=i.codest1
				            INNER JOIN spe_estpro2 as p2 ON p2.codemp=i.codemp and p2.ano_presupuesto=i.ano_presupuesto and p2.codest1=i.codest1 and p2.codest2=i.codest2  
				            INNER JOIN spe_estpro3 as p3 ON p3.codemp=i.codemp and p3.ano_presupuesto=i.ano_presupuesto and p3.codest1=i.codest1 and p3.codest2=i.codest2 and p3.codest3=i.codest3";
				break;
			case 4:
				$cadenaSelect .=",substr(p1.codest1,length(p1.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p1.codest1) ) as codest1,p1.denest1 
				              ,substr(p2.codest2,length(p2.codest2)-".$arrnivelesPlan[1]["numcar"]."+1,length(p2.codest2) ) as codest2,p2.denest2 
				              ,substr(p3.codest3,length(p3.codest3)-".$arrnivelesPlan[2]["numcar"]."+1,length(p3.codest3) ) as codest3,p3.denest3 
				              ,substr(p4.codest4,length(p4.codest4)-".$arrnivelesPlan[3]["numcar"]."+1,length(p4.codest4) ) as codest4,p4.denest4";
				$cadenaFrom.=" INNER JOIN spe_estpro1 as p1 ON p1.codemp=i.codemp and p1.ano_presupuesto=i.ano_presupuesto and p1.codest1=i.codest1
				            INNER JOIN spe_estpro2 as p2 ON p2.codemp=i.codemp and p2.ano_presupuesto=i.ano_presupuesto and p2.codest1=i.codest1 and p2.codest2=i.codest2  
				            INNER JOIN spe_estpro3 as p3 ON p3.codemp=i.codemp and p3.ano_presupuesto=i.ano_presupuesto and p3.codest1=i.codest1 and p3.codest2=i.codest2 and p3.codest3=i.codest3
				            INNER JOIN spe_estpro4 as p4 ON p4.codemp=i.codemp and p4.ano_presupuesto=i.ano_presupuesto and p4.codest1=i.codest1 and p4.codest2=i.codest2 and p4.codest3=i.codest3 and p4.codest4=i.codest4";
				break;
		    case 5:
				$cadenaSelect .=",substr(p1.codest1,length(p1.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p1.codest1) ) as codest1,p1.denest1 
				              ,substr(p2.codest2,length(p2.codest2)-".$arrnivelesPlan[1]["numcar"]."+1,length(p2.codest2) ) as codest2,p2.denest2 
				              ,substr(p3.codest3,length(p3.codest3)-".$arrnivelesPlan[2]["numcar"]."+1,length(p3.codest3) ) as codest3,p3.denest3 
				              ,substr(p4.codest4,length(p4.codest4)-".$arrnivelesPlan[3]["numcar"]."+1,length(p4.codest4) ) as codest4,p4.denest4
				              ,substr(p5.codest5,length(p5.codest5)-".$arrnivelesPlan[4]["numcar"]."+1,length(p5.codest5) ) as codest5,p5.denest5";
				$cadenaFrom.=" INNER JOIN spe_estpro1 as p1 ON p1.codemp=i.codemp and p1.ano_presupuesto=i.ano_presupuesto and p1.codest1=i.codest1
				            INNER JOIN spe_estpro2 as p2 ON p2.codemp=i.codemp and p2.ano_presupuesto=i.ano_presupuesto and p2.codest1=i.codest1 and p2.codest2=i.codest2  
				            INNER JOIN spe_estpro3 as p3 ON p3.codemp=i.codemp and p3.ano_presupuesto=i.ano_presupuesto and p3.codest1=i.codest1 and p3.codest2=i.codest2 and p3.codest3=i.codest3
				            INNER JOIN spe_estpro4 as p4 ON p4.codemp=i.codemp and p4.ano_presupuesto=i.ano_presupuesto and p4.codest1=i.codest1 and p4.codest2=i.codest2 and p4.codest3=i.codest3 and p4.codest4=i.codest4 
				            INNER JOIN spe_estpro5 as p5 ON p5.codemp=i.codemp and p5.ano_presupuesto=i.ano_presupuesto and p5.codest1=i.codest1 and p5.codest2=i.codest2 and p5.codest3=i.codest3 and p5.codest4=i.codest4 and p5.codest5=i.codest5";
				break;
		}
		
		switch (count($arrnivelesEstructura)) {
			case 1:
				$cadenaSelect .=",substr(e1.codestpro1,length(e1.codestpro1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(e1.codestpro1) ) as codigo,e1.denestpro1 as Descripcion";
				$cadenaFrom.=" INNER JOIN sfp_estpro1 as e1 ON e1.codemp=i.codemp and e1.ano_presupuesto=i.ano_presupuesto and e1.codestpro1=i.codestpro1";
				$cadenaWhere  = " and e1.codestpro1='{$arrJson->codestpro1}'";
				break;
			case 2:
				$strCodigo     =$conexionBaseDatos->Concat("substr(e1.codestpro1,length(e1.codestpro1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(e1.codestpro1) )","'-'",
														   "substr(e2.codestpro2,length(e2.codestpro2)-".$arrnivelesEstructura[1]["numcar"]."+1,length(e2.codestpro2) )");
				$cadenaSelect .=",{$strCodigo} as codigo,e2.denestpro2 as Descripcion
								 ,e1.codestpro1,e1.denestpro1,e2.codestpro2,e2.denestpro2";
				$cadenaFrom.=" INNER JOIN sfp_estpro1 as e1 ON e1.codemp=i.codemp and e1.ano_presupuesto=i.ano_presupuesto and e1.codestpro1=i.codestpro1 
							   INNER JOIN sfp_estpro2 as e2 ON e2.codemp=i.codemp and e2.ano_presupuesto=i.ano_presupuesto and e2.codestpro1=i.codestpro1 and e2.codestpro2=i.codestpro2";
				$cadenaWhere  = " and e1.codestpro1='{$arrJson->codestpro1}' and e2.codestpro2='{$arrJson->codestpro2}'";
				break;
			case 3:
				$strCodigo     =$conexionBaseDatos->Concat("substr(e1.codestpro1,length(e1.codestpro1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(e1.codestpro1) )","'-'",
														   "substr(e2.codestpro2,length(e2.codestpro2)-".$arrnivelesEstructura[1]["numcar"]."+1,length(e2.codestpro2) )","'-'",
														   "substr(e3.codestpro3,length(e3.codestpro3)-".$arrnivelesEstructura[2]["numcar"]."+1,length(e3.codestpro3) )");
				$cadenaSelect .=",{$strCodigo} as codigo,e3.denestpro3 as Descripcion
								 ,e1.codestpro1,e1.denestpro1,e2.codestpro2,e2.denestpro2,e3.codestpro3,e3.denestpro3";
				$cadenaFrom.=" INNER JOIN sfp_estpro1 as e1 ON e1.codemp=i.codemp and e1.ano_presupuesto=i.ano_presupuesto and e1.codestpro1=i.codestpro1 
							   INNER JOIN sfp_estpro2 as e2 ON e2.codemp=i.codemp and e2.ano_presupuesto=i.ano_presupuesto and e2.codestpro1=i.codestpro1 and e2.codestpro2=i.codestpro2
							   INNER JOIN sfp_estpro3 as e3 ON e3.codemp=i.codemp and e3.ano_presupuesto=i.ano_presupuesto and e3.codestpro1=i.codestpro1 and e3.codestpro2=i.codestpro2 and e3.codestpro3=i.codestpro3";
				$cadenaWhere  = " and e1.codestpro1='{$arrJson->codestpro1}' and e2.codestpro2='{$arrJson->codestpro2}' and e3.codestpro3='{$arrJson->codestpro3}'";
				break;
			case 4:
				$strCodigo     =$conexionBaseDatos->Concat("substr(e1.codestpro1,length(e1.codestpro1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(e1.codestpro1) )","'-'",
														   "substr(e2.codestpro2,length(e2.codestpro2)-".$arrnivelesEstructura[1]["numcar"]."+1,length(e2.codestpro2) )","'-'",
														   "substr(e3.codestpro3,length(e3.codestpro3)-".$arrnivelesEstructura[2]["numcar"]."+1,length(e3.codestpro3) )","'-'",
														   "substr(e4.codestpro4,length(e4.codestpro4)-".$arrnivelesEstructura[3]["numcar"]."+1,length(e4.codestpro4) )");
				$cadenaSelect .=",{$strCodigo} as codigo,e4.denestpro4 as Descripcion
								 ,e1.codestpro1,e1.denestpro1,e2.codestpro2,e2.denestpro2,e3.codestpro3,e3.denestpro3
								 ,e4.codestpro4,e4.denestpro4";
				$cadenaFrom.=" INNER JOIN sfp_estpro1 as e1 ON e1.codemp=i.codemp and e1.ano_presupuesto=i.ano_presupuesto and e1.codestpro1=i.codestpro1 
							   INNER JOIN sfp_estpro2 as e2 ON e2.codemp=i.codemp and e2.ano_presupuesto=i.ano_presupuesto and e2.codestpro1=i.codestpro1 and e2.codestpro2=i.codestpro2
							   INNER JOIN sfp_estpro3 as e3 ON e3.codemp=i.codemp and e3.ano_presupuesto=i.ano_presupuesto and e3.codestpro1=i.codestpro1 and e3.codestpro2=i.codestpro2 and e3.codestpro3=i.codestpro3 
							   INNER JOIN sfp_estpro4 as e4 ON e4.codemp=i.codemp and e4.ano_presupuesto=i.ano_presupuesto and e4.codestpro1=i.codestpro1 and e4.codestpro2=i.codestpro2 and e4.codestpro3=i.codestpro3 and e4.codestpro4=i.codestpro4";
				$cadenaWhere  = " and e1.codestpro1='{$arrJson->codestpro1}' and e2.codestpro2='{$arrJson->codestpro2}' and e3.codestpro3='{$arrJson->codestpro3} 
								  and e4.codestpro4='{$arrJson->codestpro4}'";
				break;
		    case 5:
				$strCodigo     =$conexionBaseDatos->Concat("substr(e1.codestpro1,length(e1.codestpro1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(e1.codestpro1) )","'-'",
														   "substr(e2.codestpro2,length(e2.codestpro2)-".$arrnivelesEstructura[1]["numcar"]."+1,length(e2.codestpro2) )","'-'",
														   "substr(e3.codestpro3,length(e3.codestpro3)-".$arrnivelesEstructura[2]["numcar"]."+1,length(e3.codestpro3) )","'-'",
														   "substr(e4.codestpro4,length(e4.codestpro4)-".$arrnivelesEstructura[3]["numcar"]."+1,length(e4.codestpro4) )","'-'",
														   "substr(e5.codestpro5,length(e5.codestpro5)-".$arrnivelesEstructura[4]["numcar"]."+1,length(e5.codestpro5) )");
				$cadenaSelect .=",{$strCodigo} as codigo,e5.denestpro5 as Descripcion
								 ,e1.codestpro1,e1.denestpro1,e2.codestpro2,e2.denestpro2,e3.codestpro3,e3.denestpro3
								 ,e4.codestpro4,e4.denestpro4,e5.codestpro5,e5.denestpro5";
				$cadenaFrom.=" INNER JOIN sfp_estpro1 as e1 ON e1.codemp=i.codemp and e1.ano_presupuesto=i.ano_presupuesto and e1.codestpro1=i.codestpro1 
							   INNER JOIN sfp_estpro2 as e2 ON e2.codemp=i.codemp and e2.ano_presupuesto=i.ano_presupuesto and e2.codestpro1=i.codestpro1 and e2.codestpro2=i.codestpro2
							   INNER JOIN sfp_estpro3 as e3 ON e3.codemp=i.codemp and e3.ano_presupuesto=i.ano_presupuesto and e3.codestpro1=i.codestpro1 and e3.codestpro2=i.codestpro2 and e3.codestpro3=i.codestpro3 
							   INNER JOIN sfp_estpro4 as e4 ON e4.codemp=i.codemp and e4.ano_presupuesto=i.ano_presupuesto and e4.codestpro1=i.codestpro1 and e4.codestpro2=i.codestpro2 and e4.codestpro3=i.codestpro3 and e4.codestpro4=i.codestpro4 
							   INNER JOIN sfp_estpro5 as e5 ON e5.codemp=i.codemp and e5.ano_presupuesto=i.ano_presupuesto and e5.codestpro1=i.codestpro1 and e5.codestpro2=i.codestpro2 and e5.codestpro3=i.codestpro3 and e5.codestpro4=i.codestpro4 and e5.codestpro5=i.codestpro5";
				$cadenaWhere  = " and e1.codestpro1='{$arrJson->codestpro1}' and e2.codestpro2='{$arrJson->codestpro2}' and e3.codestpro3='{$arrJson->codestpro3} 
								  and e4.codestpro4='{$arrJson->codestpro4}' and e5.codestpro5='{$arrJson->codestpro5}'";
				break;
		}
		
		
		$arrCondicion['select'] = $cadenaSelect;
		$arrCondicion['from'] = $cadenaFrom;
		$arrCondicion['where'] = $cadenaWhere;
		
		return $arrCondicion;
	}
	
	public function obtenerIntegracion($codemp,$anPresupuesto,$arrJson) {
		$arrCondicion      = $this->obtenerCondicionIntegracion($codemp, $anPresupuesto, $arrJson);
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSql         = "select distinct i.codinte{$arrCondicion['select']} from spe_relacion_es as i {$arrCondicion['from']} where i.codemp='{$codemp}' and i.ano_presupuesto={$anPresupuesto} {$arrCondicion['where']} ";		
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		return $dataSet;
	}
	
	public function buscarIntegracionUbicaciones($codemp,$anopresupuesto,$codint) {
		$arrUbicacion = array();
		$cadenaSql    = "";
		$this->servicioConfiguracionNivel = new ServicioConfiguracionNivel();
		$cantidadNiveles = $this->servicioConfiguracionNivel->obtenerCantidadNiveles($codemp, $anopresupuesto, 'UG');
		switch ($cantidadNiveles) {
			case '1':
				$cadenaSql = "select spe_int_ub1.codubgeo1,sigesp_ub1.denominacion
								from spe_int_ub1 
								inner join sigesp_ub1 on spe_int_ub1.codubgeo1=sigesp_ub1.codubgeo1  
											and spe_int_ub1.codemp=sigesp_ub1.codemp 
								inner join spe_relacion_es on spe_int_ub1.codinte=spe_relacion_es.codinte
											and spe_int_ub1.codemp=spe_relacion_es.codemp 
											and spe_int_ub1.ano_presupuesto=spe_relacion_es.ano_presupuesto       
								where spe_relacion_es.codinte={$codint} and spe_relacion_es.codemp='{$codemp}' 
									  and spe_relacion_es.ano_presupuesto={$anopresupuesto}";
				break;
			
			case '2':
				$cadenaSql = "select spe_int_ub2.codubgeo2,spe_int_ub2.codubgeo1,sigesp_ub2.denominacion
								from spe_int_ub2 
								inner join sigesp_ub2 on spe_int_ub2.codubgeo1=sigesp_ub2.codubgeo1 
											and spe_int_ub2.codubgeo2=sigesp_ub2.codubgeo2
											and spe_int_ub2.codemp=sigesp_ub2.codemp 
								inner join spe_relacion_es on spe_int_ub2.codinte=spe_relacion_es.codinte
											and spe_int_ub2.codemp=spe_relacion_es.codemp 
											and spe_int_ub2.ano_presupuesto=spe_relacion_es.ano_presupuesto       
								where spe_relacion_es.codinte={$codint} and spe_relacion_es.codemp='{$codemp}' 
									  and spe_relacion_es.ano_presupuesto={$anopresupuesto}";
				break;
			
			case '3':
				$cadenaSql = "select spe_int_ub3.codubgeo3,spe_int_ub3.codubgeo2,spe_int_ub3.codubgeo1,sigesp_ub3.denominacion
								from spe_int_ub3 
								inner join sigesp_ub3 on spe_int_ub3.codubgeo1=sigesp_ub3.codubgeo1 
											and spe_int_ub3.codubgeo2=sigesp_ub3.codubgeo2
											and spe_int_ub3.codubgeo3=sigesp_ub3.codubgeo3  
											and spe_int_ub3.codemp=sigesp_ub3.codemp 
								inner join spe_relacion_es on spe_int_ub3.codinte=spe_relacion_es.codinte
											and spe_int_ub3.codemp=spe_relacion_es.codemp 
											and spe_int_ub3.ano_presupuesto=spe_relacion_es.ano_presupuesto      
								where spe_relacion_es.codinte={$codint} and spe_relacion_es.codemp='{$codemp}' 
								      and spe_relacion_es.ano_presupuesto={$anopresupuesto}";
				break;
			
			case '4':
				$cadenaSql = "select spe_int_ub4.codubgeo4,spe_int_ub4.codubgeo2,spe_int_ub4.codubgeo3,spe_int_ub4.codubgeo1,sigesp_ub4.denominacion
								from spe_int_ub4 
								inner join sigesp_ub4 on spe_int_ub4.codubgeo1=sigesp_ub4.codubgeo1
											and spe_int_ub4.codubgeo2=sigesp_ub4.codubgeo2
											and spe_int_ub4.codubgeo3=sigesp_ub4.codubgeo3 and spe_int_ub4.codubgeo4=sigesp_ub4.codubgeo4
								inner join spe_relacion_es on spe_int_ub4.codinte=spe_relacion_es.codinte
											and spe_int_ub4.codemp=spe_relacion_es.codemp 
											and spe_int_ub4.ano_presupuesto=spe_relacion_es.ano_presupuesto       
								where spe_relacion_es.codinte={$codint} and spe_relacion_es.codemp='{$codemp}' 
								      and spe_relacion_es.ano_presupuesto={$anopresupuesto}";
				break;
				
			case '5':
				$cadenaSql = "select spe_int_ub5.codubgeo5,spe_int_ub5.codubgeo4,spe_int_ub5.codubgeo3,spe_int_ub5.codubgeo2,spe_int_ub5.codubgeo1,sigesp_ub5.denominacion
								from spe_int_ub5 
								inner join sigesp_ub5 on spe_int_ub5.codubgeo1=sigesp_ub5.codubgeo1 
											and spe_int_ub5.codubgeo2=sigesp_ub5.codubgeo2 and spe_int_ub5.codubgeo3=sigesp_ub5.codubgeo3 
											and spe_int_ub5.codubgeo4=sigesp_ub5.codubgeo4 and spe_int_ub5.codubgeo5=sigesp_ub5.codubgeo5 
											and spe_int_ub5.codemp=sigesp_ub5.codemp 
								inner join spe_relacion_es on spe_int_ub5.codinte=spe_relacion_es.codinte and spe_int_ub5.codemp=spe_relacion_es.codemp
											and spe_int_ub5.ano_presupuesto=spe_relacion_es.ano_presupuesto      
								where spe_relacion_es.codinte={$codint} and spe_relacion_es.codemp='{$codemp}' 
								      and spe_relacion_es.ano_presupuesto={$anopresupuesto}";
				break;
			
		}
		
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
				
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		$arrUbicacion[0] = $dataSet;
		$arrUbicacion[1] = $cantidadNiveles;
		
		return $arrUbicacion;
	}
	
	public function buscarIntegracionUnidades($codemp,$anPresupuesto,$codint) {
		$cadenaSql = "select spe_inte_unadmin.coduac,sfp_estructura_ad.denuac,sfp_estructura_ad.nivel 
						from spe_inte_unadmin 
						inner join sfp_estructura_ad on spe_inte_unadmin.coduac=sfp_estructura_ad.coduac 
									and spe_inte_unadmin.nivel=sfp_estructura_ad.nivel and spe_inte_unadmin.codemp=sfp_estructura_ad.codemp 
						where spe_inte_unadmin.codinte ={$codint} and spe_inte_unadmin.codemp='{$codemp}' and 
						      spe_inte_unadmin.ano_presupuesto={$anPresupuesto}";
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
				
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		return $dataSet;
	}
	
	public function buscarTodosImprimir($codemp, $anpresupuesto) {
		$arrCondicion = $this->obtenerCondicionIntegracionImprimir($codemp, $anpresupuesto);
		$cadenaSql         = "select distinct i.codinte{$arrCondicion['select']},i.codestpro1, i.estcla 
									from spe_relacion_es as i {$arrCondicion['from']} 
									where i.codemp='{$codemp}' and i.ano_presupuesto={$anpresupuesto}  {$arrCondicion['where']} 
									ORDER BY i.codestpro1, i.estcla";
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		return $dataSet;
	}
	
	public function obtenerCondicionIntegracionImprimir($codemp, $anpresupuesto) {
		$arrCondicion = array();
		$cadenaSelect = '';
		$cadenaFrom   = '';
		$cadenaWhere  = '';
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$this->servicioConfiguracionPlan = new  ServicioConfiguracionPlan();
		$this->servicioEstructuraPresupuestaria = new  ServicioEstructuraPresupuestaria();
		$this->servicioConfiguracionNivel = new ServicioConfiguracionNivel();
		
		$nivelesUbicacion     = $this->servicioConfiguracionNivel->obtenerCantidadNiveles($codemp, $anpresupuesto, 'UG');
		$arrnivelesPlan       = $this->servicioConfiguracionPlan->obtenerConfiguracionPlan($codemp, $anpresupuesto);
		$arrnivelesEstructura = $this->servicioEstructuraPresupuestaria->obtenerConfiguracionEstructura($codemp, $anpresupuesto);
		
		switch($nivelesUbicacion){
			case '1':
				$nomultimoUbicacion = $this->servicioConfiguracionNivel->obtenerNombreUlitmoNivel($codemp, $anpresupuesto, 'UG');
				$cadenaSelect .=",sigesp_ub1.codubgeo1 as codub, sigesp_ub1.denominacion,'{$nomultimoUbicacion}' as nombrenivelub ";
				$cadenaFrom.="INNER JOIN spe_int_ub1 ON spe_int_ub1.codemp=i.codemp and spe_int_ub1.ano_presupuesto = i.ano_presupuesto and i.codinte=spe_int_ub1.codinte
				              INNER JOIN sigesp_ub1 ON sigesp_ub1.codemp = i.codemp and spe_int_ub1.codubgeo1=sigesp_ub1.codubgeo1";
				break;
				
			case '2':
				$nomultimoUbicacion = $this->servicioConfiguracionNivel->obtenerNombreUlitmoNivel($codemp, $anpresupuesto, 'UG');
				$cadenaSelect .=",sigesp_ub2.codubgeo1,sigesp_ub2.codubgeo2 as codub,sigesp_ub2.denominacion,'{$nomultimoUbicacion}' as nombrenivelub ";
				$cadenaFrom.="INNER JOIN spe_int_ub2 ON spe_int_ub2.codemp=i.codemp and spe_int_ub2.ano_presupuesto = i.ano_presupuesto and i.codinte=spe_int_ub2.codinte
				              INNER JOIN sigesp_ub2 ON sigesp_ub2.codemp = i.codemp and spe_int_ub2.codubgeo1=sigesp_ub2.codubgeo1 and spe_int_ub2.codubgeo2=sigesp_ub2.codubgeo2";	
				break;
				
			case '3':
				$nomultimoUbicacion = $this->servicioConfiguracionNivel->obtenerNombreUlitmoNivel($codemp, $anpresupuesto, 'UG');
				$cadenaSelect .=",sigesp_ub3.codubgeo1,sigesp_ub3.codubgeo3 as codub,sigesp_ub3.denominacion,'{$nomultimoUbicacion}' as nombrenivelub ";
				$cadenaFrom.="INNER JOIN spe_int_ub3 ON spe_int_ub3.codemp=i.codemp and spe_int_ub3.ano_presupuesto = i.ano_presupuesto and i.codinte=spe_int_ub3.codinte
				              INNER JOIN sigesp_ub3 ON sigesp_ub3.codemp = i.codemp and spe_int_ub3.codubgeo1=sigesp_ub3.codubgeo1 and spe_int_ub3.codubgeo2=sigesp_ub3.codubgeo2 
				              							and spe_int_ub3.codubgeo3=sigesp_ub3.codubgeo3";	
				break;
				
			case '4':
				$nomultimoUbicacion = $this->servicioConfiguracionNivel->obtenerNombreUlitmoNivel($codemp, $anpresupuesto, 'UG');
				$cadenaSelect .=",sigesp_ub4.codubgeo1,sigesp_ub4.codubgeo4 as codub,sigesp_ub4.denominacion,'{$nomultimoUbicacion}' as nombrenivelub ";
				$cadenaFrom.="INNER JOIN spe_int_ub4 ON spe_int_ub4.codemp=i.codemp and spe_int_ub4.ano_presupuesto = i.ano_presupuesto and i.codinte=spe_int_ub4.codinte
				              INNER JOIN sigesp_ub4 ON sigesp_ub4.codemp = i.codemp and spe_int_ub4.codubgeo1=sigesp_ub4.codubgeo1 and spe_int_ub4.codubgeo2=sigesp_ub4.codubgeo2 
				              							and spe_int_ub4.codubgeo3=sigesp_ub4.codubgeo3 and spe_int_ub4.codubgeo4=sigesp_ub4.codubgeo4";	
				break;
						
			case '5':
				$nomultimoUbicacion = $this->servicioConfiguracionNivel->obtenerNombreUlitmoNivel($codemp, $anpresupuesto, 'UG');
				$cadenaSelect .=",sigesp_ub5.codubgeo1,sigesp_ub5.codubgeo4 as codub,sigesp_ub5.denominacion,'{$nomultimoUbicacion}' as nombrenivelub ";
				$cadenaFrom.="INNER JOIN spe_int_ub5 ON spe_int_ub5.codemp=i.codemp and spe_int_ub5.ano_presupuesto = i.ano_presupuesto and i.codinte=spe_int_ub5.codinte
				              INNER JOIN sigesp_ub5 ON sigesp_ub5.codemp = i.codemp and spe_int_ub5.codubgeo1=sigesp_ub5.codubgeo1 and spe_int_ub5.codubgeo2=sigesp_ub5.codubgeo2 
				              							and spe_int_ub5.codubgeo3=sigesp_ub5.codubgeo3 and spe_int_ub5.codubgeo4=sigesp_ub5.codubgeo4";	
				break;		
		}
		
		switch (count($arrnivelesPlan)) {
			case 1:
				$nomultimoPlan = $this->servicioConfiguracionNivel->obtenerNombreUlitmoNivel($codemp, $anpresupuesto, 'PL');
				$cadenaSelect .=",substr(p1.codest1,length(p1.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p1.codest1) )  as codplan,p1.denest1 as denplan, '{$nomultimoPlan}' as nombrenivelpl";
				$cadenaFrom.=" INNER JOIN spe_estpro1 as p1 ON p1.codemp=i.codemp and p1.ano_presupuesto=i.ano_presupuesto and p1.codest1=i.codest1";
				break;
			case 2:
				$nomultimoPlan = $this->servicioConfiguracionNivel->obtenerNombreUlitmoNivel($codemp, $anpresupuesto, 'PL');
				$strCodigo     =$conexionBaseDatos->Concat("substr(p1.codest1,length(p1.codest1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(p1.codest1) )","'-'",
														   "substr(p2.codest2,length(p2.codest2)-".$arrnivelesEstructura[1]["numcar"]."+1,length(p2.codest2) )");
				$cadenaSelect .=",{$strCodigo} as codplan,p2.denest2 as denplan, '{$nomultimoPlan}' as nombrenivelpl";
				$cadenaFrom.=" INNER JOIN spe_estpro1 as p1 ON p1.codemp=i.codemp and p1.ano_presupuesto=i.ano_presupuesto and p1.codest1=i.codest1
				            INNER JOIN spe_estpro2 as p2 ON p2.codemp=i.codemp and p2.ano_presupuesto=i.ano_presupuesto and p2.codest1=i.codest1 and p2.codest2=i.codest2";
				break;
			case 3:
				$nomultimoPlan = $this->servicioConfiguracionNivel->obtenerNombreUlitmoNivel($codemp, $anpresupuesto, 'PL');
				$strCodigo     =$conexionBaseDatos->Concat("substr(p1.codest1,length(p1.codest1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(p1.codest1) )","'-'",
														   "substr(p2.codest2,length(p2.codest2)-".$arrnivelesEstructura[1]["numcar"]."+1,length(p2.codest2) )","'-'",
														   "substr(p3.codest3,length(p3.codest3)-".$arrnivelesEstructura[2]["numcar"]."+1,length(p3.codest3) )");
				$cadenaSelect .=",substr(p1.codest1,length(p1.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p1.codest1) ) as codest1,p1.denest1 
				              ,substr(p2.codest2,length(p2.codest2)-".$arrnivelesPlan[1]["numcar"]."+1,length(p2.codest2) ) as codest2,p2.denest2 
				              ,substr(p3.codest3,length(p3.codest3)-".$arrnivelesPlan[2]["numcar"]."+1,length(p3.codest3) ) as codest3,p3.denest3,{$strCodigo} as codplan,p3.denest3 as denplan,'{$nomultimoPlan}' as nombrenivelpl ";
				$cadenaFrom.=" INNER JOIN spe_estpro1 as p1 ON p1.codemp=i.codemp and p1.ano_presupuesto=i.ano_presupuesto and p1.codest1=i.codest1
				            INNER JOIN spe_estpro2 as p2 ON p2.codemp=i.codemp and p2.ano_presupuesto=i.ano_presupuesto and p2.codest1=i.codest1 and p2.codest2=i.codest2  
				            INNER JOIN spe_estpro3 as p3 ON p3.codemp=i.codemp and p3.ano_presupuesto=i.ano_presupuesto and p3.codest1=i.codest1 and p3.codest2=i.codest2 and p3.codest3=i.codest3";
				break;
			case 4:
				$nomultimoPlan = $this->servicioConfiguracionNivel->obtenerNombreUlitmoNivel($codemp, $anpresupuesto, 'PL');
				$strCodigo     =$conexionBaseDatos->Concat("substr(p1.codest1,length(p1.codest1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(p1.codest1) )","'-'",
														   "substr(p2.codest2,length(p2.codest2)-".$arrnivelesEstructura[1]["numcar"]."+1,length(p2.codest2) )","'-'",
														   "substr(p3.codest3,length(p3.codest3)-".$arrnivelesEstructura[2]["numcar"]."+1,length(p3.codest3) )","'-'",
														   "substr(p4.codest4,length(p4.codest4)-".$arrnivelesEstructura[3]["numcar"]."+1,length(p4.codest4) )");
				$cadenaSelect .=",substr(p1.codest1,length(p1.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p1.codest1) ) as codest1,p1.denest1 
				              ,substr(p2.codest2,length(p2.codest2)-".$arrnivelesPlan[1]["numcar"]."+1,length(p2.codest2) ) as codest2,p2.denest2 
				              ,substr(p3.codest3,length(p3.codest3)-".$arrnivelesPlan[2]["numcar"]."+1,length(p3.codest3) ) as codest3,p3.denest3 
				              ,substr(p4.codest4,length(p4.codest4)-".$arrnivelesPlan[3]["numcar"]."+1,length(p4.codest4) ) as codest4,p4.denest4,{$strCodigo} as codplan,p4.denest4 as denplan,'{$nomultimoPlan}' as nombrenivelpl";
				$cadenaFrom.=" INNER JOIN spe_estpro1 as p1 ON p1.codemp=i.codemp and p1.ano_presupuesto=i.ano_presupuesto and p1.codest1=i.codest1
				            INNER JOIN spe_estpro2 as p2 ON p2.codemp=i.codemp and p2.ano_presupuesto=i.ano_presupuesto and p2.codest1=i.codest1 and p2.codest2=i.codest2  
				            INNER JOIN spe_estpro3 as p3 ON p3.codemp=i.codemp and p3.ano_presupuesto=i.ano_presupuesto and p3.codest1=i.codest1 and p3.codest2=i.codest2 and p3.codest3=i.codest3
				            INNER JOIN spe_estpro4 as p4 ON p4.codemp=i.codemp and p4.ano_presupuesto=i.ano_presupuesto and p4.codest1=i.codest1 and p4.codest2=i.codest2 and p4.codest3=i.codest3 and p4.codest4=i.codest4";
				break;
		    case 5:
		    	$nomultimoPlan = $this->servicioConfiguracionNivel->obtenerNombreUlitmoNivel($codemp, $anpresupuesto, 'PL');
				$strCodigo     =$conexionBaseDatos->Concat("substr(p1.codest1,length(p1.codest1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(p1.codest1) )","'-'",
														   "substr(p2.codest2,length(p2.codest2)-".$arrnivelesEstructura[1]["numcar"]."+1,length(p2.codest2) )","'-'",
														   "substr(p3.codest3,length(p3.codest3)-".$arrnivelesEstructura[2]["numcar"]."+1,length(p3.codest3) )","'-'",
														   "substr(p4.codest4,length(p4.codest4)-".$arrnivelesEstructura[3]["numcar"]."+1,length(p4.codest4) )","'-'",
														   "substr(p4.codest4,length(p4.codest4)-".$arrnivelesEstructura[3]["numcar"]."+1,length(p4.codest4) )");
				$cadenaSelect .=",substr(p1.codest1,length(p1.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p1.codest1) ) as codest1,p1.denest1 
				              ,substr(p2.codest2,length(p2.codest2)-".$arrnivelesPlan[1]["numcar"]."+1,length(p2.codest2) ) as codest2,p2.denest2 
				              ,substr(p3.codest3,length(p3.codest3)-".$arrnivelesPlan[2]["numcar"]."+1,length(p3.codest3) ) as codest3,p3.denest3 
				              ,substr(p4.codest4,length(p4.codest4)-".$arrnivelesPlan[3]["numcar"]."+1,length(p4.codest4) ) as codest4,p4.denest4
				              ,substr(p5.codest5,length(p5.codest5)-".$arrnivelesPlan[4]["numcar"]."+1,length(p5.codest5) ) as codest5,p5.denest5,{$strCodigo} as codplan,p5.denest5 as denplan,'{$nomultimoPlan}' as nombrenivelpl";
				$cadenaFrom.=" INNER JOIN spe_estpro1 as p1 ON p1.codemp=i.codemp and p1.ano_presupuesto=i.ano_presupuesto and p1.codest1=i.codest1
				            INNER JOIN spe_estpro2 as p2 ON p2.codemp=i.codemp and p2.ano_presupuesto=i.ano_presupuesto and p2.codest1=i.codest1 and p2.codest2=i.codest2  
				            INNER JOIN spe_estpro3 as p3 ON p3.codemp=i.codemp and p3.ano_presupuesto=i.ano_presupuesto and p3.codest1=i.codest1 and p3.codest2=i.codest2 and p3.codest3=i.codest3
				            INNER JOIN spe_estpro4 as p4 ON p4.codemp=i.codemp and p4.ano_presupuesto=i.ano_presupuesto and p4.codest1=i.codest1 and p4.codest2=i.codest2 and p4.codest3=i.codest3 and p4.codest4=i.codest4 
				            INNER JOIN spe_estpro5 as p5 ON p5.codemp=i.codemp and p5.ano_presupuesto=i.ano_presupuesto and p5.codest1=i.codest1 and p5.codest2=i.codest2 and p5.codest3=i.codest3 and p5.codest4=i.codest4 and p5.codest5=i.codest5";
				break;
		}
		
		switch (count($arrnivelesEstructura)) {
			case 1:
				$nomultimoEstructura = $this->servicioConfiguracionNivel->obtenerNombreUlitmoNivel($codemp, $anpresupuesto, 'PR');
				$cadenaSelect .=",substr(e1.codestpro1,length(e1.codestpro1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(e1.codestpro1) ) as codigo,e1.denestpro1 as descripcion,'{$nomultimoEstructura}' as nombrenivelpr ";
				$cadenaFrom.=" INNER JOIN sfp_estpro1 as e1 ON e1.codemp=i.codemp and e1.ano_presupuesto=i.ano_presupuesto and e1.codestpro1=i.codestpro1";
				break;
			case 2:
				$nomultimoEstructura = $this->servicioConfiguracionNivel->obtenerNombreUlitmoNivel($codemp, $anpresupuesto, 'PR');
				$strCodigo     =$conexionBaseDatos->Concat("substr(e1.codestpro1,length(e1.codestpro1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(e1.codestpro1) )","'-'",
														   "substr(e2.codestpro2,length(e2.codestpro2)-".$arrnivelesEstructura[1]["numcar"]."+1,length(e2.codestpro2) )");
				$cadenaSelect .=",{$strCodigo} as codigo,e2.denestpro2 as Descripcion
								 ,e1.codestpro1,e1.denestpro1,e2.codestpro2,e2.denestpro2,'{$nomultimoEstructura}' as nombrenivelpr ";
				$cadenaFrom.=" INNER JOIN sfp_estpro1 as e1 ON e1.codemp=i.codemp and e1.ano_presupuesto=i.ano_presupuesto and e1.codestpro1=i.codestpro1 
							   INNER JOIN sfp_estpro2 as e2 ON e2.codemp=i.codemp and e2.ano_presupuesto=i.ano_presupuesto and e2.codestpro1=i.codestpro1 and e2.codestpro2=i.codestpro2";
				break;
			case 3:
				$nomultimoEstructura = $this->servicioConfiguracionNivel->obtenerNombreUlitmoNivel($codemp, $anpresupuesto, 'PR');
				$strCodigo     =$conexionBaseDatos->Concat("substr(e1.codestpro1,length(e1.codestpro1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(e1.codestpro1) )","'-'",
														   "substr(e2.codestpro2,length(e2.codestpro2)-".$arrnivelesEstructura[1]["numcar"]."+1,length(e2.codestpro2) )","'-'",
														   "substr(e3.codestpro3,length(e3.codestpro3)-".$arrnivelesEstructura[2]["numcar"]."+1,length(e3.codestpro3) )");
				$cadenaSelect .=",{$strCodigo} as codigo,e3.denestpro3 as Descripcion
								 ,e1.codestpro1,e1.denestpro1,e2.codestpro2,e2.denestpro2,e3.codestpro3,e3.denestpro3, '{$nomultimoEstructura}' as nombrenivelpr ";
				$cadenaFrom.=" INNER JOIN sfp_estpro1 as e1 ON e1.codemp=i.codemp and e1.ano_presupuesto=i.ano_presupuesto and e1.codestpro1=i.codestpro1 
							   INNER JOIN sfp_estpro2 as e2 ON e2.codemp=i.codemp and e2.ano_presupuesto=i.ano_presupuesto and e2.codestpro1=i.codestpro1 and e2.codestpro2=i.codestpro2
							   INNER JOIN sfp_estpro3 as e3 ON e3.codemp=i.codemp and e3.ano_presupuesto=i.ano_presupuesto and e3.codestpro1=i.codestpro1 and e3.codestpro2=i.codestpro2 and e3.codestpro3=i.codestpro3";
				break;
			case 4:
				$nomultimoEstructura = $this->servicioConfiguracionNivel->obtenerNombreUlitmoNivel($codemp, $anpresupuesto, 'PR');
				$strCodigo     =$conexionBaseDatos->Concat("substr(e1.codestpro1,length(e1.codestpro1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(e1.codestpro1) )","'-'",
														   "substr(e2.codestpro2,length(e2.codestpro2)-".$arrnivelesEstructura[1]["numcar"]."+1,length(e2.codestpro2) )","'-'",
														   "substr(e3.codestpro3,length(e3.codestpro3)-".$arrnivelesEstructura[2]["numcar"]."+1,length(e3.codestpro3) )","'-'",
														   "substr(e4.codestpro4,length(e4.codestpro4)-".$arrnivelesEstructura[3]["numcar"]."+1,length(e4.codestpro4) )");
				$cadenaSelect .=",{$strCodigo} as codigo,e4.denestpro4 as Descripcion
								 ,e1.codestpro1,e1.denestpro1,e2.codestpro2,e2.denestpro2,e3.codestpro3,e3.denestpro3
								 ,e4.codestpro4,e4.denestpro4,'{$nomultimoEstructura}' as nombrenivelpr ";
				$cadenaFrom.=" INNER JOIN sfp_estpro1 as e1 ON e1.codemp=i.codemp and e1.ano_presupuesto=i.ano_presupuesto and e1.codestpro1=i.codestpro1 
							   INNER JOIN sfp_estpro2 as e2 ON e2.codemp=i.codemp and e2.ano_presupuesto=i.ano_presupuesto and e2.codestpro1=i.codestpro1 and e2.codestpro2=i.codestpro2
							   INNER JOIN sfp_estpro3 as e3 ON e3.codemp=i.codemp and e3.ano_presupuesto=i.ano_presupuesto and e3.codestpro1=i.codestpro1 and e3.codestpro2=i.codestpro2 and e3.codestpro3=i.codestpro3 
							   INNER JOIN sfp_estpro4 as e4 ON e4.codemp=i.codemp and e4.ano_presupuesto=i.ano_presupuesto and e4.codestpro1=i.codestpro1 and e4.codestpro2=i.codestpro2 and e4.codestpro3=i.codestpro3 and e4.codestpro4=i.codestpro4";
				break;
		    case 5:
		    	$nomultimoEstructura = $this->servicioConfiguracionNivel->obtenerNombreUlitmoNivel($codemp, $anpresupuesto, 'PR');
				$strCodigo     =$conexionBaseDatos->Concat("substr(e1.codestpro1,length(e1.codestpro1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(e1.codestpro1) )","'-'",
														   "substr(e2.codestpro2,length(e2.codestpro2)-".$arrnivelesEstructura[1]["numcar"]."+1,length(e2.codestpro2) )","'-'",
														   "substr(e3.codestpro3,length(e3.codestpro3)-".$arrnivelesEstructura[2]["numcar"]."+1,length(e3.codestpro3) )","'-'",
														   "substr(e4.codestpro4,length(e4.codestpro4)-".$arrnivelesEstructura[3]["numcar"]."+1,length(e4.codestpro4) )","'-'",
														   "substr(e5.codestpro5,length(e5.codestpro5)-".$arrnivelesEstructura[4]["numcar"]."+1,length(e5.codestpro5) )");
				$cadenaSelect .=",{$strCodigo} as codigo,e5.denestpro5 as Descripcion
								 ,e1.codestpro1,e1.denestpro1,e2.codestpro2,e2.denestpro2,e3.codestpro3,e3.denestpro3
								 ,e4.codestpro4,e4.denestpro4,e5.codestpro5,e5.denestpro5,'{$nomultimoEstructura}' as nombrenivelpr ";
				$cadenaFrom.=" INNER JOIN sfp_estpro1 as e1 ON e1.codemp=i.codemp and e1.ano_presupuesto=i.ano_presupuesto and e1.codestpro1=i.codestpro1 
							   INNER JOIN sfp_estpro2 as e2 ON e2.codemp=i.codemp and e2.ano_presupuesto=i.ano_presupuesto and e2.codestpro1=i.codestpro1 and e2.codestpro2=i.codestpro2
							   INNER JOIN sfp_estpro3 as e3 ON e3.codemp=i.codemp and e3.ano_presupuesto=i.ano_presupuesto and e3.codestpro1=i.codestpro1 and e3.codestpro2=i.codestpro2 and e3.codestpro3=i.codestpro3 
							   INNER JOIN sfp_estpro4 as e4 ON e4.codemp=i.codemp and e4.ano_presupuesto=i.ano_presupuesto and e4.codestpro1=i.codestpro1 and e4.codestpro2=i.codestpro2 and e4.codestpro3=i.codestpro3 and e4.codestpro4=i.codestpro4 
							   INNER JOIN sfp_estpro5 as e5 ON e5.codemp=i.codemp and e5.ano_presupuesto=i.ano_presupuesto and e5.codestpro1=i.codestpro1 and e5.codestpro2=i.codestpro2 and e5.codestpro3=i.codestpro3 and e5.codestpro4=i.codestpro4 and e5.codestpro5=i.codestpro5";
				break;
		}
		$cadenaSelect.=",sfp_estructura_ad.coduac, sfp_estructura_ad.denuac,'{$nomultimo}' as nombrenivelea";
		$cadenaFrom.=" INNER JOIN spe_inte_unadmin ON spe_inte_unadmin.codemp=i.codemp and spe_inte_unadmin.ano_presupuesto=i.ano_presupuesto and i.codinte=spe_inte_unadmin.codinte  	
		 			   INNER JOIN sfp_estructura_ad ON  spe_inte_unadmin.codemp=sfp_estructura_ad.codemp and spe_inte_unadmin.ano_presupuesto=sfp_estructura_ad.ano_presupuesto and 
		 			                        spe_inte_unadmin.coduac=sfp_estructura_ad.coduac and spe_inte_unadmin.nivel=sfp_estructura_ad.nivel";
		
		
		
		$arrCondicion['select'] = $cadenaSelect;
		$arrCondicion['from'] = $cadenaFrom;
		$arrCondicion['where'] = $cadenaWhere;
		
		return $arrCondicion;
	}
	
	public function eliminarIntegracionUnidad($codemp,$anpresupuesto,$arrjson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		foreach ($arrjson as $registro) {
			$this->daoIntegracionUnidad = FabricaDao::CrearDAO('N', 'spe_inte_unadmin');
			$this->daoIntegracionUnidad->setData($registro);
			$this->daoIntegracionUnidad->codemp          = $codemp;
			$this->daoIntegracionUnidad->ano_presupuesto = $anpresupuesto;
			if(!$this->daoIntegracionUnidad->eliminar()){
				break;
			}
		}
		
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}
	
	public function actualizarIntegracion($codemp, $anPresupuesto, $datosUnidad, $datosUbicacion, $numNivel) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		if(!empty($datosUnidad)){
			$this->daoIntegracionUnidad = FabricaDao::CrearDAO("N", "spe_inte_unadmin");
			$this->daoIntegracionUnidad->setData($datosUnidad);
			$this->daoIntegracionUnidad->codemp          = $codemp;
			$this->daoIntegracionUnidad->ano_presupuesto = $anPresupuesto;
			$this->daoIntegracionUnidad->incluir();
		}
		
		if (!empty($datosUbicacion)) {
			switch ($numNivel) {
				case "1":
					$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub1");
					$this->daoIntegracionUbicacion->setData($datosUbicacion);
					$this->daoIntegracionUbicacion->codemp          = $codemp;
					$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
					$this->daoIntegracionUbicacion->incluir();
				break;
				
				case "2":
					$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub2");
					$this->daoIntegracionUbicacion->setData($datosUbicacion);
					$this->daoIntegracionUbicacion->codemp          = $codemp;
					$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
					$this->daoIntegracionUbicacion->incluir();
				break;
				
				case "3":
					$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub3");
					$this->daoIntegracionUbicacion->setData($datosUbicacion);
					$this->daoIntegracionUbicacion->codemp          = $codemp;
					$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
					$this->daoIntegracionUbicacion->incluir();
				break;
				
				case "4":
					$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub4");
					$this->daoIntegracionUbicacion->setData($datosUbicacion);
					$this->daoIntegracionUbicacion->codemp          = $codemp;
					$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
					$this->daoIntegracionUbicacion->incluir();
				break;
				
				case "5":
					$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub5");
					$this->daoIntegracionUbicacion->setData($datosUbicacion);
					$this->daoIntegracionUbicacion->codemp          = $codemp;
					$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
					$this->daoIntegracionUbicacion->incluir();
				break;
				
				case "6":
					$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub6");
					$this->daoIntegracionUbicacion->setData($datosUbicacion);
					$this->daoIntegracionUbicacion->codemp          = $codemp;
					$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
					$this->daoIntegracionUbicacion->incluir();
				break;
			}
		}
						
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}
	
	public function eliminarIntegracionUbicacion($codemp, $anPresupuesto, $objetoJson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		switch ($objetoJson->NivelUb) {
			case "1":
				$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub1");
				$this->daoIntegracionUbicacion->setData($objetoJson->DatosUb[0]);
				$this->daoIntegracionUbicacion->codemp          = $codemp;
				$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
				$this->daoIntegracionUbicacion->eliminar();
				break;
			
			case "2":
				$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub2");
				$this->daoIntegracionUbicacion->setData($objetoJson->DatosUb[0]);
				$this->daoIntegracionUbicacion->codemp          = $codemp;
				$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
				$this->daoIntegracionUbicacion->eliminar();
				break;
			
			case "3":
				$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub3");
				$this->daoIntegracionUbicacion->setData($objetoJson->DatosUb[0]);
				$this->daoIntegracionUbicacion->codemp          = $codemp;
				$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
				$this->daoIntegracionUbicacion->eliminar();
				break;
			
			case "4":
				$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub4");
				$this->daoIntegracionUbicacion->setData($objetoJson->DatosUb[0]);
				$this->daoIntegracionUbicacion->codemp          = $codemp;
				$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
				$this->daoIntegracionUbicacion->eliminar();
				break;
			
			case "5":
				$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub5");
				$this->daoIntegracionUbicacion->setData($objetoJson->DatosUb[0]);
				$this->daoIntegracionUbicacion->codemp          = $codemp;
				$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
				$this->daoIntegracionUbicacion->eliminar();
				break;
			
			case "6":
				$this->daoIntegracionUbicacion = FabricaDao::CrearDAO("N","spe_int_ub6");
				$this->daoIntegracionUbicacion->setData($objetoJson->DatosUb[0]);
				$this->daoIntegracionUbicacion->codemp          = $codemp;
				$this->daoIntegracionUbicacion->ano_presupuesto = $anPresupuesto;
				$this->daoIntegracionUbicacion->eliminar();
				break;
		}
		
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}
	
	public function eliminarIntegracion($codemp, $anPresupuesto, $codint) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		$this->daoIntegracion = FabricaDao::CrearDAO("N", "spe_relacion_es");
		$this->daoIntegracion->codinte         = $codint;
		$this->daoIntegracion->codemp          = $codemp;
		$this->daoIntegracion->ano_presupuesto = $anPresupuesto;
		$this->daoIntegracion->eliminar();
		
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}
	
	public function consolidadoPlanProyecto($codemp, $anPresupuesto) {
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$this->servicioConfiguracionPlan = new  ServicioConfiguracionPlan();
		$this->servicioEstructuraPresupuestaria = new  ServicioEstructuraPresupuestaria();
		
		$arrnivelesPlan       = $this->servicioConfiguracionPlan->obtenerConfiguracionPlan($codemp, $anPresupuesto);
		$arrnivelesEstructura = $this->servicioEstructuraPresupuestaria->obtenerConfiguracionEstructura($codemp, $anPresupuesto);
		switch (count($arrnivelesPlan)) {
			case 1:
				$cadenaSelect .="substr(p1.codest1,length(p1.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p1.codest1) ) as codigoplan,p1.denest1 as descripcionplan";
				$cadenaFrom   .=" INNER JOIN spe_estpro1 as p1 ON p1.codemp=i.codemp and p1.ano_presupuesto=i.ano_presupuesto and p1.codest1=i.codest1";
				break;
			case 2:
				$strCodigo     =$conexionBaseDatos->Concat("substr(p2.codest1,length(p2.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p2.codest1) )","'-'",
														   "substr(p2.codest2,length(p2.codest2)-".$arrnivelesPlan[1]["numcar"]."+1,length(p2.codest2) )");
				$cadenaSelect .="{$strCodigo} as codigoplan,p2.denest2 as descripcionplan";
				$cadenaFrom   .=" INNER JOIN spe_estpro2 as p2 ON p2.codemp=i.codemp and p2.ano_presupuesto=i.ano_presupuesto and p2.codest1=i.codest1 and p2.codest2=i.codest2";
				break;
			case 3:
				$strCodigo     =$conexionBaseDatos->Concat("substr(p3.codest1,length(p3.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p3.codest1) )","'-'",
														   "substr(p3.codest2,length(p3.codest2)-".$arrnivelesPlan[1]["numcar"]."+1,length(p3.codest2) )","'-'",
														   "substr(p3.codest3,length(p3.codest3)-".$arrnivelesPlan[2]["numcar"]."+1,length(p3.codest3) )");
				$cadenaSelect .="{$strCodigo} as codigoplan,p3.denest3 as descripcionplan";
				$cadenaFrom   .=" INNER JOIN spe_estpro3 as p3 ON p3.codemp=i.codemp and p3.ano_presupuesto=i.ano_presupuesto and p3.codest1=i.codest1 and p3.codest2=i.codest2 and p3.codest3=i.codest3";
				break;
			case 4:
				$strCodigo     =$conexionBaseDatos->Concat("substr(p4.codest1,length(p4.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p4.codest1) )","'-'",
														   "substr(p4.codest2,length(p4.codest2)-".$arrnivelesPlan[1]["numcar"]."+1,length(p4.codest2) )","'-'",
														   "substr(p4.codest3,length(p4.codest3)-".$arrnivelesPlan[2]["numcar"]."+1,length(p4.codest3) )","'-'",
														   "substr(p4.codest4,length(p4.codest4)-".$arrnivelesPlan[3]["numcar"]."+1,length(p4.codest4) )");
				$cadenaSelect .="{$strCodigo} as codigoplan,p4.denest4 as descripcionplan";
				$cadenaFrom   .=" INNER JOIN spe_estpro4 as p4 ON p4.codemp=i.codemp and p4.ano_presupuesto=i.ano_presupuesto and p4.codest1=i.codest1 and p4.codest2=i.codest2 and p4.codest3=i.codest3 and p4.codest4=i.codest4";
				break;
		    case 5:
		    	$strCodigo     =$conexionBaseDatos->Concat("substr(p5.codest1,length(p5.codest1)-".$arrnivelesPlan[0]["numcar"]."+1,length(p5.codest1) )","'-'",
														   "substr(p5.codest2,length(p5.codest2)-".$arrnivelesPlan[1]["numcar"]."+1,length(p5.codest2) )","'-'",
														   "substr(p5.codest3,length(p5.codest3)-".$arrnivelesPlan[2]["numcar"]."+1,length(p5.codest3) )","'-'",
														   "substr(p5.codest4,length(p5.codest4)-".$arrnivelesPlan[3]["numcar"]."+1,length(p5.codest4) )","'-'",
														   "substr(p5.codest4,length(p5.codest4)-".$arrnivelesPlan[3]["numcar"]."+1,length(p5.codest4) )");
				$cadenaSelect .="{$strCodigo} as codigoplan,p5.denest5 as descripcionplan";
				$cadenaFrom   .=" INNER JOIN spe_estpro5 as p5 ON p5.codemp=i.codemp and p5.ano_presupuesto=i.ano_presupuesto and p5.codest1=i.codest1 and p5.codest2=i.codest2 and p5.codest3=i.codest3 and p5.codest4=i.codest4 and p5.codest5=i.codest5";
				break;
		}
		
		switch (count($arrnivelesEstructura)) {
			case 1:
				$cadenaSelect .=",substr(e1.codestpro1,length(e1.codestpro1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(e1.codestpro1) ) as codigoest,e1.denestpro1 as descripcionest";
				$cadenaFrom   .=" INNER JOIN sfp_estpro1 as e1 ON e1.codemp=i.codemp and e1.ano_presupuesto=i.ano_presupuesto and e1.codestpro1=i.codestpro1";
				break;
			case 2:
				$strCodigo     =$conexionBaseDatos->Concat("substr(e2.codestpro1,length(e2.codestpro1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(e2.codestpro1) )","'-'",
														   "substr(e2.codestpro2,length(e2.codestpro2)-".$arrnivelesEstructura[1]["numcar"]."+1,length(e2.codestpro2) )");
				$cadenaSelect .=",{$strCodigo} as codigoest,e2.denestpro2 as descripcionest";
				$cadenaFrom   .=" INNER JOIN sfp_estpro2 as e2 ON e2.codemp=i.codemp and e2.ano_presupuesto=i.ano_presupuesto and e2.codestpro1=i.codestpro1 and e2.codestpro2=i.codestpro2";
				break;
			case 3:
				$strCodigo     =$conexionBaseDatos->Concat("substr(e3.codestpro1,length(e3.codestpro1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(e3.codestpro1) )","'-'",
														   "substr(e3.codestpro2,length(e3.codestpro2)-".$arrnivelesEstructura[1]["numcar"]."+1,length(e3.codestpro2) )","'-'",
														   "substr(e3.codestpro3,length(e3.codestpro3)-".$arrnivelesEstructura[2]["numcar"]."+1,length(e3.codestpro3) )");
				$cadenaSelect .=",{$strCodigo} as codigoest,e3.denestpro3 as descripcionest";
				$cadenaFrom   .=" INNER JOIN sfp_estpro3 as e3 ON e3.codemp=i.codemp and e3.ano_presupuesto=i.ano_presupuesto and e3.codestpro1=i.codestpro1 and e3.codestpro2=i.codestpro2 and e3.codestpro3=i.codestpro3";
				break;
			case 4:
				$strCodigo     =$conexionBaseDatos->Concat("substr(e4.codestpro1,length(e4.codestpro1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(e4.codestpro1) )","'-'",
														   "substr(e4.codestpro2,length(e4.codestpro2)-".$arrnivelesEstructura[1]["numcar"]."+1,length(e4.codestpro2) )","'-'",
														   "substr(e4.codestpro3,length(e4.codestpro3)-".$arrnivelesEstructura[2]["numcar"]."+1,length(e4.codestpro3) )","'-'",
														   "substr(e4.codestpro4,length(e4.codestpro4)-".$arrnivelesEstructura[3]["numcar"]."+1,length(e4.codestpro4) )");
				$cadenaSelect .=",{$strCodigo} as codigo,e4.denestpro4 as Descripcion";
				$cadenaFrom   .=" INNER JOIN sfp_estpro4 as e4 ON e4.codemp=i.codemp and e4.ano_presupuesto=i.ano_presupuesto and e4.codestpro1=i.codestpro1 and e4.codestpro2=i.codestpro2 and e4.codestpro3=i.codestpro3 and e4.codestpro4=i.codestpro4";
				break;
		    case 5:
				$strCodigo     =$conexionBaseDatos->Concat("substr(e5.codestpro1,length(e5.codestpro1)-".$arrnivelesEstructura[0]["numcar"]."+1,length(e5.codestpro1) )","'-'",
														   "substr(e5.codestpro2,length(e5.codestpro2)-".$arrnivelesEstructura[1]["numcar"]."+1,length(e5.codestpro2) )","'-'",
														   "substr(e5.codestpro3,length(e5.codestpro3)-".$arrnivelesEstructura[2]["numcar"]."+1,length(e5.codestpro3) )","'-'",
														   "substr(e5.codestpro4,length(e5.codestpro4)-".$arrnivelesEstructura[3]["numcar"]."+1,length(e5.codestpro4) )","'-'",
														   "substr(e5.codestpro5,length(e5.codestpro5)-".$arrnivelesEstructura[4]["numcar"]."+1,length(e5.codestpro5) )");
				$cadenaSelect .=",{$strCodigo} as codigoest,e5.denestpro5 as descripcionest";
				$cadenaFrom.=" INNER JOIN sfp_estpro5 as e5 ON e5.codemp=i.codemp and e5.ano_presupuesto=i.ano_presupuesto and e5.codestpro1=i.codestpro1 and e5.codestpro2=i.codestpro2 and e5.codestpro3=i.codestpro3 and e5.codestpro4=i.codestpro4 and e5.codestpro5=i.codestpro5";
				break;
		}
		
		$cadenaSql = "SELECT i.codinte,{$cadenaSelect}, substr(cu.sig_cuenta,0,4) as grupo,
       						 COALESCE(sum(enero+febrero+marzo+abril+mayo+junio+julio+agosto+septiembre+octubre+noviembre+diciembre),000) AS montopre
						FROM spe_relacion_es as i {$cadenaFrom}
							 INNER JOIN spe_int_cuentas cu ON cu.codemp=i.codemp and cu.ano_presupuesto=i.ano_presupuesto and cu.codinte=i.codinte
						WHERE i.codemp='{$codemp}' and i.ano_presupuesto={$anPresupuesto} 
						GROUP BY i.codinte,codigoplan,descripcionplan,grupo,codigoest,descripcionest
   						ORDER BY i.codinte";
		$dataSet   = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		return $dataSet;
	}
	
	public function obtenerGatosPlan($codemp, $anPresupuesto, $arrJson) {
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$this->servicioConfiguracionPlan = new  ServicioConfiguracionPlan();
		
		$arrnivelesPlan       = $this->servicioConfiguracionPlan->obtenerConfiguracionPlan($codemp, $anPresupuesto);
		switch (count($arrnivelesPlan)) {
			case 1:
				$cadenaFrom   = 'INNER JOIN spe_estpro1 as p1 ON p1.codemp=i.codemp and p1.ano_presupuesto=i.ano_presupuesto and p1.codest1=i.codest1';
				$cadenaWhere  = " AND i.codest1='{$arrJson->codest1}' ";
				break;
			case 2:
				$cadenaFrom   = 'INNER JOIN spe_estpro2 as p2 ON p2.codemp=i.codemp and p2.ano_presupuesto=i.ano_presupuesto and p2.codest1=i.codest1 and p2.codest2=i.codest2';
				$cadenaWhere  = " AND i.codest1='{$arrJson->codest1}' AND i.codest2='{$arrJson->codest2}' ";
				break;
			case 3:
				$cadenaFrom   = 'INNER JOIN spe_estpro3 as p3 ON p3.codemp=i.codemp and p3.ano_presupuesto=i.ano_presupuesto and p3.codest1=i.codest1 and p3.codest2=i.codest2 and p3.codest3=i.codest3';
				$cadenaWhere  = " AND i.codest1='{$arrJson->codest1}' AND i.codest2='{$arrJson->codest2}' AND i.codest3='{$arrJson->codest3}' ";
				break;
			case 4:
				$cadenaFrom   = 'INNER JOIN spe_estpro4 as p4 ON p4.codemp=i.codemp and p4.ano_presupuesto=i.ano_presupuesto and p4.codest1=i.codest1 and p4.codest2=i.codest2 and p4.codest3=i.codest3 and p4.codest4=i.codest4';
				$cadenaWhere  = " AND i.codest1='{$arrJson->codest1}' AND i.codest2='{$arrJson->codest2}' AND i.codest3='{$arrJson->codest3}' AND i.codest4='{$arrJson->codest4}' ";
				break;
		    case 5:
		    	$cadenaFrom   = 'INNER JOIN spe_estpro5 as p5 ON p5.codemp=i.codemp and p5.ano_presupuesto=i.ano_presupuesto and p5.codest1=i.codest1 and p5.codest2=i.codest2 and p5.codest3=i.codest3 and p5.codest4=i.codest4 and p5.codest5=i.codest5';
		    	$cadenaWhere  = " AND i.codest1='{$arrJson->codest1}' AND i.codest2='{$arrJson->codest2}' AND i.codest3='{$arrJson->codest3}' AND i.codest4='{$arrJson->codest4}' AND i.codest5='{$arrJson->codest5}' ";
				break;
		}
		
		$strCodigo     =$conexionBaseDatos->Concat('substr(cu.sig_cuenta,0,4)',"'000000'");
						
		$cadenaSql = "SELECT substr(cu.sig_cuenta,0,4) as grupocuenta,
							 (SELECT denominacion 
							 	FROM sigesp_plan_unico_re 
								WHERE sig_cuenta={$strCodigo}) AS denominacion, 
       						 coalesce(sum(enero+febrero+marzo),000) as trimestre1,
							 coalesce(sum(abril+mayo+junio),000) as trimestre2,
							 coalesce(sum(julio+agosto+septiembre),000) as trimestre3,
			                 coalesce(sum(octubre+noviembre+diciembre),000) as trimestre4
						FROM spe_relacion_es as i {$cadenaFrom}
							 INNER JOIN spe_int_cuentas cu ON cu.codemp=i.codemp and cu.ano_presupuesto=i.ano_presupuesto and cu.codinte=i.codinte
						WHERE i.codemp='{$codemp}' AND i.ano_presupuesto={$anPresupuesto} {$cadenaWhere} 
						GROUP BY grupocuenta,denominacion
   						ORDER BY grupocuenta";
		$dataSet   = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		return $dataSet;
	}
	
	public function obtenerMetasPlan($codemp, $anPresupuesto, $arrJson) {
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$this->servicioConfiguracionPlan = new  ServicioConfiguracionPlan();
		
		$arrnivelesPlan       = $this->servicioConfiguracionPlan->obtenerConfiguracionPlan($codemp, $anPresupuesto);
		switch (count($arrnivelesPlan)) {
			case 1:
				$cadenaWhere  = " AND inte.codest1='{$arrJson->codest1}' ";
				break;
			case 2:
				$cadenaWhere  = " AND inte.codest1='{$arrJson->codest1}' AND inte.codest2='{$arrJson->codest2}' ";
				break;
			case 3:
				$cadenaWhere  = " AND inte.codest1='{$arrJson->codest1}' AND inte.codest2='{$arrJson->codest2}' AND inte.codest3='{$arrJson->codest3}' ";
				break;
			case 4:
				$cadenaWhere  = " AND inte.codest1='{$arrJson->codest1}' AND inte.codest2='{$arrJson->codest2}' AND inte.codest3='{$arrJson->codest3}' AND inte.codest4='{$arrJson->codest4}' ";
				break;
		    case 5:
		    	$cadenaWhere  = " AND inte.codest1='{$arrJson->codest1}' AND inte.codest2='{$arrJson->codest2}' AND inte.codest3='{$arrJson->codest3}' AND inte.codest4='{$arrJson->codest4}' AND inte.codest5='{$arrJson->codest5}' ";
				break;
		}
		
		$cadenaSql = "SELECT gastos.cod_var AS codvar,sig_variables.denominacion,
							 coalesce(sum(coalesce(enero_masc,0)+coalesce(febrero_masc,0)+coalesce(marzo_masc,0)+coalesce(enero_fem,0)+coalesce(febrero_fem,0)+coalesce(marzo_fem,0)),000) as trimestre1,
							 coalesce(sum(coalesce(abril_masc,0)+coalesce(mayo_masc,0)+coalesce(junio_masc,0)+coalesce(abril_fem,0)+coalesce(mayo_fem,0)+coalesce(junio_fem,0)),000) as trimestre2,
							 coalesce(sum(coalesce(julio_masc,0)+coalesce(agosto_masc,0)+coalesce(septiembre_masc,0)+coalesce(julio_fem,0)+coalesce(agosto_fem,0)+coalesce(septiembre_fem,0)),000) as trimestre3,
							 coalesce(sum(coalesce(octubre_masc,0)+coalesce(noviembre_masc,0)+coalesce(diciembre_masc,0)+coalesce(octubre_fem,0)+coalesce(noviembre_fem,0)+coalesce(diciembre_fem,0)),000) as trimestre4 
						FROM spe_relacion_estvar as gastos 
							INNER JOIN sig_variables ON  gastos.codemp=sig_variables.codemp AND 
							                             gastos.cod_var=sig_variables.cod_var 
							INNER JOIN spe_relacion_es as inte ON gastos.codemp=inte.codemp AND 
							                                      gastos.ano_presupuesto=inte.ano_presupuesto AND 
							                                      gastos.codinte=inte.codinte  
						WHERE gastos.codemp='{$codemp}' AND gastos.ano_presupuesto={$anPresupuesto} {$cadenaWhere} 
						GROUP BY gastos.cod_var,sig_variables.denominacion 
						ORDER BY gastos.cod_var";
		$dataSet   = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		return $dataSet;
	}
	
	public function obtenerIndicadoresPlan($codemp, $anPresupuesto, $arrJson) {
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$this->servicioConfiguracionPlan = new  ServicioConfiguracionPlan();
		
		$arrnivelesPlan       = $this->servicioConfiguracionPlan->obtenerConfiguracionPlan($codemp, $anPresupuesto);
		switch (count($arrnivelesPlan)) {
			case 1:
				$cadenaWhere  = " AND inte.codest1='{$arrJson->codest1}' ";
				break;
			case 2:
				$cadenaWhere  = " AND inte.codest1='{$arrJson->codest1}' AND inte.codest2='{$arrJson->codest2}' ";
				break;
			case 3:
				$cadenaWhere  = " AND inte.codest1='{$arrJson->codest1}' AND inte.codest2='{$arrJson->codest2}' AND inte.codest3='{$arrJson->codest3}' ";
				break;
			case 4:
				$cadenaWhere  = " AND inte.codest1='{$arrJson->codest1}' AND inte.codest2='{$arrJson->codest2}' AND inte.codest3='{$arrJson->codest3}' AND inte.codest4='{$arrJson->codest4}' ";
				break;
		    case 5:
		    	$cadenaWhere  = " AND inte.codest1='{$arrJson->codest1}' AND inte.codest2='{$arrJson->codest2}' AND inte.codest3='{$arrJson->codest3}' AND inte.codest4='{$arrJson->codest4}' AND inte.codest5='{$arrJson->codest5}' ";
				break;
		}
		
		$cadenaSql = "SELECT sig_indicador.cod_ind AS codind,sig_indicador.denominacion,
							 coalesce(sum(coalesce(enero,0)+coalesce(febrero,0)+coalesce(marzo,0)),00) as trimestre1,
							 coalesce(sum(coalesce(abril,0)+coalesce(mayo,0)+coalesce(junio,0)),00) as trimestre2,
							 coalesce(sum(coalesce(julio,0)+coalesce(agosto,0)+coalesce(septiembre,0)),000) as trimestre3,
							 coalesce(sum(coalesce(octubre,0)+coalesce(noviembre,0)+coalesce(diciembre,0)),000) as trimestre4 
						FROM spe_relacion_estindi as Indi
							INNER JOIN sig_indicador ON Indi.codemp=sig_indicador.codemp AND
							                            Indi.cod_ind=sig_indicador.cod_ind 
							INNER JOIN spe_relacion_es as inte ON Indi.codemp=inte.codemp AND 
							                                      Indi.ano_presupuesto=inte.ano_presupuesto AND
							                                      Indi.codinte=inte.codinte  
					    WHERE Indi.codemp='{$codemp}' AND Indi.ano_presupuesto={$anPresupuesto} {$cadenaWhere} 
					    GROUP BY sig_indicador.cod_ind,sig_indicador.denominacion 
					    ORDER BY sig_indicador.cod_ind";
		$dataSet   = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		return $dataSet;
	}
}
?>