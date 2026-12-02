<?php
session_start(); 
$datosempresa=$_SESSION["la_empresa"];
require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida))
{
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once($dirsrv.'/base/librerias/php/general/Json.php');
	require_once($dirsrv.'/modelo/servicio/sss/sigesp_srv_sss_evento.php');
	require_once('sigesp_ctr_cfg_servicio.php');
	$_SESSION['session_activa'] = time();
	if ($_POST['ObjSon'])
	{
		$submit = str_replace("\\", "", $_POST['ObjSon']);
		$json = new Services_JSON;
		$arrjson = $json->decode($submit);
		switch ($arrjson->operacion)
		{
			case 'incluir':
				$serviciocfg = new ServicioCfg();
				$resultado   = $serviciocfg->guardarColocacion($arrjson,$datosempresa["codemp"]);
				foreach ($resultado as $valresul => $valor)
				{
					echo"|".$valor;
				}
				unset($serviciocfg);
				break;
				
			case 'eliminar':
				$serviciocfg = new ServicioCfg();
				echo $serviciocfg->elimarColocacion($arrjson,$datosempresa["codemp"]);
				unset($serviciocfg);	
				break;
				
			case 'catalogo':
				$serviciocfg = new ServicioCfg();
				$dataColocacion  = $serviciocfg->buscarColocaciones($datosempresa["codemp"],$arrjson->ctaban,$arrjson->dencol,$arrjson->nomban);
				echo generarJson($dataColocacion);
				unset($serviciocfg);
				unset($dataColocacion);
				break;
				
			case 'buscardetalle':
				$serviciocfg = new ServicioCfg();
				$dataDetalle = $serviciocfg->buscarDetalleColocaciones($datosempresa["codemp"],$arrjson->codban,$arrjson->ctaban,$arrjson->numcol);
				echo generarJson($dataDetalle);
				unset($serviciocfg);
				unset($dataDetalle);
				break;
				
			case 'validarcodigo':
				$serviciocfg = new ServicioCfg();
				$resultado   = $serviciocfg->verificarColocacion($datosempresa["codemp"],$arrjson->codban,$arrjson->ctaban,$arrjson->numcol);
				if($resultado)
				{
					echo "|1";	
				}
				else
				{
					echo "|0";
				}
				unset($serviciocfg);
				break;	
		}
	}
}
?>