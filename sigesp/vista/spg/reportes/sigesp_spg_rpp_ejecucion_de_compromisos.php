<?php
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
	
	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_encabezado_pagina($as_titulo,$as_fecha,$io_pdf)
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_encabezadopagina
		//		    Acess: private
		//	    Arguments: as_titulo // Título del Reporte
		//	    		   as_periodo_comp // Descripción del periodo del comprobante
		//	    		   as_fecha_comp // Descripción del período de la fecha del comprobante
		//	    		   io_pdf // Instancia de objeto pdf
		//    Description: función que imprime los encabezados por página
		//	   Creado Por: Ing.Yozelin Barragán
		// Fecha Creación: 22/09/2006
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		global $io_pdf;
		$io_encabezado=$io_pdf->openObject();
		$io_pdf->saveState();
//		$io_pdf->line(10,40,578,40);
		$io_pdf->addJpegFromFile('../../../shared/imagebank/'.$_SESSION["ls_logo"],25,750,$_SESSION["ls_width"],$_SESSION["ls_height"]); // Agregar Logo
		$li_tm=$io_pdf->getTextWidth(11,$as_titulo);
		$tm=330-($li_tm/2);
		$io_pdf->addText($tm,755,10,$as_titulo); // Agregar el título
		
		$li_tm=$io_pdf->getTextWidth(11,$as_fecha);
		$tm=330-($li_tm/2);
//		$io_pdf->addText($tm,740,8,$as_fecha); // Agregar el título
		$io_pdf->addText(515,760,7,$_SESSION["ls_database"]);// Agrerar el nombre de la base de datos actual
		$io_pdf->addText(500,750,7,date("d/m/Y")." ".date("h:i a")); // Agregar la Fecha
