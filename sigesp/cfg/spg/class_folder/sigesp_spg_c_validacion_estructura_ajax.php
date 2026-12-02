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
					uf_print_estructuras_presupuestarias();
				break;				
			}
		break;
		
		case "AGREGARESTPRO":
			uf_print_estructuras($li_totrowestpro,$li_estmodest);
		break;	
		case "BUSCARDETALLE":
			//uf_print_estructuras_detalles($li_estmodest);
			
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
		$ls_nivvalest=$_SESSION["la_empresa"]["nivvalest"];
		$ls_estmodest=$_SESSION["la_empresa"]["estmodest"];
		$ls_loncodestpro1=$_SESSION["la_empresa"]["loncodestpro1"];
		$li_longestpro1= (25-$ls_loncodestpro1);
		$ls_loncodestpro2=$_SESSION["la_empresa"]["loncodestpro2"];
		$li_longestpro2= (25-$ls_loncodestpro2);
		$ls_loncodestpro3=$_SESSION["la_empresa"]["loncodestpro3"];
		$li_longestpro3= (25-$ls_loncodestpro3);
		$ls_loncodestpro4=$_SESSION["la_empresa"]["loncodestpro4"];
		$li_longestpro4= (25-$ls_loncodestpro4);
		$ls_loncodestpro5=$_SESSION["la_empresa"]["loncodestpro5"];
		$li_longestpro5= (25-$ls_loncodestpro5);
		require_once("sigesp_spg_c_validacion_estructuras.php");
		$io_validacion=new sigesp_spg_c_validacion_estructuras("../../../");
		global $io_grid, $io_funciones_configuracion,$io_msg,$io_sql;
		global $ls_nomestpro1 , $ls_nomestpro2, $ls_nomestpro3 , $ls_nomestpro4 ,$ls_nomestpro5;
		$ls_valcodestpro1=$io_funciones_configuracion->uf_obtenervalor("valestpro1","");
		$ls_valcodestpro2=$io_funciones_configuracion->uf_obtenervalor("valestpro2","");
		$ls_valcodestpro3=$io_funciones_configuracion->uf_obtenervalor("valestpro3","");
		$ls_valcodestpro4=$io_funciones_configuracion->uf_obtenervalor("valestpro4","");
		$ls_valcodestpro5=$io_funciones_configuracion->uf_obtenervalor("valestpro5","");
		$ls_valestcla=$io_funciones_configuracion->uf_obtenervalor("valestcla","");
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
			if ($li_estmodest=='2')
			{
				if (($ls_eliminar1!="")&&($ls_eliminar2!="")&&($ls_eliminar3!=""))
				{
				//	uf_eliminar_estructura_dt($ls_codunidadm,$ls_eliminar1,$ls_eliminar2,$ls_eliminar3,$ls_eliminar4,$ls_eliminar5,$ls_eliestcla,$li_estmodest);	
				}
			}
		//Fin Eliminar
		// Recorrido de todos las Estructuras del Grid
		if($ls_valcodestpro1!="")
		{
			$ai_total=$ai_total-1;
		}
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
			$ls_oculestpro1=str_pad($io_funciones_configuracion->uf_obtenervalor("elipro1".$li_fila,""),25,"0", STR_PAD_LEFT);
			$ls_oculestpro2=str_pad($io_funciones_configuracion->uf_obtenervalor("elipro2".$li_fila,""),25,"0", STR_PAD_LEFT);
			$ls_oculestpro3=str_pad($io_funciones_configuracion->uf_obtenervalor("elipro3".$li_fila,""),25,"0", STR_PAD_LEFT);
			$ls_oculestpro4=str_pad($io_funciones_configuracion->uf_obtenervalor("elipro4".$li_fila,""),25,"0", STR_PAD_LEFT);
			$ls_oculestpro5=str_pad($io_funciones_configuracion->uf_obtenervalor("elipro5".$li_fila,""),25,"0", STR_PAD_LEFT);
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
				if($ls_valcodestpro1!="")
				{
					$lo_object[$li_fila][$j]="<a href=javascript:ue_delete_estructura('".$li_fila."');><img src=../../shared/imagebank/tools15/eliminar.gif title=Eliminar width=15 height=10 border=0></a>";
				}
				else
				{
					$lo_object[$li_fila][$j]="";
				}
			}
			else
			{
				$j++;
				$lo_object[$li_fila][$j]="<a href=javascript:ue_delete_estructura('".$li_fila."');><img src=../../shared/imagebank/tools15/eliminar.gif title=Eliminar width=15 height=10 border=0></a>";
			}
		}
		if($ls_valcodestpro1!="")
		{
			$li_fila=$li_fila-1;
			$rs_data=$io_validacion->uf_load_estructuras_nivel($ls_valcodestpro1,$ls_valcodestpro2,$ls_valcodestpro3,$ls_valcodestpro4,$ls_valcodestpro5,$ls_valestcla);
			while($row=$io_sql->fetch_row($rs_data))	  
			{
				$li_fila=$li_fila+1;
				$ls_codestpro1=trim($row["codestpro1"]);
				$ls_codestpro2=trim($row["codestpro2"]);
				$ls_codestpro3=trim($row["codestpro3"]);
				$ls_codestpro4=trim($row["codestpro4"]);
				$ls_codestpro5=trim($row["codestpro5"]);
				$ls_estcla=trim($row["estcla"]);
				$ls_denestpro3=trim($row["denestpro3"]);
				$ls_denestpro5=trim($row["denestpro5"]);
				$ls_relacion="";
				$ls_tipo="";
				$ls_central="";
				$ls_codpro1=substr($ls_codestpro1,$li_longestpro1,$ls_loncodestpro1);
				$ls_codpro2=substr($ls_codestpro2,$li_longestpro2,$ls_loncodestpro2);
				$ls_codpro3=substr($ls_codestpro3,$li_longestpro3,$ls_loncodestpro3);
				$ls_codpro4=substr($ls_codestpro4,$li_longestpro4,$ls_loncodestpro4);
				$ls_codpro5=substr($ls_codestpro5,$li_longestpro5,$ls_loncodestpro5);
	
				if($ls_estcla=='P')
				{$ls_tipo='PROYECTO';}
				else
				{$ls_tipo='ACCION';}
				
				$lo_object[$li_fila][1]="<input type=text name=txtcodestpro1".$li_fila."    id=txtcodestpro1".$li_fila." class=sin-borde style=text-align:center size=20 value='".$ls_codpro1."'    readonly>".
										" <input type=hidden name=relacion".$li_fila."  value='".$ls_relacion."'> ".
										" <input type=hidden name=elipro1".$li_fila."  value='".$ls_codestpro1."'> ";
				$lo_object[$li_fila][2]="<input type=text name=txtcodestpro2".$li_fila."    id=txtcodestpro2".$li_fila." class=sin-borde style=text-align:center size=20 value='".$ls_codpro2."'    readonly>".
										" <input type=hidden name=elipro2".$li_fila."  value='".$ls_codestpro2."'> ";
				$lo_object[$li_fila][3]="<input type=text name=txtcodestpro3".$li_fila."    id=txtcodestpro3".$li_fila." class=sin-borde style=text-align:center size=20 value='".$ls_codpro3."'    readonly>".
										" <input type=hidden name=elipro3".$li_fila."  value='".$ls_codestpro3."'> ";
				if($ls_estmodest=='2')
				{
					$lo_object[$li_fila][4]="<input type=text name=txtcodestpro4".$li_fila."    id=txtcodestpro4".$li_fila." class=sin-borde style=text-align:center size=20 value='".$ls_codpro4."'    readonly>".
											" <input type=hidden name=elipro4".$li_fila."  value='".$ls_codestpro4."'> ";
					$lo_object[$li_fila][5]="<input type=text name=txtcodestpro5".$li_fila."    id=txtcodestpro5".$li_fila." class=sin-borde style=text-align:center size=20 value='".$ls_codpro5."'    readonly>".
											" <input type=hidden name=elipro5".$li_fila."  value='".$ls_codestpro4."'> ";
					$lo_object[$li_fila][6]="<input type=text name=txtdenominacion".$li_fila."    class=sin-borde style=text-align:left   size=20 value='".$ls_denestpro5."'    readonly>";
					$lo_object[$li_fila][7]="<input type=text name=txttipo".$li_fila."    class=sin-borde style=text-align:left   size=20 value='".$ls_tipo."'    readonly>" .
											" <input type=hidden name=txtestcla".$li_fila."  value='".$ls_estcla."'> ".
											" <input type=hidden name=txtcentral".$li_fila."  value='".$ls_central."'> ";
					$lo_object[$li_fila][8]="<a href=javascript:ue_delete_estructura('".$li_fila."');><img src=../../shared/imagebank/tools15/eliminar.gif title=Eliminar width=15 height=10 border=0></a>";
				}
				else
				{
					$lo_object[$li_fila][4]="<input type=text name=txtdenominacion".$li_fila."    class=sin-borde style=text-align:left   size=20 value='".$ls_denestpro3."'    readonly>" ;
					$lo_object[$li_fila][5]="<input type=text name=txttipo".$li_fila."    class=sin-borde style=text-align:left   size=20 value='".$ls_tipo."'    readonly>" .
											" <input type=hidden name=txtcentral".$li_fila."  id=txtcentral".$li_fila." value='".$ls_central."'> ".
											" <input type=hidden name=txtestcla".$li_fila."  value='".$ls_estcla."'> ";
					$lo_object[$li_fila][6]="<a href=javascript:ue_delete_estructura('".$li_fila."');><img src=../../shared/imagebank/tools15/eliminar.gif title=Eliminar width=15 height=10 border=0></a>";
				}
			$ai_total=$li_fila;
			}
			$li_fila=$li_fila+1;
			$lo_object[$li_fila][1]="<input type=text name=txtcodestpro1".$li_fila."    id=txtcodestpro1".$li_fila." class=sin-borde style=text-align:center size=20 value=''    readonly>".
									" <input type=hidden name=relacion".$li_fila."  value=''> ".
									" <input type=hidden name=elipro1".$li_fila."  value=''> ";
			$lo_object[$li_fila][2]="<input type=text name=txtcodestpro2".$li_fila."    id=txtcodestpro2".$li_fila." class=sin-borde style=text-align:center size=20 value=''    readonly>".
									" <input type=hidden name=elipro2".$li_fila."  value=''> ";
			$lo_object[$li_fila][3]="<input type=text name=txtcodestpro3".$li_fila."    id=txtcodestpro3".$li_fila." class=sin-borde style=text-align:center size=20 value=''    readonly>".
									" <input type=hidden name=elipro3".$li_fila."  value=''> ";
			if($ls_estmodest=='2')
			{
				$lo_object[$li_fila][4]="<input type=text name=txtcodestpro4".$li_fila."    id=txtcodestpro4".$li_fila." class=sin-borde style=text-align:center size=20 value=''    readonly>".
										" <input type=hidden name=elipro4".$li_fila."  value=''> ";
				$lo_object[$li_fila][5]="<input type=text name=txtcodestpro5".$li_fila."    id=txtcodestpro5".$li_fila." class=sin-borde style=text-align:center size=20 value=''    readonly>".
										" <input type=hidden name=elipro5".$li_fila."  value=''> ";
				$lo_object[$li_fila][6]="<input type=text name=txtdenominacion".$li_fila."    class=sin-borde style=text-align:left   size=20 value=''    readonly>";
				$lo_object[$li_fila][7]="<input type=text name=txttipo".$li_fila."    class=sin-borde style=text-align:left   size=20 value=''    readonly>" .
										" <input type=hidden name=txtestcla".$li_fila."  value=''> ".
										" <input type=hidden name=txtcentral".$li_fila."  value=''> ";
				$lo_object[$li_fila][8]="";
			}
			else
			{
				$lo_object[$li_fila][4]="<input type=text name=txtdenominacion".$li_fila."    class=sin-borde style=text-align:left   size=20 value=''    readonly>" ;
				$lo_object[$li_fila][5]="<input type=text name=txttipo".$li_fila."    class=sin-borde style=text-align:left   size=20 value=''    readonly>" .
										" <input type=hidden name=txtcentral".$li_fila."  id=txtcentral".$li_fila." value=''> ".
										" <input type=hidden name=txtestcla".$li_fila."  value=''> ";
				$lo_object[$li_fila][6]="";
			}
			if($ls_valcodestpro1!="")
			{
				$ai_total=$li_fila;
			}
		}
		if($ls_estceniva==1)
		{
			print "<p>&nbsp;</p>";
			print "  <table width='595' border='0' align='center' cellpadding='0' cellspacing='0'>";
			print "    <tr>";
			print " 	  <td height='22' align='left'><a href='javascript:catalogo_estpro();'><img src='../../shared/imagebank/tools/nuevo.gif' title='Agregar Presupuestaria' width='20' height='20' border='0'>Agregar Estructura Presupuestaria</a></td>";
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
	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_print_estructuras_presupuestarias()
	{	
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//	     Function: uf_print_estructuras_presupuestarias
		//		   Access: private
		//	    Arguments: 
		//	  Description: Método que busca las recepciones de documento asociadas y las imprime
		//	   Creado Por: Ing. Yesenia Moreno/ Ing. Luis Lang
		// Fecha Creación: 29/04/2007								Fecha Última Modificación : 
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		global $io_grid,$io_sql;
		$ls_loncodestpro1=$_SESSION["la_empresa"]["loncodestpro1"];
		$li_longestpro1= (25-$ls_loncodestpro1);
		$ls_loncodestpro2=$_SESSION["la_empresa"]["loncodestpro2"];
		$li_longestpro2= (25-$ls_loncodestpro2);
		$ls_loncodestpro3=$_SESSION["la_empresa"]["loncodestpro3"];
		$li_longestpro3= (25-$ls_loncodestpro3);
		$ls_loncodestpro4=$_SESSION["la_empresa"]["loncodestpro4"];
		$li_longestpro4= (25-$ls_loncodestpro4);
		$ls_loncodestpro5=$_SESSION["la_empresa"]["loncodestpro5"];
		$li_longestpro5= (25-$ls_loncodestpro5);
		$ls_nomestpro1         = $_SESSION["la_empresa"]["nomestpro1"];
		$ls_nomestpro2         = $_SESSION["la_empresa"]["nomestpro2"];
		$ls_nomestpro3         = $_SESSION["la_empresa"]["nomestpro3"];
		$ls_nomestpro4         = $_SESSION["la_empresa"]["nomestpro4"];
		$ls_nomestpro5         = $_SESSION["la_empresa"]["nomestpro5"];
		$ls_estmodest         = $_SESSION["la_empresa"]["estmodest"];
		// Titulos del Grid de Estructuras
		$lo_title[1]=$ls_nomestpro1;
		$lo_title[2]=$ls_nomestpro2;
		$lo_title[3]=$ls_nomestpro3;
		if($ls_estmodest=='2')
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
		require_once("sigesp_spg_c_validacion_estructuras.php");
		$io_validacion=new sigesp_spg_c_validacion_estructuras("../../../");
		$rs_data = $io_validacion->uf_load_estructuras();
		$li_fila=0;
		while($row=$io_sql->fetch_row($rs_data))	  
		{
			$li_fila=$li_fila+1;
			$ls_codestpro1=trim($row["codestpro1"]);
			$ls_codestpro2=trim($row["codestpro2"]);
			$ls_codestpro3=trim($row["codestpro3"]);
			$ls_codestpro4=trim($row["codestpro4"]);
			$ls_codestpro5=trim($row["codestpro5"]);
			$ls_estcla=trim($row["estcla"]);
			$ls_denestpro3=trim($row["denestpro3"]);
			$ls_denestpro5=trim($row["denestpro5"]);
			$ls_relacion="";
			$ls_tipo="";
			$ls_central="";
			$ls_codpro1=substr($ls_codestpro1,$li_longestpro1,$ls_loncodestpro1);
			$ls_codpro2=substr($ls_codestpro2,$li_longestpro2,$ls_loncodestpro2);
			$ls_codpro3=substr($ls_codestpro3,$li_longestpro3,$ls_loncodestpro3);
			$ls_codpro4=substr($ls_codestpro4,$li_longestpro4,$ls_loncodestpro4);
			$ls_codpro5=substr($ls_codestpro5,$li_longestpro5,$ls_loncodestpro5);

			if($ls_estcla=='P')
			{$ls_tipo='PROYECTO';}
			else
			{$ls_tipo='ACCION';}
			
			$lo_object[$li_fila][1]="<input type=text name=txtcodestpro1".$li_fila."    id=txtcodestpro1".$li_fila." class=sin-borde style=text-align:center size=20 value='".$ls_codpro1."'    readonly>".
									" <input type=hidden name=relacion".$li_fila."  value='".$ls_relacion."'> ".
									" <input type=hidden name=elipro1".$li_fila."  value='".$ls_codestpro1."'> ";
			$lo_object[$li_fila][2]="<input type=text name=txtcodestpro2".$li_fila."    id=txtcodestpro2".$li_fila." class=sin-borde style=text-align:center size=20 value='".$ls_codpro2."'    readonly>".
									" <input type=hidden name=elipro2".$li_fila."  value='".$ls_codestpro2."'> ";
			$lo_object[$li_fila][3]="<input type=text name=txtcodestpro3".$li_fila."    id=txtcodestpro3".$li_fila." class=sin-borde style=text-align:center size=20 value='".$ls_codpro3."'    readonly>".
									" <input type=hidden name=elipro3".$li_fila."  value='".$ls_codestpro3."'> ";
			if($ls_estmodest=='2')
			{
				$lo_object[$li_fila][4]="<input type=text name=txtcodestpro4".$li_fila."    id=txtcodestpro4".$li_fila." class=sin-borde style=text-align:center size=20 value='".$ls_codpro4."'    readonly>".
										" <input type=hidden name=elipro4".$li_fila."  value='".$ls_codestpro4."'> ";
				$lo_object[$li_fila][5]="<input type=text name=txtcodestpro5".$li_fila."    id=txtcodestpro5".$li_fila." class=sin-borde style=text-align:center size=20 value='".$ls_codpro5."'    readonly>".
										" <input type=hidden name=elipro5".$li_fila."  value='".$ls_codestpro4."'> ";
				$lo_object[$li_fila][6]="<input type=text name=txtdenominacion".$li_fila."    class=sin-borde style=text-align:left   size=20 value='".$ls_denestpro5."'    readonly>";
				$lo_object[$li_fila][7]="<input type=text name=txttipo".$li_fila."    class=sin-borde style=text-align:left   size=20 value='".$ls_tipo."'    readonly>" .
										" <input type=hidden name=txtestcla".$li_fila."  value='".$ls_estcla."'> ".
										" <input type=hidden name=txtcentral".$li_fila."  value='".$ls_central."'> ";
				$lo_object[$li_fila][8]="<a href=javascript:ue_delete_estructura('".$li_fila."');><img src=../../shared/imagebank/tools15/eliminar.gif title=Eliminar width=15 height=10 border=0></a>";
			}
			else
			{
				$lo_object[$li_fila][4]="<input type=text name=txtdenominacion".$li_fila."    class=sin-borde style=text-align:left   size=20 value='".$ls_denestpro3."'    readonly>" ;
				$lo_object[$li_fila][5]="<input type=text name=txttipo".$li_fila."    class=sin-borde style=text-align:left   size=20 value='".$ls_tipo."'    readonly>" .
										" <input type=hidden name=txtcentral".$li_fila."  id=txtcentral".$li_fila." value='".$ls_central."'> ".
										" <input type=hidden name=txtestcla".$li_fila."  value='".$ls_estcla."'> ";
				$lo_object[$li_fila][6]="<a href=javascript:ue_delete_estructura('".$li_fila."');><img src=../../shared/imagebank/tools15/eliminar.gif title=Eliminar width=15 height=10 border=0></a>";
			}
		}
		$li_fila=$li_fila+1;
		$lo_object[$li_fila][1]="<input type=text name=txtcodestpro1".$li_fila."    id=txtcodestpro1".$li_fila." class=sin-borde style=text-align:center size=20 value=''    readonly>".
								" <input type=hidden name=relacion".$li_fila."  value=''> ".
								" <input type=hidden name=elipro1".$li_fila."  value=''> ";
		$lo_object[$li_fila][2]="<input type=text name=txtcodestpro2".$li_fila."    id=txtcodestpro2".$li_fila." class=sin-borde style=text-align:center size=20 value=''    readonly>".
								" <input type=hidden name=elipro2".$li_fila."  value=''> ";
		$lo_object[$li_fila][3]="<input type=text name=txtcodestpro3".$li_fila."    id=txtcodestpro3".$li_fila." class=sin-borde style=text-align:center size=20 value=''    readonly>".
								" <input type=hidden name=elipro3".$li_fila."  value=''> ";
		if($ls_estmodest=='2')
		{
			$lo_object[$li_fila][4]="<input type=text name=txtcodestpro4".$li_fila."    id=txtcodestpro4".$li_fila." class=sin-borde style=text-align:center size=20 value=''    readonly>".
									" <input type=hidden name=elipro4".$li_fila."  value=''> ";
			$lo_object[$li_fila][5]="<input type=text name=txtcodestpro5".$li_fila."    id=txtcodestpro5".$li_fila." class=sin-borde style=text-align:center size=20 value=''    readonly>".
									" <input type=hidden name=elipro5".$li_fila."  value=''> ";
			$lo_object[$li_fila][6]="<input type=text name=txtdenominacion".$li_fila."    class=sin-borde style=text-align:left   size=20 value=''    readonly>";
			$lo_object[$li_fila][7]="<input type=text name=txttipo".$li_fila."    class=sin-borde style=text-align:left   size=20 value=''    readonly>" .
									" <input type=hidden name=txtestcla".$li_fila."  value=''> ".
									" <input type=hidden name=txtcentral".$li_fila."  value=''> ";
			$lo_object[$li_fila][8]="";
		}
		else
		{
			$lo_object[$li_fila][4]="<input type=text name=txtdenominacion".$li_fila."    class=sin-borde style=text-align:left   size=20 value=''    readonly>" ;
			$lo_object[$li_fila][5]="<input type=text name=txttipo".$li_fila."    class=sin-borde style=text-align:left   size=20 value=''    readonly>" .
									" <input type=hidden name=txtcentral".$li_fila."  id=txtcentral".$li_fila." value=''> ".
									" <input type=hidden name=txtestcla".$li_fila."  value=''> ";
			$lo_object[$li_fila][6]="";
		}
		print "<p>&nbsp;</p>";
		print "  <table width='720' border='0' align='right' cellpadding='0' cellspacing='0' class='celdas-blancas'>";
		print "    <tr>";
		print " 	  <td height='22' align='left'><a href='javascript:catalogo_estpro();'><img src='../../shared/imagebank/tools/nuevo.gif' title='Agregar Presupuestaria' width='20' height='20' border='0'>Agregar Estructura Presupuestaria</a></td>";
		print "    </tr>";
		print "  </table>";
		print "<p>&nbsp;</p>";
		$io_grid->makegrid($li_fila,$lo_title,$lo_object,720,"Estructuras","gridestructuras");
	}// end function uf_print_creditos
	//-----------------------------------------------------------------------------------------------------------------------------------
?>