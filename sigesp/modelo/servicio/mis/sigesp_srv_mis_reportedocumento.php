<?php
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_fabricadao.php');
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv."/modelo/servicio/mis/sigesp_srv_mis_ireportedocumento.php");

class ServicioReporteDocumento implements IReporteDocumento {
	public  $mensaje; 
	public  $valido; 
	private $conexionBaseDatos; 
		
	public function ServicioReporteDocumento() {
		$this->mensaje = '';
		$this->valido = true;
	}

	public function buscarDocumentos($codusu, $fecdes, $fechas, $modulo, $concepto, $order) {
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$parametroBusqueda = '';
		
		if($fecdes!='' && $fechas!=''){
			$parametroBusqueda .= "AND cmp.fecha  between '".convertirFechaBd($fecdes)."' AND '".convertirFechaBd($fechas)."' ";	
		}
				
		if ($codusu!='') {
			$parametroBusqueda .= "AND cmp.codusu like '%".$codusu."%' ";
		}
		
		if($modulo!="NSD"){
			$parametroBusqueda .= "AND cmp.procede like '".$modulo."%' ";	
		}
		
		if($concepto!=""){
			$parametroBusqueda .= "AND cmp.descripcion like '%".$concepto."%'";
		}
	
		$cadenaSQL = "SELECT cmp.comprobante AS numdoc,cmp.total as monto,cmp.fecha,cmp.procede,pro.desproc,cmp.codusu
				 		FROM sigesp_cmp cmp
				 			INNER JOIN sigesp_procedencias pro ON cmp.procede=pro.procede
				 		WHERE cmp.codemp = '".$_SESSION["la_empresa"]["codemp"]."' 
				       	".$parametroBusqueda."  
				 		ORDER BY ".$order;
		
		return $this->conexionBaseDatos->Execute($cadenaSQL);
	}
	
	public function buscarUsuarios() {
		$cadenaSQL = "SELECT 
						FROM sss_usuarios
						WHERE codemp = '".$_SESSION["la_empresa"]["codemp"]."'";
	}
	
}
?>