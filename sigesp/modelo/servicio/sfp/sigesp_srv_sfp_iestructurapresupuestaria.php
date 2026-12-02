<?php
interface IEstructuraPresupuestaria {
	public function guardarEstructura($codemp,$anpresupuesto,$arrjson,$ultimo=false);
	public function buscarEstructura($codemp,$anpresupuesto,$objetoJson);
	public function actualizarEstructura($codemp,$anpresupuesto,$arrjson);
	public function eliminarEstructura($codemp,$anpresupuesto,$arrjson,$ultimo=false);
	
}