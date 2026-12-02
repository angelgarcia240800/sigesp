<?php
	//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
	//    REPORTE: Retencion de Impuestos Municipales
	//  ORGANISMO: 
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
		$lb_valido=$io_fun_cxp->uf_load_seguridad_reporte("CXP","sigesp_cxp_r_retencionesunoxmil.php",$ls_descripcion);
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

		$io_pdf->line(1,396,612,396);
		$io_pdf->addJpegFromFile('../../shared/imagebank/'.$_SESSION["ls_logo"],25,750,$_SESSION["ls_width"],$_SESSION["ls_height"]); // Agregar Logo
		$io_pdf->addJpegFromFile('../../shared/imagebank/'.$_SESSION["ls_logo"],25,360,$_SESSION["ls_width"],$_SESSION["ls_height"]); // Agregar Logo

$io_pdf->addText(540,770,8,$_SESSION["ls_database"]); // Agregar la Base de datos
		
	   $io_pdf->addText(540,760,8,date("d/m/Y")); // Agregar la Fecha
		$io_pdf->addText(540,750,7,date("h:i a")); // Agregar la Hora
		
		$io_pdf->addText(100,740,10,"<b>".$as_titulo."</b>"); // Agregar el tiulo				
		$io_pdf->addText(100,350,10,"<b>".$as_titulo."</b>"); // Agregar el tiulo				

		$io_pdf->restoreState();
		$io_pdf->closeObject();
		$io_pdf->addObject($io_encabezado,'all');
		
	}// end function uf_print_encabezadopagina
	//--------------------------------------------------------------------------------------------------------------------------------

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_cabecera($as_numcon,$ad_fecrep,$as_agenteret,$as_rifagenteret,$as_perfiscal,$as_licagenteret,$as_diragenteret,
							   $as_nomsujret,$as_rif,$as_numlic,$ai_estcmpret,$as_conceptosp,$io_pdf)
	//function uf_print_cabecera($as_numcon,$ad_fecrep,$as_agenteret,$as_rifagenteret,$as_perfiscal,$as_licagenteret,$as_diragenteret,
							  // $as_nomsujret,$as_rif,$as_numlic,$ai_estcmpret,$as_conceptosp,$io_pdf)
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

		$io_pdf->ezSetDy(50);
		
	 	if($ai_estcmpret==2)
		{
		   $io_pdf->Rectangle(45,495,180,30);		
			$io_pdf->addText(90,505,15,"<b> ANULADO </b>"); 
		}	

		$la_data[1]=array('agen_ret'=>'<b>R.I.F. Agente de Retencion</b>',
		                  'ubic'=>'<b>Agente de Retención</b>',
		                  'fecha'=>'<b>Fecha Emisión</b>',
						      'correlativo'=>'<b>Comprobante</b>');				
		
		$la_columna=array('agen_ret'=>'',
		                  'ubic'=>'',
		                  'fecha'=>'',
						      'correlativo'=>'');		

		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' =>7, // Tamaño de Letras
						 'showLines'=>1, // Mostrar Lieas
						 'shaded'=>0, // Sombra entre lineas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'width'=>690, // Ancho de la tabla	
						 'colGap'=>1,					 
						 'maxWidth'=>690,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('agen_ret'=>array('justification'=>'center','width'=>100),
						               'ubic'=>array('justification'=>'center','width'=>340),
						               'fecha'=>array('justification'=>'center','width'=>60),
						               'correlativo'=>array('justification'=>'center','width'=>70)));
						               
      $io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		unset($la_data);
		unset($la_columna);
		unset($la_config);
		
		$la_data[1]=array('agen_ret'=>$as_rifagenteret,
		                  'ubic'=>$as_agenteret,
		                  'fecha'=>$ad_fecrep,
						      'correlativo'=>$as_numcon);				
		$la_columna=array('agen_ret'=>'',
		                  'ubic'=>'',
		                  'fecha'=>'',
						  		'correlativo'=>'');		
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' =>8, // Tamaño de Letras
						 'showLines'=>1, // Mostrar Lieas
						 'shaded'=>0, // Sombra entre lineas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'xOrientation'=>'center', // Orientación de la tabla
						 'width'=>690, // Ancho de la tabla	
						 'colGap'=>1,					 
						 'maxWidth'=>690,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('agen_ret'=>array('justification'=>'center','width'=>100),
						               'ubic'=>array('justification'=>'center','width'=>340),
						               'fecha'=>array('justification'=>'center','width'=>60),
						               'correlativo'=>array('justification'=>'center','width'=>70)));
      
      $io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		unset($la_data);
		unset($la_columna);
		unset($la_config);
		
		$la_data[1]=array('name'=>'<b>DATOS DEL BENEFICIARIO</b>');		
		$la_columna=array('name'=>'');		
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' =>7, // Tamaño de Letras
						 'showLines'=>1, // Mostrar Lieas
						 'shaded'=>0, // Sombra entre lineas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'xOrientation'=>'center', // Orientación de la tabla
						 'width'=>570, // Ancho de la tabla
						 'colGap'=>1,						 
						 'maxWidth'=>570,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('name'=>array('justification'=>'left','width'=>570))); // Ancho Minimo de la tabla
      $io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		unset($la_data);
		unset($la_columna);
		unset($la_config);
		
		$la_data[1]=array('name'=>'<b>NOMRE : '.$as_nomsujret.'</b>');
		$la_data[2]=array('name'=>'<b>Nº DE RIF: '.$as_rif.'</b>');		
		$la_columna=array('name'=>'');		
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 7, // Tamaño de Letras
						 'showLines'=>1, // Mostrar Lieas
						 'shaded'=>0, // Sombra entre lineas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'xOrientation'=>'center', // Orientación de la tabla
						 'width'=>570, // Ancho de la tabla
						 'colGap'=>1,						 
						 'maxWidth'=>570,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('name'=>array('justification'=>'left','width'=>570))); // Ancho Minimo de la tabla
      $io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		unset($la_data);
		unset($la_columna);
		unset($la_config);						 								 

	}// end function uf_print_cabecera
	//--------------------------------------------------------------------------------------------------------------------------------			

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_cabecera2($as_numcon,$ad_fecrep,$as_agenteret,$as_rifagenteret,$as_perfiscal,$as_licagenteret,$as_diragenteret,
							   $as_nomsujret,$as_rif,$as_numlic,$ai_estcmpret,$as_conceptosp,$io_pdf)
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

		$io_pdf->ezSetDy(-338);
		
	 	if($ai_estcmpret==2)
		{
		   $io_pdf->Rectangle(45,495,180,30);		
			$io_pdf->addText(90,505,15,"<b> ANULADO </b>"); 
		}	

		$la_data[1]=array('agen_ret'=>'<b>R.I.F. Agente de Retencion</b>',
		                  'ubic'=>'<b>LEY DE TIMBRE FISCAL</b>',
		                  'fecha'=>'<b>Fecha Emisión</b>',
						      'correlativo'=>'<b>Comprobante</b>');				
		
		$la_columna=array('agen_ret'=>'',
		                  'ubic'=>'',
		                  'fecha'=>'',
						      'correlativo'=>'');		

		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' =>7, // Tamaño de Letras
						 'showLines'=>1, // Mostrar Lieas
						 'shaded'=>0, // Sombra entre lineas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'width'=>690, // Ancho de la tabla	
						 'colGap'=>1,					 
						 'maxWidth'=>690,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('agen_ret'=>array('justification'=>'center','width'=>100),
						               'ubic'=>array('justification'=>'center','width'=>340),
						               'fecha'=>array('justification'=>'center','width'=>60),
						               'correlativo'=>array('justification'=>'center','width'=>70)));
      $io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		unset($la_data);
		unset($la_columna);
		unset($la_config);
		
		$la_data[1]=array('agen_ret'=>$as_rifagenteret,
		                  'ubic'=>'ARTICULO 03 PROVIDENCIA SAATEL-00004 SOBRE ORDENES DE PAGO EMITIDAS',
		                  'fecha'=>$ad_fecrep,
						      'correlativo'=>$as_numcon);				
		$la_columna=array('agen_ret'=>'',
		                  'ubic'=>'',
		                  'fecha'=>'',
						  		'correlativo'=>'');		
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' =>8, // Tamaño de Letras
						 'showLines'=>1, // Mostrar Lieas
						 'shaded'=>0, // Sombra entre lineas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'xOrientation'=>'center', // Orientación de la tabla
						 'width'=>690, // Ancho de la tabla	
						 'colGap'=>1,					 
						 'maxWidth'=>690,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('agen_ret'=>array('justification'=>'center','width'=>100),
						               'ubic'=>array('justification'=>'center','width'=>340),
						               'fecha'=>array('justification'=>'center','width'=>60),
						               'correlativo'=>array('justification'=>'center','width'=>70)));
      
      $io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		unset($la_data);
		unset($la_columna);
		unset($la_config);
		
		$la_data[1]=array('name'=>'<b>DATOS DEL BENEFICIARIO</b>');		
		$la_columna=array('name'=>'');		
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' =>7, // Tamaño de Letras
						 'showLines'=>1, // Mostrar Lieas
						 'shaded'=>0, // Sombra entre lineas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'xOrientation'=>'center', // Orientación de la tabla
						 'width'=>570, // Ancho de la tabla
						 'colGap'=>1,						 
						 'maxWidth'=>570,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('name'=>array('justification'=>'left','width'=>570))); // Ancho Minimo de la tabla
      $io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		unset($la_data);
		unset($la_columna);
		unset($la_config);
	
		$la_data[1]=array('name'=>'<b>NOMRE: '.$as_nomsujret.'</b>');
		$la_data[2]=array('name'=>'<b>Nº DE RIF: '.$as_rif.'</b>');		
		$la_columna=array('name'=>'');		
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 7, // Tamaño de Letras
						 'showLines'=>1, // Mostrar Lieas
						 'shaded'=>0, // Sombra entre lineas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'xOrientation'=>'center', // Orientación de la tabla
						 'width'=>550, // Ancho de la tabla
						 'colGap'=>1,						 
						 'maxWidth'=>570,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('name'=>array('justification'=>'left','width'=>570))); // Ancho Minimo de la tabla
      $io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		unset($la_data);
		unset($la_columna);
		unset($la_config);						 								 
	}// end function uf_print_cabecera
	//--------------------------------------------------------------------------------------------------------------------------------			
			
	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_detalle($la_data,$ai_totbasimp,$ai_totmoniva,$ls_numsop,$ls_consol,$as_conceptosp,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezadopagina
		//		   Access: private 
		//	    Arguments: la_data // Arreglo de datos a imprimir
		//	    		   ai_totbasimp // Total de la base imponible
		//	    		   ai_totmonimp // Total monto imponible
		//                 ai_totmoniva // Total monto iva
		//	    		   as_rifagenteret // Rif del Agente de Retención
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		//     Modificado Por: Ing. Arnaldo Suárez
		// Fecha Creación: 14/07/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		
		$io_pdf->ezSetDy(390,'makeSpace');

		$la_data1[1]=array('orden'=>'<b>Orden de Pago :</b> '.$ls_numsop,
		              'concepto'=>'<b>Concepto :</b> '.$as_conceptosp);
						  
		$la_columna=array('orden'=>'<b>Orden de Pago</b>',
		              'concepto'=>'<b>Concepto</b>',);
		              
		              
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 7, // Tamaño de Letras
						 'titleFontSize' => 7,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'width'=>570, // Ancho de la tabla
						 'maxWidth'=>570, // Ancho Mínimo de la tabla
						 'colGap'=>1,
						 'rowGap'=>1,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('orden'=>array('justification'=>'left','width'=>75),
						 			   'concepto'=>array('justification'=>'left','width'=>495)));
						 			    
		$io_pdf->ezTable($la_data1,$la_columna,'',$la_config);
		unset($la_data1);
		unset($la_columna);
		unset($la_config);

		
		$la_data1[1]=array('fecfac'=>'<b>Fecha Factura</b>',
		              'numfac'=>'<b>Nº Factura</b>',
  						  'numref'=>'<b>Nº Control</b>',		
						  'baseimp'=>'<b>Base Imponible</b>',
						  'iva_ret'=>'<b>Monto Ret.</b>');
						  
		$la_columna=array('fecfac'=>'<b>Fecha Factura</b>',
		              'numfac'=>'<b>Nº Factura</b>',
  						  'numref'=>'<b>Nº Control</b>',		
						  'baseimp'=>'<b>Base Imponible</b>',
						  'iva_ret'=>'<b>Monto Ret.</b>');
						  
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 7, // Tamaño de Letras
						 'titleFontSize' => 7,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'width'=>570, // Ancho de la tabla
						 'maxWidth'=>570, // Ancho Mínimo de la tabla
						 'colGap'=>1,
						 'rowGap'=>1,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('fecfac'=>array('justification'=>'center','width'=>75),
						 			   'numfac'=>array('justification'=>'center','width'=>95), // Justificacion y ancho de la columna
						 			   'numref'=>array('justification'=>'center','width'=>100), // Justificacion y ancho de la columna
									   'baseimp'=>array('justification'=>'center','width'=>150), // Justificacion y ancho de la columna
						 			   'iva_ret'=>array('justification'=>'center','width'=>150))); 
									   
		$io_pdf->ezTable($la_data1,$la_columna,'',$la_config);
		unset($la_data1);
		unset($la_columna);
		unset($la_config);
		
		$la_columna=array('fecfac'=>'<b>Fecha Factura</b>',
		                  'numfac'=>'<b>Numero de Factura</b>',
  						  'numref'=>'<b>Nº Control</b>',		
						  'baseimp'=>'<b>Base Imponible</b>',
						  'iva_ret'=>'<b>Monto Ret.</b>');
						  
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 9,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>690, // Ancho de la tabla
						 'maxWidth'=>570, // Ancho Mínimo de la tabla
						 'colGap'=>1,
						 'rowGap'=>1,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('fecfac'=>array('justification'=>'center','width'=>75),
						 			   'numfac'=>array('justification'=>'center','width'=>95), // Justificacion y ancho de la columna
						 			   'numref'=>array('justification'=>'center','width'=>100), // Justificacion y ancho de la columna
									   'baseimp'=>array('justification'=>'right','width'=>150), // Justificacion y ancho de la columna
						 			   'iva_ret'=>array('justification'=>'right','width'=>150))); 
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		unset($la_data1);
		unset($la_columna);
		unset($la_config);

		$la_data1[1]=array('total'=>'<b>Total Monto Retenido </b>',
		                   'monto'=>'<b>'.$ai_totbasimp.'</b>',
		                   'iva'=>'<b>'.$ai_totmoniva.'</b>');

		$la_columna=array('total'=>'',
		                  'monto'=>'',
		                  'iva'=>'',
		);
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 8,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'width'=>570, // Ancho de la tabla
						 'colGap'=>1,
						 'rowGap'=>1,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'maxWidth'=>570, // Ancho Mínimo de la tabla
						 'cols'=>array('total'=>array('justification'=>'right','width'=>270), // Justificacion y ancho de la columna
   						 			   'monto'=>array('justification'=>'right','width'=>150),
									   'iva'=>array('justification'=>'right','width'=>150))); 
		$io_pdf->ezTable($la_data1,$la_columna,'',$la_config);
		unset($la_data1);
		unset($la_columna);
		unset($la_config);
	}// end function uf_print_detalle

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_detalle2($la_data,$ai_totbasimp,$ai_totmoniva,$ls_numsop,$ls_consol,$as_conceptosp,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezadopagina
		//		   Access: private 
		//	    Arguments: la_data // Arreglo de datos a imprimir
		//	    		   ai_totbasimp // Total de la base imponible
		//	    		   ai_totmonimp // Total monto imponible
		//                 ai_totmoniva // Total monto iva
		//	    		   as_rifagenteret // Rif del Agente de Retención
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		//     Modificado Por: Ing. Arnaldo Suárez
		// Fecha Creación: 14/07/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		
//		$io_pdf->ezSetDy(-356+($li_total-1)*13);
		
		$io_pdf->ezSetY(256);

		$la_data1[1]=array('orden'=>'<b>Orden de Pago :</b> '.$ls_numsop,
		              'concepto'=>'<b>Concepto :</b> '.$as_conceptosp);
						  
		$la_columna=array('orden'=>'<b>Orden de Pago</b>',
		              'concepto'=>'<b>Concepto</b>',);
		              
		              
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 7, // Tamaño de Letras
						 'titleFontSize' => 7,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'width'=>570, // Ancho de la tabla
						 'maxWidth'=>570, // Ancho Mínimo de la tabla
						 'colGap'=>1,
						 'rowGap'=>1,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('orden'=>array('justification'=>'left','width'=>75),
						 			   'concepto'=>array('justification'=>'left','width'=>495)));
						 			    
		$io_pdf->ezTable($la_data1,$la_columna,'',$la_config);
		unset($la_data1);
		unset($la_columna);
		unset($la_config);

		
		$la_data1[1]=array('fecfac'=>'<b>Fecha Factura</b>',
		              'numfac'=>'<b>Nº Factura</b>',
  						  'numref'=>'<b>Nº Control</b>',		
						  'baseimp'=>'<b>Base Imponible</b>',
						  'iva_ret'=>'<b>Monto Ret.</b>');
						  
		$la_columna=array('fecfac'=>'<b>Fecha Factura</b>',
		              'numfac'=>'<b>Nº Factura</b>',
  						  'numref'=>'<b>Nº Control</b>',		
						  'baseimp'=>'<b>Base Imponible</b>',
						  'iva_ret'=>'<b>Monto Ret.</b>');
						  
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 7, // Tamaño de Letras
						 'titleFontSize' => 7,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'width'=>570, // Ancho de la tabla
						 'maxWidth'=>570, // Ancho Mínimo de la tabla
						 'colGap'=>1,
						 'rowGap'=>1,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('fecfac'=>array('justification'=>'center','width'=>75),
						 			   'numfac'=>array('justification'=>'center','width'=>95), // Justificacion y ancho de la columna
						 			   'numref'=>array('justification'=>'center','width'=>100), // Justificacion y ancho de la columna
									   'baseimp'=>array('justification'=>'center','width'=>150), // Justificacion y ancho de la columna
						 			   'iva_ret'=>array('justification'=>'center','width'=>150))); 
									   
		$io_pdf->ezTable($la_data1,$la_columna,'',$la_config);
		unset($la_data1);
		unset($la_columna);
		unset($la_config);
		
		$la_columna=array('fecfac'=>'<b>Fecha Factura</b>',
		                  'numfac'=>'<b>Numero de Factura</b>',
  						  'numref'=>'<b>Nº Control</b>',		
						  'baseimp'=>'<b>Base Imponible</b>',
						  'iva_ret'=>'<b>Monto Ret.</b>');
						  
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 9,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>690, // Ancho de la tabla
						 'maxWidth'=>570, // Ancho Mínimo de la tabla
						 'colGap'=>1,
						 'rowGap'=>1,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('fecfac'=>array('justification'=>'center','width'=>75),
						 			   'numfac'=>array('justification'=>'center','width'=>95), // Justificacion y ancho de la columna
						 			   'numref'=>array('justification'=>'center','width'=>100), // Justificacion y ancho de la columna
									   'baseimp'=>array('justification'=>'right','width'=>150), // Justificacion y ancho de la columna
						 			   'iva_ret'=>array('justification'=>'right','width'=>150))); 
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		unset($la_data1);
		unset($la_columna);
		unset($la_config);

		$la_data1[1]=array('total'=>'<b>Total Monto Retenido </b>',
		                   'monto'=>'<b>'.$ai_totbasimp.'</b>',
		                   'iva'=>'<b>'.$ai_totmoniva.'</b>');

		$la_columna=array('total'=>'',
		                  'monto'=>'',
		                  'iva'=>'',
		);
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 8,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'width'=>570, // Ancho de la tabla
						 'colGap'=>1,
						 'rowGap'=>1,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'maxWidth'=>570, // Ancho Mínimo de la tabla
						 'cols'=>array('total'=>array('justification'=>'right','width'=>270), // Justificacion y ancho de la columna
   						 			   'monto'=>array('justification'=>'right','width'=>150),
									   'iva'=>array('justification'=>'right','width'=>150))); 
		$io_pdf->ezTable($la_data1,$la_columna,'',$la_config);
		unset($la_data1);
		unset($la_columna);
		unset($la_config);
	}// end function uf_print_detalle


