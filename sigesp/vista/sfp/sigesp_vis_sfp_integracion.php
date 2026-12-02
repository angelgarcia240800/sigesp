<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html>
	<head>
    	<title id="page-title">SIGESP - Integraci&oacute;n Presupuestaria</title>
    	<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
    	<script language="javascript">
			var sistema='SFP';
			var vista = 'sigesp_spe_integracion.php';
			var tbnuevo = false;
			var tbactualizar = false;
			var tbadministrativo = false;
		</script>
		<!-- Estilos  -->
		<link rel='stylesheet' type='text/css' href='../../base/librerias/js/ext/resources/css/ext-all.css'/>
		<link rel='stylesheet' type='text/css' href='../../base/librerias/js/ext/resources/css/xtheme-gray.css'/>
		<link rel='stylesheet' type='text/css' href='../../base/css/sigesp_css_formulario.css'/>
		<link rel='stylesheet' type='text/css' href='../../base/css/sigesp_css_menu.css'/>
		<!--  Librerías  -->
		<script type='text/javascript' src='../../base/librerias/js/ext/adapter/ext/ext-base.js'></script>
		<script type='text/javascript' src='../../base/librerias/js/ext/ext-all.js'></script>
		<script type='text/javascript' src='../../base/librerias/js/ext/adapter/locale/ext-lang-es.js'></script>
		<script type='text/javascript' src='../../base/librerias/js/ext/RowExpander.js'></script>
		<script type='text/javascript' src='../../base/librerias/js/general/sigesp_lib_funciones.js'></script>
		<script type='text/javascript' src='../../base/librerias/js/general/json2.js'></script>
		<script type='text/javascript' src='../../base/librerias/js/general/funciones_formulacion.js'></script>
		<script type="text/javascript" src="../../base/librerias/js/general/barra_herramientas.js"></script>
		<script type="text/javascript" src="js/sigesp_vis_sfp_menuformulacion.js"></script>
		<script type="text/javascript" src="catalogo/sigesp_vis_sfp_catubgeo.js"></script>
		<script type="text/javascript" src="catalogo/sigesp_vis_sfp_catprob.js"></script>
		<script type="text/javascript" src="catalogo/sigesp_vis_sfp_catmetas.js"></script>
		<script type="text/javascript" src="catalogo/sigesp_vis_sfp_catesadmin.js"></script>
		<script type="text/javascript" src="catalogo/sigesp_vis_sfp_catplan.js"></script>
		<script type="text/javascript" src="catalogo/sigesp_vis_sfp_catestructura.js"></script>
		<script type="text/javascript" src="js/sigesp_vis_sfp_integracion.js"></script>
		<script type="text/javascript" src="js/sigesp_vis_sfp_plangastos.js"></script>
		<script type="text/javascript" src="js/sigesp_vis_sfp_distmetas.js"></script>
		
		
<style>
	.combosEstPlan
	{
			float:left;
			margin-right:5px
	}
	.combosEstPlan2
	{
			float:left;
			margin-right:170px
	}
	.DivContCombos
	{
		width:700px;	
	}
	.DivContCombos div
	{
		float:left;
		margin-right:5px	
	}
</style>
</head>
<body>
<div id="norte">
	<div id="menu_principal"></div>
	<div id="barra_herramientas"></div>
</div>
		
<div id="tabs1">
<div id="grid-uniads" class="x-hide-display"></div>
<div id="grid-ubgeos" class="x-hide-display"></div>
<div id="grid-probs" class="x-hide-display"></div>
<div id="grid-vars" class="x-hide-display"></div>
</div>

<div id="ImgSumar">
</div>

<div id="ImgRestar">
</div>

<div id="grid-montos">
</div>



<div id="tabs">
</div>

<div id="tabs2">

<!--  	<img src="../../otros/imagenes/file-add.gif" id="LlamarCatalogosTabs2">
	<img src="../../otros/imagenes/file-remove.gif" id="ResFuente">-->
	<div id="grid-Gastos" class="x-hide-display"></div>
	<div id="grid-ind" class="x-hide-display"></div>	
</div>


<div id="grid-fuentesIng" style="height:50px;width:850px"></div>
<div id="grid-fuentes20" style="height:150px"></div>

<div id="DivEstSfp" class="DivContCombos">
	<div id='combo11'></div>
	<div id='combo12'></div>
	<div id='combo13'></div>
	<div id='combo14'></div>
	<div id='combo15'></div>
</div>

<div id="progra"></div>

<div id="sur">esto es el sur </div>
<div id="center1">Esto es el norte</div>
<div id="center2">Esto es el sur</div>


<div id="etiqueta" class="x-hide-display">
</div>

<div id="comboOrgano" class="x-hide-display">
</div>

<div id="DivUb" class="DivContCombos">
	<div id='combo6' class="combosEstPlan2">oo</div>
	<div id='combo7' class="combosEstPlan"></div>
	<div id='combo8' class="combosEstPlan"></div>
	<div id='combo9' class="combosEstPlan"></div>
	<div id='combo10' class="combosEstPlan"></div>
</div>

<div id="PlanSeleccionado">
 <!--  <img src="../../otros/imagenes/file-add.gif" id="SumEstPla">
 <img src="../../otros/imagenes/file-remove.gif" id="ResEstPla">-->
