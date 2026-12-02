<?php
/**
 * @author Neneskha Salas
 * @desc Interfaz del servicio Integracion para las Anticipaciones de las obras
 */
interface IIntegracionSOB {
	 
	 /**
	 * @author Neneskha Salas
  * @desc Metodo que busca las anticipaciones de Obras por contabilizar
	 * @param string $codcon - codigo del contrato
	 * @param string $codant - Codigo de la anticipacion de la obra
	 * @param date $feccon - Fecha de contrato
	 * @param date $fecant - Fecha de de anticipacion
	 * @param date $fecant - Fecha de de contabilizacion
	 */
//	public function buscarContabilizadoSobant($codcon,$codant,$feccon,$fecant, $fechaconta);
	
	
    /**
	 * @author Neneskha Salas
   * @desc Metodo que busca los reversos de anticipacion de Obras 
	 * @param string $codcon - codigo del contrato
	 * @param string $codant - Codigo de la anticipacion de la obra
	 * @param date $feccon - Fecha de contrato
	 * @param date $fecant - Fecha de de anticipacion
	 */
//	public function buscarRevContabilizadoSobant($codcon,$codant,$feccon,$fecant);	
}
?>