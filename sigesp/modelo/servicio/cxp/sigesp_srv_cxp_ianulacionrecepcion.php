<?php
/**
 * @author Ing. Maryoly Caceres
 * @desc Interfaz del servicio Anulacion de la Recepcion de Documento, 
 * 		 este tiene la finalidad de describir de manera abstracta los metodos que 
 * 		 definen el comportamiento del servicio
 */
interface IServicioAnulacionRecDoc {
	
	 /**
	 * @author Ing. Maryoly Caceres
	 * @desc Metodo que Procesa la Anulacion de la Recepcion de Documento
	 * @param Json $objson - json con los datos de la interfaz
	 * @return boolean $resultado - Variable indicando si se anulo la recepcion de documento
	 */
	public function ActualizarEstatus($objson);
	
}
?>