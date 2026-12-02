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
//---------------------------------------------------------------------------------------------------------------------------
// para crear el libro excel
require_once ("../../../shared/writeexcel/class.writeexcel_workbookbig.inc.php");
require_once ("../../../shared/writeexcel/class.writeexcel_worksheet.inc.php");
$lo_archivo =  tempnam("/tmp", "spg_compromisos_no_causados.xls");
$lo_libro = &new writeexcel_workbookbig($lo_archivo);
$lo_hoja = &$lo_libro->addworksheet();
//---------------------------------------------------------------------------------------------------------------------------

require_once("../../../shared/class_folder/class_funciones.php");
require_once("sigesp_spg_funciones_reportes.php");
require_once("../../../shared/class_folder/class_fecha.php");
$io_function_report = new sigesp_spg_funciones_reportes();
$io_function        = new class_funciones() ;
$io_fecha           = new class_fecha();

require_once("sigesp_spg_reportes_class.php");
$io_report = new sigesp_spg_reportes_class();
//------------------------------------------------------------------------------------------------------------------------------

//--------------------------------------------------  Parámetros para Filtar el Reporte  --------------------------------------
$li_estmodest = $_SESSION["la_empresa"]["estmodest"];
$ls_tipprovbene = $_GET["tipprovbene"];
$ls_codprovbene = $_GET["codprovbene"];
$ls_procedencia = $_GET["procedencia"];
$ldt_fecdes     = $_GET["txtfecdes"];
$ldt_fechas     = $_GET["txtfechas"];
$ls_fechades    = $io_function->uf_convertirfecmostrar($ldt_fecdes);
$ls_fechahas    = $io_function->uf_convertirfecmostrar($ldt_fechas);

/////////////////////////////////         SEGURIDAD               ///////////////////////////////////////////////////
$ls_desc_event="Solicitud de Reporte  Compromisos no Causados desde la  Fecha ".$ldt_fecdes."  hasta ".$ldt_fechas;
$io_function_report->uf_load_seguridad_reporte("SPG","sigesp_vis_spg_reporte_compromisos_no_causados.html",$ls_desc_event);
////////////////////////////////         SEGURIDAD               //////////////////////////////////////////////////////
//----------------------------------------------------  Parámetros del encabezado  ----------------------------------------------
$ls_titulo="COMPROMISOS NO CAUSADOS ";
$ls_fecha=" DESDE  ".$ls_fechades."   HASTA LA FECHA  ".$ls_fechahas." ";
//--------------------------------------------------------------------------------------------------------------------------------
// Cargar el dts_cab con los datos de la cabecera del reporte( Selecciono todos comprobantes )
$lb_valido=$io_report->uf_spg_reportes_compromiso_no_causados($ls_tipprovbene,$ls_codprovbene,$ls_procedencia,$ldt_fecdes,$ldt_fechas);

