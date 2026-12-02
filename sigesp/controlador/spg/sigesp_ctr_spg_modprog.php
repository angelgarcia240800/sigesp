<?php
session_start();
require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida))
{
	$_SESSION['session_activa']=time();
	$datosempresa=$_SESSION["la_empresa"];
	$dirctrscg = "";
	$dirctrscg = dirname(__FILE__);
	$dirctrscg = str_replace("\\","/",$dirctrscg); 
	$dirctrscg = str_replace("/controlador/spg","",$dirctrscg);
	require_once ($dirctrscg."/base/librerias/php/general/Json.php");
	require_once ($dirctrscg."/modelo/servicio/spg/sigesp_srv_spg_modprog.php");	
	if ($_POST['ObjSon'])
	{
		$submit = str_replace("\\", "", $_POST['ObjSon']);
		$json = new Services_JSON;
		$objetoJson = $json->decode($submit);
		switch ($objetoJson->operacion)
		{
			case 'buscarCuentasPresupuestarias':
				$servicio = new ServicioModPrePro();
				echo generarJson($servicio->buscarCuentasPresupuestarias($_SESSION['la_empresa']['codemp'],$objetoJson->spg_cuenta,$objetoJson->denominacion,$objetoJson->sc_cuenta,$objetoJson->codestpro1,$objetoJson->codestpro2,$objetoJson->codestpro3,$objetoJson->codestpro4,$objetoJson->codestpro5,$objetoJson->estcla));
				unset($servicio);
			break;
			
			case "guardar":
				$servicio = new ServicioModPrePro();
				$arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
				$arrevento ['codusu']  = $_SESSION['la_logusr'];
				$arrevento ['codsis']  = $objetoJson->codsis;
				$arrevento ['evento']  = 'PROCESAR';
				$arrevento ['nomfisico']  = $objetoJson->nomven; 
				$arrevento ['desevetra'] = 'Guardar la modicacion de presupuesto programado';
				$valido = $servicio->buscarDisponibilidadMensual($_SESSION['la_empresa']['codemp'],$objetoJson,$arrevento);
				$resultado['mensaje'] = $servicio->mensaje;  
				$resultado['valido']  = $valido;    		
				$respuesta  =  json_encode(array('raiz'=>$resultado));
				echo $respuesta;
				unset($servicio);
				break;
	
			case "buscarModprogramado":
				$servicio = new ServicioModPrePro();
				echo generarJson($servicio->obtenerRegmodificacion($_SESSION['la_empresa']['codemp'],$objetoJson->spg_cuenta,$objetoJson->fecdes,$objetoJson->fechas,$objetoJson->codestpro1,$objetoJson->codestpro2,$objetoJson->codestpro3,$objetoJson->codestpro4,$objetoJson->codestpro5,$objetoJson->estcla));
				unset($servicio);
				break;
		}   
	}
}