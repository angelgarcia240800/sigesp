<?php
interface IFormulacionIngreso {
	public function buscarCuentaDistribucion($codemp, $anPresupuesto);
	public function buscarCuenta($codemp, $anPresupuesto, $campo, $valor);
	public function guardarPlanIngreso($codemp, $anPresupuesto, $arrjson);
	public function procesarFormulacionIngreso($codemp, $anPresupuesto, $arrjson);
}