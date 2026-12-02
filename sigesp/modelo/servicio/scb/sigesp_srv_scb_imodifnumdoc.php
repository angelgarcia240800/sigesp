<?php
/**
 * @author Ingeniero Domingo Calicchio
 * @desc Interfaz del servicio parametro clasificacion, este tiene la finalidad 
 *       de describir de manera abstracta los metodos que definen el comportamiento
 *       del servicio
 */
interface imodifnumdoc 
{
	/**
	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
		public function cargarDocumentos($codemp, $as_codope, $as_documento, $as_fecdes, $as_fechas);
		
	/**
	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function actualizarDocumento($codemp, $as_numdoc, $as_codban, $as_ctaban, $as_codope, $as_estmov, $as_newnumdoc, $arrevento);

}