<?php
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_fabricadao.php');
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv."/modelo/servicio/soc/sigesp_srv_soc_ianulacion_registro_cotizacion.php");

class ServicioAnulacionRegCot implements IAnulacionRegCot {

	public  $mensaje; 
	public  $valido; 
	private $conexionBaseDatos; 
	private $servicioComprobante;
	private $daoAnulacionRegCot;
	
	public function ServicioAnulacionRegCot() {
		$this->mensaje = '';
		$this->valido = true;
	}
	
	public function actualizarEstatusSolicitud($codemp,$numsol,$arrEvento)
	{
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$existe=true;
		$cadenasql='';
		
		$cadenasql="SELECT numsolcot ". 
				   "FROM soc_cotizacion ". 
				   "WHERE codemp='{$codemp}' ". 
				   "  AND numcot='{$numsol}'";
		$dataSol = $this->conexionBaseDatos->Execute($cadenasql);
		if($dataSol===false){
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		else{
			$arreglo = object_to_array($dataSol);
			$total = count($dataSol);
			for($j=0; $j<$total; $j++){
				$strPK = "codemp='{$codemp}'";
				$strPK .= " AND numsolcot='{$arreglo[$j]['numsolcot']}'";
				$this->daoActualizarEstSolCot = FabricaDao::CrearDAO('C','soc_sol_cotizacion',null,$strPK);
				$this->daoActualizarEstSolCot->estcot='R';
				if($this->daoActualizarEstSolCot->codesp==''){
					$this->daoActualizarEstSolCot->codesp='---';
				}
				if($this->daoActualizarEstSolCot->modificar()==0){
					$errordao = $this->daoActualizarEstSolCot->ErrorMsg();
					$valido = false;
					break;
				}
			}
		}
		return $existe;
	}
	
	public function actualizarEstatus($codemp,$arrRegCot,$estcot,$arrEvento){
		$resultado = 0;
		DaoGenerico::iniciarTrans();
		$numEstInc = count($arrRegCot);
		$errordao='';
		for($i = 0; $i < $numEstInc; $i++) {
			$valido=$this->actualizarEstatusSolicitud($codemp,$arrRegCot[$i]->numcot,$arrEvento);
			if($valido){
				$str = "codemp='{$codemp}'";
				$str .= " AND numcot='{$arrRegCot[$i]->numcot}'";
				$this->daoAnulacionRegCot = FabricaDao::CrearDAO('C','soc_cotizacion',null,$str);
				$this->daoAnulacionRegCot->estcot=$estcot;
				if($this->daoAnulacionRegCot->codesp==''){
					$this->daoAnulacionRegCot->codesp='---';
				}
	
				if($this->daoAnulacionRegCot->modificar()==0){
					$errordao = $this->daoAnulacionRegCot->ErrorMsg();
					break;
				}
				else {
					$arrEvento['evento']   = 'UPDATE';
					$arrEvento['desevetra']= "Modifico la cotizacion con numero {$arrRegCot[$i]->numcot} 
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
				unset($this->daoAnulacionRegCot);	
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