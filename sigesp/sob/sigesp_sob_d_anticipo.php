<?php
	session_start();
	//////////////////////////////////////////////         SEGURIDAD               /////////////////////////////////////////////
	if(!array_key_exists("la_logusr",$_SESSION))
	{
		print "<script language=JavaScript>";
		print "location.href='../sigesp_inicio_sesion.php'";
		print "</script>";		
	}
	$ls_logusr=$_SESSION["la_logusr"];
	require_once("class_folder/class_funciones_sob.php");
	$io_fun_sob=new class_funciones_sob();
	$arrResultado="";
	$ls_permisos="";
	$la_seguridad="";
	$la_permisos="";
	$arrResultado=$io_fun_sob->uf_load_seguridad("SOB","sigesp_sob_d_anticipo.php",$ls_permisos,$la_seguridad,$la_permisos);
	
	$ls_reporte=$io_fun_sob->uf_select_config("SOB","REPORTE","FORMATO_ANTICIPO","sigesp_sob_rfs_anticipo.php","C");	
	
	$ls_permisos=$arrResultado["as_permisos"];
	$la_seguridad=$arrResultado["aa_seguridad"];
	$la_permisos=$arrResultado["aa_permisos"];
	//////////////////////////////////////////////         SEGURIDAD               /////////////////////////////////////////////
?>

<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">
<html>
<head>
<title>Elaboraci&oacute;n de Anticipo</title>
<meta http-equiv="" content="text/html; charset=iso-8859-1">
<meta http-equiv="" content="text/html; charset=iso-8859-1">
<script type="text/javascript" language="JavaScript1.2" src="js/stm31.js"></script>
<script type="text/javascript" language="JavaScript1.2" src="../shared/js/number_format.js"></script>
<script type="text/javascript" language="JavaScript1.2" src="js/validaciones.js"></script>
<meta http-equiv="" content="text/html; charset=iso-8859-1"><meta http-equiv="" content="text/html; charset=iso-8859-1">
<link href="../shared/js/css_intra/datepickercontrol.css" rel="stylesheet" type="text/css">
<link href="../shared/css/cabecera.css" rel="stylesheet" type="text/css">
<link href="../shared/css/general.css" rel="stylesheet" type="text/css">
<link href="../shared/css/tablas.css" rel="stylesheet" type="text/css">
<link href="../shared/css/ventanas.css" rel="stylesheet" type="text/css">
<script type="text/javascript" language="JavaScript1.2" src="../shared/js/disabled_keys.js"></script>
<script type="text/javascript" language="JavaScript1.2" src="../shared/js/valida_tecla.js"></script>
<script language="javascript">
if(document.all)
	{ //ie 
		document.onkeydown = function(){ 
		if(window.event && (window.event.keyCode == 122 || window.event.keyCode == 116 || window.event.ctrlKey))
		{
			window.event.keyCode = 505; 
		}
		if(window.event.keyCode == 505){ return false;} 
		} 
	}
