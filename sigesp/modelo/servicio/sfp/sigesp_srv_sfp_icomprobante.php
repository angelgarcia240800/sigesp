<?php
interface IComprobante {
	public function buscarCodigoComprobante($codemp);
	public function existeComprobante($codemp,$procede,$comprobante,$fecha,$annoPresupuesto);
	public function guardarComprobante($arrcabecera,$arrdetalle);
}