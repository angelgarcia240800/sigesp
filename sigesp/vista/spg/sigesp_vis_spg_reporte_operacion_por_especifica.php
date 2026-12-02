<?php
session_start();
?>
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<title>Reporte Operacion por Especifica</title>
<script language="javascript">
		var sistema='SPG';
		var vista='sigesp_vis_spg_reporte_operacion_por_especifica.php';
		var tbnuevo = false;
		var tbactualizar = false;
		var tbadministrativo = false;
		<?php
                require_once ('../../base/librerias/php/general/sigesp_lib_funciones.php');
                obtenerEmpresaSession();           
         ?>
	</script>
	<script type="text/javascript" language="JavaScript1.2" src="../../base/librerias/js/general/sigesp_lib_comunes.js"></script>
	<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_rpc_catproveedor.js"></script>
	<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_rpc_catbeneficiario.js"></script>
	<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_fieldsetestpre.js"></script>
	<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_spg_catcuentapresupuestaria.js"></script>
	<script type="text/javascript" language="JavaScript1.2" src="../../vista/spg/js/sigesp_vis_spg_reporte_operacion_por_especifica.js"></script>
</head>
<body class="modfondo">
<div id="barra_herramientas"></div>
<div id="formReporteOpexEsp"></div>
</body>
</html>