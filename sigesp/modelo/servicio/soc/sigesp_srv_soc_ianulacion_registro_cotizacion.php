<?php
/**
 * @author Ing. Maryoly Caceres
 * @desc Interfaz del servicio anulacion de cotizaciones.
 */
interface IAnulacionRegCot {
	 
	 /**
     * @author Ing. Maryoly Caceres
     * @desc Metodo que actualiza todas las cotizaciones segun el estatus nuevo seleccionado
     * @param string $codemp - codigo de empresa
	 * @param array $arrRegCot - arreglo con los datos de las cotizaciones
     * @param int $estcot - nuevo estatus que sera asignado a o las cotizaciones
	 * @param array $arrevento - arreglo con los datos del log
     * */
	 public function actualizarEstatus($codemp,$arrRegCot,$estcot, $arrEvento);
	 
}
?>