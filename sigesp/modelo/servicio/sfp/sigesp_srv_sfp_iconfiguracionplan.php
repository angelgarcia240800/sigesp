<?php
interface IConfiguracionPlan {
	public function guardarPlan($codemp,$anpresupuesto,$arrjson,$ultimo=false);
	public function buscarPlan($codemp,$anpresupuesto,$numest);
	public function actualizarPlan($codemp,$anpresupuesto,$arrjson);
	public function eliminarPlan($codemp,$anpresupuesto,$arrjson,$ultimo=false);
	public function validarRelaciones($codemp,$anpresupuesto,$arrjson);
}