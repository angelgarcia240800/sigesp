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
	
	}// end function uf_print_encabezado_pagina
	//-----------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_print_detalle($la_data)
	{

	}// end function uf_print_detalle_cuentas
	//-----------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_print_totales($la_data)
	{
	
	}// end function uf_print_detalle_cuentas
	//-----------------------------------------------------------------------------------------------------------------------------------

	//---------------------------------------------------------------------------------------------------------------------------
	// para crear el libro excel
		require_once ("../../shared/writeexcel/class.writeexcel_workbookbig.inc.php");
		require_once ("../../shared/writeexcel/class.writeexcel_worksheet.inc.php");
		$lo_archivo =  tempnam("/tmp", "sigesp_sob_rpp_listadoobras_excel.xls");

		$logo = substr($_SESSION["ls_logo"],0,-3)."bmp";		
		
		$lo_libro = &new writeexcel_workbookbig($lo_archivo);

		$lo_hoja = &$lo_libro->addworksheet();
		$lo_hoja->set_landscape();
		$lo_hoja->set_margins(0.4);
		$lo_hoja->set_print_scale(68);
		$lo_hoja->hide_gridlines(1);
		$lo_hoja->center_horizontally();
		//$lo_hoja->insert_bitmap('A1', '../../shared/imagebank/'.$logo,0.15,0.07);
		$lo_hoja->repeat_rows(0, 3);
		$lo_hoja->set_footer('&RPágina &P de &N',0.2);

		$lo_hoja2 = &$lo_libro->addworksheet();
		$lo_hoja2->set_landscape();
		$lo_hoja2->set_margins(0.4);
		$lo_hoja2->set_print_scale(68);
		$lo_hoja2->hide_gridlines(1);
		$lo_hoja2->center_horizontally();

/*
		$lo_hoja3 = &$lo_libro->addworksheet();
		$lo_hoja3->set_landscape();
		$lo_hoja3->set_margins(0.4);
		$lo_hoja3->set_print_scale(68);
		$lo_hoja3->hide_gridlines(1);
		$lo_hoja3->center_horizontally();
*/	
	//---------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------  Instancia de las clases  ------------------------------------------------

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
	$ls_coddes=$io_fun_sob->uf_obtenervalor_get("coddes","");
	$ls_codhas=$io_fun_sob->uf_obtenervalor_get("codhas","");
	$ls_fecregdes=$io_fun_sob->uf_obtenervalor_get("fecregdes","");
	$ls_fecreghas=$io_fun_sob->uf_obtenervalor_get("fecreghas","");
	$ls_codorgeje=$io_fun_sob->uf_obtenervalor_get("codorgeje","");
	$ls_porejecutar=$io_fun_sob->uf_obtenervalor_get("porejecutar","");
		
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
	$ls_nomemp=$_SESSION["la_empresa"]["nombre"];

	$ls_titulo='LISTADO RESUMEN DE EJECUCIÓN DE OBRAS';
	$ls_fecha=date("d/m/Y");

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
			//Definimos los formatos que vamos a usar en el reporte
			$lo_encabezado= &$lo_libro->addformat();