/*	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_detalle2($la_data,$ai_totbasimp,$ai_totmonimp,$ai_totmoniva,$as_rifagenteret,$io_pdf,$li_total)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezadopagina
		//		   Access: private 
		//	    Arguments: la_data // Arreglo de datos a imprimir
		//	    		   ai_totbasimp // Total de la base imponible
		//	    		   ai_totmonimp // Total monto imponible
		//                 ai_totmoniva // Total monto iva
		//	    		   as_rifagenteret // Rif del Agente de Retención
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: Ing. Yesenia Moreno / Ing. Luis Lang
		//     Modificado Por: Ing. Arnaldo Suárez
		// Fecha Creación: 14/07/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

		$io_pdf->ezSetDy(-356+($li_total-1)*13);
		
		$la_data1[1]=array('fecfac'=>'<b>Fecha Factura</b>',
		              'numfac'=>'<b>Nº Factura</b>',
  						  'numref'=>'<b>Nº Control</b>',		
						  'baseimp'=>'<b>Base Imponible</b>',
						  'iva_ret'=>'<b>Monto Ret.</b>',
						  'porimp'=>'<b>Ret. 1 x 1000</b>',  
						  'totimp'=>'<b>Total Monto Cheque</b>',
						  'numsop'=>'<b>Orden de Pago Nº</b>');
						  
		$la_columna=array('fecfac'=>'<b>Fecha Factura</b>',
		              'numfac'=>'<b>Nº Factura</b>',
  						  'numref'=>'<b>Nº Control</b>',		
						  'baseimp'=>'<b>Base Imponible</b>',
						  'iva_ret'=>'<b>Monto Ret.</b>',
						  'porimp'=>'<b>Ret. 1 x 1000</b>',  
						  'totimp'=>'<b>Total Monto Cheque</b>',
						  'numsop'=>'<b>Orden de Pago Nº</b>');
						  
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 7, // Tamaño de Letras
						 'titleFontSize' => 7,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'width'=>570, // Ancho de la tabla
						 'maxWidth'=>570, // Ancho Mínimo de la tabla
						 'colGap'=>1,
						 'rowGap'=>1,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('fecfac'=>array('justification'=>'center','width'=>55),
						 			   'numfac'=>array('justification'=>'center','width'=>75), // Justificacion y ancho de la columna
						 			   'numref'=>array('justification'=>'center','width'=>65), // Justificacion y ancho de la columna
									   'baseimp'=>array('justification'=>'center','width'=>85), // Justificacion y ancho de la columna
						 			   'iva_ret'=>array('justification'=>'center','width'=>80),
						 			   'porimp'=>array('justification'=>'center','width'=>60),
   						 			'totimp'=>array('justification'=>'center','width'=>80),
									   'numsop'=>array('justification'=>'center','width'=>70))); 
									   
		$io_pdf->ezTable($la_data1,$la_columna,'',$la_config);
		unset($la_data1);
		unset($la_columna);
		unset($la_config);
		
		$la_columna=array('fecfac'=>'<b>Fecha Factura</b>',
		                  'numfac'=>'<b>Numero de Factura</b>',
  						  'numref'=>'<b>Nº Control</b>',		
						  'baseimp'=>'<b>Base Imponible</b>',
						  'iva_ret'=>'<b>Monto Ret.</b>',
						  'porimp'=>'<b>Ret. 1 x 1000</b>',  
						  'totimp'=>'<b>Total Monto Cheque</b>',
						  'numsop'=>'<b>Orden de Pago Nº</b>');
						  
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 9,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>690, // Ancho de la tabla
						 'maxWidth'=>570, // Ancho Mínimo de la tabla
						 'colGap'=>1,
						 'rowGap'=>1,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'cols'=>array('fecfac'=>array('justification'=>'center','width'=>55),
						 			   'numfac'=>array('justification'=>'center','width'=>75), // Justificacion y ancho de la columna
						 			   'numref'=>array('justification'=>'center','width'=>65), // Justificacion y ancho de la columna
									   'baseimp'=>array('justification'=>'right','width'=>85), // Justificacion y ancho de la columna
						 			   'iva_ret'=>array('justification'=>'right','width'=>80),
						 			   'porimp'=>array('justification'=>'center','width'=>60),
   						 			'totimp'=>array('justification'=>'right','width'=>80),
									   'numsop'=>array('justification'=>'center','width'=>70))); 
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);
		unset($la_data1);
		unset($la_columna);
		unset($la_config);

		$la_data1[1]=array('total'=>'<b>Total Monto Retenido </b>',
		                   'monto'=>'<b>'.$ai_totbasimp.'</b>',
		                   'iva'=>'<b>'.$ai_totmoniva.'</b>',
						   'ret'=>'',		
						   'imponible'=>'<b>'.$ai_totmonimp.'</b>',
						   'orpag'=>'');

		$la_columna=array('total'=>'',
		                  'monto'=>'',
		                  'iva'=>'',
						  'ret'=>'',		
						  'imponible'=>'',
						  'orpag'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 8,  // Tamaño de Letras de los títulos
						 'showLines'=>1, // Mostrar Líneas
						 'shaded'=>2, // Sombra entre líneas
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'width'=>570, // Ancho de la tabla
						 'colGap'=>1,
						 'rowGap'=>1,
 						 'innerLineThickness' =>0.5,
						 'outerLineThickness' =>0.5,
						 'maxWidth'=>570, // Ancho Mínimo de la tabla
						 'cols'=>array('total'=>array('justification'=>'right','width'=>195), // Justificacion y ancho de la columna
   						 			   'monto'=>array('justification'=>'right','width'=>85),
									   'iva'=>array('justification'=>'right','width'=>80),
									   'ret'=>array('justification'=>'right','width'=>60),
   						 			   'imponible'=>array('justification'=>'right','width'=>80),
									   'orpag'=>array('justification'=>'right','width'=>70))); 
		$io_pdf->ezTable($la_data1,$la_columna,'',$la_config);
		unset($la_data1);
		unset($la_columna);
		unset($la_config);
	}// end function uf_print_detalle

*/

	function uf_print_sello($ad_fecrep,$io_pdf)
	{
	    /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_sello
		//		   Access: private 
		//	    Arguments: io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: Ing. Jennifer Rivero
		//     Modificado Por: Ing. Arnaldo Suárez
		// Fecha Creación: 13/07/2007 
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

		$io_pdf->setStrokeColor(0,0,0);
		$io_pdf->setLineStyle(0.5,'round');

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
	}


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
	$ls_titulo= "COMPROBANTE DE RETENCION DE IMPUESTO DE TIMBRE FISCAL";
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
			$io_pdf->ezSetCmMargins(4,1.5,3,3);
			$lb_valido=true;
			$ls_numcomant = "";
			
			for ($li_z=0;($li_z<$li_totrow)&&($lb_valido);$li_z++)
			{
				uf_print_encabezado_pagina($ls_titulo,$io_pdf);
				$ls_numcom=$la_datos[$li_z];
				$lb_valido=$io_report->uf_retencionesunoxmil_proveedor($ls_numcom,$ls_mes,$ls_anio);
				if($lb_valido)
				{
					$li_total=$io_report->DS->getRowCount("numcom");
					$ls_conceptosp="";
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
						if ($ls_numcom!=$ls_numcomant)
					   {
					    if ($li_z>=1)
						   {
							 $io_pdf->ezNewPage();  
						   }
					     uf_print_cabecera($ls_numcon,$ls_fecrep,$ls_agenteret,$ls_rifagenteret,$ls_perfiscal,$ls_licagenteret,
									  $ls_diragenteret,$ls_nomsujret,$ls_rif,$ls_numlic,$li_estcmpret,$io_pdf);
									  
									  
                  $lb_valido=$io_report->uf_retencion1x1000_detalle_solpago($ls_numcom);
						//$lb_valido=$io_report->uf_retencion_detalle_solpago($ls_numcom);
						$li_totalconcep=$io_report->ds_detalle_solpago1x1000->getRowCount("codret");
						$ls_conceptosp=$io_report->ds_detalle_solpago1x1000->data['descrip'][1];
						for($li_x=1;$li_x<=$li_totalconcep;$li_x++)									  
									  
							
                      {							
									  $ls_conceptosp=$io_report->ds_detalle_solpago1x1000->data['descrip'][1];
/*							if ($lb_valido)
							{
								if($li_x==1)
								{
									$ls_conceptosp=$io_report->ds_detalle_solpago1x1000->data['descrip'][$li_x];
								}
								else
								{
									$ls_conceptosp=$ls_conceptosp." ; ".$io_report->ds_detalle_solpago1x1000->data['descrip'][$li_x];
								}	
							}
							else
							{
								$ls_conceptosp='';
							}*/
									  
					     uf_print_cabecera2($ls_numcon,$ls_fecrep,$ls_agenteret,$ls_rifagenteret,$ls_perfiscal,$ls_licagenteret,
									  $ls_diragenteret,$ls_nomsujret,$ls_rif,$ls_numlic,$li_estcmpret,$io_pdf);

									  
						 $ls_numcomant=$ls_numcom;
					   }
					}											
					$lb_valido=$io_report->uf_retencionesunoxmil_detalles($ls_numcom);
					if($lb_valido)
					{
						$li_totalbaseimp=0;
						$li_totalmontoimp=0;
						$li_totmontoiva=0;
						$li_totmontotdoc=0;
						$li_total=$io_report->ds_detalle->getRowCount("numfac");		

						for($li_i=1;$li_i<=$li_total;$li_i++)
						{
							$li_montotdoc=$io_report->uf_retenciones1x1000_monfact($ls_numcon);
							$ls_numsop=$io_report->ds_detalle->data["numsop"][$li_i];
							//$ls_consol=$io_report->ds_detalle->data["consol"][$li_i];
                         		
							
							$ld_fecfac=$io_funciones->uf_convertirfecmostrar($io_report->ds_detalle->data["fecfac"][$li_i]);	
							$ls_numfac=$io_report->ds_detalle->data["numfac"][$li_i];	
							$ls_numref=$io_report->ds_detalle->data["numcon"][$li_i];	              
							$li_baseimp=$io_report->ds_detalle->data["basimp"][$li_i];
							$li_iva_ret=$io_report->ds_detalle->data["iva_ret"][$li_i];	
							$li_porimp=$io_report->ds_detalle->data["porimp"][$li_i];	
							$li_totimp=$io_report->ds_detalle->data["totimp"][$li_i];	

							$li_totalbaseimp=$li_totalbaseimp + $li_baseimp ;	
							$li_totalmontoimp=$li_totalmontoimp + $li_totimp;
							$li_totmontotdoc=$li_totmontotdoc+$li_montotdoc;
							$li_totmontoiva=$li_totmontoiva+$li_iva_ret;
							$li_iva_ret=number_format($li_iva_ret,2,",",".");	
							$li_baseimp=number_format($li_baseimp,2,",",".");			
							$li_porimp=number_format($li_porimp,4,",",".");			
							$li_totimp=number_format($li_totimp,2,",",".");							
							$li_montotdoc=number_format($li_montotdoc,2,",",".");		
												
//							$la_data[$li_i]=array('fecfac'=>$ld_fecfac,'numfac'=>$ls_numfac,
//												  'numref'=>$ls_numref,'baseimp'=>$li_baseimp,'iva_ret'=>$li_iva_ret,'porimp'=>$li_porimp,'totimp'=>$li_montotdoc,'numsop'=>substr($ls_numsop,6,9));														

							$la_data[$li_i]=array('fecfac'=>$ld_fecfac,'numfac'=>$ls_numfac,'numref'=>$ls_numref,'baseimp'=>$li_baseimp,'iva_ret'=>$li_iva_ret);														

						  }																		 																						  
  						  $li_totalbaseimp= number_format($li_totalbaseimp,2,",","."); 
  						  $li_totalmontoimp= number_format($li_totmontotdoc,2,",","."); 
						  $li_totmontoiva= number_format($li_totmontoiva,2,",",".");
						   
						  uf_print_detalle($la_data,$li_totalbaseimp,$li_totmontoiva,$ls_numsop,$as_conceptosp,$io_pdf);
//						  uf_print_detalle($la_data,$li_totalbaseimp,$li_totalmontoimp,$li_totmontoiva,$ls_rifagenteret,$io_pdf);

						  uf_print_detalle2($la_data,$li_totalbaseimp,$li_totmontoiva,$ls_numsop,$as_conceptosp,$io_pdf);
//						  uf_print_detalle2($la_data,$li_totalbaseimp,$li_totalmontoimp,$li_totmontoiva,$ls_rifagenteret,$io_pdf,$li_total);

						  uf_print_sello($ls_fecrep,$io_pdf);
						  unset($la_data);							 
					}
				}
				$io_report->DS->reset_ds();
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