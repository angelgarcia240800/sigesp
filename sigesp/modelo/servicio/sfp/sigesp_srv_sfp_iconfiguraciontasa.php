<?php
interface IConfiguracionTasa{
	public function incluirTasa($codemp, $anPresupuesto, $objson);
	public function buscarTasas($paramentros);
	public function buscarTasaCatalogo($codemp, $anPresupuesto, $criterio, $valor);
}	
?>