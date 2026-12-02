<?php
	session_start(); 
	require_once("../../../shared/class_folder/grid_param.php");
	require_once("../../../shared/class_folder/sigesp_include.php");
	require_once("../../../shared/class_folder/class_sql.php");
	$in         = new sigesp_include();
	$con        = $in->uf_conectar();
	$io_sql     = new class_sql($con);
	$io_grid=new grid_param();
	require_once("../../class_folder/class_funciones_configuracion.php");
	$ls_loncodestpro1=$_SESSION["la_empresa"]["loncodestpro1"];
	$li_longestpro1= (25-$ls_loncodestpro1)+1;
	$ls_loncodestpro2=$_SESSION["la_empresa"]["loncodestpro2"];
	$li_longestpro2= (25-$ls_loncodestpro2)+1;
	$ls_loncodestpro3=$_SESSION["la_empresa"]["loncodestpro3"];
	$li_longestpro3= (25-$ls_loncodestpro3)+1;
	$ls_loncodestpro4=$_SESSION["la_empresa"]["loncodestpro4"];
	$li_longestpro4= (25-$ls_loncodestpro4)+1;
	$ls_loncodestpro5=$_SESSION["la_empresa"]["loncodestpro5"];
	$li_longestpro5= (25-$ls_loncodestpro5)+1;
	$li_estmodest=$_SESSION["la_empresa"]["estmodest"];
	$ls_codemp  = $_SESSION["la_empresa"]["codemp"];
	
	$ls_nomestpro1         = $_SESSION["la_empresa"]["nomestpro1"];
	$ls_nomestpro2         = $_SESSION["la_empresa"]["nomestpro2"];
	$ls_nomestpro3         = $_SESSION["la_empresa"]["nomestpro3"];
	$ls_nomestpro4         = $_SESSION["la_empresa"]["nomestpro4"];
	$ls_nomestpro5         = $_SESSION["la_empresa"]["nomestpro5"];
	$io_funciones_configuracion=new class_funciones_configuracion();
	
	// proceso a ejecutar
	$ls_proceso=$io_funciones_configuracion->uf_obtenervalor("proceso","");
	// total de filas de las estructuras 
	$li_totrowestpro=$io_funciones_configuracion->uf_obtenervalor("totrowestpro","1");
	// operacion a ejecutar
	$ls_operacion=$io_funciones_configuracion->uf_obtenervalor("operacion","");
	$ls_titulo="";
	switch($ls_proceso)
	{
		case "LIMPIAR":
			switch($ls_operacion)
			{
				case "imprimir_grid": // Estructuras
					$ls_titulo="Bien o Material";
					uf_print_estructuras($li_totrowestpro,$li_estmodest);
				break;				
			}
		break;
		
		case "AGREGARESTPRO":
			uf_print_estructuras($li_totrowestpro,$li_estmodest);
		break;	
		case "BUSCARDETALLE":
			uf_print_estructuras_detalles($li_estmodest);
			
		break;	
			
			
		
	}
