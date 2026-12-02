<?php
/**
 * @author Ing. Carlos Zambrano
 * @desc Interfaz del servicio parametro clasificacion, este tiene la finalidad 
 *       de describir de manera abstracta los metodos que definen el comportamiento
 *       del servicio
 */
interface icartaorden_mnd {
	/**
	 * @author Ing. Carlos Zambrano
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function buscarMetBancos();
	/**
	 * @author Ing. Carlos Zambrano
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function buscarSolicitudesProgCarta($provbene,$tipvia,$numordpagmin);
	/**
	 * @author Ing. Carlos Zambrano
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function buscarReporteC();
	/**
	 * @author Ing. Carlos Zambrano
	 * @desc Metodo que busca todos los registros de parametro clasificacion
	 * @return resultset $data - arreglo de registros de parametros de clasificacion
	 */
	public function buscarReporteCarta($sistema,$seccion,$variable,$valor,$tipo,$arrevento);
	/**
	 * @author Ing. Carlos Zambrano
	 * @desc Metodo que busca todos los registros de parametro clasificacion
	 * @return resultset $data - arreglo de registros de parametros de clasificacion
	 */
	public function emitirCartaOrden($codban,$ctaban,$codmet,$numdoc,$fecmov,$codope,$estmov,$montomov,$tipodes,
								     $monobjret,$monret,$concepto,$codconmov,$numordpagmin,$desmet,$modageret,$estretmil,
									 $sc_cuenta,$arrcartamnd,$arrededucciones,$arrevento);
	
}