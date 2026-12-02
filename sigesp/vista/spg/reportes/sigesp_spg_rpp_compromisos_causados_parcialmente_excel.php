<?php
    session_start();   
	if(!array_key_exists("la_logusr",$_SESSION))
	{
		print "<script language=JavaScript>";
		print "close();";
		print "</script>";		
	}
	//---------------------------------------------------------------------------------------------------------------------------
	// para crear el libro excel
		require_once ("../../../shared/writeexcel/class.writeexcel_workbookbig.inc.php");
		require_once ("../../../shared/writeexcel/class.writeexcel_worksheet.inc.php");
		$lo_archivo =  tempnam("/tmp", "spg_compromisos_causados_parcialmente.xls");
		$lo_libro = &new writeexcel_workbookbig($lo_archivo);
		$lo_hoja = &$lo_libro->addworksheet();
	//---------------------------------------------------------------------------------------------------------------------------

	//--------------------------------------------------------------------------------------------------------------------------------
		require_once("sigesp_spg_funciones_reportes.php");
		$io_function_report = new sigesp_spg_funciones_reportes();
    require_once("../../../shared/class_folder/class_funciones.php");
		$io_function=new class_funciones() ;
		require_once("../../../shared/class_folder/class_fecha.php");
		$io_fecha = new class_fecha();
	//-----------------------------------------------------------------------------------------------------------------------------
		require_once("sigesp_spg_class_compromiso_causado_parcial.php");
		$io_report = new sigesp_spg_class_compromiso_causado_parcial();
	//------------------------------------------------------------------------------------------------------------------------------		
	
	//--------------------------------------------------  Parámetros para Filtar el Reporte  --------------------------------------
		$li_estmodest=$_SESSION["la_empresa"]["estmodest"];
		$ldt_fecdes = $io_function->uf_convertirdatetobd($_GET["txtfecdes"]);
		$ldt_fechas = $io_function->uf_convertirdatetobd($_GET["txtfechas"]);	
	  $ls_fechades=$io_function->uf_convertirfecmostrar($ldt_fecdes);
	  $ls_fechahas=$io_function->uf_convertirfecmostrar($ldt_fechas);
		$ls_loncodestpro1 = $_SESSION["la_empresa"]["loncodestpro1"];
		$ls_loncodestpro2 = $_SESSION["la_empresa"]["loncodestpro2"];
		$ls_loncodestpro3 = $_SESSION["la_empresa"]["loncodestpro3"];
		$ls_loncodestpro4 = $_SESSION["la_empresa"]["loncodestpro4"];
		$ls_loncodestpro5 = $_SESSION["la_empresa"]["loncodestpro5"];

		
	 /////////////////////////////////         SEGURIDAD               ////////////////////////////////////////////////////////////
		 $ls_desc_event="Solicitud de Reporte Compromisos Causados Parcialmente desde la  Fecha ".$ldt_fecdes."  hasta ".$ldt_fechas;
		 $io_function_report->uf_load_seguridad_reporte("SPG","sigesp_vis_spg_reporte_compromisos_causados_parcialmente.html",$ls_desc_event);
	 ////////////////////////////////         SEGURIDAD               /////////////////////////////////////////////////////////////
	
	 //----------------------------------------------------  Parámetros del encabezado  ----------------------------------------------
		 $ls_titulo="COMPROMISOS CAUSADOS PARCIALMENTE"; 
		 $ls_fecha=" DESDE  ".$ls_fechades."   HASTA LA FECHA  ".$ls_fechahas."";      
	 //--------------------------------------------------------------------------------------------------------------------------------
     $arrdatareporte    = array();	
     $data_compromisos  = $io_report->uf_obtener_compromisos($ldt_fecdes, $ldt_fechas);
     
     while(!$data_compromisos->EOF)
	 {
     	$procede            = $data_compromisos->fields['procede'];
     	$documento          = $data_compromisos->fields['documento'];
     	$spg_cuenta         = $data_compromisos->fields['spg_cuenta'];
     	$codestpro1         = $data_compromisos->fields['codestpro1'];
     	$estcla             = $data_compromisos->fields['estcla'];
     	$codestpro2         = $data_compromisos->fields['codestpro2'];
     	$codestpro3         = $data_compromisos->fields['codestpro3'];
     	$codestpro4         = $data_compromisos->fields['codestpro4'];
     	$codestpro5         = $data_compromisos->fields['codestpro5'];
     	$monto_comprometido = $data_compromisos->fields['monto'];     
     	   
			if ($li_estmodest=='2')
		  {
				$ls_programatica=substr($codestpro1,-$ls_loncodestpro1)."-".substr($codestpro2,-$ls_loncodestpro2)."-".substr($codestpro3,-$ls_loncodestpro3)."-".substr($codestpro4,-$ls_loncodestpro4)."-".substr($codestpro5,-$ls_loncodestpro5);
		  }
      else
			{
				$ls_programatica=substr($codestpro1,-$ls_loncodestpro1)."-".substr($codestpro2,-$ls_loncodestpro2)."-".substr($codestpro3,-$ls_loncodestpro3);
			}

     	
     	$resultado = $io_report->uf_buscar_causado( $procede, $documento, $spg_cuenta, $codestpro1, $estcla, $codestpro2, $codestpro3, $codestpro4, $codestpro5);
     	$data_causado = $resultado[1];


     	
     	if(round($monto_comprometido,2) > round($resultado[0],2) && round($resultado[0],2)>0)
			{
     		$ld_total_pagado  = 0;
     		$ld_total_anulado = 0;

//print $documento."         ".	$spg_cuenta."         ".$monto_comprometido."          "·$resultado[0]."<br>";

     		while(!$data_causado->EOF)
				{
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
	     		while(!$data_pagado->EOF)
					{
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
	     	$arrdatareporte [] = array('codigo'=>$data_compromisos->fields['codigo'],
	     		                         'nombre'=>$data_compromisos->fields['nombre'],
	     								   					 'tipo'=>$data_compromisos->fields['tipo_destino'],
	     								   					 'programatica'=>$ls_programatica,
	     								   					 'cuenta'=>$spg_cuenta,
	     								   					 'comprobante'=>$data_compromisos->fields['documento'],
	     								   					 'fecha'=>$io_function->uf_convertirfecmostrar($data_compromisos->fields['fecha']),
	     		 						   					 'comprometido'=>$monto_comprometido,
	     								   					 'causado'=>$resultado[0],
	     								   					 'pagado'=>$ld_total_pagado);
	    }
	    unset($resultado);
	    $data_compromisos->MoveNext();
     }
     unset($data_compromisos);
    
     if(empty($arrdatareporte)) // No hay registros
	 {
		print("<script language=JavaScript>");
		print(" alert('No hay nada que Reportar');"); 
		print(" close();");
		print("</script>");
	 }
	 else // Imprimimos el reporte
	 {
//die();
		//Definimos los formatos que vamos a usar en el reporte
		$lo_encabezado= &$lo_libro->addformat();
		$lo_encabezado->set_bold();
		$lo_encabezado->set_font("Arial");
		$lo_encabezado->set_align('center');
		$lo_encabezado->set_size('11');
		$lo_titulo= &$lo_libro->addformat();
		$lo_titulo->set_bold();
		$lo_titulo->set_font("Arial");
		$lo_titulo->set_align('center');
		$lo_titulo->set_size('9');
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

		$lo_datacenter= &$lo_libro->addformat();
		$lo_datacenter->set_font("Arial");
		$lo_datacenter->set_align('center');
		$lo_datacenter->set_size('9');
		$lo_dataleft= &$lo_libro->addformat();
		$lo_dataleft->set_text_wrap();
		$lo_dataleft->set_font("Arial");
		$lo_dataleft->set_align('left');
		$lo_dataleft->set_size('9');
		
		$lo_dataright= &$lo_libro->addformat(array(num_format => '#,##0.00'));
		$lo_dataright->set_font("Arial");
		$lo_dataright->set_align('right');
		$lo_dataright->set_size('9');

		$lo_dataright_b= &$lo_libro->addformat(array(num_format => '#,##0.00'));
		$lo_dataright_b->set_font("Arial");
		$lo_dataright_b->set_align('right');
		$lo_dataright_b->set_size('9');
		$lo_dataright_b->set_bold();

		//Definimos el ancho de las columnas
		$lo_hoja->set_column(0,0,12);//nombre proveedor/beneficiario
		$lo_hoja->set_column(1,1,10);//cuenta
		$lo_hoja->set_column(2,2,15);//comprobante		
		$lo_hoja->set_column(3,3,10);//fecha
		$lo_hoja->set_column(4,8,15);//comprometido, causado, pagado

		$lo_hoja->write(0, 2, $ls_titulo,$lo_encabezado);
		$lo_hoja->write(1, 2, $ls_fecha,$lo_encabezado);
		$ld_total_comprometer=0;
	  $ld_total_causado=0;
	  $ld_total_pagado=0;
		$ld_sub_total_comprometer=0;
		$ld_sub_total_causado=0;
		$ld_sub_total_pagado=0;
		
		$li_control        = 0;
		$li_causadoparcial = count($arrdatareporte);
		$ls_codprobene_ant = '';
		$li_row=3;
		foreach ($arrdatareporte as $causadoparcial) 
		{
			$ls_codprobene = $causadoparcial['codigo'];
			$ls_programatica=$causadoparcial['programatica'];
			$ls_spg_cuenta = $causadoparcial['cuenta'];
			$ls_proc_comp  = $causadoparcial['comprobante'];
			$ldt_fecha     = $causadoparcial['fecha'];
			$ld_comprometer= $causadoparcial['comprometido'];
			$ld_causado    = $causadoparcial['causado'];
			$ld_pagado     = $causadoparcial['pagado'];
			
			$ld_total_comprometer     = $ld_total_comprometer + $ld_comprometer;
	   	$ld_total_causado         = $ld_total_causado + $ld_causado;
	    $ld_total_pagado          = $ld_total_pagado  + $ld_pagado;
						
			if($ls_codprobene_ant == '')
			{
				$ls_codprobene_ant = $ls_codprobene;
				$ls_nomprobene     = $causadoparcial['nombre'];
				$ls_tipo_destino   = $causadoparcial['tipo'];
				$li_row++;
				$lo_hoja->write($li_row, 0, ($ls_tipo_destino=='P')?'Proveedor':'Beneficiario:',$lo_titulo_r);
				$lo_hoja->write($li_row, 1, $ls_codprobene,$lo_dataleft);
				
				$li_row++;
				$lo_hoja->write($li_row, 0, 'Nombre: ',$lo_titulo_r);
				$lo_hoja->write($li_row, 1, $ls_nomprobene,$lo_dataleft);
				$lo_hoja->merge_cells($li_row,1,$li_row,8);
				
				$li_row++;
				$lo_hoja->write($li_row, 0, 'Programática',$lo_titulo);
				$lo_hoja->write($li_row, 1, 'Cuenta',$lo_titulo);
				$lo_hoja->write($li_row, 2, 'Comprobante',$lo_titulo);
				$lo_hoja->write($li_row, 3, 'Fecha',$lo_titulo);
				$lo_hoja->write($li_row, 4, 'Comprometido',$lo_titulo);
				$lo_hoja->write($li_row, 5, 'Causado',$lo_titulo);
				$lo_hoja->write($li_row, 6, 'PorCausar',$lo_titulo);
				$lo_hoja->write($li_row, 7, 'Pagado',$lo_titulo);
				$lo_hoja->write($li_row, 8, 'PorPagar',$lo_titulo);

				$li_row++;

				$lo_hoja->write($li_row, 0, $ls_programatica,$lo_datacenter);
				$lo_hoja->write($li_row, 1, $ls_spg_cuenta,$lo_datacenter);
				$lo_hoja->write($li_row, 2, $ls_proc_comp,$lo_datacenter);
				$lo_hoja->write($li_row, 3, $ldt_fecha,$lo_datacenter);
				$lo_hoja->write($li_row, 4, $ld_comprometer,$lo_dataright);
				$lo_hoja->write($li_row, 5, $ld_causado,$lo_dataright);
				$lo_hoja->write($li_row, 6, $ld_comprometer-$ld_causado,$lo_dataright);
				$lo_hoja->write($li_row, 7, $ld_pagado,$lo_dataright);
				$lo_hoja->write($li_row, 8, $ld_causado-$ld_pagado,$lo_dataright);

				$ld_sub_total_comprometer = $ld_sub_total_comprometer + $ld_comprometer;
				$ld_sub_total_causado     = $ld_sub_total_causado + $ld_causado;
				$ld_sub_total_pagado      = $ld_sub_total_pagado + $ld_pagado;
			}
			else if($ls_codprobene_ant == $ls_codprobene)
			{
				$li_row++;
				$lo_hoja->write($li_row, 0, $ls_programatica,$lo_datacenter);
				$lo_hoja->write($li_row, 1, $ls_spg_cuenta,$lo_datacenter);
				$lo_hoja->write($li_row, 2, $ls_proc_comp,$lo_datacenter);
				$lo_hoja->write($li_row, 3, $ldt_fecha,$lo_datacenter);
				$lo_hoja->write($li_row, 4, $ld_comprometer,$lo_dataright);
				$lo_hoja->write($li_row, 5, $ld_causado,$lo_dataright);
				$lo_hoja->write($li_row, 6, $ld_comprometer-$ld_causado,$lo_dataright);
				$lo_hoja->write($li_row, 7, $ld_pagado,$lo_dataright);
				$lo_hoja->write($li_row, 8, $ld_causado-$ld_pagado,$lo_dataright);
				
				$ld_sub_total_comprometer = $ld_sub_total_comprometer + $ld_comprometer;
				$ld_sub_total_causado     = $ld_sub_total_causado + $ld_causado;
				$ld_sub_total_pagado      = $ld_sub_total_pagado + $ld_pagado;
				$ls_codprobene_ant = $ls_codprobene;
			}
			else
			{
				$li_row++;
				$lo_hoja->write($li_row, 3, "Total Bs.",$lo_titulo_r);
				$lo_hoja->write($li_row, 4, $ld_sub_total_comprometer,$lo_dataright_b);
				$lo_hoja->write($li_row, 5, $ld_sub_total_causado,$lo_dataright_b);
				$lo_hoja->write($li_row, 6, $ld_sub_total_comprometer-$ld_sub_total_causado,$lo_dataright_b);
				$lo_hoja->write($li_row, 7, $ld_sub_total_pagado,$lo_dataright_b);
				$lo_hoja->write($li_row, 8, $ld_sub_total_causado-$ld_sub_total_pagado,$lo_dataright_b);

				$ld_sub_total_comprometer = 0;
				$ld_sub_total_causado     = 0;
				$ld_sub_total_pagado      = 0;
				$ld_sub_total_comprometer = $ld_sub_total_comprometer + $ld_comprometer;
				$ld_sub_total_causado     = $ld_sub_total_causado + $ld_causado;
				$ld_sub_total_pagado      = $ld_sub_total_pagado + $ld_pagado;
				unset($la_data);
				
				//nuevo encabezado
				$ls_nomprobene     = $causadoparcial['nombre'];
				$ls_tipo_destino   = $causadoparcial['tipo'];
				$li_row++;
				$li_row++;
				$lo_hoja->write($li_row, 0, ($ls_tipo_destino=='P')?'Proveedor':'Beneficiario:',$lo_titulo_r);
				$lo_hoja->write($li_row, 1, $ls_codprobene,$lo_dataleft);
				
				$li_row++;
				$lo_hoja->write($li_row, 0, 'Nombre: ',$lo_titulo_r);
				$lo_hoja->write($li_row, 1, $ls_nomprobene,$lo_dataleft);
				$lo_hoja->merge_cells($li_row,1,$li_row,8);
				
				$li_row++;
				$lo_hoja->write($li_row, 0, 'Programática',$lo_titulo);
				$lo_hoja->write($li_row, 1, 'Cuenta',$lo_titulo);
				$lo_hoja->write($li_row, 2, 'Comprobante',$lo_titulo);
				$lo_hoja->write($li_row, 3, 'Fecha',$lo_titulo);
				$lo_hoja->write($li_row, 4, 'Comprometido',$lo_titulo);
				$lo_hoja->write($li_row, 5, 'Causado',$lo_titulo);
				$lo_hoja->write($li_row, 6, 'PorCausar',$lo_titulo);
				$lo_hoja->write($li_row, 7, 'Pagado',$lo_titulo);
				$lo_hoja->write($li_row, 8, 'PorPagar',$lo_titulo);

				$li_row++;
				$lo_hoja->write($li_row, 0, $ls_programatica,$lo_datacenter);
				$lo_hoja->write($li_row, 1, $ls_spg_cuenta,$lo_datacenter);
				$lo_hoja->write($li_row, 2, $ls_proc_comp,$lo_datacenter);
				$lo_hoja->write($li_row, 3, $ldt_fecha,$lo_datacenter);
				$lo_hoja->write($li_row, 4, $ld_comprometer,$lo_dataright);
				$lo_hoja->write($li_row, 5, $ld_causado,$lo_dataright);
				$lo_hoja->write($li_row, 6, $ld_comprometer-$ld_causado,$lo_dataright);
				$lo_hoja->write($li_row, 7, $ld_pagado,$lo_dataright);
				$lo_hoja->write($li_row, 8, $ld_causado-$ld_pagado,$lo_dataright);
				
				$ls_codprobene_ant = $ls_codprobene;
			}
			if($li_control+2>$li_causadoparcial)
			{
				$li_row++;
				$lo_hoja->write($li_row, 3, "Total Bs.",$lo_titulo_r);
				$lo_hoja->write($li_row, 4, $ld_sub_total_comprometer,$lo_dataright_b);
				$lo_hoja->write($li_row, 5, $ld_sub_total_causado,$lo_dataright_b);
				$lo_hoja->write($li_row, 6, $ld_sub_total_comprometer-$ld_sub_total_causado,$lo_dataright_b);
				$lo_hoja->write($li_row, 7, $ld_sub_total_pagado,$lo_dataright_b);
				$lo_hoja->write($li_row, 8, $ld_sub_total_causado-$ld_sub_total_pagado,$lo_dataright_b);

				$li_row++;
				$li_row++;
				$li_row++;
				$lo_hoja->write($li_row, 3, "Total General",$lo_titulo_r);
				$lo_hoja->write($li_row, 4, $ld_total_comprometer,$lo_dataright_b);
				$lo_hoja->write($li_row, 5, $ld_total_causado,$lo_dataright_b);
				$lo_hoja->write($li_row, 6, $ld_total_comprometer-$ld_total_causado,$lo_dataright_b);
				$lo_hoja->write($li_row, 7, $ld_total_pagado,$lo_dataright_b);
				$lo_hoja->write($li_row, 8, $ld_total_causado-$ld_total_pagado,$lo_dataright_b);
			}
			$li_control++;
		}

		$lo_libro->close();
		header("Content-Type: application/x-msexcel; name=\"spg_compromisos_causados_parcialmente.xls\"");
		header("Content-Disposition: inline; filename=\"spg_compromisos_causados_parcialmente.xls\"");
		$fh=fopen($lo_archivo, "rb");
		fpassthru($fh);
		unlink($lo_archivo);
		print("<script language=JavaScript>");
		print(" close();");
		print("</script>");
	}
	
	unset($arrdatareporte);
	unset($la_data);
	unset($io_report);
	unset($io_funciones);
	unset($io_function_report);
	unset($io_fecha);
?> 