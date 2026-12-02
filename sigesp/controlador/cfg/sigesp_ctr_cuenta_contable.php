<?php
require_once('../../modelo/cfg/dao/sigesp_mod_dao_cuenta_contable.php');
require_once('../../base/librerias/php/general/Json.php');

if ($_POST['ObjSon']) 	
{
	$submit = str_replace("\\","",$_POST['ObjSon']);
	$json = new Services_JSON;
	$ArJson = $json->decode($submit);
	$cuentacontable = new cuentacontableDao();

	switch ($evento)
	{
		case 'catalogo':
			$Datos = $cuentacontable->buscar();
			$ObjSon = generarJson($Datos);
			echo $ObjSon;	
			break;
	}
}
?>