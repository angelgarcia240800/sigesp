<?php
session_start();
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../base/librerias/php/general/sigesp_lib_crearreporte.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_reporte.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_balancegeneral.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_formulaciongasto.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_formulacioningreso.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_estadoresultado.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_reportecaif.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_reportepresupuestocaja.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_empresa.php');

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
					case "2"://CONSOLIDADO POR PROYECTO Y ACCIONES CENTRALIZADAS POR FUENTES
						$servicioReporte          = new ServicioReporte();
						$libReporte               = new crearReporte('sfp');	
						$servicioFormulacionGasto = new ServicioFormulacionGasto();
					  	$data = $servicioFormulacionGasto->consolidadoProyectoAccionesFuentes($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
					  	$libReporte->CrearXml("consolidadofuente",$data);
						$libReporte->CrearXmlArr("encabezado",$servicioReporte->obtenerEncabezado($_SESSION["codemp"], $_SESSION["ano_presupuesto"]));
						$libReporte->nomRep="sigesp_sfp_consolidadoproyectoaccionfuente";
						$ruta = $libReporte->MostrarReporte();
						echo $ruta;

						unset($servicioReporte);
						unset($libReporte);
						unset($servicioFormulacionGasto);
						unset($data);
						break;
						
					case "3"://CONSOLIDADO POR PROYECTO Y ACCIONES CENTRALIZADAS POR PARTIDAS
						$servicioReporte          = new ServicioReporte();
						$libReporte               = new crearReporte('sfp');	
						$servicioFormulacionGasto = new ServicioFormulacionGasto();
					  	$data = $servicioFormulacionGasto->consolidadoProyectoAccionesPartidas($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
					  	$libReporte->CrearXml("consolidadopartida",$data);
						$libReporte->CrearXmlArr("encabezado",$servicioReporte->obtenerEncabezado($_SESSION["codemp"], $_SESSION["ano_presupuesto"]));
						$libReporte->nomRep="sigesp_sfp_consolidadoproyectoaccionpartida";
						$ruta = $libReporte->MostrarReporte();
						echo $ruta;

						unset($servicioReporte);
						unset($libReporte);
						unset($servicioFormulacionGasto);
						unset($data);
						break;
						
					case "4"://RESUMEN CREDITO POR PARTIDA
						$servicioReporte          = new ServicioReporte();
						$libReporte               = new crearReporte('sfp');	
						$servicioFormulacionGasto = new ServicioFormulacionGasto();
					  	$data = $servicioFormulacionGasto->resumenCreditoPartida($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
					  	$libReporte->CrearXml("CrePar",$data);
						$libReporte->CrearXmlArr("encabezado",$servicioReporte->obtenerEncabezado($_SESSION["codemp"], $_SESSION["ano_presupuesto"]));
						$libReporte->nomRep="resumen_creditosxpartida";
						$ruta = $libReporte->MostrarReporte();
						echo $ruta;

						unset($servicioReporte);
						unset($libReporte);
						unset($servicioFormulacionGasto);
						unset($data);
						break;
										
					case '9'://FORMULACION DE INGRESO
						$servicioReporte = new ServicioReporte();
						$libReporte = new crearReporte('sfp');
						$servicioFormulacionIngreso = new ServicioFormulacionIngreso();
						$data = $servicioFormulacionIngreso->reporteFormulacionIngresos($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->nivel);
						$libReporte->crearXmlAcumCuenta("preing",$data["cuentas"]);
						$libReporte->crearXml("preingtot",$data["datosxml"]);
						$libReporte->crearXmlArr("encabezado",$servicioReporte->obtenerEncabezado($_SESSION["codemp"], $_SESSION["ano_presupuesto"]));
						switch($objetoJson->frecuencia){
							case "Trimestral":
								$libReporte->nomRep="presupuesto_ingresos_y_fuentes_financieras";
								break;
								
							case "Mensual":
								$libReporte->nomRep="presupuesto_ingresos_y_fuentes_financierasmensual";
								break;
								
							case "Bimensual":
								$libReporte->nomRep="presupuesto_ingresos_y_fuentes_financierasbimensual";
								break;
								
							case "Semestral":
								$libReporte->nomRep="presupuesto_ingresos_y_fuentes_financierasemestral";
								break;
								
							default:
								"No disponible";
								break;
						}	
						
						$ruta = $libReporte->MostrarReporte();
						$ruta.="&montogastoest=".$data["datos8"]->fields["anestimado"];
						$ruta.="&montogastoreal=".$data["datos8"]->fields["anreal"];
						$ruta.="&montogastri1=".$data["datos8"]->fields["trimestre1"];
						$ruta.="&montogastri2=".$data["datos8"]->fields["trimestre2"];
						$ruta.="&montogastri3=".$data["datos8"]->fields["trimestre3"];
						$ruta.="&montogastri4=".$data["datos8"]->fields["trimestre4"];
						$ruta.="&enerop=".$data["datos8"]->fields["enero"];
						$ruta.="&febrerop=".$data["datos8"]->fields["febrero"];
						$ruta.="&marzop=".$data["datos8"]->fields["marzo"];
						$ruta.="&abrilp=".$data["datos8"]->fields["abril"];
						$ruta.="&mayop=".$data["datos8"]->fields["mayo"];
						$ruta.="&juniop=".$data["datos8"]->fields["junio"];
						$ruta.="&juliop=".$data["datos8"]->fields["julio"];
						$ruta.="&agostop=".$data["datos8"]->fields["agosto"];
						$ruta.="&septiembrep=".$data["datos8"]->fields["septiembre"];
						$ruta.="&octubrep=".$data["datos8"]->fields["octubre"];
						$ruta.="&noviembrep=".$data["datos8"]->fields["noviembre"];
						$ruta.="&diciembrep=".$data["datos8"]->fields["diciembre"];
						$ruta.="&bimestre1p=".$data["datos8"]->fields["bimestre1"];
						$ruta.="&bimestre2p=".$data["datos8"]->fields["bimestre2"];
						$ruta.="&bimestre3p=".$data["datos8"]->fields["bimestre3"];
						$ruta.="&bimestre4p=".$data["datos8"]->fields["bimestre4"];
						$ruta.="&bimestre5p=".$data["datos8"]->fields["bimestre5"];
						$ruta.="&bimestre6p=".$data["datos8"]->fields["bimestre6"];
						$ruta.="&semestre1=".$data["datos8"]->fields["semestre1"];
						$ruta.="&semestre1p=".$data["datos8"]->fields["semestre1"];
						$ruta.="&semestre2=".$data["datos8"]->fields["semestre4"];
						$ruta.="&semestre2p=".$data["datos8"]->fields["semestre4"];
						echo $ruta;
						
						unset($servicioReporte);
						unset($libReporte);
						unset($servicioFormulacionIngreso);
						unset($data);
						break;
						
					case '10'://FORMULACION GASTO
						$servicioReporte = new ServicioReporte();
						$libReporte = new crearReporte('sfp');
						$servicioFormulacionGasto = new ServicioFormulacionGasto();
						$datos = $servicioFormulacionGasto->reporteGastosAplicaciones($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->nivel, $objetoJson->frecuencia);
						$libReporte->CrearXmlAcumCuenta("formulacionGasto",$datos["cuentas"]);
						$libReporte->CrearXmlArr("encabezado",$servicioReporte->obtenerEncabezado($_SESSION["codemp"], $_SESSION["ano_presupuesto"]));
						switch($objetoJson->frecuencia){
							case "Trimestral":
								$libReporte->nomRep="sigesp_sfp_formulaciongastotrimestral";
								break;
							
							case "Mensual":
								$libReporte->nomRep="sigesp_sfp_formulaciongastomensual";
								break;
							
							case "Bimensual":
								$libReporte->nomRep="sigesp_sfp_formulaciongastobimensual";
								break;
								
							case "Semestral":
								$libReporte->nomRep="sigesp_sfp_formulaciongastosemestral";
								break;
							
							case "Anual":
								$libReporte->nomRep="sigesp_sfp_formulaciongastoanual";
								break;
							
							default:
								"No disponible";
								break;
						}	
						echo $libReporte->MostrarReporte();
						
						unset($servicioReporte);
						unset($libReporte);
						unset($servicioFormulacionGasto);
						unset($data);
						break;
						
					case '11'://ESTADO DE RESULTADO
						$servicioReporte = new ServicioReporte();
						$libReporte = new crearReporte('sfp');
						$servicioEstadoResultado =  new ServicioEstadoResultado();
						$data = $servicioEstadoResultado->reporteEstadoResultado($_SESSION["codemp"], $_SESSION["ano_presupuesto"], $objetoJson->nivel, $objetoJson->frecuencia);
						$libReporte->CrearXmlAcumCuenta("estadoresultado0",$data["datos0"]);
						$libReporte->CrearXmlAcumCuenta("estadoresultado1",$data["datos1"]);
						$libReporte->crearXmlArr("encabezado",$servicioReporte->obtenerEncabezado($_SESSION["codemp"], $_SESSION["ano_presupuesto"]));
						switch($objetoJson->frecuencia){
							case "Mensual":
								$libReporte->nomRep="estado_de_resultadosmensual";
								break;
							case "Bimensual":
								$libReporte->nomRep="estado_de_resultadosbimensual";
								break;
							case "Trimestral":
								$libReporte->nomRep="estado_resultado_trimestral";
								$ruta = $libReporte->MostrarReporte();
								$ruta.="&resultado=".$data['resultado']['total'];
								$ruta.="&totalanestimado=".$data['resultado']['anestimado'];
								$ruta.="&totalanreal=".$data['resultado']['anreal'];
								$ruta.="&totaltrimestre1=".$data['resultado']['trimestre1'];
								$ruta.="&totaltrimestre2=".$data['resultado']['trimestre2'];
								$ruta.="&totaltrimestre3=".$data['resultado']['trimestre3'];
								$ruta.="&totaltrimestre4=".$data['resultado']['trimestre4'];
								echo $ruta;
								break;
							case "Semestral":
								$libReporte->nomRep="estado_resultado_semestral";
								$ruta = $libReporte->MostrarReporte();
								$ruta.="&resultado=".$data['resultado']['total'];
								$ruta.="&totalanestimado=".$data['resultado']['anestimado'];
								$ruta.="&totalanreal=".$data['resultado']['anreal'];
								$ruta.="&totalsemestre1=".$data['resultado']['semestre1'];
								$ruta.="&totalsemestre2=".$data['resultado']['semestre2'];
								echo $ruta;
								break;
							case "Anual":
								$libReporte->nomRep="estado_resultado_anual";
								$ruta = $libReporte->MostrarReporte();
								$ruta.="&resultado=".$data['resultado']['total'];
								$ruta.="&totalanestimado=".$data['resultado']['anestimado'];
								$ruta.="&totalanreal=".$data['resultado']['anreal'];
								echo $ruta;
								break;
							default:
								"No disponible";
								break;
						}	
						
						
						unset($servicioReporte);
						unset($libReporte);
						unset($servicioEstadoResultado);
						unset($data);
						break;
					
					case "12"://REPORTE PRESUPUESTO DE CAJA
						$servicioReporte          = new ServicioReporte();
						$libReporte               = new crearReporte('sfp');
						$servicioReportePresuCaja = new ServicioReportePresupuestoCaja();
						$data = $servicioReportePresuCaja->reportePresupuestoCaja($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
						$libReporte->CrearXmlAcumCuenta("presupuestocajai",$data["datastorei"]);
						$libReporte->CrearXmlAcumCuenta("presupuestocaja0",$data["datos0"]);
						$libReporte->CrearXmlAcumCuenta("presupuestocaja1",$data["datos1"]);
						$libReporte->CrearXmlAcumCuenta("presupuestocaja2",$data["datos2"]);
						$libReporte->CrearXmlAcumCuenta("presupuestocaja3",$data["datos3"]);
						$libReporte->CrearXmlAcumCuenta("presupuestocaja4",$data["datos4"]);
						$libReporte->CrearXmlAcumCuenta("presupuestocaja5",$data["datos5"]);
						$libReporte->CrearXmlAcumCuenta("presupuestocaja6",$data["datos6"]);
						$libReporte->CrearXmlAcumCuenta("presupuestocaja7",$data["datos7"]);
						$libReporte->CrearXmlAcumCuenta("presupuestocaja8",$data["datos8"]);
						$Sumadearreglostotal = array_merge($data["datos0"][0]->fields,$data["datos6"][0]->fields);
						$libReporte->CrearXmlArr("presupuestocajatotal",$Sumadearreglostotal);
						$libReporte->CrearXmlArr("encabezado",$servicioReporte->obtenerEncabezado($_SESSION["codemp"], $_SESSION["ano_presupuesto"]));
						
						switch($objetoJson->frecuencia)
						{	
							case "Trimestral":
								$libReporte->nomRep="presupuesto_de_caja";
							break;
							case "Mensual":
								$libReporte->nomRep="presupuesto_de_cajamensual";
							break;
							case "Bimensual":
								$libReporte->nomRep="presupuesto_de_cajabimensual";
							break;
							case "Semestral":
								$libReporte->nomRep="presupuesto_de_cajasemestral";
							break;
							default:
								"No disponible";
							break;
						}	
						
						$ruta = $libReporte->MostrarReporte();
						$ruta.="&montoinianoest=".$data["datastorei"][0]->fields["saldoinicialpasin"];
						$ruta.="&montoinitri1=".$data["datastorei"][0]->fields["saldoinicialtri1"];
						echo $ruta;		
						break;
					
					case "13"://BALANCE GENERAL
						$servicioReporte = new ServicioReporte();
						$libReporte      = new crearReporte('sfp');
						$reporteBalance  = new ServicioBalanceGeneral();
						$data            = $reporteBalance->reporteBalanceGeneral($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
						$arrayDefecto    = array();
						
						$libReporte->CrearXmlAcumCuenta("balancegeneral0",$data["datos0"]);
						$libReporte->CrearXmlArr("balancegeneraltotal0",$data["datos0"][1]->fields);
						$libReporte->CrearXmlAcumCuenta("balancegeneral1",$data["datos1"]);
						$libReporte->CrearXmlArr("balancegeneraltotal1",$data["datos1"][0]->fields);
						$libReporte->CrearXmlArr("totalactivos",$data["datos0"][0]->fields);
							
						$libReporte->CrearXmlAcumCuenta("balancegeneral2",$data["datos2"]);
						if(is_array($data["datos2"][0]->fields)){
							$libReporte->CrearXmlArr("totalpasivos",$data["datos2"][0]->fields);
						}
						else{
							$libReporte->CrearXmlArr("totalpasivos",$arrayDefecto);
						}
						$libReporte->CrearXmlAcumCuenta("balancegeneral3",$data["datos3"]);
						$libReporte->CrearXmlArr("encabezado",$servicioReporte->obtenerEncabezado($_SESSION["codemp"], $_SESSION["ano_presupuesto"]));
						$libReporte->CrearXmlArr("resejercicio",$data["datos4"]);
						$libReporte->nomRep="balance_general";
						$ruta = $libReporte->MostrarReporte();
						$ruta.="&resejetr1=".$data["datos4"]["montri1"];
						$ruta.="&resejetr2=".$data["datos4"]["montri2"];
						$ruta.="&resejetr3=".$data["datos4"]["montri3"];
						$ruta.="&resejetr4=".$data["datos4"]["montri4"];
						$ruta.="&montoresacum=".$data["datos4"]["anesresult"];
						$ruta.="&montoresejer=".$data["datos4"]["anest"];
						$ruta.="&totaltrimestre1=".$data["datos5"]["totaltrimestre1"];
						$ruta.="&totaltrimestre2=".$data["datos5"]["totaltrimestre2"];
						$ruta.="&totaltrimestre3=".$data["datos5"]["totaltrimestre3"];
						$ruta.="&totaltrimestre4=".$data["datos5"]["totaltrimestre4"];
						echo $ruta;
						
						unset($servicioReporte);
						unset($libReporte);
						unset($reporteBalance);
						unset($data);
						break;
						
					case "14"://REPORTE CUENTA AHORRO - INVERSION - FINANCIAMIENTO
						$servicioReporte = new ServicioReporte();
						$libReporte      = new crearReporte('sfp');
						$servicioReporteCAIF = new ServicioReporteCAIF();
						$data = $servicioReporteCAIF->reporteCAIF($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
						$ingCor = $servicioReporteCAIF->buscarTotalIngresosCorrientes($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
						$gasCor = $servicioReporteCAIF->buscarTotalGastosCorrientes($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
						$ingCap = $servicioReporteCAIF->buscarTotalIngresosCapital($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
						$gasCap = $servicioReporteCAIF->buscarTotalGastoCapital($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
						$resFinIng = $servicioReporteCAIF->buscarResFinanIngresos($_SESSION["codemp"], $_SESSION["ano_presupuesto"]); 
						$resFinGas = $servicioReporteCAIF->buscarResFinanGastos($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
						
						$totgascorrientes = $ingCor - $gasCor; 
						$totgascapital = ($totgascorrientes+$ingCap) - $gasCap;
						$ingCap+=$totgascorrientes;
						$libReporte->CrearXmlAcumCuenta("caif0",$data["datos0"]);
						$libReporte->CrearXmlAcumCuenta("caif1",$data["datos1"]);
						$libReporte->CrearXmlAcumCuenta("caif3",$data["datos3"]);
						$libReporte->CrearXmlAcumCuenta("caif2",$data["datos2"]);
						$libReporte->CrearXmlAcumCuenta("caif4",$data["datos4"]);
						$libReporte->CrearXmlAcumCuenta("caif5",$data["datos5"]);
						$libReporte->CrearXmlAcumCuenta("caif6",$data["datos6"]);
						$libReporte->CrearXmlAcumCuenta("caif7",$data["datos7"]);
						$libReporte->CrearXmlArr("encabezado",$servicioReporte->obtenerEncabezado($_SESSION["codemp"], $_SESSION["ano_presupuesto"]));
						$libReporte->nomRep="cuenta_ahorro_inversion";
						$ruta = $libReporte->MostrarReporte();
						$ruta.="&totgascorrientes=".$totgascorrientes;
						$ruta.="&totgastoscorrientes=".$gasCor;
						$ruta.="&totingcorrientes=".$ingCor;
						$ruta.="&totalgascapital=".$totgascapital;
						$ruta.="&totgastoscapital=".$gasCap;
						$ruta.="&totingcapital=".$ingCap;
						$ruta.="&resfining=".$resFinIng;
						$ruta.="&resfingas=".$resFinGas;
						$ruta.="&anpre=".$_SESSION["ano_presupuesto"];
						echo $ruta;

						unset($servicioReporte);
						unset($libReporte);
						unset($servicioReporteCAIF);
						unset($data);
						break;
					
					case "15"://INFORMACION DEL ORGANISMO
						$servicioReporte          = new ServicioReporte();
						$libReporte               = new crearReporte('sfp');	
						$servicioEmpresa          = new ServicioEmpresa();
						$data = $servicioEmpresa->buscarDataEmpresa($_SESSION["codemp"]);
						$data->fields["mision"] = str_replace("|","\n",$data->fields["mision"]);
						$libReporte->CrearXmlArr("InfGeneral",$data->fields);
						$libReporte->CrearXmlArr("encabezado",$servicioReporte->obtenerEncabezado($_SESSION["codemp"], $_SESSION["ano_presupuesto"]));
						$libReporte->nomRep="identificacion_ente";
						echo $libReporte->MostrarReporte();
						unset($servicioReporte);
						unset($libReporte);
						unset($servicioEmpresa);
						unset($data);
						break;
					
					case "16"://TRANSFERENCIAS RECIBIDAS SECTOR PUBLICO
						$servicioReporte = new ServicioReporte();
						$libReporte = new crearReporte('sfp');
						$servicioFormulacionIngreso = new ServicioFormulacionIngreso();
						$arrCuentas = $servicioFormulacionIngreso->buscarTransferenciaRecibirPublico($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
						$libReporte->CrearXml("tran1",$arrCuentas[0]);
						$libReporte->CrearXml("tran2",$arrCuentas[1]);
						$libReporte->CrearXml("tran3",$arrCuentas[2]);
						$libReporte->CrearXml("tran4",$arrCuentas[3]);
						$libReporte->CrearXml("tranTotal",$arrCuentas[4]);
						$libReporte->CrearXmlArr("encabezado",$servicioReporte->obtenerEncabezado($_SESSION["codemp"], $_SESSION["ano_presupuesto"]));
						$libReporte->nomRep="relacion_transferencias_recibir_sector_publico";
						$ruta = $libReporte->MostrarReporte();
						echo $ruta;
						
						$arrCuentas[0]->Close();
						$arrCuentas[1]->Close();
						$arrCuentas[2]->Close();
						$arrCuentas[3]->Close();
						$arrCuentas[4]->Close();
						unset($arrCuentas);
						unset($servicioReporte);
						unset($libReporte);
						unset($servicioFormulacionIngreso);
						break;
						
					case "17"://TRANSFERENCIAS OTORGADAS SECTOR PUBLICO
						$servicioReporte = new ServicioReporte();
						$libReporte = new crearReporte('sfp');
						$servicioFormulacionGasto = new ServicioFormulacionGasto();	
						$arrCuentas = $servicioFormulacionGasto->buscarTransferenciasGastos($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
					 	$libReporte->CrearXml("trangasto1",$arrCuentas[0]);
						$libReporte->CrearXml("trangasto2",$arrCuentas[1]);
						$libReporte->CrearXml("trangasto3",$arrCuentas[2]);
						$libReporte->CrearXml("trangasto4",$arrCuentas[3]);
						$libReporte->CrearXml("trangasto5",$arrCuentas[4]);
						$libReporte->CrearXml("tranTotalGasto",$arrCuentas[5]);
						$libReporte->CrearXmlArr("encabezado",$servicioReporte->obtenerEncabezado($_SESSION["codemp"], $_SESSION["ano_presupuesto"]));
					    $libReporte->nomRep="relacion_transferencias_otorgar_sector_publico";
						$ruta = $libReporte->MostrarReporte();
						echo $ruta;
						
						$arrCuentas[0]->Close();
						$arrCuentas[1]->Close();
						$arrCuentas[2]->Close();
						$arrCuentas[3]->Close();
						$arrCuentas[4]->Close();
						$arrCuentas[5]->Close();
						unset($arrCuentas);
						unset($servicioReporte);
						unset($libReporte);
						unset($servicioFormulacionGasto);  	
						break;
					
					case "18"://TRANSFERENCIAS OTORGADAS SECTOR PRIVADO
						$servicioReporte = new ServicioReporte();
						$libReporte = new crearReporte('sfp');
						$servicioFormulacionGasto = new ServicioFormulacionGasto();	
						$arrCuentas = $servicioFormulacionGasto->buscarTransferenciasGastosPrivados($_SESSION["codemp"], $_SESSION["ano_presupuesto"]);
					  	$libReporte->CrearXml("gasto1",$arrCuentas[0]);
						$libReporte->CrearXml("gasto2",$arrCuentas[1]);
						$libReporte->CrearXml("gasto3",$arrCuentas[2]);
						$libReporte->CrearXml("gasto4",$arrCuentas[3]);
						$libReporte->CrearXml("total",$arrCuentas[4]);
						$libReporte->CrearXmlArr("encabezado",$servicioReporte->obtenerEncabezado($_SESSION["codemp"], $_SESSION["ano_presupuesto"]));
						$libReporte->nomRep="relacion_transferencias_otorgar_sector_privado";
						$ruta = $libReporte->MostrarReporte();
						echo $ruta;

						$arrCuentas[0]->Close();
						$arrCuentas[1]->Close();
						$arrCuentas[2]->Close();
						$arrCuentas[3]->Close();
						$arrCuentas[4]->Close();
						unset($arrCuentas);
						unset($servicioReporte);
						unset($libReporte);
						unset($servicioFormulacionGasto);
						break;
					
					case "19"://POLITICA PRESUPUESTARIA
						$servicioReporte          = new ServicioReporte();
						$libReporte               = new crearReporte('sfp');	
						$servicioEmpresa          = new ServicioEmpresa();
						$data = $servicioEmpresa->buscarDataEmpresa($_SESSION["codemp"]);
						$libReporte->CrearXmlArr("politicapre",$data->fields);
						$libReporte->CrearXmlArr("encabezado",$servicioReporte->obtenerEncabezado($_SESSION["codemp"], $_SESSION["ano_presupuesto"]));
						$libReporte->nomRep="sigesp_sfp_empresa";
						echo $libReporte->MostrarReporte();
						unset($servicioReporte);
						unset($libReporte);
						unset($servicioEmpresa);
						unset($data);
						break;
				
				}
			}
		 	break;
    }
}