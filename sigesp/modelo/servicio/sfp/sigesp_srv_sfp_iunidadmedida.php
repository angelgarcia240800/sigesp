<?php
interface IUnidadMedida{
	public function buscarCodigoUnidad($codemp);
	public function incluirUnidad($codemp,$objson);
	public function buscarUnidades($codemp);
	public function modificarUnidad($codemp,$objson);
	public function eliminarUnidad($codemp,$objson);
}
?>