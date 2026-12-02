<?php
/**
 * @author Ing. Gerardo Cordero
 * @desc Interfaz del servicio empresa , 
 * 		 este tiene la finalidad de describir de manera abstracta los metodos que 
 * 		 definen el comportamiento del servicio.
 */
interface IEmpresa {
	
	/**
	 * @author Ing. Gerardo Cordero
	 * @desc Metodo que actuliza los estatus de manejo de centro de costos de la empresa.
	 * @param json   $arrjson   - objeto json con los parametros captados en la vista para realizar la operacion.
	 * @return retorna true si el casamiento fue guardado.
	 */
	public function actualizarCentroCostos($arrjson);
	
		
}

?>