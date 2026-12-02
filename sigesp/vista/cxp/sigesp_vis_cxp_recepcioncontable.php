<?php
session_start();
?>
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<title>Registro de Recepción de Documentos</title>
<script language="javascript">
		var sistema='CXP';
		var vista='sigesp_vis_cxp_recepcioncontable.php';
		var tbnuevo = false;
		var tbactualizar = false;
		var tbadministrativo = false;
		<?php
                require_once ('../../base/librerias/php/general/sigesp_lib_funciones.php');
                obtenerEmpresaSession();           
         ?>
	</script>
	<script type="text/javascript" language="JavaScript1.2" src="../../base/librerias/js/general/sigesp_lib_comunes.js"></script>
	<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_catalogo.js"></script> 
	<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_spg_catcuentapresupuestaria.js"></script> 
	<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_campotexcatalogo.js"></script>
	<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_campotexcatalogogroup.js"></script>
	<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_rpc_catproveedor.js"></script>
	<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_rpc_catbeneficiario.js"></script>
	<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_scg_catcuentacontable.js"></script>
	<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_scg_catcomprobante.js"></script>
	<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_fieldsetestpre.js"></script>
	<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_fsestructurafuentecuenta.js"></script>
	<script type="text/javascript" src="../../base/librerias/js/componentes/sigesp_com_spi_catcuentaspi.js"></script>
	<script type="text/javascript" src="catalogo/sigesp_vis_cxp_cat_detalle_contable.js"></script>
	<script type="text/javascript" src="catalogo/sigesp_vis_cxp_cat_detalle_presupuestario.js"></script>
	<script type="text/javascript" src="catalogo/sigesp_vis_cxp_cat_recepcion.js"></script>
	<script type="text/javascript" src="catalogo/sigesp_vis_cxp_cat_cargos.js"></script>
	<script type="text/javascript" language="JavaScript1.2" src="../../vista/cxp/js/sigesp_vis_cxp_recepcioncontable.js"></script>
</head>
<body class="modfondo">
<div id="barra_herramientas"></div>
<div id="formulario"></div>
</body>
</html>

