<?php
/**
 * @author Ing. Maryoly Caceres
 * @desc Interfaz del servicio aprobacion analisis de cotizacion.
 */
interface IAprobacionAnaCot {
		
	 /**
     * @author Ing. Maryoly Caceres
     * @desc Metodo que recorre el grid y modifica los analisis de cotizacion que esten dispuestas para Aprobacion/Reverso.
     * @param string $codemp - codigo de empresa
     * @param string $tipo - tipo de distribucion
     * @param Json $objson
     * @return integer $resultado - numero que indica si el proceso fue efectivo valor 1 y 0
     * */
	 public function actualizarEstatus($codemp,$tipo,$objson,$arrEvento);
	 
}
?>