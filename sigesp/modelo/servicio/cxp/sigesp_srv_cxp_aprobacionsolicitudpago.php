<?php
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_fabricadao.php');
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv."/modelo/servicio/cxp/sigesp_srv_cxp_iaprobacionsolicitudpago.php");



class ServicioAprobacionSolPag implements IServicioAprobacionSolPag
{

	public  $mensaje; 
	public  $valido; 
	public  $conexionBaseDatos;
	public  $servicioComprobante;
		
	public function ServicioAprobacionSolPag() 
	{
		$this->mensaje = '';
		$this->valido = true;
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();		
	}
	
	
	
	public function ActualizarEstatus($objson) 
	{
		$arrRespuesta= array();
		$nSol = count($objson->arrRecepciones);
		$h = 0;
		$nOk = 0;
		$nEr = 0;
		$this->valido=true;
		$this->mensaje='';
		$arrevento['codemp']    = $_SESSION['la_empresa']['codemp'];
		$arrevento['codusu']    = $_SESSION['la_logusr'];
		$arrevento['codsis']    = $objson->codsis;
		$arrevento['evento']    = 'UPDATE';
		$arrevento['nomfisico'] = $objson->nomven;
		$fecha=convertirFechaBd($objson->fecha); 
		for($j=0;$j<=$nSol-1;$j++)
		{
			if($objson->estatus=='1'){
				$arrevento['desevetra'] = "Aprobar la solicitud de pago numero {$objson->arrRecepciones[$j]->numsol}, asociado a la empresa {$_SESSION['la_empresa']['codemp']}";
				if($this->aprobar($objson->arrRecepciones[$j]->numsol,$objson->arrRecepciones[$j]->fecemisol,
				                  $objson->arrRecepciones[$j]->cod_pro,$objson->arrRecepciones[$j]->ced_bene,
				                  $objson->arrRecepciones[$j]->tipproben,$fecha,$objson->estatus,$arrevento)) 
				{
					$nOk++;
					$arrRespuesta[$h]['estatus'] = 1;
					$arrRespuesta[$h]['documento'] = $objson->arrRecepciones[$j]->numsol;
					$arrRespuesta[$h]['mensaje'] = 'Solicitud aprobada satisfactoriamente';
				}
				else 
				{
					$nEr++;
					$arrRespuesta[$h]['estatus'] = 0;
					$arrRespuesta[$h]['documento'] = $objson->arrRecepciones[$j]->numsol;
					$arrRespuesta[$h]['mensaje'] = "La Solicitud no pudo ser aprobada, {$this->mensaje} ";
				}
			}
			else{
				$arrevento['desevetra'] = "Reversar la aprobacion de la solicitud de pago numero {$objson->arrRecepciones[$j]->numsol}, asociado a la empresa {$_SESSION['la_empresa']['codemp']}";
				if($this->reversar($objson->arrRecepciones[$j]->numsol,$objson->arrRecepciones[$j]->fecemisol,
				                   $objson->arrRecepciones[$j]->cod_pro,$objson->arrRecepciones[$j]->ced_bene,
				                   $objson->arrRecepciones[$j]->tipproben,'1900-01-01',$objson->estatus,$arrevento)) 
				{
					$nOk++;
					$arrRespuesta[$h]['estatus'] = 1;
					$arrRespuesta[$h]['documento'] = $objson->arrRecepciones[$j]->numsol;
					$arrRespuesta[$h]['mensaje'] = 'Se reverso la Solicitud exitosamente exitosamente';
				}
				else 
				{
					$nEr++;
					$arrRespuesta[$h]['estatus'] = 0;
					$arrRespuesta[$h]['documento'] = $objson->arrRecepciones[$j]->numsol;
					$arrRespuesta[$h]['mensaje'] = "La Solicitud no pudo ser reversada, {$this->mensaje} ";
				}
			}
			$h++;
		}
		$detalleResultado = generarJsonArreglo($arrRespuesta);
		
		return $nSol.'|'.$nOk.'|'.$nEr.'|'.$detalleResultado;
	}
	
