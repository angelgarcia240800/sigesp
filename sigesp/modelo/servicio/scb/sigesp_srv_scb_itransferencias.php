<?php
/**
 * @author Ingeniero Domingo Calicchio
 * @desc Interfaz del servicio parametro clasificacion, este tiene la finalidad 
 *       de describir de manera abstracta los metodos que definen el comportamiento
 *       del servicio
 */
interface itransferencias 
{
	/**
 	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function buscarDeducciones($codemp, $as_documento, $as_objret);	

	/**
 	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function calcularMonto($codemp, $as_objret, $as_codded);
	
	/**
 	 * @author Ingeniero Carlos Zambrano
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function Transferir($estmov,$numdocori,$numdocdes,$codbanori,$codbandes,$ctabanori,$ctabandes,$sc_cuentaori,
							   $sc_cuentades,$codopeori,$codopedes,$voucher,$conmov,$fecmov,$monto,$arrevento);

}