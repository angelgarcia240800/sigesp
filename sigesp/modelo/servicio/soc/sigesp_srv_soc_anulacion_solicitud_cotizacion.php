<?php
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_fabricadao.php');
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv."/modelo/servicio/soc/sigesp_srv_soc_ianulacion_solicitud_cotizacion.php");

class ServicioAnulacionSolCot implements IAnulacionSolCot {

	public  $mensaje; 
	public  $valido; 
	private $conexionBaseDatos; 
	private $servicioComprobante;
	private $daoAnulacionSolCot;
	
	public function ServicioAnulacionSolCot() {
		$this->mensaje = '';
		$this->valido = true;
	}
	
	public function ActualizarEstDetSep($codemp,$numsol,$tipsolcot){
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$actdetsep=true;
		$sql='';
		
		if($tipsolcot=='B'){
			$tabla = 'sep_dt_articulos';
			$campo = 'codart';
		}
		if($tipsolcot=='S'){
			$tabla  = 'sep_dt_servicio';
			$campo  = 'codser';
		}
		$sql= "SELECT {$campo} ".
			  "FROM {$tabla}  ".
			  "WHERE codemp='{$codemp}'".
			  "  AND numsol='{$numsol}'";
		$dataDetSep = $this->conexionBaseDatos->Execute($sql);
		if($dataDetSep===false){
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		else{
			if($dataDetSep->fields[$campo]==''){
				$actdetsep=false;
			}
			else{
				$arreglo = object_to_array($dataDetSep);
				$totalsep = count($dataDetSep);
				for($j=0;$j<=$totalsep;$j++){
					$strPK = "codemp='{$codemp}'";
					$strPK .= " AND numsol='{$numsol}'";
					$strPK .= " AND {$campo}='{$arreglo[$j][$campo]}'";
					$this->daoActualizarEstDetSep = FabricaDao::CrearDAO('C',$tabla,null,$strPK);
					$this->daoActualizarEstDetSep->estincite='NI';
					$this->daoActualizarEstDetSep->numdocdes='';
					if($this->daoActualizarEstDetSep->codesp==''){
						$this->daoActualizarEstDetSep->codesp='---';
					}
					if($this->daoActualizarEstDetSep->modificar()==0){
						$errordao = $this->daoActualizarEstDetSep->ErrorMsg();
						$actdetsep=false;
						break;
					}
				}	
			}
		}
		return $actdetsep;
	}
	
	public function actualizarEstatusSep($codemp,$numsolcot,$tipsolcot){
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$tabla='';
		$campo='';
		$cadenasql='';
		$actsep=true;
		
		$cadenasql="SELECT numsol ".
			   	   "FROM soc_solcotsep ". 
			  	   "WHERE codemp='{$codemp}' ".
			       "  AND numsolcot='{$numsolcot}'";
		$dataSol = $this->conexionBaseDatos->Execute($cadenasql);
		if($dataSol===false){
			$this->mensaje .= '  ->'.$this->conexionBaseDatos->ErrorMsg();
			$this->valido = false;
		}
		else{
			if($dataSol->fields['numsol']==''){
				$actsep=false;
			}
			else{
				$arreglo = object_to_array($dataSol);
				$total = count($dataSol);
				for($k=0; $k<$total; $k++){
					$actualizo=$this->ActualizarEstDetSep($codemp,$arreglo[$k]['numsol'],$tipsolcot);
					if($actualizo){
						$str = "codemp='{$codemp}'";
						$str .= " AND numsol='{$arreglo[$k]['numsol']}'";
						$this->daoActualizarEstSep = FabricaDao::CrearDAO('C','sep_solicitud',null,$str);
						$this->daoActualizarEstSep->estsol='C';
						if($this->daoActualizarEstSep->codesp==''){
							$this->daoActualizarEstSep->codesp='---';
						}
						if($this->daoActualizarEstSep->modificar()==0){
							$errordao = $this->daoActualizarEstSep->ErrorMsg();
							break;
						}
					}
				}
			}
		}
		return $actsep;
	}
	
	public function actualizarEstatus($codemp,$arrSolCot,$estcot,$arrEvento){
		$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$resultado = 0;
		DaoGenerico::iniciarTrans();
		$numEstInc = count($arrSolCot);
		$errordao='';
		for($i=0; $i<$numEstInc; $i++) {
			$valido=$this->actualizarEstatusSep($codemp,$arrSolCot[$i]->numsolcot,$arrSolCot[$i]->tipsolcot);
			$str = "codemp='{$codemp}'";
			$str .= " AND numsolcot='{$arrSolCot[$i]->numsolcot}'";
			$this->daoAnulacionSolCot = FabricaDao::CrearDAO('C','soc_sol_cotizacion',null,$str);
			$this->daoAnulacionSolCot->estcot=$estcot;
			if($this->daoAnulacionSolCot->codesp==''){
				$this->daoAnulacionSolCot->codesp='---';
			}
			if($this->daoAnulacionSolCot->modificar()==0){
				$errordao = $this->daoAnulacionSolCot->ErrorMsg();
				break;
			}
			else {
				$arrEvento['evento']   = 'UPDATE';
				$arrEvento['desevetra']= "Modifico la solicitud de cotizacion con numero {$arrSolCot[$i]->numsolcot}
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
			unset($this->daoAnulacionSolCot);	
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