<?php
/**
 * @author Ing. Maryoly Caceres
 * @desc Interfaz del servicio modificación presupuestaria de aumento y disminucion  
 * 		 
 */
interface IModificacionPresupuestaria 
{
	/**
	 * @author Ing. Maryoly Caceres
	 * @desc Metodo que busca el ultimo numero del comprobante de modificacion presupuestaria registrado
	 * @param string $codemp - codigo de empresa
	 * @param string $procede - procede
	 * @return string del ultimo numero del comprobante de modificacion presupuestaria registrado.
	 */ 
	public function buscarUltNumCom($codemp,$procede);
	
}
?>