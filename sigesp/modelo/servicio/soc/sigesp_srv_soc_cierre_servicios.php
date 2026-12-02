<?php
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_fabricadao.php');
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv."/modelo/servicio/soc/sigesp_srv_soc_icierre_servicios.php");

class ServicioCierreServicios implements ICierreServicios {

	public  $mensaje; 
	public  $valido; 
	private $conexionBaseDatos;
	private $servicioComprobante;
	private $daoCierreServicios;
	
	public function ServicioCierreServicios() {
		$this->mensaje = '';
		$this->valido = true;
	}
	
	function load_monto_causado_anterior($codemp,$comprobante,$procede){
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$sql = "";
		$monto=0;
		$valido=true; 
		$arreglo = array();
		
		$sql="SELECT SUM(CASE WHEN cxp_rd_spg.monto is null THEN 0 ELSE cxp_rd_spg.monto END) AS monto ".
			" FROM cxp_rd_spg, cxp_rd ".
			" WHERE cxp_rd_spg.codemp='{$codemp}' ".
			"   AND cxp_rd_spg.procede_doc='{$procede}' ".
			"   AND cxp_rd_spg.numdoccom='{$comprobante}' ".
			"   AND cxp_rd_spg.codemp=cxp_rd.codemp ".
			"   AND trim(cxp_rd_spg.numrecdoc) = trim(cxp_rd.numrecdoc) ".
			"   AND cxp_rd_spg.codtipdoc=cxp_rd.codtipdoc ".
			"   AND trim(cxp_rd_spg.ced_bene) = trim(cxp_rd.ced_bene) ".
			"   AND cxp_rd_spg.cod_pro=cxp_rd.cod_pro ".
			"   AND cxp_rd.estprodoc<>'A' "; 
		
		$data = $this->conexionBaseDatos->Execute($sql);
		if($data === false){
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
			$valido = false;
		}
		else{
			$arreglo[0]['monto'] = $data->fields['monto'];
		}
		$arreglo[1]['valido'] = $valido;
		return $arreglo;
	}
	
	public function cargarOrdenes($codemp,$estpenalm,$fecdesde,$fechasta){
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSQL = "";
		$cadenaFiltro = "";
		$arrOrdenes = array();
		
		if((!empty($fecdesde)) && (!empty($fechasta))){
			$fecdesde = convertirFechaBd($fecdesde);
			$fechasta = convertirFechaBd($fechasta);
			$cadenaFiltro = " AND fecordcom BETWEEN '{$fecdesde}' AND '{$fechasta}'";
		}
		if(!empty($estpenalm)){
			$cadenaFiltro = $cadenaFiltro." AND estpenalm = '{$estpenalm}'";
		}
		$cadenaSQL = "SELECT numordcom,cod_pro,fecordcom,montot,coduniadm,".
		 		"            (SELECT nompro FROM rpc_proveedor".
				"             WHERE rpc_proveedor.cod_pro=soc_ordencompra.cod_pro) AS nompro,".	
		 		"            (SELECT denuniadm FROM spg_unidadadministrativa".
			 	"             WHERE spg_unidadadministrativa.coduniadm=soc_ordencompra.coduniadm) AS denuniadm".	
				"     FROM soc_ordencompra".
				"     WHERE codemp='{$codemp}'".
				"   	AND estcom>='2' {$cadenaFiltro}";
		
		if($estpenalm=="0"){		
			$cadenaSQL=$cadenaSQL."   AND (estcondat = 'S' OR estcondat = '-')".
								  "   AND numordcom IN (SELECT numdoccom FROM cxp_rd_spg,cxp_rd".
													"   WHERE cxp_rd_spg.codemp='{$codemp}'".
													"     AND cxp_rd_spg.procede_doc='SOCCOS'".
													"     AND cxp_rd.estprodoc<>'A'".
													"     AND cxp_rd_spg.codemp=cxp_rd.codemp".
													"     AND cxp_rd_spg.numrecdoc=cxp_rd.numrecdoc".
													"     AND cxp_rd_spg.codtipdoc=cxp_rd.codtipdoc".
													"	  AND cxp_rd_spg.cod_pro=cxp_rd.cod_pro".
													"     AND cxp_rd_spg.ced_bene=cxp_rd.ced_bene)";	
		}
		else if($estpenalm=="1"){
			$cadenaSQL=$cadenaSQL." AND estordcie='1'";
		}
		$data = $this->conexionBaseDatos->Execute($cadenaSQL);
		if($data === false){
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		else{
			$arreglo = object_to_array($data);
			$total = count($arreglo);
			$l=0;
			for($i=0; $i<$total; $i++){
				$numordcom = $arreglo[$i]["numordcom"];
				$nompro =    $arreglo[$i]["nompro"];
				$codpro =    $arreglo[$i]["cod_pro"];
				$fecordcom = $arreglo[$i]["fecordcom"];
				$montot =    $arreglo[$i]["montot"];
				$coduniadm = $arreglo[$i]["coduniadm"];
				$denuniadm = $arreglo[$i]["denuniadm"];
				$fecordcom = $arreglo[$i]["fecordcom"];
				$arreglomonto = $this->load_monto_causado_anterior($codemp,$numordcom,'SOCCOS');
				if(($arreglomonto[1]['valido'])&&($montot>$arreglomonto[0]['monto'])){
					$monreverso=($montot-$causado);
					$montot=number_format($montot,2,",",".");
					$monreverso=number_format($monreverso,2,",",".");
					$arrOrdenes[$l]["numordcom"] = $arreglo[$i]["numordcom"];
					$arrOrdenes[$l]["nompro"] = $arreglo[$i]["nompro"];
					$arrOrdenes[$l]["cod_pro"] = $arreglo[$i]["cod_pro"];
					$arrOrdenes[$l]["fecordcom"] = $arreglo[$i]["fecordcom"];
					$arrOrdenes[$l]["coduniadm"] = $arreglo[$i]["coduniadm"];
					$arrOrdenes[$l]["denuniadm"] = $arreglo[$i]["denuniadm"];
					$arrOrdenes[$l]["montot"] = $montot;
					$arrOrdenes[$l]["monreverso"] = $monreverso;
					$l++;
				}
			}
		}
		return $arrOrdenes;
	}
}
?>