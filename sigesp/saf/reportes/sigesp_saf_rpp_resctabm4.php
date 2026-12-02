<?php
	//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
	//  ESTE FORMATO SE IMPRIME EN Bs Y EN BsF. SEGUN LO SELECCIONADO POR EL USUARIO
	//  MODIFICADO POR: ING.YOZELIN BARRAGAN         FECHA DE MODIFICACION : 27/08/2007
	//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
	
    session_start();   
	header("Pragma: public");
	header("Cache-Control: must-revalidate, post-check=0, pre-check=0");
	header("Cache-Control: private",false);
	if(!array_key_exists("la_logusr",$_SESSION))
	{
		print "<script language=JavaScript>";
		print "close();";
		print "</script>";		
	}//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_encabezado_pagina($as_titulo,$as_titulo2,$as_cmpmov,$ad_fecha,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezadopagina
		//		   Access: private 
		//	    Arguments: as_titulo // Título del Reporte
		//	    		   as_cmpmov // numero de comprobante de movimiento
		//	    		   ad_fecha // Fecha 
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: Ing. Luis Anibal Lang
		//     Modificado Por: Ing. Arnaldo Suárez
		// Fecha Creación: 26/04/2006 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		global $io_pdf;
		$io_encabezado=$io_pdf->openObject();
		$io_pdf->setStrokeColor(0,0,0);
		$io_pdf->saveState();
		$io_pdf->line(50,40,950,40);
		$io_pdf->addJpegFromFile('../../shared/imagebank/'.$_SESSION["ls_logo"],22,530,$_SESSION["ls_width"],$_SESSION["ls_height"]); // Agregar Logo
		
		$li_tm=$io_pdf->getTextWidth(11,$as_titulo2);
		$tm=504-($li_tm/2);
		
		$io_pdf->addText(880,500,11,"Formulario : "."<b>".$as_titulo2."</b>"); // Agregar el título
		
		$li_tm=$io_pdf->getTextWidth(11,$as_titulo);
		$tm=504-($li_tm/2);
		$io_pdf->addText($tm,515,11,"<b>".$as_titulo."</b>"); // Agregar el título
		
		$li_tm=$io_pdf->getTextWidth(11,$ad_fecha);
		$tm=504-($li_tm/2);
		$io_pdf->addText(750,520,11,""); // Agregar la fecha
		$io_pdf->addText($tm,520,11,$ad_fecha); // Agregar la fecha
		$io_pdf->addText(750,555,11,""); // Agregar la fecha
		$io_pdf->addText(800,555,11,""); // Agregar la fecha
		$io_pdf->addText(928,570,8,date("d/m/Y")); // Agregar la Fecha
		$io_pdf->addText(934,563,7,date("h:i a")); // Agregar la Hora
		//$io_pdf->addText(720,520,11,date('F d \d\e\l\ Y'));
		$io_pdf->restoreState();
		$io_pdf->closeObject();
		$io_pdf->addObject($io_encabezado,'all');
	}// end function uf_print_encabezadopagina
	//--------------------------------------------------------------------------------------------------------------------------------


	function uf_print_totales($ai_moninc,$ai_mondesinc,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_totales
		//		   Access: private 
		//	    Arguments: ai_moninc    // Total de Incorporaciones en el mes más el total de existencia del mes anterior
		//                 ai_mondesinc // Total de Desincorporaciones en el mes
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los totales de incorporaciones y desincorporaciones
		//	   Creado Por: Ing. Yesenia Moreno
		// Fecha Creación: 11/12/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		global $io_pdf;
		$io_pdf->ezSetDy(-300);	
		$la_data=array(array('total'=>'<b>TOTALES: </b>                                                                          '.$ai_moninc.'          '.$ai_mondesinc.''));
		$la_columna=array('total'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'showLines'=>0, // Mostrar Líneas
						 'fontSize' => 11, // Tamaño de Letras
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>480, // Ancho Máximo de la tabla
						 'xOrientation'=>'right'); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);
	}// end function uf_print_pie_cabecera
	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_cabecera($as_estado,$as_municipio,$as_denunisrv,$as_periodo,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_cabecera
		//		   Access: private 
		//	    Arguments: 
		//                 as_estado     //nombre del estado 
		//                 as_municipio  // nombre del municipio
		//                 as_diremp     // direccion de la empresa
		//                 as_codemp     // codigo de empresa
		//	    		   as_nomemp     // nombre de empresa
		//                 as_denunisrv  // nombre de la Unidad de Servicio
		//                 as_denunidep  // nombre de la Unidad de Trabajo o Dependencia
		//                 as_periodo    //  periodo en el que se hace el reporte
		//	    		   io_pdf        // total de registros que va a tener el reporte
		//    Description: función que imprime la cabecera de cada página
		//	   Creado Por: Ing. Arnaldo Suárez
		// Fecha Creación: 04/12/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		global $io_pdf;
		global $ls_tipoformato;
		if($ls_tipoformato==0)
		{
		  $ls_titulo="Costo Bs.:";
		}
		elseif($ls_tipoformato==1)
		{
		  $ls_titulo="Costo Bs.F.:";
		}
		
		$la_data=array(array('name'=>'<b>UNIDAD DE TRABAJO:</b>  '.$as_denunisrv.''),
							array('name'=>'<b>ESTADO:</b>  '.$as_estado.''),
							array('name'=>'<b>MUNICIPIO:</b> '.$as_municipio.''),
						//	array('name'=>'<b>CORRESPONDIENTE AL MES DE:  </b>'.strtoupper(strftime('%B')).' de '.strtoupper(date('Y')). '')	   
							array('name'=>'<b>CORRESPONDIENTE AL MES DE:  </b>'.$as_periodo. '')	   
					 	  );
		$la_columna=array('name'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 10, // Tamaño de Letras
						 'lineCol'=>array(0.9,0.9,0.9), // Mostrar Líneas
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2	, // Sombra entre líneas
						 'shadeCol'=>array(0.9,0.9,0.9), // Color de la sombra
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'xOrientation'=>'center', // Orientación de la tabla
						 'width'=>954, // Ancho de la tabla
						 'maxWidth'=>954); // Ancho Máximo de la tabla
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);	
	}// end function uf_print_cabecera
	//--------------------------------------------------------------------------------------------------------------------------------

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_detalle($li_existencia,$li_totincmes,$li_totdesinc_no_060,$li_totdesinc_060,$li_exisfinal,$li_tot_inc,$li_tot_desinc,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_detalle
		//		   Access: private 
		//	    Arguments: li_existencia        // Monto de la Existencia de Bienes en Bs.
		//                 li_totincmes         // Total de incorporaciones en el mes, expresados en Bs.
		//                 li_totdesinc_no_060  // Total de Desincorporaciones con causa distinta a la 060, expresados en Bs.
		//                 li_totdesinc_060     // Total de Desincorporaciones con causa igual a la 060, expresados en Bs.  
		//	               io_pdf // Objeto PDF
		//    Description: función que imprime el detalle
		//	   Creado Por: Ing. Arnaldo Suárez
		// Fecha Creación: 10/12/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
	$io_pdf->addText(600,425,12,"CIFRAS CONVENCIONALES");		
	global $io_pdf;
    $io_pdf->addText(50,400,12,"Existencia del Mes Anterior...........................................................................................");
	$io_pdf->addText(600,400,12,$li_existencia);
	
		
	$io_pdf->addText(50,370,12,"Incorporaciones en el mes de la cuenta por los conceptos ( 03) compras...................");
	//$io_pdf->addText(50,370,12,"Incorporaciones en el mes de la cuenta por los conceptos........................................................................");	
	$io_pdf->addText(600,370,12,$li_totincmes);
	
	$io_pdf->addText(50,340,12,"Desincorporaciones en el mes por todos los conceptos, con");
	$io_pdf->addText(50,325,12,"excepcion del ( 60) - Faltantes por Investigar...............................................................");
	$io_pdf->addText(800,325,12,$li_totdesinc_no_060);
	
	$io_pdf->addText(50,300,12,"Desincorporaciones en el mes por el concepto ( 60)"); 
	$io_pdf->addText(50,285,12,"Faltantes por Investigar.................................................................................................");
	$io_pdf->addText(800,285,12,$li_totdesinc_060);
	
	$io_pdf->addText(50,255,12,"                                                                                                                                                         ================================================");
	$io_pdf->addText(50,240,12,"                                                                                              TOTALES");
	$io_pdf->addText(800,240,14, $li_tot_desinc);
	$io_pdf->addText(600,240,14, $li_tot_inc);
	$io_pdf->addText(50,210,12,"Existencia Final.............................................................................................................");
	$io_pdf->addText(800,210,14, $li_exisfinal);
	}// end function uf_print_detalle
	//--------------------------------------------------------------------------------------------------------------------------------

	//--------------------------------------------------------------------------------------------------------------------------------

	function uf_print_firmas($io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_firmas
		//		   Access: private 
		//	    Arguments: io_pdf // Instancia de objeto pdf
		//    Description: función que imprime las firmas
		//	   Creado Por: Ing. Arnaldo Suárez
		// Fecha Creación: 06/12/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		global $io_pdf;
	$io_pdf->addText(50,150,9,"FIRMA DEL JEFE DE LA UNIDAD DE TRABAJO:    ________________________________________________");	
//	$io_pdf->addText(215,150,9,"Nombre y Apellido:______________________________________");
	//$io_pdf->addText(485,150,9,"C.I.: ______________________________");
	//$io_pdf->addText(685,150,9,"Firma:______________________________");
	
	$io_pdf->addText(50,100,9,"SELLO DE LA OFICINA:");	
	$io_pdf->addText(215,100,9,"");
	$io_pdf->addText(485,100,9,"");
	$io_pdf->addText(685,100,9,"");
                	
	}// end function uf_print_firmas	//--------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------  Instancia de las clases  ------------------------------------------------
	require_once("../../shared/ezpdf/class.ezpdf.php");
	require_once("../../shared/class_folder/class_funciones.php");
	$io_funciones=new class_funciones();				
	
	require_once("../../shared/class_folder/class_fecha.php");
	$fecha_clase= new class_fecha();

	require_once("../class_funciones_activos.php");
	$io_fun_activos=new class_funciones_activos();
	//----------------------------------------------------  Parámetros del encabezado  -----------------------------------------------
	$ld_desde=$io_fun_activos->uf_obtenervalor_get("desde","");
	$ld_hasta=$io_fun_activos->uf_obtenervalor_get("hasta","");
	$ld_fecha="";
	
	$ls_titulo2="BM-4";
	$ls_titulo="<b>RESUMEN DE LA CUENTA DE BIENES MUEBLES</b>";

	if(($ld_desde!="")&&($ld_hasta!=""))
	{
	    $periodo = substr($ld_desde,3,2).'-'.substr($ld_desde,6,4);
		if (substr($ld_desde,3,2) == '01')
		{
		 $ld_mes = 13;
		 $ld_anno = intval(substr($ld_desde,6,4)) - 1;
		}
		else
		{
		 $ld_mes  = intval(substr($ld_desde,3,2));
		 $ld_anno = intval(substr($ld_desde,6,4));
		}
		//$ld_fecha="Desde:".$ld_desde."  Hasta:".$ld_hasta."";
	}
	else
	{
	 $periodo = "";
	 $ld_fecha="";
	}

	//--------------------------------------------------  Parámetros para Filtar el Reporte  -----------------------------------------
	$arre=$_SESSION["la_empresa"];
	$ls_estemp=$arre["estemp"];
	$ls_codemp=$arre["codemp"];