//		$io_pdf->addText(540,750,7,date("h:i a")); // Agregar la hora
		$io_pdf->restoreState();
		$io_pdf->closeObject();
		$io_pdf->addObject($io_encabezado,'all');
	}// end function uf_print_encabezadopagina
	//--------------------------------------------------------------------------------------------------------------------------------

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_cabecera($as_cod_pro,$as_nomprobene,$as_tipo_destino,$io_pdf)
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_cabecera
		//		   Access: privates
		//	    Arguments: as_programatica // programatica del comprobante
		//	    		   as_denestpro5 // denominacion de la programatica del comprobante
		//	    		   io_pdf // Objeto PDF
		//    Description: función que imprime la cabecera de cada página
		//	   Creado Por: Ing.Yozelin Barragán
		// Fecha Creación: 22/09/2006
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		global $io_pdf;
		$ls_codigo = $as_cod_pro;
		if($as_tipo_destino=="P"){
			$ls_titulo="Proveedor";
		}
		elseif($as_tipo_destino=="B"){
			$ls_titulo="Beneficiario";
		}
		else
		{
			$ls_titulo="Ninguno";
			$ls_codigo="----------";
		}
		$la_data=array(array('name'=>'<b>Codigo</b> '.$ls_codigo.''),
		               array('name'=>'<b>'.$ls_titulo.'</b> '.$as_nomprobene.'' ));
		$la_columna=array('name'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'showLines'=>0, // Mostrar Líneas
						 'fontSize' => 9, // Tamaño de Letras
						 'shaded'=>2, // Sombra entre líneas
 						 'colGap'=>0.5, // separacion entre tablas
						 'shadeCol'=>array(0.9,0.9,0.9),
						 'shadeCol2'=>array(0.9,0.9,0.9), // Color de la sombra
						 'xOrientation'=>'center', // Orientación de la tabla
						 'xOrientation'=>'center', // Orientación de la tabla
						 'xPos'=>300, // Orientación de la tabla
						 'width'=>550, // Ancho de la tabla
						 'maxWidth'=>550); // Ancho Máximo de la tabla
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);
	}// end function uf_print_cabecera
	//--------------------------------------------------------------------------------------------------------------------------------

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_detalle($la_data,$io_pdf)
	{
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_print_detalle
		//		    Acess: private
		//	    Arguments: la_data // arreglo de información
		//	   			   io_pdf // Objeto PDF
		//    Description: función que imprime el detalle
		//	   Creado Por: Ing.Yozelin Barragán
		// Fecha Creación: 22/09/2006
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		global $io_pdf;

		$la_config=array('showHeadings'=>2, // Mostrar encabezados
						 'fontSize' => 8, // Tamaño de Letras
						 'titleFontSize' => 8,  // Tamaño de Letras de los títulos
						 'showLines'=>0, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'colGap'=>0.5, // separacion entre tablas
						 'width'=>550, // Ancho de la tabla
						 'maxWidth'=>550, // Ancho Máximo de la tabla
						 'xOrientation'=>'center', // Orientación de la tabla
						 'xPos'=>300, // Orientación de la tabla
						 'cols'=>array('pgmtica'=>array('justification'=>'center','width'=>65), // Justificación y ancho de la 
						               'cuenta'=>array('justification'=>'center','width'=>50), // Justificación y ancho de la 
						               'procede'=>array('justification'=>'center','width'=>45), // Justificación y ancho de la 
						               'comprobante'=>array('justification'=>'center','width'=>85), // Justificación y ancho de la 
						 			         'fecha'=>array('justification'=>'center','width'=>50), // Justificación y ancho de la 
						 			         'comprometido'=>array('justification'=>'right','width'=>85), // Justificación 
						 		      	   'causado'=>array('justification'=>'right','width'=>85),
									         'pagado'=>array('justification'=>'right','width'=>85))); // Justificación y ancho de la 

		$la_columnas=array('pgmtica'=>'<b>Programática</b>',
		                   'cuenta'=>'<b>Cuenta</b>',
		                   'procede'=>'<b>Procede</b>',
		                   'comprobante'=>'<b>Comprobante</b>',
						           'fecha'=>'<b>Fecha</b>',
						           'comprometido'=>'<b>Comprometido</b>',
						           'causado'=>'<b>Causado</b>',
						           'pagado'=>'<b>Pagado</b>');
						           
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
	}// end function uf_print_detalle
	//--------------------------------------------------------------------------------------------------------------------------------

	//--------------------------------------------------------------------------------------------------------------------------------
	function uf_print_pie_cabecera($ad_totalcomprometer,$ad_totalcausado,$ad_totalpagado,$io_pdf,$as_titulo)
	{
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function : uf_print_pie_cabecera
		//		    Acess : private
		//	    Arguments : ad_total // Total General
		//    Description : función que imprime el fin de la cabecera de cada página
		//	   Creado Por: Ing.Yozelin Barragán
		// Fecha Creación: 22/09/2006
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		global $io_pdf;

    $io_pdf->ezSetDy(8);

		$la_datat=array(array('name'=>'_____________________________________________________________________________________________________________________________________________'));
		
		$la_columna=array('name'=>'');
		
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 7, // Tamaño de Letras
						 'showLines'=>0, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'xOrientation'=>'center', // Orientación de la tabla
						 'xPos'=>305, // Orientación de la tabla
						 'width'=>560); // Ancho Máximo de la tabla
						 
		$io_pdf->ezTable($la_datat,$la_columna,'',$la_config);
		
		$la_data[]=array('total'=>'<b>'.$as_titulo.'</b> ',
		                 'comprometido'=>number_format($ad_totalcomprometer,2,',','.'),
		                 'causado'=>number_format($ad_totalcausado,2,',','.'),
						         'pagado'=>number_format($ad_totalpagado,2,',','.'));
						 
		$la_columnas=array('total'=>'','comprometido'=>'','causado'=>'','pagado'=>'');
		
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'fontSize' => 9, // Tamaño de Letras
						 'titleFontSize' => 9,  // Tamaño de Letras de los títulos
						 'showLines'=>0, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'colGap'=>0.5, // separacion entre tablas
						 'width'=>550, // Ancho de la tabla
						 'maxWidth'=>550, // Ancho Máximo de la tabla
						 'xOrientation'=>'center', // Orientación de la tabla
						 'xPos'=>300, // Orientación de la tabla
						 'cols'=>array('total'=>array('justification'=>'right','width'=>295), // Justificación y ancho de la 
						 			         'comprometido'=>array('justification'=>'right','width'=>85), // Justificación 
						 			         'causado'=>array('justification'=>'right','width'=>85),
									         'pagado'=>array('justification'=>'right','width'=>85))); // Justificación y ancho de la
									          
		$io_pdf->ezTable($la_data,$la_columnas,'',$la_config);
		$la_data=array(array('name'=>''));
		$la_columna=array('name'=>'');
		$la_config=array('showHeadings'=>0, // Mostrar encabezados
						 'showLines'=>0, // Mostrar Líneas
						 'shaded'=>0, // Sombra entre líneas
						 'width'=>630, // Ancho Máximo de la tabla
						 'xOrientation'=>'center'); // Orientación de la tabla
						 
		$io_pdf->ezTable($la_data,$la_columna,'',$la_config);
	}// end function uf_print_pie_cabecera
	
	//--------------------------------------------------------------------------------------------------------------------------------
		require_once("../../../shared/ezpdf/class.ezpdf.php");
		require_once("sigesp_spg_funciones_reportes.php");
		$io_function_report = new sigesp_spg_funciones_reportes();
    require_once("../../../shared/class_folder/class_funciones.php");
		$io_function=new class_funciones() ;
		require_once("../../../shared/class_folder/class_fecha.php");
		$io_fecha = new class_fecha();

	//-----------------------------------------------------------------------------------------------------------------------------
		require_once("sigesp_spg_class_ejecucion_de_compromisos.php");
		$io_report = new sigesp_spg_class_ejecucuion_de_compromisos();
	//------------------------------------------------------------------------------------------------------------------------------		
	
	//--------------------------------------------------  Parámetros para Filtar el Reporte  --------------------------------------
		$li_estmodest     = $_SESSION["la_empresa"]["estmodest"];
		$ls_loncodestpro1 = $_SESSION["la_empresa"]["loncodestpro1"];
		$ls_loncodestpro2 = $_SESSION["la_empresa"]["loncodestpro2"];
		$ls_loncodestpro3 = $_SESSION["la_empresa"]["loncodestpro3"];
		$ls_loncodestpro4 = $_SESSION["la_empresa"]["loncodestpro4"];
		$ls_loncodestpro5 = $_SESSION["la_empresa"]["loncodestpro5"];

