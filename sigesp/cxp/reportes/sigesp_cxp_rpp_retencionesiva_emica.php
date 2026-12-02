<?php
	//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
	//    REPORTE: Retencion de IVA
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
		// Fecha Creación: 14/07/2007
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		global $io_fun_cxp;
		
		$ls_descripcion="Generó el Reporte ".$as_titulo;
		$lb_valido=$io_fun_cxp->uf_load_seguridad_reporte("CXP","sigesp_cxp_r_retencionesiva.php",$ls_descripcion);
		return $lb_valido;
	}// end function uf_insert_seguridad
	//-----------------------------------------------------------------------------------------------------------------------------------

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_encabezadopagina($as_titulo,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezadopagina
		//		   Access: private 
		//	    Arguments: as_titulo // Título del Reporte
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 14/07/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$io_encabezado=$io_pdf->openObject();
		$io_pdf->saveState();

		$io_pdf->line(1,396,612,396);
		$io_pdf->addJpegFromFile('../../shared/imagebank/'.$_SESSION["ls_logo"],25,750,$_SESSION["ls_width"],$_SESSION["ls_height"]); // Agregar Logo
		$io_pdf->addJpegFromFile('../../shared/imagebank/'.$_SESSION["ls_logo"],25,354,$_SESSION["ls_width"],$_SESSION["ls_height"]); // Agregar Logo

$io_pdf->addText(540,770,8,$_SESSION["ls_database"]); // Agregar la Base de datos
		
	  // $io_pdf->addText(540,760,8,date("d/m/Y")); // Agregar la Fecha
		//$io_pdf->addText(540,750,7,date("h:i a")); // Agregar la Hora		
		$io_pdf->setStrokeColor(0,0,0);
		$io_pdf->addText(100,740,9,"<b>".$as_titulo."</b>"); // Agregar el t�ulo				
		$io_pdf->addText(100,344,9,"<b>".$as_titulo."</b>"); // Agregar el t�ulo				

		$io_pdf->restoreState();
		$io_pdf->closeObject();
		$io_pdf->addObject($io_encabezado,'all');
	}// end function uf_print_encabezadopagina
	//--------------------------------------------------------------------------------------------------------------------------------	

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_cabecera($as_agenteret,$as_rifagenteret,$as_perfiscal,$as_codsujret,$as_nomsujret,$as_rif,$as_diragenteret,
					           $as_numcon,$ad_fecrep,$ai_estcmpret,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezadopagina
		//		   Access: private 
		//	    Arguments: as_agenteret // Nombre del Agente de retención
		//	    		   as_rifagenteret // Rif del Agente de retención
		//	    		   as_perfiscal // Período fiscal
		//	    		   as_codsujret // Código del Sujeto a retención
		//	    		   as_nomsujret // Nombre del Sujeto a retención
		//	    		   as_diragenteret // Dirección del agente de retención
		//	    		   as_numcon // Número de Comprobante
		//	    		   ad_fecrep // Fecha del comprobante
		//	    		   ai_estcmpret // estatus del comprobante
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 14/07/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$io_pdf->setStrokeColor(0,0,0);
		$io_pdf->setLineStyle(0.5,'round');
		
		
		if($ai_estcmpret==2)
		{
			
		/**   $io_pdf->Rectangle(45,480,180,30);		
			$io_pdf->addText(90,490,15,"<b> ANULADO </b>"); 
		
**/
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
	function uf_print_cabecera2($as_agenteret,$as_rifagenteret,$as_perfiscal,$as_codsujret,$as_nomsujret,$as_rif,$as_diragenteret,
					           $as_numcon,$ad_fecrep,$ai_estcmpret,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezadopagina
		//		   Access: private 
		//	    Arguments: as_agenteret // Nombre del Agente de retención
		//	    		   as_rifagenteret // Rif del Agente de retención
		//	    		   as_perfiscal // Período fiscal
		//	    		   as_codsujret // Código del Sujeto a retención
		//	    		   as_nomsujret // Nombre del Sujeto a retención
		//	    		   as_diragenteret // Dirección del agente de retención
		//	    		   as_numcon // Número de Comprobante
		//	    		   ad_fecrep // Fecha del comprobante
		//	    		   ai_estcmpret // estatus del comprobante
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 14/07/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$io_pdf->setStrokeColor(0,0,0);
		$io_pdf->setLineStyle(0.5,'round');
		
		if($ai_estcmpret==2)
		{
		 /**  $io_pdf->Rectangle(45,80,180,30);		
			$io_pdf->addText(90,90,15,"<b> ANULADO </b>"); 
		
**/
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

	}// end function uf_print_cabecera-2
	//--------------------------------------------------------------------------------------------------------------------------------			
			
	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_detalle($la_data,$ai_totconiva,$ai_totsiniva,$ai_totbasimp,$ai_totmonimp,$ai_totivaret,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezadopagina
		//		   Access: private 
		//	    Arguments: la_data // Arreglo de datos a imprimir
		//	    		   ai_totconiva // Total con iva
		//	    		   ai_totsiniva // Total sin iva
		//	    		   ai_totbasimp // Total de la base imponible
		//	    		   ai_totmonimp // Total monto imponible
		//	    		   ai_totivaret // Total iva retenido
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 14/07/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		
		$io_pdf->ezSetDy(-15);		
		$io_pdf->setLineStyle(0.5,'round');
		
		$ls_titulo="Compras Internas o Importaciones";
		$la_data1[1]=array('name'=>$ls_titulo);
		$la_columna=array('name'=>'');		
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' =>8,    // Tamaño de Letras
						 'showLines'=>1,    // Mostrar Lineas
						 'shaded'=>0,       // Sombra entre Lineas
//						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'xPos'=>462.5, 						 					
//						 'width'=>156,      // Ancho de la tabla						 
						 'maxWidth'=>145,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('name'=>array('justification'=>'center','width'=>145)));  // Ancho Minimo de la tabla
						 
		$io_pdf->ezTable($la_data1,$la_columna,'',$la_config);	
		unset($la_data1);
		unset($la_columna);
		unset($la_config);
		
		$ls_titulo1="Total Compras Incluyendo el IVA";
		$ls_titulo2="Compras sin Derecho a Credito IVA";
		$la_columna=array('numope'=>'Oper Nro.',
						  'fecfac'=>'Fecha de la Factura',
						  'numfac'=>'Nro. de Factura',
  						  'numref'=>'Nro. Ctrol de Factura',		
  						  'tiptrans'=>'Tipo de Transacc.',
						  'numfacafec'=>'Nro. de Factura Afectada',
						  'totalconiva'=>$ls_titulo1,
						  'compsinderiva'=>$ls_titulo2,
						  'baseimp'=>'Base Imponible',
						  'porimp'=>'% Alicuota',
						  'totimp'=>'Impuesto IVA',
						  'ivaret'=>'IVA Retenido');
						  
		$la_config=array('showHeadings'=>1, // Mostrar encabezados
						 'fontSize' => 7, // Tamaño de Letras
						 'titleFontSize' => 7,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>500, // Ancho de la tabla
						 'maxWidth'=>500, // Ancho Mínimo de la tabla
						 'rowGap'=>1,
						 'colGap'=>1,
						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('numope'=>array('justification'=>'center','width'=>25), // Justificacion y ancho de la columna
						 			   'fecfac'=>array('justification'=>'center','width'=>45), // Justificacion y ancho de la columna
						 			   'numfac'=>array('justification'=>'center','width'=>40), // Justificacion y ancho de la columna
									   'numref'=>array('justification'=>'center','width'=>50), // Justificacion y ancho de la columna
   						 			'tiptrans'=>array('justification'=>'center','width'=>35),		
									   'numfacafec'=>array('justification'=>'center','width'=>45),		   									   
   						 			'totalconiva'=>array('justification'=>'right','width'=>65),
									   'compsinderiva'=>array('justification'=>'right','width'=>55),
						 			   'baseimp'=>array('justification'=>'right','width'=>55),
						 			   'porimp'=>array('justification'=>'center','width'=>35),
   						 			'totimp'=>array('justification'=>'right','width'=>55),
  						 			   'ivaret'=>array('justification'=>'right','width'=>55))); 
		
		$io_pdf->ezSetDy(-2);
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		
		unset($la_data);
		unset($la_columna);
		unset($la_config);
		
		$la_data[1]=array('name1'=>$ai_totconiva,'name2'=>$ai_totsiniva,'name3'=>$ai_totbasimp,
		                  'name4'=>'','name5'=>$ai_totmonimp,'name6'=>$ai_totivaret);						                      

		
		$la_columna=array('name1'=>'','name2'=>'','name3'=>'','name4'=>'','name5'=>'','name6'=>'');		
		
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' =>7,    // Tamaño de Letras
						 'showLines'=>1,    // Mostrar Lineas
						 'shaded'=>0,       // Sombra entre Lineas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'xPos'=>586, 
						 'width'=>335,
						 'xOrientation'=>'left',      // Ancho de la tabla						 
						 'maxWidth'=>335,
						 'rowGap'=>1,
						 'colGap'=>1,
						 'innerLineThickness' =>0.7,
						 'outerLineThickness' =>0.7,
						 'cols'=>array('name1'=>array('justification'=>'right','width'=>65), // Justificacion y ancho de la columna
						 			   'name2'=>array('justification'=>'right','width'=>55), // Justificacion y ancho de la columna
						 			   'name3'=>array('justification'=>'right','width'=>55), // Justificacion y ancho de la columna
									   'name4'=>array('justification'=>'right','width'=>35), // Justificacion y ancho de la columna
									   'name5'=>array('justification'=>'right','width'=>55), // Justificacion y ancho de la columna
   						 			   'name6'=>array('justification'=>'right','width'=>55)));  
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);	
		unset($la_data);
		unset($la_columna);
		unset($la_config);
	}// end function uf_print_detalle
	

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_detalle2($la_data,$ai_totconiva,$ai_totsiniva,$ai_totbasimp,$ai_totmonimp,$ai_totivaret,$io_pdf,$li_total)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezadopagina
		//		   Access: private 
		//	    Arguments: la_data // Arreglo de datos a imprimir
		//	    		   ai_totconiva // Total con iva
		//	    		   ai_totsiniva // Total sin iva
		//	    		   ai_totbasimp // Total de la base imponible
		//	    		   ai_totmonimp // Total monto imponible
		//	    		   ai_totivaret // Total iva retenido
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		// Fecha Creación: 14/07/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		
		$io_pdf->ezSetDy(-340+($li_total-1)*11);		
		$io_pdf->setLineStyle(0.5,'round');
		
		$ls_titulo="Compras Internas o Importaciones";
		$la_data1[1]=array('name'=>$ls_titulo);
		$la_columna=array('name'=>'');		
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' =>8,    // Tamaño de Letras
						 'showLines'=>1,    // Mostrar Lineas
						 'shaded'=>0,       // Sombra entre Lineas
						 'xPos'=>462.5, 						 					
						 'maxWidth'=>145,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('name'=>array('justification'=>'center','width'=>145)));  // Ancho Minimo de la tabla
						 
		$io_pdf->ezTable($la_data1,$la_columna,'',$la_config);	
		unset($la_data1);
		unset($la_columna);
		unset($la_config);
		
		$ls_titulo1="Total Compras Incluyendo el IVA";
		$ls_titulo2="Compras sin Derecho a Credito IVA";
		$la_columna=array('numope'=>'Oper Nro.',
						  'fecfac'=>'Fecha de la Factura',
						  'numfac'=>'Nro. de Factura',
  						  'numref'=>'Nro. Ctrol de Factura',		
  						  'tiptrans'=>'Tipo de Transacc.',
						  'numfacafec'=>'Nro. de Factura Afectada',
						  'totalconiva'=>$ls_titulo1,
						  'compsinderiva'=>$ls_titulo2,
						  'baseimp'=>'Base Imponible',
						  'porimp'=>'% Alicuota',
						  'totimp'=>'Impuesto IVA',
						  'ivaret'=>'IVA Retenido');
						  
		$la_config=array('showHeadings'=>1, // Mostrar encabezados
						 'fontSize' => 7, // Tamaño de Letras
						 'titleFontSize' => 7,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>500, // Ancho de la tabla
						 'maxWidth'=>500, // Ancho Mínimo de la tabla
						 'rowGap'=>1,
						 'colGap'=>1,
						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('numope'=>array('justification'=>'center','width'=>25), // Justificacion y ancho de la columna
						 			   'fecfac'=>array('justification'=>'center','width'=>45), // Justificacion y ancho de la columna
						 			   'numfac'=>array('justification'=>'center','width'=>40), // Justificacion y ancho de la columna
									   'numref'=>array('justification'=>'center','width'=>50), // Justificacion y ancho de la columna
   						 			'tiptrans'=>array('justification'=>'center','width'=>35),		
									   'numfacafec'=>array('justification'=>'center','width'=>45),		   									   
   						 			'totalconiva'=>array('justification'=>'right','width'=>65),
									   'compsinderiva'=>array('justification'=>'right','width'=>55),
						 			   'baseimp'=>array('justification'=>'right','width'=>55),
						 			   'porimp'=>array('justification'=>'center','width'=>35),
   						 			'totimp'=>array('justification'=>'right','width'=>55),
  						 			   'ivaret'=>array('justification'=>'right','width'=>55))); 
		
		$io_pdf->ezSetDy(-2);
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		
		unset($la_data);
		unset($la_columna);
		unset($la_config);
		
		$la_data[1]=array('name1'=>$ai_totconiva,'name2'=>$ai_totsiniva,'name3'=>$ai_totbasimp,
		                  'name4'=>'','name5'=>$ai_totmonimp,'name6'=>$ai_totivaret);						                      

		
		$la_columna=array('name1'=>'','name2'=>'','name3'=>'','name4'=>'','name5'=>'','name6'=>'');		
		
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' =>7,    // Tamaño de Letras
						 'showLines'=>1,    // Mostrar Lineas
						 'shaded'=>0,       // Sombra entre Lineas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'xPos'=>586, 
						 'width'=>335,
						 'xOrientation'=>'left',      // Ancho de la tabla						 
						 'maxWidth'=>335,
						 'rowGap'=>1,
						 'colGap'=>1,
						 'innerLineThickness' =>0.7,
						 'outerLineThickness' =>0.7,
						 'cols'=>array('name1'=>array('justification'=>'right','width'=>65), // Justificacion y ancho de la columna
						 			   'name2'=>array('justification'=>'right','width'=>55), // Justificacion y ancho de la columna
						 			   'name3'=>array('justification'=>'right','width'=>55), // Justificacion y ancho de la columna
									   'name4'=>array('justification'=>'right','width'=>35), // Justificacion y ancho de la columna
									   'name5'=>array('justification'=>'right','width'=>55), // Justificacion y ancho de la columna
   						 			   'name6'=>array('justification'=>'right','width'=>55)));  
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);	
		unset($la_data);
		unset($la_columna);
		unset($la_config);
	}// end function uf_print_detalle	
	
	//-----------------------------------------------------  Instancia de las clases  ------------------------------------------------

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
		$ls_titulo="COMPROBANTE DE RETENCION DEL IMPUESTO AL VALOR AGREGADO EN Bs.F.";	
	}
	else
	{
		$ls_titulo="COMPROBANTE DE RETENCION DEL IMPUESTO AL VALOR AGREGADO";	
	}
	//--------------------------------------------------  Parámetros para Filtar el Reporte  -----------------------------------------
	$ls_comprobantes=$io_fun_cxp->uf_obtenervalor_get("comprobantes","");
	$ls_agenteret=$_SESSION["la_empresa"]["nombre"];
	$ls_rifagenteret=$_SESSION["la_empresa"]["rifemp"];
	$ls_diragenteret=$_SESSION["la_empresa"]["direccion"];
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
//			$io_pdf = new Cezpdf('LEGAL','landscape');
			
			$io_pdf = new Cezpdf('LETTER','portrait');
			
			$io_pdf->selectFont('../../shared/ezpdf/fonts/Helvetica.afm');
			$io_pdf->ezSetCmMargins(3.5,3,3,3);
			$lb_valido=true;
			for ($li_z=0;($li_z<$li_totrow)&&($lb_valido);$li_z++)
			{
				uf_print_encabezadopagina($ls_titulo,$io_pdf); 
				$ls_numcom=$la_datos[$li_z];
				$lb_valido=$io_report->uf_retencionesiva_proveedor($ls_numcom);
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
					}											
					uf_print_cabecera($ls_agenteret,$ls_rifagenteret,$ls_perfiscal,$ls_codsujret,$ls_nomsujret,$ls_rif,
					                  $ls_diragenteret,$ls_numcon,$ls_fecrep,$li_estcmpret,$io_pdf);

					uf_print_cabecera2($ls_agenteret,$ls_rifagenteret,$ls_perfiscal,$ls_codsujret,$ls_nomsujret,$ls_rif,
					                  $ls_diragenteret,$ls_numcon,$ls_fecrep,$li_estcmpret,$io_pdf);
					                  
					$lb_valido=$io_report->uf_retencionesiva_detalle($ls_numcom);
					if($lb_valido)
					{
						$li_totalconiva = 0;
						$li_totalsiniva = 0;
						$li_totalbaseimp = 0;
						$li_totalmontoimp = 0;
						$li_totalivaret = 0;
						$li_total=$io_report->ds_detalle->getRowCount("numfac");			   
						for($li_i=1;$li_i<=$li_total;$li_i++)
						{
							$ls_numope=$io_report->ds_detalle->data["numope"][$li_i];					
							$ls_numfac=$io_report->ds_detalle->data["numfac"][$li_i];	
							$ls_numref=$io_report->ds_detalle->data["numcon"][$li_i];	              
							$ld_fecfac=$io_funciones->uf_convertirfecmostrar($io_report->ds_detalle->data["fecfac"][$li_i]);	
							$li_siniva=$io_report->ds_detalle->data["totcmp_sin_iva"][$li_i];	
							$li_coniva=$io_report->ds_detalle->data["totcmp_con_iva"][$li_i];	
							$li_baseimp=$io_report->ds_detalle->data["basimp"][$li_i];	
							$li_porimp=$io_report->ds_detalle->data["porimp"][$li_i];	
							$li_totimp=$io_report->ds_detalle->data["totimp"][$li_i];	
							$li_ivaret=$io_report->ds_detalle->data["iva_ret"][$li_i];	
							$ls_numdoc=$io_report->ds_detalle->data["numdoc"][$li_i];	
							$ls_tiptrans=$io_report->ds_detalle->data["tiptrans"][$li_i];	
							$ls_numnotdeb=$io_report->ds_detalle->data["numnd"][$li_i];	
							$ls_numnotcre=$io_report->ds_detalle->data["numnc"][$li_i];									
							$li_monto=$li_baseimp + $li_totimp;  
							$li_totdersiniva= abs($li_coniva - $li_monto);
							$ls_numfacafec="";
							$li_totalconiva=$li_totalconiva + $li_coniva;	
							$li_totalsiniva=$li_totalsiniva + $li_totdersiniva;
							$li_totalbaseimp=$li_totalbaseimp + $li_baseimp ;	
							$li_totalmontoimp=$li_totalmontoimp + $li_totimp;	
							$li_totalivaret=$li_totalivaret + $li_ivaret;								
							$li_totdersiniva=number_format($li_totdersiniva,2,",","."); 
							$li_siniva=number_format($li_siniva,2,",","."); 
							$li_coniva=number_format($li_coniva,2,",",".");			
							$li_baseimp=number_format($li_baseimp,2,",",".");			
							$li_porimp=number_format($li_porimp,2,",",".");			
							$li_totimp=number_format($li_totimp,2,",",".");							
							$li_ivaret=number_format($li_ivaret,2,",",".");

/*							$la_data[$li_i]=array('numope'=>$ls_numope,'fecfac'=>$ld_fecfac,'numfac'=>$ls_numfac,'numref'=>$ls_numref,
												  'numnotdeb'=>$ls_numnotdeb,'numnotcre'=>$ls_numnotcre,'tiptrans'=>$ls_tiptrans,
												  'numfacafec'=>$ls_numfacafec,'totalconiva'=>$li_coniva,'compsinderiva'=>$li_totdersiniva,
												  'baseimp'=>$li_baseimp,'porimp'=>$li_porimp,'totimp'=>$li_totimp,
												  'ivaret'=>$li_ivaret,'numdoc'=>$ls_numdoc,'totalsiniva'=>$li_siniva);
*/

							$la_data[$li_i]=array('numope'=>substr($ls_numope,5,5),'fecfac'=>$ld_fecfac,'numfac'=>$ls_numfac,'numref'=>$ls_numref,
												  'tiptrans'=>$ls_tiptrans,
												  'numfacafec'=>$ls_numfacafec,'totalconiva'=>$li_coniva,'compsinderiva'=>$li_totdersiniva,
												  'baseimp'=>$li_baseimp,'porimp'=>$li_porimp,'totimp'=>$li_totimp,
												  'ivaret'=>$li_ivaret,'numdoc'=>$ls_numdoc,'totalsiniva'=>$li_siniva);
						  }																		 																						  
						  $li_totalconiva= number_format($li_totalconiva,2,",","."); 
						  $li_totalsiniva= number_format($li_totalsiniva,2,",","."); 
  						  $li_totalbaseimp= number_format($li_totalbaseimp,2,",","."); 
  						  $li_totalmontoimp= number_format($li_totalmontoimp,2,",","."); 
						  $li_totalivaret= number_format($li_totalivaret,2,",","."); 

						  uf_print_detalle($la_data,$li_totalconiva,$li_totalsiniva,$li_totalbaseimp,$li_totalmontoimp,$li_totalivaret,$io_pdf); 						 						  
						  uf_print_detalle2($la_data,$li_totalconiva,$li_totalsiniva,$li_totalbaseimp,$li_totalmontoimp,$li_totalivaret,$io_pdf,$li_total);

						  unset($la_data);							 
					}
				}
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
				print(" close();");
				print("</script>");		
			}
			unset($io_pdf);
		}
	}
	unset($io_report);
	unset($io_funciones);
	unset($io_fun_cxp);
?> 
