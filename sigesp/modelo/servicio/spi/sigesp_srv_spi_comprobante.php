<?php
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_fabricadao.php');
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv."/modelo/servicio/spi/sigesp_srv_spi_icomprobante.php");
require_once ($dirsrv."/modelo/servicio/sss/sigesp_srv_sss_evento.php");
require_once ($dirsrv."/modelo/servicio/mis/sigesp_srv_mis_comprobante.php");

class ServicioComprobantePresupuestarioIngreso implements IComprobantePresupuestarioIngreso {

	public  $mensaje; 
	public  $valido; 
	private $conexionBaseDatos; 
	private $daoComprobante;
	
	public function ServicioComprobantePresupuestarioIngreso() {
		$this->mensaje = '';
		$this->valido = true;
		$this->daoComprobante = null;
		$this->conexionbd  = ConexionBaseDatos::getInstanciaConexion();

	}
//--------
public function buscarCuentas($codemp) {
		$cadenasql = "SELECT spi_cuentas.spi_cuenta as spi_cuenta, 
                             spi_cuentas.denominacion as denominacion,
                             spi_cuentas.sc_cuenta as sc_cuenta
					  FROM 	spi_cuentas
					  WHERE spi_cuentas.status = 'C' AND
					  		codemp = '$codemp'
					  ORDER BY  spi_cuentas.spi_cuenta ASC";
//		echo $cadenasql;
		$resultado = $this->conexionbd->Execute($cadenasql);
		if($resultado===false)
		{
			$this->mensaje .= ' CLASE->SPI MÉTODO->buscarCuentas ERROR->'.$this->conexionbd->ErrorMsg();
			$this->valido = false;
		}
		return $resultado;
		
	}
	
//--------
public function buscarOperaciones() {
		$cadenasql = "SELECT operacion, denominacion
					  FROM 	spi_operaciones
					  WHERE reservado=0";
//		echo $cadenasql;
		$resultado = $this->conexionbd->Execute($cadenasql);
		if($resultado===false)
		{
			$this->mensaje .= ' CLASE->SPI MÉTODO->buscarOperaciones ERROR->'.$this->conexionbd->ErrorMsg();
			$this->valido = false;
		}
		return $resultado;
	}
	
	
	
	
//--------	
	public function buscarComprobantes($codemp,$comprobante,$procede,$tipo,$provben,$fecdesde,$fechasta)
	{
		$cadenConcat = $this->conexionbd->Concat('ben.apebene',"','",'ben.nombene');
		$cadenConcat1 = $this->conexionbd->Concat('cmp.codemp','cmp.procede','cmp.comprobante','cmp.fecha');
		$cadenConcat2 = $this->conexionbd->Concat('detcmp.codemp','detcmp.procede','detcmp.comprobante','detcmp.fecha');
		$cadenaFiltro = '';
		$cadenacmp = ConexionBaseDatos::criterioUpperSIGESP('cmp.comprobante', "'%{$comprobante}%'", 'LIKE');
//		if(!empty($procede))
//		{
//			$cadenaFiltro=$cadenaFiltro." AND cmp.procede = '".$procede."' ";
//		}
		if(($tipo=="P")&&(!empty($provben)))
		{
			$cadenaFiltro=$cadenaFiltro." AND a.cod_pro like '".$provben."' ";
		}
		if(($tipo=="B")&&(!empty($provben)))
		{
			$cadenaFiltro=$cadenaFiltro." AND a.ced_bene like'".$provben."' ";
		}
		if(((!empty($fecdesde))&&($fecdesde!="01/01/1900"))&&((!empty($fechasta))&&($fechasta!="01/01/1900")))
		{
			$fecdesde=convertirFechaBd($fecdesde);
			$fechasta=convertirFechaBd($fechasta);
			$cadenaFiltro=$cadenaFiltro." AND a.fecha>='".$fecdesde."' AND a.fecha<='".$fechasta."'";
		}	
	/*	$cadenasql="SELECT cmp.comprobante,cmp.descripcion,cmp.procede,cmp.fecha,cmp.tipo_comp,cmp.cod_pro,cmp.ced_bene, ".
       		      "		   cmp.tipo_destino,cmp.codban,cmp.ctaban,cmp.total, ".
       			  "		   (CASE WHEN cmp.tipo_destino='P'  ".
             	  "				THEN   ".
               	  "				(SELECT nompro  ".
                  "				 FROM rpc_proveedor pro ".
                  " 			 WHERE pro.codemp=cmp.codemp AND pro.cod_pro=cmp.cod_pro)  ".
             	  "				WHEN cmp.tipo_destino='B'  ".
	     		  "				THEN  ".
				  "				(SELECT {$cadenConcat}  ".
		 		  "				 FROM rpc_beneficiario ben  ".
		 		  "				 WHERE ben.codemp=cmp.codemp AND ben.ced_bene=cmp.ced_bene)  ".
             	  "			    ELSE 'Ninguno' END) as nombre  ".
				  "	FROM sigesp_cmp cmp ".
				  "	WHERE cmp.codemp='".$codemp."'  ".
			  	  "	   AND tipo_comp=1 ".
				  "	   AND ($cadenConcat1  IN  (SELECT $cadenConcat2 FROM spg_dt_cmp detcmp) ". 
				  "    OR cmp.procede like '%SPG%') AND ".
				  "		  {$cadenacmp} {$cadenaFiltro}  ".
		          " GROUP BY cmp.codemp,cmp.comprobante,cmp.descripcion,cmp.procede,cmp.fecha,cmp.total,cmp.tipo_comp,  ".
		          "          cmp.cod_pro,cmp.ced_bene,cmp.tipo_destino,cmp.codban,cmp.ctaban ".
				  "	ORDER BY cmp.fecha,cmp.comprobante,cmp.procede ASC ";	*/
		
		$cadenasql="SELECT DISTINCT a.comprobante,a.fecha,a.procede,a.codban,a.ctaban,".
						   "max(a.codemp) as codemp, ".
						   "max(a.ced_bene) as ced_bene,". 
						   "max(a.cod_pro) as cod_pro,". 
						   "max(a.descripcion) as descripcion,".
						   "max(a.tipo_destino) as tipo_destino,".
						   "max(a.total) as total,". 
						   "max(b.monto) as monto". //monto".
	//					   "sum(b.monto) as total". 
					  " FROM sigesp_cmp a,spi_dt_cmp b". 
					 " WHERE a.codemp='".$codemp."'".  
					   " AND a.comprobante like '%".$comprobante."%'".
					   " AND a.procede like '%SPI%'".
					   " AND (a.tipo_comp=1 OR a.tipo_comp=2) $cadenaFiltro".
					   " AND a.codemp=b.codemp".   
					   " AND a.comprobante=b.comprobante". 
					   " AND a.fecha=b.fecha". 
					   " AND a.procede=b.procede". 
					   " AND a.codban=b.codban". 
					   " AND a.ctaban=b.ctaban".
					   " AND a.comprobante NOT LIKE 'CONEJEFINING%'".       
					" GROUP BY a.fecha,a.comprobante,a.procede,a.codban,a.ctaban". 
					" ORDER BY a.fecha,a.comprobante,a.procede,a.codban,a.ctaban ASC"; 
//		echo "$cadenasql"."RRRRRRR";
//		echo "AAAAAAAAAAAAAAAAAAA".$comprobante."QUIIIIIIIIIIIIIIIIIIIIIIIII";
		$resultado = $this->conexionbd->Execute($cadenasql);
		if($resultado===false)
		{
			$this->mensaje .= ' CLASE->SPI MÉTODO->buscarComprobantes ERROR->'.$this->conexionbd->ErrorMsg();
			$this->valido = false;
		}
		return $resultado;
	}
	