//----------------------------------------------------------------------------------------------------------------------------------
	function uf_print_estructuras($ai_total,$li_estmodest)
	{			/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//	     Function: uf_print_estructuras
		//		   Access: private
		//	    Arguments: ai_total  // Total de filas a imprimir
		//                 li_estmodest //Nivel de la Estructura( 3=>1 ó 5=>2)
		//	  Description: Método que imprime el grid de las Estructuras Presupuestarias
		//	   Creado Por: Ing. Luiser Blanco
		// Fecha Creación: 08/12/2007								Fecha Última Modificación : 
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$ls_estceniva= $_SESSION["la_empresa"]["estceniva"];
		global $io_grid, $io_funciones_configuracion,$io_msg;
		global $ls_nomestpro1 , $ls_nomestpro2, $ls_nomestpro3 , $ls_nomestpro4 ,$ls_nomestpro5;
		// Titulos del Grid de Estructuras
		$lo_title[1]=$ls_nomestpro1;
		$lo_title[2]=$ls_nomestpro2;
		$lo_title[3]=$ls_nomestpro3;
		if($li_estmodest=='2')
		{
			$lo_title[4]=$ls_nomestpro4;
			$lo_title[5]=$ls_nomestpro5;
			$lo_title[6]="Denominaci&oacute;n";
			$lo_title[7]="Tipo";
			$lo_title[8]="";
		}else
		{
			$lo_title[4]="Denominaci&oacute;n";
			$lo_title[5]="Tipo";
			$lo_title[6]="";
		}
		
		//Eliminar
			$ls_codunidadm=$io_funciones_configuracion->uf_obtenervalor("unieje".$ai_total,"");
			$ls_eliminar1=$io_funciones_configuracion->uf_obtenervalor("eliminar1".$ai_total,"");
			$ls_eliminar2=$io_funciones_configuracion->uf_obtenervalor("eliminar2".$ai_total,"");
			$ls_eliminar3=$io_funciones_configuracion->uf_obtenervalor("eliminar3".$ai_total,"");
			$ls_eliminar4=$io_funciones_configuracion->uf_obtenervalor("eliminar4".$ai_total,"");
			$ls_eliminar5=$io_funciones_configuracion->uf_obtenervalor("eliminar5".$ai_total,"");
			$ls_eliestcla=$io_funciones_configuracion->uf_obtenervalor("eliestcla".$ai_total,"");
			uf_eliminar_estructura_dt($ls_codunidadm,$ls_eliminar1,$ls_eliminar2,$ls_eliminar3,$ls_eliminar4,$ls_eliminar5,$ls_eliestcla,$li_estmodest);	
			
			
		//Fin Eliminar
			
		// Recorrido de todos las Estructuras del Grid
		for($li_fila=1;$li_fila<=$ai_total;$li_fila++)
		{
			$ls_codestpro1=$io_funciones_configuracion->uf_obtenervalor("txtcodestpro1".$li_fila,"");
			$ls_codestpro2=$io_funciones_configuracion->uf_obtenervalor("txtcodestpro2".$li_fila,"");
			$ls_codestpro3=$io_funciones_configuracion->uf_obtenervalor("txtcodestpro3".$li_fila,"");
			$ls_codestpro4=$io_funciones_configuracion->uf_obtenervalor("txtcodestpro4".$li_fila,"");
			$ls_codestpro5=$io_funciones_configuracion->uf_obtenervalor("txtcodestpro5".$li_fila,"");
			$ls_denominacion=$io_funciones_configuracion->uf_obtenervalor("txtdenominacion".$li_fila,"");
			$ls_estcla=$io_funciones_configuracion->uf_obtenervalor("txtestcla".$li_fila,"");
			$ls_central=$io_funciones_configuracion->uf_obtenervalor("txtcentral".$li_fila,"");
			$ls_relacion=$io_funciones_configuracion->uf_obtenervalor("relacion".$li_fila,"");
			
			//Ocultas
			$ls_oculestpro1=$io_funciones_configuracion->uf_obtenervalor("txteliestpro1".$li_fila,"");
			$ls_oculestpro2=$io_funciones_configuracion->uf_obtenervalor("txteliestpro2".$li_fila,"");
			$ls_oculestpro3=$io_funciones_configuracion->uf_obtenervalor("txteliestpro3".$li_fila,"");
			$ls_oculestpro4=$io_funciones_configuracion->uf_obtenervalor("txteliestpro4".$li_fila,"");
			$ls_oculestpro5=$io_funciones_configuracion->uf_obtenervalor("txteliestpro5".$li_fila,"");
			//Fin Ocultas
			
			if($ls_estcla=='P'){$ls_tipo='PROYECTO';}
			elseif($ls_estcla=='A'){$ls_tipo='ACCION';}
			else{$ls_tipo="";}
			if ($ls_central==1)
			{
				$ls_estilo = "celdas-azules";
			}
			else
			{
				$ls_estilo = "sin-borde";
			}
			
			$j=1;
			$lo_object[$li_fila][$j]="<input type=text name=txtcodestpro1".$li_fila."    id=txtcodestpro1".$li_fila." class=".$ls_estilo." style=text-align:center size=20 value='".$ls_codestpro1."'    readonly>".
									 " <input type=hidden name=relacion".$li_fila."  value='".$ls_relacion."'> ".
									 " <input type=hidden name=elipro1".$li_fila."  value='".$ls_oculestpro1."'> ";
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txtcodestpro2".$li_fila."    id=txtcodestpro2".$li_fila." class=".$ls_estilo." style=text-align:center size=20 value='".$ls_codestpro2."'    readonly>".
									 " <input type=hidden name=elipro2".$li_fila."  value='".$ls_oculestpro2."'> ";
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txtcodestpro3".$li_fila."    id=txtcodestpro3".$li_fila." class=".$ls_estilo." style=text-align:center size=20 value='".$ls_codestpro3."'    readonly>".
									 " <input type=hidden name=elipro3".$li_fila."  value='".$ls_oculestpro3."'> ";
			$j++;
			if($li_estmodest=='2')
			{
			$lo_object[$li_fila][$j]="<input type=text name=txtcodestpro4".$li_fila."    id=txtcodestpro4".$li_fila." class=".$ls_estilo." style=text-align:center size=20 value='".$ls_codestpro4."'    readonly>".
									 " <input type=hidden name=elipro4".$li_fila."  value='".$ls_oculestpro4."'> ";
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txtcodestpro5".$li_fila."    id=txtcodestpro5".$li_fila." class=".$ls_estilo." style=text-align:center size=20 value='".$ls_codestpro5."'    readonly>".
									 " <input type=hidden name=elipro5".$li_fila."  value='".$ls_oculestpro5."'> ";
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txtdenominacion".$li_fila."    class=".$ls_estilo." style=text-align:left   size=20 value='".$ls_denominacion."'    readonly>";
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txttipo".$li_fila."    class=".$ls_estilo." style=text-align:left   size=20 value='".$ls_tipo."'    readonly>" .
			" <input type=hidden name=txtcentral".$li_fila."  id=txtcentral".$li_fila." value='".$ls_central."'> ".
			" <input type=hidden name=txtestcla".$li_fila."  value='".$ls_estcla."'> ";
			}else
			{
			$lo_object[$li_fila][$j]="<input type=text name=txtdenominacion".$li_fila."    class=".$ls_estilo." style=text-align:left   size=20 value='".$ls_denominacion."'    readonly>" ;
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txttipo".$li_fila."    class=".$ls_estilo." style=text-align:left   size=20 value='".$ls_tipo."'    readonly>" .
			" <input type=hidden name=txtcentral".$li_fila."  id=txtcentral".$li_fila." value='".$ls_central."'> ".
			" <input type=hidden name=txtestcla".$li_fila."  value='".$ls_estcla."'> ";
			}
			if($li_fila==$ai_total)// si es la última fila no pinto el eliminar
			{
				$j++;
				$lo_object[$li_fila][$j]="";
			}
			else
			{
				$j++;
				$lo_object[$li_fila][$j]="<a href=javascript:ue_delete_estructura('".$li_fila."');><img src=../../shared/imagebank/tools15/eliminar.gif title=Eliminar width=15 height=10 border=0></a>";
			}
		}
		if($ls_estceniva==1)
		{
			print "<p>&nbsp;</p>";
			print "  <table width='595' border='0' align='center' cellpadding='0' cellspacing='0'>";
			print "    <tr>";
			print " 	  <td height='22' align='left'><a href='javascript:catalogo_estpro();'><img src='../../shared/imagebank/tools/nuevo.gif' title='Agregar Presupuestaria' width='20' height='20' border='0'>Agregar Estructura Presupuestaria</a></td>";
			print " 	  <td height='22' align='left'><a href='javascript:catalogo_estpro2();'><img src='../../shared/imagebank/tools/nuevo.gif' title='Agregar Presupuestaria para Otros Créditos' width='20' height='20' border='0'>Agregar Estructura Presupuestaria para Otros Créditos</a></td>";
			print "    </tr>";
			print "  </table>";
		}
		else
		{
			print "<p>&nbsp;</p>";
			print "  <table width='595' border='0' align='center' cellpadding='0' cellspacing='0'>";
			print "    <tr>";
			print " 	  <td height='22' align='left'><a href='javascript:catalogo_estpro();'><img src='../../shared/imagebank/tools/nuevo.gif' title='Agregar Presupuestaria' width='20' height='20' border='0'>Agregar Estructura Presupuestaria</a></td>";
			print "    </tr>";
			print "  </table>";
		}
		$io_grid->makegrid($ai_total,$lo_title,$lo_object,595,"","table1");
	}// end function uf_print_estructuras