</script>
<style type="text/css">
<!--
.style6 {color: #000000}
a:link {
	text-decoration: none;
}
a:visited {
	text-decoration: none;
}
a:hover {
	text-decoration: none;
}
a:active {
	text-decoration: none;
}
-->
</style><meta http-equiv="Content-Type" content="text/html; charset="></head>
<body link="#006699" vlink="#006699" alink="#006699">
<?php
require_once("../shared/class_folder/class_sql.php");
require_once("class_folder/sigesp_sob_c_contrato.php");
$io_contrato=new sigesp_sob_c_contrato();
require_once("../shared/class_folder/grid_param.php");
$io_grid=new grid_param();
require_once("../shared/class_folder/class_mensajes.php");
$io_msg=new class_mensajes();
require_once("../shared/class_folder/class_datastore.php");
$io_datastore=new class_datastore();
require_once("../shared/class_folder/class_funciones.php");
$io_function=new class_funciones();
require_once("../shared/class_folder/class_datastore.php");
$io_datastore=new class_datastore();
require_once ("class_folder/sigesp_sob_c_funciones_sob.php");
$io_funsob= new sigesp_sob_c_funciones_sob();
require_once("class_folder/sigesp_sob_class_obra.php");
$io_obra=new sigesp_sob_class_obra(); 
require_once("class_folder/sigesp_sob_c_anticipo.php");
$io_anticipo=new sigesp_sob_c_anticipo(); 
require_once("class_folder/sigesp_sob_c_contrato.php");
$io_contrato=new sigesp_sob_c_contrato(); 
require_once("../shared/class_folder/evaluate_formula.php");
$io_formula=new evaluate_formula();
require_once("class_folder/sigesp_sob_class_mensajes.php");
$io_mensaje=new sigesp_sob_class_mensajes();
require_once("../shared/class_folder/evaluate_formula.php");
$io_evalform=new evaluate_formula();
$la_empresa=$_SESSION["la_empresa"];
$ls_codemp=$la_empresa["codemp"];


$ls_tituloretenciones="Retenciones Asignadas";
$li_anchoretenciones=600;
$ls_nametable="grid";
$la_columretenciones[1]="Código";
$la_columretenciones[2]="Descripción";
$la_columretenciones[3]="Cuenta";
$la_columretenciones[4]="Deducible";
$la_columretenciones[5]="Monto";
$la_columretenciones[6]="Total";
$la_columretenciones[7]="Edición";

$ls_titulocuentas="Cuentas de Gastos";
$li_anchocuentas=600;
$ls_namecuenta="grid2";
$la_columcuentas[1]="Código Presupuestario";
$la_columcuentas[2]="Estatus";
$la_columcuentas[3]="Cuenta";
$la_columcuentas[4]="Monto";
$la_columcuentas[5]="";

$ls_titulocargos="Cargos";
$li_anchocargos=600;
$ls_nametable="grid3";
$la_columcargos[1]="Código";
$la_columcargos[2]="Denominación";
$la_columcargos[3]="Monto";
$la_columcargos[4]="Edición";

if(array_key_exists("operacion",$_POST))
{
	$ls_operacion=$_POST["operacion"];
	$ls_chk=$_POST["hidstatus"];
	$li_filasretenciones=$_POST["hidfilasretenciones"];
	if ($ls_operacion != "ue_cargarretenciones" && $ls_operacion != "ue_removerretenciones")
	{
		for($li_i=1;$li_i<$li_filasretenciones;$li_i++)
		{
			$ls_codigo=$_POST["txtcodret".$li_i];
			$ls_descripcion=$_POST["txtdesret".$li_i];
			$ls_cuenta=$_POST["txtcueret".$li_i];
			$ls_deduccion=$_POST["txtdedret".$li_i];
			$ls_monret=$_POST["txtmonret".$li_i];
			$ls_totret=$_POST["txttotret".$li_i];
			$ls_formula=$_POST["formula".$li_i];
			$la_objectretenciones[$li_i][1]="<input name=txtcodret".$li_i." type=text id=txtcodret".$li_i." class=sin-borde value='".$ls_codigo."' style= text-align:center size=5 readonly>";
			$la_objectretenciones[$li_i][2]="<input name=txtdesret".$li_i." type=text id=txtdesret".$li_i." class=sin-borde value='".$ls_descripcion."' style= text-align:left size=30 readonly>";
			$la_objectretenciones[$li_i][3]="<input name=txtcueret".$li_i." type=text id=txtcueret".$li_i." class=sin-borde value='".$ls_cuenta."' style= text-align:left size=20 readonly>";
			$la_objectretenciones[$li_i][4]="<input name=txtdedret".$li_i." type=text id=txtdedret".$li_i." class=sin-borde value='".$ls_deduccion."' style= text-align:left size=15 readonly><input name=formula".$li_i." type=hidden id=formula".$li_i." value='".$ls_formula."'>";
			$la_objectretenciones[$li_i][5]="<input name=txtmonret".$li_i." type=text id=txtmonret".$li_i." class=sin-borde value='".$ls_monret."' style= text-align:left size=15 onKeyPress=return(currencyFormat(this,'.',',',event)) onBlur=ue_calcretencion(this)>";
			$la_objectretenciones[$li_i][6]="<input name=txttotret".$li_i." type=text id=txttotret".$li_i." class=sin-borde value='".$ls_totret."' style= text-align:left size=15 readonly>";
		    $la_objectretenciones[$li_i][7]="<a href=javascript:ue_removerretenciones(".$li_i.");><img src=../shared/imagebank/tools15/eliminar.gif alt=Aceptar width=15 height=15 border=0 style= text-align:center></a>";
		}	
		$la_objectretenciones[$li_filasretenciones][1]="<input name=txtcodret".$li_filasretenciones." type=text id=txtcodret".$li_filasretenciones." class=sin-borde style= text-align:center size=5 readonly>";
		$la_objectretenciones[$li_filasretenciones][2]="<input name=txtdesret".$li_filasretenciones." type=text id=txtdesret".$li_filasretenciones." class=sin-borde style= text-align:left size=30 readonly>";
		$la_objectretenciones[$li_filasretenciones][3]="<input name=txtcueret".$li_filasretenciones." type=text id=txtcueret".$li_filasretenciones." class=sin-borde  style= text-align:center size=20 readonly><input name=formula".$li_filasretenciones." type=hidden id=formula".$li_filasretenciones.">";
		$la_objectretenciones[$li_filasretenciones][4]="<input name=txtdedret".$li_filasretenciones." type=text id=txtdedret".$li_filasretenciones." class=sin-borde  style= text-align:center size=15 readonly>";
		$la_objectretenciones[$li_filasretenciones][5]="<input name=txtmonret".$li_filasretenciones." type=text id=txtmonret".$li_filasretenciones." class=sin-borde style= text-align:left size=15 readonly>";
		$la_objectretenciones[$li_filasretenciones][6]="<input name=txttotret".$li_filasretenciones." type=text id=txttotret".$li_filasretenciones." class=sin-borde style= text-align:left size=15 readonly>";
		$la_objectretenciones[$li_filasretenciones][7]="<input name=txtvacio type=text id=txtvacio class=sin-borde style= text-align:center size=5 readonly>";
	}

	
	if ($ls_operacion != "ue_cargarcargo" && $ls_operacion != "ue_removercargo")
	{
		$li_filascargos=$_POST["filascargos"];
		for($li_i=1;$li_i<$li_filascargos;$li_i++)
		{		
			$ls_codigo=$_POST["txtcodcar".$li_i];
			$ls_nombre=$_POST["txtnomcar".$li_i];
			$ls_moncue=$_POST["txtmoncar".$li_i];
			$ls_formula=$_POST["formu".$li_i];
			$ls_codestpro=$_POST["codestpro".$li_i];
			$ls_spgcuenta=$_POST["spgcuenta".$li_i];
			$ls_estcla=$_POST["estcla".$li_i];
			$la_objectcargos[$li_i][1]="<input name=txtcodcar".$li_i." type=text id=txtcodcar".$li_i." class=sin-borde style= text-align:center size=5 value='".$ls_codigo."' readonly><input name=formu".$li_i." type=hidden id=formu".$li_i." value='".$ls_formula."'>";
			$la_objectcargos[$li_i][2]="<input name=txtnomcar".$li_i." type=text id=txtnomcar".$li_i." class=sin-borde style= text-align:left size=60 value='".$ls_nombre."' readonly >".
										"<input name=codestpro".$li_i." type=hidden id=codestpro".$li_i." value='".$ls_codestpro."'><input name=spgcuenta".$li_i." type=hidden id=spgcuenta".$li_i." value='".$ls_spgcuenta."'><input name=estcla".$li_i." type=hidden id=estcla".$li_i." value='".$ls_estcla."'>";
			$la_objectcargos[$li_i][3]="<input name=txtmoncar".$li_i." type=text id=txtmoncar".$li_i." class=sin-borde size=20 style= text-align:center value='".$ls_moncue."' readonly>";
			$la_objectcargos[$li_i][4]="<a href=javascript:ue_removercargo(".$li_i.");><img src=../shared/imagebank/tools15/eliminar.gif alt=Aceptar width=15 height=15 border=0 style= text-align:center></a>";
		}	
		$la_objectcargos[$li_filascargos][1]="<input name=txtcodcar".$li_filascargos." type=text id=txtcodcar".$li_filascargos." class=sin-borde style= text-align:center size=5 readonly><input name=formu".$li_filascargos." type=hidden id=formu".$li_filascargos.">";
		$la_objectcargos[$li_filascargos][2]="<input name=txtnomcar".$li_filascargos." type=text id=txtnomcar".$li_filascargos." class=sin-borde style= text-align:left size=50 readonly>".
											"<input name=codestpro".$li_filascargos." type=hidden id=codestpro".$li_filascargos."><input name=spgcuenta".$li_filascargos." type=hidden id=spgcuenta".$li_filascargos."><input name=estcla".$li_filascargos." type=hidden id=estcla".$li_filascargos.">";
		$la_objectcargos[$li_filascargos][3]="<input name=txtmoncar".$li_filascargos." type=text id=txtmoncar".$li_filascargos." class=sin-borde style= text-align:center size=20 readonly>";
		$la_objectcargos[$li_filascargos][4]="<input name=txtvacio type=text id=txtvacio class=sin-borde style= text-align:center size=5 readonly>";
	}
	
	$li_filascuentas= $_POST["filascuentas"];
	for($li_row=1;$li_row<=$li_filascuentas;$li_row++)
	{
		$ls_codestpro1=$_POST["codest1".$li_row];
		$ls_codestpro2=$_POST["codest2".$li_row];
		$ls_codestpro3=$_POST["codest3".$li_row];
		$ls_codestpro4=$_POST["codest4".$li_row];
		$ls_codestpro5=$_POST["codest5".$li_row];
		$ls_estcla=$_POST["txtestcla".$li_row];
		$ls_spgcuenta=$_POST["txtnomcue".$li_row];
		$ls_moncue=$_POST["txtmoncue".$li_row];
		$ls_codestpro=$ls_codestpro1.$ls_codestpro2.$ls_codestpro3.$ls_codestpro4.$ls_codestpro5;
		$arrResultado="";
		$as_programatica="";
		$arrResultado=$io_fun_sob->uf_formatoprogramatica($ls_codestpro,$as_programatica);
		$as_programatica=$arrResultado["as_programatica"];
		$la_objectcuentas[$li_row][1]="<input name=txtcodcue".$li_row." type=text id=txtcodcue".$li_row." class=sin-borde style= text-align:center size=40 value='".$as_programatica."' readonly><input name=codest1".$li_row." type=hidden id=codest1".$li_row." value='".$ls_codestpro1."'><input name=codest2".$li_row." type=hidden id=codest2".$li_row." value='".$ls_codestpro2."'><input name=codest3".$li_row." type=hidden id=codest3".$li_row." value='".$ls_codestpro3."'><input name=codest4".$li_row." type=hidden id=codest4".$li_row." value='".$ls_codestpro4."'><input name=codest5".$li_row." type=hidden id=codest5".$li_row." value='".$ls_codestpro5."'>".
									  		"<input name=estcar".$li_row." type=hidden id=estcar".$li_row." value=''>";
		$la_objectcuentas[$li_row][2]="<input name=txtestcla".$li_row." type=text id=txtestcla".$li_row." class=sin-borde style= text-align:center size=20 value='".$ls_estcla."' readonly>";
		$la_objectcuentas[$li_row][3]="<input name=txtnomcue".$li_row." type=text id=txtnomcue".$li_row." class=sin-borde style= text-align:left size=10 value='".$ls_spgcuenta."' readonly >";
		$la_objectcuentas[$li_row][4]="<input name=txtmoncue".$li_row." type=text id=txtmoncue".$li_row." class=sin-borde size=20 style= text-align:right value='".$ls_moncue."' onKeyPress=return(currencyFormat(this,'.',',',event)) onBlur=javascript:ue_validarmonto()>";
		$la_objectcuentas[$li_row][5]="";
	}
}
else
{
	$ls_datoscontrato="OCULTAR";
	$ls_datosobra="OCULTAR";
	$ls_codobr="";
	$ls_desobr="";
	$ls_estobr="";
	$ls_munobr="";
	$ls_parobr="";
	$ls_comobr="";
	$ls_dirobr="";
	$ls_codcon="";
	$ls_nomtco ="";
	$ls_fecinicon ="";
	$li_placon="";
	$ls_moncon="";
	$ls_estcon="";
	$li_filasretenciones=1;
	$li_removerretenciones="";
	$ls_operacion="";
	$li_placon="";
	$ls_codtco="";
	$ls_totreten="0,00";
	$ls_codant="";
	$ls_fecant="";
	$ls_estant="";
	$ls_fecintant=""; 
	$ls_monto="0,00";
	$ls_porant=0;
	$ls_sc_cuenta="";
	$ls_placonuni="";
	$ls_conant="";
	$ld_montocontratofinal="";
	$ld_monvar="";
	$ls_nompro="";
	$ld_montocontrato=0;
	$ls_montotant="0,00";
	$ld_montototalanticipo=0;
	$ls_basimpant='0,00';
	$ls_montocargo='0,00';
	$ls_subtotcargo='0,00';
	$ls_montoret = '0,00';
	$ls_montogeneral = '0,00'; 
	$ls_hidcodasi='';
	$ls_numrecdoc = '';
	$ls_numref = '';
	$ls_fecfac = '';
	
	$li_filasretenciones=1;
	$la_objectretenciones[1][1]="<input name=txtcodret1 type=text id=txtcodret1 class=sin-borde style= text-align:center size=5 readonly>";
	$la_objectretenciones[1][2]="<input name=txtdesret1 type=text id=txtdesret1 class=sin-borde style= text-align:left size=30 readonly>";
	$la_objectretenciones[1][3]="<input name=txtcueret1 type=text id=txtcueret1 class=sin-borde style= text-align:center size=20 readonly>";
	$la_objectretenciones[1][4]="<input name=txtdedret1 type=text id=txtdedret1 class=sin-borde style= text-align:center size=15 readonly><input name=formula1 type=hidden id=formula1>";
	$la_objectretenciones[1][5]="<input name=txtmonret1 type=text id=txtmonret1 class=sin-borde style= text-align:center size=15 readonly>";
	$la_objectretenciones[1][6]="<input name=txttotret1 type=text id=txttotret1 class=sin-borde style= text-align:center size=15 readonly>";
	$la_objectretenciones[1][7]="<input name=txtvacio type=text id=txtvacio class=sin-borde style= text-align:center size=5 readonly>";
	
	$li_filascuentas=1;
	$la_objectcuentas[1][1]="<input name=txtcodcue1 type=text id=txtcodcue1 class=sin-borde style= text-align:center size=40 readonly><input name=codest11 type=hidden id=codest11><input name=codest21 type=hidden id=codest21><input name=codest31 type=hidden id=codest31><input name=codest41 type=hidden id=codest41><input name=codest51 type=hidden id=codest51>";
	$la_objectcuentas[1][2]="<input name=txtestcla1 type=text id=txtestcla1 class=sin-borde style= text-align:center size=20 readonly>";
	$la_objectcuentas[1][3]="<input name=txtnomcue1 type=text id=txtnomcue1 class=sin-borde style= text-align:left size=10 readonly>";
	$la_objectcuentas[1][4]="<input name=txtmoncue1 type=text id=txtmoncue1 class=sin-borde style= text-align:center size=20 readonly><input name=disponible1 type=hidden id=disponible1>";
	$la_objectcuentas[1][5]="<input name=txtvacio2 type=text id=txtvacio2 class=sin-borde style= text-align:center size=5 readonly>";
	
	$li_filascargos=1;
	$la_objectcargos[$li_filascargos][1]="<input name=txtcodcar".$li_filascargos." type=text id=txtcodcar".$li_filascargos." class=sin-borde style= text-align:center size=5 readonly><input name=formu".$li_filascargos." type=hidden id=formu".$li_filascargos.">";
	$la_objectcargos[$li_filascargos][2]="<input name=txtnomcar".$li_filascargos." type=text id=txtnomcar".$li_filascargos." class=sin-borde style= text-align:left size=50 readonly>".
										"<input name=codestpro".$li_filascargos." type=hidden id=codestpro".$li_filascargos."><input name=spgcuenta".$li_filascargos." type=hidden id=spgcuenta".$li_filascargos."><input name=estcla".$li_filascargos." type=hidden id=estcla".$li_filascargos.">";
	$la_objectcargos[$li_filascargos][3]="<input name=txtmoncar".$li_filascargos." type=text id=txtmoncar".$li_filascargos." class=sin-borde style= text-align:center size=20 readonly>";
	$la_objectcargos[$li_filascargos][4]="<input name=txtvacio type=text id=txtvacio class=sin-borde style= text-align:center size=5 readonly>";
}
/////////Instrucciones para evitar que las cajitas pierdan la informacion cada vez que se realiza un submit/////////////
if	(array_key_exists("hiddatoscontrato",$_POST)){	$ls_datoscontrato=$_POST["hiddatoscontrato"]; }
else{$ls_datoscontrato="OCULTAR";}

if	(array_key_exists("hiddatosobra",$_POST)){	$ls_datosobra=$_POST["hiddatosobra"]; }
else{$ls_datosobra="OCULTAR";}

if	(array_key_exists("operacion",$_POST)){	$ls_operacion=$_POST["operacion"]; }
else{$ls_operacion="";}

if	(array_key_exists("txtcodcon",$_POST)){	$ls_codcon=$_POST["txtcodcon"]; }
else{$ls_codcon="";}

if	(array_key_exists("txtcodobr",$_POST)){$ls_codobr=$_POST["txtcodobr"]; }
else{$ls_codobr="";}

if	(array_key_exists("hiddesobr",$_POST)){$ls_desobr=$_POST["hiddesobr"]; }
else{$ls_desobr="";}

if	(array_key_exists("txtestobr",$_POST)){$ls_estobr=$_POST["txtestobr"]; }
else{$ls_estobr="";}

if	(array_key_exists("txtmunobr",$_POST)){$ls_munobr=$_POST["txtmunobr"]; }
else{$ls_munobr="";}

if	(array_key_exists("txtparobr",$_POST)){$ls_parobr=$_POST["txtparobr"]; }
else{$ls_parobr="";}

if	(array_key_exists("txtcomobr",$_POST)){$ls_comobr=$_POST["txtcomobr"]; }
else{$ls_comobr="";}

if	(array_key_exists("txtdirobr",$_POST)){$ls_dirobr=$_POST["txtdirobr"]; }
else{$ls_dirobr="";}

if	(array_key_exists("txtnomtco",$_POST)){$ls_destipcon=$_POST["txtnomtco"]; }
else{$ls_destipcon="";}

if	(array_key_exists("txtfecinicon",$_POST)){$ls_fecinicon=$_POST["txtfecinicon"]; }
else{$ls_fecinicon="";}	

if	(array_key_exists("txtmoncon",$_POST)){$ld_montocontrato=$_POST["txtmoncon"]; }
else{$ls_montocontrato="";}	

if	(array_key_exists("txtestcon",$_POST)){$ls_estcon=$_POST["txtestcon"]; }
else{$ls_estcon="";}	

if	(array_key_exists("hidfilasretenciones",$_POST)){$li_filasretenciones=$_POST["hidfilasretenciones"]; }
else{$li_filasretenciones=1;}	

if	(array_key_exists("hidremoverretenciones",$_POST)){$li_removerretenciones=$_POST["hidremoverretenciones"]; }
else{$li_removerretenciones="";}

if	(array_key_exists("txtplacon",$_POST)){$li_placon=$_POST["txtplacon"]; }
else{$li_placon="0";}

if	(array_key_exists("txtcodant",$_POST)){$ls_codant=$_POST["txtcodant"]; }
else{$ls_codant="";}

if	(array_key_exists("txtfecant",$_POST)){$ls_fecant=$_POST["txtfecant"]; }
else{$ls_fecant="";}

if	(array_key_exists("txtfecintant",$_POST)){$ls_fecintant=$_POST["txtfecintant"]; }
else{$ls_fecintant="";}

if	(array_key_exists("txtmonto",$_POST)){$ls_monto=$_POST["txtmonto"]; }
else{$ls_monto="0,00";}

if	(array_key_exists("txtporant",$_POST)){$ls_porant=$_POST["txtporant"]; }
else{$ls_porant="0,00";}

if	(array_key_exists("txtmontotant",$_POST)){$ls_montotant=$_POST["txtmontotant"]; }
else{$ls_montotant="0,00";}

if	(array_key_exists("txtsc_cuenta",$_POST)){$ls_sc_cuenta=$_POST["txtsc_cuenta"]; }
else{$ls_sc_cuenta="";}

if	(array_key_exists("txtconant",$_POST)){$ls_conant=$_POST["txtconant"]; }
else{$ls_conant="";}

if	(array_key_exists("txtnompro",$_POST)){$ls_nompro=$_POST["txtnompro"]; }
else{$ls_nompro="";}

if	(array_key_exists("txtplaconuni",$_POST)){$ls_placonuni=$_POST["txtplaconuni"]; }
else{$ls_placonuni="";}

if	(array_key_exists("hidobra",$_POST)){$ls_obra=$_POST["hidobra"]; }
else{$ls_obra="";}

if	(array_key_exists("txtnomtco",$_POST)){$ls_nomtco=$_POST["txtnomtco"]; }
else{$ls_nomtco="";}

if	(array_key_exists("txtcodtco",$_POST)){$ls_codtco=$_POST["txtcodtco"]; }
else{$ls_codtco="";}

if	(array_key_exists("hidmontocontrato",$_POST)){$ld_montocontratofinal=$_POST["hidmontocontrato"]; }
else{$ld_montocontratofinal=0;}

if	(array_key_exists("hidmontototalanticipo",$_POST)){$ld_montototalanticipo=$_POST["hidmontototalanticipo"]; }
else{$ld_montototalanticipo=0;}

if	(array_key_exists("txtestant",$_POST)){	$ls_estant=$_POST["txtestant"]; }
else{$ls_estant="";}

if	(array_key_exists("txtvartot",$_POST)){	$ld_monvar=$_POST["txtvartot"]; }
else{$ld_monvar="";}

if	(array_key_exists("txttotreten",$_POST)){$ls_totreten=$_POST["txttotreten"]; }
else{$ls_totreten="0,00";}

if	(array_key_exists("txtcodtipdoc",$_POST)){$ls_codtipdoc=$_POST["txtcodtipdoc"]; }
else{$ls_codtipdoc="";}

if	(array_key_exists("txtdentipdoc",$_POST)){$ls_dentipdoc=$_POST["txtdentipdoc"]; }
else{$ls_dentipdoc="";}
if	(array_key_exists("hidstatus",$_POST)){$ls_hidstatus=$_POST["hidstatus"]; }
else{$ls_hidstatus="";}
if	(array_key_exists("estapr",$_POST)){$ls_estapr=$_POST["estapr"]; }
else{$ls_estapr="";}
if	(array_key_exists("txtbasimpant",$_POST)){$ls_basimpant=$_POST["txtbasimpant"]; }
else{$ls_basimpant="";}
if	(array_key_exists("txttotcar",$_POST)){$ls_montocargo=$_POST["txttotcar"]; }
else{$ls_montocargo="";}
if	(array_key_exists("txtsubtot",$_POST)){$ls_subtotcargo=$_POST["txtsubtot"]; }
else{$ls_subtotcargo="";}
if	(array_key_exists("hidcodasi",$_POST)){$ls_hidcodasi=$_POST["hidcodasi"]; }
else{$ls_hidcodasi="";}
if	(array_key_exists("txtmontoret",$_POST)){$ls_montoret=$_POST["txtmontoret"]; }
else{$ls_montoret="";}
if	(array_key_exists("txtmontogeneral",$_POST)){$ls_montogeneral=$_POST["txtmontogeneral"]; }
else{$ls_montogeneral="";}
if	(array_key_exists("txtnumrecdoc",$_POST)){$ls_numrecdoc=$_POST["txtnumrecdoc"]; }
else{$ls_numrecdoc="";}
if	(array_key_exists("txtnumref",$_POST)){$ls_numref=$_POST["txtnumref"]; }
else{$ls_numref="";}
if	(array_key_exists("txtfecfac",$_POST)){$ls_fecfac=$_POST["txtfecfac"]; }
else{$ls_fecfac="";}

$ls_porant=$io_funsob->uf_convertir_cadenanumero($ls_porant);

////////////////////////////////Operaciones de Actualizacion//////////////////////////////////////
/*************************************************INSERTAR CAMPO EN GRID RETENCIONES**************************************************************************************************************************/
if($ls_operacion=="ue_cargarretenciones")
{	
	$li_filasretenciones=$li_filasretenciones+1;
	$ls_totreten=0;
	for($li_i=1;$li_i<$li_filasretenciones;$li_i++)
	{
		$ls_codigo=$_POST["txtcodret".$li_i];
		$ls_descripcion=$_POST["txtdesret".$li_i];
		$ls_cuenta=$_POST["txtcueret".$li_i];
		$ls_deduccion=$_POST["txtdedret".$li_i];
		$ls_monret=$_POST["txtmonret".$li_i];
		$ls_totret=$_POST["txttotret".$li_i];
		$ls_formula=$_POST["formula".$li_i];
		$li_iva=$io_anticipo->uf_select_tipodeduccion($ls_codigo);
		$ls_readonly="";
		$lb_retencion=true;
		if($li_iva==1)
		{
			$ls_monret=$io_funsob->uf_convertir_cadenanumero($ls_montocargo);
			$arrResultado="";
			$arrResultado=$io_evalform->uf_evaluar($ls_formula,$ls_monret,$lb_valido);
			$ls_totret=$arrResultado['result'];
			$ls_totret=number_format($ls_totret,2,'.','');
			$ls_totreten=$ls_totreten+$ls_totret;
			$ls_monret=number_format($ls_monret,2,',','.');
			$ls_totret=number_format($ls_totret,2,',','.');
			$ls_readonly="readonly";
		}
		else
		{
			$ls_monret=$io_funsob->uf_convertir_cadenanumero($ls_basimpant);
			$arrResultado="";
			$arrResultado=$io_evalform->uf_evaluar($ls_formula,$ls_monret,$lb_valido);
			$ls_totret=$arrResultado['result'];
			$ls_totreten=$ls_totreten+$ls_totret;
			$ls_monret=number_format($ls_monret,2,',','.');
			$ls_totret=number_format($ls_totret,2,',','.');
		}
		if(($li_iva==1)&&($ls_monret='0,00'))
		{
			$io_msg->message("El Anticipo no posee cargos asociados.");
			$lb_retencion=false;
		}
		else
		{
			$la_objectretenciones[$li_i][1]="<input name=txtcodret".$li_i." type=text id=txtcodret".$li_i." class=sin-borde value='".$ls_codigo."' style= text-align:center size=5 readonly>";
			$la_objectretenciones[$li_i][2]="<input name=txtdesret".$li_i." type=text id=txtdesret".$li_i." class=sin-borde value='".$ls_descripcion."' style= text-align:left size=30 readonly>";
			$la_objectretenciones[$li_i][3]="<input name=txtcueret".$li_i." type=text id=txtcueret".$li_i." class=sin-borde value='".$ls_cuenta."' style= text-align:center size=20 readonly>";
			$la_objectretenciones[$li_i][4]="<input name=txtdedret".$li_i." type=text id=txtdedret".$li_i." class=sin-borde value='".$ls_deduccion."' style= text-align:center size=15 readonly><input name=formula".$li_i." type=hidden id=formula".$li_i." value='".$ls_formula."'>";
			$la_objectretenciones[$li_i][5]="<input name=txtmonret".$li_i." type=text id=txtmonret".$li_i." class=sin-borde value='".$ls_monret."' style= text-align:center size=15 onKeyPress=return(currencyFormat(this,'.',',',event)) onBlur=ue_calcretencion(this) ".$ls_readonly.">";
			$la_objectretenciones[$li_i][6]="<input name=txttotret".$li_i." type=text id=txttotret".$li_i." class=sin-borde value='".$ls_totret."' style= text-align:center size=15 readonly>";
			$la_objectretenciones[$li_i][7]="<a href=javascript:ue_removerretenciones(".$li_i.");><img src=../shared/imagebank/tools15/eliminar.gif alt=Aceptar width=15 height=15 border=0 style= text-align:center></a>";
		}
	}	
	if($lb_retencion==false)
		$li_filasretenciones=$li_filasretenciones-1;
		
	$la_objectretenciones[$li_filasretenciones][1]="<input name=txtcodret".$li_filasretenciones." type=text id=txtcodret".$li_filasretenciones." class=sin-borde style= text-align:center size=5 readonly>";
	$la_objectretenciones[$li_filasretenciones][2]="<input name=txtdesret".$li_filasretenciones." type=text id=txtdesret".$li_filasretenciones." class=sin-borde style= text-align:left size=30 readonly>";
	$la_objectretenciones[$li_filasretenciones][3]="<input name=txtcueret".$li_filasretenciones." type=text id=txtcueret".$li_filasretenciones." class=sin-borde  style= text-align:center size=20 readonly><input name=formula".$li_filasretenciones." type=hidden id=formula".$li_filasretenciones.">";
    $la_objectretenciones[$li_filasretenciones][4]="<input name=txtdedret".$li_filasretenciones." type=text id=txtdedret".$li_filasretenciones." class=sin-borde  style= text-align:center size=15 readonly>";
	$la_objectretenciones[$li_filasretenciones][5]="<input name=txtmonret".$li_filasretenciones." type=text id=txtmonret".$li_filasretenciones." class=sin-borde style= text-align:left size=15 readonly>";
	$la_objectretenciones[$li_filasretenciones][6]="<input name=txttotret".$li_filasretenciones." type=text id=txttotret".$li_filasretenciones." class=sin-borde style= text-align:left size=15 readonly>";
	$la_objectretenciones[$li_filasretenciones][7]="<input name=txtvacio type=text id=txtvacio class=sin-borde style= text-align:center size=5 readonly>";
	
	$ld_totcargo = $io_funsob->uf_convertir_cadenanumero($ls_subtotcargo);
	$ls_montotval= $ld_totcargo-$ls_totreten;
	$ls_montoret=$io_funsob->uf_convertir_numerocadena($ls_totreten);
	$ls_montogeneral=$io_funsob->uf_convertir_numerocadena($ls_montotval);
}
/***************************************************************************************************************************************************************************/

/*******************************************************REMOVER CAMPO EN GRID RETENCIONES********************************************************************************************************************/
elseif($ls_operacion=="ue_removerretenciones")
{
	$li_filasretenciones=$li_filasretenciones-1;
	$li_temp=0;
	$ls_totreten=0;
	for($li_i=1;$li_i<=$li_filasretenciones;$li_i++)
	{
		if($li_i!=$li_removerretenciones)
		{		
			$li_temp=$li_temp+1;
			$ls_codigo=$_POST["txtcodret".$li_i];
			$ls_descripcion=$_POST["txtdesret".$li_i];
			$ls_cuenta=$_POST["txtcueret".$li_i];
			$ls_monret=$_POST["txtmonret".$li_i];
			$ls_monretaux=$io_funsob->uf_convertir_cadenanumero($ls_monret);
			$ls_totreten=$ls_totreten+$ls_monretaux;
			$ls_totret=$_POST["txttotret".$li_i];
			$ls_deduccion=$_POST["txtdedret".$li_i];
			$ls_formula=$_POST["formula".$li_i];
			$la_objectretenciones[$li_temp][1]="<input name=txtcodret".$li_temp." type=text id=txtcodret".$li_temp." class=sin-borde value='".$ls_codigo."' style= text-align:center size=5 readonly>";
			$la_objectretenciones[$li_temp][2]="<input name=txtdesret".$li_temp." type=text id=txtdesret".$li_temp." class=sin-borde value='".$ls_descripcion."' style= text-align:left size=30 readonly>";
			$la_objectretenciones[$li_temp][3]="<input name=txtcueret".$li_temp." type=text id=txtcueret".$li_temp." class=sin-borde value='".$ls_cuenta."' style= text-align:center size=20 readonly>";
			$la_objectretenciones[$li_temp][4]="<input name=txtdedret".$li_temp." type=text id=txtdedret".$li_temp." class=sin-borde value='".$ls_deduccion."' style= text-align:center size=15 readonly><input name=formula".$li_i." type=hidden id=formula".$li_i." value='".$ls_formula."'>";
			$la_objectretenciones[$li_temp][5]="<input name=txtmonret".$li_temp." type=text id=txtmonret".$li_temp." class=sin-borde value='".$ls_monret."' style= text-align:center size=15 onKeyPress=return(currencyFormat(this,'.',',',event)) onBlur=ue_calcretencion(this)>";
			$la_objectretenciones[$li_temp][6]="<input name=txttotret".$li_temp." type=text id=txttotret".$li_temp." class=sin-borde value='".$ls_totret."' style= text-align:center size=15 readonly>";
			$la_objectretenciones[$li_temp][7]="<a href=javascript:ue_removerretenciones(".$li_temp.");><img src=../shared/imagebank/tools15/eliminar.gif alt=Aceptar width=15 height=15 border=0 style= text-align:center></a>";
		}
	}
	$la_objectretenciones[$li_filasretenciones][1]="<input name=txtcodret".$li_filasretenciones." type=text id=txtcodret".$li_filasretenciones." class=sin-borde style= text-align:center size=5 readonly>";
	$la_objectretenciones[$li_filasretenciones][2]="<input name=txtdesret".$li_filasretenciones." type=text id=txtdesret".$li_filasretenciones." class=sin-borde style= text-align:left size=30 readonly>";
	$la_objectretenciones[$li_filasretenciones][3]="<input name=txtcueret".$li_filasretenciones." type=text id=txtcueret".$li_filasretenciones." class=sin-borde  style= text-align:center size=20 readonly><input name=formula".$li_filasretenciones." type=hidden id=formula".$li_filasretenciones.">";
	$la_objectretenciones[$li_filasretenciones][4]="<input name=txtdedret".$li_filasretenciones." type=text id=txtdedret".$li_filasretenciones." class=sin-borde  style= text-align:center size=15 readonly>";
	$la_objectretenciones[$li_filasretenciones][5]="<input name=txtmonret".$li_filasretenciones." type=text id=txtmonret".$li_filasretenciones." class=sin-borde style= text-align:left size=15 >";
	$la_objectretenciones[$li_filasretenciones][6]="<input name=txttotret".$li_filasretenciones." type=text id=txttotret".$li_filasretenciones." class=sin-borde style= text-align:left size=15 readonly>";
	$la_objectretenciones[$li_filasretenciones][7]="<input name=txtvacio type=text id=txtvacio class=sin-borde style= text-align:center size=5 readonly>";
	$ld_totcargo = $io_funsob->uf_convertir_cadenanumero($ls_subtotcargo);
	$ls_montotval= $ld_totcargo-$ls_totreten;
	$ls_montoret=$io_funsob->uf_convertir_numerocadena($ls_totreten);
	$ls_montogeneral=$io_funsob->uf_convertir_numerocadena($ls_montotval);
}
/***************************************************************************************************************************************************************************/
/*************************************************INSERTAR CAMPO EN GRID CARGOS**************************************************************************************************************************/
elseif($ls_operacion=="ue_cargarcargo")
{
	$ld_basimp = $io_funsob->uf_convertir_cadenanumero($ls_basimpant);
	$ld_subtot=0;
	
	$li_filascargos=$_POST["filascargos"];
	$li_filascargos=$li_filascargos+1;
	for($li_i=1;$li_i<$li_filascargos;$li_i++) {
		$ls_codigo=$_POST["txtcodcar".$li_i];
		$ls_nombre=$_POST["txtnomcar".$li_i];
		$ls_formula=$_POST["formu".$li_i];
		$ls_codestpro=$_POST["codestpro".$li_i];
		$ls_spgcuenta=$_POST["spgcuenta".$li_i];
		$ls_estcla=$_POST["estcla".$li_i];
		$arrResultado="";
		$arrResultado=$io_evalform->uf_evaluar($ls_formula,$ld_basimp,$lb_valido);
		$ld_result=$arrResultado['result'];
		$ld_subtot=$ld_subtot+$ld_result;
		$la_objectcargos[$li_i][1]="<input name=txtcodcar".$li_i." type=text id=txtcodcar".$li_i." class=sin-borde style= text-align:center size=5 value='".$ls_codigo."' readonly><input name=formu".$li_i." type=hidden id=formu".$li_i." value='".$ls_formula."'>";
		$la_objectcargos[$li_i][2]="<input name=txtnomcar".$li_i." type=text id=txtnomcar".$li_i." class=sin-borde style= text-align:left size=60 value='".$ls_nombre."' readonly>".
								   "<input name=codestpro".$li_i." type=hidden id=codestpro".$li_i." value='".$ls_codestpro."'><input name=spgcuenta".$li_i." type=hidden id=spgcuenta".$li_i." value='".$ls_spgcuenta."'><input name=estcla".$li_i." type=hidden id=estcla".$li_i." value='".$ls_estcla."'>";
		$la_objectcargos[$li_i][3]="<input name=txtmoncar".$li_i." type=text id=txtmoncar".$li_i." class=sin-borde size=20 style= text-align:center value='".$io_funsob->uf_convertir_numerocadena($ld_result)."' readonly>";
		$la_objectcargos[$li_i][4]="<a href=javascript:ue_removercargo(".$li_i.");><img src=../shared/imagebank/tools15/eliminar.gif alt=Aceptar width=15 height=15 border=0 style= text-align:center></a>";
	}	
	$la_objectcargos[$li_filascargos][1]="<input name=txtcodcar".$li_filascargos." type=text id=txtcodcar".$li_filascargos." class=sin-borde style= text-align:center size=5 readonly><input name=formu".$li_filascargos." type=hidden id=formu".$li_filascargos.">";
	$la_objectcargos[$li_filascargos][2]="<input name=txtnomcar".$li_filascargos." type=text id=txtnomcar".$li_filascargos." class=sin-borde style= text-align:left size=50 readonly>".
										 "<input name=codestpro".$li_filascargos." type=hidden id=codestpro".$li_filascargos."><input name=spgcuenta".$li_filascargos." type=hidden id=spgcuenta".$li_filascargos."><input name=estcla".$li_filascargos." type=hidden id=estcla".$li_filascargos.">";
	$la_objectcargos[$li_filascargos][3]="<input name=txtmoncar".$li_filascargos." type=text id=txtmoncar".$li_filascargos." class=sin-borde style= text-align:center size=20 readonly>";
	$la_objectcargos[$li_filascargos][4]="<input name=txtvacio type=text id=txtvacio class=sin-borde style= text-align:center size=5 readonly>";


    $ld_resultado = $ld_basimp + $ld_subtot;  
	$ls_subtotcargo=$io_funsob->uf_convertir_numerocadena($ld_resultado);
	
	//asignar total cargo
	$ls_montocargo = $io_funsob->uf_convertir_numerocadena($ld_subtot);
	$ls_montogeneral = $ls_subtotcargo;
}
/***************************************************************************************************************************************************************************/
/*******************************************************REMOVER CAMPO EN GRID CARGOS********************************************************************************************************************/
elseif($ls_operacion=="ue_removercargo")
{
    $ld_basimp = $io_funsob->uf_convertir_cadenanumero($ls_basimpant);
	$ld_subtot=0;
	        
	$li_filascargos=$_POST["filascargos"];
	$li_filascargos=$li_filascargos-1;
	$li_removercargo=$_POST["hidremovercargo"];
	$li_temp=0;
	for($li_i=1;$li_i<=$li_filascargos;$li_i++)
	{
		if($li_i!=$li_removercargo)
		{		
			$li_temp=$li_temp+1;
			$ls_codigo=$_POST["txtcodcar".$li_i];
			$ls_nombre=$_POST["txtnomcar".$li_i];
			$ls_formula=$_POST["formu".$li_i];
			$ls_codestpro=$_POST["codestpro".$li_i];
			$ls_spgcuenta=$_POST["spgcuenta".$li_i];
			$ls_estcla=$_POST["estcla".$li_i];
			$arrResultado="";
			$arrResultado=$io_evalform->uf_evaluar($ls_formula,$ld_basimp,$lb_valido);
			$ld_result=$arrResultado['result'];
		    $ld_subtot=$ld_subtot+$ld_result;
			$la_objectcargos[$li_temp][1]="<input name=txtcodcar".$li_temp." type=text id=txtcodcar".$li_temp." class=sin-borde style= text-align:center size=5 value='".$ls_codigo."' readonly><input name=formu".$li_temp." type=hidden id=formu".$li_temp." value='".$ls_formula."'>";
			$la_objectcargos[$li_temp][2]="<input name=txtnomcar".$li_temp." type=text id=txtnomcar".$li_temp." class=sin-borde style= text-align:left size=60 value='".$ls_nombre."' readonly >".
										  "<input name=codestpro".$li_temp." type=hidden id=codestpro".$li_temp." value='".$ls_codestpro."' ><input name=spgcuenta".$li_temp." type=hidden id=spgcuenta".$li_temp." value='".$ls_spgcuenta."' ><input name=estcla".$li_temp." type=hidden id=estcla".$li_temp." value='".$ls_estcla."'>";
			$la_objectcargos[$li_temp][3]="<input name=txtmoncar".$li_temp." type=text id=txtmoncar".$li_temp." class=sin-borde size=20 style= text-align:center value='".$io_funsob->uf_convertir_numerocadena($ld_result)."' readonly>";
			$la_objectcargos[$li_temp][4]="<a href=javascript:ue_removercargo(".$li_temp.");><img src=../shared/imagebank/tools15/eliminar.gif alt=Aceptar width=15 height=15 border=0 style= text-align:center></a>";
			
		}
	}
	$la_objectcargos[$li_filascargos][1]="<input name=txtcodcar".$li_filascargos." type=text id=txtcodcar".$li_filascargos." class=sin-borde style= text-align:center size=5 readonly><input name=formu".$li_filascargos." type=hidden id=formu".$li_filascargos.">";
	$la_objectcargos[$li_filascargos][2]="<input name=txtnomcar".$li_filascargos." type=text id=txtnomcar".$li_filascargos." class=sin-borde style= text-align:left size=50 readonly>".
										"<input name=codestpro".$li_filascargos." type=hidden id=codestpro".$li_filascargos."><input name=spgcuenta".$li_filascargos." type=hidden id=spgcuenta".$li_filascargos."><input name=estcla".$li_filascargos." type=hidden id=estcla".$li_filascargos.">";
	$la_objectcargos[$li_filascargos][3]="<input name=txtmoncar".$li_filascargos." type=text id=txtmoncar".$li_filascargos." class=sin-borde style= text-align:center size=20 readonly>";
	$la_objectcargos[$li_filascargos][4]="<input name=txtvacio type=text id=txtvacio class=sin-borde style= text-align:center size=5 readonly>";

	$ld_resultado = $ld_basimp + $ld_subtot;  
	$ls_subtotcargo=$io_funsob->uf_convertir_numerocadena($ld_resultado);
	
	//asignar total cargo
	$ls_montogeneral = $ls_subtotcargo;
	$ls_montocargo = $io_funsob->uf_convertir_numerocadena($ld_subtot);
	
}
/***************************************************************************************************************************************************************************/
elseif($ls_operacion=="ue_cargarcontrato")
{
	require_once("class_folder/sigesp_sob_c_variacion.php");
	$io_variacion=new sigesp_sob_c_variacion();
	$la_aumento=$la_disminucion="";

	$lb_valido=$io_variacion->uf_select_variacion_total($ls_codcon,$ld_totalvariacion);
	
	$ld_totalaumento=0;
	$ld_totaldisminucion=0;

/*
	if($lb_valido!=0)
	{
		$x = (count($la_aumento, COUNT_RECURSIVE) / count($la_aumento)) - 1;
		for($li_i=1;$li_i<=$x;$li_i++)
		{
			$ld_totalaumento=$ld_totalaumento+$la_aumento["monto"][$li_i];
		}
	}
	$lb_valido=$io_variacion->uf_select_variacion($ls_codcon,2,$la_disminucion);
	if($lb_valido!=0)
	{
		$x = (count($la_disminucion, COUNT_RECURSIVE) / count($la_disminucion)) - 1;
		for($li_i=1;$li_i<=$x;$li_i++)
		{
			$ld_totaldisminucion=$ld_totaldisminucion+$la_disminucion["monto"][$li_i];
		}
	}	
	
	$ld_totalvariacion=$ld_totalaumento-$ld_totaldisminucion;
*/	
	$la_contrato=$io_contrato->uf_select_contrato($ls_codcon);
	
	if ($la_contrato!="")
	{
		$io_datastore->data=$la_contrato;
		$li_i=1;
		
		$ls_codcon=$io_datastore->getValue("codcon",$li_i);

		$ls_moncon=$io_funsob->uf_convertir_numerocadena($io_datastore->getValue("monparasi",$li_i));
				
	}	

	$ld_montototalanticipoaux="";
	$ld_montototalanticipoaux=$io_anticipo->uf_calcular_montoanticipo($ls_codcon,$ld_montototalanticipoaux);
	$ld_montototalanticipo=$io_funsob->uf_convertir_numerocadena($ld_montototalanticipoaux);
	

	$ld_montocontrato=$la_contrato["monparasi"][1];

	$ld_montocontratofinal=$ld_montocontrato+$ld_totalvariacion;	
	
	$ld_montocontrato=$io_funsob->uf_convertir_numerocadena($ld_montocontrato);	
	$ld_montocontratofinal=$io_funsob->uf_convertir_numerocadena($ld_montocontratofinal);
	
	$ld_monvar=$io_funsob->uf_convertir_numerocadena($ld_totalvariacion);
	
	$ls_desobr=$la_contrato["obsasi"][1];
	
	//cargar presupuesto
	if($_SESSION["la_empresa"]['estantspg']=='1') {
		$rs_datacuentas = $io_anticipo->uf_load_cuentaspresupuestarias($ls_codcon);
		$li_row=0;
		while(!$rs_datacuentas->EOF)
		{
			$ls_codestpro1=$rs_datacuentas->fields["codestpro1"];
			$ls_codestpro2=$rs_datacuentas->fields["codestpro2"];
			$ls_codestpro3=$rs_datacuentas->fields["codestpro3"];
			$ls_codestpro4=$rs_datacuentas->fields["codestpro4"];
			$ls_codestpro5=$rs_datacuentas->fields["codestpro5"];
			$ls_estcla=$rs_datacuentas->fields["estcla"];
			$ls_spgcuenta=$rs_datacuentas->fields["spg_cuenta"];
			$ls_codestpro=$ls_codestpro1.$ls_codestpro2.$ls_codestpro3.$ls_codestpro4.$ls_codestpro5;
			$arrResultado="";
			$as_programatica="";
			$arrResultado=$io_fun_sob->uf_formatoprogramatica($ls_codestpro,$as_programatica);
			$as_programatica=$arrResultado["as_programatica"];
			$li_row++;
			$la_objectcuentas[$li_row][1]="<input name=txtcodcue".$li_row." type=text id=txtcodcue".$li_row." class=sin-borde style= text-align:center size=40 value='".$as_programatica."' readonly><input name=codest1".$li_row." type=hidden id=codest1".$li_row." value='".$ls_codestpro1."'><input name=codest2".$li_row." type=hidden id=codest2".$li_row." value='".$ls_codestpro2."'><input name=codest3".$li_row." type=hidden id=codest3".$li_row." value='".$ls_codestpro3."'><input name=codest4".$li_row." type=hidden id=codest4".$li_row." value='".$ls_codestpro4."'><input name=codest5".$li_row." type=hidden id=codest5".$li_row." value='".$ls_codestpro5."'>".
												"<input name=estcar".$li_row." type=hidden id=estcar".$li_row." value=''>";
			$la_objectcuentas[$li_row][2]="<input name=txtestcla".$li_row." type=text id=txtestcla".$li_row." class=sin-borde style= text-align:center size=20 value='".$ls_estcla."' readonly>";
			$la_objectcuentas[$li_row][3]="<input name=txtnomcue".$li_row." type=text id=txtnomcue".$li_row." class=sin-borde style= text-align:left size=10 value='".$ls_spgcuenta."' readonly >";
			$la_objectcuentas[$li_row][4]="<input name=txtmoncue".$li_row." type=text id=txtmoncue".$li_row." class=sin-borde size=20 style= text-align:right value='0,00' onKeyPress=return(currencyFormat(this,'.',',',event)) onBlur=javascript:ue_validarmonto()>";
			$la_objectcuentas[$li_row][5]="";
			
			
			$rs_datacuentas->MoveNext();
		}
		$li_filascuentas=$li_row;
	}
	$lb_valido=$io_obra->uf_select_obra($io_datastore->getValue("codobr",1),$la_obra);	
	
//	if($lb_valido)
//		$ls_desobr=$la_obra["desobr"][1];
		
//	$ls_operacion="ue_nuevo";		
	$ls_chk="C";
}
elseif($ls_operacion=="ue_guardar")
{
	$ld_monto=$io_funsob->uf_convertir_cadenanumero($ls_monto);
	$ld_montotant=$io_funsob->uf_convertir_cadenanumero($ls_montotant);
	$lf_fecant=$io_function->uf_convertirdatetobd($ls_fecant);
	$lf_fecintant=$io_function->uf_convertirdatetobd($ls_fecintant);
	$la_data="";
	$la_data=$io_anticipo->uf_select_anticipo ($ls_codant,$ls_codcon,$la_data);
	$ls_hidstatus=$_POST["hidstatus"];
	$lb_valido=$io_anticipo->uf_validar_disponibilidad_anticipos($ls_codcon ,$ls_codant,$ld_monto);
	if($ls_fecfac!=''){
		$lf_fecfac=$io_function->uf_convertirdatetobd($ls_fecfac);
	}
	else{
		$lf_fecfac=$lf_fecant;
	}
	$ls_montoiva = $io_funsob->uf_convertir_cadenanumero($ls_montocargo);
	$ls_montoretencion = $io_funsob->uf_convertir_cadenanumero($ls_montoret);
	$lb_existe=$io_anticipo->uf_validat_cuenta($ls_sc_cuenta);
	if(!$lb_existe)
	{
		$lb_valido=false;
		$io_msg->message("La cuenta Contable de Anticipo para Contratistas no Existe.");
		
	}
	if($lb_valido) {
		if($ls_hidstatus!="C") {
			$io_anticipo->io_sql->begin_transaction();
			$ls_codantaux=$ls_codant;  
			$arrResultado="";
			$arrResultado=$io_anticipo->uf_guardar_anticipo($ls_codcon ,$ls_codant ,$lf_fecant,$lf_fecintant,$ls_porant,
														$ld_monto,$ls_conant,$ld_montotant,$ls_sc_cuenta,
														$ls_numrecdoc,$ls_numref,$lf_fecfac,$ls_montoiva,$ls_montoretencion,$la_seguridad);
			$lb_valido=$arrResultado["lb_valido"];
			$ls_codant=$arrResultado["as_codant"];
			
			
			if($_SESSION["la_empresa"]['estantspg']=='1'){
				if($lb_valido){
					/***********************************CUENTAS PRESUPUESTARIAS************************************************/ 	 
					$la_cuentas["codest1"][1]="";
					$la_cuentas["codest2"][1]="";
					$la_cuentas["codest3"][1]="";
					$la_cuentas["codest4"][1]="";
					$la_cuentas["codest5"][1]="";
					$la_cuentas["estcla"][1]="";
					$la_cuentas["nomcue"][1]="";
					$la_cuentas["moncue"][1]="";
					for ($li_i=1;$li_i<=$li_filascuentas;$li_i++)
					{
						$la_cuentas["codest1"][$li_i]=$_POST["codest1".$li_i];
						$la_cuentas["codest2"][$li_i]=$_POST["codest2".$li_i];
						$la_cuentas["codest3"][$li_i]=$_POST["codest3".$li_i];
						$la_cuentas["codest4"][$li_i]=$_POST["codest4".$li_i];
						$la_cuentas["codest5"][$li_i]=$_POST["codest5".$li_i];
						$la_cuentas["estcla"][$li_i]=$_POST["txtestcla".$li_i];
						$la_cuentas["nomcue"][$li_i]=$_POST["txtnomcue".$li_i];
						$la_cuentas["moncue"][$li_i]=$_POST["txtmoncue".$li_i];
				
					}
					$lb_valido=$io_anticipo->uf_update_dtcuentas($ls_codant,$ls_codcon,$la_cuentas,$li_filascuentas,$la_seguridad); 
					/*****************************************************************************************/ 	 	 
		 		}
		 		
				if($lb_valido) {
					/***********************************CARGOS************************************************/
					if($_POST['txtcodcar1']!='') { 	 
						$la_cargos["codcar"][1]="";
						$la_cargos["monto"][1]="";
						$la_cargos["formula"][1]="";
						$la_cargos["codestpro"][1]="";
						$la_cargos["spgcuenta"][1]="";
						$la_cargos["estcla"][1]="";
						for ($li_i=1;$li_i<$li_filascargos;$li_i++)
						{
							$la_cargos["codcar"][$li_i]=$_POST["txtcodcar".$li_i];
							$la_cargos["monto"][$li_i]=$_POST["txtmoncar".$li_i];
							$la_cargos["formula"][$li_i]=$_POST["formu".$li_i];
							$la_cargos["codestpro"][$li_i]=$_POST["codestpro".$li_i];
							$la_cargos["spgcuenta"][$li_i]=$_POST["spgcuenta".$li_i];
							$la_cargos["estcla"][$li_i]=$_POST["estcla".$li_i];
				
						}
						$lb_valido=$io_anticipo->uf_update_dtcargos($ls_codant,$ls_codcon,$ls_basimpant,$la_cargos,$li_filascargos,$la_seguridad);
					} 
					/*****************************************************************************************/ 	 	 
		 		}
		 		
			}
			if($lb_valido) {
				/***********************************RETENCIONES*******************************************/ 	 	
				if($_POST['txtcodret1']!=''){
					$la_retenciones["codret"][1]="";
					$la_retenciones["monret"][1]="";
					$la_retenciones["montotret"][1]="";
									
					for ($li_i=1;$li_i<$li_filasretenciones;$li_i++) {
						$la_retenciones["codret"][$li_i]=$_POST["txtcodret".$li_i];
						$la_retenciones["monret"][$li_i]=$_POST["txtmonret".$li_i];
						$la_retenciones["montotret"][$li_i]=$_POST["txttotret".$li_i];
					}
					$lb_valido=$io_anticipo->uf_update_dtretenciones($ls_codant,$ls_codcon,$la_retenciones,$li_filasretenciones,$la_seguridad);
				}
				/*****************************************************************************************/ 	    
			}
			
			if($lb_valido) {
				
				if($ls_codantaux!=$ls_codant){
					$io_msg->message("Se le asigno el nuevo numero ".$ls_codant." ");
				}

				$io_anticipo->io_sql->commit();
				$io_msg->message("El Anticipo ha sido Registrado.");
				$ls_hidstatus="C";
			}
			else {
				$io_anticipo->io_sql->rollback();
				$io_msg->message("Se genero un error al registrar el Anticipo.");
			}
		}
		else {
			if($lb_existe) {
				$li_estado=$io_anticipo->uf_select_estado($ls_codcon,$ls_codant);
				$ls_estspgscg=$io_obra->uf_contabilizado("SELECT estspgscg FROM sob_anticipo WHERE codemp='$ls_codemp' AND codcon='$ls_codcon' AND codant='$ls_codant'");
					if($li_estado==1 && $ls_estspgscg==0){
						$la_retenciones["codret"][1]="";
						$la_retenciones["monret"][1]="";
						$la_retenciones["montotret"][1]="";
						$ls_monto=$io_funsob->uf_convertir_cadenanumero($ls_monto);
						$ls_montotant=$io_funsob->uf_convertir_cadenanumero($ls_montotant);
						$ls_porant=$io_funsob->uf_convertir_cadenanumero($ls_porant);
						$ls_fecant=$io_function->uf_convertirdatetobd($ls_fecant);
						$ls_fecintant=$io_function->uf_convertirdatetobd($ls_fecintant);
						$io_anticipo->io_sql->begin_transaction();
						$lb_valido=$io_anticipo->uf_update_anticipo($ls_codcon, $ls_codant,$ls_fecant,$ls_fecintant,$ls_porant,$ls_monto,$ls_conant,$ls_montotant,
																			$ls_sc_cuenta,$ls_numrecdoc,$ls_numref,$la_seguridad);
						if($_SESSION["la_empresa"]['estantspg']=='1'){																			
							if($lb_valido){
								/***********************************CUENTAS PRESUPUESTARIAS************************************************/ 	 
								$la_cuentas["codest1"][1]="";
								$la_cuentas["codest2"][1]="";
								$la_cuentas["codest3"][1]="";
								$la_cuentas["codest4"][1]="";
								$la_cuentas["codest5"][1]="";
								$la_cuentas["estcla"][1]="";
								$la_cuentas["nomcue"][1]="";
								$la_cuentas["moncue"][1]="";
								for ($li_i=1;$li_i<=$li_filascuentas;$li_i++)
								{
									$la_cuentas["codest1"][$li_i]=$_POST["codest1".$li_i];
									$la_cuentas["codest2"][$li_i]=$_POST["codest2".$li_i];
									$la_cuentas["codest3"][$li_i]=$_POST["codest3".$li_i];
									$la_cuentas["codest4"][$li_i]=$_POST["codest4".$li_i];
									$la_cuentas["codest5"][$li_i]=$_POST["codest5".$li_i];
									$la_cuentas["estcla"][$li_i]=$_POST["txtestcla".$li_i];
									$la_cuentas["nomcue"][$li_i]=$_POST["txtnomcue".$li_i];
									$la_cuentas["moncue"][$li_i]=$_POST["txtmoncue".$li_i];
							
								}
								$lb_valido=$io_anticipo->uf_update_dtcuentas($ls_codant,$ls_codcon,$la_cuentas,$li_filascuentas,$la_seguridad); 
								/*****************************************************************************************/ 	 	 
		 					}
		 		
							if($lb_valido) {
								/***********************************CARGOS************************************************/
								if($_POST['txtcodcar']!='') { 	 
									$la_cargos["codcar"][1]="";
									$la_cargos["monto"][1]="";
									$la_cargos["formula"][1]="";
									$la_cargos["codestpro"][1]="";
									$la_cargos["spgcuenta"][1]="";
									$la_cargos["estcla"][1]="";
									for ($li_i=1;$li_i<$li_filascargos;$li_i++)
									{
										$la_cargos["codcar"][$li_i]=$_POST["txtcodcar".$li_i];
										$la_cargos["monto"][$li_i]=$_POST["txtmoncar".$li_i];
										$la_cargos["formula"][$li_i]=$_POST["formu".$li_i];
										$la_cargos["codestpro"][$li_i]=$_POST["codestpro".$li_i];
										$la_cargos["spgcuenta"][$li_i]=$_POST["spgcuenta".$li_i];
										$la_cargos["estcla"][$li_i]=$_POST["estcla".$li_i];
							
									}
									$lb_valido=$io_anticipo->uf_update_dtcargos($ls_codant,$ls_codcon,$ls_basimpant,$la_cargos,$li_filascargos,$la_seguridad);
								} 
								/*****************************************************************************************/ 	 	 
					 		}
		 		
						}
						if($lb_valido) {
							/***********************************RETENCIONES*******************************************/ 	 	
							if($_POST['txtcodret1']!=''){
								$la_retenciones["codret"][1]="";
								$la_retenciones["monret"][1]="";
								$la_retenciones["montotret"][1]="";
												
								for ($li_i=1;$li_i<$li_filasretenciones;$li_i++) {
									$la_retenciones["codret"][$li_i]=$_POST["txtcodret".$li_i];
									$la_retenciones["monret"][$li_i]=$_POST["txtmonret".$li_i];
									$la_retenciones["montotret"][$li_i]=$_POST["txttotret".$li_i];
								}
								$lb_valido=$io_anticipo->uf_update_dtretenciones($ls_codant,$ls_codcon,$la_retenciones,$li_filasretenciones,$la_seguridad);
							}
							else
							{
								$lb_valido=$io_anticipo->uf_delete_retenciones($ls_codant,$ls_codcon);
							}
							/*****************************************************************************************/ 	    
						}
						if($lb_valido) {
							$ls_codcon="";
							$ls_codant="";
							$ls_fecintant="";
							$ls_fecant="";
							$ls_monto="0,00";
							$ls_porant="0,00";
							$ls_totreten="0,00";
							$ls_sc_cuenta="";
							$ls_conant="";
							$ls_totreten="0,00";
							$ld_montocontratofinal="";
							$ld_monvar="";
							$ls_montotant="0,00";
							$ls_estant="";
							$ls_datoscontrato="OCULTAR";
						}

						if($lb_valido===false){
							$io_mensaje->error_modificar();
							$io_msg->message("en retenciones");
							$io_anticipo->io_sql->rollback();
						}
						elseif($lb_valido===true) {
							$io_mensaje->modificar();
							$io_anticipo->io_sql->commit();
						}
					}
					else {
						if($ls_estspgscg==0) {
							$ls_estado=$io_funsob->uf_convertir_numeroestado($li_estado);
							$io_msg->message("El registro no puede ser modificado, su estado es $ls_estado");
						}
						else {
							$io_msg->message("El registro no puede ser modificado, ya esta Comprometido");
						}
					}
			}
			else {
				$io_msg->message("El anticipo no existe");
			}
		}
	}
	
}
elseif($ls_operacion=="ue_cargaranticipo"){
	
	/************************CARGANDO CUENTAS**************************************************/ 
	$rs_datacuentas=$io_anticipo->uf_select_cuentas($ls_codant, $ls_codcon);
	$li_row=0;
	while(!$rs_datacuentas->EOF)
	{
		$ls_codestpro1=$rs_datacuentas->fields["codestpro1"];
		$ls_codestpro2=$rs_datacuentas->fields["codestpro2"];
		$ls_codestpro3=$rs_datacuentas->fields["codestpro3"];
		$ls_codestpro4=$rs_datacuentas->fields["codestpro4"];
		$ls_codestpro5=$rs_datacuentas->fields["codestpro5"];
		$ls_estcla=$rs_datacuentas->fields["estcla"];
		$ls_spgcuenta=$rs_datacuentas->fields["spg_cuenta"];
		$li_monto=number_format($rs_datacuentas->fields["monto"],2,',','.');
		$ls_codestpro=$ls_codestpro1.$ls_codestpro2.$ls_codestpro3.$ls_codestpro4.$ls_codestpro5;
		$arrResultado="";
		$as_programatica="";
		$arrResultado=$io_fun_sob->uf_formatoprogramatica($ls_codestpro,$as_programatica);
		$as_programatica=$arrResultado["as_programatica"];
		$li_row++;
		$la_objectcuentas[$li_row][1]="<input name=txtcodcue".$li_row." type=text id=txtcodcue".$li_row." class=sin-borde style= text-align:center size=40 value='".$as_programatica."' readonly><input name=codest1".$li_row." type=hidden id=codest1".$li_row." value='".$ls_codestpro1."'><input name=codest2".$li_row." type=hidden id=codest2".$li_row." value='".$ls_codestpro2."'><input name=codest3".$li_row." type=hidden id=codest3".$li_row." value='".$ls_codestpro3."'><input name=codest4".$li_row." type=hidden id=codest4".$li_row." value='".$ls_codestpro4."'><input name=codest5".$li_row." type=hidden id=codest5".$li_row." value='".$ls_codestpro5."'>".
											"<input name=estcar".$li_row." type=hidden id=estcar".$li_row." value=''>";
		$la_objectcuentas[$li_row][2]="<input name=txtestcla".$li_row." type=text id=txtestcla".$li_row." class=sin-borde style= text-align:center size=20 value='".$ls_estcla."' readonly>";
		$la_objectcuentas[$li_row][3]="<input name=txtnomcue".$li_row." type=text id=txtnomcue".$li_row." class=sin-borde style= text-align:left size=10 value='".$ls_spgcuenta."' readonly >";
		$la_objectcuentas[$li_row][4]="<input name=txtmoncue".$li_row." type=text id=txtmoncue".$li_row." class=sin-borde size=20 style= text-align:right value='".$li_monto."' onKeyPress=return(currencyFormat(this,'.',',',event)) onBlur=javascript:uf_calculartot()>";
		$la_objectcuentas[$li_row][5]="";
		
		
		$rs_datacuentas->MoveNext();
	}
	
	$li_filascuentas=$li_row;
	/*****************************************************************************************/
	
	/************************CARGANDO CARGOS**************************************************/ 
	$rs_datacargos=$io_anticipo->uf_select_cargos($ls_codant, $ls_codcon);
	$ld_totcar = 0;
	$li_i=0;
	while(!$rs_datacargos->EOF)
	{
		$ld_totcar = $ld_totcar + $rs_datacargos->fields["monto"];
		$ls_codigo=$rs_datacargos->fields["codcar"];
		$ls_nombre=$rs_datacargos->fields["dencar"];
		$ls_moncar=number_format($rs_datacargos->fields["monto"],2,',','.');
		$ls_formula=$rs_datacargos->fields["formula"];
		$ls_codestpro=$rs_datacargos->fields["codestpro"];
		$ls_spgcuenta=$rs_datacargos->fields["spgcuenta"];
		$ls_estcla=$rs_datacargos->fields["estcla"];
				
		$li_i++;
		$la_objectcargos[$li_i][1]="<input name=txtcodcar".$li_i." type=text id=txtcodcar".$li_i." class=sin-borde style= text-align:center size=5 value='".$ls_codigo."' readonly>".
									"<input name=formu".$li_i." type=hidden id=formu".$li_i." value='".$ls_formula."'>";
		$la_objectcargos[$li_i][2]="<input name=txtnomcar".$li_i." type=text id=txtnomcar".$li_i." class=sin-borde style= text-align:left size=60 value='".$ls_nombre."' readonly >".
									"<input name=codestpro".$li_i." type=hidden id=codestpro".$li_i." value='".$ls_codestpro."'>".
									"<input name=spgcuenta".$li_i." type=hidden id=spgcuenta".$li_i." value='".$ls_spgcuenta."'>".
									"<input name=estcla".$li_i." type=hidden id=estcla".$li_i." value='".$ls_estcla."'>";
		$la_objectcargos[$li_i][3]="<input name=txtmoncar".$li_i." type=text id=txtmoncar".$li_i." class=sin-borde size=20 style= text-align:center value='".$ls_moncar."' readonly>";
		$la_objectcargos[$li_i][4]="<a href=javascript:ue_removercargo(".$li_i.");><img src=../shared/imagebank/tools15/eliminar.gif alt=Aceptar width=15 height=15 border=0 style= text-align:center></a>";
		
		
		$rs_datacargos->MoveNext();
	}
	
	$li_filascargos=$li_i + 1;
	$la_objectcargos[$li_filascargos][1]="<input name=txtcodcar".$li_filascargos." type=text id=txtcodcar".$li_filascargos." class=sin-borde style= text-align:center size=5 readonly>".
										 "<input name=formu".$li_filascargos." type=hidden id=formu".$li_filascargos.">";
	$la_objectcargos[$li_filascargos][2]="<input name=txtnomcar".$li_filascargos." type=text id=txtnomcar".$li_filascargos." class=sin-borde style= text-align:left size=50 readonly>".
										 "<input name=codestpro".$li_filascargos." type=hidden id=codestpro".$li_filascargos.">".
										 "<input name=spgcuenta".$li_filascargos." type=hidden id=spgcuenta".$li_filascargos.">".
										 "<input name=estcla".$li_filascargos." type=hidden id=estcla".$li_filascargos.">";
	$la_objectcargos[$li_filascargos][3]="<input name=txtmoncar".$li_filascargos." type=text id=txtmoncar".$li_filascargos." class=sin-borde style= text-align:center size=20 readonly>";
	$la_objectcargos[$li_filascargos][4]="<input name=txtvacio type=text id=txtvacio class=sin-borde style= text-align:center size=5 readonly>";
	$ls_basimpant = $ls_monto;
	$ld_resultado = $io_funsob->uf_convertir_cadenanumero($ls_basimpant) + $ld_totcar;  
	$ls_subtotcargo=$io_funsob->uf_convertir_numerocadena($ld_resultado);
	
	//asignar total cargo
	$ls_montocargo = $io_funsob->uf_convertir_numerocadena($ld_totcar);
	$ls_montogeneral = $ls_subtotcargo;
	/*****************************************************************************************/
	
	/************************CARGANDO RETENCIONES**************************************************/ 
	$rs_dataretenciones=$io_anticipo->uf_select_retenciones($ls_codant, $ls_codcon);
	$ls_totreten = 0;
	$li_i=0;
	while(!$rs_dataretenciones->EOF)
	{
		$ls_codigo=$rs_dataretenciones->fields["codded"];
		$ls_descripcion=$rs_dataretenciones->fields["dended"];
		$ls_cuenta=$rs_dataretenciones->fields["sc_cuenta"];
		$ls_deduccion=$rs_dataretenciones->fields["monded"];
		$ls_monret=$rs_dataretenciones->fields["monret"];
		$ls_totret=$rs_dataretenciones->fields["montotret"];
		$ls_formula=$rs_dataretenciones->fields["formula"];
		
		$ls_totreten = $ls_totreten + $ls_totret;
		$li_i++;
		$la_objectretenciones[$li_i][1]="<input name=txtcodret".$li_i." type=text id=txtcodret".$li_i." class=sin-borde value='".$ls_codigo."' style= text-align:center size=5 readonly>";
		$la_objectretenciones[$li_i][2]="<input name=txtdesret".$li_i." type=text id=txtdesret".$li_i." class=sin-borde value='".$ls_descripcion."' style= text-align:left size=30 readonly>";
		$la_objectretenciones[$li_i][3]="<input name=txtcueret".$li_i." type=text id=txtcueret".$li_i." class=sin-borde value='".$ls_cuenta."' style= text-align:left size=20 readonly>";
		$la_objectretenciones[$li_i][4]="<input name=txtdedret".$li_i." type=text id=txtdedret".$li_i." class=sin-borde value='".$io_funsob->uf_convertir_numerocadena($ls_deduccion)."' style= text-align:left size=15 readonly><input name=formula".$li_i." type=hidden id=formula".$li_i." value='".$ls_formula."'>";
		$la_objectretenciones[$li_i][5]="<input name=txtmonret".$li_i." type=text id=txtmonret".$li_i." class=sin-borde value='".$io_funsob->uf_convertir_numerocadena($ls_monret)."' style= text-align:left size=15 onKeyPress=return(currencyFormat(this,'.',',',event)) onBlur=ue_calcretencion(this);>";
		$la_objectretenciones[$li_i][6]="<input name=txttotret".$li_i." type=text id=txttotret".$li_i." class=sin-borde value='".$io_funsob->uf_convertir_numerocadena($ls_totret)."' style= text-align:left size=15 readonly>";
	    $la_objectretenciones[$li_i][7]="<a href=javascript:ue_removerretenciones(".$li_i.");><img src=../shared/imagebank/tools15/eliminar.gif alt=Aceptar width=15 height=15 border=0 style= text-align:center></a>";
	
		
		$rs_dataretenciones->MoveNext();
	}
	$li_filasretenciones=$li_i+1;	
	$la_objectretenciones[$li_filasretenciones][1]="<input name=txtcodret".$li_filasretenciones." type=text id=txtcodret".$li_filasretenciones." class=sin-borde style= text-align:center size=5 readonly>";
	$la_objectretenciones[$li_filasretenciones][2]="<input name=txtdesret".$li_filasretenciones." type=text id=txtdesret".$li_filasretenciones." class=sin-borde style= text-align:left size=30 readonly>";
	$la_objectretenciones[$li_filasretenciones][3]="<input name=txtcueret".$li_filasretenciones." type=text id=txtcueret".$li_filasretenciones." class=sin-borde  style= text-align:center size=20 readonly><input name=formula".$li_filasretenciones." type=hidden id=formula".$li_filasretenciones.">";
	$la_objectretenciones[$li_filasretenciones][4]="<input name=txtdedret".$li_filasretenciones." type=text id=txtdedret".$li_filasretenciones." class=sin-borde  style= text-align:center size=15 readonly>";
	$la_objectretenciones[$li_filasretenciones][5]="<input name=txtmonret".$li_filasretenciones." type=text id=txtmonret".$li_filasretenciones." class=sin-borde style= text-align:left size=15 readonly>";
	$la_objectretenciones[$li_filasretenciones][6]="<input name=txttotret".$li_filasretenciones." type=text id=txttotret".$li_filasretenciones." class=sin-borde style= text-align:left size=15 readonly>";
	$la_objectretenciones[$li_filasretenciones][7]="<input name=txtvacio type=text id=txtvacio class=sin-borde style= text-align:center size=5 readonly>";
	$ld_totcargo = $io_funsob->uf_convertir_cadenanumero($ls_subtotcargo);
	$ls_montotval= $ld_totcargo-$ls_totreten;
	$ls_montoret=$io_funsob->uf_convertir_numerocadena($ls_totreten);
	$ls_montogeneral=$io_funsob->uf_convertir_numerocadena($ls_montotval);
	/*****************************************************************************************/
}
elseif($ls_operacion=="ue_eliminar")///Esto es una eliminacion lógica!
{
	$lb_existe=$io_anticipo->uf_select_anticipo($ls_codant,$ls_codcon,$la_data);	
	if ($lb_existe)
	{
		$lb_valido=true;
		$li_estado=$io_anticipo->uf_select_estado($ls_codcon,$ls_codant);
		$ls_estspgscg=$io_obra->uf_contabilizado("SELECT estspgscg FROM sob_anticipo WHERE codemp='$ls_codemp' AND codcon='$ls_codcon' AND codant='$ls_codant'");
			if($li_estado==1 && $ls_estspgscg==0)
			{
				$io_anticipo->io_sql->begin_transaction();
				$lb_ultimoanticipo=$io_anticipo->uf_verificar_anticipoeliminar($ls_codant);
				$ls_estpereli=$_SESSION["la_empresa"]["estpereli"];
				if($lb_ultimoanticipo || $ls_estpereli=="1")
				{
					if($_SESSION["la_empresa"]['estantspg']=='1'){
						$lb_valido=$io_anticipo->uf_delete_cuentas($ls_codant, $ls_codcon);
						if ($lb_valido) {
							$lb_valido=$io_anticipo->uf_delete_cargos($ls_codant, $ls_codcon);
						}	
					}

					if ($lb_valido) {
						$lb_valido=$io_anticipo->uf_delete_retenciones($ls_codant, $ls_codcon);
					}
					if ($lb_valido){
						$lb_valido=$io_anticipo->uf_delete_anticipo($ls_codcon,$ls_codant,$la_seguridad);
					}
					
					if($lb_valido)
					{
						$io_msg->message("El Anticipo ha sido eliminado exitosamente");
						$io_anticipo->io_sql->commit();
					}
					else
					{
						$io_msg->message("Ocurrio un error al eliminar el Anticipo");
						$io_anticipo->io_sql->rollback();
					}
				}
				else
				{
					$io_anticipo->io_sql->begin_transaction();
					$lb_valido=$io_anticipo->uf_update_estado($ls_codcon,$ls_codant,3,$la_seguridad);
					if($lb_valido)
					{
						$io_mensaje->anular();
						$io_anticipo->io_sql->commit();
					}
					else
					{
						$io_msg->message("Ocurrio un error al anular el anticipo");
						$io_anticipo->io_sql->rollback();
					}
				}
			}
			else
			{
				if($ls_estspgscg==0)
				{
					$ls_estado=$io_funsob->uf_convertir_numeroestado($li_estado);
					if ($ls_estado=="ANULADO")
						$io_msg->message("Este Anticipo ya está Anulado!!!");
					else
						$io_msg->message("Este Anticipo no puede ser Anulado, su estado es ".$ls_estado);
				}
				else
				{
					$io_msg->message("Este Anticipo no puede ser Anulado, ya esta Contabilizado");
				}
			}
	}
	else
	{
		$io_msg->message("Debe seleccionar un Anticipo existente!!!");
	}
	$ls_codcon="";
	$ls_codant="";
	$ls_fecintant="";
	$ls_fecant="";
	$ls_monto="0,00";
	$ls_totreten="0,00";
	$ls_porant="0,00";
	$ls_sc_cuenta="";
	$ls_conant="";
	$ls_montotant="0,00";	
	$ld_montocontratofinal="";
	$ld_monvar="";
	$ls_estant="";
	$ls_datoscontrato="OCULTAR";
	$ls_basimpant='0,00';
	$ls_montocargo='0,00';
	$ls_subtotcargo='0,00';
	$ls_montoret = '0,00';
	$ls_montogeneral = '0,00'; 
	$ls_hidcodasi='';
	$ls_numrecdoc = '';
	$ls_numref = '';
	$ls_fecfac = '';
	
	$li_filasretenciones=1;
	$la_objectretenciones[1][1]="<input name=txtcodret1 type=text id=txtcodret1 class=sin-borde style= text-align:center size=5 readonly>";
	$la_objectretenciones[1][2]="<input name=txtdesret1 type=text id=txtdesret1 class=sin-borde style= text-align:left size=30 readonly>";
	$la_objectretenciones[1][3]="<input name=txtcueret1 type=text id=txtcueret1 class=sin-borde style= text-align:center size=20 readonly>";
	$la_objectretenciones[1][4]="<input name=txtdedret1 type=text id=txtdedret1 class=sin-borde style= text-align:center size=15 readonly><input name=formula1 type=hidden id=formula1>";
	$la_objectretenciones[1][5]="<input name=txtmonret1 type=text id=txtmonret1 class=sin-borde style= text-align:center size=15 readonly>";
	$la_objectretenciones[1][6]="<input name=txttotret1 type=text id=txttotret1 class=sin-borde style= text-align:center size=15 readonly>";
	$la_objectretenciones[1][7]="<input name=txtvacio type=text id=txtvacio class=sin-borde style= text-align:center size=5 readonly>";
	
	$li_filascuentas=1;
	$la_objectcuentas[1][1]="<input name=txtcodcue1 type=text id=txtcodcue1 class=sin-borde style= text-align:center size=40 readonly><input name=codest11 type=hidden id=codest11><input name=codest21 type=hidden id=codest21><input name=codest31 type=hidden id=codest31><input name=codest41 type=hidden id=codest41><input name=codest51 type=hidden id=codest51>";
	$la_objectcuentas[1][2]="<input name=txtestcla1 type=text id=txtestcla1 class=sin-borde style= text-align:center size=20 readonly>";
	$la_objectcuentas[1][3]="<input name=txtnomcue1 type=text id=txtnomcue1 class=sin-borde style= text-align:left size=10 readonly>";
	$la_objectcuentas[1][4]="<input name=txtmoncue1 type=text id=txtmoncue1 class=sin-borde style= text-align:center size=20 readonly><input name=disponible1 type=hidden id=disponible1>";
	$la_objectcuentas[1][5]="<input name=txtvacio2 type=text id=txtvacio2 class=sin-borde style= text-align:center size=5 readonly>";
	
	$li_filascargos=1;
	$la_objectcargos[$li_filascargos][1]="<input name=txtcodcar".$li_filascargos." type=text id=txtcodcar".$li_filascargos." class=sin-borde style= text-align:center size=5 readonly><input name=formu".$li_filascargos." type=hidden id=formu".$li_filascargos.">";
	$la_objectcargos[$li_filascargos][2]="<input name=txtnomcar".$li_filascargos." type=text id=txtnomcar".$li_filascargos." class=sin-borde style= text-align:left size=50 readonly>".
										"<input name=codestpro".$li_filascargos." type=hidden id=codestpro".$li_filascargos."><input name=spgcuenta".$li_filascargos." type=hidden id=spgcuenta".$li_filascargos."><input name=estcla".$li_filascargos." type=hidden id=estcla".$li_filascargos.">";
	$la_objectcargos[$li_filascargos][3]="<input name=txtmoncar".$li_filascargos." type=text id=txtmoncar".$li_filascargos." class=sin-borde style= text-align:center size=20 readonly>";
	$la_objectcargos[$li_filascargos][4]="<input name=txtvacio type=text id=txtvacio class=sin-borde style= text-align:center size=5 readonly>";
}
if($ls_operacion=="PROCESAR")
{
//	$li_estado=$io_anticipo->uf_select_estado($ls_codcon,$ls_codant);
	$ls_estspgscg=$io_obra->uf_contabilizado("SELECT estspgscg FROM sob_anticipo WHERE codemp='$ls_codemp' AND codcon='$ls_codcon' AND codant='$ls_codant'");
	//if($ls_estspgscg==1)
	//{
		$ls_numrecdoc=trim($ls_codcon).trim($ls_codant);
		if	(array_key_exists("txtcodtipdoc",$_POST)){$ls_codtipdoc=$_POST["txtcodtipdoc"]; }
		else{$ls_codtipdoc="";}
		$ld_montotant=$io_funsob->uf_convertir_cadenanumero($ls_montotant);
		$ld_totreten=$io_funsob->uf_convertir_cadenanumero($ls_totreten);

		$lb_valido=$io_anticipo->uf_procesar_recepcion_documentos($ls_codemp,$ls_numrecdoc,$ls_codtipdoc,$ls_conant,$ls_fecant,$ld_montotant,$ld_totreten,
																  $ls_codcon,$ls_codant,$la_seguridad);
		if($lb_valido)
		{
			$io_msg->message("La Recepcion de Documentos se genero satisfactoriamente");
		}
		else
		{
			$io_msg->message("No se genero la Recepcion de Documentos");
		}
	//}
	//else
	//{
	//	$io_msg->message("El anticipo debe estar en estatus de contabilizado");
	//}

}
if($ls_operacion=="ue_nuevo")//Abre una ficha de obra nueva
{
	if($ld_montototalanticipo==$ld_montocontratofinal)
	{
		$io_msg->message("No pueden realizarse nuevo anticipos sobre este contrato, ya que el monto limite se ha alcanzado!!!");
	}
	else
	{
		require_once("../shared/class_folder/class_funciones_db.php");
		require_once ("../shared/class_folder/sigesp_include.php");		
		$io_include=new sigesp_include();
		$io_connect=$io_include->uf_conectar();
		$io_funcdb=new class_funciones_db($io_connect);
		$la_empresa=$_SESSION["la_empresa"];
		require_once("../shared/class_folder/sigesp_c_generar_consecutivo.php");
		$io_keygen= new sigesp_c_generar_consecutivo();
		$ls_codant= $io_keygen->uf_generar_numero_nuevo("SOB","sob_anticipo","codant","SOBANT",6,"","","");
//		$ls_codant=$io_anticipo->uf_generar_codigoanticipo($ls_codcon);
		$ls_fecant=date("d/m/Y");
		$ls_fecfac='';
		$ls_fecintant=""; 
		$ls_numrecdoc='';
		$ls_numref='';
		$ls_monto="0,00";
		$ls_porant="0,00";
		$ls_totreten="0,00";
		$ls_cuenta=$ls_sc_cuenta=$io_anticipo->uf_select_cuentacontable($ls_codcon);
		$ls_conant="";
		$ls_montotant="0,00";
		$ls_basimpant='0,00';
		$ls_subtotcargo='0,00';
		$ls_montocargo='0,00';
		$ls_montoret = '0,00';
		$ls_montogeneral = '0,00';
		$ls_estant="EMITIDO";
		$ls_operacion="";	
		$ls_hidstatus="";
		
		$li_filasretenciones=1;
		$la_objectretenciones[1][1]="<input name=txtcodret1 type=text id=txtcodret1 class=sin-borde style= text-align:center size=5 readonly>";
		$la_objectretenciones[1][2]="<input name=txtdesret1 type=text id=txtdesret1 class=sin-borde style= text-align:left size=30 readonly>";
		$la_objectretenciones[1][3]="<input name=txtcueret1 type=text id=txtcueret1 class=sin-borde style= text-align:center size=20 readonly>";
		$la_objectretenciones[1][4]="<input name=txtdedret1 type=text id=txtdedret1 class=sin-borde style= text-align:center size=15 readonly><input name=formula1 type=hidden id=formula1>";
		$la_objectretenciones[1][5]="<input name=txtmonret1 type=text id=txtmonret1 class=sin-borde style= text-align:center size=15 readonly>";
		$la_objectretenciones[1][6]="<input name=txttotret1 type=text id=txttotret1 class=sin-borde style= text-align:center size=15 readonly>";
		$la_objectretenciones[1][7]="<input name=txtvacio type=text id=txtvacio class=sin-borde style= text-align:center size=5 readonly>";
	
		$li_filascargos=1;
		$la_objectcargos[$li_filascargos][1]="<input name=txtcodcar".$li_filascargos." type=text id=txtcodcar".$li_filascargos." class=sin-borde style= text-align:center size=5 readonly><input name=formu".$li_filascargos." type=hidden id=formu".$li_filascargos.">";
		$la_objectcargos[$li_filascargos][2]="<input name=txtnomcar".$li_filascargos." type=text id=txtnomcar".$li_filascargos." class=sin-borde style= text-align:left size=50 readonly>".
										"<input name=codestpro".$li_filascargos." type=hidden id=codestpro".$li_filascargos."><input name=spgcuenta".$li_filascargos." type=hidden id=spgcuenta".$li_filascargos."><input name=estcla".$li_filascargos." type=hidden id=estcla".$li_filascargos.">";
		$la_objectcargos[$li_filascargos][3]="<input name=txtmoncar".$li_filascargos." type=text id=txtmoncar".$li_filascargos." class=sin-borde style= text-align:center size=20 readonly>";
		$la_objectcargos[$li_filascargos][4]="<input name=txtvacio type=text id=txtvacio class=sin-borde style= text-align:center size=5 readonly>";
	}
	
}

?>
<table width="780" border="0" align="center" cellpadding="0" cellspacing="0" class="contorno">
  <tr> 
    <td height="30" class="cd-logo"><img src="../shared/imagebank/header.jpg" width="778" height="40"></td>
  </tr>
  <tr>
    <td height="20" class="cd-menu">
		<table width="776" border="0" align="center" cellpadding="0" cellspacing="0">
			
              <td width="432" height="20" bgcolor="#E7E7E7" class="descripcion_sistema">Obras </td>
			    <td width="346" bgcolor="#E7E7E7"><div align="right"><span class="letras-pequenas"><b><?PHP print date("j/n/Y")." - ".date("h:i a");?></b></span></div></td>
	  	    <tr>
	  	      <td height="20" bgcolor="#E7E7E7" class="descripcion_sistema">&nbsp;</td>
	  	      <td bgcolor="#E7E7E7"><div align="right" class="letras-pequenas"><b><?php print $_SESSION["la_nomusu"]." ".$_SESSION["la_apeusu"];?></b></div></td>
        </table>
	</td>
  </tr>
  <tr>
    <td height="20" class="cd-menu"><script type="text/javascript" language="JavaScript1.2" src="js/menu.js"></script></td>
  </tr>
  <tr>
    <td height="20" bgcolor="#FFFFFF" class="toolbar">&nbsp;</td>
  </tr>
  <tr> 

    <td height="20" bgcolor="#FFFFFF" class="toolbar"><a href="javascript:ue_nuevo();"><img name="imgnuevo" id="imgnuevo" src="../shared/imagebank/tools20/nuevo.gif" alt="Nuevo" width="20" height="20" border="0"></a><a href="javascript:ue_guardar();"><img src="../shared/imagebank/tools20/grabar.gif" alt="Grabar" width="20" height="20" border="0"></a><a href="javascript:ue_buscar();"><img src="../shared/imagebank/tools20/buscar.gif" alt="Buscar" width="20" height="20" border="0"></a><a href="javascript:ue_imprimir();"><img src="../shared/imagebank/tools20/imprimir.gif" alt="Imprimir" width="20" height="20" border="0"></a><a href="javascript:ue_eliminar();"><img src="../shared/imagebank/tools20/eliminar.gif" alt="Eliminar" width="20" height="20" border="0"></a><a href="sigespwindow_blank.php"><img src="../shared/imagebank/tools20/salir.gif" alt="Salir" width="20" height="20" border="0"></a></td>
  </tr>
</table>
  <p>&nbsp;
  </p>
  <form name="form1" method="post" action="">
  <?php
//////////////////////////////////////////////         SEGURIDAD               /////////////////////////////////////////////
	$io_fun_sob->uf_print_permisos($ls_permisos,$la_permisos,$ls_logusr,"location.href='sigespwindow_blank.php'");
	unset($io_fun_sob);
//////////////////////////////////////////////         SEGURIDAD               /////////////////////////////////////////////
?>	

  <table width="780" border="0" align="center" cellpadding="0" cellspacing="0"  class="contorno">
      <tr class="formato-blanco">
        <td colspan="11" class="titulo-celdanew">Datos del Contrato </td>
      </tr>
      <tr class="formato-blanco">
        <td>&nbsp;</td>
        <td>&nbsp;</td>
        <td width="140">&nbsp;</td>
        <td colspan="2">&nbsp;</td>
        <td colspan="4">&nbsp;</td>
        <td colspan="2">&nbsp;</td>
      </tr>
      <tr class="formato-blanco">
        <td width="16" height="22"><div align="right"></div></td>
        <td width="72"><div align="right">Contrato</div></td>
        <td colspan="3"><input name="txtcodcon" type="text" id="txtcodcon" style="text-align:center " value="<?php print $ls_codcon ?>" size="15" maxlength="12" readonly>
        <input name="operacion" type="hidden" id="operacion">
		 <input name="hidstatus" type="hidden" id="hidstatus" value="<?php print $ls_hidstatus; ?>">

        <a href="javascript:ue_catcontrato();"><img src="../shared/imagebank/tools15/buscar.gif" width="15" height="15" border="0"></a> </td>
        <td width="107">&nbsp;</td>
        
<!--        <td colspan="4"><div align="right"><a href="javascript:uf_mostrar_ocultar_contrato();">&nbsp;</a><a href="javascript:uf_mostrar_ocultar_contrato();">Datos del Contrato</a></div></td>
-->
      <td height="13" colspan="7" align="center" valign="top" class="sin-borde"><div align="right"><a href="javascript:ue_uf_mostrar_ocultar_obra();">&nbsp;&nbsp;<img src="../shared/imagebank/mas.gif" width="9" height="17" border="0"></a><a href="javascript:uf_mostrar_ocultar_contrato();">Datos del Contrato&nbsp;&nbsp;&nbsp;&nbsp; </a>
				   </div></td>
        
        
        <td width="12">&nbsp;</td>
      </tr>
      <tr class="formato-blanco">
        <td height="13"><div align="right"></div></td>
        <td height="13" colspan="4"></td>
        <td colspan="5"><div align="right"></div></td>
        <td>&nbsp;</td>
      </tr>
      
		<?php
			if ($ls_datoscontrato=="MOSTRAR")
			{
				?>				
				<tr class="formato-blanco">
				  <td><div align="right"></div></td>
				  <td colspan="9" align="center" valign="top">
				  
				  <table width="509" height="30" border="0" cellpadding="1" cellspacing="1">
                    <tr class="letras-peque&ntilde;as">
                      <td width="204" class="celdas-blancas"><div align="right" class="letras-peque&ntilde;as">Monto del Contrato</div></td>
                      <td width="298" class="letras-peque&ntilde;as"><input name="txtmoncon" type="text"  style="text-align:right "  value="<?php print $ld_montocontrato?>" size="21" maxlength="21"  readonly="true">
                      Bs.</td>
                    </tr>
					
                    <tr class="letras-peque&ntilde;as">
                      <td class="letras-pequeñas"><div align="right">Variaciones (Aumentos-Disminuciones) </div></td>
                      <td class="letras-peque&ntilde;as"><input name="txtvartot"  id="txtvartot" type="text"  style="text-align:right "  value="<?php print $ld_monvar?>" size="21" maxlength="21"  readonly="true">
                        Bs.					  </td>
                    </tr>					
                    <tr class="letras-peque&ntilde;as">
                      <td class="letras-pequeñas"><div align="right">Total Monto Contrato </div></td>
                      <td class="letras-peque&ntilde;as"><input name="txtmontotfin" id="txtmontotfin" type="text"  style="text-align:right "  value="<?php print $ld_montocontratofinal?>" size="21" maxlength="21"  readonly="true">
                        Bs.</td>
                    </tr>
					
                    <tr class="letras-peque&ntilde;as">
                      <td class="celdas-blancas"><div align="right" class="letras-peque&ntilde;as">Monto Anticipos Previos</div></td>
                      <td class="letras-peque&ntilde;as"><input name="txtmontototalanticipo" type="text" onKeyPress="return(currencyFormat(this,'.',',',event))" style="text-align:right " id="txtmontototalanticipo2"  value="<?php print $ld_montototalanticipo?>" size="21" maxlength="21"  readonly="true">
                      Bs.</td>
                    </tr>
                    <tr class="letras-peque&ntilde;as">
                      <td class="celdas-blancas"><div align="right" class="letras-peque&ntilde;as">Obra</div></td>
                      <td class="letras-peque&ntilde;as"><textarea name="txtdesobr" cols="50" rows="1" readonly id="textarea"><?php print $ls_desobr?></textarea></td>
                    </tr>
                  </table>			      			      </td>
				  <td>&nbsp;</td>
    </tr>
			<?php
			}
			?>		
      
	  <tr class="formato-blanco">
        <td height="13" colspan="11" class="titulo-celdanew">Datos del Anticipo </td>
      </tr>	  
      <tr class="formato-blanco">
        <td height="39">&nbsp;</td>
        <td height="39"><div align="right">C&oacute;digo</div></td>
        <td height="39"><input name="txtcodant" id="txtcodant" style="text-align:center " value="<?php print $ls_codant?>" readonly type="text" size="6" maxlength="6"></td>
        <td width="118" height="39"><div align="right">Estado</div></td>
        <td width="119"><input name="txtestant"  readonly="true" type="text" class="celdas-grises" id="txtestant" style="text-align:center " value="<?php print $ls_estant;?>" size="15" maxlength="20"></td>
        <td height="39" colspan="3">&nbsp;</td>
        <td width="37" height="39">&nbsp;</td>
        <td width="105" height="39"><input name="txtfecant" type="hidden" id="txtfecant"  style="text-align:center" value="<?php print $ls_fecant ?>" size="10" maxlength="10"  readonly="true"></td>
        <td height="39">&nbsp;</td>
      </tr>
      <tr class="formato-blanco">
        <td height="26">&nbsp;</td>
        <td height="26">&nbsp;</td>
        <td height="26"><div align="right">Fecha del Anticipo</div></td>
        <td height="26" colspan="2"><input name="txtfecintant"   type="text" id="txtfecintant"  style="text-align:left" value="<?php print $ls_fecintant ?>" size="11" maxlength="10"  readonly="true" datepicker="true"></td>
        <td height="26" colspan="6">&nbsp;</td>
      </tr>
      <tr class="formato-blanco">
        <td height="26">&nbsp;</td>
        <td height="26">&nbsp;</td>
        <td height="26"><div align="right">Monto del Anticipo </div></td>
        <td height="26" colspan="4"><input name="txtmonto" type="text"  style="text-align:right" id="txtmonto"size="21"   value="<?php print $ls_monto?>" maxlength="21" onKeyPress="return(validaCajas(this,'d',event,21)) " onBlur="javascript:ue_validamonto(this)" onFocus="javascript:ue_guardarvalor()" ></td>
		<td width="99" height="26"><div align="right">% del Monto del Contrato</div></td>
        <td height="26" colspan="2"><input name="txtporant"  style="text-align:right "type="text" id="txtporant" onKeyPress="return(validaCajas(this,'d',event,21)) "   onBlur="javascript:ue_validaporcentaje(this)" value="<?php print number_format($ls_porant,2,',','.') ?>" size="10" maxlength="6" onFocus="javascript:ue_guardarvalor()">        
        %.</td>
        <td height="26">&nbsp;</td>
      </tr>
     
      <tr class="formato-blanco">
        <td height="25">&nbsp;</td>
        <td height="25">&nbsp;</td>
        <td height="25"><div align="right">Cuenta Contable</div></td>
        <td height="25" colspan="7"><input name="txtsc_cuenta"  style="text-align:center " readonly type="text" id="txtsc_cuenta" value="<?php print $ls_sc_cuenta?> ">        </td>
        <td height="25">&nbsp;</td>
      </tr>
      <tr class="formato-blanco">
        <td height="47">&nbsp;</td>
        <td height="47">&nbsp;</td>
        <td height="47"><div align="right">Concepto</div></td>
        <td height="47" colspan="7"><textarea name="txtconant" cols="70" rows="2" onKeyDown="textCounter(this,254)"  onKeyUp="textCounter(this,254)" id="txtconant" onKeyPress="return(validaCajas(this,'x',event,254))"><?php print $ls_conant?></textarea></td>
        <td height="47">&nbsp;</td>
      </tr>
      <tr class="formato-blanco">
        <td height="22">&nbsp;</td>
        <td height="22">&nbsp;</td>
        <td>
        	<div align="right">N&uacute;mero de Documento</div>        </td>
        <td><input name="txtnumrecdoc" type="text" id="txtnumrecdoc"  onKeyPress="return keyRestrict(event,'1234567890'+'abcdefghijklmnopqrstuvwxyz')" value="<?php print $ls_numrecdoc;?>" size="20" maxlength="15" style="text-align:center" ></td>
        <td>
        	<div align="right">N&uacute;mero de Control</div>        </td>
        <td><input name="txtnumref" type="text" id="txtnumref"  onKeyPress="return keyRestrict(event,'1234567890'+'abcdefghijklmnopqrstuvwxyz-')" value="<?php print $ls_numref;?>" size="20" maxlength="15" style="text-align:center"  onBlur="javascript: ue_verificar_numref();"></td>
      </tr>
      <tr class="formato-blanco">
        <td height="22">&nbsp;</td>
        <td height="22">&nbsp;</td>
        <td>
        	<div align="right">Fecha de Documento</div>        </td>
        <td><input name="txtfecfac" type="text" id="txtfecfac"  value="<?php print $ls_fecfac;?>" size="11" maxlength="10"  readonly="true" datepicker="true"></td>
        <td>&nbsp;</td>
        <td>&nbsp;</td>
      </tr>
      <tr class="formato-blanco">
        <td colspan="11"><div align="center"></div></td>
      </tr>
      <tr class="formato-blanco">
        <td colspan="11">&nbsp;</td>
      </tr>
      <tr class="formato-blanco">
        <td colspan="11"><div align="center">
          <table width="609" border="0" align="center" cellpadding="0" cellspacing="0">
            <tr class="formato-blanco">
              <td height="11">&nbsp;</td>
              <td>&nbsp;</td>
            </tr>
            <tr class="formato-blanco">
              <td width="14" height="11">&nbsp;</td>
              <td width="593">&nbsp;</td>
            </tr>
            <tr align="center" class="formato-blanco">
              <td height="11" colspan="2">
              <?php
              $io_grid->makegrid($li_filascuentas,$la_columcuentas,$la_objectcuentas,$li_anchocuentas,$ls_titulocuentas,$ls_namecuenta);?>			  </td>
			  <input name="filascuentas" type="hidden" id="filascuentas" value="<?php print $li_filascuentas;?>">
				<input name="hidremovercuenta" type="hidden" id="hidremovercuenta" value="<?php print $li_removercuenta;?>">
            </tr>
            <tr class="formato-blanco">
              <td colspan="2">&nbsp;</td>
            </tr>
          </table>
        </div></td>
      </tr>
      <tr class="formato-blanco">
        <td colspan="11"><table width="609" border="0" align="center" cellpadding="0" cellspacing="0">
          <tr class="formato-blanco">
            <td width="14" height="11">&nbsp;</td>
            <td width="593"><img src="../shared/imagebank/mas.gif" width="9" height="17" border="0"><a href="javascript:ue_catcargos('<?php echo $_SESSION["la_empresa"]["estantspg"] ?>');">Agregar Detalle 
              <input name="baseimponible" type="hidden" id="baseimponible" value="<?php print $ls_baseimponible; ?>">
            </a></td>
          </tr>
          <tr align="center" class="formato-blanco">
            <td height="11" colspan="2">
              <?php $io_grid->makegrid($li_filascargos,$la_columcargos,$la_objectcargos,$li_anchocargos,$ls_titulocargos,$ls_nametable);?>            </td>
            <input name="filascargos" type="hidden" id="filascargos" value="<?php print $li_filascargos;?>">
            <input name="hidremovercargo" type="hidden" id="hidremovercargo" value="<?php print $li_removercargo;?>">
          </tr>
          <tr class="formato-blanco">
            <td colspan="2">&nbsp;</td>
          </tr>
        </table></td>
      </tr>
      <tr class="formato-blanco">
        <td height="22">&nbsp;</td>
        <td height="22">&nbsp;</td>
        <td height="22">&nbsp;</td>
        <td height="22" colspan="4">&nbsp;</td>
        <td height="22"><div align="right">Sub-Total</div></td>
        <td height="22" colspan="2"><input name="txtbasimpant" type="text" id="txtbasimpant" size="20" maxlength="20" value="<?php print $ls_basimpant?>" readonly style="text-align:right "></td>
        <td height="22">&nbsp;</td>
      </tr>
      <tr class="formato-blanco">
        <td height="22">&nbsp;</td>
        <td height="22">&nbsp;</td>
        <td height="22">&nbsp;</td>
        <td height="22" colspan="4">&nbsp;</td>
        <td height="22"><div align="right">Total Cargos </div></td>
        <td height="22" colspan="2"><input name="txttotcar" type="text" id="txttotcar" value="<?php print $ls_montocargo; ?>" size="20" style="text-align:right " readonly></td>
        <td height="22">&nbsp;</td>
      </tr>
      <tr class="formato-blanco">
         <td height="22">&nbsp;</td>
        <td height="22">&nbsp;</td>
        <td height="22">&nbsp;</td>
        <td height="22" colspan="4">&nbsp;</td>
        <td height="22"><div align="right">Total</div></td>
        <td height="22" colspan="2"><input name="txtsubtot" type="text" id="txtsubtot" size="20" maxlength="20" readonly value="<?php print $ls_subtotcargo;?>" style="text-align:right "></td>
        <td height="22">&nbsp;</td>
      </tr>
      <tr class="formato-blanco">
        <td colspan="11"><table width="609" border="0" align="center" cellpadding="0" cellspacing="0">
          <tr class="formato-blanco">
            <td width="14" height="11">&nbsp;</td>
            <td width="593"><img src="../shared/imagebank/mas.gif" width="9" height="17" border="0"><a href="javascript:ue_catretenciones('<?php echo $_SESSION["la_empresa"]["estantspg"] ?>');">Agregar Detalle 
              
            </a></td>
          </tr>
          <tr align="center" class="formato-blanco">
            <td height="11" colspan="2">
              <?php $io_grid->makegrid($li_filasretenciones,$la_columretenciones,$la_objectretenciones,$li_anchoretenciones,$ls_tituloretenciones,$ls_nametable);?>            </td>
          </tr>
          <tr class="formato-blanco">
            <td colspan="2">&nbsp;</td>
          </tr>
        </table></td>
      </tr>
      <tr class="formato-blanco">
        <td height="22">&nbsp;</td>
        <td height="22">&nbsp;</td>
        <td height="22">&nbsp;</td>
        <td height="22" colspan="4">&nbsp;</td>
        <td height="22"><div align="right">Total Retenido</div></td>
        <td height="22" colspan="2"><input name="txtmontoret" type="text" id="txtmontoret" size="20" maxlength="20" value="<?php print $ls_montoret?>" onKeyPress="return(currencyFormat(this,'.',',',event))" style="text-align:right "></td>
        <td height="22">&nbsp;</td>
      </tr>
      <tr class="formato-blanco">
        <td height="22">&nbsp;</td>
        <td height="22">&nbsp;</td>
        <td height="22">&nbsp;</td>
        <td height="22" colspan="4">&nbsp;</td>
        <td height="22"><div align="right">Total General </div></td>
        <td height="22" colspan="2"><input name="txtmontogeneral" type="text" id="txtmontogeneral" value="<?php print $ls_montogeneral; ?>" size="20" style="text-align:right " readonly></td>
        <td height="22">&nbsp;</td>
      </tr>
    </table>
  <!-- Los Hidden son colocados a partir de aca-->
<input name="hiddatoscontrato" type="hidden" id="hiddatoscontrato" value="<?php print $ls_datoscontrato;?>">
<input name="hiddatosobra" type="hidden" id="hiddatosobra" value="<?php print $ls_datosobra;?>">
<input name="hidfilasretenciones" type="hidden" id="hidfilasretenciones" value="<?php print $li_filasretenciones;?>">
<input name="hidremoverretenciones" type="hidden" id="hidremoverretenciones" value="<?php print $li_removerretenciones;?>">
<input name="hidobra" type="hidden" id="hidobra" value="<?php print $ls_obra;?>">
<input name="hidmontocontrato" type="hidden" id="hidmontocontrato" value="<?php print $ld_montocontratofinal;?>">
<input name="hidmontototalanticipo" type="hidden" id="hidmontototalanticipo" value="<?php print $ld_montototalanticipo;?>">
<input name="hiddesobr" type="hidden" id="hiddesobr" value="<?php print $ls_desobr;?>">
<input name="monto" id="monto" type="hidden">
<input name="porcentaje" id="porcentaje" type="hidden">
<input name="hidcodasi" type="hidden" id="hidcodasi" value="<?php print $ls_hidcodasi; ?>">



<!-- Fin de la declaracion de Hidden-->
  <input name="estgenrd" type="hidden" id="estgenrd">
  <input name="estapr" type="hidden" id="estapr" value="<?php print $ls_estapr; ?>">
  <input name="formato"   type="hidden" id="formato"  value="<?php print $ls_reporte; ?>">

  </form>
</body>
<script language="javascript">

/*******************************************IMPRIMIR********************************************************************************************************/
function ue_imprimir()
{
	f=document.form1;
	lb_valido=true;	
	li_imprimir=f.imprimir.value;
	lb_status=f.hidstatus.value;

	if(li_imprimir==1)
	{
		if(lb_status=="C")
		{
			formato=f.formato.value;

			codasi=f.hidcodasi.value;;
			codcon=f.txtcodcon.value;
			codant=f.txtcodant.value;
			window.open("reportes/"+formato+"?codasi="+codasi+"&codcon="+codcon+"&codant="+codant+"","catalogo","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");

		}
		else
		{
			alert("Debe existir un documento a imprimir");
		}
	}
	else
	{
		alert("No tiene permiso para realizar esta operación");
	}
}

///////Funciones para llamar catalogos////////////////
function ue_catcontrato()
{

//alert("GGGGGGGGGGGGGGGGGGGGGGGGG");

	f=document.form1;
	f.operacion.value="";			
	var opener="anticipo";
	pagina="sigesp_cat_contrato.php?opener="+opener;
	popupWin(pagina,"catalogo",850,400);
//	window.open(pagina,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=700,height=400,resizable=yes,location=no,left=0,top=0;");
}

function ue_buscartipodocumento()
{
	window.open("sigesp_sob_cat_tipodocumentos.php","catalogo","menubar=no,toolbar=no,scrollbars=yes,width=518,height=400,left=50,top=50,location=no,resizable=no");
}

function ue_catretenciones(estantspg)
{
	f=document.form1;
	estapr=f.estapr.value;
	if(estapr==1)
	{
		alert("El Anticipo esta aprobado y no puede ser modificado");
	}
	else
	{
//		if(estantspg=='1'){
			if(f.txtcodant.value=="")
			{
				alert("Debe seleccionar un nuevo Anticipo!!!");
			}
			else
			{
				if(f.txtmonto.value=="" || parseInt(f.txtmonto.value)==0)
				{
					alert("Debe especificar un monto para el Anticipo!!!");
					f.txtmonto.value="0,00";
					f.txtmonto.focus();			
				}
				else
				{
					lb_valido=true;
					for(li_i=1;li_i<f.hidfilasretenciones.value;li_i++)
					{				
						
						if(eval("f.txtmonret"+li_i+".value==''") || parseFloat(uf_convertir_monto(eval("f.txtmonret"+li_i+".value")))==0)
						{					
							lb_valido=false;
							break;		
						}
					}
					
					if(lb_valido)
					{
						f.operacion.value="";			
						pagina="sigesp_cat_retenciones.php";
						popupWin(pagina,"catalogo",600,300);
					}
					else
					{
						ls_codret=eval("f.txtcodret"+li_i+".value");
						alert("Favor indicar el monto objeto de la retención "+ls_codret);
					}
					
				}		
			}
//		}
//		else {
//			alert("Debe configurar el anticipo presupuestario");
//		}
	}
}

///////Fin de las Funciones para para llamar catalogos/////

//////Funciones para cargar datos provenientes de catalogos///////
function ue_cargarcontrato(ls_codigo,ls_desobr,ls_estado,ls_codest,ld_monto,ls_placon,ls_placonuni,ls_mulcon,ls_tiemulcon,ls_mulreuni,ls_lapgarcon,ls_lapgaruni,
						ls_codtco,ls_monmaxcon,ls_pormaxcon,ls_obscon,ls_porejefiscon,ls_porejefincon,ls_monejefincon,ls_codasi,ls_feccrecon,
						ls_fecinicon,ls_nomtco,ls_codobr,ls_codpro,ls_codproins,ls_precon)
{
	f=document.form1;
	f.txtcodcon.value=ls_codigo;
	f.hidobra.value=ls_codobr;
	f.hidcodasi.value=ls_codasi;
	f.operacion.value="ue_cargarcontrato";

//alert("ue_cargarcontrato");	
	
	f.submit();
}
function ue_cargarretenciones(codigo,descripcion,cuenta,deducible,formula)
{
	f=document.form1;
	f.operacion.value="ue_cargarretenciones";	
	lb_existe=false;
		
	for(li_i=1;li_i<=f.hidfilasretenciones.value && !lb_existe;li_i++)
	{
		ls_codigo=eval("f.txtcodret"+li_i+".value");
		//alert("codigo nuevo '"+codigo+"' codigo de la comparacion '"+eval("f.txtcodpar"+f.filaspartidas.value+".value")+"'");
		if(ls_codigo==codigo)
		{
			alert("Detalle ya existe!!!");
			lb_existe=true;
		}
	}	
	
	if(!lb_existe)
	{
		eval("f.txtcodret"+f.hidfilasretenciones.value+".value='"+codigo+"'");
		eval("f.txtdesret"+f.hidfilasretenciones.value+".value='"+descripcion+"'");
		eval("f.txtcueret"+f.hidfilasretenciones.value+".value='"+cuenta+"'");
		eval("f.txtdedret"+f.hidfilasretenciones.value+".value='"+deducible+"'");
		eval("f.formula"+f.hidfilasretenciones.value+".value='"+formula+"'");
		f.submit();
	}

}

function ue_removerretenciones(li_fila)
{
	f=document.form1;
	f.hidremoverretenciones.value=li_fila;
	f.operacion.value="ue_removerretenciones"
	f.action="sigesp_sob_d_anticipo.php";
	f.submit();
}

function ue_cargaranticipo (ls_codcon,ls_desobr,ls_estado,ls_codest,ls_codobr,ld_monto,ls_codant,
							ls_fecintant,ld_porant,ls_conant,ld_montotant,ls_cuenta,ls_fecant,
							ld_montocontrato,ls_estgenrd,ls_estapr,ls_numrecdoc,ls_numref,ls_fecfac,ls_codasi)
{
	f=document.form1;
	f.txtcodcon.value=ls_codcon;
	f.hidobra.value=ls_codobr;
	f.txtcodant.value=ls_codant;
	f.txtfecintant.value=ls_fecintant;
	f.txtfecant.value=ls_fecant;
	f.txtmonto.value=uf_convertir(ld_monto);
	f.txtporant.value=uf_convertir(ld_porant);
	f.txtsc_cuenta.value=ls_cuenta;
	f.txtconant.value=ls_conant;
	f.txtestant.value=ls_estado;
	f.estgenrd.value=ls_estgenrd;
	f.estapr.value=ls_estapr;
	f.hidmontototalanticipo.value=uf_convertir(ld_montotant);
	f.hidmontocontrato.value=uf_convertir(ld_montocontrato);
	f.txtnumrecdoc.value=ls_numrecdoc;
	f.txtnumref.value=ls_numref;
	f.txtfecfac.value=ls_fecfac;
	f.operacion.value="ue_cargaranticipo";
	f.hidstatus.value="C";
	f.hidcodasi.value=ls_codasi;
	f.submit();
}

//////Fin de las funciones para cargar datos provenientes de catalogos///
function ue_generar_recepcion()
{
	f=document.form1;
	li_ejecutar=f.ejecutar.value;
	if(li_ejecutar==1)
	{
		hidestatus=f.hidstatus.value;
		conant=f.txtcodant.value;
		if(f.txtcodtipdoc.value=="")
		{
			alert("Debe indicar un tipo de documento para la Recepción a generar");
		}
		else
		{
			if((conant!="")&&(hidestatus=="C"))
			{
				f.operacion.value="PROCESAR";
				f.action="sigesp_sob_d_anticipo.php";
				f.submit();
			}
		}
	}
	else
   	{alert("No tiene permiso para realizar esta operacion");}
}


//Funciones de Validacion///////////////////

function ue_validaporcentaje(ld_porcentaje)
  {
    ld_porant=parseFloat(f.txtporant.value);
	//alert(ld_porant);
	if (ld_porant>100)
	 {
	  	ld_porcentaje.value="0,00";
		alert("El campo de porcentaje no debe exceder del 100%");	  
	 }
	else 
	 {
	  ue_validamonto(ld_porcentaje);
	 } 
  }

function validamontolleno()
{
	lb_valido=true;
	for(li_i=1;li_i<f.filasfuentes.value;li_i++)
	{
		if((eval("f.txtmonfuefin"+li_i+".value")  == "") || (eval("f.txtmonfuefin"+li_i+".value")  == "0,00"))
		{
			lb_valido=false;
		}
	}	
	return lb_valido;
}

function ue_validamonto(txt)
{
	ue_getformat(txt)
	f=document.form1;
	ld_montolimitecontrato=parseFloat(uf_convertir_monto(f.hidmontocontrato.value))-parseFloat(uf_convertir_monto(f.hidmontototalanticipo.value));
	ld_montocontrato=parseFloat(uf_convertir_monto(f.hidmontocontrato.value));
	ld_montoanticipo=parseFloat(uf_convertir_monto(f.txtmonto.value));
	ld_porcentaje=parseFloat(uf_convertir_monto(f.txtporant.value));
	ld_porcentajelimite=ld_montolimitecontrato*100/ld_montocontrato;	


	if(txt.value!="")
	{
		if(txt.id=="txtmonto")
		{
			if(f.monto.value!=txt.value)
			{
				if(ld_montoanticipo<=ld_montolimitecontrato)
				{
					f.txtporant.value=uf_convertir(ld_montoanticipo*100/ld_montocontrato);
					f.txtbasimpant.value=f.txtmonto.value;
					if(f.hidfilasretenciones.value>1)
						ue_actualizarmontototal();
					else{
						f.txtmontogeneral.value=f.txtmonto.value;
						f.txtsubtot.value=f.txtmonto.value;}
							
				}
				else
				{
					txt.value="0,00";
					alert("El monto del Anticipo no debe pasar al monto total del contrato menos la sumatoria de los anticipos anteriores!!!");
					txt.focus();
				}
			}			
		}
		else
		{
			if(f.porcentaje.value!=txt.value)
			{
				if(ld_porcentaje<=ld_porcentajelimite)
				{
					f.txtmonto.value=uf_convertir(ld_porcentaje*ld_montocontrato/100);
					f.txtbasimpant.value=f.txtmonto.value;
					if(f.hidfilasretenciones.value>1)
						ue_actualizarmontototal();	
					else{
						f.txtmontogeneral.value=f.txtmonto.value;
						f.txtsubtot.value=f.txtmonto.value;}
				}
				else
				{
					txt.value="0,00";
					alert("El monto del Anticipo no debe pasar al monto total del contrato menos la sumatoria de los anticipos anteriores!!!!");
					txt.focus();
				}
			}			
		}		
	}	
	
}

function ue_actualizarmontototal()
{
	f=document.form1;
	f.operacion.value="ue_calcretencion";
	f.submit();
}


function uf_procesarporcentaje (txt)
{
	f=document.form1;
	ld_montocontrato=parseFloat(uf_convertir_monto(f.txtmonto.value));	
	ld_montomaximo=parseFloat(uf_convertir_monto(f.txtmonmaxcon.value));
	if (ld_montocontrato!=ld_montomaximo || f.txtpormaxcon.value!="0,00")
	{	//7
		if(txt.id=="txtmonmaxcon")
		{//3
			if(ld_montomaximo>0)
			{//4
				if (ld_montomaximo < ld_montocontrato)
				{//5
					alert("El Monto Máximo debe ser mayor o igual al Monto del Contrato!!!");
					txt.value=uf_convertir(ld_montocontrato);
				}//5
				else
				{//6
					/*alert("monto maximo "+ld_montomaximo);
					alert("monto contrato "+ld_montocontrato);*/
					ld_montoaumento=parseFloat(ld_montomaximo-ld_montocontrato);
					/*alert ("monto aument "+ld_montoaumento);
					alert ("monto contrato "+ld_montocontrato);*/
					ld_porcentaje=(ld_montoaumento*100/ld_montocontrato);
					f.txtpormaxcon.value=uf_convertir(ld_porcentaje);
				}//6
			}//4
		}//3
		else
		{//2
			ld_porcentaje=uf_convertir_monto(txt.value);
			if (ld_porcentaje>0)//1
			{
				ld_montomaximo=parseFloat(ld_porcentaje*ld_montocontrato/100)+parseFloat(ld_montocontrato);
				f.txtmonmaxcon.value=uf_convertir(ld_montomaximo);		
			}//1
		}//2
	}//end primer if//7
}

function ue_guardarvalor()
{
	f=document.form1;
	f.monto.value=f.txtmonto.value;
	f.porcentaje.value=f.txtporant.value;
}

//////////////////////////////Fin de las funciones de validacion
function ue_nuevo()
{
	f=document.form1;
	li_incluir=f.incluir.value;
	if(li_incluir==1)
	{	
		if(f.txtcodcon.value=="")
		{
			alert("Debe seleccionar un Contrato!!!");
		}
		else
		{
			f.operacion.value="ue_nuevo";
			f.action="sigesp_sob_d_anticipo.php";
			f.submit();
		}
	}
	else
	{
		alert("No tiene permiso para realizar esta operacion");
	}	    	
}
		/*Function:  ue_buscar()
	 *
	 *Descripción: Función que se encarga de hacer el llamado al catalogo de obras*/  
function ue_buscar()
{
	f=document.form1;
	li_leer=f.leer.value;
	if(li_leer==1)
	{
		var estado="";
		pagina="sigesp_cat_anticipo.php?estado="+estado;
		popupWin(pagina,"catalogo",700,350);
//		window.open(pagina,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=700,height=350,resizable=yes,location=no,status=no,top=0,left=0");
	}
	else
	{
		alert("No tiene permiso para realizar esta operacion");
	}
} 
/*Fin de la Función ue_buscar()*/

/*Function ue_guardar
	Funcion que se encarga de guardar los datos de la obra, revisando previamente la validez de los datos
*/

function ue_guardar(estantspg)
{
	f=document.form1;		
	li_incluir=f.incluir.value;
	li_cambiar=f.cambiar.value;
	lb_status=f.hidstatus.value;
	if(((lb_status=="C")&&(li_cambiar==1))||(lb_status!="C")&&(li_incluir==1))
	{
		with(form1)
		{
			if(ue_valida_null(txtcodcon,"Código del Contrato")==false)
			{
			}
			else
			{
				if(ue_valida_null(txtcodant,"Código de Anticipo")==false)
				{				
				}
				else
				{
					if(ue_valida_null(txtfecintant,"Fecha del Anticipo")==false)
					{				
						txtfecintant.focus();
					}
					else
					{
						if(txtmonto.value=="" || parseInt(txtmonto.value)==0)
						{				
							txtmonto.focus();
							alert("El Campo Monto está vacío!!!");
						}
						else
						{
							if(txtporant.value=="" || txtporant.value=="0,00" || txtporant.value=="0,0" || txtporant.value=="0," || txtporant.value=="0")
							{				
								txtporant.focus();
								alert("El campo porcentaje está vacío!!!");
							}
						
							else
							{
								if(ue_valida_null(txtconant,"Concepto")==false)
								{				
									txtconant.focus();
								}
								else
								{
									estapr=f.estapr.value;
									if(estapr==1)
									{
										alert("El Anticipo esta aprobado y no puede ser modificado");
									}
									else
									{
										if(estantspg=='1'){
											if(ue_valida_presupuesto()){
												f.action="sigesp_sob_d_anticipo.php";
												f.operacion.value="ue_guardar";
												f.submit();
											}
										}
										else{
											numrecdoc=f.txtnumrecdoc.value;
											if(numrecdoc!="")
											{
												f.action="sigesp_sob_d_anticipo.php";
												f.operacion.value="ue_guardar";
												f.submit();
											}
											else
											{
												alert("Debe indicar el Numero de Recepcion de Documentos");
											}
										}
									}
								}
							}
						}
					}
				}
			}		
		}//fin del with	
	}
	else
	{
		alert("No tiene permiso para realizar esta operacion");
	}	
}///////Fin de la funcion ue_guardar

function ue_eliminar()
{
	var lb_borrar="";		
	f=document.form1;
	li_eliminar=f.eliminar.value;
	if(li_eliminar==1)
	{	
	   if (f.txtcodant.value=="")
	   {
		 alert("No ha seleccionado ningún registro para eliminar !!!");
	   }
		else
		{
			borrar=confirm("¿ Esta seguro de eliminar este registro ?");
			if (borrar==true)
			   { 
					estapr=f.estapr.value;
					if(estapr==1)
					{
						alert("El Anticipo esta aprobado y no puede ser modificado");
					}
					else
					{
						 f=document.form1;
						 f.operacion.value="ue_eliminar";
						 f.action="sigesp_sob_d_anticipo.php";
						 f.submit();
					}
			   }
		}	
	}
	else
	{
		alert("No tiene permiso para realizar esta operacion");
	}   
}
	
function uf_mostrar_ocultar_contrato()  
{
	f=document.form1;
	if (f.txtcodcon.value=="")
	{
		alert("Debe seleccionar un Contrato!!!");
	}
	else
	{
		if (f.hiddatoscontrato.value == "OCULTAR")
		{
			f.hiddatoscontrato.value = "MOSTRAR";
			f.operacion.value="ue_cargarcontrato";
			
		}
		else
		{
			f.hiddatoscontrato.value = "OCULTAR";
			f.operacion.value="";
		}
		f.submit();
	}
}

function uf_mostrar_ocultar_obra()  
{
	f=document.form1;
	if (f.txtcodcon.value=="")
	{
		alert("Debe seleccionar un Contrato!!!");
	}
	else
	{
		if (f.hiddatosobra.value == "OCULTAR")
		{
			f.hiddatosobra.value = "MOSTRAR";
			f.operacion.value="ue_cargarobra";
			
		}
		else
		{
			f.hiddatosobra.value = "OCULTAR";
			f.operacion.value="";
		}
		f.submit();
	}
}

function ue_calcretencion(c)
 {
	f=document.form1;
	ld_subtot=parseFloat(uf_convertir_monto(f.txtmonto.value));
	ld_monret=parseFloat(uf_convertir_monto(c.value));
	if(ld_monret<ld_subtot)
	{
	 	 f.operacion.value="ue_calcretencion";
		 f.submit();
	}
	else
	{
	 alert("El monto objeto de retencion debe ser menor al total del anticipo");
	 c.value="0,00";
	}
 }

function ue_verificar_numref()
{
	f=document.form1;
	numref=f.txtnumref.value;
	caracter=numref.substr(2,1);
	if(caracter!="-")
	{
		alert("El numero de referencia no cumple con la Providencia 0257 del SENIAT. Formato valido: 00-000000 ");
		f.txtnumref.value="";
	}
}

//FUNCIONES PARA EL MANEJO DE CUENTAS PRESUPUESTARIAS
function ue_catcuentagasto()
{
	f=document.form1;
	f.operacion.value="";			
	pagina="sigesp_sob_pdt_spgcuentas.php";
	popupWin(pagina,"catalogo",650,250);
	//window.open(pagina,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=520,height=200,resizable=yes,location=no,status=yes");
}

function ue_cargarcuenta(codcuenta,nomcuenta,codest1,codest2,codest3,codest4,codest5,dispo,estcla)
{
	f=document.form1;
	f.operacion.value="ue_cargarcuenta";	
	lb_existe=false;
	
	for(li_i=1;li_i<=f.filascuentas.value && !lb_existe;li_i++)
	{
		codpre=codest1+codest2+codest3+codest4+codest5;
		ls_codigo=eval("f.txtcodcue"+li_i+".value");
		ls_nombre=eval("f.txtnomcue"+li_i+".value");
		if((ls_nombre==codcuenta)&&(ls_codigo==codpre))
		{
			alert("La Cuenta ya ha sido cargada!!!");
			lb_existe=true;
		}
	}	
	
	if(!lb_existe)
	{
	    
		eval("f.txtcodcue"+f.filascuentas.value+".value='"+codpre+"'");
		eval("f.txtestcla"+f.filascuentas.value+".value='"+estcla+"'");
		eval("f.codest1"+f.filascuentas.value+".value='"+codest1+"'");
		eval("f.codest2"+f.filascuentas.value+".value='"+codest2+"'");
		eval("f.codest3"+f.filascuentas.value+".value='"+codest3+"'");
		eval("f.codest4"+f.filascuentas.value+".value='"+codest4+"'");
		eval("f.codest5"+f.filascuentas.value+".value='"+codest5+"'");
		eval("f.txtnomcue"+f.filascuentas.value+".value='"+codcuenta+"'");
		eval("f.txtmoncue"+f.filascuentas.value+".value=''");
		eval("f.disponible"+f.filascuentas.value+".value='"+dispo+"'");
		f.submit();
	}
}

function ue_validarmonto()
{
	f=document.form1;
	valido=true;
	ld_montotanti=uf_convertir_monto(f.txtmonto.value);
	ld_montotcue=0;
	for(li_i=1;li_i<=f.filascuentas.value;li_i++)
	{
		
		if(eval("f.txtmoncue"+li_i+".value")=="")
		{
		  ld_monto=0;
		}
		else
		{
		  ld_monto=parseFloat(uf_convertir_monto(eval("f.txtmoncue"+li_i+".value")));
		}
		
		ld_montotcue=ld_montotcue+ld_monto;
	}	
    //alert("monto total asignado->"+ld_montotasi+" Totales cuentas->"+ld_montotcue);
	if(ld_montotanti<ld_montotcue)
	{
		valido=false;
		alert("El monto asignado a las cuentas es mayor que el monto del anticipo");
		for(li_i=1;li_i<=f.filascuentas.value;li_i++) {
			eval("f.txtmoncue"+li_i+".value='0,00'");
		}
	}
	else{
		f.txtbasimpant.value = f.txtmonto.value;
	}
}

function ue_removercuenta(li_fila)
{
	f=document.form1;
	li_cargos=f.txtbasimpant.value;
	li_cargos = li_cargos.replace(",",".");
	li_cargos = parseFloat(li_cargos);
	if(li_cargos>0)
	{
		alert("Debe eliminar los cargos antes de eliminar una cuenta presupuestaria");	
	}
	else
	{
		f.hidremovercuenta.value=li_fila;
		f.operacion.value="ue_removercuenta"
		f.submit();
	}
}

function ue_valida_presupuesto(){
	var f = document.form1;
	var valido = true;
	var ld_montotanti = uf_convertir_monto(f.txtmonto.value);
	var ld_montotcue=0;
	
	for(li_i=1;li_i<=f.filascuentas.value;li_i++) {
		if(eval("f.txtmoncue"+li_i+".value")=="") {
			ld_monto=0;
		}
		else {
			ld_monto=parseFloat(uf_convertir_monto(eval("f.txtmoncue"+li_i+".value")));
		}
		ld_montotcue=ld_montotcue+ld_monto;
	}
	if(ld_montotanti!=ld_montotcue) {
		valido=false;
		alert("El monto asignado a las cuentas debe ser igual al monto del anticipo");
	}

	return valido;
}
//FIN FUNCIONES PARA EL MANEJO DE CUENTAS PRESUPUESTARIAS

//FUNCIONES PARA EL MANEJO DE CARGOS
function ue_catcargos(estantspg)
{
	if(estantspg=='1'){
		f=document.form1;
		if((f.txtbasimpant.value=="0,00")||(f.txtbasimpant.value=="")){
			alert("Aun no ha indicado la base imponible a la cual se le aplicaran los cargos!!")
		}
		else{
			pagina="sigesp_cat_cargos.php";
			tipdes="VALUACION";
			codasi=f.hidcodasi.value;
			pagina="sigesp_cat_cargos.php?tipdes="+tipdes+"&codasi="+codasi;
		   	popupWin(pagina,"catalogo",650,400);
		}
	}
	else {
		alert("Para agregar cargos debe configurar el anticipo presupuestario")
	}
}

function ue_cargarcargo(cod,nom,formula,codestpro,spg_cuenta,estcla)
{
	f=document.form1;
	f.operacion.value="ue_cargarcargo";	
	lb_existe=false;
	
	for(li_i=1;li_i<=f.filascargos.value && !lb_existe;li_i++)
	{
		ls_codigo=eval("f.txtcodcar"+li_i+".value");
		if(ls_codigo==cod)
		{
			alert("El Cargo ya ha sido cargado!!!");
			lb_existe=true;
		}
	}	
		
	if(!lb_existe)
	{
		eval("f.txtcodcar"+f.filascargos.value+".value='"+cod+"'");
		eval("f.txtnomcar"+f.filascargos.value+".value='"+nom+"'");
		eval("f.formu"+f.filascargos.value+".value='"+formula+"'");
		eval("f.codestpro"+f.filascargos.value+".value='"+codestpro+"'");
		eval("f.spgcuenta"+f.filascargos.value+".value='"+spg_cuenta+"'");
		eval("f.estcla"+f.filascargos.value+".value='"+estcla+"'");
		f.submit();
	}
}

function ue_removercargo(li_fila)
{
	f=document.form1;
	/*totded=f.txttotreten.value;
	while(totded.indexOf('.')>0)
	{//Elimino todos los puntos o separadores de miles
		totded=totded.replace(".","");
	}
	totded=totded.replace(",","."); 
	totded = parseFloat(totded);
	if(totded<=0)
	{*/
		f.hidremovercargo.value=li_fila;
		f.operacion.value="ue_removercargo"
		f.submit();
	/*}
	else
	{
		alert("Debe eliminar las deducciones relacionadas a la valuacion");
	}*/
}

//RETENCIONES
/*function ue_catretenciones()
{
	f=document.form1;
	if(f.txtcodcon.value!="")
	{
		f.operacion.value="";
		ls_codcon=f.txtcodcon.value;			
		pagina="sigesp_cat_retencontrato.php?codcon="+ls_codcon;
		popupWin(pagina,"catalogo",600,250);
	}
	else
	{
		alert("Debe seleccionar un Contrato!!");
	}
}
*/</script>
<script language="javascript" src="../shared/js/js_intra/datepickercontrol.js"></script>
</html>