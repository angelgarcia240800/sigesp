<?php
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_fabricadao.php');
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv."/modelo/servicio/soc/sigesp_srv_soc_icomun.php");
require_once ($dirsrv."/modelo/servicio/sss/sigesp_srv_sss_evento.php");

class ServicioComunSOC implements IComunSOC {

	public  $mensaje; 
	public  $valido; 
	private $conexionBaseDatos; 
	private $servicioComprobante;
	private $daoSolicitudCotizacion;
	private $daoRegistroCotizacion;
	private $daoRegistroOrdenCompra;
	
	public function ServicioComunSOC() {
		$this->mensaje = '';
		$this->valido = true;
	}
	
	
	public function buscarTipoArticulo(){
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSQL = "SELECT codtipart, dentipart ".
					 "	FROM siv_tipoarticulo ".
					 "	ORDER BY codtipart ASC";
		
		return $this->conexionBaseDatos->Execute($cadenaSQL);
	}
	
	public function buscarBienes($codemp,$origenCat,$codart,$denart,$codtipart,$tipobien,$codestpro1,$codestpro2,
								 $codestpro3,$codestpro4,$codestpro5,$estcla){
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSQL    = '';
		$cadenaFiltro = '';
		
		if ($tipobien=='M'){
			$cadenaFiltro = " AND siv_articulo.estact='0'";
	 	}
		if($tipobien=='A'){
			$cadenaFiltro = " AND siv_articulo.estact='1'";
		}
		
		if($origenCat=='Reporte'){
			if(!empty($codart)){
				$cadenaFiltro="AND ART.codart like '%{$codart}%'";
			}
			if(!empty($codtipart)){
				$cadenaFiltro=$cadenaFiltro."AND ART.codtipart='{$codtipart}'";
			}
			$cadenaSQL="SELECT ART.codart, ART.denart, ART.spg_cuenta, ".
					"	    ART.codtipart, TIP.dentipart ".
					"	FROM siv_articulo ART ".
					"	INNER JOIN siv_tipoarticulo TIP USING(codtipart) ".
					"	WHERE codemp='{$codemp}' ".
					"		AND ART.codart <>'----------' {$cadenaFiltro} ".
					"	ORDER BY codart";
		}
		else{
			$sqlDigitoGastos  = "SELECT soc_gastos ".
								"FROM sigesp_empresa ". 
								"WHERE codemp = '{$codemp}'";
			$dataCuentaGasto = $this->conexionBaseDatos->Execute($sqlDigitoGastos);
			$digitoCuentas = $dataCuentaGasto->fields['soc_gastos'];
			if (!empty($digitoCuentas)) {
				$arrDigitoCuentas = explode(',',$digitoCuentas);
				if (!empty($arrDigitoCuentas)) {
					$numCuentas = count($arrDigitoCuentas);
					for ($i=0;$i<$numCuentas;$i++) {
						if ($i==0) {
							$cadenaFiltro .= " AND (siv_articulo.spg_cuenta like '".$arrDigitoCuentas[$i]."%'";
						}
						else {
							$cadenaFiltro .= " OR siv_articulo.spg_cuenta like '".$arrDigitoCuentas[$i]."%'";
						}
	
						if ($i==$numCuentas-1){
							$cadenaFiltro .= ') ' ;
						}						   
					}
					if ($origenCat == 'SC') {
						$cadenaFiltro .= " AND siv_articulo.spg_cuenta IN (SELECT spg_cuentas.spg_cuenta ".
				                   		 "		FROM spg_cuentas ".
					             		 "		WHERE spg_cuentas.codestpro1 = '{$codestpro1}' ".
					                	 "			AND spg_cuentas.codestpro2 = '{$codestpro2}' ".
					                	 "			AND spg_cuentas.codestpro3 = '{$codestpro3}' ".
					                	 "			AND spg_cuentas.codestpro4 = '{$codestpro4}' ".
			 	  	                	 "			AND spg_cuentas.codestpro5 = '{$codestpro5}' ". 
					                	 "			AND spg_cuentas.estcla = '{$estcla}') ";
					}
					
					$cadenaSQL = "SELECT siv_articulo.codart,siv_articulo.denart,siv_articulo.ultcosart,".
								 "       siv_articulo.codunimed,TRIM(siv_articulo.spg_cuenta) AS spg_cuenta, ".
								 "		 siv_unidadmedida.denunimed, siv_unidadmedida.unidad AS unidad,siv_articulo.estartgen,".
								 "		   (SELECT COUNT(spg_cuentas.spg_cuenta) ".
				                 "  	    FROM spg_cuentas ".
					             "			WHERE spg_cuentas.codestpro1 = '{$codestpro1}'".
					             "   			AND spg_cuentas.codestpro2 = '{$codestpro2}' ".
					             "   			AND spg_cuentas.codestpro3 = '{$codestpro3}' ".
					             "   			AND spg_cuentas.codestpro4 = '{$codestpro4}' ".
			 	  	             "   			AND spg_cuentas.codestpro5 = '{$codestpro5}' ".
					             "   			AND spg_cuentas.estcla = '{$estcla}' ".
							     "   			AND siv_articulo.codemp = spg_cuentas.codemp ".
					             "   			AND siv_articulo.spg_cuenta = spg_cuentas.spg_cuenta) AS existecuenta, ".
							     "			 (SELECT (spg_cuentas.asignado-(spg_cuentas.comprometido+spg_cuentas.precomprometido)+spg_cuentas.aumento-spg_cuentas.disminucion) ".
							  	 "  		  FROM spg_cuentas ".
								 " 			  WHERE spg_cuentas.codestpro1 = '{$codestpro1}' ".
								 "				  AND spg_cuentas.codestpro2 = '{$codestpro2}' ".
								 "				  AND spg_cuentas.codestpro3 = '{$codestpro3}' ".
								 "				  AND spg_cuentas.codestpro4 = '{$codestpro4}' ".
								 "				  AND spg_cuentas.codestpro5 = '{$codestpro5}' ".
								 "				  AND spg_cuentas.estcla = '{$estcla}' ".
								 "				  AND siv_articulo.codemp = spg_cuentas.codemp ".
								 "				  AND spg_cuentas.spg_cuenta = siv_articulo.spg_cuenta) AS disponibilidad, ".
								 "		        (SELECT COUNT(siv_cargosarticulo.codart) ".
								 "  	   		 FROM sigesp_cargos, siv_cargosarticulo ".
								 " 		  	     WHERE siv_cargosarticulo.codemp = siv_articulo.codemp ".
								 "	  			    AND siv_cargosarticulo.codart = siv_articulo.codart ".
								 "   			    AND sigesp_cargos.codemp = siv_cargosarticulo.codemp ".
								 "   			    AND sigesp_cargos.codcar = siv_cargosarticulo.codcar) AS totalcargos ".
								 "      FROM siv_articulo, siv_unidadmedida ".
								 "      WHERE siv_articulo.codemp='{$codemp}' ".
								 "        	AND siv_articulo.codart like '%{$codart}%' ".
								 "        	AND siv_articulo.denart like '%{$denart}%' ".
								 "        	AND siv_articulo.codtipart like '%{$codtipart}%' ".
								 "	    	AND siv_articulo.codunimed = siv_unidadmedida.codunimed {$cadenaFiltro} ";
					
				}
			}	
		}
		if($cadenaSQL!=''){
 			$data = $this->conexionBaseDatos->Execute($cadenaSQL);
			if($data === false){
				$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
				$this->valido = false;
			}
			return $data;
		}
		else{
			return false;
		}
	}
	
