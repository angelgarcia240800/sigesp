<?php
session_start();
/***********************************************************************************
* @Clase para Manejar el Escritorio del sistema según la permisología del usuario
* @fecha de creación: 07/08/2008
* @autor: 
* **************************
* @fecha modificacion  07/10/2008
* @autor   Ing. Yesenia Moreno de Lang
* @descripcion Se realizó el escritorio dinámico según la permisología del usuario
* **************************
* @fecha modificacion  07/10/2008
* @autor   Ing. Yesenia Moreno de Lang
* @descripcion Se realizó la modificación para que la cabecera obtenga el usuario y nombre del sistema
***********************************************************************************/
require_once('../../base/librerias/php/general/sigesp_lib_funciones.php');
$sessionvalida = validarSession();
if (($_POST['objdata']) && ($sessionvalida))
{
	require_once($_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'].'/modelo/sss/sigesp_dao_sss_derechosusuario.php');
	require_once($_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'].'/shared/class_folder/sigesp_release.php');
	
	$objdata = str_replace('\\','',$_POST['objdata']);	
	$objdata = json_decode($objdata,false);	
	$objDerechosUsuario    = new DerechosUsuario();
	$objDerechosUsuario->codemp=$_SESSION['la_empresa']['codemp'];
	$objDerechosUsuario->codusu=$_SESSION['la_codusu'];
	$evento = $objdata->operacion;
	switch ($evento)
	{
		case 'escritorio':
			$datos = $objDerechosUsuario->obtenerEscritorioUsuario();
			if (!$datos->EOF)
			{
				$varJson=generarJson($datos);
				echo $varJson;	
						
			}
			else 
			{	
				$arreglo[0]['mensaje'] = obtenerMensaje('SESION_EXPIRADA'); 
				$arreglo[0]['valido']  = false;
				$respuesta  = array('raiz'=>$arreglo);
				$respuesta  = json_encode($respuesta);
				echo $respuesta;
			}
			$datos->close();
		break;
		
		case 'cabecera':
			$continuar=true;
			$mensaje='';
                        $release= new sigesp_release();
			switch ($objdata->codsis)
			{
				case 'SSS':
					$existe = $release->io_function_db->uf_select_column('sss_usuarios','estblocon');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2013_05_03'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sigesp_empresa','reucon');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2015_11_21'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sigesp_empresa','nroconreu');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2015_11_22'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_table('sss_usuariosdetalle');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2015_11_23'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sss_derechos_usuarios','codintper');
					if (($existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2017_03_01'; 
						$continuar=false;  
					}
				break;
				
				case 'SCB':
					$existe = $release->io_function_db->uf_select_table('scb_medidas');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2013_06_03'; 
						$continuar=false;  
					}
				break;
				
				case 'MIS':
					$existe = $release->io_function_db->uf_select_column('sigesp_cmp','codcencos');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2015_11_03'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('spg_dt_cmp','codcencos');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2015_11_04'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('scg_dt_cmp','codcencos');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2015_11_05'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('spi_dt_cmp','codcencos');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2015_11_06'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('cxp_rd','codcencos');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2015_11_07'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('cxp_rd_spg','codcencos');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2015_11_08'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('cxp_rd_scg','codcencos');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2015_11_09'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('cxp_rd_cargos','codcencos');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2015_11_10'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('cxp_rd_deducciones','codcencos');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2015_11_11'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('scb_movbco','codcencos');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2015_11_16'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('scb_movbco_scg','codcencos');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2015_11_17'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('scb_movbco_spg','codcencos');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2015_11_18'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('scb_movbco_spi','codcencos');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2015_11_19'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sno_nomina','recdoccaunom');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2016_02_04'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sno_hnomina','recdoccaunom');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2016_02_05'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sno_thnomina','recdoccaunom');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2016_02_06'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sno_nomina','tipdoccaunom');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2016_02_07'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sno_hnomina','tipdoccaunom');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2016_02_08'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sno_thnomina','tipdoccaunom');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2016_02_09'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sss_derechos_usuarios','codintper');
					if (($existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2017_03_01'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sno_dt_spg','codcla');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2017_04_05'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sno_rd','codcla');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2017_04_06'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sno_rd','codcla');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2017_04_06'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sep_solicitud','numsolini');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2018_06_01'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_table('mis_sigesp_cxc');
					if (($existe)&&($continuar))
					{
                                            $existe = $release->io_function_db->uf_select_column('mis_sigesp_cxc','codestpro1');
                                            if ((!$existe)&&($continuar))
                                            {
                                                    $mensaje .= '->Debe Ejecutar el Release 2018_06_02'; 
                                                    $continuar=false;  
                                            }
					}
				break;
				
				case 'SPG':
					$existe = $release->io_function_db->uf_select_column('sigesp_cmp_md','codusu');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2016_12_04'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sss_derechos_usuarios','codintper');
					if (($existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2017_03_01'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sigesp_empresa','filindspg');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2018_04_01'; 
						$continuar=false;  
					}
				break;
				
				case 'SCG':
					$existe = $release->io_function_db->uf_select_column('sss_derechos_usuarios','codintper');
					if (($existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2017_03_01'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sigesp_empresa','costo');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2018_02_01'; 
						$continuar=false;  
					}
				break;
				
				case 'RPC':
					$existe = $release->io_function_db->uf_select_column('sss_derechos_usuarios','codintper');
					if (($existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2017_03_01'; 
						$continuar=false;  
					}
					switch($_SESSION["ls_gestor"])
					{
						case "MYSQLT":
							$existe =$release->io_function_db->uf_select_type_columna('rpc_beneficiario','dirbene','longtext');		
						 break;
			
						case "MYSQLI":
							$existe =$release->io_function_db->uf_select_type_columna('rpc_beneficiario','dirbene','longtext');		
						 break;
							   
						case "POSTGRES":
							$existe =$release->io_function_db->uf_select_type_columna('rpc_beneficiario','dirbene','text');
															
						break;  				  
					}	
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2017_05_01'; 
						$continuar=false;  
					}
				break;
				
				case 'CFG':
					$existe = $release->io_function_db->uf_select_column('sigesp_empresa','costo');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2018_02_01'; 
						$continuar=false;  
					}
					$existe = $release->uf_select_config('CFG','RELEASE','2018_05_01');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2018_05_01'; 
						$continuar=false;  
					}
					$existe = $release->io_function_db->uf_select_column('sep_tiposolicitud','estdifiva');
					if ((!$existe)&&($continuar))
					{
						$mensaje .= '->Debe Ejecutar el Release 2018_09_02'; 
						$continuar=false;  
					}
					break;
				
			}
			unset($release);
			if($continuar)
			{
				$objDerechosUsuario->codsis=$objdata->codsis;
				$datos = $objDerechosUsuario->obtenerSistemaUsuario();
				if (!$datos->EOF)
				{
					$varJson=generarJson($datos);
					echo $varJson;				
				}
				else 
				{	
					$arreglo[0]['mensaje'] = obtenerMensaje('SESION_EXPIRADA'); 
					$arreglo[0]['valido']  = false;
					$respuesta  = array('raiz'=>$arreglo);
					$respuesta  = json_encode($respuesta);
					echo $respuesta;
				}
				$datos->close();
			}
			else
			{
				$arreglo[0]['mensaje'] = $mensaje; 
				$arreglo[0]['valido']  = false;
				$respuesta  = array('raiz'=>$arreglo);
				$respuesta  = json_encode($respuesta);
				echo $respuesta;
			}
		break;
	}
	unset($objDerechosUsuario);
}
?>