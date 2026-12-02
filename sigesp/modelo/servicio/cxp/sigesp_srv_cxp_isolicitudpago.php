<?php
/**
 * @author Ing. Maryoly Caceres
 * @desc Interfaz del servicio Cuentas por Pagar, 
 * 		 este tiene la finalidad de describir de manera abstracta los metodos que 
 * 		 definen el comportamiento del servicio
 */
interface ISolicitudPago {

	/**
	 * @author Ing. Maryoly Caceres
	 * @desc   Metodo que busca las solicitudes de pago
	 * @param  string    $codemp - codigo de la empresa
	 * @return resultset $data - arreglo con los diferentes tipos de documentos
	 */
	public function buscarSolicitudes($codemp,$numsol,$fecsoldes,$fecsolhas,$tipo,$proben,$tipope,$repcon,$catalogo);
	//public function buscarDetalleSolicitud($empresa,$numsol);

}
?>