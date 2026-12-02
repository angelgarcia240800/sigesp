<?php
/**
 * @author Ing. Yesenia Moreno de Lang
 * @desc Interfaz del servicio Personal, este tiene la finalidad
 *       de describir de manera abstracta los metodos que definen el comportamiento
 *       del servicio
 */
interface ipersonal
{
	
	/**
	 * @author Ing. Yesenia Moreno de Lang
	 * @desc Metodo que busca un lote de personal
	 * @param string $codemp - codigo de empresa
	 * @param string $codper - codigo de personal
	 * @param string $cedper - Cedula de personal
	 * @param string $nomper - Nombre de Personal
	 * @param string $apeper - Apellido de Personal
	 * @param string $esBeneficiario - Si se desea filtrar si es beneficiario o no
	 */
	public function buscarPersonal($codemp,$codper,$cedper,$nomper,$apeper,$esBeneficiario);
}