	public function cargarDetalleContable($codemp,$procede,$comprobante,$fecha,$codban,$ctaban)
	{
		$fecha=convertirFechaBd($fecha);
		/*$cadenasql="SELECT DISTINCT DT.sc_cuenta as sc_cuenta, C.denominacion as denominacion, DT.procede_doc as procede_doc, ".
				"	       P.desproc as despro, DT.documento as documento, DT.fecha as fecha, DT.debhab as debhab, ".
				" 		   DT.descripcion as descripcion, DT.monto as monto, DT.orden as orden " .
				"   FROM scg_dt_cmp DT, scg_cuentas C, sigesp_procedencias P ".
				"   WHERE DT.codemp='".$codemp."' ".
				"     AND DT.procede='".$procede."' ".
				"     AND DT.comprobante='".$comprobante."' ".
			    "     AND DT.fecha= '".$fecha."' ".
				"     AND DT.codban= '".$codban."' ".
				"     AND DT.ctaban= '".$ctaban."' ".
				"	  AND DT.sc_cuenta=C.sc_cuenta AND DT.procede=P.procede ".
				"   ORDER BY DT.debhab, DT.orden ";
			*/
		$cadenasql="SELECT DISTINCT DT.sc_cuenta as sc_cuenta, C.denominacion as denominacion, DT.procede_doc as procede_doc, ".
				"	       P.desproc as despro, DT.documento as documento, DT.fecha as fecha, DT.debhab as debhab, ".
				" 		   DT.descripcion as descripcion, DT.monto as monto, DT.orden as orden " .
				"   FROM scg_dt_cmp DT, scg_cuentas C, sigesp_procedencias P ".
				"   WHERE DT.codemp='".$codemp."' ".
				"     AND DT.procede like '%SPI%' ".
				"     AND DT.comprobante='".$comprobante."' ".
			    "     AND DT.fecha= '".$fecha."' ".
				"     AND DT.codban= '".$codban."' ".
				"     AND DT.ctaban= '".$ctaban."' ".
				"	  AND DT.sc_cuenta=C.sc_cuenta AND DT.procede=P.procede ".
				"   ORDER BY DT.debhab, DT.orden ";
		
		
		
	//	echo $cadenasql;
		$resultado = $this->conexionbd->Execute($cadenasql);
		if($resultado===false)
		{
			$this->mensaje .= ' CLASE->SPI MÉTODO->cargarDetalleContable ERROR->'.$this->conexionbd->ErrorMsg();
			$this->valido = false;
		}
		return $resultado;
	}
	
