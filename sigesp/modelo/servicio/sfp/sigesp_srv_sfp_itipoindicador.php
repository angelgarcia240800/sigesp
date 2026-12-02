<?php
interface ITipoIndicador{
	public function buscarCodigoTipoIndicador($codemp);
	public function incluirTipoIndicador($codemp,$objson);
	public function buscarTipoInidacadores($codemp);
	public function modificarTipoIndicador($codemp,$objson);
	public function eliminarTipoIndicador($codemp,$objson);
}
?>