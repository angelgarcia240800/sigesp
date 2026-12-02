<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_conf_voucher.php");
require_once ($dirctrscb."/modelo/servicio/cfg/sigesp_srv_cfg_planctainstitucional.php");


if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{
		case "combobanco":
    		$servicioBancos = new servicioBanco();
    		$resultado = $servicioBancos->buscarSudeBancos($datosempresa['codemp']);

			$ObjSon    = generarJson($resultado);
			echo $ObjSon;
			unset($servicioBancos);
    		break;
		
		case "buscar_medidas":
    		$servicioBancos = new servicioBanco();
    		$resultado = $servicioBancos->buscarMedidas($datosempresa['codemp'], $objetoJson->numero);
			
			$ObjSon    = generarJson($resultado);
    		echo $ObjSon;
    		unset($servicioBancos);
    	break;
		
		case 'guardar_medidas':
    		$servicioBancos = new servicioBanco();
			$arrevento ['codemp']  = $datosempresa["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codmenu'] = $objetoJson->codmenu;
			$arrevento ['codsis']  = "SCB";
    		$arrevento ['evento']  = "UPDATE";
    		$arrevento ['nomfisico'] = "sigesp_vis_scb_conf_voucher.html";
    		$arrevento ['desevetra'] = "Modifico las medidias de la configuracion del formato de cheque voucher, asociado a la empresa ".$datosempresa["codemp"];
    		$resultado = $servicioBancos->guardarMedidas($datosempresa['codemp'], $objetoJson, $arrevento);
    		if ($resultado) 
			{
    			echo "1";
    		}
    		else
			{
    			echo "0";
    		}
    		unset($servicioBancos);
    	break;
     }
       
}