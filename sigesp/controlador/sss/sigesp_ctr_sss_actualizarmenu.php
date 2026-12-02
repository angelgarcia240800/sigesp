<?php
session_start(); 
/***************************************************************************** 	
* @Controlador para la Proceso de Actualizar Menu.
* @versi�n: 1.0 
* @fecha creaci�n: 30/11/2011.
* @autor: Ing. Yesenia Moreno
**************************************************************************
* @fecha modificacion. 
* @autor: 
* @descripcion: 
******************************************************************************/
require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['objdata']) && ($sessionvalida))
{	
	require_once($_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'].'/modelo/sss/sigesp_dao_sss_sistemaventana.php');
	
	$_SESSION['session_activa'] = time();
	$objdata = str_replace('\\','',$_POST['objdata']);	
	$objdata = json_decode($objdata,false);
	$objSistema = new SistemaVentana();
	$arrResultado = pasarDatos($objSistema,$objdata,$evento);
	$objSistema = $arrResultado["objDao"];
	$evento = $arrResultado["evento"];
	$objSistemaVentana = new SistemaVentana();		
	$objSistemaVentana->codemp    = $_SESSION['la_empresa']['codemp'];	
	$objSistemaVentana->codusu    = $_SESSION['la_logusr']; 	
	$objSistemaVentana->codsis    = $objdata->sistema;
	$objSistemaVentana->nomfisico = $objdata->vista;
	$evento = $objdata->oper;
	if ($objdata->datosSistema)
	{
		$total = count($objdata->datosSistema);
		for ($j=0; $j<$total; $j++)
		{
			$objSistema->arrsistema[$j] = $objdata->datosSistema[$j]->codsis;
		}
	}	
	switch ($evento)
	{
		case 'procesar':	 
			$objSistemaVentana->campo = 'ejecutar';
			$accionvalida   = $objSistemaVentana->verificarUsuario();
			if ($accionvalida)
			{
				$objSistema->ActualizarMenu();
				if ($objSistema->valido)
				{
					$arreglo['mensaje'] = obtenerMensaje('OPERACION_EXITOSA');
					$arreglo['valido']  = true;
				}
				else
				{
					$arreglo['mensaje'] = obtenerMensaje('OPERACION_FALLIDA');
					$arreglo['valido']  = false;
				}		
			}
			else
			{
				$arreglo['mensaje'] = obtenerMensaje('ACCION_NO_VALIDA');  
				$arreglo['valido']  = false;
			}
			$respuesta  = array('raiz'=>$arreglo);
			$respuesta  = json_encode($respuesta);
			echo $respuesta;								
		break;
	}
	unset($objSistemaVentana);
	unset($objSistema);
}
?>