<?php
interface IIntegracion {
	public function buscarCodigoIntegracion($codemp, $an_presupuesto);
	public function guardarIntegracion($codemp, $anPresupuesto, $objetoJson);
}

?>