<?php
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv.'/modelo/servicio/cxp/sigesp_srv_cxp_iaprobacionnotadebcre.php');
require_once ($dirsrv.'/modelo/servicio/sss/sigesp_srv_sss_evento.php');

class ServicioAprobacionNota implements IAprobacionNota
{

	public  $mensaje; 
	public  $valido; 
	public  $conexionBaseDatos;
	public  $servicioComprobante;
		
	public function ServicioAprobacionNota() 
	{
		$this->mensaje = '';
		$this->valido = true;
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();		
	}

	public function buscarNota($codemp,$numdc,$numsol,$tipo,$fecregdes,$fecreghas,$repcon,$estapr,$codigodestino)
	{
		
		if($tipo=='P')
		{
			$ls_aux_sql=	" AND cxp_sol_dc.cod_pro like'%".$codigodestino."%'  ";
		}
		else
		{
			$ls_aux_sql=	" AND cxp_sol_dc.ced_bene like '%".$codigodestino."%'  ";
		}

		if($numsol!="")
		{
			$ls_aux_sql=	$ls_aux_sql." AND cxp_sol_dc.numsol like '%".$numsol."%' ";
		}
		if($repcon!="")
		{
			$ls_aux_sql=	$ls_aux_sql." AND cxp_sol_dc.numrecdoc like '%".$repcon."%' ";
		}
		if($numdc!="")
		{
			$ls_aux_sql=	$ls_aux_sql." AND cxp_sol_dc.numdc like '%".$numdc."%' ";
		}
		if($fecregdes!="" && $fecreghas!="" )
		{
			$ls_aux_sql=	$ls_aux_sql." AND cxp_sol_dc.fecope BETWEEN '".convertirFechaBd($fecregdes)."' AND '".convertirFechaBd($fecreghas)."' ";
		}
		if($estapr!="")
		{
			$ls_aux_sql=	$ls_aux_sql." AND cxp_sol_dc.estapr = '".$estapr."' ";
		}
		if($_SESSION["ls_gestor"]=="MYSQL")
		{
			$ls_aux=" CONCAT(rpc_beneficiario.nombene,' ',rpc_beneficiario.apebene) ";
		}
		else
		{
			$ls_aux=" (rpc_beneficiario.nombene||' '||rpc_beneficiario.apebene) ";
		}

	
		$cadenasql="SELECT *, (CASE 
			WHEN cxp_sol_dc.cod_pro='----------' THEN 
				    (SELECT nombene||' '||apebene  FROM rpc_beneficiario                                              
					WHERE cxp_sol_dc.codemp=rpc_beneficiario.codemp   
			               AND cxp_sol_dc.ced_bene=rpc_beneficiario.ced_bene)
			WHEN cxp_sol_dc.ced_bene='----------' THEN 
			      (SELECT nompro FROM rpc_proveedor                                            
			           WHERE cxp_sol_dc.codemp=rpc_proveedor.codemp                                               
			         AND cxp_sol_dc.cod_pro=rpc_proveedor.cod_pro)  
			ELSE 'NINGUNO'
			END) as nombre
		
		".
				   "FROM cxp_sol_dc WHERE codemp='".$codemp."' ".$ls_aux_sql.
				   "ORDER BY numsol ";
		$cadena = $this->conexionBaseDatos->Concat('nombene',"' '",'apebene');

	
		$data = $this->conexionBaseDatos->Execute ( $cadenasql );
		if ($data===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		return $data;
	}
	
	
	
}
?>