    public function aprobar($numsol,$fecemisol,$codpro,$cedbene,$tipproben,$fecha,$estatus,$arrevento)
	{
 		DaoGenerico::iniciarTrans();  
 		$fecemisol=convertirFechaBd($fecemisol);
 		$this->valido=true;
 		// VERIFICO QUE LA FECHA DE APROBACIÓN DE LA RECEPCIÓN SEA MAYOR O IGUAL A LA FECHA DE REGISTRO
 		if($fecemisol>$fecha){
 			$this->mensaje .= 'ERROR -> La Fecha de Registro de la Solicitud '.$numsol.' debe ser menor a la fecha de Aprobaci&#243;n ';
			$this->valido = false;
 		}	
 		if($this->valido){
 			// OBTENGO LA RECEPCION DE DOCUMENTO
			$criterio=" codemp = '".$_SESSION['la_empresa']['codemp']."' AND numsol='".$numsol."' AND cod_pro='".$codpro."' ".
			          "  AND ced_bene='".$cedbene."' AND tipproben='".$tipproben."' AND estaprosol='0' ";
			$this->daoSolicitud = FabricaDao::CrearDAO('C','cxp_solicitudes','',$criterio);
			if($this->daoSolicitud->numsol=='')
			{
				$this->mensaje .= 'ERROR -> La Solicitud '.$numsol.', debe estar en estatus No Aprobada';
				$this->valido = false;			
			}	
 		}	
		if($this->valido){
			$this->daoSolicitud->estaprosol=$estatus;
			$this->daoSolicitud->fecaprosol=$fecha;
			$this->daoSolicitud->usuaprosol=$_SESSION['la_logusr'];
			$this->valido = $this->daoSolicitud->modificar();
			if(!$this->valido)
			{
				$this->mensaje .= $this->daoSolicitud->ErrorMsg;
			}
			
		}
		$servicioEvento = new ServicioEvento();
		$servicioEvento->evento=$arrevento['evento'];
		$servicioEvento->tipoevento=$this->valido; 
		$servicioEvento->codemp=$arrevento['codemp'];
		$servicioEvento->codsis=$arrevento['codsis'];
		$servicioEvento->nomfisico=$arrevento['nomfisico'];
		$servicioEvento->desevetra=$arrevento['desevetra'];			
		if (DaoGenerico::completarTrans($this->valido)) 
		{
			$servicioEvento->incluirEvento();
		}
		else
		{
			$servicioEvento->desevetra=$this->mensaje;
			$servicioEvento->incluirEvento();
		}
		unset($servicioEvento);
		return $this->valido;
    }

    public function reversar($numsol,$fecemisol,$codpro,$cedbene,$tipproben,$fecha,$estatus,$arrevento)	
	{	
		DaoGenerico::iniciarTrans();  
 		$fecha_rec=convertirFechaBd($fecemisol);
 		$this->valido=true;	
		if($this->valido){
 			// OBTENGO LA RECEPCION DE DOCUMENTO
			$criterio=" codemp = '".$_SESSION['la_empresa']['codemp']."' AND numsol='".$numsol."' AND cod_pro='".$codpro."' ".
			          "  AND ced_bene='".$cedbene."' AND tipproben='".$tipproben."' AND estaprosol='1' ";
			$this->daoSolicitud = FabricaDao::CrearDAO('C','cxp_solicitudes','',$criterio);
			if($this->daoSolicitud->numsol=='')
			{
				$this->mensaje .= 'ERROR -> La Solicitud '.$numsol.', debe estar en estatus Aprobada';
				$this->valido = false;			
			}	
 		}	
		if($this->valido){
			$this->daoSolicitud->estaprosol=$estatus;
			$this->daoSolicitud->fecaprosol=$fecha;
			$this->daoSolicitud->usuaprosol=$_SESSION['la_logusr'];
			$this->valido = $this->daoSolicitud->modificar();
			if(!$this->valido)
			{
				$this->mensaje .= $this->daoSolicitud->ErrorMsg;
			}
			
		}
		$servicioEvento = new ServicioEvento();
		$servicioEvento->evento=$arrevento['evento'];
		$servicioEvento->tipoevento=$this->valido; 
		$servicioEvento->codemp=$arrevento['codemp'];
		$servicioEvento->codsis=$arrevento['codsis'];
		$servicioEvento->nomfisico=$arrevento['nomfisico'];
		$servicioEvento->desevetra=$arrevento['desevetra'];			
		if (DaoGenerico::completarTrans($this->valido)) 
		{
			$servicioEvento->incluirEvento();
		}
		else
		{
			$servicioEvento->desevetra=$this->mensaje;
			$servicioEvento->incluirEvento();
		}
		unset($servicioEvento);
		return $this->valido;
	}
}
?>