	public function cargarDetallePresupuestario($codemp,$procede,$comprobante,$fecha,$codban,$ctaban)
	{
		
		$fecha=convertirFechaBd($fecha);
		switch($_SESSION["la_empresa"]["estmodest"]){
			case "1": // Modalidad por Proyecto
				$codest1 = "SUBSTR(DT.codestpro1,length(DT.codestpro1)-{$_SESSION["la_empresa"]["loncodestpro1"]})";
				$codest2 = "SUBSTR(DT.codestpro2,length(DT.codestpro2)-{$_SESSION["la_empresa"]["loncodestpro2"]})";
				$codest3 = "SUBSTR(DT.codestpro3,length(DT.codestpro3)-{$_SESSION["la_empresa"]["loncodestpro3"]})";
				$cadenaEstructura = $this->conexionbd->Concat($codest1,"'-'",$codest2,"'-'",$codest3);
				break;
			case "2": // Modalidad por Programatica
				$codest1 = "SUBSTR(DT.codestpro1,length(DT.codestpro1)-{$_SESSION["la_empresa"]["loncodestpro1"]})";
				$codest2 = "SUBSTR(DT.codestpro2,length(DT.codestpro2)-{$_SESSION["la_empresa"]["loncodestpro2"]})";
				$codest3 = "SUBSTR(DT.codestpro3,length(DT.codestpro3)-{$_SESSION["la_empresa"]["loncodestpro3"]})";
				$codest4 = "SUBSTR(DT.codestpro4,length(DT.codestpro4)-{$_SESSION["la_empresa"]["loncodestpro4"]})";
				$codest5 = "SUBSTR(DT.codestpro5,length(DT.codestpro5)-{$_SESSION["la_empresa"]["loncodestpro5"]})";
				$cadenaEstructura = $this->conexionbd->Concat($codest1,"'-'",$codest2,"'-'",$codest3,"'-'",$codest4,"'-'",$codest5);
				break;
		}
		
		$cadenasql="SELECT DISTINCT DT.spi_cuenta as spi_cuenta,C.denominacion as denominacion,".
			 " DT.procede_doc as procede_doc,P.desproc as desproc,DT.documento as documento,DT.operacion as operacion,".
			 " DT.descripcion as descripcion,DT.monto as monto,DT.orden as orden,DT.codestpro1 as codestpro1,DT.codestpro2 as codestpro2,".
			 " DT.codestpro3 as codestpro3, DT.codestpro4 as codestpro4, DT.codestpro5 as codestpro5, DT.estcla as estcla,".
			 " OP.denominacion as denominacion".
			 " FROM spi_dt_cmp DT,spi_cuentas C, sigesp_procedencias P,spi_operaciones OP".
			 " WHERE DT.procede=P.procede AND DT.codemp=C.codemp AND DT.spi_cuenta=C.spi_cuenta AND OP.operacion = DT.operacion".  
			 " AND DT.codemp='".$codemp."' AND DT.procede like '%SPI%' AND DT.comprobante='".$comprobante."' AND DT.fecha='".$fecha."'". 
			 " AND DT.codban='".$codban."' AND DT.ctaban='".$ctaban."'". 
			 " ORDER BY DT.orden "; 
	//	echo $cadenasql;
		/*
		$cadenasql="SELECT DISTINCT DT.spg_cuenta as spg_cuenta,DT.descripcion as descripcion,DT.procede_doc as procede_doc,  ".
		        "          DT.codestpro1 as codestpro1,DT.codestpro2 as codestpro2,  ".
				"          DT.codestpro3 as codestpro3,DT.codestpro4 as codestpro4,DT.codestpro5 as codestpro5, ".
		        "          DT.estcla as estcla,DT.documento as documento,DT.operacion as operacion,  ".
		        "          DT.monto as monto,DT.codfuefin as codfuefin,{$cadenaEstructura} as codestpro" .
				"   FROM spg_dt_cmp DT, spg_cuentas C, sigesp_procedencias P  ".
				"   WHERE DT.codemp='".$codemp."' ".
				"     AND DT.procede='".$procede."' ".
				"     AND DT.comprobante='".$comprobante."' ".
			    "     AND DT.fecha= '".$fecha."' ".
				"     AND DT.codban= '".$codban."' ".
				"     AND DT.ctaban= '".$ctaban."' ".
				"	  AND DT.spg_cuenta=C.spg_cuenta AND DT.procede=P.procede ";
				*/
		$resultado = $this->conexionbd->Execute($cadenasql);
		if($resultado===false)
		{
			$this->mensaje .= ' CLASE->SPI MÉTODO->cargarDetallePresupuestario ERROR->'.$this->conexionbd->ErrorMsg();
			$this->valido = false;
		}
		return $resultado;
	}

