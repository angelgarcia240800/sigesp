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
	function uf_insert_seguridad($as_titulo,$as_desnom,$as_periodo)
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//       Function: uf_insert_seguridad
		//		   Access: private 
		//	    Arguments: as_titulo // Título del reporte
		//	    		   as_desnom // descripción de la nómina
		//	    		   as_periodo // período actual de la nómina
		//    Description: función que guarda la seguridad de quien generó el reporte
		//	   Creado Por: Ing. Yesenia Moreno
		// Fecha Creación: 27/04/2006 
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		global $io_fun_nomina;
		$ls_descripcion="Generó el Reporte ".$as_titulo.". Para ".$as_desnom.". ".$as_periodo;
		$lb_valido=$io_fun_nomina->uf_load_seguridad_reporte("SNR","sigesp_snorh_r_aportepatronal.php",$ls_descripcion);
		return $lb_valido;
	}
	//-----------------------------------------------------------------------------------------------------------------------------------


	//---------------------------------------------------------------------------------------------------------------------------
	// para crear el libro excel
	
	require_once ("../../shared/writeexcel/class.writeexcel_workbookbig.inc.php");
	require_once ("../../shared/writeexcel/class.writeexcel_worksheet.inc.php");

	$logo = substr($_SESSION["ls_logo"],0,-3)."bmp";

	$lo_archivo = tempnam("/tmp", "listado_personal.xls");
	$lo_libro = &new writeexcel_workbookbig($lo_archivo);
	$lo_hoja = &$lo_libro->addworksheet();
	$lo_hoja->hide_gridlines(2);
	$lo_hoja->set_margins(0.5);
	$lo_hoja->repeat_rows(0, 5);
//	$lo_hoja->insert_bitmap('A1', '../../shared/imagebank/'.$logo,0.2,0.15);