/*		$ldt_fecdes = $io_function->uf_convertirdatetobd($_GET["txtfecdes"]);
		$ldt_fechas = $io_function->uf_convertirdatetobd($_GET["txtfechas"]);	
	  $ls_fechades=$io_function->uf_convertirfecmostrar($ldt_fecdes);
	  $ls_fechahas=$io_function->uf_convertirfecmostrar($ldt_fechas);
*/
		$ls_comprobante  = $_GET["txtcomprobante"];

	 /////////////////////////////////         SEGURIDAD               ////////////////////////////////////////////////////////////
	 $ls_desc_event="Solicitud de Reporte Ejecucucion de Compromisos desde la  Fecha ".$ldt_fecdes."  hasta ".$ldt_fechas;
	 $io_function_report->uf_load_seguridad_reporte("SPG","sigesp_vis_spg_reporte_compromisos_causados_parcialmente.html",$ls_desc_event);
	 ////////////////////////////////         SEGURIDAD               /////////////////////////////////////////////////////////////
	
	 //----------------------------------------------------  Parámetros del encabezado  ----------------------------------------------
		$ls_titulo="<b>EJECUCION DE COMPROMISOS</b> "; 
		$ls_fecha="<b> DESDE  ".$ls_fechades."   HASTA LA FECHA  ".$ls_fechahas." </b>";      
	 //--------------------------------------------------------------------------------------------------------------------------------
     $arrdatareporte    = array();	

     $data_compromisos  = $io_report->uf_obtener_compromisos($ls_comprobante);
     $monto_comprometido = 0;