	public function guardar($codemp,$objson,$arrevento)
	{
		$arrDetCon = $objson->detallesContable;
		$arrDetPre = $objson->detallesPresupuestario;
		$i=0;
		$j=0;
		$arrcabecera = array();
		$arregloSCG = array();
		$arregloSPI = array();
		$fecha = convertirFechaBd($objson->fecha);
		DaoGenerico::iniciarTrans();
		
		if($this->valido){
			if(!validarFechaPeriodo($fecha)){
				$this->mensaje .=  'Verifique que el periodo, y el mes de la empresa est&#233;n abiertos';
				$this->valido = false;	
			}
		}
		if($this->valido){
			if($objson->tipo_destino=='P'){
				$codpro = $objson->cod_pro;
				$cedbene = '----------';
			}
			else if($objson->tipo_destino=='B'){
				$cedbene = $objson->cod_pro;
				$codpro = '----------';
			}
			else{
				$cedbene = '----------';
				$codpro = '----------';
			}
			$arrcabecera['codemp'] = $codemp;
			$arrcabecera['procede'] = $objson->procede;
			$arrcabecera['comprobante'] = fillComprobante($objson->comprobante);
			$arrcabecera['codban'] = $objson->codban;
			$arrcabecera['ctaban'] = $objson->ctaban;
			$arrcabecera['fecha'] = $fecha;
			$arrcabecera['descripcion'] = $objson->descripcion;
			$arrcabecera['tipo_comp'] = 1;
			$arrcabecera['tipo_destino'] = $objson->tipo_destino;
			$arrcabecera['cod_pro'] = $codpro;
			$arrcabecera['ced_bene'] = $cedbene;
			$arrcabecera['numpolcon'] = 0;
			$arrcabecera['esttrfcmp'] = 0;
			$arrcabecera['estrenfon'] = $objson->estrenfon;
			$arrcabecera['codfuefin'] = $objson->confuefin;
			$arrcabecera['total'] = $objson->totalpre;
			$arrcabecera['codusu'] = $_SESSION['la_logusr'];
			foreach ($arrDetPre as $detalle){
				
				$codfuefin='--';
				if(!empty($detalle->codfuefin)){
					$codfuefin=$detalle->codfuefin;
				}
				$arregloSPI[$i]['codemp']=$codemp;
				$arregloSPI[$i]['procede']= $arrcabecera['procede'];
				$arregloSPI[$i]['comprobante']= $arrcabecera['comprobante'];
				$arregloSPI[$i]['codban']= $arrcabecera['codban'];
				$arregloSPI[$i]['ctaban']= $arrcabecera['ctaban'];
				$arregloSPI[$i]['fecha']= $arrcabecera['fecha'];
				$arregloSPI[$i]['orden']= $i;	
				$arregloSPI[$i]['descripcion']= $detalle->descripcion;		
				$arregloSPI[$i]['spi_cuenta'] = $detalle->spi_cuenta;
				$arregloSPI[$i]['procede_doc'] = $detalle->procede_doc;
				$arregloSPI[$i]['documento'] = $detalle->documento;
				$arregloSPI[$i]['operacion'] = $detalle->operacion;
				$arregloSPI[$i]['estcla'] = $detalle->estcla;
				
				$arregloSPI[$i]['codestpro1'] = $detalle->codestpro1;
				$arregloSPI[$i]['codestpro2'] = $detalle->codestpro2;
				$arregloSPI[$i]['codestpro3'] = $detalle->codestpro3;
				$arregloSPI[$i]['codestpro4'] = $detalle->codestpro4;
				$arregloSPI[$i]['codestpro5'] = $detalle->codestpro5;
				$arregloSPI[$i]['codfuefin'] = $codfuefin;
				$arregloSPI[$i]['monto'] = formatoNumericoBd($detalle->monto,1);
				
				$i++;
			}
			foreach ($arrDetCon as $detalle){
				$j++;
				$arregloSCG[$j]['codemp']=$codemp;
				$arregloSCG[$j]['procede']= $arrcabecera['procede'];
				$arregloSCG[$j]['comprobante']= $arrcabecera['comprobante'];
				$arregloSCG[$j]['codban']= $arrcabecera['codban'];
				$arregloSCG[$j]['ctaban']= $arrcabecera['ctaban'];
				$arregloSCG[$j]['fecha']= $arrcabecera['fecha'];
				$arregloSCG[$j]['descripcion']= $detalle->descripcion;
				$arregloSCG[$j]['orden']= $j;							
				$arregloSCG[$j]['sc_cuenta'] = $detalle->sc_cuenta;
				$arregloSCG[$j]['procede_doc'] = $detalle->procede_doc;
				$arregloSCG[$j]['documento'] = $detalle->documento;
				$arregloSCG[$j]['debhab'] = $detalle->debhab;
				$arregloSCG[$j]['monto'] = formatoNumericoBd($detalle->monto,1);
			}
			if($objson->evento!='UPDATE'){
				$arrcabecera['total'] = number_format($monto,2,'.','');
				$serviciocomprobante = new ServicioComprobante();
				$this->valido = $serviciocomprobante->guardarComprobante($arrcabecera,null,$arregloSCG,$arregloSPI,$arrevento);
				$this->mensaje .= $serviciocomprobante->mensaje;
				unset($serviciocomprobante);
			}
			else{
				$arrcabecera['total'] = number_format($monto,2,'.','');
				$serviciocomprobante = new ServicioComprobante();
				$this->valido = $serviciocomprobante->eliminarComprobante($arrcabecera,$arrevento);
				$this->mensaje .= $serviciocomprobante->mensaje;
				if($this->valido){
					$this->valido = $serviciocomprobante->guardarComprobante($arrcabecera,null,$arregloSCG,$arregloSPI,$arrevento);
					$this->mensaje .= $serviciocomprobante->mensaje;
				}
				unset($serviciocomprobante);
			}
			
			
			$servicioEvento = new ServicioEvento();
			$servicioEvento->evento=$arrevento['evento'];
			$servicioEvento->codemp=$arrevento['codemp'];
			$servicioEvento->codsis=$arrevento['codsis'];
			$servicioEvento->nomfisico=$arrevento['nomfisico'];
			$servicioEvento->desevetra=$arrevento['desevetra'];
	
			//completando la transaccion retorna 1 si no hay errores
			if(DaoGenerico::completarTrans($this->valido)) {
				$servicioEvento->tipoevento=true;
				$servicioEvento->incluirEvento();
				$this->mensaje.='Registro guardado con &#233;xito'; 		
			}
			else{
				$servicioEvento->tipoevento=false;
				$servicioEvento->desevetra=$arrevento['desevetra'];
				$servicioEvento->incluirEvento();
				$this->valido=false;
			}
			 
			//liberando variables y retornando el resultado de la operacion
			unset($this->daoRegistroEvento);
		}
		return $this->valido;
	}
/////////////////////////////
	public function eliminar($codemp,$objson,$arrevento)
	{
		$i=0;
		$monto=0;
		$arrcabecera = array();
		$fecha = convertirFechaBd($objson->fecha);
		DaoGenerico::iniciarTrans();
		
		if($this->valido){
			if(!validarFechaPeriodo($fecha)){
				$this->mensaje .=  'Verifique que el periodo, y el mes de la empresa est&#233;n abiertos';
				$this->valido = false;	
			}
		}
		if($this->valido){
			if($objson->tipo_destino=='P'){
				$codpro = $objson->cod_pro;
				$cedbene = '----------';
			}
			else if($objson->tipo_destino=='B'){
				$cedbene = $objson->cod_pro;
				$codpro = '----------';
			}
			else{
				$cedbene = '----------';
				$codpro = '----------';
			}
			$arrcabecera['codemp'] = $codemp;
			$arrcabecera['procede'] = $objson->procede;
			$arrcabecera['comprobante'] = fillComprobante($objson->comprobante);
			$arrcabecera['codban'] = $objson->codban;
			$arrcabecera['ctaban'] = $objson->ctaban;
			$arrcabecera['fecha'] = $fecha;
			$arrcabecera['descripcion'] = $objson->descripcion;
			$arrcabecera['tipo_comp'] = 1;
			$arrcabecera['tipo_destino'] = $objson->tipo_destino;
			$arrcabecera['cod_pro'] = $codpro;
			$arrcabecera['ced_bene'] = $cedbene;
			$arrcabecera['numpolcon'] = 0;
			$arrcabecera['esttrfcmp'] = 0;
			$arrcabecera['estrenfon'] = 0;
			$arrcabecera['codfuefin'] = $objson->confuefin;
			$arrcabecera['codusu'] = $_SESSION['la_logusr'];
			$arrcabecera['total'] = number_format(0,2,'.','');
			$serviciocomprobante = new ServicioComprobante();
			$this->valido = $serviciocomprobante->eliminarComprobante($arrcabecera,$arrevento);
			$this->mensaje .= $serviciocomprobante->mensaje;
			unset($serviciocomprobante);
			
			$servicioEvento = new ServicioEvento();
			$servicioEvento->evento=$arrevento['evento'];
			$servicioEvento->codemp=$arrevento['codemp'];
			$servicioEvento->codsis=$arrevento['codsis'];
			$servicioEvento->nomfisico=$arrevento['nomfisico'];
			$servicioEvento->desevetra=$arrevento['desevetra'];
	
			//completando la transaccion retorna 1 si no hay errores
			if(DaoGenerico::completarTrans($this->valido)) {
				$servicioEvento->tipoevento=true;
				$servicioEvento->incluirEvento();
				$this->mensaje.='Registro eliminado exitosamente'; 		
			}
			else{
				$servicioEvento->tipoevento=false;
				$servicioEvento->desevetra=$arrevento['desevetra'];
				$servicioEvento->incluirEvento();
				$this->valido=false;
			}
			 
			//liberando variables y retornando el resultado de la operacion
			unset($this->daoRegistroEvento);
		}
		return $this->valido;
	}
}
?>