/*	$lo_asign->set_landscape();
	$lo_hoja->set_print_scale(95);
*/	
	//---------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------  Instancia de las clases  ------------------------------------------------
	require_once("sigesp_snorh_class_report.php");
	$io_report=new sigesp_snorh_class_report();
	require_once("../../shared/class_folder/class_funciones.php");
	$io_funciones=new class_funciones();				
	require_once("../class_folder/class_funciones_nomina.php");
	$io_fun_nomina=new class_funciones_nomina();
	require_once("../../shared/class_folder/class_fecha.php");
	$io_fecha=new class_fecha();
	//----------------------------------------------------  Parámetros del encabezado  -----------------------------------------------
	$ls_titulo="Retenciones y Aportes Patronales";
	//--------------------------------------------------  Parámetros para Filtar el Reporte  -----------------------------------------
	$lb_anio_dist=0;
	$ls_codnomdes=$io_fun_nomina->uf_obtenervalor_get("codnomdes","");
	$ls_codnomhas=$io_fun_nomina->uf_obtenervalor_get("codnomhas","");
	$ls_codconc=$io_fun_nomina->uf_obtenervalor_get("codconc","");
	$ls_nomcon=$io_fun_nomina->uf_obtenervalor_get("nomcon","");
	$ls_anodes=$io_fun_nomina->uf_obtenervalor_get("anodes","");
	$ls_mesdes=$io_fun_nomina->uf_obtenervalor_get("mesdes","");
	$ls_anohas=$io_fun_nomina->uf_obtenervalor_get("anohas","");
	$ls_meshas=$io_fun_nomina->uf_obtenervalor_get("meshas","");
	$ls_perdes=$io_fun_nomina->uf_obtenervalor_get("perdes","");
	$ls_anio_real_des=$io_report->uf_obtener_anio_real($ls_codnomdes,$ls_perdes);
	if ($ls_anio_real_des < $ls_anodes)
	{
		$lb_anio_dist=1;
	}
	$ls_perhas=$io_fun_nomina->uf_obtenervalor_get("perhas","");
	$ls_orden=$io_fun_nomina->uf_obtenervalor_get("orden","1");
	$ls_conceptocero=$io_fun_nomina->uf_obtenervalor_get("conceptocero","");
	$ls_tiporeporte=$io_fun_nomina->uf_obtenervalor_get("tiporeporte",0);
	$ls_subnomdes=$io_fun_nomina->uf_obtenervalor_get("codsubnomdes","");
	$ls_subnomhas=$io_fun_nomina->uf_obtenervalor_get("codsubnomhas","");
	global $ls_tiporeporte;
	$ls_bolivares="Bs.";
	if($ls_tiporeporte==1)
	{
		require_once("sigesp_snorh_class_reportbsf.php");
		$io_report=new sigesp_snorh_class_reportbsf();
		$ls_bolivares="Bs.F.";
	}
	$ls_rango= "Nómina Desde: ".$ls_codnomdes." Nómina Hasta: ".$ls_codnomhas;
	if($ls_anodes==$ls_anohas)
	{
		$ls_des_ano=$ls_anodes;
	}
	else
	{
		$ls_des_ano=$ls_anodes." al ".$ls_anohas;
	}
	if($ls_mesdes==$ls_meshas)
	{
		$ls_des_mes=$io_fecha->uf_load_nombre_mes($ls_mesdes);
	}
	else
	{
		$ls_des_mes=$io_fecha->uf_load_nombre_mes($ls_mesdes)." a ".$io_fecha->uf_load_nombre_mes($ls_meshas);
	}
	if($ls_perdes==$ls_perhas)
	{
		$ls_des_periodo=$ls_perdes;
	}
	else
	{
		$ls_des_periodo=$ls_perdes." al ".$ls_perhas;
	}
	
	$ls_periodo= "Año: ".$ls_des_ano." Mes: ".$ls_des_mes." - Período ".$ls_des_periodo;
	//--------------------------------------------------------------------------------------------------------------------------------
	$lb_valido=uf_insert_seguridad($ls_titulo,$ls_rango,$ls_periodo); // Seguridad de Reporte
	if($lb_valido)
	{
		$lb_valido=$io_report->uf_aportepatronal_personal($ls_codnomdes,$ls_codnomhas,$ls_anodes,$ls_mesdes,$ls_anohas,$ls_meshas,
														  $ls_perdes,$ls_perhas,$ls_codconc,$ls_conceptocero,$ls_subnomdes,$ls_subnomhas,$ls_orden,$lb_anio_dist); // Cargar el DS con los datos del reporte
	}
	if($lb_valido==false) // Existe algún error ó no hay registros
	{
		print("<script language=JavaScript>");
		print(" alert('No hay nada que Reportar');"); 
		//print(" close();");
		print("</script>");
	}
	else  // Imprimimos el reporte
	{
		//-------formato para el reporte----------------------------------------------------------
		$lo_encabezado= &$lo_libro->addformat();
		$lo_encabezado->set_bold();
		$lo_encabezado->set_font("Arial");
		$lo_encabezado->set_align('center');
		$lo_encabezado->set_size('11');
		
		$lo_titulo= &$lo_libro->addformat();
		$lo_titulo->set_bold();
		$lo_titulo->set_font("Arial");
		$lo_titulo->set_align('left');
		$lo_titulo->set_size('9');		

		$lo_titulo2= &$lo_libro->addformat();
		$lo_titulo2->set_bold();
		$lo_titulo2->set_font("Arial");
		$lo_titulo2->set_align('center');
		$lo_titulo2->set_size('9');		
		
		$lo_datacenter= &$lo_libro->addformat();
		$lo_datacenter->set_bold();
		$lo_datacenter->set_text_wrap();
		$lo_datacenter->set_font("Arial");
		$lo_datacenter->set_align('center');
		$lo_datacenter->set_size('7');
		$lo_datacenter->set_border(1);
		
		$lo_dataleft= &$lo_libro->addformat();
		$lo_dataleft->set_text_wrap();
		$lo_dataleft->set_font("Arial");
		$lo_dataleft->set_align('left');
		$lo_dataleft->set_size('8');
		$lo_dataleft->set_border(1);

		$lo_dataleft1= &$lo_libro->addformat();
		$lo_dataleft1->set_bold();
		$lo_dataleft1->set_text_wrap();
		$lo_dataleft1->set_font("Arial");
		$lo_dataleft1->set_align('left');
		$lo_dataleft1->set_size('9');
		$lo_dataleft1->set_bg_color('silver');
		
		$lo_dataright= &$lo_libro->addformat(array(num_format => '#,##0.00'));
		$lo_dataright->set_font("Arial");
		$lo_dataright->set_align('right');
		$lo_dataright->set_size('8');
		$lo_dataright->set_border(1);

		$lo_dataright1= &$lo_libro->addformat(array(num_format => '#,##0.00'));
		$lo_dataright1->set_bold();
		$lo_dataright1->set_font("Arial");
		$lo_dataright1->set_align('right');
		$lo_dataright1->set_size('8');
		$lo_dataright1->set_border(1);
		
		$lo_dataright3= &$lo_libro->addformat();
		$lo_dataright3->set_bold();
		$lo_dataright3->set_font("Arial");
		$lo_dataright3->set_align('right');
		$lo_dataright3->set_size('9');
		$lo_dataright3->set_bg_color('aqua');
		
//		$lo_dataright3->set_border(1);

		$lo_dataright2= &$lo_libro->addformat(array(num_format => '#,##'));
		$lo_dataright2->set_font("Arial");
		$lo_dataright2->set_align('right');
		$lo_dataright2->set_size('8');
		$lo_dataright2->set_border(1);

		$lo_fecha1= &$lo_libro->addformat();
		$lo_fecha1->set_font("Arial");
		$lo_fecha1->set_align('right');
		$lo_fecha1->set_size('7');

		$lo_fecha2= &$lo_libro->addformat();
		$lo_fecha2->set_font("Arial");
		$lo_fecha2->set_align('left');
		$lo_fecha2->set_size('7');
		
		$lo_hoja->set_column(0,0,4);
		$lo_hoja->set_column(1,1,9);
		$lo_hoja->set_column(2,2,35);
		$lo_hoja->set_column(3,3,10);
		$lo_hoja->set_column(4,4,10);
		$lo_hoja->set_column(5,5,10);
		$lo_hoja->set_column(6,6,10);
		
		//---------------------------------------------------------------------------------------------
		
		$lo_hoja->write(0,2,$ls_titulo,$lo_encabezado);
		$lo_hoja->write(1,2,$ls_rango,$lo_titulo2);
		$lo_hoja->write(2,2,$ls_periodo,$lo_titulo2);
		
		$lo_hoja->merge_cells(0,2,0,5);
		$lo_hoja->merge_cells(1,2,1,5);
		$lo_hoja->merge_cells(2,2,2,5);
		
		$lo_hoja->write(0, 6, date("d/m/Y"),$lo_fecha2);
		$lo_hoja->write(1, 6, date("h:i a"),$lo_fecha2);
		
		$lo_hoja->write(4,0,"Concepto ",$lo_dataright3);
		$lo_hoja->merge_cells(4,0,4,1);
		
		$lo_hoja->write(4,2,$ls_codconc .' - '.$ls_nomcon,$lo_dataleft1);
		$lo_hoja->merge_cells(4,2,4,6);

		$lo_hoja->write(5,0,'Nro.',$lo_datacenter);
		$lo_hoja->write(5,1,'Cédula',$lo_datacenter);
		$lo_hoja->write(5,2,'Apellidos y Nombres',$lo_datacenter);
		$lo_hoja->write(5,3,'Sueldo Mensual',$lo_datacenter);
		$lo_hoja->write(5,4,'Empleado',$lo_datacenter);
		$lo_hoja->write(5,5,'Patrón',$lo_datacenter);
		$lo_hoja->write(5,6,'Total',$lo_datacenter);
		
		$li_row=5;

		$li_totrow=$io_report->DS->getRowCount("cedper");
		$li_totper=0;
		$li_totpat=0;


		switch($ls_codconc)
		{
			case "0000000400": // S.S.O
				$li_porc = 4;
				break;

			case "0000000410": // L.R.P.E.
				$li_porc = 0.5;
				break;

			case "0000000420": // L.R.P.V.H.
				$li_porc = 1;
				break;

			case "0000000430": // F.F.P.
				$li_porc = 3;
				break;

			case "0000000700": // Caja de Ahorro
				$li_porc = 12;
				break;

		}
		
		for($li_i=1;$li_i<=$li_totrow;$li_i++)
		{
			$ls_cedper=$io_report->DS->data["cedper"][$li_i];
			
			$ls_nomper=$io_report->DS->data["apeper"][$li_i].", ".$io_report->DS->data["nomper"][$li_i];

			$li_personal=abs($io_report->DS->data["personal"][$li_i]);
			$li_patron=abs($io_report->DS->data["patron"][$li_i]);
			$li_sueldo=abs($io_report->DS->data["personal"][$li_i])*100/$li_porc;

			$li_total=abs($io_report->DS->data["personal"][$li_i]+$io_report->DS->data["patron"][$li_i]);

			$li_totper=$li_totper+abs($io_report->DS->data["personal"][$li_i]);
			$li_totpat=$li_totpat+abs($io_report->DS->data["patron"][$li_i]);
			$li_totalgeneral=$li_totper+$li_totpat;

			$li_row++;
			$lo_hoja->set_row(20);
			$lo_hoja->write($li_row,0,$li_i,$lo_dataright2);
			$lo_hoja->write($li_row,1,$ls_cedper,$lo_dataright2);
			$lo_hoja->write($li_row,2,$ls_nomper,$lo_dataleft);
			$lo_hoja->write($li_row,3,$li_sueldo,$lo_dataright);
			$lo_hoja->write($li_row,4,$li_personal,$lo_dataright);
			$lo_hoja->write($li_row,5,$li_patron,$lo_dataright);
			$lo_hoja->write($li_row,6,$li_total,$lo_dataright);

		}

		$li_row++;

		$lo_hoja->write($li_row,0,"",$lo_dataright1);
		$lo_hoja->write($li_row,1,"",$lo_dataright1);
		$lo_hoja->write($li_row,2,"",$lo_dataright1);
		$lo_hoja->write($li_row,3,"",$lo_dataright1);
		$lo_hoja->write($li_row,4,"",$lo_dataright1);
		$lo_hoja->write($li_row,5,"",$lo_dataright1);
		$lo_hoja->write($li_row,6,"",$lo_dataright1);

		$lo_hoja->write($li_row,0,"Total Aporte Bs.",$lo_dataright1);
		
		$lo_hoja->merge_cells($li_row,0,$li_row,3);

		$lo_hoja->write($li_row,4,$li_totper,$lo_dataright1);
		$lo_hoja->write($li_row,5,$li_totpat,$lo_dataright1);
		$lo_hoja->write($li_row,6,$li_totalgeneral,$lo_dataright1);


		$io_report->DS->resetds("cedper");

		$lo_libro->close();
		header("Content-Type: application/x-msexcel; name=\"consolidado_de_conceptos.xls\"");
		header("Content-Disposition: inline; filename=\"consolidado_de_conceptos.xls\"");
		$fh=fopen($lo_archivo, "rb");
		fpassthru($fh);
		unlink($lo_archivo);
		print("<script language=JavaScript>");
		print(" close();");
		print("</script>");

	}
	unset($io_report);
	unset($io_funciones);
	unset($io_fun_nomina);
?> 