//			$lo_encabezado->set_bold();
			$lo_encabezado->set_font("Arial");
			$lo_encabezado->set_align('center');
			$lo_encabezado->set_size('11');
			
			$lo_titulo= &$lo_libro->addformat();
			$lo_titulo->set_bold();
			$lo_titulo->set_font("Arial");
			$lo_titulo->set_align('center');
			$lo_titulo->set_size('11');
			
			$lo_titulo_l= &$lo_libro->addformat();
			$lo_titulo_l->set_bold();
			$lo_titulo_l->set_font("Arial");
			$lo_titulo_l->set_align('left');
			$lo_titulo_l->set_size('9');
			
			$lo_titulo_r= &$lo_libro->addformat();
			$lo_titulo_r->set_bold();
			$lo_titulo_r->set_font("Arial");
			$lo_titulo_r->set_align('right');
			$lo_titulo_r->set_size('9');
			$lo_titulo_r->set_border(1);

			$lo_titulo_r2= &$lo_libro->addformat();
			$lo_titulo_r2->set_font("Arial");
			$lo_titulo_r2->set_align('right');
			$lo_titulo_r2->set_size('8');
			
			$lo_datacenter= &$lo_libro->addformat();
			$lo_datacenter->set_font("Arial");
			$lo_datacenter->set_bold();
			$lo_datacenter->set_align('center');
			$lo_datacenter->set_size('9');
			$lo_datacenter->set_border(1);
			
			$lo_datacenterc= &$lo_libro->addformat();
			$lo_datacenterc->set_font("Arial");
			$lo_datacenterc->set_align('center');
			$lo_datacenterc->set_align('top');
			$lo_datacenterc->set_size('9');
			$lo_datacenterc->set_border(1);
			
			$lo_dataleft= &$lo_libro->addformat();
			$lo_dataleft->set_text_wrap();
			$lo_dataleft->set_font("Arial");
			$lo_dataleft->set_align('left');
			$lo_dataleft->set_align('top');
			$lo_dataleft->set_size('9');
			$lo_dataleft->set_border(1);
			
			$lo_dataright= &$lo_libro->addformat(array(num_format => '#,##0.00'));
			$lo_dataright->set_font("Arial");
			$lo_dataright->set_align('right');
			$lo_dataright->set_align('top');
			$lo_dataright->set_size('9');
			$lo_dataright->set_border(1);

			$lo_dataright2= &$lo_libro->addformat(array(num_format => '#,##0.00'));
			$lo_dataright2->set_font("Arial");
			$lo_dataright2->set_bold();
			$lo_dataright2->set_align('right');
			$lo_dataright2->set_size('10');
			$lo_dataright2->set_border(1);

			$lo_dataright3= &$lo_libro->addformat(array(num_format => '#,##0.00'));
			$lo_dataright3->set_font("Arial");
			$lo_dataright3->set_align('right');
			$lo_dataright3->set_align('top');
			$lo_dataright3->set_size('9');
			$lo_dataright3->set_bold();
			$lo_dataright3->set_border(1);
			
			$lo_dataright3->set_num_format('#,##0.00;[Red]-#,##0.00;[Green]#,##0.00');

			//Definimos el ancho de las columnas
			$lo_hoja->set_column(0,0,25);//nombre proveedor/beneficiario
			$lo_hoja->set_column(1,1,40);//Descripcion de la obra
			$lo_hoja->set_column(2,2,15);//Codigo de Contrato
			$lo_hoja->set_column(3,8,18);//Montos
	
			$lo_hoja->write(0, 1, $ls_nomemp,$lo_encabezado);
			$lo_hoja->write(1, 1, $ls_titulo,$lo_titulo);
			$lo_hoja->write(1, 8, $ls_fecha,$lo_titulo_r2);

			$lo_hoja->merge_cells(0,1,0,7);
			$lo_hoja->merge_cells(1,1,1,7);

			$lo_hoja->write(3, 0,"Contratista",$lo_datacenter);
			$lo_hoja->write(3, 1,"Obra", $lo_datacenter);
			$lo_hoja->write(3, 2,"Contrato",$lo_datacenter);
			$lo_hoja->write(3, 3,"Total Contrato", $lo_datacenter);
			$lo_hoja->write(3, 4,"Total Anticipos",$lo_datacenter);
			$lo_hoja->write(3, 5,"Total Amortizado", $lo_datacenter);
			$lo_hoja->write(3, 6, "Total Valuaciones",$lo_datacenter);
			$lo_hoja->write(3, 7,"Total Variacion", $lo_datacenter);
			$lo_hoja->write(3, 8,"Total por Ejecutar", $lo_datacenter);

			$lo_hoja2->write(3, 0,"contrato", $lo_datacenter);
			$lo_hoja2->write(3, 1,"cod_pro", $lo_datacenter);
			$lo_hoja2->write(3, 2,"codestpro1", $lo_datacenter);
			$lo_hoja2->write(3, 3,"codestpro2", $lo_datacenter);
			$lo_hoja2->write(3, 4,"codestpro3", $lo_datacenter);
			$lo_hoja2->write(3, 5,"codestpro4", $lo_datacenter);
			$lo_hoja2->write(3, 6,"codestpro5", $lo_datacenter);
			$lo_hoja2->write(3, 7,"spg_cuenta", $lo_datacenter);
			$lo_hoja2->write(3, 8,"iva", $lo_datacenter);
			$lo_hoja2->write(3, 9,"montobase", $lo_datacenter);
			$lo_hoja2->write(3,10,"montoiva", $lo_datacenter);
			
			$li_s=0;
			$ls_codobranterior="";
			$li_numcon=1;
			$li_montotcon=0;
			$li_montotant=0;
			$li_amortizado=0;
			$li_montotval=0;
			$li_montotvar=0;
			$li_montotporcob=0;
			$li_fila=3;
			$ls_plurianual = "'CP-E-059-O-2020','CD-E-017-O-2020','CP-E-016-O-2020','CP-E-115-O-2020','CP-E-001-O-2020','CP-E-116-O-2020','CP-E-100-O-2020','CP-E-017-I-2020','CP-E-001-I-20A1','CP-E-100-I-2020','CP-E-116-I-2020','CP-E-115-I-2020','CP-E-016-I-2020','CP-E-059-I-2020'";
			
			while(!$io_report->rs_data->EOF)
			{			
				$li_s++;
				$ls_codobr=$io_report->rs_data->fields["codobr"];
				$ls_desobr=$io_report->rs_data->fields["desobr"];
				$ls_nompro=$io_report->rs_data->fields["nompro"];
				$ls_despai=$io_report->rs_data->fields["despai"];
				$ls_desest=$io_report->rs_data->fields["desest"];
				$ls_desmun=$io_report->rs_data->fields["desmun"];
				$ls_despar=$io_report->rs_data->fields["despar"];
				$ls_descom=$io_report->rs_data->fields["descom"];
				$ls_ubicacion=$ls_despai." - ".$ls_desest." - ".$ls_desmun." - ".$ls_despar." - ".$ls_descom;
				$li_monto=$io_report->rs_data->fields["monto"];
				
				$ls_contrato=$io_report->rs_data->fields["codcon"];
				$li_valuaciones=$io_report->rs_data->fields["valuacion"];
				$li_anticipos=$io_report->rs_data->fields["anticipo"];
				$li_amortizado=$io_report->rs_data->fields["amortizado"];
				$li_moncon=$io_report->rs_data->fields["moncon"];
				$li_variacion=$io_report->rs_data->fields["variacion"];
				$li_tipvariacion=$io_report->rs_data->fields["tipvariacion"];
				$li_porcobrar=round($li_moncon-$li_valuaciones+$li_variacion,2);  //REVISAR FORMULA+
				$li_porejecutar = $li_porcobrar;
				
				$ls_cod_pro=$io_report->rs_data->fields["cod_pro"];
				$ls_codestpro1=substr($io_report->rs_data->fields["codestpro1"],-2);
				$ls_codestpro2=substr($io_report->rs_data->fields["codestpro2"],-2);
				$ls_codestpro3=substr($io_report->rs_data->fields["codestpro3"],-2);
				$ls_codestpro4=substr($io_report->rs_data->fields["codestpro4"],-2);
				$ls_codestpro5=substr($io_report->rs_data->fields["codestpro5"],-2);
				$ls_spg_cuenta=$io_report->rs_data->fields["spg_cuenta"];
				$li_iva=substr($io_report->rs_data->fields["formula"],10,4);
				
				if(strpos($ls_plurianual,$ls_contrato)!==false){
					$ls_codestpro2='42';
				}elseif($ls_codestpro2==='24'){
					$ls_codestpro2='44';
				}else{
					$ls_codestpro2='43';
				}

				if(($li_porcobrar != 0) || ($ls_porejecutar==1))
				{
					$li_montotcon=$li_montotcon+$li_moncon;
					$li_montotant=$li_montotant+$li_anticipos;
					$li_montotamo=$li_montotamo+$li_amortizado;
					$li_montotval=$li_montotval+$li_valuaciones;
					$li_montotvar=$li_montotvar+$li_variacion;
					$li_montotporcob=$li_montotporcob+$li_porcobrar;

					$li_fila++;				
					$lo_hoja->write($li_fila, 0,$ls_nompro,$lo_dataleft);
					$lo_hoja->write($li_fila, 1,$ls_desobr,$lo_dataleft);
					$lo_hoja->write($li_fila, 2,$ls_contrato,$lo_dataleft);
					$lo_hoja->write($li_fila, 3,$li_moncon,$lo_dataright);
					$lo_hoja->write($li_fila, 4,$li_anticipos,$lo_dataright);
					$lo_hoja->write($li_fila, 5,$li_amortizado,$lo_dataright);
					$lo_hoja->write($li_fila, 6,$li_valuaciones,$lo_dataright);
					$lo_hoja->write($li_fila, 7,$li_variacion,$lo_dataright);
					$lo_hoja->write($li_fila, 8,$li_porejecutar,($li_porejecutar<=0)?$lo_dataright3:$lo_dataright);

					$lo_hoja2->write($li_fila, 0,$ls_codobr,$lo_datacenterc);					
					$lo_hoja2->write($li_fila, 1,$ls_cod_pro,$lo_datacenterc);					
					$lo_hoja2->write($li_fila, 2,$ls_codestpro1,$lo_datacenterc);					
					$lo_hoja2->write($li_fila, 3,$ls_codestpro2,$lo_datacenterc);					
					$lo_hoja2->write($li_fila, 4,$ls_codestpro3,$lo_datacenterc);
					$lo_hoja2->write($li_fila, 5,$ls_codestpro4,$lo_datacenterc);
					$lo_hoja2->write($li_fila, 6,$ls_codestpro5,$lo_datacenterc);
					$lo_hoja2->write($li_fila, 7,$ls_spg_cuenta,$lo_datacenterc);
					$lo_hoja2->write($li_fila, 8,$li_iva,$lo_dataright);

          $li_montobase = round($li_porejecutar/(1+$li_iva),2);
          $li_montoiva = round($li_montobase * $li_iva,2);

					$lo_hoja2->write($li_fila, 9,$li_montobase,$lo_dataright);
					$lo_hoja2->write($li_fila,10,$li_montoiva,$lo_dataright);
			    
			    $lo_hoja2->write($li_fila,12,"INSERT INTO sigesp_cmp(codemp, procede, comprobante, codban, ctaban, fecha, descripcion, tipo_comp, tipo_destino, cod_pro, ced_bene, total, numpolcon, esttrfcmp, estrenfon, codfuefin, codcencos, codusu) VALUES");
					$ls_values="('0001','SPGCMP','{$ls_codobr}','---','-------------------------','2023-01-02','{$ls_codobr}: COMPROMISO PENDIENTE POR EJECUTAR AÑO 2022',1,'P','{$ls_cod_pro}','----------',{$li_porejecutar},0,0,'0','00','---','ADMINISTRADOR');";
			    $lo_hoja2->write($li_fila,13,$ls_values);
			    $lo_hoja2->write($li_fila,14," ");
 
			    $lo_hoja2->write($li_fila,15,"INSERT INTO spg_dt_cmp(codemp, procede, comprobante, codban, ctaban, estcla, codestpro1, codestpro2, codestpro3, codestpro4, codestpro5, spg_cuenta, codfuefin, codcencos, procede_doc, documento, operacion, fecha, descripcion, monto, orden) VALUES");
					$ls_values1="('0001','SPGCMP','{$ls_codobr}','---','-------------------------','A','0000000000000000000000011','00000000000000000000000{$ls_codestpro2}','0000000000000000000000000','0000000000000000000000000','0000000000000000000000000','{$ls_spg_cuenta}','00','---','SPGCMP',";
					$ls_values2="'{$ls_codobr}','CS ','2023-01-02','{$ls_codobr}: COMPROMISO PENDIENTE POR EJECUTAR AÑO 2022',{$li_montobase},0);";
			    $lo_hoja2->write($li_fila,16,$ls_values1);
			    $lo_hoja2->write($li_fila,17,$ls_values2);
			    $lo_hoja2->write($li_fila,18," ");

			    $lo_hoja2->write($li_fila,19,"INSERT INTO spg_dt_cmp(codemp, procede, comprobante, codban, ctaban, estcla, codestpro1, codestpro2, codestpro3, codestpro4, codestpro5, spg_cuenta, codfuefin, codcencos, procede_doc, documento, operacion, fecha, descripcion, monto, orden) VALUES");
					$ls_values1="('0001','SPGCMP','{$ls_codobr}','---','-------------------------','A','0000000000000000000000011','00000000000000000000000{$ls_codestpro2}','0000000000000000000000000','0000000000000000000000000','0000000000000000000000000','403180100','00','---','SPGCMP',";
					$ls_values2="'{$ls_codobr}','CS ','2023-01-02','{$ls_codobr}: COMPROMISO PENDIENTE POR EJECUTAR AÑO 2022',{$li_montoiva},1);";
			    $lo_hoja2->write($li_fila,20,$ls_values1);
			    $lo_hoja2->write($li_fila,21,$ls_values2);
				}
															
				$io_report->rs_data->MoveNext();
			}
			if($li_s>0)
			{
				$li_fila++;				
				$lo_hoja->write($li_fila, 2,"TOTALES",$lo_titulo_r);
				$lo_hoja->write($li_fila, 3,$li_montotcon,$lo_dataright2);
				$lo_hoja->write($li_fila, 4,$li_montotant,$lo_dataright2);
				$lo_hoja->write($li_fila, 5,$li_montotamo,$lo_dataright2);
				$lo_hoja->write($li_fila, 6,$li_montotval,$lo_dataright2);
				$lo_hoja->write($li_fila, 7,$li_montotvar,$lo_dataright2);
				$lo_hoja->write($li_fila, 8,$li_montotporcob,$lo_dataright2);
			}
			else
			{
				$lb_valido=false;
			}