//print_r($data_compromisos);
//print '<br><br>*';
//die(); 

     while(!$data_compromisos->EOF){
	     	$procede      = $data_compromisos->fields['procede'];
	     	$documento    = $data_compromisos->fields['documento'];
	     	$spg_cuenta   = $data_compromisos->fields['spg_cuenta'];
	     	$codestpro1   = $data_compromisos->fields['codestpro1'];
	     	$estcla       = $data_compromisos->fields['estcla'];
	     	$codestpro2   = $data_compromisos->fields['codestpro2'];
	     	$codestpro3   = $data_compromisos->fields['codestpro3'];
	     	$codestpro4   = $data_compromisos->fields['codestpro4'];
	     	$codestpro5   = $data_compromisos->fields['codestpro5'];
	    	$comprometido = $data_compromisos->fields['comprometido']; 
	    	$causado      = $data_compromisos->fields['causado'];
	    	$comprobante  = $data_compromisos->fields['comprobante'];
	    	 
	      $ls_programatica=substr($codestpro1,-$ls_loncodestpro1)."-".substr($codestpro2,-$ls_loncodestpro2)."-".substr($codestpro3,-$ls_loncodestpro3)."-".substr($codestpro4,-$ls_loncodestpro4)."-".substr($codestpro5,-$ls_loncodestpro5);

		    $arrdatareporte[] = array('codigo'=>$data_compromisos->fields['codigo'],
		    	                        'nombre'=>$data_compromisos->fields['nombre'],
		    							   					'tipo'=>$data_compromisos->fields['tipo_destino'],
                                  'pgmtica'=>$ls_programatica,
		    							   					'cuenta'=>$spg_cuenta,
		    							   					'procede'=>$procede,
		    							   					'comprobante'=>$data_compromisos->fields['comprobante'],
		    							   					'fecha'=>$io_function->uf_convertirfecmostrar($data_compromisos->fields['fecha']),
		    	 						   					'comprometido'=>$comprometido,
		    							   					'causado'=>$causado,
		    							   					'pagado'=>0,
		    							   					'fechaBD'=>$data_compromisos->fields['fecha']);

				if($causado>0){
	     		$data_pagado  = $io_report->uf_buscar_pagado($procede, $comprobante, $spg_cuenta, $codestpro1, $estcla, $codestpro2, $codestpro3, $codestpro4, $codestpro5);
	     		$ld_pagado    = 0;
	     		$ld_anulado   = 0;
		     		
	     		while(!$data_pagado->EOF){
	     			$procede_pa    = $data_pagado->fields['procede'];
	     			$comprobante_pa= $data_pagado->fields['comprobante'];
	     			$spg_cuenta_pa = $data_pagado->fields['spg_cuenta'];
	     			$codestpro1_pa = $data_pagado->fields['codestpro1'];
	     			$estcla_pa     = $data_pagado->fields['estcla'];
	     			$codestpro2_pa = $data_pagado->fields['codestpro2'];
	     			$codestpro3_pa = $data_pagado->fields['codestpro3'];
	     			$codestpro4_pa = $data_pagado->fields['codestpro4'];
	     			$codestpro5_pa = $data_pagado->fields['codestpro5'];
	     			$fecha_pa      = $data_pagado->fields['fecha'];
	     			$ld_pagado     = $data_pagado->fields['monto'];

				    $arrdatareporte[] = array('codigo'=>$data_compromisos->fields['codigo'],
				    	                        'nombre'=>$data_compromisos->fields['nombre'],
				    							   					'tipo'=>$data_compromisos->fields['tipo_destino'],
		                                  'pgmtica'=>$ls_programatica,
				    							   					'cuenta'=>$spg_cuenta_pa,
				    							   					'procede'=>$procede_pa,
				    							   					'comprobante'=>$comprobante_pa,
				    							   					'fecha'=>$io_function->uf_convertirfecmostrar($fecha_pa),
				    	 						   					'comprometido'=>0,
				    							   					'causado'=>0,
				    							   					'pagado'=>$ld_pagado,
				    							   					'fechaBD'=>$fecha_pa);

	//     			$ld_anulado = $ld_anulado + $io_report->uf_buscar_anulado($procede_pa, $documento_pa, $spg_cuenta_pa, $codestpro1_pa, $estcla_pa, $codestpro2_pa, $codestpro3_pa, $codestpro4_pa, $codestpro5_pa);
	     			$data_pagado->MoveNext();
	     		}	     		
	     		unset($data_pagado);
	      }
		    $data_compromisos->MoveNext();
     }
     unset($data_compromisos);
