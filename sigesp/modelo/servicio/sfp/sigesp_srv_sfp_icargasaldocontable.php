<?php
interface ICargaSaldoContable {
	public function buscarDigitosCuentas($codempsig);
	public function buscarSaldosIniciales($codempsig,$codemp,$anpresupuesto);
}