if($lb_valido==false) // Existe algún error ó no hay registros
{
	print("<script language=JavaScript>");
	print(" alert('No hay nada que Reportar !!!');");
	print(" close();");
	print("</script>");
}
else // Imprimimos el reporte
{
	$lo_encabezado= &$lo_libro->addformat();
	$lo_encabezado->set_bold();
	$lo_encabezado->set_font("Verdana");
	$lo_encabezado->set_align('center');
	$lo_encabezado->set_size('11');
	$lo_titulo= &$lo_libro->addformat();
	$lo_titulo->set_bold();
	$lo_titulo->set_font("Verdana");
	$lo_titulo->set_align('center');
	$lo_titulo->set_size('9');
	$lo_titulo_l= &$lo_libro->addformat();
	$lo_titulo_l->set_bold();
	$lo_titulo_l->set_font("Verdana");
	$lo_titulo_l->set_align('left');
	$lo_titulo_l->set_size('9');
	$lo_titulo_r= &$lo_libro->addformat();
	$lo_titulo_r->set_bold();
	$lo_titulo_r->set_font("Verdana");
	$lo_titulo_r->set_align('right');
	$lo_titulo_r->set_size('9');
	$lo_datacenter= &$lo_libro->addformat();
	$lo_datacenter->set_font("Verdana");
	$lo_datacenter->set_align('center');
	$lo_datacenter->set_size('9');
	$lo_dataleft= &$lo_libro->addformat();
	$lo_dataleft->set_text_wrap();
	$lo_dataleft->set_font("Verdana");
	$lo_dataleft->set_align('left');
	$lo_dataleft->set_size('9');
	$lo_dataright= &$lo_libro->addformat(array(num_format => '#,##0.00'));
	$lo_dataright->set_font("Verdana");
	$lo_dataright->set_align('right');
	$lo_dataright->set_size('9');
	
	$lo_hoja->set_column(0,0,55);
	$lo_hoja->set_column(1,1,35);
	$lo_hoja->set_column(2,2,15);
	$lo_hoja->set_column(3,3,20);
	$lo_hoja->set_column(4,4,20);
	$lo_hoja->write(0, 2, $ls_titulo,$lo_encabezado);
	$lo_hoja->write(1, 2, $ls_fecha,$lo_encabezado);
	//$io_report->dts_reporte_final->group_noorder("cod_pro");
	$io_report->dts_reporte_final->group_noorder("codproben");
	$li_tot=$io_report->dts_reporte_final->getRowCount("spg_cuenta");
	$ld_total_comprometer=0;
	$ld_total_causado=0;
	$ld_total_pagado=0;
	$ld_sub_total_comprometer=0;
	$ld_sub_total_causado=0;
	$ld_sub_total_pagado=0;
	//$ls_cod_pro_ant="";
	$ls_cod_pro_ben_ant="";
	$li_row = 3;
	for($z=1;$z<=$li_tot;$z++)
	{
		$li_tmp=($z+1);
		$ls_spg_cuenta=$io_report->dts_reporte_final->data["spg_cuenta"][$z];
		$ls_procede=$io_report->dts_reporte_final->data["procede"][$z];
		$ls_comprobante=$io_report->dts_reporte_final->data["comprobante"][$z];
		$ldt_fecha=$io_report->dts_reporte_final->data["fecha"][$z];
		$ldt_fecha=$io_function->uf_convertirfecmostrar($ldt_fecha);
		$ld_comprometer=$io_report->dts_reporte_final->data["compromiso"][$z];
		$ld_causado=$io_report->dts_reporte_final->data["causado"][$z];
		$ls_proc_comp=$ls_procede."---".$ls_comprobante;
		$ls_programatica=$io_report->dts_reporte_final->data["programatica"][$z];
		$ls_nombene=$io_report->dts_reporte_final->data["nombene"][$z];
		$ls_nompro=$io_report->dts_reporte_final->data["nompro"][$z];
		$ls_cod_pro=$io_report->dts_reporte_final->data["cod_pro"][$z];
		$ls_ced_bene=$io_report->dts_reporte_final->data["ced_bene"][$z];
		$ls_tipo_destino=$io_report->dts_reporte_final->data["tipo_destino"][$z];
		$ls_codproben =$io_report->dts_reporte_final->data["codproben"][$z];
		if($ls_tipo_destino=="P")
		{
			$ls_nomprobene='Proveedor: '.$ls_nompro;
			$ls_codprovben = 'Codigo: '.$ls_cod_pro;
		}
		
		if($ls_tipo_destino=="B")
		{
			$ls_nomprobene='Beneficiario: '.$ls_nombene;
			$ls_codprovben = 'Codigo: '.$ls_ced_bene;
		}
		
		if($ls_tipo_destino=="-")
		{
			$ls_nomprobene="Ninguno";
			$ls_codprovben = 'Codigo: ----------';
		}
		
		if ($z<$li_tot)
		{
			//$ls_cod_pro_next=$io_report->dts_reporte_final->data["cod_pro"][$li_tmp];
			$ls_cod_pro_ben_next=$io_report->dts_reporte_final->data["codproben"][$li_tmp];
		}
		elseif($z==$li_tot)
		{
			//$ls_cod_pro_next='no_next';
			$ls_cod_pro_ben_next = 'no_next';
		}
		//if(empty($ls_cod_pro_next)&&(!empty($ls_cod_pro)))
		if(empty($ls_cod_pro_ben_next)&&(!empty($ls_codproben)))
		{
			//$ls_cod_pro_ant=$io_report->dts_reporte_final->data["cod_pro"][$z];
			$ls_cod_pro_ben_ant=$io_report->dts_reporte_final->data["codproben"][$z];
		}
		if($li_tot==1)
		{
			//$ls_cod_pro_ant=$io_report->dts_reporte_final->data["cod_pro"][$z];
			$ls_cod_pro_ben_ant=$io_report->dts_reporte_final->data["codproben"][$z];
		}
		$ld_total_comprometer=$ld_total_comprometer+$ld_comprometer;
		$ld_total_causado=$ld_total_causado+$ld_causado;
		
		$ld_sub_total_comprometer=$ld_sub_total_comprometer+$ld_comprometer;
		$ld_sub_total_causado=$ld_sub_total_causado+$ld_causado;
		
		
		$ld_comprometer=number_format($ld_comprometer,2,",",".");
		$ld_causado=number_format($ld_causado,2,",",".");
		
		 
		$la_data[$z]=array('cuenta'=>$ls_spg_cuenta,'comprobante'=>$ls_proc_comp,'fecha'=>$ldt_fecha,
	                     'comprometido'=>$ld_comprometer,'causado'=>$ld_causado);
		
		if (!empty($ls_cod_pro_ben_next))
		{
			$ld_comprometer=number_format($ld_comprometer,2,",",".");
			$ld_causado=number_format($ld_causado,2,",",".");
			$ld_pagado=number_format($ld_pagado,2,",",".");
				
			if($ls_codproben=="")
			{
				$ls_codproben=$ls_cod_pro_ben_ant;
			}
			//Encabezado Prov/Bene
			$li_row++;
			$lo_hoja->write($li_row, 0, $ls_codprovben,$lo_titulo_l);
			$li_row++;
			$lo_hoja->write($li_row, 0, $ls_nomprobene,$lo_titulo_l);
				
				
			//aqui imprime cabecera de detalles...
			$li_row++;
			$lo_hoja->write($li_row, 0, "Cuenta",$lo_titulo);
			$lo_hoja->write($li_row, 1, "Comprobante",$lo_titulo);
			$lo_hoja->write($li_row, 2, "Fecha",$lo_titulo);
			$lo_hoja->write($li_row, 3, "Comprometido",$lo_titulo);
			$lo_hoja->write($li_row, 4, "Causado",$lo_titulo);
				
			//aqui imprime detalles
			foreach ($la_data as $registro) {
				$li_row++;
				$lo_hoja->write($li_row, 0, $registro['cuenta'],$lo_datacenter);
				$lo_hoja->write($li_row, 1, $registro['comprobante'],$lo_dataleft);
				$lo_hoja->write($li_row, 2, $registro['fecha'],$lo_datacenter);
				$lo_hoja->write($li_row, 3, $registro['comprometido'],$lo_dataright);
				$lo_hoja->write($li_row, 4, $registro['causado'],$lo_dataright);
			}
			
			$ld_sub_total_comprometer=number_format($ld_sub_total_comprometer,2,",",".");
			$ld_sub_total_causado=number_format($ld_sub_total_causado,2,",",".");
			
			//aqui los subtotales
			$li_row++;
			$lo_hoja->write($li_row, 2, 'Total',$lo_titulo_r);
			$lo_hoja->write($li_row, 3, $ld_sub_total_comprometer,$lo_dataright);
			$lo_hoja->write($li_row, 4, $ld_sub_total_causado,$lo_dataright);
			$ld_sub_total_comprometer=0;
			$ld_sub_total_causado=0;
			
			$li_row++;
			unset($la_data);
		}//if
	}//for
	$ld_total_comprometer=number_format($ld_total_comprometer,2,",",".");
	$ld_total_causado=number_format($ld_total_causado,2,",",".");
	
	//aqui los totales
	$li_row++;
	$lo_hoja->write($li_row, 2, 'Total',$lo_titulo_r);
	$lo_hoja->write($li_row, 3, $ld_total_comprometer,$lo_dataright);
	$lo_hoja->write($li_row, 4, $ld_total_causado,$lo_dataright);

	$lo_libro->close();
	header("Content-Type: application/x-msexcel; name=\"spg_compromisos_no_causados.xls\"");
	header("Content-Disposition: inline; filename=\"spg_compromisos_no_causados.xls\"");
	$fh=fopen($lo_archivo, "rb");
	fpassthru($fh);
	unlink($lo_archivo);
	print("<script language=JavaScript>");
	print(" close();");
	print("</script>");
}
unset($io_report);
unset($io_funciones);
unset($io_function_report);
unset($io_fecha);
?>