<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
require_once ('../../base/librerias/php/general/Json.php');
require_once ('../../modelo/servicio/sfp/sigesp_srv_sfp_empresa.php');

if ($_POST['ObjSon']) {
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->oper) {
    	case "leerempresa":
    		$servicioEmpresa = new ServicioEmpresa();
    		$resultado = $servicioEmpresa->buscarEmpresas();
    		$ObjSon    = generarJson($resultado);
    		echo $ObjSon;
    		unset($ObjSon);
    		unset($resultado);
    		unset($servicioEmpresa);
    		break;
    	
    	case 'grabarsesion':
			if($objetoJson->empresa!="" && $objetoJson->ano_presupuesto!="")
			{
				$servicioEmpresa = new ServicioEmpresa();
				$rs_data = $servicioEmpresa->buscarEmpresa($objetoJson->empresa);
				$_SESSION["codemp"]=$objetoJson->empresa;
				$_SESSION["ano_presupuesto"]=$objetoJson->ano_presupuesto;
				$_SESSION["nombre"]=$rs_data->fields["nombre"];
				$_SESSION["organoad"]=$rs_data->fields["nomorgads"];
				unset($rs_data);
				unset($servicioEmpresa);
				echo "1";
			}
			else
			{
				echo "0";
			}
			break;
    }
}
?>