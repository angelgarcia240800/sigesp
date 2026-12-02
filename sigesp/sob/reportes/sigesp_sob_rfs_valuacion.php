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

	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_insert_seguridad($as_titulo)
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_insert_seguridad
		//		   Access: private 
		//	    Arguments: as_titulo // Título del reporte
		//    Description: función que guarda la seguridad de quien generó el reporte
		//	   Creado Por: Ing. Yesenia Moreno/ Ing. Luis Lang
		// Fecha Creación: 20/05/2009
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		global $io_fun_sob;
		
		$ls_descripcion="Generó el Reporte ".$as_titulo;
		$lb_valido=$io_fun_sob->uf_load_seguridad_reporte("SOB","sigesp_sob_d_obra.php",$ls_descripcion);
		return $lb_valido;
	}
	//-----------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_print_encabezado_pagina($as_titulo,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezado_pagina
		//		   Access: private 
		//	    Arguments: as_titulo // Título del Reporte
		//	    		   as_codobr // Còdigo de Obra
		//	    		   ad_feccreobr // Fecha de Registro de Obra
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: Función que imprime los encabezados por página
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 20/05/2009
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$ls_nomemp=$_SESSION["la_empresa"]["nombre"];
		$ls_sigemp=$_SESSION["la_empresa"]["sigemp"];
		$io_encabezado=$io_pdf->openObject();
		$io_pdf->saveState();
		$io_pdf->addJpegFromFile('../../shared/imagebank/'.$_SESSION["ls_logo"],25,713,$_SESSION["ls_width"],$_SESSION["ls_height"]); // Agregar Logo
		$li_tm=$io_pdf->getTextWidth(11,$as_titulo);
		$tm=296-($li_tm/2);
		$io_pdf->addText(100,713,11,$ls_nomemp); // Agregar el título
		$io_pdf->addText(540,713,9,date("d/m/Y")); // Agregar la Fecha
		$io_pdf->addText($tm,690,11,$as_titulo); // Agregar el título

      $io_pdf->Rectangle(30,60,550,80);
		$io_pdf->line(30,130,580,130);
		$io_pdf->line(200,60,200,140);
		$io_pdf->line(400,60,400,140);
		$io_pdf->addText(80,132,8,"Elaborado por"); // Agregar el título
		$io_pdf->addText(260,132,8,"Verificado por"); // Agregar el título
		$io_pdf->addText(450,132,8,"Contabilizado por"); // Agregar el título
		$io_pdf->line(30,70,580,70);
		$io_pdf->addText(440,62,8,"Unidad de Presupuesto"); // Agregar el título

		$io_pdf->restoreState();
		$io_pdf->closeObject();
		$io_pdf->addObject($io_encabezado,'all');
	}// end function uf_print_encabezado_pagina
	//-----------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_print_cabecera($as_codobr,$as_desobr,$ai_monto,$as_ubicacion,$as_feciniobr,$as_fecfinobr,$li_porcobrar,$li_anticipos,$li_valuaciones,
							   $li_porejecutar,$li_porvaluar,$li_porcontratar,$li_contrato,$io_pdf)

	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_cabecera
		//		   Access: private 
		//	    Arguments: as_desobr    // Descripciòn de la Obra
		//	   			   as_nompro // Organismo Ejecutor
		//	   			   as_resobr // Responsable de la Obra
		//	   			   as_nomsiscon // Sistema Constructivo
		//	   			   as_nomtob    // tipo de Obra
		//	   			   as_nomtipest    // Tipo Estructura
		//	   			   as_consol    // Concepto
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime la cabecera por concepto
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 22/05/2009
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		
		$io_pdf->ezSetDy(30);		
		
		$as_desobr = substr($as_desobr.str_repeat(" ",200),0,300);
		$la_data[1]=array('titulo'=>'<b>Obra: </b>'.$as_desobr);
		$la_columnas=array('titulo'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 8, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>570, // Ancho de la tabla
						 'maxWidth'=>570, // Ancho Máximo de la tabla
						 'xOrientation'=>'center', // Orientación de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('titulo'=>array('justification'=>'left','width'=>550))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);

		$la_data[1]=array('1'=>'<b>Fecha Inicio:</b> '.$as_feciniobr,'2'=>'<b>Fecha Fin:</b> '.$as_fecfinobr,'3'=>'<b>Monto:</b> '.$ai_monto,'4'=>'<b>Por Contratar: </b>'.$li_porcontratar);
		$la_columnas=array('1'=>'','2'=>'','3'=>'','4'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>2, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>570, // Ancho de la tabla
						 'maxWidth'=>570, // Ancho Máximo de la tabla
						 'xOrientation'=>'center', // Orientación de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('1'=>array('justification'=>'left','width'=>124),
						 			   '2'=>array('justification'=>'left','width'=>134),
									   '3'=>array('justification'=>'left','width'=>135),
									   '4'=>array('justification'=>'left','width'=>157))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);
		
		$as_ubicacion = substr($as_ubicacion.str_repeat(" ",200),0,200);
		
		$la_data[1]=array('titulo'=>'<b>Ubicación: </b>'.$as_ubicacion);
		$la_columnas=array('titulo'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>570, // Ancho de la tabla
						 'maxWidth'=>570, // Ancho Máximo de la tabla
						 'xOrientation'=>'center', // Orientación de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('titulo'=>array('justification'=>'left','width'=>550))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);
	}// end function uf_print_cabecera
	//-----------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_print_titulocontrato($io_pdf)

	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_cabecera
		//		   Access: private 
		//	    Arguments: as_desobr    // Descripciòn de la Obra
		//	   			   as_nompro // Organismo Ejecutor
		//	   			   as_resobr // Responsable de la Obra
		//	   			   as_nomsiscon // Sistema Constructivo
		//	   			   as_nomtob    // tipo de Obra
		//	   			   as_nomtipest    // Tipo Estructura
		//	   			   as_consol    // Concepto
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime la cabecera por concepto
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 22/05/2009
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$la_data[1]=array('titulo'=>'<b> CONTRATO DE LA OBRA </b>');
		$la_columnas=array('titulo'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>570, // Ancho de la tabla
						 'maxWidth'=>570, // Ancho Máximo de la tabla
						 'xOrientation'=>'center', // Orientación de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('titulo'=>array('justification'=>'center','width'=>550))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);
	}
	//-----------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_print_contrato($as_codcon,$ls_nompro,$as_feccon,$as_montocontrato,$as_fecinicon,$as_fecfincon,$ls_codasi,$ls_codpro,
							   $ls_anticipo,$li_amototval,$li_amoresval,$li_porejecutar,$li_montotval,$io_pdf)

	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_contrato
		//		   Access: private 
		//	    Arguments: as_desobr    // Descripciòn de la Obra
		//	   			   as_nompro // Organismo Ejecutor
		//	   			   as_resobr // Responsable de la Obra
		//	   			   as_nomsiscon // Sistema Constructivo
		//	   			   as_nomtob    // tipo de Obra
		//	   			   as_nomtipest    // Tipo Estructura
		//	   			   as_consol    // Concepto
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime la cabecera por concepto
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 22/05/2009
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		
		$ls_nompro = substr($ls_nompro.str_repeat(" ",200),0,100);
		
		$la_data[1]=array('1'=>'<b>No. Asignación:</b> '.$ls_codasi,'2'=>'<b>Contratista:</b> '.$ls_codpro.' - '.$ls_nompro);
		$la_columnas=array('1'=>'','2'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>2, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>570, // Ancho de la tabla
						 'maxWidth'=>570, // Ancho Máximo de la tabla
						 'xOrientation'=>'center', // Orientación de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('1'=>array('justification'=>'left','width'=>173),
									      '2'=>array('justification'=>'left','width'=>377))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);

		$la_data[1]=array('1'=>'<b>Contrato:</b> '.$as_codcon,'2'=>'<b>Fecha Inicio:</b> '.$as_fecinicon,'3'=>'<b>Fecha Fin:</b> '.$as_fecfincon,'4'=>'<b>Monto: </b>'.$as_montocontrato);

		$la_columnas=array('1'=>'','2'=>'','3'=>'','4'=>'');

		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>2, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>570, // Ancho de la tabla
						 'maxWidth'=>570, // Ancho Máximo de la tabla
						 'xOrientation'=>'center', // Orientación de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('1'=>array('justification'=>'left','width'=>173),
						 			   '2'=>array('justification'=>'left','width'=>115),
									   '3'=>array('justification'=>'left','width'=>105),
									   '4'=>array('justification'=>'left','width'=>157))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);

		$la_data[1]=array('1'=>'<b>Contratado:</b> '.$as_montocontrato,'2'=>'<b>Ejecutado:</b> '.$li_montotval,'3'=>'<b>Por Ejecutar:</b> '.$li_porejecutar);
		$la_columnas=array('1'=>'','2'=>'','3'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>2, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>570, // Ancho de la tabla
						 'maxWidth'=>570, // Ancho Máximo de la tabla
						 'xOrientation'=>'center', // Orientación de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('1'=>array('justification'=>'left','width'=>173),
						 			   '2'=>array('justification'=>'left','width'=>220),
									   '3'=>array('justification'=>'left','width'=>157))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);
	}// end function uf_print_contrato
	//-----------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_print_detalle_valuacion($ls_codval,$ls_fecval,$ls_fecinival,$ls_fecfinval,$ls_obsval,$ls_numrecdoc,$ls_numref,$io_pdf) 
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_cabecera
		//		   Access: private 
		//	    Arguments: as_desobr    // Descripciòn de la Obra
		//	   			   as_nompro // Organismo Ejecutor
		//	   			   as_resobr // Responsable de la Obra
		//	   			   as_nomsiscon // Sistema Constructivo
		//	   			   as_nomtob    // tipo de Obra
		//	   			   as_nomtipest    // Tipo Estructura
		//	   			   as_consol    // Concepto
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime la cabecera por concepto
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 22/05/2009
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
	
		$io_pdf->ezSetY(520);		

		$la_data[1]=array('titulo'=>'<b>DATOS DE LA VALUACIÓN ACTUAL</b>');
		$la_columnas=array('titulo'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>570, // Ancho de la tabla
						 'maxWidth'=>570, // Ancho Máximo de la tabla
//						 'xPos'=>167.5, // Orientación de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('titulo'=>array('justification'=>'center','width'=>550))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);

		$io_pdf->ezSetY(503);		
			
		$la_data[1]=array('titulo'=>'<b> VALUACIÓN ACTUAL </b>');
		$la_columnas=array('titulo'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>272, // Ancho de la tabla
						 'maxWidth'=>272, // Ancho Máximo de la tabla
						 'xPos'=>167, // Orientación de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('titulo'=>array('justification'=>'center','width'=>272))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);
		
		$la_data[1]=array('1'=>'<b>Codigo: </b>'.$ls_codval,'2'=>'<b>Fecha: </b>'.$ls_fecval);
		$la_columnas=array('1'=>'','2'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>272, // Ancho de la tabla
						 'maxWidth'=>272, // Ancho Máximo de la tabla
						 'xPos'=>167, // Orientación de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('1'=>array('justification'=>'left','width'=>136),
									   '2'=>array('justification'=>'left','width'=>136))); // Justificación y ancho de la columna

		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);

		$la_data[1]=array('1'=>'<b>Fecha Inicio:</b> '.$ls_fecinival,'2'=>'<b>Fecha Fin:</b> '.$ls_fecfinval);
		$la_columnas=array('1'=>'','2'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>2, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>272, // Ancho de la tabla
						 'maxWidth'=>272, // Ancho Máximo de la tabla
						 'xPos'=>167, // Orientación de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('1'=>array('justification'=>'left','width'=>136),
									   '2'=>array('justification'=>'left','width'=>136))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);

		$ls_obsval = substr($ls_obsval.str_repeat(" ",150),0,150);
		
		$la_data[1]=array('1'=>'<b>Observación: </b>'.$ls_obsval);
		$la_columnas=array('1'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>272, // Ancho de la tabla
						 'maxWidth'=>272, // Ancho Máximo de la tabla
						 'xPos'=>167, // Orientación de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('1'=>array('justification'=>'left','width'=>272))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);

		$la_data[1]=array('1'=>'<b>Documento:</b> '.$ls_numrecdoc,'2'=>'<b>Nro. Control:</b> '.$ls_numref);
		$la_columnas=array('1'=>'','2'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>2, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>272, // Ancho de la tabla
						 'maxWidth'=>272, // Ancho Máximo de la tabla
						 'xPos'=>167, // Orientación de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('1'=>array('justification'=>'left','width'=>136),
									   '2'=>array('justification'=>'left','width'=>136))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);
	}// end uf_print_detalle_valuacion
	//-----------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_print_detalle_anticipo($li_anticipos,$li_poramo,$li_amoval,$ls_obsamoval,$li_amototval,$li_amoresval,$io_pdf) 
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_cabecera
		//		   Access: private 
		//	    Arguments: as_desobr    // Descripciòn de la Obra
		//	   			   as_nompro // Organismo Ejecutor
		//	   			   as_resobr // Responsable de la Obra
		//	   			   as_nomsiscon // Sistema Constructivo
		//	   			   as_nomtob    // tipo de Obra
		//	   			   as_nomtipest    // Tipo Estructura
		//	   			   as_consol    // Concepto
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime la cabecera por concepto
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 22/05/2009
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		
		$io_pdf->ezSetY(503);	
		
		$la_data[1]=array('titulo'=>'<b>AMORTIZACIÓN DE ANTICIPO</b>');
		$la_columnas=array('titulo'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>272, // Ancho de la tabla
						 'maxWidth'=>272, // Ancho Máximo de la tabla
						 'xPos'=>445, // Orientación horizontal de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('titulo'=>array('justification'=>'center','width'=>272))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);

		$la_data[1]=array('titulo'=>'<b>Monto del Anticipo:   '.$li_anticipos."        </b>");
		$la_columnas=array('titulo'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>272, // Ancho de la tabla
						 'maxWidth'=>272, // Ancho Máximo de la tabla
						 'xPos'=>445, // Orientación horizontal de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('titulo'=>array('justification'=>'center','width'=>272))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);
		
		$la_data[1]=array('1'=>'<b>Porcentaje: </b>'.$li_poramo."%",'2'=>'<b>Amortizar: </b>'.$li_amoval);
		$la_columnas=array('1'=>'','2'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>272, // Ancho de la tabla
						 'maxWidth'=>272, // Ancho Máximo de la tabla
						 'xPos'=>445, // Orientación horizontal de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('1'=>array('justification'=>'left','width'=>136),
									   '2'=>array('justification'=>'left','width'=>136))); // Justificación y ancho de la columna

		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);

		$la_data[1]=array('1'=>'<b>Amortizado:</b> '.$li_amototval,'2'=>'<b>Resta:</b> '.$li_amoresval);
		$la_columnas=array('1'=>'','2'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>2, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>272, // Ancho de la tabla
						 'maxWidth'=>272, // Ancho Máximo de la tabla
						 'xPos'=>445, // Orientación horizontal de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('1'=>array('justification'=>'left','width'=>136),
									   '2'=>array('justification'=>'left','width'=>136))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);

		$ls_obsamoval = substr($ls_obsamoval.str_repeat(" ",180),0,180);
		
		$la_data[1]=array('1'=>'<b>Observación: </b>'.$ls_obsamoval);
		$la_columnas=array('1'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 12,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'shadeCol2'=>array((249/255),(249/255),(249/255)), // Color de la sombra
						 'width'=>272, // Ancho de la tabla
						 'maxWidth'=>272, // Ancho Máximo de la tabla
						 'xPos'=>445, // Orientación horizontal de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('1'=>array('justification'=>'left','width'=>272))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);

	}// end uf_print_detalle_anticipo
	//-----------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_print_detalle_cuentas($la_data,$io_pdf)
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_detalle_cuentas
		//		   Access: private 
		//	    Arguments: la_data // arreglo de información
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime el detalle por concepto
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 27/04/2006 
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$io_pdf->ezSetDy(-5);
		$la_columnas=array('estructura'=>'<b>Programática</b>',
						   'denominacion'=>'<b>Denominación</b>',
						   'cuenta'=>'<b>Cuenta</b>',
						   'monto'=>'<b>Monto</b>');
		$la_config=array('showHeadings'=>1, // Mostrar encabezados
						 'fontSize' => 8, // Tamaño de Letras
						 'titleFontSize' => 7,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>560, // Ancho de la tabla
						 'maxWidth'=>560, // Ancho Máximo de la tabla
						 'xOrientation'=>'center', // Orientación de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('estructura'=>array('justification'=>'center','width'=>75), // Justificación y ancho de la columna
						 			   'denominacion'=>array('justification'=>'left','width'=>340), // Justificación y ancho de la columna
						 			   'cuenta'=>array('justification'=>'center','width'=>52), // Justificación y ancho de la columna
						 			   'monto'=>array('justification'=>'right','width'=>83))); // Justificación y ancho de la columna
						 			   
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
	}// end function uf_print_detalle_cuentas
	//-----------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_print_detalle_cargos($la_data,$li_totmtocta,$li_totalgen,$io_pdf)
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_detalle_cargos
		//		   Access: private 
		//	    Arguments: la_data // arreglo de información
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime el detalle por concepto
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 27/04/2006 
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//		$io_pdf->ezSetDy(-15);
		$la_columnas=array('estructura'=>'<b>Prográmatica</b>',
						   'denominacion'=>'<b>Denominación</b>',
						   'cuenta'=>'<b>Cuenta</b>',
						   'monto'=>'<b>Monto</b>');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 8, // Tamaño de Letras
						 'titleFontSize' => 7,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>560, // Ancho de la tabla
						 'maxWidth'=>560, // Ancho Máximo de la tabla
						 'xOrientation'=>'center', // Orientación de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('estructura'=>array('justification'=>'center','width'=>75), // Justificación y ancho de la columna
						 			   'denominacion'=>array('justification'=>'left','width'=>340), // Justificación y ancho de la columna
						 			   'cuenta'=>array('justification'=>'center','width'=>52), // Justificación y ancho de la columna
						 			   'monto'=>array('justification'=>'right','width'=>83))); // Justificación y ancho de la columna
						 			   
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);
		
		$la_data[1]=array('codval'=>'<b>Total Valuación  </b>',
						   'montotval'=>$li_totmtocta);
		$la_columnas=array('codval'=>'<b></b>',
						   'montotval'=>'<b></b>');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 9,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>560, // Ancho de la tabla
						 'maxWidth'=>560, // Ancho Máximo de la tabla
						 'xPos'=>489.5, // Orientación horizontal de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('codval'=>array('justification'=>'right','width'=>100), // Justificación y ancho de la columna
						 			   'montotval'=>array('justification'=>'right','width'=>83))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		unset($la_data);
		unset($la_columnas);
		unset($la_config);
		
		$la_data[1]=array('codval'=>'<b>Total General</b>',
						   'montotval'=>$li_totalgen);
		$la_columnas=array('codval'=>'<b></b>',
						   'montotval'=>'<b></b>');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 9,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>560, // Ancho de la tabla
						 'maxWidth'=>560, // Ancho Máximo de la tabla
						 'xPos'=>489.5, // Orientación horizontal de la tabla
				       'outerLineThickness'=>0.5,
						 'innerLineThickness' =>0.5,
						 'cols'=>array('codval'=>array('justification'=>'right','width'=>100), // Justificación y ancho de la columna
						 			   'montotval'=>array('justification'=>'right','width'=>83))); // Justificación y ancho de la columna
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		
	}// end function uf_print_detalle_cargos
	//-----------------------------------------------------------------------------------------------------------------------------------


	//-----------------------------------------------------  Instancia de las clases  ------------------------------------------------
	require_once("../../shared/ezpdf/class.ezpdf.php");
	require_once("../../shared/class_folder/class_funciones.php");
	$io_funciones=new class_funciones();				
	require_once("../class_folder/class_funciones_sob.php");
	$io_fun_sob=new class_funciones_sob();
	$ls_estmodest=$_SESSION["la_empresa"]["estmodest"];
	if($ls_estmodest==1)
	{
		$ls_titcuentas="Estructura Presupuestaria";
	}
	else
	{
		$ls_titcuentas="Estructura Programatica";
	}
	//--------------------------------------------------  Parámetros para Filtar el Reporte  -----------------------------------------
	 $ls_coddes=$io_fun_sob->uf_obtenervalor_get("codcon","");
	 $ls_codhas=$io_fun_sob->uf_obtenervalor_get("codcon","");

	 $ls_codval=$io_fun_sob->uf_obtenervalor_get("codval","");

	 $ls_fecregdes="";
	 $ls_fecreghas="";
	 $ls_codorgeje="";

	//--------------------------------------------------------------------------------------------------------------------------------
	require_once("sigesp_sob_class_report.php");
	$io_report=new sigesp_sob_class_report();
	//Instancio a la clase de conversión de numeros a letras.
	include("../../shared/class_folder/class_numero_a_letra.php");
	$numalet= new class_numero_a_letra();
	//imprime numero con los valore por defecto
	//cambia a minusculas
	$numalet->setMayusculas(1);
	//cambia a femenino
	$numalet->setGenero(1);
	//cambia moneda
	$numalet->setMoneda("Bolivares");
	$ls_moneda="EN Bs.";
	//cambia prefijo
	$numalet->setPrefijo("***");
	//cambia sufijo
	 $numalet->setSufijo("***");
	//----------------------------------------------------  Parámetros del encabezado  -----------------------------------------------
	 $ls_titulo='<b>INFORMACION DE LA OBRA</b>';
	//--------------------------------------------------------------------------------------------------------------------------------
	$lb_valido=uf_insert_seguridad($ls_titulo); // Seguridad de Reporte
	if($lb_valido)
	{

		$lb_valido=$io_report->uf_select_listadoobras($ls_coddes,$ls_codhas,$ls_fecregdes,$ls_fecreghas,$ls_codorgeje); // Cargar el DS con los datos del reporte
		if($lb_valido==false) // Existe algún error ó no hay registros
		{
			print("<script language=JavaScript>");
			print(" alert('No hay nada que Reportar');"); 
			print(" close();"); 
			print("</script>");
		}
		else  // Imprimimos el reporte
		{
			error_reporting(E_ALL);
			set_time_limit(1800); 
			$io_pdf=new Cezpdf('LETTER','portrait'); // Instancia de la clase PDF
			$io_pdf->selectFont('../../shared/ezpdf/fonts/Helvetica.afm'); // Seleccionamos el tipo de letra
			$io_pdf->ezSetCmMargins(5,2,2,2); // Configuración de los margenes en centímetros
			$io_pdf->ezStartPageNumbers(570,47,8,'','',1); // Insertar el número de página
			uf_print_encabezado_pagina($ls_titulo,$io_pdf);
			while(!$io_report->rs_data->EOF)
			{			
				$ls_codobr=$io_report->rs_data->fields["codobr"];
				$ls_desobr=$io_report->rs_data->fields["desobr"];
				$li_monto=$io_report->rs_data->fields["monto"];
				$ls_despai=$io_report->rs_data->fields["despai"];
				$ls_desest=$io_report->rs_data->fields["desest"];
				$ls_desmun=$io_report->rs_data->fields["desmun"];
				$ls_despar=$io_report->rs_data->fields["despar"];
				$ls_descom=$io_report->rs_data->fields["descom"];
				
				$li_anticipos=$io_report->rs_data->fields["anticipo"];
				
				$li_contrato=$io_report->rs_data->fields["contrato"];
				$li_valuaciones=$io_report->rs_data->fields["valuacion"];

				$li_amortizado=$io_report->rs_data->fields["amortizado"];
				
				$ls_feciniobr=$io_funciones->uf_convertirfecmostrar($io_report->rs_data->fields["feciniobr"]);
				$ls_fecfinobr=$io_funciones->uf_convertirfecmostrar($io_report->rs_data->fields["fecfinobr"]);
				$li_porcontratar=$li_monto-$li_contrato;  //REVISAR FORMULA
				$li_porcobrar=$li_monto-$li_valuaciones;  //REVISAR FORMULA
				$li_porejecutar=$li_monto-$li_valuaciones;  //REVISAR FORMULA

				$li_porvaluar= $li_anticipos - $li_amortizado;  //REVISAR FORMULA
				
				$li_monto=number_format($li_monto,2,",",".");
				$li_anticipos=number_format($li_anticipos,2,",",".");
				$li_valuaciones=number_format($li_valuaciones,2,",",".");
				$li_porcobrar=number_format($li_porcobrar,2,",",".");
				$li_porejecutar=number_format($li_porejecutar,2,",",".");
				$li_porvaluar=number_format($li_porvaluar,2,",",".");
				$li_porcontratar=number_format($li_porcontratar,2,",",".");
				$li_contrato=number_format($li_contrato,2,",",".");
				$ls_ubicacion=$ls_despai." - ".$ls_desest." - ".$ls_desmun." - ".$ls_despar." - ".$ls_descom;
				
				uf_print_cabecera($ls_codobr,$ls_desobr,$li_monto,$ls_ubicacion,$ls_feciniobr,$ls_fecfinobr,$li_porcobrar,$li_anticipos,$li_valuaciones,$li_porejecutar,$li_porvaluar,$li_porcontratar,$li_contrato,$io_pdf);
				uf_print_titulocontrato($io_pdf);


				$lb_valido=$io_report->uf_select_contratos_obras($ls_codobr); 
				$li_s=0;
				$li_totalcontrato=0;

				while(!$io_report->rs_contratos->EOF)
				{
					$li_s++;
					$ls_codcon=$io_report->rs_contratos->fields["codcon"];
					$ls_nompro=$io_report->rs_contratos->fields["nompro"];
					$ls_codasi=$io_report->rs_contratos->fields["codasi"];
					$ls_codpro=$io_report->rs_contratos->fields["cod_pro"];
					$ls_feccon=$io_funciones->uf_convertirfecmostrar($io_report->rs_contratos->fields["feccon"]);
					$ls_fecinicon=$io_funciones->uf_convertirfecmostrar($io_report->rs_contratos->fields["fecinicon"]);
					$ls_fecfincon=$io_funciones->uf_convertirfecmostrar($io_report->rs_contratos->fields["fecfincon"]);

					$ls_montocontrato=$io_report->rs_contratos->fields["monto"];
					
					$ls_anticipo=$io_report->rs_contratos->fields["anticipo"];
					$li_amototval=$io_report->rs_contratos->fields["amototval"];
	
					$li_amoresval=$ls_anticipo - $li_amototval;
					
					$li_montotval=$io_report->rs_contratos->fields["montotval"];
					
					$li_porejecutar=$ls_montocontrato-$li_montotval;
					$li_totalcontrato=$li_totalcontrato+$ls_montocontrato;
					$ls_montocontrato=number_format($ls_montocontrato,2,",",".");
					$ls_anticipo=number_format($ls_anticipo,2,",",".");
					$li_amototval=number_format($li_amototval,2,",",".");
					$li_amoresval=number_format($li_amoresval,2,",",".");
					$li_porejecutar=number_format($li_porejecutar,2,",",".");
					$li_montotval=number_format($li_montotval,2,",",".");

					uf_print_contrato($ls_codcon,$ls_nompro,$ls_feccon,$ls_montocontrato,$ls_fecinicon,$ls_fecfincon,$ls_codasi,$ls_codpro,$ls_anticipo,
									  $li_amototval,$li_amoresval,$li_porejecutar,$li_montotval,$io_pdf);

					$lb_valido=$io_report->uf_select_valuacion($ls_codcon,$ls_codval); 

					if(!$io_report->rs_valuaciones->EOF)
					{
						$ls_codval=$io_report->rs_valuaciones->fields["codval"];
						$ls_fecval=$io_funciones->uf_convertirfecmostrar($io_report->rs_valuaciones->fields["fecha"]);
						$ls_fecinival=$io_funciones->uf_convertirfecmostrar($io_report->rs_valuaciones->fields["fecinival"]);
						$ls_fecfinval=$io_funciones->uf_convertirfecmostrar($io_report->rs_valuaciones->fields["fecfinval"]);						
						$ls_obsval=$io_report->rs_valuaciones->fields["obsval"];						
						$ls_numrecdoc=$io_report->rs_valuaciones->fields["numrecdoc"];
						$ls_numref=$io_report->rs_valuaciones->fields["numref"];

						$li_poramo=$io_report->rs_valuaciones->fields["poramo"];
						$li_poramo=number_format($li_poramo,2,",",".");						

						$li_amoval=$io_report->rs_valuaciones->fields["amoval"];
						$li_amortizar = $li_amoval;						
						$li_amoval=number_format($li_amoval,2,",",".");						

						$li_amototval=$io_report->rs_valuaciones->fields["amototval"]-$io_report->rs_valuaciones->fields["amoval"];
						$li_amototval=number_format($li_amototval,2,",",".");						

						$li_amoresval=$io_report->rs_valuaciones->fields["amoresval"];
						$li_amoresval=number_format($li_amoresval,2,",",".");						
						$ls_obsamoval=$io_report->rs_valuaciones->fields["obsamoval"];
												
						uf_print_detalle_valuacion($ls_codval,$ls_fecval,$ls_fecinival,$ls_fecfinval,$ls_obsval,$ls_numrecdoc,$ls_numref,$io_pdf);
						uf_print_detalle_anticipo($li_anticipos,$li_poramo,$li_amoval,$ls_obsamoval,$li_amototval,$li_amoresval,$io_pdf);
						
						$lb_valido=$io_report->uf_select_valuacion_cuentas($ls_codcon,$ls_codval); 

						$li_x=0;
						$li_totmtocta=0;						
						while(!$io_report->rs_valuaciones->EOF)
						{
							$li_x++;							
							$ls_codestpro1=$io_report->rs_valuaciones->fields["codestpro1"];
							$ls_codestpro2=$io_report->rs_valuaciones->fields["codestpro2"];
							$ls_codestpro3=$io_report->rs_valuaciones->fields["codestpro3"];
							$ls_codestpro4=$io_report->rs_valuaciones->fields["codestpro4"];
							$ls_codestpro5=$io_report->rs_valuaciones->fields["codestpro5"];
							$ls_estcla    =$io_report->rs_valuaciones->fields["estcla"];
							$ls_denominacion=$io_report->rs_valuaciones->fields["denominacion"];

							$ls_codpro=$ls_codestpro1.$ls_codestpro2.$ls_codestpro3.$ls_codestpro4.$ls_codestpro5;
							$arrResultado="";
							$as_programatica="";
							$arrResultado=$io_fun_sob->uf_formatoprogramatica($ls_codpro,$as_programatica);
							$as_programatica=$arrResultado["as_programatica"];


							$ls_programatica=$as_programatica."-".$ls_estcla;							
							
							$ls_spgcuenta=$io_report->rs_valuaciones->fields["spg_cuenta"];
							$li_monto=$io_report->rs_valuaciones->fields["monto"];
							$li_totmtocta = $li_totmtocta + $li_monto;
							$li_monto=number_format($li_monto,2,",",".");							
							
							$la_data[$li_x]=array('estructura'=>$ls_programatica,'denominacion'=>$ls_denominacion,'cuenta'=>$ls_spgcuenta,'monto'=>$li_monto);	
						
						 	$io_report->rs_valuaciones->MoveNext(); 
						}
						if($li_x>0)
						{
							uf_print_detalle_cuentas($la_data,$io_pdf);
							unset($la_data);
						}

						$lb_valido=$io_report->uf_select_valuacion_cargos($ls_codcon,$ls_codval); 

						$li_x=0;
						while(!$io_report->rs_valuaciones->EOF)
						{
							$li_x++;							
							$ls_codestpro1=$io_report->rs_valuaciones->fields["codestpro1"];
							$ls_codestpro2=$io_report->rs_valuaciones->fields["codestpro2"];
							$ls_codestpro3=$io_report->rs_valuaciones->fields["codestpro3"];
							$ls_codestpro4=$io_report->rs_valuaciones->fields["codestpro4"];
							$ls_codestpro5=$io_report->rs_valuaciones->fields["codestpro5"];
							$ls_estcla    =$io_report->rs_valuaciones->fields["estcla"];
							$ls_denominacion=$io_report->rs_valuaciones->fields["dencar"];

							$ls_codpro=$ls_codestpro1.$ls_codestpro2.$ls_codestpro3.$ls_codestpro4.$ls_codestpro5;
							$arrResultado="";
							$as_programatica="";
							$arrResultado=$io_fun_sob->uf_formatoprogramatica($ls_codpro,$as_programatica);
					
							$as_programatica=$arrResultado["as_programatica"];
							
							$ls_programatica=$as_programatica."-".$ls_estcla;							
							
							$ls_spgcuenta=$io_report->rs_valuaciones->fields["spg_cuenta"];
							$li_monto=$io_report->rs_valuaciones->fields["monto"];
							$li_totmtocta = $li_totmtocta + $li_monto;
							$li_monto=number_format($li_monto,2,",",".");							
							
							$la_data[$li_x]=array('estructura'=>$ls_programatica,'denominacion'=>$ls_denominacion,'cuenta'=>$ls_spgcuenta,'monto'=>$li_monto);	
						
						 	$io_report->rs_valuaciones->MoveNext(); 
						}
						if($li_x>0)
						{
							$li_totalgen = $li_totmtocta - $li_amortizar;
							$li_totalgen=number_format($li_totalgen,2,",",".");
							
							$li_totmtocta=number_format($li_totmtocta,2,",",".");
							
							uf_print_detalle_cargos($la_data, $li_totmtocta, $li_totalgen,$io_pdf);
							unset($la_data);
						}

					}


					$io_report->rs_contratos->MoveNext();

				}

				unset($la_data);
				$io_report->rs_data->MoveNext();
				if(!$io_report->rs_data->EOF)
				$io_pdf->ezNewPage();
			}
		}
		if($lb_valido) // Si no ocurrio ningún error
		{
			$io_pdf->ezStopPageNumbers(1,1); // Detenemos la impresión de los números de página
			$io_pdf->ezStream(); // Mostramos el reporte
		}
		else // Si hubo algún error
		{
			print("<script language=JavaScript>");
			print(" alert('Ocurrio un error al generar el reporte. Intente de Nuevo');"); 
			print(" close();");
			print("</script>");		
		}
		
	}

?>
