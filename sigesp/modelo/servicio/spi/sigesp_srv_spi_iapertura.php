<?php
/**
 * @author Ing. Maryoly Caceres
 * @desc Interfaz del servicio comprobante de apertura
 */
interface IComprobanteAperturaSPI 
{
	/**
	 * @author Ing. Maryoly Caceres
	 * @desc Método que carga la información de la apertura de cuentas en un data store.
	 * @param string $codemp - codigo de empresa
	 * @return Resulset Adodb con los datos de las cuentas.
	 */
	public function buscarCuentasApertura($codemp);

}