/*

     $data_causado  = $io_report->uf_obtener_causado($ls_comprobante);

     while($data_causado->EOF){
	     	$procede            = $data_causado->fields['procede'];
	     	$documento          = $data_causado->fields['documento'];
	     	$spg_cuenta         = $data_causado->fields['spg_cuenta'];
	     	$codestpro1         = $data_causado->fields['codestpro1'];
	     	$estcla             = $data_causado->fields['estcla'];
	     	$codestpro2         = $data_causado->fields['codestpro2'];
	     	$codestpro3         = $data_causado->fields['codestpro3'];
	     	$codestpro4         = $data_causado->fields['codestpro4'];
	     	$codestpro5         = $data_causado->fields['codestpro5'];
	    	$monto_causado      = $data_causado->fields['monto'];     
	
		    $arrdatareporte[] = array('codigo'=>$data_compromisos->fields['codigo'],
		    	                        'nombre'=>$data_compromisos->fields['nombre'],
		    							   					'tipo'=>$data_compromisos->fields['tipo_destino'],
		    							   					'cuenta'=>$spg_cuenta,
		    							   					'comprobante'=>$data_compromisos->fields['documento'],
		    							   					'fecha'=>$io_function->uf_convertirfecmostrar($data_compromisos->fields['fecha']),
		    	 						   					'comprometido'=>0,
		    							   					'causado'=>$monto_causado,
		    							   					'pagado'=>0,
		    							   					'fechaBD'=>$data_compromisos->fields['fecha']);
	
		    $data_compromisos->MoveNext();
     }
     unset($data_causado);


 
     		$ld_total_pagado  = 0;
     		$ld_total_anulado = 0;
     		
     		while(!$data_causado->EOF){
				  $procede_ca    = $data_causado->fields['procede'];
	     		$documento_ca  = $data_causado->fields['documento'];
	     		$spg_cuenta_ca = $data_causado->fields['spg_cuenta'];
	     		$codestpro1_ca = $data_causado->fields['codestpro1'];
	     		$estcla_ca     = $data_causado->fields['estcla'];
	     		$codestpro2_ca = $data_causado->fields['codestpro2'];
	     		$codestpro3_ca = $data_causado->fields['codestpro3'];
	     		$codestpro4_ca = $data_causado->fields['codestpro4'];
	     		$codestpro5_ca = $data_causado->fields['codestpro5'];
	     		
	     		$data_pagado  = $io_report->uf_buscar_pagado($procede_ca, $documento_ca, $spg_cuenta_ca, $codestpro1_ca, $estcla_ca, $codestpro2_ca, $codestpro3_ca, $codestpro4_ca, $codestpro5_ca);
	     		$ld_pagado    = 0;
	     		$ld_anulado   = 0;
	     		
	     		while(!$data_pagado->EOF){
	     			$procede_pa    = $data_pagado->fields['procede'];
	     			$documento_pa  = $data_pagado->fields['documento'];
	     			$spg_cuenta_pa = $data_pagado->fields['spg_cuenta'];
	     			$codestpro1_pa = $data_pagado->fields['codestpro1'];
	     			$estcla_pa     = $data_pagado->fields['estcla'];
	     			$codestpro2_pa = $data_pagado->fields['codestpro2'];
	     			$codestpro3_pa = $data_pagado->fields['codestpro3'];
	     			$codestpro4_pa = $data_pagado->fields['codestpro4'];
	     			$codestpro5_pa = $data_pagado->fields['codestpro5'];
	     			$ld_pagado     = $ld_pagado + $data_pagado->fields['monto'];
	     			
	     			$ld_anulado = $ld_anulado + $io_report->uf_buscar_anulado($procede_pa, $documento_pa, $spg_cuenta_pa, $codestpro1_pa, $estcla_pa, $codestpro2_pa, $codestpro3_pa, $codestpro4_pa, $codestpro5_pa);
	     			$data_pagado->MoveNext();
	     		}	     		
	     		unset($data_pagado);
	     		
	     		
	     		$ld_total_pagado  = $ld_total_pagado  + $ld_pagado;
	     		$ld_total_anulado = $ld_total_anulado + $ld_anulado;
	     		$data_causado->MoveNext();
	     	}
	     	$ld_total_pagado = $ld_total_pagado + $ld_total_anulado;
	     	unset($data_causado);
	     	$arrdatareporte[] = array('codigo'=>$data_compromisos->fields['codigo'],
	     		                        'nombre'=>$data_compromisos->fields['nombre'],
	     								   					'tipo'=>$data_compromisos->fields['tipo_destino'],
	     								   					'cuenta'=>$spg_cuenta,
	     								   					'comprobante'=>$data_compromisos->fields['documento'],
	     								   					'fecha'=>$io_function->uf_convertirfecmostrar($data_compromisos->fields['fecha']),
	     		 						   					'comprometido'=>$monto_comprometido,
	     								   					'causado'=>$resultado[0],
	     								   					'pagado'=>$ld_total_pagado,
	     								   					'fechaBD'=>$data_compromisos->fields['fecha']);

//	    }
	    
	    unset($resultado);
*/
    
