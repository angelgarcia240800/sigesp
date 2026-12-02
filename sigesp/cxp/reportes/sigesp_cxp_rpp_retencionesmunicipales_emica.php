<?php
	//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
	//    REPORTE: Retencion Municipales
	//  ORGANISMO: Ninguno en particular
	//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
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
		// Fecha Creación: 15/07/2007
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		global $io_fun_cxp;
		
		$ls_descripcion="Generó el Reporte ".$as_titulo;
		$lb_valido=$io_fun_cxp->uf_load_seguridad_reporte("CXP","sigesp_cxp_r_retencionesmunicipales.php",$ls_descripcion);
		return $lb_valido;
	}
	//-----------------------------------------------------------------------------------------------------------------------------------

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_encabezado_pagina($as_titulo,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezadopagina
		//		   Access: private 
		//	    Arguments: as_titulo // Título del Reporte
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 04/07/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		
		$io_encabezado=$io_pdf->openObject();
		$io_pdf->saveState();
		$io_pdf->setStrokeColor(0,0,0);
		//$io_pdf->setLineStyle(0.5,'round');

		$io_pdf->addJpegFromFile('../../shared/imagebank/'.$_SESSION["ls_logo"],25,750,$_SESSION["ls_width"],$_SESSION["ls_height"]); // Agregar Logo
		$io_pdf->addJpegFromFile('../../shared/imagebank/'.$_SESSION["ls_logo"],25,354,$_SESSION["ls_width"],$_SESSION["ls_height"]); // Agregar Logo
		

   	
		$li_tm=$io_pdf->getTextWidth(10,$as_titulo);
		$tm=306-($li_tm/2);
		$io_pdf->addText($tm,740,11,$as_titulo); // Agregar el título
		$io_pdf->addText($tm,344,11,$as_titulo); // Agregar el título
			
			
		$li_tm=$io_pdf->getTextWidth(9,"ARTICULO 114 ORDENANZA SOBRE ACTIVIDADES ECONOMICAS");

		$tm=306-($li_tm/2);
		$io_pdf->addText(185,726,9,"ARTICULO 114 ORDENANZA SOBRE ACTIVIDADES ECONOMICAS"); // Agregar el título
		$io_pdf->addText(185,330,9,"ARTICULO 114 ORDENANZA SOBRE ACTIVIDADES ECONOMICAS"); // Agregar el título

//		$io_pdf->addText(712,560,8,date("d/m/Y")); // Agregar la Fecha
//		$io_pdf->addText(718,553,7,date("h:i a")); // Agregar la Hora
   $io_pdf->addText(540,770,8,$_SESSION["ls_database"]); // Agregar la Base de datos
		
	  // $io_pdf->addText(540,760,8,date("d/m/Y")); // Agregar la Fecha
		//$io_pdf->addText(540,750,7,date("h:i a")); // Agregar la Hora			
		
		$io_pdf->line(1,396,612,396);

		$io_pdf->restoreState();
		$io_pdf->closeObject();
		$io_pdf->addObject($io_encabezado,'all');
	}// end function uf_print_encabezadopagina
	//--------------------------------------------------------------------------------------------------------------------------------

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_cabecera($as_numcon,$ad_fecrep,$as_agenteret,$as_rifagenteret,$as_perfiscal,$as_licagenteret,$as_diragenteret,
							   $as_nomsujret,$as_rif,$as_numlic,$ai_estcmpret,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezadopagina
		//		   Access: private 
		//	    Arguments: as_numcon // Número de Comprobante
		//	    		   ad_fecrep // Fecha del comprobante
		//	    		   as_agenteret // agente de Retención
		//	    		   as_rifagenteret // Rif del Agente de Retención
		//	    		   as_perfiscal // Período Fiscal
		//	    		   as_licagenteret // Número de licencia de agente de retención
		//	    		   as_diragenteret // Dirección del agente de retención
		//	    		   as_nomsujret // Nombre del sujeto retenido
		//	    		   as_rif // Rif del sujeto retenido
		//	    		   as_numlic // Número de Licencia del sujeto retenido
		//	    		   ai_estcmpret // Estatus del comprobante
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 17/07/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$io_pdf->setStrokeColor(0,0,0);
		$io_pdf->setLineStyle(0.5,'round');
		
	
		if($ai_estcmpret==2)
		{
		  
		   $io_pdf->Rectangle(45,495,180,30);		
			$io_pdf->addText(90,505,15,"<b> ANULADO </b>"); 
		}	
		$io_pdf->ezSetDy(-25);
		$io_pdf->Rectangle(25,702,310,20);	
		$io_pdf->addText(28,714,7,"Nombre o razon social del Agente de Retencion"); // Agregar el titulo
		$io_pdf->addText(27,704,7,'<b>'.$as_agenteret.'</b>'); // Agregar el titulo								 

		$io_pdf->Rectangle(340,702,100,20);	
		$io_pdf->addText(345,714,7,"R.I.F. Agente de Retencion"); // Agregar el titulo
		$io_pdf->addText(345,704,8,'<b>'.$as_rifagenteret.'</b>'); // Agregar el tiulo									 

		$io_pdf->Rectangle(445,702,85,20);	
		$io_pdf->addText(450,714,7,"Nro Comprobante"); // Agregar el titulo
		$io_pdf->addText(450,704,8,'<b>'.$as_numcon.'</b>'); // Agregar el titulo								 

		$io_pdf->Rectangle(25,680,415,20);	
		$io_pdf->addText(27,693,7,"Direccion fiscal del agente de retencion"); // Agregar el titulo	
		$io_pdf->addText(27,684,8,'<b>'.$as_diragenteret.'</b>'); // Agregar el titulo		

		$io_pdf->Rectangle(445,680,85,20);	
		$io_pdf->addText(450,693,7,"Fecha de Emisión"); // Agregar el titulo
		$io_pdf->addText(450,684,8,"<b>".$ad_fecrep.'</b>'); // Agregar el titulo					
		
		$io_pdf->Rectangle(25,657,310,20);	
		$io_pdf->addText(27,670,7,"Nombre o razon social del Sujeto Retenido"); // Agregar el titulo
		$io_pdf->addText(27,660,8,'<b>'.$as_nomsujret.'</b>'); // Agregar el titulo								 

		$io_pdf->Rectangle(340,657,100,20);	
		$io_pdf->addText(345,670,7,"R.I.F. Sujeto Retenido"); // Agregar el titulo
		$io_pdf->addText(345,660,8,'<b>'.$as_rif.'</b>'); // Agregar el titulo									 

		$io_pdf->Rectangle(445,657,85,20);	
		$io_pdf->addText(450,670,7,"Periodo Fiscal"); // Agregar el titulo	
		$io_pdf->addText(450,660,8,'<b>'.$as_perfiscal.'</b>'); // Agregar el titulo									 

		$io_pdf->Rectangle(25,410,200,50);	
		$io_pdf->addText(27,452,8,"Firma y Sello del Agente de Retencion"); // Agregar el titulo	
		$io_pdf->addText(150,415,8,"Fecha"); // Agregar el titulo
		$io_pdf->addText(175,415,9,'<b>'.$ad_fecrep.'</b>'); // Agregar el titulo		
		$io_pdf->line(148,425,225,425);		
		$io_pdf->line(148,410,148,425);		 

		$io_pdf->Rectangle(385,410,200,50);	
		$io_pdf->addText(387,452,8,"Firma, Sello y Cedula del Contribuyente"); // Agregar el titulo	
		$io_pdf->addText(510,415,8,"Fecha"); // Agregar el titulo
		$io_pdf->line(508,425,584,425);		
		$io_pdf->line(508,410,508,425);

	}// end function uf_print_cabecera
	//--------------------------------------------------------------------------------------------------------------------------------			

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_cabecera2($as_numcon,$ad_fecrep,$as_agenteret,$as_rifagenteret,$as_perfiscal,$as_licagenteret,$as_diragenteret,
							   $as_nomsujret,$as_rif,$as_numlic,$ai_estcmpret,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezadopagina
		//		   Access: private 
		//	    Arguments: as_numcon // Número de Comprobante
		//	    		   ad_fecrep // Fecha del comprobante
		//	    		   as_agenteret // agente de Retención
		//	    		   as_rifagenteret // Rif del Agente de Retención
		//	    		   as_perfiscal // Período Fiscal
		//	    		   as_licagenteret // Número de licencia de agente de retención
		//	    		   as_diragenteret // Dirección del agente de retención
		//	    		   as_nomsujret // Nombre del sujeto retenido
		//	    		   as_rif // Rif del sujeto retenido
		//	    		   as_numlic // Número de Licencia del sujeto retenido
		//	    		   ai_estcmpret // Estatus del comprobante
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 17/07/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$io_pdf->setStrokeColor(0,0,0);
		$io_pdf->setLineStyle(0.5,'round');
		
		if($ai_estcmpret==2)
		{
		   $io_pdf->Rectangle(45,495,180,30);		
			$io_pdf->addText(90,505,15,"<b> ANULADO </b>"); 
		}	

		$io_pdf->Rectangle(25,300,310,20);	
		$io_pdf->addText(27,315,7,"Nombre o razon social del Agente de Retencion"); // Agregar el titulo
		$io_pdf->addText(27,305,7,'<b>'.$as_agenteret.'</b>'); // Agregar el titulo								 

		$io_pdf->Rectangle(340,300,100,20);	
		$io_pdf->addText(345,315,7,"R.I.F. Agente de Retencion"); // Agregar el titulo
		$io_pdf->addText(345,305,8,'<b>'.$as_rifagenteret.'</b>'); // Agregar el tiulo									 

		$io_pdf->Rectangle(445,300,85,20);	
		$io_pdf->addText(450,315,7,"Nro Comprobante"); // Agregar el titulo
		$io_pdf->addText(450,305,8,'<b>'.$as_numcon.'</b>'); // Agregar el titulo								 

		$io_pdf->Rectangle(25,275,415,20);	
		$io_pdf->addText(27,290,7,"Direccion fiscal del agente de retencion"); // Agregar el titulo	
		$io_pdf->addText(27,280,8,'<b>'.$as_diragenteret.'</b>'); // Agregar el titulo		8
		
		$io_pdf->Rectangle(445,275,85,20);	
		$io_pdf->addText(450,290,7,"Fecha de Emisión"); // Agregar el titulo
		$io_pdf->addText(450,280,8,"<b>".$ad_fecrep.'</b>'); // Agregar el titulo					
		
		$io_pdf->Rectangle(25,253,310,20);	
		$io_pdf->addText(27,266,7,"Nombre o razon social del Sujeto Retenido"); // Agregar el titulo
		$io_pdf->addText(27,256,8,'<b>'.$as_nomsujret.'</b>'); // Agregar el titulo								 

		$io_pdf->Rectangle(340,253,100,20);	
		$io_pdf->addText(345,266,7,"R.I.F. Sujeto Retenido"); // Agregar el titulo
		$io_pdf->addText(345,256,8,'<b>'.$as_rif.'</b>'); // Agregar el titulo									 

		$io_pdf->Rectangle(445,253,85,20);	
		$io_pdf->addText(450,266,7,"Periodo Fiscal"); // Agregar el titulo	
		$io_pdf->addText(450,256,8,'<b>'.$as_perfiscal.'</b>'); // Agregar el titulo									 

		$io_pdf->Rectangle(25,14,200,50);	
		$io_pdf->addText(27,56,8,"Firma y Sello del Agente de Retencion"); // Agregar el titulo	
		$io_pdf->addText(150,19,8,"Fecha"); // Agregar el titulo
		$io_pdf->addText(175,19,9,'<b>'.$ad_fecrep.'</b>'); // Agregar el titulo		
		$io_pdf->line(148,29,225,29);		
		$io_pdf->line(148,14,148,29);		 

		$io_pdf->Rectangle(385,14,200,50);	
		$io_pdf->addText(387,56,8,"Firma, Sello y Cedula del Contribuyente"); // Agregar el titulo	
		$io_pdf->addText(510,19,8,"Fecha"); // Agregar el titulo
		$io_pdf->line(508,29,584,29);		
		$io_pdf->line(508,14,508,29);

	}// end function uf_print_cabecera
	//--------------------------------------------------------------------------------------------------------------------------------			
			
	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_detalle($la_data,$ai_totbasimp,$ai_totmonimp,$as_rifagenteret,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezadopagina
		//		   Access: private 
		//	    Arguments: la_data // Arreglo de datos a imprimir
		//	    		   ai_totbasimp // Total de la base imponible
		//	    		   ai_totmonimp // Total monto imponible
		//	    		   as_rifagenteret // Rif del Agente de Retención
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 14/07/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

		$io_pdf->saveState();
		$io_pdf->ezSetDy(-84,'makeSpace');
			
		$la_data1[1]=array('numero'=>'Nº',
						  'numsop'=>'Nº Orden de Pago',
						  'fecfac'=>'Fecha Factura',
						  'numfac'=>'Numero de Factura',
  						  'numref'=>'Num. Ctrol de Factura',		
						  'baseimp'=>'Monto de la Operación',
						  'porimp'=>'Alícuota</b>',
						  'iva_ret'=>'Impuesto Retenido');
						  
		$la_columna=array('numero'=>'Nº',
						  'numsop'=>'Nº Orden de Pago',
						  'fecfac'=>'Fecha Factura',
						  'numfac'=>'Numero de Factura',
  						  'numref'=>'Num. Ctrol de Factura',		
						  'baseimp'=>'Monto de la Operación',
						  'porimp'=>'Alícuota',
						  'iva_ret'=>'Impuesto Retenido');
						  
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 7, // Tamaño de Letras
						 'titleFontSize' => 8,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'width'=>500, // Ancho de la tabla
						 'maxWidth'=>500, // Ancho Mínimo de la tabla
						 'xPos'=>297.5, // Orientación de la tabla
						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('numero'=>array('justification'=>'center','width'=>25), // Justificacion y ancho de la columna
									   'numsop'=>array('justification'=>'center','width'=>90),
						 			   'fecfac'=>array('justification'=>'center','width'=>60), // Justificacion y ancho de la columna
						 			   'numfac'=>array('justification'=>'center','width'=>70), // Justificacion y ancho de la columna
									   'numref'=>array('justification'=>'center','width'=>80), // Justificacion y ancho de la columna
						 			   'baseimp'=>array('justification'=>'center','width'=>80),
						 			   'porimp'=>array('justification'=>'center','width'=>50),
   						 			'iva_ret'=>array('justification'=>'center','width'=>80))); 
   						 			
		$io_pdf->ezTable($la_data1,$la_columna,'',$la_config);
		unset($la_data1);
		unset($la_columna);
		unset($la_config);
					  
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 8, // Tamaño de Letras
						 'titleFontSize' => 9,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>740, // Ancho de la tabla
						 'maxWidth'=>740, // Ancho Mínimo de la tabla
						 'xPos'=>297.5, // Orientación de la tabla
						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('numero'=>array('justification'=>'center','width'=>25), // Justificacion y ancho de la columna
									   'numsop'=>array('justification'=>'center','width'=>90),
						 			   'fecfac'=>array('justification'=>'center','width'=>60), // Justificacion y ancho de la columna
						 			   'numfac'=>array('justification'=>'center','width'=>70), // Justificacion y ancho de la columna
									   'numref'=>array('justification'=>'center','width'=>80), // Justificacion y ancho de la columna
						 			   'baseimp'=>array('justification'=>'right','width'=>80),
						 			   'porimp'=>array('justification'=>'right','width'=>50),
   						 			'iva_ret'=>array('justification'=>'right','width'=>80))); 
		$io_pdf->ezSetDy(-0.5);
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		unset($la_data1);
		unset($la_columna);
		unset($la_config);

		$la_data1[1]=array('total'=>'<b>Total</b>',		
						   'monto'=>'<b>'.$ai_totbasimp.'</b>',
						   'alicuota'=>'',
						   'imponible'=>'<b>'.$ai_totmonimp.'</b>');

		$la_columna=array('total'=>'<b>total</b>',		
						  'monto'=>'<b>monto</b>',	
						  'alicuota'=>'',	
						  'imponible'=>'<b>monto</b>');
						  
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 8, // Tamaño de Letras
						 'titleFontSize' => 9,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'width'=>360, // Ancho de la tabla
						 'maxWidth'=>360, // Ancho Mínimo de la tabla
						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'xPos'=>420, // Orientación de la tabla
						 'cols'=>array('total'=>array('justification'=>'center','width'=>80), // Justificacion y ancho de la columna
   						 			   'monto'=>array('justification'=>'right','width'=>80),
   						 			   'alicuota'=>array('justification'=>'right','width'=>50),
   						 			   'imponible'=>array('justification'=>'right','width'=>80))); 
   						 			   
		$io_pdf->ezSetDy(-0.5);
		$io_pdf->ezTable($la_data1,$la_columna,'',$la_config);
		$io_pdf->restoreState();
		unset($la_data1);
		unset($la_columna);
		unset($la_config);
	}// end function uf_print_detalle

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_detalle2($la_data,$ai_totbasimp,$ai_totmonimp,$as_rifagenteret,$io_pdf,$li_total)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezadopagina
		//		   Access: private 
		//	    Arguments: la_data // Arreglo de datos a imprimir
		//	    		   ai_totbasimp // Total de la base imponible
		//	    		   ai_totmonimp // Total monto imponible
		//	    		   as_rifagenteret // Rif del Agente de Retención
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 14/07/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

		$io_pdf->saveState();
		$io_pdf->ezSetDy(-356+($li_total-1)*13);
				
		$la_data1[1]=array('numero'=>'Nº',
						  'numsop'=>'Nº Orden de Pago',
						  'fecfac'=>'Fecha Factura',
						  'numfac'=>'Numero de Factura',
  						  'numref'=>'Num. Ctrol de Factura',		
						  'baseimp'=>'Monto de la Operación',
						  'porimp'=>'Alícuota',
						  'iva_ret'=>'Impuesto Retenido');
						  
		$la_columna=array('numero'=>'Nº',
						  'numsop'=>'Nº Orden de Pago',
						  'fecfac'=>'Fecha Factura',
						  'numfac'=>'Numero de Factura',
  						  'numref'=>'Num. Ctrol de Factura',		
						  'baseimp'=>'Monto de la Operación',
						  'porimp'=>'Alícuota',
						  'iva_ret'=>'Impuesto Retenido');
						  
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 7, // Tamaño de Letras
						 'titleFontSize' => 9,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'width'=>500, // Ancho de la tabla
						 'maxWidth'=>500, // Ancho Mínimo de la tabla
						 'xPos'=>297.5, // Orientación de la tabla
						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('numero'=>array('justification'=>'center','width'=>25), // Justificacion y ancho de la columna
									   'numsop'=>array('justification'=>'center','width'=>90),
						 			   'fecfac'=>array('justification'=>'center','width'=>60), // Justificacion y ancho de la columna
						 			   'numfac'=>array('justification'=>'center','width'=>70), // Justificacion y ancho de la columna
									   'numref'=>array('justification'=>'center','width'=>80), // Justificacion y ancho de la columna
						 			   'baseimp'=>array('justification'=>'center','width'=>80),
						 			   'porimp'=>array('justification'=>'center','width'=>50),
   						 			'iva_ret'=>array('justification'=>'center','width'=>80))); 
   						 			
		$io_pdf->ezTable($la_data1,$la_columna,'',$la_config);
		unset($la_data1);
		unset($la_columna);
		unset($la_config);
					  
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 8, // Tamaño de Letras
						 'titleFontSize' => 9,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>740, // Ancho de la tabla
						 'maxWidth'=>740, // Ancho Mínimo de la tabla
						 'xPos'=>297.5, // Orientación de la tabla
						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('numero'=>array('justification'=>'center','width'=>25), // Justificacion y ancho de la columna
									   'numsop'=>array('justification'=>'center','width'=>90),
						 			   'fecfac'=>array('justification'=>'center','width'=>60), // Justificacion y ancho de la columna
						 			   'numfac'=>array('justification'=>'center','width'=>70), // Justificacion y ancho de la columna
									   'numref'=>array('justification'=>'center','width'=>80), // Justificacion y ancho de la columna
						 			   'baseimp'=>array('justification'=>'right','width'=>80),
						 			   'porimp'=>array('justification'=>'right','width'=>50),
   						 			'iva_ret'=>array('justification'=>'right','width'=>80))); 

		$io_pdf->ezSetDy(-0.5);
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		unset($la_data1);
		unset($la_columna);
		unset($la_config);

		$la_data1[1]=array('total'=>'<b>Total</b>',		
						   'monto'=>'<b>'.$ai_totbasimp.'</b>',
						   'alicuota'=>'',
						   'imponible'=>'<b>'.$ai_totmonimp.'</b>');

		$la_columna=array('total'=>'<b>total</b>',		
						  'monto'=>'<b>monto</b>',	
						  'alicuota'=>'',	
						  'imponible'=>'<b>monto</b>');
						  
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 8, // Tamaño de Letras
						 'titleFontSize' => 9,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'width'=>360, // Ancho de la tabla
						 'maxWidth'=>360, // Ancho Mínimo de la tabla
						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'xPos'=>420, // Orientación de la tabla
						 'cols'=>array('total'=>array('justification'=>'center','width'=>80), // Justificacion y ancho de la columna
   						 			   'monto'=>array('justification'=>'right','width'=>80),
   						 			   'alicuota'=>array('justification'=>'right','width'=>50),
   						 			   'imponible'=>array('justification'=>'right','width'=>80))); 
   						 			   
		$io_pdf->ezSetDy(-0.5);
		$io_pdf->ezTable($la_data1,$la_columna,'',$la_config);
		$io_pdf->restoreState();
		unset($la_data1);
		unset($la_columna);
		unset($la_config);
	}// end function uf_print_detalle


	//-----------------------------------------------------  Instancia de las clases  ------------------------------------------------

	require_once("../../shared/ezpdf/class.ezpdf.php");
	require_once("sigesp_cxp_class_report.php");
	$io_report=new sigesp_cxp_class_report();
	require_once("../../shared/class_folder/class_funciones.php");
	$io_funciones=new class_funciones();				
	require_once("../class_folder/class_funciones_cxp.php");
	$io_fun_cxp=new class_funciones_cxp();
	$ls_tiporeporte=$io_fun_cxp->uf_obtenervalor_get("tiporeporte",0);
	global $ls_tiporeporte;
	if($ls_tiporeporte==1)
	{
		require_once("sigesp_cxp_class_reportbsf.php");
		$io_report=new sigesp_cxp_class_reportbsf();
	}
	//----------------------------------------------------  Parámetros del encabezado  -----------------------------------------------
	if($ls_tiporeporte==1)
	{
		$ls_titulo="<b>COMPROBANTE DE RETENCION DEL IMPUESTO MUNICIPAL Bs.F.</b>";
	}
	else
	{
		$ls_titulo="<b>COMPROBANTE DE RETENCION DEL IMPUESTO MUNICIPAL</b>";
	}
    $ls_agente=$_SESSION["la_empresa"]["nombre"];
	//--------------------------------------------------  Parámetros para Filtar el Reporte  -----------------------------------------
	$ls_comprobantes=$io_fun_cxp->uf_obtenervalor_get("comprobantes","");
	$ls_mes=$io_fun_cxp->uf_obtenervalor_get("mes","");
	$ls_anio=$io_fun_cxp->uf_obtenervalor_get("anio","");
	$ls_agenteret=$_SESSION["la_empresa"]["nombre"];
	$ls_rifagenteret=$_SESSION["la_empresa"]["rifemp"];
	$ls_diragenteret=$_SESSION["la_empresa"]["direccion"];
	$ls_licagenteret=$_SESSION["la_empresa"]["numlicemp"];
	//--------------------------------------------------------------------------------------------------------------------------------
	$lb_valido=uf_insert_seguridad($ls_titulo); // Seguridad de Reporte
	if($lb_valido)
	{
		$la_comprobantes=split('-',$ls_comprobantes);
		$la_datos=array_unique($la_comprobantes);
		$li_totrow=count($la_datos);
		sort($la_datos,SORT_STRING);
		if($li_totrow<=0)
		{
			print("<script language=JavaScript>");
			print(" alert('No hay nada que Reportar');"); 
			print(" close();");
			print("</script>");
		}
		else
		{
			error_reporting(E_ALL);
			set_time_limit(1800);
			$io_pdf = new Cezpdf("LETTER","portrait");
			$io_pdf->selectFont('../../shared/ezpdf/fonts/Helvetica.afm');
			//$io_pdf->ezSetCmMargins(4,4,3,3);
			//$io_pdf->ezSetCmMargins(7,1.5,3,3);

			$lb_valido=true;
			for ($li_z=0;($li_z<$li_totrow)&&($lb_valido);$li_z++)
			{
				uf_print_encabezado_pagina($ls_titulo,$io_pdf);
				$ls_numcom=$la_datos[$li_z];
				$lb_valido=$io_report->uf_retencionesmunicipales_proveedor($ls_numcom,$ls_mes,$ls_anio);
				if($lb_valido)
				{
					$li_total=$io_report->DS->getRowCount("numcom");
					for($li_i=1;$li_i<=$li_total;$li_i++)
					{
						$ls_numcon=$io_report->DS->data["numcom"][$li_i];		 								
						$ls_codret=$io_report->DS->data["codret"][$li_i];			   
						$ls_fecrep=$io_funciones->uf_convertirfecmostrar($io_report->DS->data["fecrep"][$li_i]);
						$ls_perfiscal=$io_report->DS->data["perfiscal"][$li_i];						
						$ls_codsujret=$io_report->DS->data["codsujret"][$li_i];			     
						$ls_nomsujret=$io_report->DS->data["nomsujret"][$li_i];	
						$ls_rif=$io_report->DS->data["rif"][$li_i];	
						$ls_dirsujret=$io_report->DS->data["dirsujret"][$li_i];		
						$li_estcmpret=$io_report->DS->data["estcmpret"][$li_i];	
						$ls_numlic=$io_report->DS->data["numlic"][$li_i];									
					}											
					uf_print_cabecera($ls_numcon,$ls_fecrep,$ls_agenteret,$ls_rifagenteret,$ls_perfiscal,$ls_licagenteret,
									  $ls_diragenteret,$ls_nomsujret,$ls_rif,$ls_numlic,$li_estcmpret,$io_pdf);

					uf_print_cabecera2($ls_numcon,$ls_fecrep,$ls_agenteret,$ls_rifagenteret,$ls_perfiscal,$ls_licagenteret,
									  $ls_diragenteret,$ls_nomsujret,$ls_rif,$ls_numlic,$li_estcmpret,$io_pdf);
									  
					$lb_valido=$io_report->uf_retencionesmunicipales_detalles($ls_numcom);
					if($lb_valido)
					{
						$li_totalbaseimp=0;
						$li_totalmontoimp=0;
						$li_total=$io_report->ds_detalle->getRowCount("numfac");			   
						for($li_i=1;$li_i<=$li_total;$li_i++)
						{
							$ls_numsop=$io_report->ds_detalle->data["numsop"][$li_i];					
							$ld_fecfac=$io_funciones->uf_convertirfecmostrar($io_report->ds_detalle->data["fecfac"][$li_i]);	
							$ls_numfac=$io_report->ds_detalle->data["numfac"][$li_i];	
							$ls_numref=$io_report->ds_detalle->data["numcon"][$li_i];	              
							$li_baseimp=$io_report->ds_detalle->data["basimp"][$li_i];	
							$li_porimp=$io_report->ds_detalle->data["porimp"][$li_i];	
							$li_totimp=$io_report->ds_detalle->data["iva_ret"][$li_i];	

							$li_totalbaseimp=$li_totalbaseimp + $li_baseimp ;	
							$li_totalmontoimp=$li_totalmontoimp + $li_totimp;	
							$li_baseimp=number_format($li_baseimp,2,",",".");			
							$li_porimp=number_format($li_porimp,1,",",".");			
							$li_totimp=number_format($li_totimp,2,",",".");							
							$la_data[$li_i]=array('numero'=>$li_i,'numsop'=>$ls_numsop, 'fecfac'=>$ld_fecfac,'numfac'=>$ls_numfac,
												  'numref'=>$ls_numref,'baseimp'=>$li_baseimp,'porimp'=>$li_porimp,'iva_ret'=>$li_totimp);														

						  }																		 																						  
  						  $li_totalbaseimp= number_format($li_totalbaseimp,2,",","."); 
  						  $li_totalmontoimp= number_format($li_totalmontoimp,2,",","."); 

						  uf_print_detalle($la_data,$li_totalbaseimp,$li_totalmontoimp,$ls_rifagenteret,$io_pdf); 
						  uf_print_detalle2($la_data,$li_totalbaseimp,$li_totalmontoimp,$ls_rifagenteret,$io_pdf,$li_total); 
						  						 						  
						  unset($la_data);							 
					}
				}
				$io_report->DS->reset_ds();
				if($li_z<($li_totrow-1))
				{
					$io_pdf->ezNewPage(); 					  
				}		

			}
			if($lb_valido) // Si no ocurrio ningún error
			{
				$io_pdf->ezStopPageNumbers(1,1); // Detenemos la impresión de los números de página
				$io_pdf->ezStream(); // Mostramos el reporte
			}
			else  // Si hubo algún error
			{
				print("<script language=JavaScript>");
				print(" alert('Ocurrio un error al generar el reporte. Intente de Nuevo');"); 
				//print(" close();");
				print("</script>");		
			}
			unset($io_pdf);
		}
	}
	unset($io_report);
	unset($io_funciones);
	unset($io_fun_cxp);
?> 