//	$ls_nomemp=substr($arre["nombre"],0,-16);
//	$ls_munemp=substr($arre["nombre"],39,-16);

	$ls_nomemp=$arre["nombre"];
	$ls_munemp="IRIBARREN";

	
	$ls_coddesde=$io_fun_activos->uf_obtenervalor_get("coddesde","");
	$ls_codhasta=$io_fun_activos->uf_obtenervalor_get("codhasta","");
	$ls_coduniadm=$io_fun_activos->uf_obtenervalor_get("coduniadm","");
	$ls_denuniadm=$io_fun_activos->uf_obtenervalor_get("denuniadm","");
	$ls_tipoformato=$io_fun_activos->uf_obtenervalor_get("tipoformato",0);
	$ls_orden=$io_fun_activos->uf_obtenervalor_get("orden",0);
	$ls_unitri=$io_fun_activos->uf_obtenervalor_get("unitri","0");
	
	$ls_mes=$io_fun_activos->uf_obtenervalor_get("mes","");
	$ls_ano=$io_fun_activos->uf_obtenervalor_get("ano","");

	//$ls_mes=date('m');
	//$ls_ano=date('Y');
		/*
	if($ls_mes>1) 
	{
		$ls_mes=$ls_mes-1;
	}
	
	else 
	{
		$ls_mes=12;
	}
	*/
	
	$mes_cadena=$fecha_clase->uf_load_nombre_mes_mayus($ls_mes);
	$periodofec = $mes_cadena.' DE '.$ls_ano;	
	