//----------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------
	function uf_print_estructuras_detalles($li_estmodest)
	{			/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//	     Function: uf_print_estructuras
		//		   Access: private
		//	    Arguments: ai_total  // Total de filas a imprimir
		//                 li_estmodest //Nivel de la Estructura( 3=>1 ó 5=>2)
		//	  Description: Método que imprime el grid de las Estructuras Presupuestarias
		//	   Creado Por: Ing. Luiser Blanco
		// Fecha Creación: 08/12/2007								Fecha Última Modificación : 
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////			
		$ls_estceniva= $_SESSION["la_empresa"]["estceniva"];
		
		global $io_grid, $io_funciones_configuracion,$io_sql,$li_longestpro1,$li_longestpro2,$li_longestpro3,$li_longestpro4,$li_longestpro5 ;
		global $ls_nomestpro1 , $ls_nomestpro2, $ls_nomestpro3 , $ls_nomestpro4 ,$ls_nomestpro5;
		// Titulos del Grid de Estructuras
		$lo_title[1]=$ls_nomestpro1;
		$lo_title[2]=$ls_nomestpro2;
		$lo_title[3]=$ls_nomestpro3;
		$ls_codunidadm=$io_funciones_configuracion->uf_obtenervalor("txtcodunidadm","");
		if($li_estmodest=='2')
		{
			 $cadena="(SELECT denestpro5 FROM spg_ep5 WHERE spg_dt_unidadadministrativa.codestpro1=spg_ep5.codestpro1
			           AND  spg_dt_unidadadministrativa.codestpro2=spg_ep5.codestpro2 AND spg_dt_unidadadministrativa.codestpro3=spg_ep5.codestpro3 
					   AND  spg_dt_unidadadministrativa.codestpro4=spg_ep5.codestpro4 AND spg_dt_unidadadministrativa.codestpro5=spg_ep5.codestpro5  ) as denominacion";
			$lo_title[4]=$ls_nomestpro4;
			$lo_title[5]=$ls_nomestpro5;
			$lo_title[6]="Denominaci&oacute;n";
			$lo_title[7]="Tipo";
			$lo_title[8]="";
		}else
		{
			$cadena="(SELECT denestpro3 FROM spg_ep3 WHERE spg_dt_unidadadministrativa.codestpro1=spg_ep3.codestpro1
			           AND  spg_dt_unidadadministrativa.codestpro2=spg_ep3.codestpro2 AND spg_dt_unidadadministrativa.codestpro3=spg_ep3.codestpro3 
					   AND spg_dt_unidadadministrativa.estcla=spg_ep3.estcla) as denominacion";
			$lo_title[4]="Denominaci&oacute;n";
			$lo_title[5]="Tipo";
			$lo_title[6]="";
		}
		$ls_sql=" SELECT codemp,coduniadm,central,
				  		SUBSTR(codestpro1,".$li_longestpro1.",25) AS codestpro1, 
		        		 SUBSTR(codestpro2,".$li_longestpro2.",25) AS codestpro2,
				         SUBSTR(codestpro3,".$li_longestpro3.",25) AS codestpro3,
						 SUBSTR(codestpro4,".$li_longestpro4.",25) AS codestpro4,
						 SUBSTR(codestpro5,".$li_longestpro5.",25) AS codestpro5,
						 codestpro1 AS estruc1, 
		        		 codestpro2 AS estruc2,
				         codestpro3 AS estruc3,
						 codestpro4 AS estruc4,
						 codestpro5 AS estruc5,
				  estcla, ".
				 $cadena." FROM spg_dt_unidadadministrativa ".
				" WHERE coduniadm='".$ls_codunidadm."' ";	
		// Recorrido de todos las Estructuras del Grid
		$rs_data = $io_sql->select($ls_sql);
		$num_row=$io_sql->num_rows($rs_data);
		$ai_total=$num_row+1;
		$li_fila=1;
			while ($row=$io_sql->fetch_row($rs_data))
			{
			$ls_codestpro1=$row["codestpro1"];
			$ls_codestpro2=$row["codestpro2"];
			$ls_codestpro3=$row["codestpro3"];
			$ls_codestpro4=$row["codestpro4"];
			$ls_codestpro5=$row["codestpro5"];
			$ls_estruc1=$row["estruc1"];
			$ls_estruc2=$row["estruc2"];
			$ls_estruc3=$row["estruc3"];
			$ls_estruc4=$row["estruc4"];
			$ls_estruc5=$row["estruc5"];
			$ls_denominacion=$row["denominacion"];
			$ls_estcla=$row["estcla"];
			$ls_central=$row["central"];
			$ls_relacion='N';
			$lb_existe=false;
			$lb_existe=uf_obtener_estruc_sep($ls_codunidadm,$ls_estruc1,$ls_estruc2,$ls_estruc3,$ls_estruc4,$ls_estruc5,$ls_estcla,$li_estmodest);
			if (!$lb_existe)
			{
				$lb_existe=uf_obtener_estruc_oc($ls_codunidadm,$ls_estruc1,$ls_estruc2,$ls_estruc3,$ls_estruc4,$ls_estruc5,$ls_estcla,$li_estmodest);
			}
			if (!$lb_existe)
			{
				$lb_existe=uf_obtener_estruc_cxp($ls_codunidadm,$ls_estruc1,$ls_estruc2,$ls_estruc3,$ls_estruc4,$ls_estruc5,$ls_estcla,$li_estmodest);
			}
			if (!$lb_existe)
			{
				$lb_existe=uf_obtener_estruc_scb($ls_codunidadm,$ls_estruc1,$ls_estruc2,$ls_estruc3,$ls_estruc4,$ls_estruc5,$ls_estcla,$li_estmodest);
			}
			if ($lb_existe)
			{
				$ls_relacion='S';
			}
						
			
			if($ls_estcla=='P'){$ls_tipo='PROYECTO';}
			elseif($ls_estcla=='A'){$ls_tipo='ACCION';}
			else{$ls_tipo="";}
			if ($ls_central==1)
			{
				$ls_estilo = "celdas-azules";
			}
			else
			{
				$ls_estilo = "sin-borde";
			}
			$j=1;
			$lo_object[$li_fila][$j]="<input type=text name=txtcodestpro1".$li_fila."    id=txtcodestpro1".$li_fila." class=".$ls_estilo." style=text-align:center size=20 value='".$ls_codestpro1."'    readonly>".
									 " <input type=hidden name=relacion".$li_fila."  value='".$ls_relacion."'> ".
									 " <input type=hidden name=elipro1".$li_fila."  value='".$ls_estruc1."'> ";
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txtcodestpro2".$li_fila."    id=txtcodestpro2".$li_fila." class=".$ls_estilo." style=text-align:center size=20 value='".$ls_codestpro2."'    readonly>".
									" <input type=hidden name=elipro2".$li_fila."  value='".$ls_estruc2."'> ";
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txtcodestpro3".$li_fila."    id=txtcodestpro3".$li_fila." class=".$ls_estilo." style=text-align:center size=20 value='".$ls_codestpro3."'    readonly>".
									" <input type=hidden name=elipro3".$li_fila."  value='".$ls_estruc3."'> ";
			$j++;
			if($li_estmodest=='2')
			{
			$lo_object[$li_fila][$j]="<input type=text name=txtcodestpro4".$li_fila."    id=txtcodestpro4".$li_fila." class=".$ls_estilo." style=text-align:center size=20 value='".$ls_codestpro4."'    readonly>".
									" <input type=hidden name=elipro4".$li_fila."  value='".$ls_estruc4."'> ";
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txtcodestpro5".$li_fila."    id=txtcodestpro5".$li_fila." class=".$ls_estilo." style=text-align:center size=20 value='".$ls_codestpro5."'    readonly>".
									" <input type=hidden name=elipro5".$li_fila."  value='".$ls_estruc5."'> ";
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txtdenominacion".$li_fila."    class=".$ls_estilo." style=text-align:left   size=20 value='".$ls_denominacion."'    readonly>";
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txttipo".$li_fila."    class=".$ls_estilo." style=text-align:left   size=20 value='".$ls_tipo."'    readonly>" .
			" <input type=hidden name=txtestcla".$li_fila."  value='".$ls_estcla."'> ".
			" <input type=hidden name=txtcentral".$li_fila."  value='".$ls_central."'> ";
			}else
			{
			$lo_object[$li_fila][$j]="<input type=text name=txtdenominacion".$li_fila."    class=".$ls_estilo." style=text-align:left   size=20 value='".$ls_denominacion."'    readonly>" ;
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txttipo".$li_fila."    class=".$ls_estilo." style=text-align:left   size=20 value='".$ls_tipo."'    readonly>" .
			" <input type=hidden name=txtcentral".$li_fila."  id=txtcentral".$li_fila." value='".$ls_central."'> ".
			" <input type=hidden name=txtestcla".$li_fila."  value='".$ls_estcla."'> ";
			}
			if($li_fila==$ai_total)// si es la última fila no pinto el eliminar
			{
				$j++;
				$lo_object[$li_fila][$j]="";
			}
			else
			{
				$j++;
				$lo_object[$li_fila][$j]="<a href=javascript:ue_delete_estructura('".$li_fila."');><img src=../../shared/imagebank/tools15/eliminar.gif title=Eliminar width=15 height=10 border=0></a>";
			}
			$li_fila++;
		}// FOR
			$ls_codestpro1="";
			$ls_codestpro2="";
			$ls_codestpro3="";
			$ls_codestpro4="";
			$ls_codestpro5="";
			$ls_denominacion="";
			$ls_estcla="";
			if($ls_estcla=='P'){$ls_tipo='PROYECTO';}
			elseif($ls_estcla=='A'){$ls_tipo='ACCION';}
			else{$ls_tipo="";}
			$j=1;
			$lo_object[$li_fila][$j]="<input type=text name=txtcodestpro1".$li_fila."    id=txtcodestpro1".$li_fila." class=sin-borde style=text-align:center size=20 value='".$ls_codestpro1."'    readonly>".
									 " <input type=hidden name=relacion".$li_fila."  value='".$ls_relacion."'> ".
									 " <input type=hidden name=elipro1".$li_fila."  value='".$ls_estruc1."'> ";
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txtcodestpro2".$li_fila."    id=txtcodestpro2".$li_fila." class=sin-borde style=text-align:center size=20 value='".$ls_codestpro2."'    readonly>".
									" <input type=hidden name=elipro2".$li_fila."  value='".$ls_estruc2."'> ";
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txtcodestpro3".$li_fila."    id=txtcodestpro3".$li_fila." class=sin-borde style=text-align:center size=20 value='".$ls_codestpro3."'    readonly>".
									" <input type=hidden name=elipro3".$li_fila."  value='".$ls_estruc3."'> ";
			$j++;
			if($li_estmodest=='2')
			{
			$lo_object[$li_fila][$j]="<input type=text name=txtcodestpro4".$li_fila."    id=txtcodestpro4".$li_fila." class=sin-borde style=text-align:center size=20 value='".$ls_codestpro4."'    readonly>".
									" <input type=hidden name=elipro4".$li_fila."  value='".$ls_estruc4."'> ";
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txtcodestpro5".$li_fila."    id=txtcodestpro5".$li_fila." class=sin-borde style=text-align:center size=20 value='".$ls_codestpro5."'    readonly>".
									" <input type=hidden name=elipro5".$li_fila."  value='".$ls_estruc5."'> ";
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txtdenominacion".$li_fila."    class=sin-borde style=text-align:left   size=20 value='".$ls_denominacion."'    readonly>";
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txttipo".$li_fila."    class=sin-borde style=text-align:left   size=20 value='".$ls_tipo."'    readonly>" .
			" <input type=hidden name=txtestcla".$li_fila."  value='".$ls_estcla."'> ".
			" <input type=hidden name=txtcentral".$li_fila."  id=txtcentral".$li_fila." value='".$ls_central."'> ";
			}else
			{
			$lo_object[$li_fila][$j]="<input type=text name=txtdenominacion".$li_fila."    class=sin-borde style=text-align:left   size=20 value='".$ls_denominacion."'    readonly>" ;
			$j++;
			$lo_object[$li_fila][$j]="<input type=text name=txttipo".$li_fila."    class=sin-borde style=text-align:left   size=20 value='".$ls_tipo."'    readonly>" .
			" <input type=hidden name=txtestcla".$li_fila."  value='".$ls_estcla."'> ".
			" <input type=hidden name=txtcentral".$li_fila."  id=txtcentral".$li_fila." value='".$ls_central."'> ";
			}
			
				$j++;
				$lo_object[$li_fila][$j]="";
			
		$li_fila++;
		
		
		if($ls_estceniva==1)
		{
			print "<p>&nbsp;</p>";
			print "  <table width='595' border='0' align='center' cellpadding='0' cellspacing='0'>";
			print "    <tr>";
			print " 	  <td height='22' align='left'><a href='javascript:catalogo_estpro();'><img src='../../shared/imagebank/tools/nuevo.gif' title='Agregar Presupuestaria' width='20' height='20' border='0'>Agregar Estructura Presupuestaria</a></td>";
			print " 	  <td height='22' align='left'><a href='javascript:catalogo_estpro2();'><img src='../../shared/imagebank/tools/nuevo.gif' title='Agregar Presupuestaria para Otros Créditos' width='20' height='20' border='0'>Agregar Estructura Presupuestaria para Otros Créditos</a></td>";
			print "    </tr>";
			print "  </table>";
		}
		else
		{
			print "<p>&nbsp;</p>";
			print "  <table width='595' border='0' align='center' cellpadding='0' cellspacing='0'>";
			print "    <tr>";
			print " 	  <td height='22' align='left'><a href='javascript:catalogo_estpro();'><img src='../../shared/imagebank/tools/nuevo.gif' title='Agregar Presupuestaria' width='20' height='20' border='0'>Agregar Estructura Presupuestaria</a></td>";
			print "    </tr>";
			print "  </table>";
		}
		$io_grid->makegrid($ai_total,$lo_title,$lo_object,595,"","table1");
	}// end function uf_print_estructuras
