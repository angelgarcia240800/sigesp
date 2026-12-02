<?php
/**
 * @author Ing. Maryoly Caceres
 * @desc Interfaz del servicio Cuentas por Pagar, 
 * 		 este tiene la finalidad de describir de manera abstracta los metodos que 
 * 		 definen el comportamiento del servicio
 */
interface IRecepcionDocumento {

	/**
	 * @author Ing. Maryoly Caceres
	 * @desc   Metodo que busca los tipos de documentos
	 * @param  string    $codemp - codigo de la empresa
	 * @return resultset $data - arreglo con los diferentes tipos de documentos
	 */
	public function buscarTipoDocumento($codemp);
	
}
?>