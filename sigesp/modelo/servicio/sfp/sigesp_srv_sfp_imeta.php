<?php
interface IMeta{
	public function buscarCodigoMeta($codemp);
	public function incluirMeta($codemp,$objson);
	public function buscarMetas($codemp);
	public function modificarMeta($codemp,$objson);
	public function eliminarMeta($codemp,$objson);
}
?>