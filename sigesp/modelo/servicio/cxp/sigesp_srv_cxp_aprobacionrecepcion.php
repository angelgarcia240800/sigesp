<?php
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_fabricadao.php');
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv."/modelo/servicio/cxp/sigesp_srv_cxp_iaprobacionrecepcion.php");



class ServicioAprobacionRecDoc implements IServicioAprobacionRecDoc
{

	public  $mensaje; 
	public  $valido; 
	public  $conexionBaseDatos;
	public  $servicioComprobante;
		
	public function ServicioAprobacionRecDoc() 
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
				$arrevento['desevetra'] = "Aprobar la recepcion de documento numero {$objson->arrRecepciones[$j]->numrecdoc}, asociado a la empresa {$_SESSION['la_empresa']['codemp']}";
				if($this->aprobar($objson->arrRecepciones[$j]->numrecdoc,$objson->arrRecepciones[$j]->fecregdoc,
				                  $objson->arrRecepciones[$j]->cod_pro,$objson->arrRecepciones[$j]->ced_bene,
				                  $objson->arrRecepciones[$j]->codtipdoc,$fecha,$objson->estatus,$arrevento)) 
				{
					$nOk++;
					$arrRespuesta[$h]['estatus'] = 1;
					$arrRespuesta[$h]['documento'] = $objson->arrRecepciones[$j]->numrecdoc;
					$arrRespuesta[$h]['mensaje'] = 'Recepci&#243;n aprobada satisfactoriamente';
				}
				else 
				{
					$nEr++;
					$arrRespuesta[$h]['estatus'] = 0;
					$arrRespuesta[$h]['documento'] = $objson->arrRecepciones[$j]->numrecdoc;
					$arrRespuesta[$h]['mensaje'] = "La Recepci&#243;n no pudo ser aprobada, {$this->mensaje} ";
				}
			}
			else{
				$arrevento['desevetra'] = "Reversar la aprobacion de la recepcion de documento numero {$objson->arrRecepciones[$j]->numrecdoc}, asociado a la empresa {$_SESSION['la_empresa']['codemp']}";
				if($this->reversar($objson->arrRecepciones[$j]->numrecdoc,$objson->arrRecepciones[$j]->fecregdoc,
				                  $objson->arrRecepciones[$j]->cod_pro,$objson->arrRecepciones[$j]->ced_bene,
				                  $objson->arrRecepciones[$j]->codtipdoc,'1900-01-01',$objson->estatus,$arrevento)) 
				{
					$nOk++;
					$arrRespuesta[$h]['estatus'] = 1;
					$arrRespuesta[$h]['documento'] = $objson->arrRecepciones[$j]->numrecdoc;
					$arrRespuesta[$h]['mensaje'] = 'Se reverso la recepci&#243;n exitosamente exitosamente';
				}
				else 
				{
					$nEr++;
					$arrRespuesta[$h]['estatus'] = 0;
					$arrRespuesta[$h]['documento'] = $objson->arrRecepciones[$j]->numrecdoc;
					$arrRespuesta[$h]['mensaje'] = "La Recepci&#243;n no pudo ser reversada, {$this->mensaje} ";
				}
			}
			$h++;
		}
		$detalleResultado = generarJsonArreglo($arrRespuesta);
		
		return $nSol.'|'.$nOk.'|'.$nEr.'|'.$detalleResultado;
	}
	
    public function aprobar($numrecdoc,$fecregdoc,$codpro,$cedbene,$codtipdoc,$fecha,$estatus,$arrevento)
	{
 		DaoGenerico::iniciarTrans();  
 		$fecregdoc=convertirFechaBd($fecregdoc);
 		$this->valido=true;
 		// VERIFICO QUE LA FECHA DE APROBACIÓN DE LA RECEPCIÓN SEA MAYOR O IGUAL A LA FECHA DE REGISTRO
 		if($fecregdoc>$fecha){
 			$this->mensaje .= 'ERROR -> La Fecha de Registro de la Recepc&#243;n '.$numrecdoc.' debe ser menor a la fecha de Aprobaci&#243;n ';
			$this->valido = false;
 		}	
 		if($this->valido){
 			// OBTENGO LA RECEPCION DE DOCUMENTO
			$criterio="codemp = '".$_SESSION['la_empresa']['codemp']."' AND numrecdoc='".$numrecdoc."' AND cod_pro='".$codpro."' ".
			          "  AND ced_bene='".$cedbene."' AND codtipdoc='".$codtipdoc."' AND estaprord='0' ";
			$this->daoRecepcion = FabricaDao::CrearDAO('C','cxp_rd','',$criterio);
			if($this->daoRecepcion->numrecdoc=='')
			{
				$this->mensaje .= 'ERROR -> La Recepc&#243;n '.$numrecdoc.', debe estar en estatus No Aprobada';
				$this->valido = false;			
			}	
 		}	
		if($this->valido){
			$this->daoRecepcion->estaprord=$estatus;
			$this->daoRecepcion->fecaprord=$fecha;
			$this->daoRecepcion->usuaprord=$_SESSION['la_logusr'];
			$this->valido = $this->daoRecepcion->modificar();
			if(!$this->valido)
			{
				$this->mensaje .= $this->daoRecepcion->ErrorMsg;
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

    public function reversar($numrecdoc,$fecregdoc,$codpro,$cedbene,$codtipdoc,$fecha,$estatus,$arrevento)	
	{	
		DaoGenerico::iniciarTrans();  
 		$fecha_rec=convertirFechaBd($fecregdoc);
 		$this->valido=true;	
		if($this->valido){
 			// OBTENGO LA RECEPCION DE DOCUMENTO
			$criterio="codemp = '".$_SESSION['la_empresa']['codemp']."' AND numrecdoc='".$numrecdoc."' AND cod_pro='".$codpro."' ".
			          "  AND ced_bene='".$cedbene."' AND codtipdoc='".$codtipdoc."' AND estaprord='1' ";
			$this->daoRecepcion = FabricaDao::CrearDAO('C','cxp_rd','',$criterio);
			if($this->daoRecepcion->numrecdoc=='')
			{
				$this->mensaje .= 'ERROR -> La Recepc&#243;n '.$numrecdoc.', debe estar en estatus Aprobada';
				$this->valido = false;			
			}	
 		}	
		if($this->valido){
			$this->daoRecepcion->estaprord=$estatus;
			$this->daoRecepcion->fecaprord=$fecha;
			$this->daoRecepcion->usuaprord=$_SESSION['la_logusr'];
			$this->valido = $this->daoRecepcion->modificar();
			if(!$this->valido)
			{
				$this->mensaje .= $this->daoRecepcion->ErrorMsg;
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