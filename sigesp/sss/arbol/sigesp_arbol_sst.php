<?php
$li_i=0;
$li_i++; // 001
$arbol["sistema"][$li_i]="SST";
$arbol["nivel"][$li_i]=0;
$arbol["nombre_logico"][$li_i]="Procesos";
$arbol["nombre_fisico"][$li_i]="";
$arbol["id"][$li_i]=$li_i;
$arbol["padre"][$li_i]="000";
$arbol["numero_hijos"][$li_i]=4;

$li_i++; // 002
$arbol["sistema"][$li_i]="SST";
$arbol["nivel"][$li_i]=0;
$arbol["nombre_logico"][$li_i]="Reportes";
$arbol["nombre_fisico"][$li_i]="";
$arbol["id"][$li_i]=$li_i;
$arbol["padre"][$li_i]="000";
$arbol["numero_hijos"][$li_i]=1;


$li_i++; // 003
$arbol["sistema"][$li_i]="SST";
$arbol["nivel"][$li_i]=1;
$arbol["nombre_logico"][$li_i]="Registro de Tramite";
$arbol["nombre_fisico"][$li_i]="sigesp_vis_sst_registrotramite.php";
$arbol["id"][$li_i]=$li_i;
$arbol["padre"][$li_i]="001";
$arbol["numero_hijos"][$li_i]=0;

$li_i++; // 004
$arbol["sistema"][$li_i]="SST";
$arbol["nivel"][$li_i]=1;
$arbol["nombre_logico"][$li_i]="Registro de Recepcion";
$arbol["nombre_fisico"][$li_i]="sigesp_vis_sst_recibirtramite.php";
$arbol["id"][$li_i]=$li_i;
$arbol["padre"][$li_i]="001";
$arbol["numero_hijos"][$li_i]=0;

$li_i++; // 005
$arbol["sistema"][$li_i]="SST";
$arbol["nivel"][$li_i]=1;
$arbol["nombre_logico"][$li_i]="Asignar Tramite";
$arbol["nombre_fisico"][$li_i]="sigesp_vis_sst_asignaciontramite.php";
$arbol["id"][$li_i]=$li_i;
$arbol["padre"][$li_i]="001";
$arbol["numero_hijos"][$li_i]=0;

$li_i++; // 006
$arbol["sistema"][$li_i]="SST";
$arbol["nivel"][$li_i]=1;
$arbol["nombre_logico"][$li_i]="Cerrar Tramite";
$arbol["nombre_fisico"][$li_i]="sigesp_vis_sst_gestionartramite.php";
$arbol["id"][$li_i]=$li_i;
$arbol["padre"][$li_i]="001";
$arbol["numero_hijos"][$li_i]=0;

$li_i++; // 007
$arbol["sistema"][$li_i]="SST";
$arbol["nivel"][$li_i]=1;
$arbol["nombre_logico"][$li_i]="Reversar Operacion";
$arbol["nombre_fisico"][$li_i]="sigesp_vis_sst_reversaroperacion.php";
$arbol["id"][$li_i]=$li_i;
$arbol["padre"][$li_i]="001";
$arbol["numero_hijos"][$li_i]=0;

$li_i++; // 008
$arbol["sistema"][$li_i]="SST";
$arbol["nivel"][$li_i]=1;
$arbol["nombre_logico"][$li_i]="Consultar Estado de Tramite";
$arbol["nombre_fisico"][$li_i]="sigesp_vis_sst_consultaestadotramite.php";
$arbol["id"][$li_i]=$li_i;
$arbol["padre"][$li_i]="002";
$arbol["numero_hijos"][$li_i]=0;



$gi_total=$li_i;
?>