<?php
$dirsrvrpc = "";
$dirsrvrpc = dirname(__FILE__);
$dirsrvrpc = str_replace("\\","/",$dirsrvrpc);
$dirsrvrpc = str_replace("/modelo/servicio/sno","",$dirsrvrpc); 
require_once ($dirsrvrpc."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvrpc."/modelo/servicio/sno/sigesp_srv_sno_ipersonal.php");
require_once ($dirsrvrpc."/modelo/servicio/sss/sigesp_srv_sss_evento.php");

/**
 * @author Ing. Yesenia Moreno de Lang
 * @desc clase que sirve a la pantalla personal, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioPersonal implements ipersonal
{
	private $daoPersonal;
	private $conexionbd;
	
	public function servicioPersonal()
	{
		$this->daoPersonal = null;	
		$this->conexionbd  = ConexionBaseDatos::getInstanciaConexion();
		$this->valido=true;
		$this->mensaje='';		
	}

	public function buscarPersonal($codemp,$codper,$cedper,$nomper,$apeper,$esBeneficiario)
	{
		$cadenaFiltro = '';
		$cadenaOrden = '';
		if(!empty($esBeneficiario))
		{ 
			$cadenaFiltro = $cadenaFiltro." AND cedper NOT IN (SELECT ced_bene FROM rpc_beneficiario  WHERE codemp = '".$codemp."')";
		}
		if(!empty($codper))
		{
			$cadenaFiltro = $cadenaFiltro." AND codper like '%$codper%'";
		}
		if(!empty($cedper))
		{
			$cadenaFiltro = $cadenaFiltro." AND cedper like '%$cedper%'";
		}
		if(!empty($nomper))
		{
			$cadenaFiltro =  $cadenaFiltro." AND ".ConexionBaseDatos::criterioUpperSIGESP('nomper', "'%{$nomper}%'", 'LIKE');
		}
		if(!empty($apeper))
		{
			$cadenaFiltro =  $cadenaFiltro." AND ".ConexionBaseDatos::criterioUpperSIGESP('apeper', "'%{$apeper}%'", 'LIKE');
		}
		switch (strtoupper($_SESSION["ls_gestor"]))
		{
			case "MYSQLT":
				$cadenaOrden .= ' ORDER BY CAST(trim(cedper) AS SIGNED) ';
				break;

			case "MYSQLI":
				$cadenaOrden .= ' ORDER BY CAST(trim(cedper) AS SIGNED) ';
				break;
				
			case "POSTGRES":
				$cadenaOrden .= ' ORDER BY CAST(trim(cedper) AS INT) ';
				break;
				
			case "OCI8PO":
				$cadenaOrden .= 'ORDER BY CAST(trim(cedper) AS INT) ';
				break;
	   	}
		
		$cadenaSql ="SELECT codper, cedper, nomper, apeper ".
					"  FROM sno_personal ".
					" WHERE codemp='".$codemp."' ".
					"   AND estper='1' ".
					"   {$cadenaFiltro}".
					"  ".$cadenaOrden;
		$dataSet  = $this->conexionbd->Execute ( $cadenaSql );
		if ($dataSet===false)
		{
			$this->mensaje .= '  ->'.$this->conexionbd->ErrorMsg();
			$this->valido = false;
		}
		return $dataSet;		
	}
}
?>