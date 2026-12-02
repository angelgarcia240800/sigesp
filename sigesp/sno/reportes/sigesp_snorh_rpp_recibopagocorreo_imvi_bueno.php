<?php
   session_start();   
	header("Pragma: public");
	header("Cache-Control: must-revalidate, post-check=0, pre-check=0");
	header("Cache-Control: private",false);
	if(!array_key_exists("la_logusr",$_SESSION))
	{
		print "<script language=JavaScript>";
		print "close();";
		print "opener.document.form1.submit();";		
		print "</script>";		
	}
	ini_set('memory_limit','256M');
	ini_set('max_execution_time','0');

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_insert_seguridad($as_titulo,$as_desnom,$as_periodo)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_insert_seguridad
		//		   Access: private 
		//	    Arguments: as_titulo // Arreglo de las variables de seguridad
		//	    		   as_desnom // Arreglo de las variables de seguridad
		//    Description: función que guarda la seguridad de quien generó el reporte
		//	   Creado Por: Ing. Yesenia Moreno
		// Fecha Creación: 03/09/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		global $io_fun_nomina;
		
		$ls_descripcion="Generó el Reporte Consolidado ".$as_titulo.". Para ".$as_desnom.". ".$as_periodo;
		$lb_valido=$io_fun_nomina->uf_load_seguridad_reporte("SNR","sigesp_snorh_r_recibopago.php",$ls_descripcion);
		return $lb_valido;
	}
	//--------------------------------------------------------------------------------------------------------------------------------

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_encabezado_pagina($as_titulo,$as_desnom,$ls_periodo,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezado_pagina
		//		   Access: private 
		//	    Arguments: as_titulo // Título del Reporte
		//	    		   as_desnom // Descripción de la nómina
		//	    		   as_periodo // Descripción del período
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: A. de Sist. Andrés Ladera
		// Fecha Creación: 07/07/2016 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$io_encabezado=$io_pdf->openObject();
		$io_pdf->saveState();
		$ls_rifemp=$_SESSION["la_empresa"]["rifemp"];

		$io_pdf->addJpegFromFile('../../shared/imagebank/'.$_SESSION["ls_logo"],50,740,$_SESSION["ls_width"],$_SESSION["ls_height"]); // Agregar Logo
		$io_pdf->addText(50,735,6,'<i>'.$ls_rifemp.'</i>'); // Agregar el título
		
		$li_tm=$io_pdf->getTextWidth(9,$as_titulo);
		$tm=575-$li_tm;
		$io_pdf->addText($tm,750,9,$as_titulo); // Agregar el título
		
		$li_tm=$io_pdf->getTextWidth(8,$as_desnom);
		$tm=575-$li_tm;
		$io_pdf->addText($tm,742,8,$as_desnom); // Agregar el título
		
		$io_pdf->restoreState();
		$io_pdf->closeObject();
		$io_pdf->addObject($io_encabezado,'all');
		
	}// end function uf_print_encabezado_pagina
	//--------------------------------------------------------------------------------------------------------------------------------

	//--------------------------------------------------------------------------------------------------------------------------------

	function uf_print_cabecera($as_codper,$as_cedper,$as_nomper,$ad_fecingper,$as_codcueban,$as_descar,$as_desunidad,$ai_suetab,$ai_suemen,$as_codgra,$as_codpas,$as_periodo,$io_cabecera,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_cabecera
		//		   Access: private 
		//	    Arguments: as_cedper // Cédula del personal
		//	    		   as_nomper // Nombre del personal
		//	    		   as_descar // Decripción del cargo
		//	    		   io_cabecera // objeto cabecera
		//	    		   io_pdf // Objeto PDF
		//    Description: función que imprime la cabecera por personal
		//	   Creado Por: A. de Sist. Andrés Ladera
		// Fecha Creación: 07/07/2016 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$io_pdf->saveState();

		$ai_suetab_ext=number_format($ai_suetab,2,",",".");
		$ai_suemen_ext=number_format($ai_suemen,2,",",".");		
	
		$io_pdf->ezSetDy(25);

		$la_data[1]=array('sueldotab'=>'Sueldo Tabulador:  <b>'.$ai_suetab_ext.'</b>',
								'periodo'=>'Periodo: '.$as_periodo, 
								'grado'=>'Grado:  '.$as_codgra.'  ', 
								'paso'=>'Paso:  '.$as_codpas.'  ',
								'sueldomen'=>'Sueldo Mensual: <b>'.$ai_suemen_ext.'</b>');
		
		$la_columna=array('sueldotab'=>'','periodo'=>'','grado'=>'', 'paso'=>'','sueldomen'=>'');
		
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'xPos'=>315,
						 'fontSize' =>7, // Tamaño de Letras
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>530, // Ancho de la tabla
						 'maxWidth'=>530, // Ancho Máximo de la tabla
						 'xOrientation'=>'center', // Orientación de la tabla
						 'rowGap'=>1,
						 'colGap'=>1,
						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('sueldotab'=>array('justification'=>'left','width'=>100), // Justificación y ancho de la columna
						 				'periodo'=>array('justification'=>'center','width'=>210), // Justificación y ancho de la columna
										'grado'=>array('justification'=>'center','width'=>60), // Justificación y ancho de la columna
									   'paso'=>array('justification'=>'center','width'=>60),
						 			   'sueldomen'=>array('justification'=>'center','width'=>100)) // Justificación y ancho de la columna
						 			   ); // Justificación y ancho de la columna

		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);	
		
		unset($la_data);
		unset($la_columna);
		unset($la_config);

		$la_data[1]=array('cedula'=>'Cedula: <b>'.$as_cedper.'</b>', 
								'nombre'=>'Apellidos y Nombres: <b>'.$as_nomper.'</b>', 
								'fecha'=>'Fecha Ingreso: '.$ad_fecingper, 
								'cta'=>'Cta. Bancaria: '.$as_codcueban);
								
		$la_columna=array('cedula'=>'', 'nombre'=>'', 'fecha'=>'', 'cta'=>'');
		
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'xPos'=>315,
						 'fontSize' => 7, // Tamaño de Letras
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>530, // Ancho de la tabla
						 'maxWidth'=>530, // Ancho Máximo de la tabla
						 'xOrientation'=>'center', // Orientación de la tabla
						 'rowGap'=>1.2,
						 'colGap'=>1,
						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('cedula'=>array('justification'=>'left','width'=>65), // Justificación y ancho de la columna
						 			   'nombre'=>array('justification'=>'left','width'=>245), // Justificación y ancho de la columna
						 			   'fecha'=>array('justification'=>'center','width'=>90), // Justificación y ancho de la columna
									   'cta'=>array('justification'=>'left','width'=>130))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);	
		
		unset($la_data);
		unset($la_columna);
		unset($la_config);

		$la_data[1]=array('cargo'=>'Cargo: '.$as_descar, 
								'dpto'=>'Departamento: '.$as_desunidad);
							
		$la_columna=array('cargo'=>'', 'dpto'=>'');

		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'xPos'=>315,
						 'fontSize' => 7, // Tamaño de Letras
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>530, // Ancho de la tabla
						 'maxWidth'=>530, // Ancho Máximo de la tabla
						 'xOrientation'=>'center', // Orientación de la tabla
						 'rowGap'=>1.2,
						 'colGap'=>1,
						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('cargo'=>array('justification'=>'left','width'=>264), // Justificación y ancho de la columna
						 			   'dpto'=>array('justification'=>'left','width'=>266))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);	
		unset($la_data);
		unset($la_columna);
		unset($la_config);
		$io_pdf->restoreState();
		$io_pdf->closeObject();
		$io_pdf->addObject($io_cabecera,'all');
	}// end function uf_print_cabecera
	//--------------------------------------------------------------------------------------------------------------------------------

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_detalle($la_data,$la_data2,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_detalle
		//		   Access: private 
		//	    Arguments: la_data // arreglo de información
		//	   			   io_pdf // Objeto PDF
		//    Description: función que imprime el detalle por personal
		//	   Creado Por: Ing. Yesenia Moreno
		// Fecha Creación: 05/05/2006 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//		$io_pdf->ezSetDy(-2);
	
		$ls_data_t= array(array('codigoasig'=>'<b>CODIGO</b>',
						  'denomasig'=>'<b>DENOMINACION</b>',
						  'cuotas'=>'<b>CUOTAS</b>',						  
						  'valorasig'=>'<b>ASIGNACION  </b>',
						  'valordedu'=>'<b>DEDUCCION  </b>'));

		$la_columna=array('codigoasig'=>'',
						  'denomasig'=>'',
						  'cuotas'=>'',						  
						  'valorasig'=>'',
						  'valordedu'=>'');
						  
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 6, // Tamaño de Letras
						 'titleFontSize' => 6,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>530, // Ancho de la tabla
						 'maxWidth'=>530, // Ancho Máximo de la tabla
						 'xPos'=>315, // Orientación de la tabla
						 'rowGap'=>1,
						 'colGap'=>1,
						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('codigoasig'=>array('justification'=>'center','width'=>30), // Justificación y ancho de la columna
						 			   'denomasig'=>array('justification'=>'left','width'=>280), // Justificación y ancho de la columna
						 			   'cuotas'=>array('justification'=>'center','width'=>90), // Justificación y ancho de la columna
						 			   'valorasig'=>array('justification'=>'right','width'=>65), // Justificación y ancho de la columna
									   'valordedu'=>array('justification'=>'right','width'=>65))); // Justificación y ancho de la columna
		$io_pdf->ezTable($ls_data_t,$la_columna,'',$la_config);
		
