<?php
/**
 * @author Ing. Maryoly Caceres
 * @desc Interfaz del servicio Anulacion de la Solicitud de Pago, 
 * 		 este tiene la finalidad de describir de manera abstracta los metodos que 
 * 		 definen el comportamiento del servicio
 */
interface IServicioAnulacionSolPag {
	
	 /**
	 * @author Ing. Maryoly Caceres
	 * @desc Metodo que Procesa la Anulacion de la Solicitud de Pago
	 * @param Json $objson - json con los datos de la interfaz
	 * @return boolean $resultado - Variable indicando si se anulo la recepcion de documento
	 */
	public function ActualizarEstatus($objson);
	
}
?>