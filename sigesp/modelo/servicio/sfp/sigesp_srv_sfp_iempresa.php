<?php
interface iempresa {
	public function buscarCodigoEmpresa();
	public function buscarFormatosCuenta($codemp);
	public function nuevaEmpresa($codemp);
	public function guardarEmpresa($codemp, $objson, $arrevento);
	public function buscarEmpresas();
	public function eliminarEmpresa($codemp,$objson,$arrevento);
	public function buscarEmpresa($codemp);
	public function modificarEmpresa($codemp,$objson,$arrevento); 
}