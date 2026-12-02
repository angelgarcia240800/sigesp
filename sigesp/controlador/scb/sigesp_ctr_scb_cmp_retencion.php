<?php
session_start();
$datosempresa=$_SESSION["la_empresa"];
$dirctrscb = "";
$dirctrscb = dirname(__FILE__);
$dirctrscb = str_replace("\\","/",$dirctrscb); 
$dirctrscb = str_replace("/controlador/scb","",$dirctrscb);
require_once ($dirctrscb."/base/librerias/php/general/Json.php");
require_once ($dirctrscb."/modelo/servicio/scb/sigesp_srv_scb_cmp_retencion.php");

if ($_POST['ObjSon']) 
{
    $submit = str_replace("\\", "", $_POST['ObjSon']);
    $json = new Services_JSON;
    $objetoJson = $json->decode($submit);
    
    switch ($objetoJson->operacion) 
	{
		case 'generar_comprobante':
    		$servicioDocumentos = new servicioDocumento();
			$arrevento ['codemp']  = $_SESSION["la_empresa"]["codemp"];
			$arrevento ['codusu']  = $_SESSION["la_logusr"];
			$arrevento ['codmenu'] = $_SESSION["codmenu"];
			$arrevento ['codsis']  = "SCB";
    		$arrevento ['evento']  = "INSERT";
    		$data = $servicioDocumentos->procesar_comprobante_retencion($objetoJson->origen,$objetoJson->fecmes, $objetoJson->fecano,$objetoJson->prov_bene, 
    																    $objetoJson->cat_prov,$objetoJson->cat_bene,$objetoJson->tipo,$objetoJson,$arrevento);
    		$mensaje = '';
    		if($servicioDocumentos->valido){
    			if($objetoJson->origen=='CREAR'){
    				if($servicioDocumentos->existe){
	    				$mensaje = 'Proceso realizado exitosamente, comprobantes generados-> ';
		    			for($i=0;$i<count($data);$i++){
		    				if($i==0){
		    					$mensaje = $mensaje.$data[$i]["numcom"];
		    				}
		    				else{
		    					$mensaje = $mensaje.', '.$data[$i]["numcom"];
		    				}
		    			}
    				}
    				else{
    					$mensaje = $mensaje.$servicioDocumentos->mensaje. ' no tienen movimientos que ameriten la generacion de un comprobante de retencion';
    				}
    			}
    			else if($objetoJson->origen=='EDITAR'){
    				$mensaje = 'El Comprante de Retencion '.$objetoJson->numcom.' <br> se actualizado con exito..! ';
    			}
    			
    		}
    		else{
    			$mensaje = $mensaje.$servicioDocumentos->mensaje;
    		}
    		$resultado['mensaje'] = $mensaje;  
			$resultado['valido']  = $servicioDocumentos->valido; 
			unset($servicioDocumentos);   		
    		$respuesta  =  json_encode(array('raiz'=>$resultado));
			echo $respuesta;
    	break;
    	
    	case 'buscar_comimpmunmil':
    		$resultado['iva'] = $_SESSION['la_empresa']['modageret'];
    		$resultado['mun'] = $_SESSION['la_empresa']['estretiva'];
    		$resultado['mil'] = $_SESSION['la_empresa']['estretmil'];
    		$respuesta  =  json_encode(array('raiz'=>$resultado));
    		echo $respuesta;
		break;
     }
       
}