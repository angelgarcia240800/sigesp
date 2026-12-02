<?php
interface IEstructuraAdministrativa {
	public function buscarEstructuraAdministrativa($codemp,$anpresupuesto,$nivel);
	public function guardarEstructuraAdministrativa($codemp,$anpresupuesto,$data);
	public function filtrarEstructuraAdministrativa($codemp,$anpresupuesto,$nivel,$codigo);
	public function actualizarEstructuraAdministrativa($codemp,$anpresupuesto,$arrjson);
	public function eliminarEstructuraAdministrativa($codemp,$anpresupuesto,$registro);
	public function validarRelaciones($codemp,$anpresupuesto,$registro);
}