//		$io_pdf->ezSetDy(-3);
		$la_columna=array('codigoasig'=>'<b>CODIGO</b>',
						  'denomasig'=>'<b>DENOMINACION</b>',
						  'valorasig'=>'<b>ASIGNACION</b>',
						  'valordedu'=>'<b>DEDUCCION</b>');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 7, // Tamaño de Letras
						 'titleFontSize' => 7,  // Tamaño de Letras de los títulos
						 'showLines'=>0, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>530, // Ancho de la tabla
						 'maxWidth'=>530, // Ancho Máximo de la tabla
						 'xPos'=>315, // Orientación de la tabla
						 'rowGap'=>1,
						 'colGap'=>1,
						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('codigoasig'=>array('justification'=>'center','width'=>30), // Justificación y ancho de la columna
						 			   'denomasig'=>array('justification'=>'left','width'=>370), // Justificación y ancho de la columna
						 			   'valorasig'=>array('justification'=>'right','width'=>65),
						 			   'valordedu'=>array('justification'=>'right','width'=>65))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		
		$la_columna=array('codigodedu'=>'<b>CODIGO</b>',
						  'denomdedu'=>'<b>DENOMINACION</b>',
						  'cuotas'=>'<b>CUOTAS</b>',
						  'valorasig'=>'<b>ASIGNACION</b>',
						  'valordedu'=>'<b>DEDUCCION</b>');
						  
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 7, // Tamaño de Letras
						 'titleFontSize' => 7,  // Tamaño de Letras de los títulos
						 'showLines'=>0, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>530, // Ancho de la tabla
						 'maxWidth'=>530, // Ancho Máximo de la tabla
						 'xPos'=>315, // Orientación de la tabla
						 'rowGap'=>1,
						 'colGap'=>1,
						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('codigodedu'=>array('justification'=>'center','width'=>30), // Justificación y ancho de la columna
						 			   'denomdedu'=>array('justification'=>'left','width'=>290), // Justificación y ancho de la columna
						 			   'cuotas'=>array('justification'=>'center','width'=>80), // Justificación y ancho de la columna
						 			   'valorasig'=>array('justification'=>'right','width'=>65),
						 			   'valordedu'=>array('justification'=>'right','width'=>65))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data2,$la_columna,'',$la_config);
	}// end function uf_print_detalle
	//--------------------------------------------------------------------------------------------------------------------------------

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_pie_cabecera($ai_toting,$ai_totded,$ai_totnet,$as_codcueban,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_pie_cabecera1
		//		   Access: private 
		//	    Arguments: ai_toting // Total Ingresos
		//	   			   ai_totded // Total Deducciones
		//	   			   ai_totnet // Total Neto
		//	   			   as_codcueban // Codigo cuenta bancaria
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime el fin de la cabecera por personal
		//	   Creado Por: Ing. Yesenia Moreno
		// Fecha Creación: 05/05/2006 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		global $ls_bolivares, $io_monedabsf, $ls_tiporeporte;
		
		$io_piepagina=$io_pdf->openObject(); // Creamos el objeto pie de página
		$io_pdf->saveState();
		
		$la_data=array(array('valorasig'=>$ai_toting, 'valordedu'=>$ai_totded));

		$la_columna=array('valorasig'=>'<b>ASIGNACIÓN</b>',
						  		'valordedu'=>'<b>DEDUCCIÓN</b>');

		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 8, // Tamaño de Letras
						 'titleFontSize' => 7,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>240, // Ancho de la tabla
						 'maxWidth'=>240, // Ancho Máximo de la tabla
						 'xPos'=>515, // Orientación de la tabla
						 'rowGap'=>1,
						 'colGap'=>1,
						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('valorasig'=>array('justification'=>'right','width'=>65), // Justificación y ancho de la columna
						 			   'valordedu'=>array('justification'=>'right','width'=>65))); // Justificación y ancho de la columna


		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		unset($la_data);
		unset($la_columna);
		unset($la_config);
		
		$la_data=array(array('total'=>'<b>Total a Cobrar </b>','neto'=>'<b>'.$ai_totnet.'</b>'));
		$la_columna=array('total'=>'','neto'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 8, // Tamaño de Letras
						 'titleFontSize' => 7,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>240, // Ancho de la tabla
						 'maxWidth'=>240, // Ancho Máximo de la tabla
						 'xPos'=>515, // Orientación de la tabla
						 'rowGap'=>1,
						 'colGap'=>1,
						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('total'=>array('justification'=>'right','width'=>65), // Justificación y ancho de la columna
						 			   'neto'=>array('justification'=>'right','width'=>65))); // Justificación y ancho de la columna
		
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		unset($la_data);
		unset($la_columna);
		unset($la_config);

		$io_pdf->restoreState();
		$io_pdf->closeObject();
		$io_pdf->addObject($io_piepagina,'all');
		$io_pdf->stopObject($io_piepagina); // Detener el objeto pie de página
	}// end function uf_print_pie_cabecera
	//--------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------  Instancia de las clases  ------------------------------------------------
	require_once("../../shared/ezpdf/class.ezpdf.php");
	$ls_tiporeporte="0";
	$ls_bolivares="";
	if (array_key_exists("tiporeporte",$_GET))
	{
		$ls_tiporeporte=$_GET["tiporeporte"];
	}
	switch($ls_tiporeporte)
	{
		case "0":
			require_once("sigesp_snorh_class_report.php");
			$io_report=new sigesp_snorh_class_report();
			$ls_bolivares ="Bs.";
			break;

		case "1":
			require_once("sigesp_snorh_class_reportbsf.php");
			$io_report=new sigesp_snorh_class_reportbsf();
			$ls_bolivares ="Bs.F.";
			break;
	}
	require_once("../../shared/class_folder/class_funciones.php");
	$io_funciones=new class_funciones();

