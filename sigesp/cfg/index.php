<?php
session_start();
if (!array_key_exists("la_logusr",$_SESSION))
   {
	 print "<script language=JavaScript>";
	 print "location.href='../sigesp_inicio_sesion.php'";
	 print "</script>";		
   }
// validación de los release necesarios para que funcione la definicion de sigesp_empresa.
require_once("../shared/class_folder/sigesp_release.php");
$io_release= new sigesp_release();
$lb_valido=true;      
if ($lb_valido)
   {
	 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','modageret');	
	 if ($lb_valido==false)
		{
		  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release SIGESP BD");
		  print "<script language=JavaScript>";
		  print "location.href='../index_modules.php'";
		  print "</script>";		
		}
   }
$lb_valido=true;
/*if ($lb_valido)
   {
	 $lb_valido=$io_release->io_function_db->uf_select_column('sss_registro_eventos','codintper');	
	 if ($lb_valido==false)
		{
		  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release SIGESP BD");
		  print "<script language=JavaScript>";
		  print "location.href='../index_modules.php'";
		  print "</script>";		
		}
   } */
$lb_valido=true;
if ($lb_valido)
   {
	 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','nomres');	
	 if ($lb_valido==false)
		{
		  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release SIGESP BD");
		  print "<script language=JavaScript>";
		  print "location.href='../index_modules.php'";
		  print "</script>";		
		}
   } 
$lb_valido=true;
if ($lb_valido)
   {
	 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','concomiva');	
	 if ($lb_valido==false)
		{
		  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release SIGESP BD");
		  print "<script language=JavaScript>";
		  print "location.href='../index_modules.php'";
		  print "</script>";		
		}
   } 
$lb_valido=true;
if ($lb_valido)
   {
	 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','scctaben');	
	 if ($lb_valido==false)
		{
		  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release SIGESP BD");
		  print "<script language=JavaScript>";
		  print "location.href='../index_modules.php'";
		  print "</script>";		
		}
   } 
$lb_valido=true;
if ($lb_valido)
   {
	 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estmodiva');	
	 if ($lb_valido==false)
		{
		  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release SIGESP BD");
		  print "<script language=JavaScript>";
		  print "location.href='../index_modules.php'";
		  print "</script>";		
		}
   } 
$lb_valido=true;
if ($lb_valido)
   {
	 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','activo_t');	
	 if ($lb_valido==false)
		{
		  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release SIGESP BD");
		  print "<script language=JavaScript>";
		  print "location.href='../index_modules.php'";
		  print "</script>";		
		}
   } 
$lb_valido=true;
if ($lb_valido)
   {
	 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','pasivo_t');	
	 if ($lb_valido==false)
		{
		  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release SIGESP BD");
		  print "<script language=JavaScript>";
		  print "location.href='../index_modules.php'";
		  print "</script>";		
		}
   } 
$lb_valido=true;
if ($lb_valido)
   {
	 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','resultado_t');	
	 if ($lb_valido==false)
		{
		  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release SIGESP BD");
		  print "<script language=JavaScript>";
		  print "location.href='../index_modules.php'";
		  print "</script>";		
		}
   } 
$lb_valido=true;
if ($lb_valido)
   {
	 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','c_financiera');	
	 if ($lb_valido==false)
		{
		  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release SIGESP BD");
		  print "<script language=JavaScript>";
		  print "location.href='../index_modules.php'";
		  print "</script>";		
		}
   } 
$lb_valido=true;
if ($lb_valido)
   {
	 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','c_fiscal');	
	 if ($lb_valido==false)
		{
		  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release SIGESP BD");
		  print "<script language=JavaScript>";
		  print "location.href='../index_modules.php'";
		  print "</script>";		
		}
   } 
$lb_valido=true;