//----------------------------------------------------------------------------------------------------------------------------------
	function uf_obtener_estruc_sep($as_codunidadm,$elipro1,$elipro2,$elipro3,$elipro4,$elipro5,$eliestcla,$li_estmodest)
	{
		global $io_sql,$ls_codemp;
		if($li_estmodest=='2')
		{
			$ls_sql    = " SELECT numsol FROM sep_solicitud ".
						 " WHERE codemp='".$ls_codemp."' ".
						 " AND coduniadm='".$as_codunidadm."' ".
						 " AND codestpro1='".$elipro1."' ".
						 " AND codestpro2='".$elipro2."' ".
						 " AND codestpro3='".$elipro3."' ".
						 " AND codestpro4='".$elipro4."' ".
						 " AND codestpro5='".$elipro5."' ".
						 " AND estcla='".$eliestcla."' ".
						 " AND numsol <> '---------------' ";
 	   }
	   else
	   {
	   		$ls_sql    = " SELECT numsol FROM sep_solicitud ".
						 " WHERE codemp='".$ls_codemp."' ".
						 " AND coduniadm='".$as_codunidadm."' ".
						 " AND codestpro1='".$elipro1."' ".
						 " AND codestpro2='".$elipro2."' ".
						 " AND codestpro3='".$elipro3."' ".
						 " AND estcla='".$eliestcla."' ".
						 " AND numsol <> '---------------' ";
	   }
		$rs_data = $io_sql->select($ls_sql);
	    if ($row=$io_sql->fetch_row($rs_data))
		 {
		   $lb_valido=true;
		 }
	  	else
		 {
		   $lb_valido=false;
		 }
	  return $lb_valido;
	}
