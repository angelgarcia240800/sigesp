<?php
/**
 * @author Ing. Maryoly Caceres
 * @desc Interfaz del servicio Integracion para los Ingresos
 */
interface IIntegracionSPI {
	 
	 /**
	 * @author Ing. Maryoly Caceres
  * @desc Metodo que busca los comprobantes de modificaciones presupuestaria de ingreso segun filtros
	 * @param string $comprobante - comprobante de la modificacion presupuestaria de ingreso
	 * @param string $procede - procedencia
	 * @param date $fecha - fecha del comprobante
	 * @param string $estatus - estatus del comprobante 
	 */
	public function buscarCmpSpi($comprobante,$procede,$fecha,$estatus);
		
}
?>