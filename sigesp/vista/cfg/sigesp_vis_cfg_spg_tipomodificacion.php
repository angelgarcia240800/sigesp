<?php 
session_start(); 
?>
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html>
	<head>
	    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
	    <title>SIGESP - Tipo de Modificacion Presupuestaria</title>
	    <script language="javascript">
			var sistema='CFG';
			var vista='sigesp_vis_cfg_spg_tipomodificacion.php';
			var tbnuevo = false;
			var tbactualizar = false;
			var tbadministrativo = false;
			var codmenu='0000';
			<?php
				require_once ('../../base/librerias/php/general/sigesp_lib_funciones.php');
				obtenerEmpresaSession();           
			?>
		</script>
		<script type="text/javascript" language="JavaScript1.2" src="../../base/librerias/js/general/sigesp_lib_comunes.js"></script>
		<script type="text/javascript" src="js/sigesp_vis_cfg_spg_tipomodificacion.js"></script>
		<script type="text/javascript" src="catalogo/sigesp_vista_cfg_catalogo_tipomodificacion.js"></script>
	</head>
<body class="modfondo" >
	<div id="barra_herramientas"></div>
	<div id="formulario_tipomodificacion"></div>
</body> 
</html>