</div>
<div id="EstSeleccionado">
<!--  <img src="../../otros/imagenes/file-add.gif" id="SumEstPre">
<img src="../../otros/imagenes/file-remove.gif" id="ResEstPre"> -->
</div>

<div id='formestproPlan'>
	<table>
	<tr>
		<td id='nivelPlan1' class="NombreNivel2">
		
		</td>
		<td id='valorPlannivel1' class="ValorNivel2">
		</td>
	</tr>
	<tr>
		<td id='nivelPlan2' class="NombreNivel2">
		
		</td>
		<td id='valorPlannivel2' class="ValorNivel2">
		</td>
	</tr>
	<tr>
		<td id='nivelPlan3' class="NombreNivel2">
		
		</td>
		<td id='valorPlannivel3' class="ValorNivel2">
	
		</td>
	</tr>
	<tr>
		<td id='nivelPlan4' class="NombreNivel2">
		</td>
		<td id='valorPlannivel4' class="ValorNivel2">
	
		</td>
	</tr>
		<tr>
		<td id='nivelPlan5' class="NombreNivel2">
		</td>
		<td id='valorPlannivel5' class="ValorNivel2">
	
		</td>
	</tr>

</table>
</div>



<div id='formestproPre'>
	<table>
	<tr>
		<td id='nivelPre1' class="NombreNivel2">
				
		</td>
		<td id='valornivel1' class="ValorNivel2">
	
		</td>
	</tr>
	<tr>
		<td id='nivelPre2' class="NombreNivel2">
		
		</td>
		<td id='valornivel2' class="ValorNivel2">
		</td>
	</tr>
	<tr>
		<td id='nivelPre3' class="NombreNivel2">
		
		</td>
		<td id='valornivel3' class="ValorNivel2">
	
		</td>
	</tr>
	<tr>
		<td id='nivelPre4' class="NombreNivel2">
		</td>
		<td id='valornivel4' class="ValorNivel2">
	
		</td>
	</tr>
		<tr>
		<td id='nivelPre5' class="NombreNivel2">
		</td>
		<td id='valornivel5' class="ValorNivel2">
	
		</td>
	</tr>

</table>
</div>



<div id='formestproAd'>
	<table>
	<tr>
		<td id='nivelAd1' class="NombreNivel2">	
		</td>
		<td id='valorAdnivel1' class="ValorNivel2">
	
		</td>
	</tr>
	<tr>
		<td id='nivelAd2' class="NombreNivel2">
		</td>
		<td id='valorAdnivel2' class="ValorNivel2">
		</td>
	</tr>
	<tr>
		<td id='nivelAd3' class="NombreNivel2">
		
		</td>
		<td id='valorAdnivel3' class="ValorNivel2">
	
		</td>
	</tr>
	<tr>
		<td id='nivelAd4' class="NombreNivel2">
		</td>
		<td id='valorAdnivel4' class="ValorNivel2">
	
		</td>
	</tr>
		<tr>
		<td id='nivelAd5' class="NombreNivel2">
		</td>
		<td id='valorAdnivel5' class="ValorNivel2">
		</td>
	</tr>

</table>
</div>


<div id='formestproUb'>
	<table>
	<tr>
		<td id='nivelUb1' class="NombreNivel2">	
		</td>
		<td id='valorUbnivel1' class="ValorNivel2">
	
		</td>
	</tr>
	<tr>
		<td id='nivelUb2' class="NombreNivel2">
		</td>
		<td id='valorUbnivel2' class="ValorNivel2">
		</td>
	</tr>
	<tr>
		<td id='nivelUb3' class="NombreNivel2">
		
		</td>
		<td id='valorUbnivel3' class="ValorNivel2">
	
		</td>
	</tr>
	<tr>
		<td id='nivelUb4' class="NombreNivel2">
		</td>
		<td id='valorUbnivel4' class="ValorNivel2">
	
		</td>
	</tr>
		<tr>
		<td id='nivelUb5' class="NombreNivel2">
		</td>
		<td id='valorUbnivel5' class="ValorNivel2">
		</td>
	</tr>

</table>
</div>




<div id="tabs7">
</div>
	<div id="gridPlan0" class="x-hide-display"></div>
	<div id="gridPlan1" class="x-hide-display" ></div>
	<div id="gridPlan2" class="x-hide-display"></div>
	<div id="gridPlan3" class="x-hide-display"></div>
	<div id="gridPlan4" class="x-hide-display"></div>
	
	
	<div id="tabs17">
	</div>
	<div id="gridPre0" class="x-hide-display"></div>
	<div id="gridPre1" class="x-hide-display" ></div>
	<div id="gridPre2" class="x-hide-display"></div>
	<div id="gridPre3" class="x-hide-display"></div>
	<div id="gridPre4" class="x-hide-display"></div>

<div id="tabsAd">
</div>
	<div id="gridAd0" class="x-hide-display"></div>
	<div id="gridAd1" class="x-hide-display" ></div>
	<div id="gridAd2" class="x-hide-display"></div>
	<div id="gridAd3" class="x-hide-display"></div>
	<div id="gridAd4" class="x-hide-display"></div>	
	
<div id="tabsUb">
</div>
	<div id="gridUb0" class="x-hide-display"></div>
	<div id="gridUb1" class="x-hide-display" ></div>
	<div id="gridUb2" class="x-hide-display"></div>
	<div id="gridUb3" class="x-hide-display"></div>
	<div id="gridUb4" class="x-hide-display"></div>		
</body> 
</html>	
	




