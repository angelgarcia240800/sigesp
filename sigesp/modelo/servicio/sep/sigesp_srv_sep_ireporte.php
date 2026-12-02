<?php
/**
 * @author 
 * @desc Interfaz del servicio de anulacion de solicitudes presupuetarias, este tiene la finalidad 
 *       de describir de manera abstracta los metodos que definen el comportamiento
 *       del servicio
 */
interface ireporte
{
		
	/**
	 * @author 
	 * @desc Metodo que busca los tipos de solicitudes presupuestarias
	 * @param string $codemp - codigo de empresa
	 */
	public function buscarUsuarios($codemp);
	
	public function buscarSolicitudes($codemp,$numsoldes,$numsolhas,$tipproben,$codprobendes,$codprobenhas,
    								  $fegregdes,$fegreghas,$codunides,$codunihas,$tipsol,$codusudes,
    								  $codusuhas,$registrada,$emitida,$contabilizada,$procesada,$anulada,
    								  $despachada,$aprobada,$pagada,$orden);
}