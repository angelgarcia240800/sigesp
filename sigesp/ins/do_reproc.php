<?php
session_start();
ini_set('display_errors', 1);
error_reporting(E_ALL);

$_SESSION["ls_hostname"] = "localhost";
$_SESSION["ls_port"] = "5432";
$_SESSION["ls_database"] = "db_junreca_2025_backup_3";
$_SESSION["ls_login"] = "postgres";
$_SESSION["ls_password"] = "prueba";
$_SESSION["ls_gestor"] = "POSTGRES";
$_SESSION["la_empresa"]["codemp"] = "0001";
$_SESSION["sigesp_sitioweb"] = "sigesp";

// From /var/www/html/sigesp/ins/
require_once("class_folder/sigesp_ins_c_reprocesar_spg.php");
require_once("class_folder/sigesp_ins_c_reprocesar_spi.php");
require_once("class_folder/sigesp_ins_c_reprocesar_scg.php");

$ls_codemp = "0001";
$aa_seguridad = array("empresa"=>"0001","sistema"=>"INS","logusr"=>"admin","ventanas"=>"");

echo "Reprocesando SPI...\n";
$obj_spi = new sigesp_ins_c_reprocesar_spi();
$obj_spi->sigesp_ins_c_reprocesar_spi();
$obj_spi->uf_reprocesar_saldos($ls_codemp, $aa_seguridad);
if ($obj_spi->is_msg_error) { echo "Error SPI: " . $obj_spi->is_msg_error . "\n"; } else { echo "SPI completado.\n"; }

echo "Reprocesando SPG...\n";
$obj_spg = new sigesp_ins_c_reprocesar_spg();
$obj_spg->sigesp_ins_c_reprocesar_spg();
$obj_spg->uf_reprocesar_saldos($ls_codemp, 0, "", "", $aa_seguridad);
if ($obj_spg->is_msg_error) { echo "Error SPG: " . $obj_spg->is_msg_error . "\n"; } else { echo "SPG completado.\n"; }

echo "Reprocesando SCG...\n";
$obj_scg = new sigesp_ins_c_reprocesar_scg();
$obj_scg->sigesp_ins_c_reprocesar_scg();
$obj_scg->uf_reprocesar_saldos($ls_codemp, $aa_seguridad);
if ($obj_scg->is_msg_error) { echo "Error SCG: " . $obj_scg->is_msg_error . "\n"; } else { echo "SCG completado.\n"; }

echo "Proceso finalizado.";
?>
