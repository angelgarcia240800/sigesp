<?php
	session_start();
	require_once("../../class_folder/dao/sigesp_srh_c_evaluacion_eficiencia.php");
	require_once("../../../shared/class_folder/class_funciones.php");
	require_once("../../class_folder/utilidades/class_funciones_srh.php");

	$io_evaluacion_eficiencia= new sigesp_srh_c_evaluacion_eficiencia('../../../');
    $io_fun_srh=new class_funciones_srh('../../../');
    $io_funcion = new class_funciones();
	$ls_permisos = "";
	$la_seguridad = "";
	$la_permisos = "";
	$arrResultado = $io_fun_srh->uf_load_seguridad("SRH","sigesp_srh_p_evaluacion_eficiencia.php",$ls_permisos,$la_seguridad,$la_permisos);
	$ls_permisos = $arrResultado['as_permisos'];
	$la_seguridad = $arrResultado['aa_seguridad'];
	$la_permisos = $arrResultado['aa_permisos'];
	$ls_logusr=$_SESSION["la_logusr"];
    $ls_salida = "";




if (isset($_GET['valor']))
{
	    $evento=$_GET['valor'];
		if($evento=="createXML")
		{
			
			$ls_fecha1=$_REQUEST['txtfechades'];
			$ls_fecha2=$_REQUEST['txtfechahas'];
	        $ls_nroeval="%%";
	        $ls_tipo=$_REQUEST['txttipo'];
	        $ls_tipo_caja=$_REQUEST['hidtipo'];
		    header('Content-type:text/xml');
			print $io_evaluacion_eficiencia->uf_srh_buscar_evaluacion_eficiencia($ls_nroeval,$ls_fecha1,$ls_fecha2,$ls_tipo,$ls_tipo_caja);
		}
		
		elseif($evento=="buscar")
		{
			
			$ls_fecha1=$_REQUEST['txtfechades'];
			$ls_fecha2=$_REQUEST['txtfechahas'];
			$ls_nroeval="%".utf8_encode($_REQUEST['txtnroeval'])."%";
			$ls_tipo=$_REQUEST['txttipo'];
			$ls_tipo_caja=$_REQUEST['hidtipo'];
			header('Content-type:text/xml');
			print $io_evaluacion_eficiencia->uf_srh_buscar_evaluacion_eficiencia($ls_nroeval,$ls_fecha1,$ls_fecha2,$ls_tipo,$ls_tipo_caja);
		}
			
	
}



require_once("../../class_folder/utilidades/JSON.php");	
$io_json = new JSON();	


if (array_key_exists("operacion",$_GET))
{
  $ls_operacion = $_GET["operacion"];
}
else if (array_key_exists("operacion",$_POST))
{
  $ls_operacion = $_POST["operacion"];
}
else
{
 $ls_operacion = "";
}

if ($ls_operacion == "ue_guardar")
{  
  $objeto = str_replace('\"','"',$_POST["objeto"]);
  $io_obj = $io_json->decode(utf8_decode($objeto));
  $io_obj->fecha=$io_funcion->uf_convertirdatetobd($io_obj->fecha);
  $io_obj->fecini=$io_funcion->uf_convertirdatetobd($io_obj->fecini);
  $io_obj->fecfin=$io_funcion->uf_convertirdatetobd($io_obj->fecfin);
  $valido= $io_evaluacion_eficiencia-> uf_srh_guardarevaluacion_eficiencia ($io_obj,$_POST["insmod"], $la_seguridad);
  if ($valido) {
    if ($_POST["insmod"]=='modificar')
	 {$ls_salida = 'La Evaluación de Eficiencia fue Actualizada';	}
	else { $ls_salida = 'La Evaluación de Eficiencia fue Registrada';}
  }
  else {$ls_salida = 'Error al guardar la Evaluación de Eficiencia';}
 
}
elseif ($ls_operacion == "ue_eliminar")
{  
  $io_evaluacion_eficiencia->uf_srh_eliminarevaluacion_eficiencia($_GET["nroeval"], $la_seguridad);
  $ls_salida = 'La Evaluación de Eficiencia fue Eliminada';
}
elseif ($ls_operacion == "ue_nuevo_codigo")
{  
    $ls_salida = $io_evaluacion_eficiencia->uf_srh_getProximoCodigo();  

}
elseif ($ls_operacion == "consultar_rango_actuacion")
{  
    $ls_salida =$io_evaluacion_eficiencia->uf_srh_consultar_rango_actuacion ($_GET["codeval"], $_GET["total"]);

}

  echo utf8_encode($ls_salida);


?>
