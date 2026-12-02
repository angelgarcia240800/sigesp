<?php
/**
 * @author Ing. Yesenia Morenoo
 * @desc Interfaz del servicio de eventos de seguridad, 
 * 		 este tiene la finalidad de describir de manera abstracta los metodos que 
 * 		 definen el comportamiento del servicio
 */
interface IEvento {
	
	 /**
	 * @author Ing. Yesenia Moreno
	 * @desc   Metodo que inserta un evento en los registros de transacciones
	 * @param  string  $evento - Evento que se va a incluir
	 * @param  string  $tipoevento - Tipo de transaccion si es de Exito ó error
	 * @return boolean $valido - si se registro el evento de manera exitosa
	 */
	public function incluirEvento();	
}
?>