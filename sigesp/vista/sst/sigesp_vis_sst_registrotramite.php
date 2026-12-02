<?php 
session_start(); 
?>
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html>
	<head>
	    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
	    <title id="page-title">SIGESP - Registro de Tramites</title> 
	    <script language="javascript">
			var sistema='SST';
			var vista='sigesp_vis_sst_registrotramite.php';
			var tbnuevo = false;
			var tbactualizar = false;
			var tbadministrativo = false;
			<?php
				require_once ('../../base/librerias/php/general/sigesp_lib_funciones.php');
		    	obtenerEmpresaSession();           
	        ?>
		</script>
		<script type="text/javascript" language="JavaScript1.2" src="../../base/librerias/js/general/sigesp_lib_general.js"></script>
    	<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_campotexcatalogo.js"></script>
		<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_catalogo.js"></script>
		<script type="text/javascript" src="js/sigesp_vis_sst_menuprincipal.js"></script>
    	<script type="text/javascript" src="../../base/librerias/js/general/barra_herramientas.js"></script>
		<script type="text/javascript" src="js/sigesp_vis_sst_registrotramite.js"></script>
		<script type="text/javascript" src="catalogo/sigesp_vis_sst_catalogo_documento.js"></script>
		<script type="text/javascript" src="catalogo/sigesp_vis_sst_catalogo_tramite.js"></script>
	</head>
	<body>
		<table width="925" height="33" border="0" align="center" cellpadding="0" cellspacing="0" class="contorno" id="norte">
			<tr> 
				<div id="menu_principal"></div>
				<div id="barra_herramientas"></div>
				<div id="formulario_registrotramite"></div>
			</tr>
 		</table>
	</body>
</html>