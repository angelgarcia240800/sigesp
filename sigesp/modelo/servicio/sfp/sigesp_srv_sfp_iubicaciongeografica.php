<?php
interface IUbicacionGeografica {
	public function buscarUbicacion($codemp,$anpresupuesto,$objetoJson);
	public function guardarUbicacionGeografica($codemp,$anpresupuesto,$arrjson);
	public function actualizarUbicacionGeografica($codemp,$anpresupuesto,$arrjson);
	public function validarRelaciones($codemp,$numest,$arrjson);
	public function eliminarUbicacionGeografica($codemp,$anpresupuesto,$arrjson);
}

?>