<?php
interface IIndicador{
	public function buscarCodigoIndicador($codemp);
	public function incluirIndicador($codemp,$objson);
	public function buscarIndicadores($codemp);
	public function modificarIndicador($codemp,$objson);
	public function eliminarIndicador($codemp,$objson);
}
?>