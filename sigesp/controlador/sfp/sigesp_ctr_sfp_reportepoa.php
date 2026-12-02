<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../base/librerias/php/general/sigesp_lib_crearreporte.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_reporte.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_configuracionplan.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_integracion.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case "catalogoreporte":
    		$servicioReporte = new ServicioReporte();
    		$resultado = $servicioReporte->buscarReportes($_SESSION["codemp"]);
    		echo  generarJson($resultado);
			unset($servicioConfiguracionNivel);
    		break;
    		
    	case 'MostrarReporte':
			if($objetoJson->codreporte!="") {
				switch($objetoJson->codreporte) {
					case "0001":		
						$servicioReporte     = new ServicioReporte();
						$libReporte          = new crearReporte('sfp');
						$servicioIntegracion = new ServicioIntegracion();
						$dataReporte =  $servicioIntegracion->consolidadoPlanProyecto($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
						$libReporte->CrearXml("consolidadoegresopoa",$dataReporte);
						$libReporte->CrearXmlArr("encabezado",$servicioReporte->obtenerEncabezado($_SESSION["codemp"], $_SESSION["ano_presupuesto"]));
						$libReporte->nomRep = 'sigesp_sfp_consolidadoegresopoa';
						$ruta = $libReporte->MostrarReporte();
						echo $ruta;
						break;
						
					case '0002':
						$servicioReporte     = new ServicioReporte();
						$libReporte          = new crearReporte('sfp');
						$servicioIntegracion = new ServicioIntegracion();
						$dataPresupuesto = $servicioIntegracion->obtenerGatosPlan($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
						$dataMeta = $servicioIntegracion->obtenerMetasPlan($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
						$dataIndicador = $servicioIntegracion->obtenerIndicadoresPlan($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson);
						$libReporte->CrearXmlArr("encabezado",$servicioReporte->obtenerEncabezado($_SESSION["codemp"], $_SESSION["ano_presupuesto"]));
						$libReporte->CrearXml("progfisicofinanpoa",$dataPresupuesto);
						$libReporte->CrearXml("progfisicofinanpoameta",$dataMeta);
						$libReporte->CrearXml("progfisicofinanpoaindicador",$dataIndicador);
						$libReporte->nomRep="sigesp_sfp_resumenfisicofinanpoa";
						$ruta = $libReporte->MostrarReporte();
						$ruta.= "&codigoplan={$objetoJson->codigoplan}";
						$ruta.= "&denplan={$objetoJson->denplan}"; 
						echo $ruta;
					break;
				
				}
			}
		 	break;
		 	
		 case 'leerplanes':
			$serivicioConfiguracionPlan = new ServicioConfiguracionPlan();
			$resultSet = $serivicioConfiguracionPlan->obtenerPlanMostrar($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
			echo generarJson($resultSet);
			unset($serivicioConfiguracionPlan);
			unset($resultSet);
			break;
    }
}