//----------------------------------------------------------------------------------------------------------------------------------
	function uf_obtener_estruc_oc($as_codunidadm,$elipro1,$elipro2,$elipro3,$elipro4,$elipro5,$eliestcla,$li_estmodest)
	{
		global $io_sql,$ls_codemp;
		if($li_estmodest=='2')
		{
			$ls_sql    = " SELECT numordcom FROM soc_ordencompra ".
						 " WHERE codemp='".$ls_codemp."' ".
						 " AND coduniadm='".$as_codunidadm."' ".
						 " AND codestpro1='".$elipro1."' ".
						 " AND codestpro2='".$elipro2."' ".
						 " AND codestpro3='".$elipro3."' ".
						 " AND codestpro4='".$elipro4."' ".
						 " AND codestpro5='".$elipro5."' ".
						 " AND estcla='".$eliestcla."' ";
 	   }
	   else
	   {
	   		$ls_sql    = " SELECT numordcom FROM soc_ordencompra ".
						 " WHERE codemp='".$ls_codemp."' ".
						 " AND coduniadm='".$as_codunidadm."' ".
						 " AND codestpro1='".$elipro1."' ".
						 " AND codestpro2='".$elipro2."' ".
						 " AND codestpro3='".$elipro3."' ".
						 " AND estcla='".$eliestcla."' ";
	   }
		$rs_data = $io_sql->select($ls_sql);
	    if ($row=$io_sql->fetch_row($rs_data))
		 {
		   $lb_valido=true;
		 }
	  	else
		 {
		   $lb_valido=false;
		 }
	  return $lb_valido;
	}
