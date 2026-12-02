<?php
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_fabricadao.php');
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv."/modelo/servicio/soc/sigesp_srv_soc_iaceptacion_servicios.php");

class ServicioAceptacionSer implements IAceptacionSer {

	public  $mensaje; 
	public  $valido; 
	private $conexionBaseDatos;
	private $servicioComprobante;
	private $daoAceptacionSer;
	
	public function ServicioAceptacionSer() {
		$this->mensaje = '';
		$this->valido = true;
	}
	
	public function actualizarEstatus($codemp,$arrOrdenCompra,$estcom,$arrEvento){
		$resultado = 0;
		DaoGenerico::iniciarTrans();
		$numEstInc = count($arrOrdenCompra);
		$errordao='';
		
		for ($i = 0; $i < $numEstInc; $i++) {
			$strPK = "codemp='{$codemp}'";
			$strPK .= " AND numordcom='{$arrOrdenCompra[$i]->numordcom}'";
			$strPK .= " AND estcondat='S'";
			$this->daoCambioEstatusOrdenCompra = FabricaDao::CrearDAO('C','soc_ordencompra',null,$strPK);
			$this->daoCambioEstatusOrdenCompra->estcom=$estcom;
			if($this->daoCambioEstatusOrdenCompra->codesp==''){
				$this->daoCambioEstatusOrdenCompra->codesp='---';
			}

			if($this->daoCambioEstatusOrdenCompra->modificar()==0){
				$errordao = $this->daoCambioEstatusOrdenCompra->ErrorMsg();
				break;
			}
			else {
				$arrEvento['evento']   = 'UPDATE';
				$arrEvento['desevetra']= "Modifico la orden de compra con numero {$arrOrdenCompra[$i]->numordcom}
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
			unset($this->daoCambioEstatusOrdenCompra);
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