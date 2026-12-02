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

require_once("sigesp_ins_p_contabilidad.php");
?>
