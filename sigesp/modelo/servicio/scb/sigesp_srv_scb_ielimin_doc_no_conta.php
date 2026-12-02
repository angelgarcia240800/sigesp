<?php
/**
 * @author Ingeniero Domingo Calicchio
 * @desc Interfaz del servicio parametro clasificacion, este tiene la finalidad 
 *       de describir de manera abstracta los metodos que definen el comportamiento
 *       del servicio
 */
interface ielimin_doc_no_conta 
{
	/**
	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function cargarDocumentos($codemp, $as_tipo, $as_fechadesde, $as_fechahasta, $as_documento, $as_filtro, $as_numcarta, $as_estatus);
	
	/**
 	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function procesarEliminacion($codemp, $as_numdoc, $as_codban, $as_ctaban, $as_codope, $as_estprosol, $as_estprogpago, $as_numcar, $as_filtro, $as_estmov, $as_estatus, $arrevento);	 

}