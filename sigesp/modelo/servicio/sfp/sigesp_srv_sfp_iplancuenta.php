<?php
interface IPlanCuenta {
	public function buscarPlanCuenta($codemp,$anpresupuesto);
	public function guardarPlanCuenta($codemp,$anpresupuesto,$arrjson);
	public function obtenerCantidadDigitosCuenta();
	public function obtenerCuentaPlanGeneral($criterio,$valor);
	public function buscarFormatoCuenta($codemp);
	public function obtenerNiveles($formato);
	public function verificarHijas($cuenta);
	public function existeCuenta($cuenta,$codemp,$anPresupuesto);
	public function obtenerDenominacion($cuenta);
	public function eliminarCuenta($codemp,$anpresupuesto,$arrjson);
}

?>