//print 'yyyyyyyyyyyyyyyyyyy';

	global $ls_tipoformato;
	if($ls_tipoformato==1)
	{
		require_once("sigesp_saf_class_reportbsf.php");
		$io_report=new sigesp_saf_class_reportbsf();
	}
	else
	{
		require_once("sigesp_saf_class_report.php");
		$io_report=new sigesp_saf_class_report();
	}	
	//--------------------------------------------------------------------------------------------------------------------------------
	//$lb_valido_exi=$io_report->uf_saf_load_existencia($ls_codemp,$ls_coduniadm,$ld_mes,$ld_anno,$ls_coddesde,$ls_codhasta,$ls_orden,$ls_mes,$ls_ano,$ls_unitri);
	$lb_valido_exi=$io_report->uf_saf_load_existencia($ls_mes,$ls_ano);	
	
	$lb_valido_inc=$io_report->uf_saf_load_dt_resctabiemue_inc2($ls_codemp,$ls_coduniadm,$ld_desde,$ld_hasta,$ls_coddesde,$ls_codhasta,$ls_orden,$ls_mes,$ls_ano,$ls_unitri); 
	$lb_valido_desinc=$io_report->uf_saf_load_dt_resctabiemue_desinc2($ls_codemp,$ls_coduniadm,$ld_desde,$ld_hasta,$ls_coddesde,$ls_codhasta,$ls_orden,$ls_mes,$ls_ano,$ls_unitri);
	$lb_valido_desinc_060=$io_report->uf_saf_load_dt_resctabiemue_desinc_060($ls_codemp,$ls_coduniadm,$ld_desde,$ld_hasta,$ls_coddesde,$ls_codhasta,$ls_orden,$ls_mes,$ls_ano,$ls_unitri);
	$lb_valido=true;
	if($lb_valido==false)// Existe algún error ó no hay registros
