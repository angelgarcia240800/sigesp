<?php
/**
 * @author Ing. Maryoly Caceres
 * @desc Interfaz del servicio Aprobacion y Reverso de la Solicitud de Pago, 
 * 		 este tiene la finalidad de describir de manera abstracta los metodos que 
 * 		 definen el comportamiento del servicio
 */
interface IServicioAprobacionSolPag {
	
	 /**
	 * @author Ing. Maryoly Caceres
	 * @desc Metodo que Procesa la Aprobacion o Reverso de la Solicitud de Pago
	 * @param Json $objson - json con los datos de la interfaz
	 * @return boolean $resultado - Variable indicando si se aprobar ó reversar la solicitud de pago
	 */
	public function ActualizarEstatus($objson);
	
}
?>