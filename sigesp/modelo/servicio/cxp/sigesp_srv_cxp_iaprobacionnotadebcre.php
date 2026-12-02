<?php
/**
 * @author  Vianel Rodriguez
 * @desc Interfaz del servicio Cuentas por Pagar, 
 * 		 este tiene la finalidad de describir de manera abstracta los metodos que 
 * 		 definen el comportamiento del servicio
 */
interface IAprobacionNota {

	/**
	 * @author  Vianel Rodriguez
	 * @desc   Metodo que busca las notas de debito/credito
	 * @param  string    $codemp - codigo de la empresa
	 * @return resultset $data - arreglo con los diferentes tipos de documentos
	 */
	public function buscarNota($codemp,$numdc,$numsol,$tipo,$fecregdes,$fecreghas,$repcon,$estapr,$codigodestino);
	
}
?>
