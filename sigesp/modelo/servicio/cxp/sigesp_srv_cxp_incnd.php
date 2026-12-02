<?php
/**
 * @author Vianel Rodriguez
 * @desc Interfaz del servicio Cuentas por Pagar, 
 * 		 este tiene la finalidad de describir de manera abstracta los metodos que 
 * 		 definen el comportamiento del servicio
 */
interface INcnd {

	/**
	 * @author Vianel Rodriguez
	 * @desc   Metodo que busca las solicitudes de pago
	 * @param  string    $codemp - codigo de la empresa
	 * @return resultset $data - arreglo con los diferentes tipos de documentos
	 */
	public function buscarSolicitudes($empresa,$numsol,$fecsoldes,$fecsolhas,$catalogo,$tipo,$codigodestino,$proben,$tipooperacion,$concepto,$catalogo);
	public function buscarDetalleSolicitud($empresa,$numsol,$tipo,$codigodestino);
	public function buscarDetalleContable($codemp,$numrecdoc,$codproben,$tipproben,$codtipdoc);
	public function buscarncnd($empresa,$numdc,$denominacion,$tipo,$codigodestino,$fecdesde,$fecchasta);

}
?>