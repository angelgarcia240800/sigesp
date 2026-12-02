<?php
session_start();
require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['ObjSon']) && ($sessionvalida))
{
	$dirctrscg = "";
	$dirctrscg = dirname(__FILE__);
	$dirctrscg = str_replace("\\","/",$dirctrscg); 
	$dirctrscg = str_replace("/controlador/scf","",$dirctrscg);
	require_once ($dirctrscg."/base/librerias/php/general/Json.php");
	require_once ($dirctrscg."/modelo/servicio/scg/sigesp_srv_scg_comprobante_contable.php");
	$_SESSION['session_activa'] = time();	
        if ($_POST['ObjSon'])
        {
            $submit = str_replace("\\", "", $_POST['ObjSon']);
            $json = new Services_JSON;
            $objetoJson = $json->decode($submit);

            switch ($objetoJson->operacion)
            {
                case "llenar_documento":
                        echo str_pad($objetoJson->numdoc,15,"0",STR_PAD_LEFT);
                break;

                case "cargar_nrodocumento":
                        $servicioCmp = new ServicioComprobanteContable();
                        $numdoc = $servicioCmp->generarConsecutivo(); 
                        echo str_pad($numdoc,15,"0",STR_PAD_LEFT); 
                        unset($servicioCmp);
                break;

                case "llenar_combo_procedencia":
                        $servicioCmp = new ServicioComprobanteContable();
                        echo generarJson($servicioCmp->buscarProcedencias());
                        unset($servicioCmp);
                break;

                case "buscarComprobantesContables":
                        $servicioCmp = new ServicioComprobanteContable();
                        echo generarJson($servicioCmp->buscarComprobantes($_SESSION['la_empresa']['codemp'],$objetoJson->comprobante,$objetoJson->procede,$objetoJson->tipo,$objetoJson->provben,$objetoJson->fecdesde,$objetoJson->fechasta));
                        unset($servicioCmp);
                break;

                case "buscarDetallesContables":
                        $servicioCmp = new ServicioComprobanteContable();
                        echo generarJson($servicioCmp->cargarDetalleContable($_SESSION['la_empresa']['codemp'],$objetoJson->procede,$objetoJson->comprobante,$objetoJson->fecha,$objetoJson->codban,$objetoJson->ctaban));
                        unset($servicioCmp);
                break;

                case "guardar":
                        $servicioCmp = new ServicioComprobanteContable();
                        $arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
                                $arrevento ['codusu']  = $_SESSION['la_logusr'];
                                $arrevento ['codsis']  = $objetoJson->codsis;
                                $arrevento ['evento']  = 'PROCESAR';
                                $arrevento ['nomfisico']  = $objetoJson->nomven; 
                                $arrevento ['desevetra'] = 'Guardo el comprobante contable con el numero'.$objetoJson->comprobante.', asociado a la empresa '.$_SESSION['la_empresa']['codemp'];
                        $valido = $servicioCmp->guardarCmpCon($_SESSION['la_empresa']['codemp'],$objetoJson,$arrevento);
                        $resultado['mensaje'] = $servicioCmp->mensaje;  
                                $resultado['valido']  = $valido;    		
                                $respuesta  =  json_encode(array('raiz'=>$resultado));
                                echo $respuesta;
                                unset($servicioCmp);
                        break;	

                case "eliminar":
                        $servicioCmp = new ServicioComprobanteContable();
                        $arrevento ['codemp']  = $_SESSION['la_empresa']['codemp'];
                                $arrevento ['codusu']  = $_SESSION['la_logusr'];
                                $arrevento ['codsis']  = $objetoJson->codsis;
                                $arrevento ['evento']  = 'DELETE';
                                $arrevento ['nomfisico']  = $objetoJson->nomven; 
                                $arrevento ['desevetra'] = 'Elimino el comprobante contable con el n�mero'.$objetoJson->comprobante.', asociado a la empresa '.$_SESSION['la_empresa']['codemp'];
                        $valido = $servicioCmp->eliminarCmpCon($_SESSION['la_empresa']['codemp'],$objetoJson,$arrevento);
                        $resultado['mensaje'] = $servicioCmp->mensaje;  
                                $resultado['valido']  = $valido;    		
                                $respuesta  =  json_encode(array('raiz'=>$resultado));
                                echo $respuesta;
                                unset($servicioCmp);
                        break;
                }   
        }
}