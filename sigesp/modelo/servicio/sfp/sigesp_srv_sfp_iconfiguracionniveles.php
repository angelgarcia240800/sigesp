<?php
interface IConfiguracionNivel{
	public function buscarNiveles($codemp,$anpresupuesto,$tipo);
	public function incluirVariosNiveles($codemp,$anpresupuesto,$arrjson);
	public function actualizarVariosNiveles($codemp,$anpresupuesto,$arrjson);
	public function eliminarNivel($codemp,$anpresupuesto,$arrjson);
	public function obtenerNombreUlitmoNivel($codemp, $anPresupuesto, $tipo);
	public function verificarRelaciones($codemp, $anpresupuesto, $arrjson);
}