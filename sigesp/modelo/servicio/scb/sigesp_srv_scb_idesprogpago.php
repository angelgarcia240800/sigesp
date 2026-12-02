<?php
/**
 * @author Ingeniero Domingo Calicchio
 * @desc Interfaz del servicio parametro clasificacion, este tiene la finalidad 
 *       de describir de manera abstracta los metodos que definen el comportamiento
 *       del servicio
 */
interface idesprogpago {
	
	/**
 	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca todos los registros de parametro clasificacion
	 * @return resultset $data - arreglo de registros de parametros de clasificacion
	 */
	public function buscarSolicitudesDes($codemp, $tipproben, $codban, $ctaban, $fecmov);
	
	/**
 	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca todos los registros de parametro clasificacion
	 * @return resultset $data - arreglo de registros de parametros de clasificacion
	 */
	public function insertarDesprogramacion($numsol,$fechaprog,$estmov,$codban,$ctaban,$tipproben,$arrevento);
	
}