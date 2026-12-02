<?php
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_fabricadao.php');
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv."/modelo/servicio/soc/sigesp_srv_soc_iaprobacion_analisis_cotizacion.php");

class ServicioAprobacionAnaCot implements IAprobacionAnaCot {

	public  $mensaje; 
	public  $valido; 
	private $conexionBaseDatos; 
	private $servicioComprobante;
	private $daoAprobacionAnaCot;
	
	public function ServicioAprobacionAnaCot() {
		$this->mensaje = '';
		$this->valido = true;
	}
	
	public function actualizarEstatus($codemp,$tipo,$objson,$arrEvento){
		$resultado = 0;
		DaoGenerico::iniciarTrans();
		
		if($tipo=='A'){
		   $aprest = 1;//Colocar en Aprobada
		   $fecope = $objson->fecha;
		   $fecope = convertirFechaBd($fecope);
		}
	  	else if($tipo=='R'){
		   $fecope = '1900-01-01';
		   $aprest = 0;//Colocar en No Aprobada.
		}
	  	
		$arreglo = $objson->arrAnaCot;
		$numEstInc = count($arreglo);
		$errordao='';
		for ($i=0; $i< $numEstInc; $i++) {
			$strPK = "codemp='{$codemp}'";
			$strPK = "numanacot='{$arreglo[$i]->numanacot}'";
			$this->daoCambioEstatusAnaCot = FabricaDao::CrearDAO('C','soc_analisicotizacion',null,$strPK);
			$this->daoCambioEstatusAnaCot->estana=$aprest;
			$this->daoCambioEstatusAnaCot->fecapro=$fecope;

			if($this->daoCambioEstatusAnaCot->modificar()==0){
				$errordao = $this->daoCambioEstatusAnaCot->ErrorMsg();
				break;
			}
			else {
				$arrEvento['evento']   = 'UPDATE';
				$arrEvento['desevetra']= "Modifico la orden de compra con numero {$arreglo[$i]->numanacot}
				asociada a la empresa {$codemp}";
				$servicioEvento = new ServicioEvento();
				$servicioEvento->evento=$arrEvento['evento'];
				$servicioEvento->codemp=$arrEvento['codemp'];
				$servicioEvento->codsis=$arrEvento['codsis'];
				$servicioEvento->nomfisico=$arrEvento['nomfisico'];
				$servicioEvento->desevetra=$arrEvento['desevetra'];
				$servicioEvento->tipoevento=true;
				$servicioEvento->incluirEvento();
				unset($servicioEvento);
			}
			unset($this->daoCambioEstatusAnaCot);
		}

		if (DaoGenerico::completarTrans()) {
			$resultado = 1;
		}
		else{
			$servicioEvento = new ServicioEvento();
			$servicioEvento->evento=$arrEvento['evento'];
			$servicioEvento->codemp=$arrEvento['codemp'];
			$servicioEvento->codsis=$arrEvento['codsis'];
			$servicioEvento->nomfisico=$arrEvento['nomfisico'];
			$servicioEvento->desevetra='error en procesamiento en lote'.$errordao;
			$servicioEvento->tipoevento=false;
			$servicioEvento->incluirEvento();
			unset($servicioEvento);
		}
		unset($this->servicioEvento);
		return $resultado;
	}
}
?>