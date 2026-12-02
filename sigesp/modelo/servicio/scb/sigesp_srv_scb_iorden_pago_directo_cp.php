<?php
/**
 * @author Ingeniero Domingo Calicchio
 * @desc Interfaz del servicio parametro clasificacion, este tiene la finalidad 
 *       de describir de manera abstracta los metodos que definen el comportamiento
 *       del servicio
 */
interface iorden_pago_directo_cp 
{
	/**
 	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function buscarUnidadesAdministradoras($codemp);	
	
	/**
 	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function buscarProyectos($codemp, $loncodestpro1, $as_coduac, $as_tipuac);
	
	/**
 	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function buscarBancosOrigen($codemp, $as_codban, $as_denban);
	
	/**
 	 * @author Ingeniero Domingo Calicchio
	 * @desc Metodo que busca un codigo de parametro para insertar
	 * @param string $codemp - codigo de empresa
	 * @return string $codigo - codigo de parametro de clasificacion
	 */
	public function buscarCompromisos($codemp, $as_modalidad, $as_extserext, $as_numdoc, $as_fecmov, $as_coduac, $as_denuac, $as_tipuac,
									$as_proyecto, $as_nombproy, $as_codbanori, $as_denbamori, $as_ctaban, $as_dencta, $as_prov_bene, 
									$as_codproben, $as_nomproben, $as_codbanco, $as_nombanco, $as_codcuenta, $as_dencuenta,
									$as_sc_cuenta, $as_codope, $as_codafe, $as_conordpag, $as_nocont, $as_codmov, $as_monto,
									$as_monobjret, $as_monret, $as_tipdocres, $as_numdocres, $as_fecordpag, $as_tipregres,
									$as_codfuefin, $as_denfuefin, $as_codorigen, $as_formapago, $as_mediopago, $as_numcontrol,
									$as_codban, $as_nomban, $as_nomcob, $as_rifcob, $as_ctacob, $as_procede, $as_codtipdoc);
	
}