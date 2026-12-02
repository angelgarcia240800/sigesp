<?php
require_once ("../../base/librerias/php/general/sigesp_lib_daogenerico.php");

class ServicioScg {
	private $daogenerico;
	
	public function ServicioScg($tabla) {
		$this->daogenerico = new DaoGenerico ( $tabla );
	}
	
	public function getCodemp() {
		return $this->daogenerico->codemp;
	}
	
	public function setCodemp($codemp) {
		
		$this->daogenerico->codemp = $codemp;
	}
	
	/***********************************/
	/* Metodos Estandar DAO Generico   */
	/***********************************/
	
	public static function iniTransaccion() {
		DaoGenerico::iniciarTrans ();
	}
	
	public static function comTransaccion() {
		return DaoGenerico::completarTrans ();
	}
	
	public function incluirDto($dto) {
		
		$this->pasarDatos ( $dto );
		$this->daogenerico->incluir ();
	}
	
	public function modificarDto($dto) {
		
		$this->pasarDatos ( $dto );
		$this->daogenerico->modificar ();
	}
	
	public function eliminarDto($dto) {
		
		$this->pasarDatos ( $dto );
		$this->daogenerico->eliminar ();
	}
	
	function pasarDatos($ObJson) {
		$arratributos = $this->daogenerico->getAttributeNames();
		foreach ( $arratributos as $IndiceDAO ) {
			foreach ( $ObJson as $IndiceJson => $valorJson ) {
				if ($IndiceJson == $IndiceDAO && $IndiceJson != "codemp") {
					$this->daogenerico->$IndiceJson = utf8_decode ( $valorJson );
				} else {
					$GLOBALS [$IndiceJson] = $valorJson;
				}
			}
		}
	}
	
	public function buscarTodos($campoorden="",$tipoorden=0) {
		
		return $this->daogenerico->leerTodos ($campoorden,$tipoorden);
	}
	
	public function buscarCampo($campo, $valor) {
		
		return $this->daogenerico->buscarCampo ( $campo, $valor );
	}
	
	public function buscarCampoRestriccion($restricciones)  {
		
		return $this->daogenerico->buscarCampoRestriccion($restricciones) ;
	}
	
	public function buscarSql($cadenasql)  {
		
		return $this->daogenerico->buscarSql($cadenasql) ;
	}
	
	public function obtenerPrimaryKey()
	{
		return $this->daogenerico->obtenerArregloPk();
	}
	
	public function concatenarSQL($arreglocadena)
	{
		return $this->daogenerico->concatenarCadena($arreglocadena);
	}
	/***************************************/
	/* Fin Metodos Estandar DAO Generico   */
	/***************************************/
	
	/***************************************/
	/* Metodos Asociados al Servicio       */
	/***************************************/
	public function buscarCuentasResultado() {
	
		$cadenasql = "";
			
		$arreglo[0]="(SELECT CASE esttipcont WHEN 1 THEN resultado ".
			        "    ELSE resultado_h ".
			        " END AS resultado FROM sigesp_empresa WHERE codemp = '".$this->daogenerico->codemp."') ";
		$arreglo[1]="'%'";
		
		$criterio = $this->concatenarSQL($arreglo);
		
		$cadenasql = "SELECT sc_cuenta, denominacion ".
					 " FROM scg_cuentas WHERE codemp= '".$this->daogenerico->codemp."'".
		             " AND sc_cuenta like ".$criterio." AND status = 'C' ORDER BY sc_cuenta";
		
		$resultado = $this->daogenerico->buscarSql ( $cadenasql );
		
		return $resultado;
	
	}
	
	public function buscarCuentasSCG($codemp, $cuenta, $denominacion)
	{
		$cadenasql = "SELECT sc_cuenta, denominacion 
						FROM scg_cuentas 
						WHERE codemp='{$codemp}' 
						  AND sc_cuenta like '{$cuenta}%' 
						  AND denominacion like '%{$denominacion}%'  
						ORDER BY sc_cuenta";
		return $this->daogenerico->buscarSql ( $cadenasql );
	}
	
	public function buscarCuentasFinancieras()
	{
		$cadenasql = "SELECT sc_cuenta, denominacion ".
					 " FROM scg_cuentas WHERE codemp='".$this->daogenerico->codemp."'".
		             " AND sc_cuenta like '13%' ORDER BY sc_cuenta";
		$resultado = $this->daogenerico->buscarSql ( $cadenasql );
		
		return $resultado;
	}
	
	public function buscarCuentasFiscales()
	{
		$cadenasql = "SELECT sc_cuenta, denominacion ".
					 " FROM scg_cuentas WHERE codemp='".$this->daogenerico->codemp."'".
		             " AND sc_cuenta like '21%' ORDER BY sc_cuenta";
		
		$resultado = $this->daogenerico->buscarSql ( $cadenasql );
		
		return $resultado;
	}
	
	public function buscarCuentasSinMovimiento()
	{
		$criterio[0][0]="codemp";
		$criterio[0][1]="=";
		$criterio[0][2]=$this->daogenerico->codemp;
		$criterio[0][3]=0;
		$criterio[1][0]="status";
		$criterio[1][1]="=";
		$criterio[1][2]="S";
		$criterio[1][3]=2;
		$criterio[2][0]="sc_cuenta";
		$criterio[2][1]="ORDER BY";
		$criterio[2][2]="ASC";
		$criterio[2][3]=2;
		
		return $this->buscarCampoRestriccion($criterio);
	}
	
	public function buscarCuentasConMovimiento()
	{
		$criterio[0][0]="codemp";
		$criterio[0][1]="=";
		$criterio[0][2]=$this->daogenerico->codemp;
		$criterio[0][3]=0;
		$criterio[1][0]="status";
		$criterio[1][1]="=";
		$criterio[1][2]="C";
		$criterio[1][3]=2;
		$criterio[2][0]="sc_cuenta";
		$criterio[2][1]="ORDER BY";
		$criterio[2][2]="ASC";
		$criterio[2][3]=2;
		
		return $this->buscarCampoRestriccion($criterio);
	}

	/***************************************/
	/* Fin Metodos Asociados al Servicio   */
	/***************************************/	

}

?>