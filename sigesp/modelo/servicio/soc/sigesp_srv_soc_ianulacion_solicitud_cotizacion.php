<?php
/**
 * @author Ing. Maryoly Caceres
 * @desc Interfaz del servicio anulacion de solicitud de cotizacion.
 */
interface IAnulacionSolCot {
	 
	 /**
     * @author Ing. Maryoly Caceres
     * @desc Metodo que actualiza todas las solicitudes de cotizacion segun el estatus nuevo seleccionado
     * @param string $codemp - codigo de empresa
	 * @param array $arrSolCot - arreglo con los datos de las ordenes de compra
     * @param int $estcot - nuevo estatus que sera asignado a o las solicitudes de cotizacion
	 * @param array $arrevento - arreglo con los datos del log
     * */
	public function actualizarEstatus($codemp,$arrSolCot,$estcot, $arrEvento);
	 
}
?>