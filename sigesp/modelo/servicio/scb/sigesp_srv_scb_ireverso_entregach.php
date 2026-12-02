<?php
/**
 * @author Ingeniero Domingo Calicchio
 * @desc Interfaz del servicio parametro clasificacion, este tiene la finalidad 
 *       de describir de manera abstracta los metodos que definen el comportamiento
 *       del servicio
 */
interface ireverso_entregach 
{
	/**
	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function cargarDatos($codemp, $as_tipproben, $as_codproben, $ls_cedula, $ls_nombre);
	
	/**
	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function guardarDatos($as_tipproben, $as_codproben, $as_cedula, $as_nombre, $ad_fechaentrega, $as_numdoc, $as_codban, $as_ctaban, $ai_procesado);	

}