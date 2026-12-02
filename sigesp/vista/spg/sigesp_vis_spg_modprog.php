<?php
session_start();
?>
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<title>Modificación del Presupuesto Programado</title>
<script language="javascript">
		var sistema='SPG';
		var vista='sigesp_vis_spg_modprog.php';
		var tbnuevo = false;
		var tbactualizar = false;
		var tbadministrativo = false;
		<?php
                require_once ('../../base/librerias/php/general/sigesp_lib_funciones.php');
                obtenerEmpresaSession();           
         ?>
	</script>
<script type="text/javascript"
	src="../../base/librerias/js/general/sigesp_lib_comunes.js"></script>
<script type="text/javascript"
	src="../../base/librerias/js/componentes/sigesp_com_fsestructurafuentecuenta.js"></script>
<script type="text/javascript" src="catalogo/sigesp_vis_spg_cat_distribucion_mensual.js"></script>
<script type="text/javascript" src="catalogo/sigesp_vis_spg_cat_distribucion_trimestral.js"></script>
<script type="text/javascript" src="catalogo/sigesp_vis_spg_cat_distribucion_fuente.js"></script>
<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_catalogo.js"></script>
<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_campotexcatalogo.js"></script>
<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_fieldsetestpre.js"></script>
<script type="text/javascript"
	src="../../vista/spg/js/sigesp_vis_spg_modprog.js"></script>
</head>
<body class="modfondo">
<div id="barra_herramientas"></div>
<div id="formulario"></div>
</body>
</html>
