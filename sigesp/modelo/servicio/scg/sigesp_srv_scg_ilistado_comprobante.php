<?php
/**
 * @author Ingeniero Carlos Zambrano
 * @desc Interfaz del servicio parametro clasificacion, este tiene la finalidad 
 *       de describir de manera abstracta los metodos que definen el comportamiento
 *       del servicio
 */
interface iListadoComp 
{
	/**
	 * @author Ing. Carlos Zambrano
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function buscarCentroCostos();
	
	/**
	 * @author Ing. Carlos Zambrano
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function buscarComprobantes($ls_comprobante,$ls_procedencia);		
}