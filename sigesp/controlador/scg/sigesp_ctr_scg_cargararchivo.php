<?php
session_start();
$_SESSION['session_activa'] = time();	
if (isset($_FILES['archivo']))
{
	if ($_FILES['archivo']['error'] == UPLOAD_ERR_OK)
	{
		$dirctrscg = "";
		$dirctrscg = dirname(__FILE__);
		$dirctrscg = str_replace("\\","/",$dirctrscg); 
		$dirctrscg = str_replace("/controlador/scg","",$dirctrscg);

		$archivo = $_FILES['archivo']['name']; 
		$tipo=$_FILES["archivo"]["type"]; 
        move_uploaded_file($_FILES['archivo']['tmp_name'], $dirctrscg.'/vista/scg/txt/'.$_SESSION['la_logusr'].'.txt');
    }
}
?>