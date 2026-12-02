<?php
/**
 * @author Ing. Maryoly Caceres
 * @desc Interfaz del servicio aprobacion orden de compra.
 */
interface IAprobacionOrdCom {
	 
	 /** 
     * @author Ing. Maryoly Caceres
     * @desc Metodo que actualiza todos los registros de las ordenes de compra segun el estatus nuevo seleccionado
     * @param string $codemp - codigo de empresa
	 * @param array $arrOrdenCompra - arreglo con los datos de las ordenes de compra
     * @param int $estapro - nuevo estatus que sera asignado a o las ordenes de compra
	 * @return integer $resultado - numero que indica si el proceso fue efectivo valor 1 y 0
     * */
	public function actualizarEstatus($codemp,$arrOrdenCompra,$estapro, $arrEvento);
}
?>