//	if(($lb_valido_exi==false)&&($lb_valido_inc==false)&&($lb_valido_desinc==false)&&($lb_valido_desinc_060==false)) // Existe algún error ó no hay registros
	{
		print("<script language=JavaScript>");
		print(" alert('No hay nada que Reportar');"); 
		print(" close();");
		print("</script>");
	}
	else // Imprimimos el reporte
	{
		/////////////////////////////////         SEGURIDAD               ////////////////////////////////////////////////////
		$ls_desc_event="Generó un reporte de Activo. Desde el activo   ".$ls_coddesde." hasta   ".$ls_codhasta;
		//$io_fun_activos->uf_load_seguridad_reporte("SAF","sigesp_saf_r_relmovbm2.php",$ls_desc_event);
		////////////////////////////////         SEGURIDAD               /////////////////////////////////////////////////////
		error_reporting(E_ALL);
		set_time_limit(1800);
		$io_pdf=new Cezpdf('LEGAL','landscape'); // Instancia de la clase PDF
		$io_pdf->selectFont('../../shared/ezpdf/fonts/Helvetica.afm'); // Seleccionamos el tipo de letra
		$io_pdf->ezSetCmMargins(3.5,3,3,3); // Configuración de los margenes en centímetros
		$io_pdf->ezStartPageNumbers(940,30,10,'','',1); // Insertar el número de página
		uf_print_encabezado_pagina($ls_titulo,$ls_titulo2,"",$ld_fecha,$io_pdf); // Imprimimos el encabezado de la página
		$li_totrow=$io_report->ds->getRowCount("codact");
		$i=0;
		
		$li_tot_inc_mes=0.00;
		$li_tot_desinc_mes=0.00;
		$li_tot_desinc_060_mes=0.00;
	        $io_pdf->transaction('start'); // Iniciamos la transacción
			$li_numpag=$io_pdf->ezPageCount;
		//	$lb_valido_exi=$io_report->uf_saf_load_existencia($ls_codemp,$ls_coduniadm,$ld_desde,$ld_anno,$ls_coddesde,$ls_codhasta,$ls_orden,$ls_mes,$ls_ano); // Obtenemos el detalle del reporte
	
			$lb_valido_exi=$io_report->uf_saf_load_existencia($ls_mes,$ls_ano); // Obtenemos el detalle del reporte

			if($lb_valido_exi)
			{
			//print "ENTRO";
				$li_inc_mes_ant=0.00;
				$li_desinc_mes_ant=0.00;
				$li_tot_exi_mes_ant=0.00;
				$ls_estatus="";
				$li_totrow_det=$io_report->ds_detalle->getRowCount("codact");
				for($li_s=1;$li_s<=$li_totrow_det;$li_s++)
				{
				    $ls_estatus=$io_report->ds_detalle->data["estatus"][$li_s];
					if ($ls_estatus == 'IN')
					{
					 $li_inc_mes_ant = $li_inc_mes_ant + $li_exi_mes_ant=$io_report->ds_detalle->data["tot_exi_mes"][$li_s];
					}
					else
					{
					 $li_desinc_mes_ant = $li_desinc_mes_ant + $li_exi_mes_ant=$io_report->ds_detalle->data["tot_exi_mes"][$li_s];
					}
				}
				//print "INC->".$li_inc_mes_ant."<br>";
				//print "des->".$li_desinc_mes_ant."<br>";
				$li_tot_exi_mes_ant =  $li_inc_mes_ant - $li_desinc_mes_ant; 
				$li_tot_exi_mes_ant=$io_report->ds_detalle->data["tot_exi_mes"][1];
				//print $li_tot_exi_mes_ant;
				//die();
			}
			
			$lb_valido_inc=$io_report->uf_saf_load_dt_resctabiemue_inc2($ls_codemp,$ls_coduniadm,$ld_desde,$ld_hasta,$ls_coddesde,$ls_codhasta,$ls_orden,$ls_mes,$ls_ano); // Obtenemos el detalle del reporte
			if($lb_valido_inc)
			{
				$li_inc_mes=0.00;
				$li_totrow_det=$io_report->ds_detalle->getRowCount("codact");
				for($li_s=1;$li_s<=$li_totrow_det;$li_s++)
				{
				    $li_inc_mes=$io_report->ds_detalle->data["tot_inc_mes"][$li_s];
					$li_tot_inc_mes =  $li_tot_inc_mes +  $li_inc_mes; 
				}
			}
				$lb_valido_desinc=$io_report->uf_saf_load_dt_resctabiemue_desinc2($ls_codemp,$ls_coduniadm,$ld_desde,$ld_hasta,$ls_coddesde,$ls_codhasta,$ls_orden,$ls_mes,$ls_ano);
			 if($lb_valido_desinc)
			{
				$li_desinc_mes=0.00;
				$li_totrow_det=$io_report->ds_detalle->getRowCount("codact");
				for($li_s=1;$li_s<=$li_totrow_det;$li_s++)
				{
				    $li_desinc_mes=$io_report->ds_detalle->data["tot_desinc_no_060"][$li_s];
					$li_tot_desinc_mes =  $li_tot_desinc_mes +  $li_desinc_mes; 
				}
			}
			$lb_valido_desinc_060=$io_report->uf_saf_load_dt_resctabiemue_desinc_060($ls_codemp,$ls_coduniadm,$ld_desde,$ld_hasta,$ls_coddesde,$ls_codhasta,$ls_orden,$ls_mes,$ls_ano);
			if($lb_valido_desinc_060)
			{
				$li_desinc_060_mes=0.00;
				$li_totrow_det=$io_report->ds_detalle->getRowCount("codact");
				for($li_s=1;$li_s<=$li_totrow_det;$li_s++)
				{
				    $li_desinc_060_mes=$io_report->ds_detalle->data["tot_desinc_060"][$li_s];
					$li_tot_desinc_060_mes =  $li_tot_desinc_060_mes +  $li_desinc_060_mes; 
				}
				
			}
			    $li_exisfinal = 0.00;
				$li_tot_inc = 0.00;
				$li_tot_desinc = 0.00; 
				$li_exisfinal = $li_tot_exi_mes_ant + $li_tot_inc_mes - $li_tot_desinc_mes - $li_tot_desinc_060_mes;
				$li_tot_inc = $li_tot_exi_mes_ant +  $li_tot_inc_mes;
				$li_tot_inc = $io_fun_activos->uf_formatonumerico($li_tot_inc);
				$li_tot_desinc =  $li_tot_desinc_mes + $li_tot_desinc_060_mes;
				$li_tot_desinc = $io_fun_activos->uf_formatonumerico($li_tot_desinc);
				$li_tot_exi_mes_ant=$io_fun_activos->uf_formatonumerico($li_tot_exi_mes_ant);
				$li_tot_inc_mes=$io_fun_activos->uf_formatonumerico($li_tot_inc_mes);
				$li_tot_desinc_mes=$io_fun_activos->uf_formatonumerico($li_tot_desinc_mes);
			    $li_tot_desinc_060_mes=$io_fun_activos->uf_formatonumerico($li_tot_desinc_060_mes);
	            $li_exisfinal=$io_fun_activos->uf_formatonumerico($li_exisfinal);
				uf_print_cabecera($ls_estemp,$ls_munemp,$ls_nomemp,$periodofec,$io_pdf); // Imprimimos la cabecera del registro
				uf_print_detalle($li_tot_exi_mes_ant,$li_tot_inc_mes,$li_tot_desinc_mes,$li_tot_desinc_060_mes, $li_exisfinal,$li_tot_inc,$li_tot_desinc,$io_pdf); // Imprimimos el detalle 
		        uf_print_firmas($io_pdf);	//print $li_tot_exi_mes_ant;
		if(($lb_valido_exi)||($lb_valido_inc)||($lb_valido_desinc)||($lb_valido_desinc_060)||($li_tot_exi_mes_ant>0))
		{
			$io_pdf->ezStopPageNumbers(1,1);
			$io_pdf->ezStream();
		}
		else
		{
			print("<script language=JavaScript>");
			print(" alert('No hay nada que Reportar');"); 
			print(" close();");
			print("</script>");
		}		
		unset($io_pdf);
	}
	unset($io_report);
	unset($io_funciones);
	unset($io_fun_nomina);
?> 