//----------------------------------------------------------------------------------------------------------------------------------
	function uf_obtener_estruc_cxp($as_codunidadm,$elipro1,$elipro2,$elipro3,$elipro4,$elipro5,$eliestcla,$li_estmodest)
	{
		global $io_sql,$ls_codemp;
		if($li_estmodest=='2')
		{
			$ls_sql    = " SELECT numrecdoc FROM cxp_rd ".
						 " WHERE codemp='".$ls_codemp."' ".
						 " AND coduniadm='".$as_codunidadm."' ".
						 " AND codestpro1='".$elipro1."' ".
						 " AND codestpro2='".$elipro2."' ".
						 " AND codestpro3='".$elipro3."' ".
						 " AND codestpro4='".$elipro4."' ".
						 " AND codestpro5='".$elipro5."' ".
						 " AND estcla='".$eliestcla."' ";
 	   }
	   else
	   {
	   		$ls_sql    = " SELECT numordcom FROM cxp_rd ".
						 " WHERE codemp='".$ls_codemp."' ".
						 " AND coduniadm='".$as_codunidadm."' ".
						 " AND codestpro1='".$elipro1."' ".
						 " AND codestpro2='".$elipro2."' ".
						 " AND codestpro3='".$elipro3."' ".
						 " AND estcla='".$eliestcla."' ";
	   }
		$rs_data = $io_sql->select($ls_sql);
	    if ($row=$io_sql->fetch_row($rs_data))
		 {
		   $lb_valido=true;
		 }
	  	else
		 {
		   $lb_valido=false;
		 }
	  return $lb_valido;
	}
