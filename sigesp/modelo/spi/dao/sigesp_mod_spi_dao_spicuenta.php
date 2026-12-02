<?php
require_once('../../base/librerias/php/general/sigesp_lib_daogenerico.php');

class cuentaPresupuestaIngresoDao extends DaoGenerico{
	
	function __construct($table = false) {
		parent::__construct ( $table );
	}
	
	public function getCuePresuIngreso($codemp,$codigo,$denominacion,$status){
		/***********************************************************************************
		* @Descripcion: metodo que busca cuentas presupuestarias de ingreso 
		* de acuerdo a los parametros pasados.
		* @Autor: Ing. Gerardo Cordero
		************************************************************************************/
		$cadenasql = "	SELECT TRIM(spi_cuenta) AS spi_cuenta, denominacion
				  		FROM spi_cuentas
		         		WHERE codemp = '".$codemp."'
				   		AND spi_cuenta like '".$codigo."%' 
				   		AND UPPER(denominacion) like '%".strtoupper($denominacion)."%'
						AND status = '".$status."'
				 		ORDER BY spi_cuenta ASC";
		
		
		return $arrsolicitud = $this->buscarSql($cadenasql);
	}
}

?>