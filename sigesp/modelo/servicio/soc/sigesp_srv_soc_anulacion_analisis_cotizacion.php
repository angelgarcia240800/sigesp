<?php
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_fabricadao.php');
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv."/modelo/servicio/soc/sigesp_srv_soc_ianulacion_analisis_cotizacion.php");

class ServicioAnulacionAnaCot implements IAnulacionAnaCot {

	public  $mensaje; 
	public  $valido; 
	private $conexionBaseDatos; 
	private $servicioComprobante;
	private $daoAnulacionAnaCot;
	
	public function ServicioAnulacionAnaCot() {
		$this->mensaje = '';
		$this->valido = true;
	}
	
	public function actualizarEstatusCotizacion($codemp,$numanacot,$arrEvento)
	{
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$existe=true;
		$cadenasql='';
		
		$cadenasql="SELECT numcot ".
				   "FROM soc_cotxanalisis ".
				   "WHERE codemp='{$codemp}' ". 
				   "  AND numanacot='{$numanacot}'";
		$dataCot = $this->conexionBaseDatos->Execute($cadenasql);
		if ($dataCot===false)
		{
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		else{
			$arreglo = object_to_array($dataCot);
			$total = count($dataCot);
			for($i=0; $i<$total; $i++){
				$strPK = "codemp='{$codemp}'";	
				$strPK .= " AND numcot='{$arreglo[$i]['numcot']}'";
				$this->daoActualizarEstCot = FabricaDao::CrearDAO('C','soc_cotizacion',null,$strPK);
				$this->daoActualizarEstCot->estcot='0';
				if($this->daoActualizarEstCot->codesp==''){
					$this->daoActualizarEstCot->codesp='---';
				}
				if($this->daoActualizarEstCot->modificar()==0){
					$existe=false;
					break;
				}	
			}
		}
		return $existe;
	}
	
	public function actualizarEstatus($codemp,$arrAnaCot,$estana, $arrEvento){
		$resultado = 0;
		DaoGenerico::iniciarTrans();
		$numEstInc = count($arrAnaCot);
		$errordao='';
		for ($i = 0; $i < $numEstInc; $i++) {
			$valido=$this->actualizarEstatusCotizacion($codemp,$arrAnaCot[$i]->numanacot,$arrEvento);
			if($valido){
				$str = "codemp='{$codemp}'";
				$str .= " AND numanacot='{$arrAnaCot[$i]->numanacot}'";
				$this->daoAnulacionAnaCot = FabricaDao::CrearDAO('C','soc_analisicotizacion',null,$str);
				$this->daoAnulacionAnaCot->estana=$estana;
				if($this->daoAnulacionAnaCot->codesp==''){
					$this->daoAnulacionAnaCot->codesp='---';
				}
	
				if($this->daoAnulacionAnaCot->modificar()==0){
					$errordao = $this->daoAnulacionAnaCot->ErrorMsg();
					break;
				}
				else {
					$arrEvento['evento']   = 'UPDATE';
					$arrEvento['desevetra']= "Modifico el analisis de cotizacion con numero {$arrAnaCot[$i]->numanacot}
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
				unset($this->daoAnulacionAnaCot);
			}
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