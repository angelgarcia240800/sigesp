<?php
/**
 * @author Ing. Maryoly Caceres
 * @desc Interfaz del servicio generacion de ordenes de analisis de cotizacion.
 */
interface IGeneracionOrdAna {

	/**
     * @author Ing. Maryoly Caceres
     * @desc Metodo que generar la orden de compra apartir del analisis de cotizacion.
     * @param string $codemp - codigo de empresa
     * @param Json $objson
     * @return integer $resultado - numero que indica si el proceso fue efectivo valor 1 sino 0
     * */
	function generarOrdCom($codemp,$objson);
}
?>