//----------------------------------------------------------------------------------------------------------------------------------
	function uf_obtener_estruc_scb($as_codunidadm,$elipro1,$elipro2,$elipro3,$elipro4,$elipro5,$eliestcla,$li_estmodest)
	{
		global $io_sql,$ls_codemp;
		if($li_estmodest=='2')
		{
			$ls_sql    = " SELECT codfonava FROM scb_fondosavance ".
						 " WHERE codemp='".$ls_codemp."' ".
						 " AND coduniadm='".$as_codunidadm."' ".
						 " AND codestpro1='".$elipro1."' ".
						 " AND codestpro2='".$elipro2."' ".
						 " AND codestpro3='".$elipro3."' ".
						 " AND codestpro4='".$elipro4."' ".
						 " AND codestpro5='".$elipro5."' ".
						 " AND estcla='".$eliestcla."' ";
 	   }
	   else
	   {
	   		$ls_sql    = " SELECT codfonava FROM scb_fondosavance ".
						 " WHERE codemp='".$ls_codemp."' ".
						 " AND coduniadm='".$as_codunidadm."' ".
						 " AND codestpro1='".$elipro1."' ".
						 " AND codestpro2='".$elipro2."' ".
						 " AND codestpro3='".$elipro3."' ".
						 " AND estcla='".$eliestcla."' ";
	   }
		$rs_data = $io_sql->select($ls_sql);
	    if ($row=$io_sql->fetch_row($rs_data))
		 {
		   $lb_valido=true;
		 }
	  	else
		 {
		   $lb_valido=false;
		 }
	  return $lb_valido;
	}
