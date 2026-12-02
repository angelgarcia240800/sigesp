<?php
$li=000;

$li++; // 001
$arbol["sistema"][$li]="SEP";
$arbol["nivel"][$li]=0;
$arbol["nombre_logico"][$li]="Procesos";
$arbol["nombre_fisico"][$li]=" ";
$arbol["id"][$li]=$li;
$arbol["padre"][$li]="000";
$arbol["numero_hijos"][$li]=1;
$arbol["visible"][$li]=1;
$arbol["enabled"][$li]=1;
$arbol["leer"][$li]=0;
$arbol["incluir"][$li]=0;
$arbol["cambiar"][$li]=0;
$arbol["eliminar"][$li]=0;
$arbol["imprimir"][$li]=0;
$arbol["administrativo"][$li]=0;
$arbol["anular"][$li]=0;
$arbol["ejecutar"][$li]=0;
$arbol["ayuda"][$li]=0;
$arbol["cancelar"][$li]=0;
$arbol["enviarcorreo"][$li]=0;
$arbol["descargar"][$li]=0;

$li++; // 002
$arbol["sistema"][$li]="SEP";
$arbol["nivel"][$li]=0;
$arbol["nombre_logico"][$li]="Reportes";
$arbol["nombre_fisico"][$li]=" ";
$arbol["id"][$li]=$li;
$arbol["padre"][$li]="000";
$arbol["numero_hijos"][$li]=1;
$arbol["visible"][$li]=1;
$arbol["enabled"][$li]=1;
$arbol["leer"][$li]=0;
$arbol["incluir"][$li]=0;
$arbol["cambiar"][$li]=0;
$arbol["eliminar"][$li]=0;
$arbol["imprimir"][$li]=0;
$arbol["administrativo"][$li]=0;
$arbol["anular"][$li]=0;
$arbol["ejecutar"][$li]=0;
$arbol["ayuda"][$li]=0;
$arbol["cancelar"][$li]=0;
$arbol["enviarcorreo"][$li]=0;
$arbol["descargar"][$li]=0;

$li++; // 003
$arbol["sistema"][$li]="SEP";
$arbol["nivel"][$li]=0;
$arbol["nombre_logico"][$li]="Registro";
$arbol["nombre_fisico"][$li]="sigesp_vis_sep_solicitud.html";
$arbol["id"][$li]=$li;
$arbol["padre"][$li]="001";
$arbol["numero_hijos"][$li]=0;
$arbol["visible"][$li]=1;
$arbol["enabled"][$li]=1;
$arbol["leer"][$li]=1;
$arbol["incluir"][$li]=1;
$arbol["cambiar"][$li]=1;
$arbol["eliminar"][$li]=1;
$arbol["imprimir"][$li]=1;
$arbol["administrativo"][$li]=1;
$arbol["anular"][$li]=0;
$arbol["ejecutar"][$li]=0;
$arbol["ayuda"][$li]=1;
$arbol["cancelar"][$li]=1;
$arbol["enviarcorreo"][$li]=0;
$arbol["descargar"][$li]=0;

$li++; // 004
$arbol["sistema"][$li]="SEP";
$arbol["nivel"][$li]=1;
$arbol["nombre_logico"][$li]="Aprobación";
$arbol["nombre_fisico"][$li]="sigesp_vis_sep_aprobacion.html";
$arbol["padre"][$li]="001";
$arbol["numero_hijos"][$li]=0;
$arbol["visible"][$li]=1;
$arbol["enabled"][$li]=1; 
$arbol["leer"][$li]=1; 
$arbol["incluir"][$li]=0; 
$arbol["cambiar"][$li]=0; 
$arbol["eliminar"][$li]=0; 
$arbol["imprimir"][$li]=0; 
$arbol["administrativo"][$li]=0; 
$arbol["anular"][$li]=0;
$arbol["ejecutar"][$li]=1; 
$arbol["ayuda"][$li]=1; 
$arbol["cancelar"][$li]=1;
$arbol["enviarcorreo"][$li]=0; 
$arbol["descargar"][$li]=0;

$li++;  // 005
$arbol["sistema"][$li]="SEP";
$arbol["nivel"][$li]=1;
$arbol["nombre_logico"][$li]="Anulación";
$arbol["nombre_fisico"][$li]="sigesp_vis_sep_anulacion.html";
$arbol["id"][$li]=$li;
$arbol["padre"][$li]="001";
$arbol["numero_hijos"][$li]=0;
$arbol["visible"][$li]=1; 
$arbol["enabled"][$li]=1; 
$arbol["leer"][$li]=1; 
$arbol["incluir"][$li]=0; 
$arbol["cambiar"][$li]=0; 
$arbol["eliminar"][$li]=0; 
$arbol["imprimir"][$li]=0; 
$arbol["administrativo"][$li]=0; 
$arbol["anular"][$li]=0;
$arbol["ejecutar"][$li]=0; 
$arbol["ayuda"][$li]=1; 
$arbol["cancelar"][$li]=1;
$arbol["enviarcorreo"][$li]=0; 
$arbol["descargar"][$li]=0;

$li++;  // 006
$arbol["sistema"][$li]="SEP";
$arbol["nivel"][$li]=1;
$arbol["nombre_logico"][$li]="Listado de Solicitudes";
$arbol["nombre_fisico"][$li]="sigesp_vis_sep_reporte_solicitudes.html";
$arbol["id"][$li]=$li;
$arbol["padre"][$li]="002";
$arbol["numero_hijos"][$li]=0;
$arbol["visible"][$li]=1;
$arbol["enabled"][$li]=1; 
$arbol["leer"][$li]=0; 
$arbol["incluir"][$li]=0; 
$arbol["cambiar"][$li]=0; 
$arbol["eliminar"][$li]=0; 
$arbol["imprimir"][$li]=1; 
$arbol["administrativo"][$li]=0; 
$arbol["anular"][$li]=0;
$arbol["ejecutar"][$li]=0; 
$arbol["ayuda"][$li]=1; 
$arbol["cancelar"][$li]=1;
$arbol["enviarcorreo"][$li]=0; 
$arbol["descargar"][$li]=0;

$li++;  // 007
$arbol["sistema"][$li]="SEP";
$arbol["nivel"][$li]=1;
$arbol["nombre_logico"][$li]="Ubicación de Solicitudes";
$arbol["nombre_fisico"][$li]="sigesp_vis_sep_ubicacion_solicitudes.html";
$arbol["id"][$li]=$li;
$arbol["padre"][$li]="002";
$arbol["numero_hijos"][$li]=0;
$arbol["visible"][$li]=1;
$arbol["enabled"][$li]=1; 
$arbol["leer"][$li]=0; 
$arbol["incluir"][$li]=0; 
$arbol["cambiar"][$li]=0; 
$arbol["eliminar"][$li]=0; 
$arbol["imprimir"][$li]=1; 
$arbol["administrativo"][$li]=0; 
$arbol["anular"][$li]=0;
$arbol["ejecutar"][$li]=0; 
$arbol["ayuda"][$li]=1; 
$arbol["cancelar"][$li]=1;
$arbol["enviarcorreo"][$li]=0; 
$arbol["descargar"][$li]=0;

$gi_total=$li;
?>
