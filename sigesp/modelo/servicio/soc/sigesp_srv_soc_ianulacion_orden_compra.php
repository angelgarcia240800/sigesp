<?php
/**
 * @author Ing. Maryoly Caceres
 * @desc Interfaz del servicio anulacion de ordenes de compra.
 */
interface IAnulacionOrdCom {

	 /**
     * @author Ing.Maryoly Caceres
     * @desc Metodo que actualiza todos los registros de las ordenes de compra segun el estatus nuevo seleccionado
     * @param string $codemp - codigo de empresa
	 * @param array $arrOrdenCompra - arreglo con los datos de las ordenes de compra
     * @param int $estcom - nuevo estatus que sera asignado a o las ordenes de compra
	 * @param array $arrevento - arreglo con los datos del log
     * */
	public function actualizarEstatus($codemp,$arrOrdenCompra,$estcom, $arrEvento);
}
?>