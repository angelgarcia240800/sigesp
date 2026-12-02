<?php
$dirsrv = "";
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
$dirsrv = dirname(__FILE__);
$dirsrv = str_replace("\\","/",$dirsrv);
$dirsrv = str_replace("/modelo/servicio/soc","",$dirsrv); 
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_fabricadao.php');
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv."/modelo/servicio/soc/sigesp_srv_soc_isolicitud_cotizacion.php");
require_once ($dirsrv."/modelo/servicio/sss/sigesp_srv_sss_evento.php");

class ServicioSolicitudCotizacion implements ISolicitudCotizacion {

	public  $mensaje; 
	public  $valido; 
	private $conexionBaseDatos; 
	private $servicioComprobante;
	private $daoRegistroEvento;
	private $daoSolicitudCotizacion;
	private $daoDetalle;
	private $daoDetalleSEP;
	private $daoCambioEstatusItemSep;
	private $daoCambioEstatusSep;
	
	public function ServicioSolicitudCotizacion() {
		$this->mensaje = '';
		$this->valido = true;
		$this->daoRegistroEvento = null;
		$this->daoSolicitudCotizacion = null;
		$this->daoDetalle = null;
		$this->daoDetalleSEP = null;
		$this->daoCambioEstatusItemSep = null;
		$this->daoCambioEstatusSep = null;
	}
	
	
	public function buscarNumeroCotizacion($codemp) {
		$this->daoSolicitudCotizacion = FabricaDao::CrearDAO('N','soc_sol_cotizacion');
		$this->daoSolicitudCotizacion->codemp = $codemp;
		return $this->daoSolicitudCotizacion->buscarCodigo('numsolcot',true,15,array(),'SOC','SOCSOL',$_SESSION['la_logusr']);
	}
	