//----------------------------------------------------------------------------------------------------------------------------------
	function uf_eliminar_estructura_dt($as_codunidadm,$ls_estruc1,$ls_estruc2,$ls_estruc3,$ls_estruc4,$ls_estruc5,$ls_estcla,$li_estmodest)
	{
		global $io_sql,$ls_codemp;
		$lb_valido=true;
		if($li_estmodest=='2')
		{
			$ls_sql    = " DELETE FROM spg_dt_unidadadministrativa ".
						 " WHERE codemp='".$ls_codemp."' ".
						 " AND coduniadm='".$as_codunidadm."' ".
						 " AND codestpro1='".$ls_estruc1."' ".
						 " AND codestpro2='".$ls_estruc2."' ".
						 " AND codestpro3='".$ls_estruc3."' ".
						 " AND codestpro4='".$ls_estruc4."' ".
						 " AND codestpro5='".$ls_estruc5."' ".
						 " AND estcla='".$ls_estcla."' ";
 	   }
	   else
	   {
	   		$ls_sql    = " DELETE FROM spg_dt_unidadadministrativa ".
						 " WHERE codemp='".$ls_codemp."' ".
						 " AND coduniadm='".$as_codunidadm."' ".
						 " AND codestpro1='".$ls_estruc1."' ".
						 " AND codestpro2='".$ls_estruc2."' ".
						 " AND codestpro3='".$ls_estruc3."' ".
						 " AND estcla='".$ls_estcla."' ";
	   }
		$io_sql->begin_transaction();
		$rs_data = $io_sql->execute($ls_sql);
	    if($rs_data==false)
		{
			$lb_valido=false;
			$io_sql->rollback();
		}
		else
		{
			$lb_valido=true;
			$io_sql->commit();
		}
		return $lb_valido;
	}
//----------------------------------------------------------------------------------------------------------------------------------
?>