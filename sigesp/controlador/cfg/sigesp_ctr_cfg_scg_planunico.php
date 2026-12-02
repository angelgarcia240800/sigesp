<?php
session_start();
require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');

$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida))
{
	$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
	require_once($dirsrv.'/base/librerias/php/general/Json.php');
	require_once($dirsrv.'/modelo/servicio/sss/sigesp_srv_sss_evento.php');
	require_once($dirsrv.'/modelo/servicio/cfg/sigesp_srv_cfg_scg_planunico.php');
	$_SESSION['session_activa'] = time();
		
	if ($_POST['ObjSon'])
	{
		$submit = str_replace("\\","",$_POST['ObjSon']);
		$json = new Services_JSON;	
		$ArJson = $json->decode($submit);
		$planUnicoRec  = new servicioPlanUnico();
		$servicioEvento = new ServicioEvento();
			
		switch ($ArJson->oper)
		{
			case 'incluir':
				$mensaje="Inserto la cuenta con codigo ".$ArJson->sc_cuenta." en el plan unico de recursos y egresos";	
				$tipoevento=true;
				if($planUnicoRec->guardarCuentaRecursos($ArJson))
				{
					echo '|1';
				}
				else
				{
					echo '|0';
					$mensaje="Error al insertar la cuenta con codigo ".$ArJson->sc_cuenta." en el plan unico de recursos y egresos";	
					$tipoevento=false;
				}
				$servicioEvento->evento="INSERTAR";
				$servicioEvento->codmenu=$ArJson->codmenu;
				$servicioEvento->codusu=$_SESSION["la_logusr"];
				$servicioEvento->codemp=$_SESSION["la_empresa"]["codemp"];
				$servicioEvento->codsis="CFG";
				$servicioEvento->nomfisico="sigesp_vis_cfg_scg_planunico.php";
				$servicioEvento->desevetra=$mensaje;	
				$servicioEvento->tipoevento=$tipoevento;
				$servicioEvento->incluirEvento();
				break;
			
			case 'catalogo':
				$data = $planUnicoRec->buscarCuentaRecursosEgresos($ArJson->codcue, $ArJson->dencue);	
				echo generarJson($data);
				unset($data);	
				break;   
				
			case 'actualizar':
				$mensaje="Actualizo la cuenta con codigo ".$ArJson->sc_cuenta." en el plan unico de recursos y egresos";	
				$tipoevento=true;
				if($planUnicoRec->modificarCuentaRecursos($ArJson, $arreve))
				{
					echo '|1';
				}
				else
				{
					echo '|0';
					$mensaje="Error al actualizar la cuenta con codigo ".$ArJson->sc_cuenta." en el plan unico de recursos y egresos";	
					$tipoevento=false;
				}
				$servicioEvento->evento="MODIFICAR";
				$servicioEvento->codmenu=$ArJson->codmenu;
				$servicioEvento->codusu=$_SESSION["la_logusr"];
				$servicioEvento->codemp=$_SESSION["la_empresa"]["codemp"];
				$servicioEvento->codsis="CFG";
				$servicioEvento->nomfisico="sigesp_vis_cfg_scg_planunico.php";
				$servicioEvento->desevetra=$mensaje;	
				$servicioEvento->tipoevento=$tipoevento;
				$servicioEvento->incluirEvento();
				break;
				
			case 'eliminar':
				$resultado=$planUnicoRec->eliminarCuentaRecursos($_SESSION["la_empresa"]["codemp"], $ArJson);
				if($resultado!='0')
				{
					$mensaje="Elimino la cuenta con codigo ".$ArJson->sc_cuenta." en el plan unico de recursos y egresos";	
					$tipoevento=true;
				}
				else
				{
					$mensaje="Error al eliminar la cuenta con codigo ".$ArJson->sc_cuenta." en el plan unico de recursos y egresos";	
					$tipoevento=false;				
				}
				echo '|'.$resultado;
				$servicioEvento->evento="ELIMINAR";
				$servicioEvento->codmenu=$ArJson->codmenu;
				$servicioEvento->codusu=$_SESSION["la_logusr"];
				$servicioEvento->codemp=$_SESSION["la_empresa"]["codemp"];
				$servicioEvento->codsis="CFG";
				$servicioEvento->nomfisico="sigesp_vis_cfg_scg_planunico.php";
				$servicioEvento->desevetra=$mensaje;	
				$servicioEvento->tipoevento=$tipoevento;
				$servicioEvento->incluirEvento();
				break;
				
			case 'buscarcadena':
				$data = $planUnicoRec->LeerPorCadena($GLOBALS["criterio"],$GLOBALS["cadena"]);
				echo generarJson($data);
				unset($data);
				break;
	
			case 'catalogorecursos':
				$data = $planUnicoRec->buscarCuentaDigitoEstatus($_SESSION["la_empresa"]["ingreso_p"],'');
				echo generarJson($data);
				unset($data);
				break;
				
			case 'catalogogastos':
				$data = $planUnicoRec->buscarCuentaPlaunicore($_SESSION["la_empresa"]["gasto_p"],$ArJson->codcue,$ArJson->dencue,'C');
				echo generarJson($data);
				unset($data);
				break;
		}
		unset($ArJson);
		unset($planUnicoRec);
	}
}
?>