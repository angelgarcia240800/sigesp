<?php 
interface IFormulacionGasto {
	public function buscarEstructuraIntegrada($codemp, $anPresupuesto);
	public function buscarMetas($codemp);
	public function buscarCuentasGasto($codemp,$annoPresupuesto,$criterio,$valor);
	public function procesarFormulacionGasto($codemp, $anPresupuesto, $objJson);
}
?>