//	require_once("../../shared/class_folder/phpMailer_v2.1/class.phpmailer.php"); 
	
	require_once("../../shared/class_folder/PHPMailer02/PHPMailerAutoload.php"); 


	require_once("../class_folder/class_funciones_nomina.php");
	$io_fun_nomina=new class_funciones_nomina();
	//--------------------------------------------------  Parámetros para Filtar el Reporte  -----------------------------------------
	$ls_codnom=$io_fun_nomina->uf_obtenervalor_get("codnom","");
	$ls_desnom="<b>".$io_fun_nomina->uf_obtenervalor_get("desnom","")."</b>";

	$ls_desnom_a=$io_fun_nomina->uf_obtenervalor_get("desnom","");
		
	$ls_codperides=$io_fun_nomina->uf_obtenervalor_get("codperides","");
	$ls_codperihas=$io_fun_nomina->uf_obtenervalor_get("codperihas","");
	$ld_fecdesper=$io_fun_nomina->uf_obtenervalor_get("fecdesper","");
	$ld_fechasper=$io_fun_nomina->uf_obtenervalor_get("fechasper","");
	$ls_codperdes=$io_fun_nomina->uf_obtenervalor_get("codperdes","");
	$ls_codperhas=$io_fun_nomina->uf_obtenervalor_get("codperhas","");
	$ls_coduniadmdes=$io_fun_nomina->uf_obtenervalor_get("coduniadmdes","");
	$ls_coduniadmhas=$io_fun_nomina->uf_obtenervalor_get("coduniadmhas","");
	$ls_conceptocero=$io_fun_nomina->uf_obtenervalor_get("conceptocero","");
	$ls_conceptop2=$io_fun_nomina->uf_obtenervalor_get("conceptop2","");
	$ls_conceptoreporte=$io_fun_nomina->uf_obtenervalor_get("conceptoreporte","");
	$ls_tituloconcepto=$io_fun_nomina->uf_obtenervalor_get("tituloconcepto","");
	$ls_quincena=$io_fun_nomina->uf_obtenervalor_get("quincena","");
	$ls_orden=$io_fun_nomina->uf_obtenervalor_get("orden","1");
	$ls_subnomdes=$io_fun_nomina->uf_obtenervalor_get("codsubnomdes","");
	$ls_subnomhas=$io_fun_nomina->uf_obtenervalor_get("codsubnomhas","");
	$ls_consolidar=$io_fun_nomina->uf_obtenervalor_get("consolidar","0");
	$ls_codubifisdes=$io_fun_nomina->uf_obtenervalor_get("codubifisdes","");
	$ls_codubifishas=$io_fun_nomina->uf_obtenervalor_get("codubifishas","");	
	//----------------------------------------------------  Parámetros del encabezado  -----------------------------------------------
	$ls_titulo="<b>COMPROBANTE DE PAGO</b>";
	$ls_periodo="";
	if($ls_consolidar=="1")
	{
		$ls_periodo=$ls_codperides." - ".$ls_codperihas."</b> del <b>".$ld_fecdesper."</b> al <b>".$ld_fechasper."</b>";
	}
	
	$ls_quincena=3;
	//--------------------------------------------------------------------------------------------------------------------------------
	
	//-- Se eliminan todos los recibos de pago generados anteriormente
	$ls_ruta = '../txt/recibo_pago';
	$lista = array();
	$handle = opendir($ls_ruta);
	while (false!==$file = readdir($handle))
	{
		if(($file != '.') && ($file != '..'))
		{
			@unlink($ls_ruta.'/'.$file);
		}
	}
	closedir($handle);
	//----------------------------------------------------------------------------
	
	$lb_valido=uf_insert_seguridad($ls_titulo,$ls_desnom,$ls_periodo); // Seguridad de Reporte
	if($lb_valido)
	{
		$lb_valido=$io_report->uf_recibopago_personal($ls_codnom,$ld_fecdesper,$ld_fechasper,$ls_codperdes,$ls_codperhas,$ls_coduniadmdes,$ls_coduniadmhas,
													  $ls_conceptocero,$ls_conceptop2,$ls_conceptoreporte,$ls_subnomdes,$ls_subnomhas,
													  $ls_consolidar,$ls_orden,$ls_codubifisdes,$ls_codubifishas); // Cargar el DS con los datos de la cabecera del reporte*/
	}
	
	if($lb_valido==false) // Existe algún error ó no hay registros
	{
		print("<script language=JavaScript>");
		print(" alert('No hay nada que Reportar');"); 
		print(" close();");
		print("</script>");
	}
	else // Imprimimos el reporte
	{
		error_reporting(E_ALL);
		set_time_limit(1800);
		$li_totrow=$io_report->rs_data->RecordCount();
		while((!$io_report->rs_data->EOF)&&($lb_valido))
		{
			$io_pdf=new Cezpdf('LETTER','portrait'); // Instancia de la clase PDF
			$io_pdf->selectFont('../../shared/ezpdf/fonts/Helvetica.afm'); // Seleccionamos el tipo de letra
			$io_pdf->ezSetCmMargins(3,1,1,2); // Configuración de los margenes en centímetros
			uf_print_encabezado_pagina($ls_titulo,$ls_desnom,$ls_periodo,$io_pdf); // Imprimimos el encabezado de la página

			$li_toting=0;
			$li_totded=0;
			$ls_codper=$io_report->rs_data->fields["codper"];
			$ls_coreleper=$io_report->rs_data->fields["coreleper"];
			$ls_cedper=$io_report->rs_data->fields["cedper"];
			$ls_cedper=number_format($ls_cedper,0,",",".");					

			$ls_nomper=$io_report->rs_data->fields["apeper"].", ".$io_report->rs_data->fields["nomper"];
			$ls_descar=$io_report->rs_data->fields["descar"];
			$ls_codcueban=$io_report->rs_data->fields["codcueban"];

			$ld_fecingper=$io_report->rs_data->fields["fecingper"];
			$ld_fecingper=$io_funciones->uf_convertirfecmostrar($ld_fecingper);
			$ls_desunidad=$io_report->rs_data->fields["desuniadm"];
			
			$li_sueper=$io_report->rs_data->fields["salnorper"];
			$li_suetab=$io_report->rs_data->fields["sueldo_tab"];	

			$li_sueintper=$io_report->rs_data->fields["sueper"];	  
			$li_suemen=$io_report->rs_data->fields["sueldo_men"];  

			
			$ls_codgra=trim($io_report->rs_data->fields["codgra"]);
			$ls_codpas=trim($io_report->rs_data->fields["codpas"]);
			
			$li_total=$io_report->rs_data->fields["total"];
			$li_adelanto=$io_report->rs_data->fields["adenom"];
			$li_racnom=$io_report->rs_data->fields["racnom"];

			if($li_racnom==1)
			{
				$ls_descar=$io_report->rs_data->fields["denasicar"];
			}
			$io_cabecera=$io_pdf->openObject(); // Creamos el objeto cabecera

			$ls_codperi="";
			if($ls_consolidar=="0")
			{
				$ls_codperi=$io_report->rs_data->fields["codperi"];
				$ld_fecdesper=$io_funciones->uf_convertirfecmostrar($io_report->rs_data->fields["fecdesper"]);
				$ld_fechasper=$io_funciones->uf_convertirfecmostrar($io_report->rs_data->fields["fechasper"]);
				$ls_periodo="<b>".$ls_codperi."</b> del <b>".$ld_fecdesper."</b> al <b>".$ld_fechasper."</b>";
				
/*				if($ls_codnom>="1010")
				{
					$ls_periodo=" <b>".substr($ld_fecdesper,6,4)."</b>";
				}				
*/				
			}
  			uf_print_cabecera($ls_codper,$ls_cedper,$ls_nomper,$ld_fecingper,$ls_codcueban,$ls_descar,$ls_desunidad,$li_suetab,$li_suemen,$ls_codgra,$ls_codpas,$ls_periodo,$io_cabecera,$io_pdf); // Imprimimos la cabecera del registro

			$lb_valido=$io_report->uf_recibopago_conceptopersonal($ls_codnom,$ld_fecdesper,$ld_fechasper,$ls_codper,
																  $ls_conceptocero,$ls_conceptop2,$ls_conceptoreporte,
																  $ls_tituloconcepto,$ls_codperi); // Obtenemos el detalle del reporte
	
			if($lb_valido)
			{
				$li_totrow_det=$io_report->DS_detalle->getRowCount("codconc");
				$li_asig=0;
				$li_dedu=0;
				if($li_adelanto==1)// Utiliza el adelanto de quincena
				{
					switch($ls_quincena)
					{
						case "1": // primera quincena;
							$li_asig=$li_asig+1;
							$ls_codconc="----------";
							$ls_nomcon="ADELANTO 1ra QUINCENA";
							$li_valsal=round($li_total/2,2);
							$li_toting=$li_toting+$li_valsal;
							$li_valsal=$io_fun_nomina->uf_formatonumerico($li_valsal);
							$la_data_a[$li_asig]=array('denominacion'=>$ls_nomcon,'valor'=>$li_valsal);
							break;
							
						case "2": // segunda quincena;
							for($li_s=1;$li_s<=$li_totrow_det;$li_s++) 
							{
								$ls_tipsal=rtrim($io_report->DS_detalle->data["tipsal"][$li_s]);
								if(($ls_tipsal=="A") || ($ls_tipsal=="V1") || ($ls_tipsal=="V2") || ($ls_tipsal=="R")) // Buscamos las asignaciones
								{
									$li_asig=$li_asig+1;
									$ls_codconc=$io_report->DS_detalle->data["codconc"][$li_s];
									$ls_nomcon=$io_report->DS_detalle->data["nomcon"][$li_s];
									if ($ls_tipsal!="R")
									{
										$li_toting=$li_toting+abs($io_report->DS_detalle->data["valsal"][$li_s]);
									}
									$li_valsal=$io_fun_nomina->uf_formatonumerico(abs($io_report->DS_detalle->data["valsal"][$li_s]));
									$la_data_a[$li_asig]=array('denominacion'=>$ls_nomcon,'valor'=>$li_valsal);
								}
								else // Buscamos las deducciones y aportes
								{
									$li_dedu=$li_dedu+1;
									$ls_codconc=$io_report->DS_detalle->data["codconc"][$li_s];
									$ls_nomcon=$io_report->DS_detalle->data["nomcon"][$li_s];
									$li_totded=$li_totded+abs($io_report->DS_detalle->data["valsal"][$li_s]);
									$li_valsal=$io_fun_nomina->uf_formatonumerico(abs($io_report->DS_detalle->data["valsal"][$li_s]));
									$la_data_d[$li_dedu]=array('denominacion'=>$ls_nomcon,'valor'=>$li_valsal);
								}
							}
							$li_dedu=$li_dedu+1;
							$ls_codconc="----------";
							$ls_nomcon="ADELANTO 1ra QUINCENA";
							$li_valsal=round($li_total/2,2);
							$li_totded=$li_totded+$li_valsal;
							$li_valsal=$io_fun_nomina->uf_formatonumerico($li_valsal);
							$la_data_d[$li_dedu]=array('denominacion'=>$ls_nomcon,'valor'=>$li_valsal);
							break;
							
						case "3": // Mes Completo;
							for($li_s=1;$li_s<=$li_totrow_det;$li_s++) 
							{
								$ls_tipsal=rtrim($io_report->DS_detalle->data["tipsal"][$li_s]);
								if(($ls_tipsal=="A") || ($ls_tipsal=="V1") || ($ls_tipsal=="V2") || ($ls_tipsal=="R")) // Buscamos las asignaciones
								{
									$li_asig=$li_asig+1;
									$ls_codconc=$io_report->DS_detalle->data["codconc"][$li_s];
									$ls_nomcon=$io_report->DS_detalle->data["nomcon"][$li_s];
									if ($ls_tipsal!="R")
									{
										$li_toting=$li_toting+abs($io_report->DS_detalle->data["valsal"][$li_s]);
									}
									$li_valsal=$io_fun_nomina->uf_formatonumerico(abs($io_report->DS_detalle->data["valsal"][$li_s]));
									$la_data_a[$li_asig]=array('denominacion'=>$ls_nomcon,'valor'=>$li_valsal);
								}
								else // Buscamos las deducciones y aportes
								{
									$li_dedu=$li_dedu+1;
									$ls_codconc=$io_report->DS_detalle->data["codconc"][$li_s];
									$ls_nomcon=$io_report->DS_detalle->data["nomcon"][$li_s];
									$li_totded=$li_totded+abs($io_report->DS_detalle->data["valsal"][$li_s]);
									$li_valsal=$io_fun_nomina->uf_formatonumerico(abs($io_report->DS_detalle->data["valsal"][$li_s]));
									$la_data_d[$li_dedu]=array('denominacion'=>$ls_nomcon,'valor'=>$li_valsal);
								}
							}
							break;
					}
				}
				else// No utiliza adelanto de quincena
				{
					$la_data=array();
					$la_data2=array();
									
					for($li_s=1;$li_s<=$li_totrow_det;$li_s++) 
					{
						$ls_tipsal=rtrim($io_report->DS_detalle->data["tipsal"][$li_s]);
						if(($ls_tipsal=="A") || ($ls_tipsal=="V1") || ($ls_tipsal=="V2") || ($ls_tipsal=="R")) // Buscamos las asignaciones
						{
							$li_asig=$li_asig+1;
							$ls_codconc=$io_report->DS_detalle->data["codconc"][$li_s];
							$ls_nomcon=$io_report->DS_detalle->data["nomcon"][$li_s];
							if ($ls_tipsal!="R")
							{
								$li_toting=$li_toting+abs($io_report->DS_detalle->data["valsal"][$li_s]);
							}
							$li_valsal=$io_fun_nomina->uf_formatonumerico(abs($io_report->DS_detalle->data["valsal"][$li_s]));
							$la_data_a[$li_asig]=array('codigo'=>$ls_codconc,'denominacion'=>$ls_nomcon,'valor'=>$li_valsal);
						}
						else // Buscamos las deducciones y aportes
						{
							$li_dedu=$li_dedu+1;
							$ls_codconc=$io_report->DS_detalle->data["codconc"][$li_s];
							$ls_nomcon=$io_report->DS_detalle->data["nomcon"][$li_s];
							$li_totded=$li_totded+abs($io_report->DS_detalle->data["valsal"][$li_s]);
							$li_valsal=$io_fun_nomina->uf_formatonumerico(abs($io_report->DS_detalle->data["valsal"][$li_s]));
							$ls_cuotas = "";
							
							if(strpos($ls_nomcon,"PRESTAMO")===0)
						/*	{
								$ld_fecdespercta = $io_report->rs_data->fields["fecdesper"];
								$ld_fechaspercta = $io_report->rs_data->fields["fechasper"];
																
								$lb_valido=$io_report->uf_cuotas_prestamo($ls_codnom,$ls_codper,$ls_codperi,$ls_codconc,$ld_fecdespercta,$ld_fechaspercta); // Obtenemos las cuotas de los prestamos y cuanto van
								if($lb_valido)
								{	
									$ls_cuota_num = $io_report->rs_data_cuotas->fields["numcuopre"];
									$ls_cuota_act = $io_report->rs_data_cuotas->fields["actcuopre"];											
									$ls_cuota_act = ($ls_cuota_act=="") ? "1":$ls_cuota_act;
									$ls_cuotas = $ls_cuota_act." de ".$ls_cuota_num;
								}	
							}							
							*/
							$la_data_d[$li_dedu]=array('codigo'=>$ls_codconc,'denominacion'=>$ls_nomcon,'cuotas'=>$ls_cuotas,'valor'=>$li_valsal);
						}
					}
				}
				if($li_asig<=$li_dedu)
				{
					$li_total=$li_dedu;
				}
				else
				{
					$li_total=$li_asig;
				}

				for($li_s=1;$li_s<=$li_dedu;$li_s++) 
				{
					$la_valores["denomdedu"]="";
					$la_valores["valordedu"]="";
					if($li_s<=$li_dedu)
					{
						$la_valores_d["codigodedu"]= substr($la_data_d[$li_s]["codigo"],6,4);
						$la_valores_d["denomdedu"]=$la_data_d[$li_s]["denominacion"];
						$la_valores_d["cuotas"]=$la_data_d[$li_s]["cuotas"];
						$la_valores_d["valordedu"]=$la_data_d[$li_s]["valor"];
					}
					$la_data2[$li_s]=$la_valores_d;
				}

				for($li_s=1;$li_s<=$li_asig;$li_s++) 
				{
					$la_valores["denomasig"]="";
					$la_valores["valorasig"]="";
					if($li_s<=$li_asig)
					{
						$la_valores_a["codigoasig"]= substr($la_data_a[$li_s]["codigo"],6,4);
						$la_valores_a["denomasig"]=$la_data_a[$li_s]["denominacion"];
						$la_valores_a["valorasig"]=$la_data_a[$li_s]["valor"];
					}
					$la_data[$li_s]=$la_valores_a;
				}
				
				if($li_dedu==0)
				{
					$la_data2=array();
				}

				uf_print_detalle($la_data,$la_data2, $io_pdf); // Imprimimos el detalle
				
				$li_totnet=$li_toting-$li_totded;
				$li_toting=$io_fun_nomina->uf_formatonumerico($li_toting);
				$li_totded=$io_fun_nomina->uf_formatonumerico($li_totded);
				$li_totnet=$io_fun_nomina->uf_formatonumerico($li_totnet);

				uf_print_pie_cabecera($li_toting,$li_totded,$li_totnet,$ls_codcueban,$io_pdf); // Imprimimos pie de la cabecera
				$io_report->DS_detalle->resetds("codconc");
				unset($la_data_a);
				unset($la_data_d);
				unset($la_data);
				$io_pdf->stopObject($io_cabecera); // Detener el objeto cabecera
				$pdfcode = $io_pdf->ezOutput();

				if($ls_consolidar=="1")
				{
					$archivo = $ls_ruta.'/Recibo_Pago_'.$ls_codper.'.pdf'; 					
					$fp=fopen($archivo,'wb');
				}
				else
				{
					$archivo = $ls_ruta.'/'.$ls_codper.'_'.$ls_codnom.'_'.$ls_codperi.'_'.str_replace('/','-',$ld_fecdesper).'_'.str_replace('/','-',$ld_fechasper).'.pdf'; 
					$fp=fopen($archivo,'wb');
				}
				fwrite($fp,$pdfcode);
				fclose($fp);
			}
			unset($io_pdf);

			
			if ($ls_coreleper!="")
			{
				$mail = new PHPMailer();
				$mail->isSMTP();
				$mail->SMTPDebug = 0; 
				$mail->Debugoutput = 'html'; 
				$mail->Host = 'smtp.gmail.com'; 
				$mail->Port = 587; 
				$mail->SMTPSecure = 'tls'; 
				$mail->SMTPAuth = true; 
				$mail->Username = "rrhhimvi@gmail.com"; 
				$mail->Password = "rrhhimvi16"; 
				$mail->setFrom('rrhhimvi@gmail.com', 'IMVI - Recursos Humanos'); 

  				$ced = intval(substr($archivo,19,10));	
   			$nom = substr($archivo,30,4);
   			$peri = substr($archivo,35,3);
				$fdesde = str_replace('-','/',substr($archivo,39,10));
				$fhasta = str_replace('-','/',substr($archivo,50,10));  	

		 		$mail->addAddress($ls_coreleper, $ls_nomper); 
 				$mail->Subject = 'Recibo de Pago IMVI, Nomina: ('.$nom.') Periodo: '.$peri.' del '.$fdesde.' al '.$fhasta; 
 				
// 				$mail->Subject = $archivo;
 				
// 				$mail->msgHTML(file_get_contents('../../shared/class_folder/PHPMailer02/PHPMailerAutoload.php/contenido.html'), dirname(__FILE__));

				$body  = " Le estoy remitiendo ".$ls_nomper." su Recibo de Pago correspondiente a la Nómina: ";
				$body .= $ls_desnom_a.' ('.$nom.') Periodo: '.$peri.' del '.$fdesde.' al '.$fhasta; 
				
				
				$mail->Body = $body;
 			 
 	  			$mail->addAttachment($archivo,substr($archivo,30));

				if(!$mail->send()){
					print("<script language=JavaScript>");
					print(" alert('Ocurrio un error al enviarle el Recibo de Pago de  ".$ls_nomper."   @ERROR-> ".$mail->ErrorInfo."');");
					print("</script>");
				}
 				else { 
					print("<script language=JavaScript>");
					print(" alert('Recibo de Pago Enviado a ".$ls_nomper."');");
					print("</script>");			
				}
		
  				$mail->clearAddresses();
  				$mail->clearAttachments(); 
		
			}
	
			$io_report->rs_data->MoveNext();
		}
	}
	unset($io_report);
	unset($io_funciones);
	unset($io_fun_nomina);
	print("<script language=JavaScript>");
	print(" close();");
	print("</script>");
?> 