if ($lb_valido)
   {
	 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','codasiona');	
	 if ($lb_valido==false)
		{
		  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release SIGESP BD");
		  print "<script language=JavaScript>";
		  print "location.href='../index_modules.php'";
		  print "</script>";		
		}
   } 
   
	$lb_valido=true;
	if ($lb_valido)
	{
		 $lb_valido=$io_release->io_function_db->uf_select_column('soc_tiposervicio','codmil');	
		 if ($lb_valido==false)
		 {
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release SIGESP BD");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
		 }
	}
	
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_table('sigesp_unidad_tributaria');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008.1.38");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','nroivss');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_1_52");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','nomrep');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_1_53");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','cedrep');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_1_54");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','telfrep');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_1_55");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
   $lb_valido=true;
   if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','cargorep');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_1_73");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
   $lb_valido=true;
   if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('scb_banco','codsudeban');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_1_91");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
   $lb_valido=true;
   if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_deducciones','tipopers');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_1_93");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
   $lb_valido=true;
   if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estretiva');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_1_97");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
  $lb_valido=true;
   if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('cxp_documento','tipodocanti');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_1_98");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}

	$lb_valido=true;
    if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('cxp_clasificador_rd','sc_cuenta');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_2_29");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
    $lb_valido=true;
    if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','clactacon');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_2_28");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
	$lb_valido=true;
    if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estempcon','codaltemp');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_2_31");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
	$lb_valido=true;
    if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_table('sigesp_consolidacion');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_2_35");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
	$lb_valido=true;
    if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('spg_ep1','estint','sc_cuenta');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_2_40");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
	$lb_valido=true;
    if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','basdatcon');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_2_48");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}		
	}
	$lb_valido=true;
    if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('spg_cuentas','scgctaint');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_2_52");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}		
	}
	$lb_valido=true;
    if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estcamemp');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_2_53");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}		
	}
	$lb_valido=true;
    if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_table('scg_casa_presu');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_2_60");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}		
	}
	$lb_valido=true;
    if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estparsindis');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_2_61");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}		
	}
	$lb_valido=true;
    if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','basdatcmp');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_2_62");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}		
	}
	$lb_valido=true;
    if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sep_tiposolicitud','estayueco');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_2_73");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}		
	}
	$lb_valido=true;
    if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_ctrl_numero','estcompscg');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_2_80");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}		
	}
   $lb_valido=true;
   if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','confinstr');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_2_81");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
   $lb_valido=true;
   if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estintcred');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_2_83");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
   $lb_valido=true;
   if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_plan_unico_re','status');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_2_89");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
   $lb_valido=true;
   if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','ctaspgced');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release  2008_3_02");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
   $lb_valido=true;
   if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estmanant');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release  ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
   $lb_valido=true;
   if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('scb_cheques','orden');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release  2008_3_20");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
   $lb_valido=true;
   if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('scb_cheques','codusu');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release  2008_3_21");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
   $lb_valido=true;
   if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('scb_colocacion','ced_bene');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release  2008_3_30");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
   $lb_valido=true;
   if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_table('scb_dt_colocacion');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release  2008_3_37");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
   $lb_valido=true;
   if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estpreing');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release  2008_3_46");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
		
	}
   $lb_valido=true;
   if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','concommun');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_3_49");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_table('spi_cuentas_estructuras');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_3_45");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('spi_cuentas_estructuras','previsto');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_3_48");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$tamano1=$io_release->io_function_db->uf_tamano_type_columna('sigesp_ctrl_numero','codusu');
		if ($tamano1=="10")
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_3_58");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$tamano1=$io_release->io_function_db->uf_tamano_type_columna('sigesp_empresa','confiva');
		if ($tamano1=="10")
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_3_68 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_table('scb_casamientoconcepto');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_3_84");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','casconmov');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_3_85");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_table('spg_tipomodificacion');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_3_86");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_moneda','imamon');
		if($lb_valido==true)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_4_03");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_moneda','tascamaux');
		if($lb_valido==true)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_4_04");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_moneda','tascam');
		if($lb_valido==true)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_4_05");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_table('sigesp_dt_moneda');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_4_06");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('spg_ep3','estreradi');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_3_87");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estmodprog');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_4_26");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_cmp_md','codtipmodpre');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_4_28");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','confi_ch');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release SIGESP BD 2008_4_29");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_table('spg_dt_fuentefinanciamiento');
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release SIGESP BD 2008_3_80");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_table('sigesp_correo');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2008_4_32");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_table('scb_tipofondo');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('soc_servicios','codunimed');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_moneda','abrmon');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_3_34");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','ctaresact');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_03");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','ctaresant');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_04");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','dedconproben');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_09");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_consolidacion','codestpro2');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_13");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_consolidacion','codestpro3');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_14");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_consolidacion','codestpro4');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_15");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_consolidacion','codestpro5');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_16");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		   switch($_SESSION["ls_gestor"])
		   {
				case "MYSQLT":
					   $lb_existe = $io_release->io_function_db->uf_select_type_columna('sigesp_consolidacion','estcla','varchar');					
				 break;

				case "MYSQLI":
					   $lb_existe = $io_release->io_function_db->uf_select_type_columna('sigesp_consolidacion','estcla','varchar');					
				 break;
					   
				case "POSTGRES":
					   $lb_existe = $io_release->io_function_db->uf_select_type_columna('sigesp_consolidacion','estcla','character varying');   								
				break;  				  
			}
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_17");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_existe = $io_release->uf_select_config('CFG','RELEASE','2009_4_18');		
		 if (!$lb_existe)
		    {
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_18");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_existe = $io_release->uf_select_config('CFG','RELEASE','2009_4_19');		
		 if (!$lb_existe)
		    {
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_19");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estaprsep');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_23");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','sujpasesp');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_24");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_conceptoretencion','codemp');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_25");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_deducciones','codconret');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_26");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','bloanu');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_29");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estretmil');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_45");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	$lb_valido=true;
	if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_deducciones','estretmil');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_46");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	 if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','contintmovban');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_49");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	 if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','valinimovban');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_50");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('scb_colocacion','sc_cuentacob');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_68");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('scb_colocacion','codestpro1');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_4_69");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }        
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estintban');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_12_01");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }        
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_sucursales','codsuc');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_12_02");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
      /*if ($lb_valido)
       {
         $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','grupo_provisiones');    
         if ($lb_valido==false)
            {
              $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_12_06");
              print "<script language=JavaScript>";
              print "location.href='../index_modules.php'";
              print "</script>";        
            }
       }       
      if ($lb_valido)
       {
         $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','');    
         if ($lb_valido==false)
            {
              $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2009_12_07");
              print "<script language=JavaScript>";
              print "location.href='../index_modules.php'";
              print "</script>";        
            }
       } */                         
       
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','cueproacu');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2010_01_01");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }        
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('scg_cuentas','cueproacu');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2010_01_02");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }                          
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','valclacon');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2010_01_24");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }                          
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','valcomrd');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2010_01_25");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   } 
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','ctaejeprecie');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2010_01_26");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }                         
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estaprsoc');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2010_01_28");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','scforden_h');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2010_01_29");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }                
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_cargos','tipo_iva');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2010_05_03");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','repcajchi');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2010_08_04");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }    
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estafenc');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2010_10_02");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }    
	if($lb_valido)
	{
		$lb_valido=$io_release->io_function_db->uf_select_column('sss_permisos_internos','enabled');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2010_10_11 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	}
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','capiva');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2010_12_03");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }    
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estciesem');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_02_01");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }    
	  if ($lb_valido)
	   {
		 $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estceniva');	
		 if ($lb_valido==false)
			{
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_02_06");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	  if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estspgdecimal');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_03_02 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }
	  if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','nivapro');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_03_04 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }
	  if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_table('sigesp_nivel');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_04_01");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }
	  if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_table('sigesp_asig_nivel');
		if($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_04_02");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }    
	  if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('spg_dt_unidadadministrativa','central');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_04_03 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }
	  if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','envcorsup');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_04_09 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }
	  if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estcomobr');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_05_02 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }
	 if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','numrefcarord');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_07_07 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }
	  if($lb_valido)
		{
			if ($_SESSION["ls_gestor"]=="POSTGRES")
			{
				$tamano=$io_release->io_function_db->uf_tamano_type_columna('soc_clausulas','dencla');
			}
			else
			{
				$as_valor1=0;
				$as_valor2=0;
				$as_valor3=0;
				$as_valor4=0;
				$io_release->io_function_db->uf_tamano_type_columna_Mysql('soc_clausulas','dencla',$as_valor1,$as_valor2,$as_valor3,$as_valor4);
				$tamano=$as_valor1;
			}
			
			if ($tamano=="254")
			{
				$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_07_09");
				print "<script language=JavaScript>";
				print "location.href='../index_modules.php'";
				print "</script>";		
			}
		}
	  if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('spg_cuentas','sc_cuenta_art');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_08_03 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }
	  if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('cxp_documento','tipdocdon');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_08_07 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }
	  if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estretislr');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_08_07 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }
	  if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estcencos');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_09_01 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }
	  if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','inicencos');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_09_02 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }
	  if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','fincencos');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_09_03 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }
	   if($lb_valido)
	   {
			$lb_valido=$io_release->io_function_db->uf_select_table('sigesp_cencosto');
			if($lb_valido==false)
			{ 
				$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_09_02");
				print "<script language=JavaScript>";
				print "location.href='../index_modules.php'";
				print "</script>";		
			}
	   }
	   if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','cencosact');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_09_05 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  } 
	   	           
	   if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('spg_ep3','codcencos');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_11_02 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  } 
	   	           
	   if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('spg_ep5','codcencos');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_11_03 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  } 
	if ($lb_valido)
	   {
		 $lb_existe = $io_release->uf_select_config('CFG','RELEASE','2011_12_01');		
		 if (!$lb_existe)
		    {
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2011_12_01");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			}
	   }
	if($lb_valido)
		{
			if ($_SESSION["ls_gestor"]=="POSTGRES")
			{
				$tamano=$io_release->io_function_db->uf_tamano_type_columna('spg_ep1','denestpro1');
			}
			else
			{	
				$as_valor1=0;
				$as_valor2=0;
				$as_valor3=0;
				$as_valor4=0;
				$io_release->io_function_db->uf_tamano_type_columna_Mysql('spg_ep1','denestpro1',$as_valor1,$as_valor2,$as_valor3,$as_valor4);
				$tamano=$as_valor1;
			}
			
			if ($tamano=="254")
			{
				$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2012_03_03");
				print "<script language=JavaScript>";
				print "location.href='../index_modules.php'";
				print "</script>";		
			}
		}
	if($lb_valido)
		{
			if ($_SESSION["ls_gestor"]=="POSTGRES")
			{
				$tamano=$io_release->io_function_db->uf_tamano_type_columna('spg_ep2','denestpro2');
			}
			else
			{	
				$as_valor1=0;
				$as_valor2=0;
				$as_valor3=0;
				$as_valor4=0;
				$io_release->io_function_db->uf_tamano_type_columna_Mysql('spg_ep2','denestpro2',$as_valor1,$as_valor2,$as_valor3,$as_valor4);
				$tamano=$as_valor1;
			}
			
			if ($tamano=="254")
			{
				$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2012_03_04");
				print "<script language=JavaScript>";
				print "location.href='../index_modules.php'";
				print "</script>";		
			}
		}
	if($lb_valido)
		{
			if ($_SESSION["ls_gestor"]=="POSTGRES")
			{
				$tamano=$io_release->io_function_db->uf_tamano_type_columna('spg_ep3','denestpro3');
			}
			else
			{	
				$as_valor1=0;
				$as_valor2=0;
				$as_valor3=0;
				$as_valor4=0;
				$io_release->io_function_db->uf_tamano_type_columna_Mysql('spg_ep3','denestpro3',$as_valor1,$as_valor2,$as_valor3,$as_valor4);
				$tamano=$as_valor1;
			}
			
			if ($tamano=="254")
			{
				$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2012_03_05");
				print "<script language=JavaScript>";
				print "location.href='../index_modules.php'";
				print "</script>";		
			}
		}
	if($lb_valido)
		{
			if ($_SESSION["ls_gestor"]=="POSTGRES")
			{
				$tamano=$io_release->io_function_db->uf_tamano_type_columna('spg_ep4','denestpro4');
			}
			else
			{	
				$as_valor1=0;
				$as_valor2=0;
				$as_valor3=0;
				$as_valor4=0;
				$io_release->io_function_db->uf_tamano_type_columna_Mysql('spg_ep4','denestpro4',$as_valor1,$as_valor2,$as_valor3,$as_valor4);
				$tamano=$as_valor1;
			}
			
			if ($tamano=="254")
			{
				$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2012_03_06");
				print "<script language=JavaScript>";
				print "location.href='../index_modules.php'";
				print "</script>";		
			}
		}
	if($lb_valido)
		{
			if ($_SESSION["ls_gestor"]=="POSTGRES")
			{
				$tamano=$io_release->io_function_db->uf_tamano_type_columna('spg_ep5','denestpro5');
			}
			else
			{	
				$as_valor1=0;
				$as_valor2=0;
				$as_valor3=0;
				$as_valor4=0;
				$io_release->io_function_db->uf_tamano_type_columna_Mysql('spg_ep5','denestpro5',$as_valor1,$as_valor2,$as_valor3,$as_valor4);
				$tamano=$as_valor1;
			}
			
			if ($tamano=="254")
			{
				$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2012_03_07");
				print "<script language=JavaScript>";
				print "location.href='../index_modules.php'";
				print "</script>";		
			}
		}
	if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','valestpre');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2012_06_05 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  } 
	 if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','nivvalest');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2012_06_06 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  } 
	if($lb_valido)
    {
   	   $lb_valido=$io_release->io_function_db->uf_select_table('spg_val_estructura');
	   if($lb_valido==false)
	   { 
		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2012_06_07");
		print "<script language=JavaScript>";
		print "location.href='../index_modules.php'";
		print "</script>";  
	   }
    }
	if ($lb_valido)
	   {
		 $lb_existe = $io_release->uf_select_config('CFG','RELEASE','2012_11_04');		
		 if (!$lb_existe)
		    {
			  $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2012_11_04");
			  print "<script language=JavaScript>";
			  print "location.href='../index_modules.php'";
			  print "</script>";		
			$lb_valido=false;
			}
	   }
	if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('cxp_documento','tipdoctesnac');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2012_11_03 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }
	 if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estspidecimal');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2013_01_04 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }
	 if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estantspg');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2013_04_06 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  } 
	   	           
	 if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estverant');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2013_02_04 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  } 
	 if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_continente','codemp');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2013_03_01 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  } 
	 if($lb_valido)
	  {
		$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estvarpar');
		if ($lb_valido==false)
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2013_05_01 ");
			print "<script language=JavaScript>";
			print "location.href='../index_modules.php'";
			print "</script>";		
		}
	  }
	  if($lb_valido)
	  {
		  $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_moneda','estmonnac');
		  if($lb_valido==false)
		  {
			 $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2014_01_01");
			 print "<script language=JavaScript>";
			 print "location.href='../index_modules.php'";
			 print "</script>";		
		  }
	  }
	  if($lb_valido)
	  {
		  $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estfilpremod');
		  if($lb_valido==false)
		  {
			 $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2014_01_03");
			 print "<script language=JavaScript>";
			 print "location.href='../index_modules.php'";
			 print "</script>";		
		  }
	  } 
	   	           
	  if($lb_valido)
	  {
		  $lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estpereli');
		  if($lb_valido==false)
		  {
			 $io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2014_06_01");
			 print "<script language=JavaScript>";
			 print "location.href='../index_modules.php'";
			 print "</script>";		
		  }
	  }

	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','blopresep');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2014_07_02");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('scb_ctabanco','numnego');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2014_08_01");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('scb_banco','codswift');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2014_08_02");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  
	  if($lb_valido)
	  {
		if ($_SESSION["ls_gestor"]=="POSTGRES")
		{
			$tamano=$io_release->io_function_db->uf_tamano_type_columna('scb_banco','codsudeban');
		}
		else
		{
			$as_valor1=0;
			$as_valor2=0;
			$as_valor3=0;
			$as_valor4=0;
			$io_release->io_function_db->uf_tamano_type_columna_Mysql('scb_banco','codsudeban',$as_valor1,$as_valor2,$as_valor3,$as_valor4);
			$tamano=$as_valor1;
		}
		if ($tamano=="4")
		{
	  		$lb_valido=false;
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2014_09_01");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
		}
	}
	
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('scb_ctabanco','ctarec');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2014_09_02");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('scb_ctabanco','tipctarec');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2014_09_03");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('scb_ctabanco','fecultcon');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2014_09_04");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','codperalf');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2014_10_01");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','blonumche');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2014_12_01");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  if($lb_valido)
	  {
	  	if ($_SESSION["ls_gestor"]=="POSTGRES")
		{
			$tam_num_nego=$io_release->io_function_db->uf_tamano_type_columna('scb_ctabanco','numnego');
		}
		else
		{
			$as_valor1=0;
			$as_valor2=0;
			$as_valor3=0;
			$as_valor4=0;
			$io_release->io_function_db->uf_tamano_type_columna_Mysql('scb_ctabanco','numnego',$as_valor1,$as_valor2,$as_valor3,$as_valor4);
			$tam_num_nego=$as_valor1;
		}
		if ($tam_num_nego=="8")
		{
			$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2015_03_01");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
		}
	  }
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','numdecper');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2015_07_02");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_deducciones','sc_ctaasu');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2015_07_03");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estrescxp');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2015_07_05");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','valiniislr');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2015_09_01");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_deducciones','desserded');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2015_09_02");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  if($lb_valido)
	  {
		if ($_SESSION["ls_gestor"]=="POSTGRES")
		{
			$tam_num_nego=$io_release->io_function_db->uf_tamano_type_columna('scb_cheques','codusu');
		}
		else
		{
			$as_valor1=0;
			$as_valor2=0;
			$as_valor3=0;
			$as_valor4=0;
			$io_release->io_function_db->uf_tamano_type_columna_Mysql('scb_cheques','codusu',$as_valor1,$as_valor2,$as_valor3,$as_valor4);
			$tam_num_nego=$as_valor1;
		}
		if ($tam_num_nego=="30")
		{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2015_10_04");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
		}
	  }
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->uf_select_config("SCB","RELEASE","2015_10_05");
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2015_10_05");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','reucon');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2015_11_21");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','nroconreu');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2015_11_22");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estcanret');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2016_01_01");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estvalcon');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2017_04_01");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estvercta');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2016_12_09");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  if($lb_valido)
	  {
	  	$lb_valido=$io_release->io_function_db->uf_select_column('sss_derechos_usuarios','codintper');
	  	if($lb_valido)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2017_03_01");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  }
	  	$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_empresa','estconlot');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2017_09_02");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
	  	$lb_valido=$io_release->io_function_db->uf_select_column('sigesp_cargos','estpagele');
	  	if($lb_valido==false)
	  	{
	  		$io_release->io_msg->message("Debe Procesar Instala/Procesos/Mantenimiento/Release 2017_10_01");
	  		print "<script language=JavaScript>";
	  		print "location.href='../index_modules.php'";
	  		print "</script>";
	  	}
unset($io_release);
?>
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Frameset//EN" "http://www.w3.org/TR/html4/frameset.dtd">
<html>
<script type="text/javascript" language="JavaScript1.2" src="../shared/js/disabled_keys.js"></script>
<head>
<title>SIGESP - Módulo de Configuración</title>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">

</head>
<frameset rows="*" cols="166,*" framespacing="0" frameborder="NO" border="0">
	  <frame src="left.php" name="leftFrame" scrolling="YES" noresize>
	  <frame src="main.php" name="mainFrame">
  </frameset>
<noframes><body>
</body>
</noframes>
</html>