//print_r($arrdatareporte);


//die();
     
   if(empty($arrdatareporte)) // No hay registros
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
		$io_pdf=new Cezpdf('LETTER','portrait'); // Instancia de la clase PDF
		$io_pdf->selectFont('../../../shared/ezpdf/fonts/Helvetica.afm'); // Seleccionamos el tipo de letra
		$io_pdf->ezSetCmMargins(2,2,2,2); // Configuración de los margenes en centímetros
		uf_print_encabezado_pagina($ls_titulo,$ls_fecha,$io_pdf); // Imprimimos el encabezado de la página
		$io_pdf->ezStartPageNumbers(570,20,8,'','',1); // Insertar el número de página

		$ld_total_comprometer=0;
	  $ld_total_causado=0;
	  $ld_total_pagado=0;

		$ld_sub_total_comprometer=0;
		$ld_sub_total_causado=0;
		$ld_sub_total_pagado=0;
	
		$li_control        = 0;
		$li_causadoparcial = count($arrdatareporte);
		$spg_cuenta_ant='';
		
		foreach ($arrdatareporte as $causadoparcial) {
			$ls_codprobene  = $causadoparcial['codigo'];
			$ls_pgmtica     = $causadoparcial['pgmtica'];	
			$ls_spg_cuenta  = $causadoparcial['cuenta'];
			$ls_procede     = $causadoparcial['procede'];
			$ls_proc_comp   = $causadoparcial['comprobante'];
			$ldt_fecha      = $causadoparcial['fecha'];
			$ld_comprometido= $causadoparcial['comprometido'];
			$ld_causado     = $causadoparcial['causado'];
			$ld_pagado      = $causadoparcial['pagado'];
			
			$ld_total_comprometer     = $ld_total_comprometer + $ld_comprometido;
	   	$ld_total_causado         = $ld_total_causado + $ld_causado;
	    $ld_total_pagado          = $ld_total_pagado  + $ld_pagado;
						
			if($spg_cuenta_ant == ''){
        $spg_cuenta_ant    = $ls_spg_cuenta;
				$ls_nomprobene     = $causadoparcial['nombre'];
				$ls_tipo_destino   = $causadoparcial['tipo'];
				
				uf_print_cabecera($ls_codprobene,$ls_nomprobene,$ls_tipo_destino,$io_pdf);
				
				$la_data[] = array('pgmtica'=>$ls_pgmtica,
				                   'cuenta'=>$ls_spg_cuenta,
				                   'procede'=>$ls_procede,
				                   'comprobante'=>$ls_proc_comp,
				                   'fecha'=>$ldt_fecha,
				                   'comprometido'=>number_format($ld_comprometido,2,",","."),
				                   'causado'=>number_format($ld_causado,2,",","."),
				                   'pagado'=>number_format($ld_pagado,2,",","."));
				               
				$ld_sub_total_comprometer = $ld_sub_total_comprometer + $ld_comprometido;
				$ld_sub_total_causado     = $ld_sub_total_causado + $ld_causado;
				$ld_sub_total_pagado      = $ld_sub_total_pagado + $ld_pagado;
			}
			else if($spg_cuenta_ant == $ls_spg_cuenta){
				$la_data[] = array('pgmtica'=>$ls_pgmtica,
				                   'cuenta'=>$ls_spg_cuenta,
				                   'procede'=>$ls_procede,
				                   'comprobante'=>$ls_proc_comp,
				                   'fecha'=>$ldt_fecha,
				                   'comprometido'=>number_format($ld_comprometido,2,",","."),
				                   'causado'=>number_format($ld_causado,2,",","."),
				                   'pagado'=>number_format($ld_pagado,2,",","."));
				                  
				$ld_sub_total_comprometer = $ld_sub_total_comprometer + $ld_comprometido;
				$ld_sub_total_causado     = $ld_sub_total_causado + $ld_causado;
				$ld_sub_total_pagado      = $ld_sub_total_pagado + $ld_pagado;
				$ls_codprobene_ant = $ls_codprobene;
			}
			else{
				uf_print_detalle($la_data,$io_pdf); // Imprimimos el detalle
				uf_print_pie_cabecera($ld_sub_total_comprometer,$ld_sub_total_causado,$ld_sub_total_pagado,$io_pdf,"Total Bs.");
				$ld_sub_total_comprometer = 0;
				$ld_sub_total_causado     = 0;
				$ld_sub_total_pagado      = 0;
				$ld_sub_total_comprometer = $ld_sub_total_comprometer + $ld_comprometido;
				$ld_sub_total_causado     = $ld_sub_total_causado + $ld_causado;
				$ld_sub_total_pagado      = $ld_sub_total_pagado + $ld_pagado;
				unset($la_data);
				
				//nuevo encabezado
				$ls_nomprobene     = ''; //$causadoparcial['nombre'];
				$ls_tipo_destino   = ''; //$causadoparcial['tipo'];
				
//				uf_print_cabecera($ls_codprobene,$ls_nomprobene,$ls_tipo_destino,$io_pdf);

				$la_data[] = array('pgmtica'=>$ls_pgmtica,
				                   'cuenta'=>$ls_spg_cuenta,
				                   'procede'=>$ls_procede,
				                   'comprobante'=>$ls_proc_comp,
				                   'fecha'=>$ldt_fecha,
				                   'comprometido'=>number_format($ld_comprometido,2,",","."),
				                   'causado'=>number_format($ld_causado,2,",","."),
				                   'pagado'=>number_format($ld_pagado,2,",","."));
				
				$spg_cuenta_ant = $ls_spg_cuenta;
			}
			
			if($li_control+2>$li_causadoparcial){
				uf_print_detalle($la_data,$io_pdf); // Imprimimos el detalle
				uf_print_pie_cabecera($ld_sub_total_comprometer,$ld_sub_total_causado,$ld_sub_total_pagado,$io_pdf,"Total Bs.");
				uf_print_pie_cabecera($ld_total_comprometer,$ld_total_causado,$ld_total_pagado,$io_pdf,"Total General");
				unset($la_data);
			}
			
			$li_control++;
		}
		
			
		$io_pdf->ezStopPageNumbers(1,1);
		if (isset($d) && $d)
		{
			$ls_pdfcode = $io_pdf->ezOutput(1);
		  	$ls_pdfcode = str_replace("\n","\n<br>",htmlspecialchars($ls_pdfcode));
		  	echo '<html><body>';
		  	echo trim($ls_pdfcode);
		  	echo '</body></html>';
		}
		else
		{
			$io_pdf->ezStream();
		}
		unset($io_pdf);
	}
	
	unset($arrdatareporte);
	unset($la_data);
	unset($io_report);
	unset($io_funciones);
	unset($io_function_report);
	unset($io_fecha);
?> 