	public function buscarServicios($codemp,$origenCat,$codser,$denser,$codestpro1,$codestpro2,
									$codestpro3,$codestpro4,$codestpro5,$estcla){
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaFiltro = '';
		
		if($origenCat=='Reporte'){
			if(!empty($codser)){
				$cadenaFiltro = "AND SER.codser like '%{$codser}%'";
			}
			
			$cadenaSQL = "SELECT SER.codser, SER.denser, ".
						 "		 SER.preser, SER.spg_cuenta ".
						 "FROM soc_servicios SER ".
						 "WHERE codemp='{$codemp}' ".
						 "	AND codser <>'----------' {$cadenaFiltro} ".
						 "ORDER BY codser";
		}
		else{
			if($origenCat == 'SC'){
				$cadenaFiltro = " AND soc_servicios.spg_cuenta IN (SELECT spg_cuentas.spg_cuenta ".
		                   		                                 " FROM spg_cuentas ".
			             		                                 " WHERE spg_cuentas.codestpro1 = '{$codestpro1}' ".
			                	 								 "   AND spg_cuentas.codestpro2 = '{$codestpro2}' ".
			                									 "	 AND spg_cuentas.codestpro3 = '{$codestpro3}' ".
			                									 "	 AND spg_cuentas.codestpro4 = '{$codestpro4}' ".
	 	  	                									 "	 AND spg_cuentas.codestpro5 = '{$codestpro5}' ".
			                									 "	 AND spg_cuentas.estcla = '{$estcla}') ";
			}
			$cadenaSQL = "SELECT codser, denser, preser, TRIM(spg_cuenta) as spg_cuenta, ".
						 "		 (SELECT COUNT(spg_cuentas.spg_cuenta) ".
		                 "	      FROM spg_cuentas ".
			             "        WHERE spg_cuentas.codestpro1 = '{$codestpro1}' ".
			             "			AND spg_cuentas.codestpro2 = '{$codestpro2}' ".
			             "  		AND spg_cuentas.codestpro3 = '{$codestpro3}' ".
			             "  		AND spg_cuentas.codestpro4 = '{$codestpro4}' ".
	 	  	             "  		AND spg_cuentas.codestpro5 = '{$codestpro5}' ".
			             "  		AND spg_cuentas.estcla = '{$estcla}' ".
					     "  		AND soc_servicios.codemp = spg_cuentas.codemp ".
			             "  		AND soc_servicios.spg_cuenta = spg_cuentas.spg_cuenta) AS existecuenta, ".
					     "		 (SELECT (spg_cuentas.asignado-(spg_cuentas.comprometido+spg_cuentas.precomprometido)+spg_cuentas.aumento-spg_cuentas.disminucion) ".
					  	 "   	  FROM spg_cuentas ".
						 " 	 	  WHERE spg_cuentas.codestpro1 = '{$codestpro1}' ".
						 "	   		AND spg_cuentas.codestpro2 = '{$codestpro2}' ".
						 "	   		AND spg_cuentas.codestpro3 = '{$codestpro3}' ".
						 "	   		AND spg_cuentas.codestpro4 = '{$codestpro4}' ".
						 "	   		AND spg_cuentas.codestpro5 = '{$codestpro5}' ".
						 "	   		AND spg_cuentas.estcla = '{$estcla}' ".
						 "	   		AND soc_servicios.codemp = spg_cuentas.codemp ".
						 "	   		AND spg_cuentas.spg_cuenta = soc_servicios.spg_cuenta) AS disponibilidad ".
						 "FROM soc_servicios ".
						 "WHERE soc_servicios.codemp='{$codemp}' ".
						 "	AND soc_servicios.codser like '%{$codser}%' ".
						 "  AND soc_servicios.denser like '%{$denser}%' {$cadenaFiltro} ".
						 "ORDER BY  codser ";
		}
		$data = $this->conexionBaseDatos->Execute($cadenaSQL);
		if($data === false){
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;	
	}
}
?>