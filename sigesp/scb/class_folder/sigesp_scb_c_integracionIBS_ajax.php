<?php
	session_start();
	require_once ('sigesp_scb_c_integracionIBS.php');
	$io_integracionIBS = new sigesp_scb_c_integracionIBS();
	$ls_proceso = $_POST['proceso']; 
	switch($ls_proceso) {
		case "BUSGER":
			$ls_numche = $_POST['numche'];
			$coderr = $io_integracionIBS->validarNumeroChequeIBS($ls_numche);
			echo $io_integracionIBS->mensajeError($coderr);
			unset($io_integracionIBS);
			break;
	}
?>