/*		
    	$lo_hoja3->write(0, 0,"spg_cuenta", $lo_datacenter);
			$lo_hoja3->write(1, 0,"403180100");
			$lo_hoja3->write(2, 0,"404020200");
			$lo_hoja3->write(3, 0,"404140200");
			$lo_hoja3->write(4, 0,"404169900");
			$lo_hoja3->write(5, 0,"403120200");
			$lo_hoja3->write(6, 0,"404160300");

			$lo_hoja3->write(1, 1,"+SUMAR(Sheet2.K1:K250)",$lo_dataright2);
			$lo_hoja3->write(2, 1,"+SUMAR.SI(Sheet2.H$1:H$250;A3;Sheet2.J$1:J$250)",$lo_dataright2);

	    $lo_hoja2->write(0,3,"INSERT INTO sigesp_cmp(codemp, procede, comprobante, codban, ctaban, fecha, descripcion, tipo_comp, tipo_destino, cod_pro, ced_bene, total, numpolcon, esttrfcmp, estrenfon, codfuefin, codcencos, codusu) VALUES");
			$ls_values="('0001','SPGCRA','CMPCRA000000001','---','-------------------------','2020-01-02','PARA REGISTRAR SALDOS COMPROMETIDOS NO CAUSADOS AL 31-12-2020.',2,'-','----------','----------',0,0,0,'0','--','---','LESBIA CORDERO');";
	    $lo_hoja2->write(0,4,$ls_values);
*/			
		}
		if($lb_valido) // Si no ocurrio ningún error
		{
			$lo_libro->close();
			header("Content-Type: application/x-msexcel; name=\"Lisatdo_de_Obras.xls\"");
			header("Content-Disposition: inline; filename=\"Listado_de_Obras.xls\"");
			$fh=fopen($lo_archivo, "rb");
			fpassthru($fh);
			unlink($lo_archivo);
			print("<script language=JavaScript>");
			print(" close();");
			print("</script>");
	
			unset($io_funciones);
	
			unset($io_report);
		}
	}


?>
