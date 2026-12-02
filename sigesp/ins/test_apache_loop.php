<?php
session_start();
$_SESSION["la_logusr"] = "admin";
$_SESSION["la_empresa"]["codemp"] = "0001";
$_SESSION["la_empresa"]["formcont"] = "9-9-9-99-99-99-99-9999";
$_SESSION["ls_hostname"] = "localhost";
$_SESSION["ls_port"] = "5432";
$_SESSION["ls_database"] = "db_inecolara_2026";
$_SESSION["ls_login"] = "postgres";
$_SESSION["ls_password"] = "prueba";
$_SESSION["ls_gestor"] = "POSTGRES";
$_SESSION["sigesp_sitioweb"] = "sigesp";

ini_set('display_errors', 1);
error_reporting(E_ALL);

chdir('/var/www/html/sigesp/ins/');
require_once("class_folder/sigesp_ins_c_reprocesar_scg.php");

$obj = new sigesp_ins_c_reprocesar_scg();
$aa_seguridad = array(
	"empresa" => "0001",
	"sistema" => "INS",
	"ventanas" => "sigesp_ins_p_contabilidad.php",
	"logusr" => "admin"
);

echo "Starting saldos...\n";
$start = microtime(true);
$obj->uf_reprocesar_saldos("0001", $aa_seguridad);
echo "Saldos took: " . (microtime(true) - $start) . "\n";

echo "Starting niveles...\n";
$start = microtime(true);
$obj->uf_reprocesar_niveles("0001", $aa_seguridad);
echo "Niveles took: " . (microtime(true) - $start) . "\n";

echo "Starting plan...\n";
$start = microtime(true);
$obj->uf_reprocesar_plancuenta("0001", $aa_seguridad);
echo "Plan took: " . (microtime(true) - $start) . "\n";

echo "Done!\n";
?>
