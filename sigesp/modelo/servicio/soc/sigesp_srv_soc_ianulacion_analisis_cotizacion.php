<?php
/**
 * @author Ing. Maryoly Caceres
 * @desc Interfaz del servicio anulacion de los analisis de cotizacion.
 */
interface IAnulacionAnaCot {
	 
	 /**
     * @author Ing. Maryoly Caceres
     * @desc Metodo que actualiza todos los analisis de cotizacion segun el estatus nuevo seleccionado
     * @param string $codemp - codigo de empresa
	 * @param array $arrAnaCot - arreglo con los datos de los analisis de cotizacion
     * @param int $estana - nuevo estatus que sera asignado a o los analisis de cotizacion
	 * @param array $arrevento - arreglo con los datos del log
     * */
	 public function actualizarEstatus($codemp,$arrAnaCot,$estana, $arrEvento);
}
?>