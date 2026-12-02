<?php
session_start();
?>
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<title>Ejecución Financiera del Presupuesto de Gasto</title>
<script language="javascript">
		var sistema='SPG';
		var vista='sigesp_vis_spg_reporte_comp_ejec_finan_formato3.php';
		var tbnuevo = false;
		var tbactualizar = false;
		var tbadministrativo = false;
		<?php
                require_once ('../../base/librerias/php/general/sigesp_lib_funciones.php');
                obtenerEmpresaSession();           
         ?>
	</script>
<script type="text/javascript" language="JavaScript1.2"
	src="../../base/librerias/js/general/sigesp_lib_comunes.js"></script>
<script type="text/javascript" 
	src="../../base/librerias/js/componentes/sigesp_com_campotexcatalogo.js"></script>
<script type="text/javascript"
	src="../../base/librerias/js/componentes/sigesp_com_fieldsetestpre.js"></script>
<script type="text/javascript" language="JavaScript1.2"
	src="../../vista/spg/js/sigesp_vis_spg_reporte_comp_ejec_finan_formato3.js"></script>
</head>
<body class="modfondo">
<div id="barra_herramientas"></div>
<div id="formReporteEjeFinPreGas0707"></div>
</body>
</html>