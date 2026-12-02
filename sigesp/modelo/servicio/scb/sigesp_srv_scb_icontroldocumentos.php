<?php
/**
 * @author Ingeniero Domingo Calicchio
 * @desc Interfaz del servicio parametro clasificacion, este tiene la finalidad 
 *       de describir de manera abstracta los metodos que definen el comportamiento
 *       del servicio
 */
interface icontroldocumentos 
{
	/**
	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function cargarDatos($codemp, $as_codban, $as_ctaban, $as_fecdes, $as_fechas, $as_estatus);
	
	/**
	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function guardarDatos($as_codban, $as_ctaban, $as_numdoc, $as_codope, $as_estmov, $as_estatus);	

}