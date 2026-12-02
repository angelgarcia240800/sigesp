<?php
/**
 * @author Ingeniero Domingo Calicchio
 * @desc Interfaz del servicio parametro clasificacion, este tiene la finalidad 
 *       de describir de manera abstracta los metodos que definen el comportamiento
 *       del servicio
 */
interface iprocesar_no_contabilizables 
{
	/**
	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function cargarDatos($codemp, $as_accion, $as_numdoc, $ad_fecmov, $as_codope, $as_codban, $as_ctaban);
	
	/**
	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function guardarDatos($as_numdoc, $as_codban, $as_ctaban, $as_codope, $as_accion);	

}