	public function buscarPersonal($codemp, $cedula, $nombre, $apellido) {
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenConcat = $this->conexionBaseDatos->Concat('nomper',"', '",'apeper');
		$cadenaSQL = "SELECT cedper,nomper,apeper,{$cadenConcat} AS nomcompleto, sno_personalnomina.codcar ".
				     "FROM sno_personalnomina, sno_nomina, sno_cargo,sno_asignacioncargo,sno_personal ".
				     "WHERE sno_personal.codemp='{$codemp}' ".
				     "	AND sno_personal.cedper LIKE '%{$cedula}%' ".
				     " 	AND sno_personal.nomper LIKE '%{$nombre}%' ".
				     " 	AND sno_personal.apeper LIKE '%{$apellido}%' ".
				     " 	AND sno_nomina.espnom='0' ".
				     " 	AND sno_personalnomina.codemp = sno_nomina.codemp ".
				     " 	AND sno_personalnomina.codnom = sno_nomina.codnom ".
				     " 	AND sno_personalnomina.codper = sno_personal.codper ".
				     " 	AND sno_personalnomina.codemp = sno_cargo.codemp ".
				     " 	AND sno_personalnomina.codnom = sno_cargo.codnom ".
				     " 	AND sno_personalnomina.codcar = sno_cargo.codcar ".
				     " 	AND sno_personalnomina.codemp = sno_asignacioncargo.codemp ".
				     " 	AND sno_personalnomina.codnom = sno_asignacioncargo.codnom ".
				     " 	AND sno_personalnomina.codasicar = sno_asignacioncargo.codasicar ".
				     "GROUP BY sno_personalnomina.codper,sno_nomina.racnom,sno_asignacioncargo.denasicar,codclavia,cedper,nomper,apeper,sno_personalnomina.codcar";
		$data = $this->conexionBaseDatos->Execute($cadenaSQL);
		if($data === false){
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;		
	}
	
	public function buscarUltimaSolicitud($codemp) {
		$this->conexionBaseDatos  = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSql='';
		
		$cadenaSql="SELECT numsolcot  ".  
				"	FROM soc_sol_cotizacion  ".
				"	WHERE codemp='{$codemp}' ";
		
		switch ($_SESSION["ls_gestor"]){
	   		case "MYSQLT":
				$limite="LIMIT 0,0 ";
				$cadenaSql = $cadenaSql."ORDER BY numsolcot DESC {$limite}";
			break;
	   		case "MYSQLI":
				$limite="LIMIT 0,0 ";
				$cadenaSql = $cadenaSql."ORDER BY numsolcot DESC {$limite}";
			break;
			case "POSTGRES": // POSTGRES
				$limite="LIMIT 1";
				$cadenaSql = $cadenaSql."ORDER BY numsolcot DESC {$limite}";
			break;
			case "ORACLE":
				$limite="AND rownum<1";
				$cadenaSql = $cadenaSql."{$limite} ORDER BY numsolcot DESC";
	   }
		$data = $this->conexionBaseDatos->Execute($cadenaSql);
		if($data === false){
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data->fields['numsolcot'];
	}
	
	public function ValidarFecha($codemp) {
		$this->conexionBaseDatos  = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSql='';
		
		$numero = $this->buscarUltimaSolicitud($codemp);
		$cadenaSql="SELECT fecsol ".  
				"	FROM soc_sol_cotizacion  ".
				"	WHERE codemp='{$codemp}' ". 
				"	  AND numsolcot='{$numero}'";
		
		$data = $this->conexionBaseDatos->Execute($cadenaSql);
		if($data === false){
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data->fields['fecsol'];
	}
	
	/* (non-PHPdoc)
	 * @see modelo/servicio/soc/isolicitud_cotizacion::guardarParametro()
	*/
	public function guardarSolCot($codemp,$objson,$arrevento) {
		$resultado = 0;//variable que indica el resultado de la operacion
		$arrDetalle = $objson->detallesBienesServicios;
		$arrDetalleSEP = $objson->detallesSolicitud;
		$numero = count($arrDetalleSEP);
		//obteniendo las instacias de los dao's
		$this->daoSolicitudCotizacion = FabricaDao::CrearDAO("N","soc_sol_cotizacion");

		//seteando la data e iniciando transaccion de base de datos
		$this->daoSolicitudCotizacion->setData($objson);
		$this->daoSolicitudCotizacion->codemp=$codemp;
		$this->daoSolicitudCotizacion->fecsol = convertirFechaBd($objson->fecsol);
		DaoGenerico::iniciarTrans();
		
		$resultado = $this->daoSolicitudCotizacion->incluir(true,"numsolcot",true,15);
		$arrcadres = explode(",",$resultado);
		//insertando el registro y escribiendo en el log
		
		if($arrcadres[0]==1||$arrcadres[0]==-1){
			
			if($objson->tipsolcot=='B'){
				foreach ($arrDetalle as $detalle){
					$this->daoDetalle = FabricaDao::CrearDAO("N","soc_dtsc_bienes");
					$this->daoDetalle->setData($detalle); 
					$this->daoDetalle->canart = formatoNumericoBd($detalle->canart,1); 
					$this->daoDetalle->codemp = $codemp;
					if(!$this->daoDetalle->incluir()){
						break;
					}
					if($numero>0){
						$str = "codemp='{$codemp}'";
		 				$str .= " AND numsol='{$detalle->numsep}'";
		 				$str .= " AND codart='{$detalle->codart}'";
		 				$this->daoCambioEstatusItemSep = FabricaDao::CrearDAO('C','sep_dt_articulos',null,$str);
		 				$this->daoCambioEstatusItemSep->estincite='SC';
		 				$this->daoCambioEstatusItemSep->numdocdes=$objson->numsolcot;
						if($this->daoCambioEstatusItemSep->modificar()==0){
						 	break;
						}
					}
				}
			}
			if($objson->tipsolcot=='S'){
				foreach ($arrDetalle as $detalle) {
					$this->daoDetalle = FabricaDao::CrearDAO("N","soc_dtsc_servicios");
					$this->daoDetalle->setData($detalle);
					$this->daoDetalle->canser = formatoNumericoBd($detalle->canser,1); 
					$this->daoDetalle->codemp = $codemp;
					if(!$this->daoDetalle->incluir()){
						break;
					}
					if($numero>0){
						$str = "codemp='{$codemp}'";
						$str .= " AND numsol='{$detalle->numsep}'";
						$str .= " AND codser='{$detalle->codser}'";
						$this->daoCambioEstatusItemSep = FabricaDao::CrearDAO('C','sep_dt_servicio',null,$str);
						$this->daoCambioEstatusItemSep->estincite='SC';
						$this->daoCambioEstatusItemSep->numdocdes=$objson->numsolcot;
				 	    if($this->daoCambioEstatusItemSep->modificar()==0){
						  	break;
						}
					}
				}
			}
			
			if($numero>0){
				foreach ($arrDetalleSEP as $detalleSEP){
					$this->daoDetalleSEP = FabricaDao::CrearDAO("N","soc_solcotsep");
					$this->daoDetalleSEP->setData($detalleSEP);
					$this->daoDetalleSEP->codemp = $codemp;
					if(!$this->daoDetalleSEP->incluir()){
						break;
					}
					$strPK = "codemp='{$codemp}'";
		 			$strPK = "numsol='{$detalleSEP->numsol}'";
				 	$this->daoCambioEstatusSep = FabricaDao::CrearDAO('C','sep_solicitud',null,$strPK);
				 	$this->daoCambioEstatusSep->estsol = 'P';
					if($this->daoCambioEstatusSep->modificar()==0){
				  		break;
				 	}
				}
			}
			
			$servicioEvento = new ServicioEvento();
			$servicioEvento->evento=$arrevento['evento'];
			$servicioEvento->codemp=$arrevento['codemp'];
			$servicioEvento->codsis=$arrevento['codsis'];
			$servicioEvento->nomfisico=$arrevento['nomfisico'];
			$servicioEvento->desevetra=$arrevento['desevetra'];
	
			//completando la transaccion retorna 1 si no hay errores
			if(DaoGenerico::completarTrans()) {
				$servicioEvento->tipoevento=true;
				$servicioEvento->incluirEvento(); 
				if($arrcadres[0]==1){
					return "|1";
				}
				else{
					return "|".$arrcadres[0]."|".$arrcadres[1];
				}		
			}
			else{
				$arrevento ['desevetra'] = $this->daoSolicitudCotizacion->ErrorMsg();
				$servicioEvento->tipoevento=false;
				$servicioEvento->desevetra=$arrevento['desevetra'];
				$servicioEvento->incluirEvento();
				return "|0";
			}
			 
			//liberando variables y retornando el resultado de la operacion
			unset($this->daoSolicitudCotizacion);
			unset($this->daoRegistroEvento);
		}
		else{
			return "|0";
		}
	}
	
	function eliminar($codemp,$numsolcot,$tabla){
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSQL = '';
		
		$cadenaSQL = "DELETE FROM {$tabla} ".
				" 	  WHERE codemp='{$codemp}' ".
		        "       AND numsolcot='{$numsolcot}' ";
		
		$data = $this->conexionBaseDatos->Execute($cadenaSQL);
		if($data === false){
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
			return false;
		}
		else{
			return true;
		}
	}
	
	public function modificarSolCot($codemp,$objson,$arrevento) {
		$resultado = 0;//variable que indica el resultado de la operacion
		$arrDetalle = $objson->detallesBienesServicios;
		$arrDetalleSEP = $objson->detallesSolicitud;
		$numero = count($arrDetalleSEP);
		//obteniendo las instacias de los dao's
		$this->daoSolicitudCotizacion = FabricaDao::CrearDAO("N","soc_sol_cotizacion");

		//seteando la data e iniciando transaccion de base de datos
		$this->daoSolicitudCotizacion->setData($objson);
		$this->daoSolicitudCotizacion->codemp=$codemp;
		$this->daoSolicitudCotizacion->fecsol = convertirFechaBd($objson->fecsol);
		DaoGenerico::iniciarTrans();
		
		$this->daoSolicitudCotizacion->modificar();
		//insertando el registro y escribiendo en el log
		
		if($numero>0){
			$elminosep = $this->eliminar($codemp,$objson->numsolcot,'soc_solcotsep');
			if($elminosep){
				foreach ($arrDetalleSEP as $detalleSEP){
					$this->daoDetalleSEP = FabricaDao::CrearDAO("N","soc_solcotsep");
					$this->daoDetalleSEP->setData($detalleSEP);
					$this->daoDetalleSEP->codemp = $codemp;
					if(!$this->daoDetalleSEP->incluir()){
						break;
					}
					$strPK = "codemp='{$codemp}'";
			 		$strPK = "numsol='{$detalleSEP->numsol}'";
					$this->daoCambioEstatusSep = FabricaDao::CrearDAO('C','sep_solicitud',null,$strPK);
					$this->daoCambioEstatusSep->estsol='C';
					if($this->daoCambioEstatusSep->modificar()==0){
						break;
					}
				}
			}
		}
		
		if($objson->tipsolcot=='B'){
			$eliminobie = $this->eliminar($codemp,$objson->numsolcot,'soc_dtsc_bienes');
			if($eliminobie){
				foreach ($arrDetalle as $detalle){
					$this->daoDetalle = FabricaDao::CrearDAO("N","soc_dtsc_bienes");
					$this->daoDetalle->setData($detalle);
					$this->daoDetalle->canart = formatoNumericoBd($detalle->canart,1); 
					$this->daoDetalle->codemp = $codemp;
					if(!$this->daoDetalle->incluir()){
						break;
					}
					if($numero>0){
						$str = "codemp='{$codemp}'";
		 				$str .= " AND numsol='{$detalle->numsep}'";
		 				$str .= " AND codart='{$detalle->codart}'";
		 				$this->daoCambioEstatusItemSep = FabricaDao::CrearDAO('C','sep_dt_articulos',null,$str);
		 				$this->daoCambioEstatusItemSep->estincite='SC';
		 				$this->daoCambioEstatusItemSep->numdocdes=$objson->numsolcot;
						if($this->daoCambioEstatusItemSep->modificar()==0){
						 	break;
						}
					}
				}	
			}
		}
		if($objson->tipsolcot=='S'){
			$eliminoser = $this->eliminar($codemp,$objson->numsolcot,'soc_dtsc_servicios');
			if($eliminoser){
				foreach ($arrDetalle as $detalle){
					$this->daoDetalle = FabricaDao::CrearDAO("N","soc_dtsc_servicios");
					$this->daoDetalle->setData($detalle);
					$this->daoDetalle->canser = formatoNumericoBd($detalle->canser,1);
					$this->daoDetalle->codemp = $codemp;
					if(!$this->daoDetalle->incluir()){
						break;
					}
					if($numero>0){
						$str = "codemp='{$codemp}'";
						$str .= " AND numsol='{$detalle->numsep}'";
						$str .= " AND codser='{$detalle->codser}'";
						$this->daoCambioEstatusItemSep = FabricaDao::CrearDAO('C','sep_dt_servicio',null,$str);
						$this->daoCambioEstatusItemSep->estincite='SC';
						$this->daoCambioEstatusItemSep->numdocdes=$numsolcot;
				 	    if($this->daoCambioEstatusItemSep->modificar()==0){
						  	break;
						}
					}
				}	
			}
		}
		
		$servicioEvento = new ServicioEvento();
		$servicioEvento->evento=$arrevento['evento'];
		$servicioEvento->codemp=$arrevento['codemp'];
		$servicioEvento->codsis=$arrevento['codsis'];
		$servicioEvento->nomfisico=$arrevento['nomfisico'];
		$servicioEvento->desevetra=$arrevento['desevetra'];

		//completando la transaccion retorna 1 si no hay errores
		if(DaoGenerico::completarTrans()) {
			$resultado = 1;
			$servicioEvento->tipoevento=true;
			$servicioEvento->incluirEvento(); 		
		}
		else{
			$arrevento ['desevetra'] = $this->daoSolicitudCotizacion->ErrorMsg();
			$servicioEvento->tipoevento=false;
			$servicioEvento->desevetra=$arrevento['desevetra'];
			$servicioEvento->incluirEvento();
		}
		 
		//liberando variables y retornando el resultado de la operacion
		unset($this->daoSolicitudCotizacion);
		unset($this->daoRegistroEvento);
    	return $resultado;
	}
	
	public function eliminarSolCot($codemp,$objson,$arrevento) {
		$resultado = 0;//variable que indica el resultado de la operacion
		$arrDetalle = $objson->detallesBienesServicios;
		$arrDetalleSEP = $objson->detallesSolicitud;
		$numero = count($arrDetalleSEP);
		//obteniendo las instacias de los dao's
		$this->daoSolicitudCotizacion = FabricaDao::CrearDAO("N","soc_sol_cotizacion");
		
		//seteando la data e iniciando transaccion de base de datos
		$this->daoSolicitudCotizacion->setData($objson);
		$this->daoSolicitudCotizacion->codemp=$codemp;
		$this->daoSolicitudCotizacion->fecsol = convertirFechaBd($objson->fecsol);
		DaoGenerico::iniciarTrans();
		
		if($objson->tipsolcot=='B'){
			foreach ($arrDetalle as $detalle){
				if($numero>0){
					$str = "codemp='{$codemp}'";
	 				$str .= " AND numsol='{$detalle->numsep}'";
	 				$str .= " AND codart='{$detalle->codart}'";
	 				$this->daoCambioEstatusItemSep = FabricaDao::CrearDAO('C','sep_dt_articulos',null,$str);
	 				$this->daoCambioEstatusItemSep->estincite='NI';
	 				$this->daoCambioEstatusItemSep->numdocdes='';
					if($this->daoCambioEstatusItemSep->modificar()==0){
					 	break;
					}
				}
				$this->daoDetalle = FabricaDao::CrearDAO("N","soc_dtsc_bienes");
				$this->daoDetalle->setData($detalle);
				$this->daoDetalle->canart = formatoNumericoBd($detalle->canart,1);; 
				$this->daoDetalle->codemp = $codemp;
				if(!$this->daoDetalle->eliminar()){
					break;
				}
			}
		}
		if($objson->tipsolcot=='S'){
			foreach ($arrDetalle as $detalle) {
				if($numero>0){
					$str = "codemp='{$codemp}'";
					$str .= " AND numsol='{$detalle->numsep}'";
					$str .= " AND codser='{$detalle->codser}'";
					$this->daoCambioEstatusItemSep = FabricaDao::CrearDAO('C','sep_dt_servicio',null,$str);
					$this->daoCambioEstatusItemSep->estincite='NI';
					$this->daoCambioEstatusItemSep->numdocdes='';
			 	    if($this->daoCambioEstatusItemSep->modificar()==0){
					  	break;
					}
				}
				$this->daoDetalle = FabricaDao::CrearDAO("N","soc_dtsc_servicios");
				$this->daoDetalle->setData($detalle);
				$this->daoDetalle->canser = formatoNumericoBd($detalle->canser,1);; 
				$this->daoDetalle->codemp = $codemp;
				if(!$this->daoDetalle->eliminar()){
					break;
				}
			}
		}
		
		if($numero>0){
			foreach ($arrDetalleSEP as $detalleSEP){
				$this->daoDetalleSEP = FabricaDao::CrearDAO("N","soc_solcotsep");
				$this->daoDetalleSEP->setData($detalleSEP);
				$this->daoDetalleSEP->codemp = $codemp;
				if(!$this->daoDetalleSEP->eliminar()){
					break;
				}
				$strPK = "codemp='{$codemp}'";
			 	$strPK .= " AND numsol='{$detalleSEP->numsol}'";
				$this->daoCambioEstatusSep = FabricaDao::CrearDAO('C','sep_solicitud',null,$strPK);
				$this->daoCambioEstatusSep->estsol='C';
				if($this->daoCambioEstatusSep->modificar()==0){
					break;
				}
			}
		}
		
		$this->daoSolicitudCotizacion->eliminar();
		
		$servicioEvento = new ServicioEvento();
		$servicioEvento->evento=$arrevento['evento'];
		$servicioEvento->codemp=$arrevento['codemp'];
		$servicioEvento->codsis=$arrevento['codsis'];
		$servicioEvento->nomfisico=$arrevento['nomfisico'];
		$servicioEvento->desevetra=$arrevento['desevetra'];
		
		//completando la transaccion retorna 1 si no hay errores
		if(DaoGenerico::completarTrans()) {
			$resultado = 1;
			$servicioEvento->tipoevento=true;
			$servicioEvento->incluirEvento(); 		
		}
		else{
			$arrevento ['desevetra'] = $this->daoSolicitudCotizacion->ErrorMsg();
			$servicioEvento->tipoevento=false;
			$servicioEvento->desevetra=$arrevento['desevetra'];
			$servicioEvento->incluirEvento();
		}
		 
		//liberando variables y retornando el resultado de la operacion
		unset($this->daoSolicitudCotizacion);
		unset($this->daoRegistroEvento);
    	return $resultado;
	}
	
	public function cargarBieSerSolCot($codemp, $numsolcot, $tipsolcot, $codpro) {
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSQL = '';
		$cadenaFiltro = '';
		
		if($tipsolcot=='B'){
			if(!empty($codpro)){
				$cadenaFiltro = "AND soc_dtsc_bienes.cod_pro = '{$codpro}'";
			}
			$cadenaSQL = "SELECT soc_dtsc_bienes.numsolcot,soc_dtsc_bienes.codart,max(soc_dtsc_bienes.cod_pro) as cod_pro,   ".
			             "       max(soc_dtsc_bienes.unidad) as unidad,max(soc_dtsc_bienes.canart) as canart,  ".
			             "       max(siv_articulo.denart) as denart,max(soc_dtsc_bienes.numsep) as numsep,  ".                       
		                 " 		 max(soc_dtsc_bienes.coduniadm) as coduniadm,max(soc_dtsc_bienes.codestpro1) as codestpro1,  ".                	
			             "		 max(soc_dtsc_bienes.codestpro2) as codestpro2,max(soc_dtsc_bienes.codestpro3) as codestpro3,".                  
			             "	 	 max(soc_dtsc_bienes.codestpro4) as codestpro4,max(soc_dtsc_bienes.codestpro5) as codestpro5, ".
			             "		 max(soc_dtsc_bienes.estcla) as estcla,soc_dtsc_bienes.orden,max(rpc_proveedor.nompro) as nompro, ".
			             "		 max(rpc_proveedor.dirpro) as dirpro,max(rpc_proveedor.telpro) as telpro, ".
			             "		 max(soc_dtsc_bienes.codfuefin) as codfuefin,siv_unidadmedida.denunimed AS denunimed,  ".
			             "       siv_unidadmedida.unidad as unimed ".										 				 
				   		 "FROM soc_dtsc_bienes  ".
				   		 "INNER JOIN rpc_proveedor USING(codemp,cod_pro) ".
				   		 "INNER JOIN soc_sol_cotizacion USING(codemp, numsolcot) ".
				   		 "INNER JOIN siv_articulo USING(codemp,codart) ".
				   		 "INNER JOIN siv_unidadmedida USING(codunimed) ".
				  		 "WHERE soc_dtsc_bienes.codemp='{$codemp}'  ".           		 
				    	 "  AND soc_dtsc_bienes.numsolcot='{$numsolcot}' ".
				    	 "	AND siv_articulo.codunimed = siv_unidadmedida.codunimed {$cadenaFiltro} ".  		 
                  		 "GROUP BY soc_dtsc_bienes.codart,soc_dtsc_bienes.numsep,soc_dtsc_bienes.numsolcot, ".
			             "         soc_dtsc_bienes.orden,siv_unidadmedida.denunimed,siv_unidadmedida.unidad ".	     	 
				  		 "ORDER BY soc_dtsc_bienes.orden  ASC";
		}
		else{
			if(!empty($codpro)){
				$cadenaFiltro = "AND soc_dtsc_servicios.cod_pro = '{$codpro}'";
			}
			$cadenaSQL = "SELECT soc_dtsc_servicios.numsolcot,soc_dtsc_servicios.codser,  ".
			             "       max(soc_dtsc_servicios.cod_pro) as cod_pro,max(soc_dtsc_servicios.canser) as canser, ". 							 
				         "		 max(soc_servicios.denser) as denser,max(soc_dtsc_servicios.numsep) as numsep, ".                 			 
		                 "		 max(soc_dtsc_servicios.coduniadm) as coduniadm,max(soc_dtsc_servicios.codestpro1) as codestpro1,  ".                 	
			             "		 max(soc_dtsc_servicios.codestpro2) as codestpro2,max(soc_dtsc_servicios.codestpro3) as codestpro3, ".                  
			             "		 max(soc_dtsc_servicios.codestpro4) as codestpro4,max(soc_dtsc_servicios.codestpro5) as codestpro5,  ".                 					 								 				 
			             "		 max(soc_dtsc_servicios.estcla) as estcla,soc_dtsc_servicios.orden,max(rpc_proveedor.nompro) as nompro, ".
			             "		 max(rpc_proveedor.dirpro) as dirpro,max(rpc_proveedor.telpro) as telpro, ".
			             "		 max(soc_dtsc_servicios.codfuefin) as codfuefin  ".                                          
		           		 "FROM soc_dtsc_servicios ".
		            	 "INNER JOIN rpc_proveedor USING(codemp,cod_pro) ".
		            	 "INNER JOIN soc_servicios USING(codemp, codser) ".
		            	 "INNER JOIN soc_sol_cotizacion USING(codemp, numsolcot)".
				  		 "WHERE soc_dtsc_servicios.codemp='{$codemp}'          			 ".
				    	 "	AND soc_dtsc_servicios.numsolcot='{$numsolcot}' {$cadenaFiltro} ".              		
		                 "GROUP BY soc_dtsc_servicios.codser,soc_dtsc_servicios.numsep,soc_dtsc_servicios.numsolcot,soc_dtsc_servicios.orden ".	     	 
				  		 "ORDER BY soc_dtsc_servicios.orden ASC ";
		}
		$data = $this->conexionBaseDatos->Execute($cadenaSQL);
		if($data === false){
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;
	}
	
	public  function  cargarProSolCot($codemp,$numsolcot,$tipsolcot,$codpro,$nompro){
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSQL = '';
		$cadenaFiltro = '';   
		
		if($tipsolcot=='B'){
		    $tabla = "soc_dtsc_bienes";
		}
		if($tipsolcot=='S'){
		    $tabla = "soc_dtsc_servicios";
		}
		if(!empty($codpro)){
			$cadenaFiltro = $cadenaFiltro."AND {$tabla}.cod_pro like '%{$codpro}%'"; 
		}
		if(!empty($nompro)){
			$cadenaFiltro = $cadenaFiltro."AND rpc_proveedor.nompro like '%{$nompro}%'";
		}
		$cadenaSQL =" SELECT {$tabla}.cod_pro as cod_pro,max(rpc_proveedor.nompro) as nompro, ".
					"		 max(rpc_proveedor.dirpro) as dirpro,max(rpc_proveedor.telpro) as telpro,".
					"	 	 max(rpc_proveedor.rifpro) as rifpro,max(rpc_proveedor.tipconpro) as tipconpro  ".
  			      	" FROM soc_sol_cotizacion, $tabla, rpc_proveedor ".
 			     	" WHERE {$tabla}.codemp='{$codemp}' ".
  					"	AND {$tabla}.numsolcot = '{$numsolcot}' ".
					"	AND {$tabla}.cod_pro<>'----------' {$cadenaFiltro} ".
   					"	AND soc_sol_cotizacion.codemp={$tabla}.codemp ".
   					"	AND soc_sol_cotizacion.numsolcot={$tabla}.numsolcot ".
   					"	AND {$tabla}.codemp=rpc_proveedor.codemp ".
   					"	AND {$tabla}.cod_pro=rpc_proveedor.cod_pro ".
					"   AND rpc_proveedor.cod_pro NOT IN (SELECT cod_pro FROM soc_cotizacion WHERE codemp=rpc_proveedor.codemp AND numsolcot='{$numsolcot}')  ".
 			     	" GROUP BY {$tabla}.cod_pro";
	
		$data = $this->conexionBaseDatos->Execute($cadenaSQL);
		if($data === false){
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;	
	}
	
	public  function  cargarSepSolCot($codemp,$numsolcot){
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSQL = '';
		
		$cadenaSQL = "SELECT soc_solcotsep.numsol as numsep,sep_solicitud.consol as densep, ".
					 "		 sep_solicitud.monto as monsep,soc_solcotsep.codunieje,spg_unidadadministrativa.denuniadm, ".
					 "	  	 soc_solcotsep.codestpro1,soc_solcotsep.codestpro2,soc_solcotsep.codestpro3,".
					 "	   	 soc_solcotsep.codestpro4,soc_solcotsep.codestpro5,soc_solcotsep.estcla,soc_solcotsep.codfuefin ".
					 "FROM sep_solicitud, soc_solcotsep, spg_unidadadministrativa ".
					 "WHERE soc_solcotsep.codemp='{$codemp}' ".
					 "	AND soc_solcotsep.numsolcot='{$numsolcot}' ".
					 " 	AND sep_solicitud.codemp=soc_solcotsep.codemp ".
					 " 	AND sep_solicitud.numsol=soc_solcotsep.numsol ".
					 " 	AND soc_solcotsep.codemp=spg_unidadadministrativa.codemp ".
					 " 	AND soc_solcotsep.codunieje=spg_unidadadministrativa.coduniadm";
		
		$data = $this->conexionBaseDatos->Execute($cadenaSQL);
		if($data === false){
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;	
	}
	
	public function buscarSolCot($codemp,$numsolcot,$tipsolcot,$codpro,$fecdes,$fechas,$obssol,
								 $estcot,$cedper,$codcar,$soltel,$solfax,$coduniadm,$codfuefin,
								 $consolcot,$uniejeaso,$tipsolbie,$origenCat){
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaFiltro = '';
		$tabla = '';
		$cadenaJoin = '';	

		if(!empty($numsolcot)){ 
		    $cadenaFiltro = " AND soc_sol_cotizacion.numsolcot like '%{$numsolcot}%'";
		}
		if(!empty($tipsolcot)){
		     $cadenaFiltro = $cadenaFiltro." AND soc_sol_cotizacion.tipsolcot ='{$tipsolcot}'";
		}
		if(!empty($fecdes) && !empty($fechas)){
		   	$fecdes = convertirFechaBd($fecdes);
			$fechas = convertirFechaBd($fechas);
		    $cadenaFiltro = $cadenaFiltro." AND soc_sol_cotizacion.fecsol BETWEEN '{$fecdes}' AND '{$fechas}'";
		}
		if(!empty($obssol)){
			$cadenaFiltro = $cadenaFiltro." AND soc_sol_cotizacion.obssol = '{$obssol}'";
		}
		if(!empty($estcot)){
			$cadenaFiltro = $cadenaFiltro." AND soc_sol_cotizacion.estcot = '{$estcot}'";
		}
		if(!empty($cedper)){
			$cadenaFiltro = $cadenaFiltro." AND soc_sol_cotizacion.cedper = '{$cedper}'";
		}
		if(!empty($codcar)){
			$cadenaFiltro = $cadenaFiltro." AND soc_sol_cotizacion.codcar = '{$codcar}'";
		}
		if(!empty($soltel)){
			$cadenaFiltro = $cadenaFiltro." AND soc_sol_cotizacion.soltel = '{$soltel}'";
		}
		if(!empty($solfax)){
			$cadenaFiltro = $cadenaFiltro." AND soc_sol_cotizacion.solfax = '{$solfax}'";
		}
		if(!empty($coduniadm)){
			$cadenaFiltro = $cadenaFiltro." AND soc_sol_cotizacion.coduniadm = '{$coduniadm}'";
		}
		if(!empty($codfuefin)){
			$cadenaFiltro = $cadenaFiltro." AND soc_sol_cotizacion.codfuefin = '{$codfuefin}'";
		}
		if(!empty($consolcot)){
			$cadenaFiltro = $cadenaFiltro." AND soc_sol_cotizacion.consolcot = '{$consolcot}'";
		}
		if(!empty($uniejeaso)){
			$cadenaFiltro = $cadenaFiltro." AND soc_sol_cotizacion.uniejeaso = '{$uniejeaso}'";
		}
		if(!empty($tipsolbie)){
			$cadenaFiltro = $cadenaFiltro." AND soc_sol_cotizacion.tipsolbie = '{$tipsolbie}'";
		}
		if(!empty($codpro)){
		  	if($tipsolcot=='B'){
				$cadenaJoin = 'INNER JOIN soc_dtsc_bienes DT USING(codemp,numsolcot)';
			}
			else if($tipsolcot=='S'){
				 $cadenaJoin = 'INNER JOIN soc_dtsc_servicios DT USING(codemp,numsolcot)';
			}
			$cadenaFiltro = $cadenaFiltro." AND soc_sol_cotizacion.numsolcot NOT IN (SELECT numsolcot ".
									                                          "	     FROM soc_cotizacion ".
									                                          "		 WHERE codemp='{$codemp}' ".
									                                          "		   AND cod_pro='{$codpro}' ".
									                                          " 	   AND tipcot='{$tipsolcot}')";
		}
		if(!empty($origenCat)){
			if($origenCat=='Anulacion'){
				$cadenaFiltro = $cadenaFiltro."AND soc_cotizacion.estcot= '2'".
			   		                          "AND soc_sol_cotizacion.estcot= 'R'";
				$cadenaJoin = 'INNER JOIN soc_cotizacion USING(codemp,numsolcot)';
			}
		}
		
		$cadenaSQL = " SELECT soc_sol_cotizacion.numsolcot,max(COALESCE(soc_sol_cotizacion.tipsolbie,'-')) as tipsolbie,max(soc_sol_cotizacion.fecsol) as fecsol,  ".
				"	 	      max(soc_sol_cotizacion.obssol) as obssol,max(soc_sol_cotizacion.consolcot) as consolcot,max(soc_sol_cotizacion.uniejeaso) as uniejeaso,max(soc_sol_cotizacion.codfuefin) as codfuefin,  ".
				"	 	      max(soc_sol_cotizacion.estcot) as estcot,max(soc_sol_cotizacion.codusu) as codusu,max(soc_sol_cotizacion.cedper) as cedper,max(soc_sol_cotizacion.codcar) as codcar, ".
				"	 	      max(soc_sol_cotizacion.soltel) as soltel,max(soc_sol_cotizacion.solfax) as solfax,max(soc_sol_cotizacion.coduniadm) as coduniadm, ".
				"	 	      max(spg_unidadadministrativa.denuniadm) as denuniadm,max(soc_sol_cotizacion.tipsolcot) as tipsolcot,max(soc_sol_cotizacion.codestpro1) as codestpro1, ".
				"	 	      max(soc_sol_cotizacion.codestpro2) as codestpro2,max(soc_sol_cotizacion.codestpro3) as codestpro3, ".
				"	 	      max(soc_sol_cotizacion.codestpro4) as codestpro4,max(soc_sol_cotizacion.codestpro5) as codestpro5, ".
				"	 	      max(soc_sol_cotizacion.estcla) as estcla	".
				"	   FROM soc_sol_cotizacion   ".
				"	   INNER JOIN spg_dt_unidadadministrativa USING(codemp,coduniadm) ".
				"	   INNER JOIN spg_unidadadministrativa USING(codemp,coduniadm) {$cadenaJoin}  ".
				"	   WHERE soc_sol_cotizacion.codemp='{$codemp}' {$cadenaFiltro}  ".
				"	   GROUP BY soc_sol_cotizacion.numsolcot  ".
				"	   ORDER BY soc_sol_cotizacion.numsolcot ASC ";
 		$data = $this->conexionBaseDatos->Execute($cadenaSQL);
		if($data === false){
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;
	}
}
?>