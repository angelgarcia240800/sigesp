<?php
$dirsrvscb = "";
$dirsrvscb = dirname(__FILE__);
$dirsrvscb = str_replace("\\","/",$dirsrvscb);
$dirsrvscb = str_replace("/modelo/servicio/scb","",$dirsrvscb); 
require_once ($dirsrvscb."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvscb."/base/librerias/php/general/sigesp_lib_funciones.php");
require_once ($dirsrvscb."/modelo/servicio/scb/sigesp_srv_scb_imodifnumdoc.php");
require_once ($dirsrvscb."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioBanco implements imodifnumdoc 
{
	private $daoBancos;
	private $daoProcesar;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	private $conexionbd;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioBanco() 
	{
		$this->daoBancos = null;
		$this->daoProcesar = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
	}
				
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function cargarDocumentos($codemp, $as_codope, $as_documento, $as_fecdes, $as_fechas)
	{		
		$ls_aux = "";
		
		if (($as_fecdes != "") && ($as_fecdes != "01/01/1900"))
		{
			$as_fecdes = convertirFechaBd($as_fecdes);
			$ls_aux = $ls_aux." AND fecmov >= '$as_fecdes'";
		}
		
		if (($as_fechas != "") && ($as_fechas != "01/01/1900"))
		{
			$as_fechas = convertirFechaBd($as_fechas);
			$ls_aux = $ls_straux." AND fecmov <= '$as_fechas'";
		}
				
		if ($as_numdoc != "")
		{
			$ls_aux = $ls_aux." AND numdoc like '%".$as_numdoc."%' ";
		}
		
		$cadenasql = "	SELECT	* ".
                     "  FROM scb_movbco ".
					 "  WHERE codemp='".$codemp."' $ls_aux ".
					 "	AND (estmov='N' OR estmov='L') ";
	//	echo $cadenasql;
	//	break;
		$conexionbd = ConexionBaseDatos::getInstanciaConexion();
		$resultado = $conexionbd->Execute ( $cadenasql );
		if ($resultado===false)
		{
			$mensaje .= '  ->'.$conexionbd->ErrorMsg();
		}
		return $resultado;
	}
	
	//--> PROCESAR DOCUMENTOS - V1
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function actualizarDocumento($codemp, $as_numdoc, $as_codban, $as_ctaban, $as_codope, $as_estmov, $as_newnumdoc, $arrevento)
	{
	    $ls_codusu   = $_SESSION["la_logusr"];
		$resultado = 0;
		$valido = true;
				
		$this->daoProcesar = FabricaDao::CrearDAO("N","scb_movbco");
		$this->daoProcesar->codemp	= $codemp;
		$this->daoProcesar->codusu  = $ls_codusu; 
		$this->daoProcesar->numdoc	= $as_numdoc; 
		$this->daoProcesar->codban  = $as_codban; 
		$this->daoProcesar->ctaban	= $as_ctaban; 
		$this->daoProcesar->codope  = $as_codope; 
		$this->daoProcesar->estmov 	= $as_estmov;
		
		//Iniciar transacción
		DaoGenerico::iniciarTrans();
		
		$servicioEvento = new ServicioEvento();
		$servicioEvento->evento=$arrevento['evento'];
		$servicioEvento->codemp=$arrevento['codemp'];
		$servicioEvento->codsis=$arrevento['codsis'];
		$servicioEvento->nomfisico=$arrevento['nomfisico'];
		$servicioEvento->desevetra=$arrevento['desevetra'];
		
		$cadenasql = "	INSERT INTO	scb_movbco(codemp, codusu, codban, ctaban, numdoc, codope, fecmov, conmov, codconmov, cod_pro, ".
					 "				ced_bene, nomproben, monto, monobjret, monret, chevau, estmov, estmovint, estcobing, esttra, ".
					 "				estbpd, estcon, feccon, estreglib, tipo_destino, fecha, procede, codfuefin, numordpagmin, ".
					 "				codtipfon, estmovcob, numconint) ".
					 "	SELECT	codemp, codusu, codban, ctaban, '".$as_newnumdoc."', codope, fecmov, conmov, codconmov, cod_pro, ced_bene, ".
					 "			nomproben, monto, monobjret, monret, chevau, estmov, estmovint, estcobing, esttra, estbpd, estcon, ". 
					 "			feccon, estreglib, tipo_destino, fecha, procede, codfuefin, numordpagmin, codtipfon, estmovcob, ".
					 "			numconint ".
					 "	FROM scb_movbco ".
					 "	WHERE codemp='".$codemp."' ".
					 "	AND numdoc='".$as_numdoc."' ". 
					 "	AND codban='".$as_codban."' ". 
					 "	AND ctaban='".$as_ctaban."' ". 
					 "	AND estmov='".$as_estmov."' ";
	//	echo $cadenasql;
	//	break; 		 
		$conexionbd = ConexionBaseDatos::getInstanciaConexion();
		$result = $conexionbd->Execute ( $cadenasql );
		if ($result===false)
		{
			$valido=false;
			$mensaje .= '  ->'.$conexionbd->ErrorMsg();
		}
		else
		{
			while(!$result->EOF)
			{				
				//Creación del Dao con la tabla y campos a modificar.
				$strPk = "codemp='{$codemp}' AND codban='{$as_codban}' AND ctaban='{$as_ctaban}' AND numdoc='{$as_numdoc}'";
				$this->daoProcesar = FabricaDao::CrearDAO("C", "scb_movbco_fuefinanciamiento", '', $strPk);
				$this->daoProcesar->numdoc = $as_numdocnew ;
				$resultado = $this->daoProcesar->modificar();
				if ($resultado == 1)
				{
					$servicioEvento->tipoevento=true;
					$servicioEvento->incluirEvento();
				}
				else
				{
					$valido=false;
					$arrevento ['desevetra'] = $this->daoProcesar->ErrorMsg();
					$servicioEvento->tipoevento=false;
					$servicioEvento->desevetra=$arrevento['desevetra'];
					$servicioEvento->incluirEvento();
				}
				unset($this->daoProcesar);
				
				if ($valido)
				{
					//Creación del Dao con la tabla y campos a modificar.
					$strPk = "codemp='{$codemp}' AND codban='{$as_codban}' AND ctaban='{$as_ctaban}' AND numdoc='{$as_numdoc}'";
					$this->daoProcesar = FabricaDao::CrearDAO("C", "scb_movbco_scg", '', $strPk);
					$this->daoProcesar->numdoc = $as_numdocnew ;
					$this->daoProcesar->documento = $as_numdocnew ;
					$resultado = $this->daoProcesar->modificar();
					if ($resultado == 1)
					{
						$servicioEvento->tipoevento=true;
						$servicioEvento->incluirEvento();
					}
					else
					{
						$valido=false;
						$arrevento ['desevetra'] = $this->daoProcesar->ErrorMsg();
						$servicioEvento->tipoevento=false;
						$servicioEvento->desevetra=$arrevento['desevetra'];
						$servicioEvento->incluirEvento();
					}
					unset($this->daoProcesar);
				}
				
				if ($valido)
				{
					//Creación del Dao con la tabla y campos a modificar.
					$strPk = "codemp='{$codemp}' AND codban='{$as_codban}' AND ctaban='{$as_ctaban}' AND numdoc='{$as_numdoc}'";
					$this->daoProcesar = FabricaDao::CrearDAO("C", "scb_movbco_spg", '', $strPk);
					$this->daoProcesar->numdoc = $as_numdocnew ;
					$resultado = $this->daoProcesar->modificar();
					if ($resultado == 1)
					{
						$servicioEvento->tipoevento=true;
						$servicioEvento->incluirEvento();
					}
					else
					{
						$valido=false;
						$arrevento ['desevetra'] = $this->daoProcesar->ErrorMsg();
						$servicioEvento->tipoevento=false;
						$servicioEvento->desevetra=$arrevento['desevetra'];
						$servicioEvento->incluirEvento();
					}
					unset($this->daoProcesar);
				}
				
				if ($valido)
				{
					//Creación del Dao con la tabla y campos a modificar.
					$strPk = "codemp='{$codemp}' AND codban='{$as_codban}' AND ctaban='{$as_ctaban}' AND numdoc='{$as_numdoc}'";
					$this->daoProcesar = FabricaDao::CrearDAO("C", "scb_movbco_spi", '', $strPk);
					$this->daoProcesar->numdoc = $as_numdocnew ;
					$resultado = $this->daoProcesar->modificar();
					if ($resultado == 1)
					{
						$servicioEvento->tipoevento=true;
						$servicioEvento->incluirEvento();
					}
					else
					{
						$valido=false;
						$arrevento ['desevetra'] = $this->daoProcesar->ErrorMsg();
						$servicioEvento->tipoevento=false;
						$servicioEvento->desevetra=$arrevento['desevetra'];
						$servicioEvento->incluirEvento();
					}
					unset($this->daoProcesar);
				}
				
				if ($valido)
				{
					//Creación del Dao con la tabla y campos a modificar.
					$strPk = "codemp='{$codemp}' AND codban='{$as_codban}' AND ctaban='{$as_ctaban}' AND numdoc='{$as_numdoc}'";
					$this->daoProcesar = FabricaDao::CrearDAO("C", "cxp_sol_banco", '', $strPk);
					$this->daoProcesar->numdoc = $as_numdocnew ;
					$resultado = $this->daoProcesar->modificar();
					if ($resultado == 1)
					{
						$servicioEvento->tipoevento=true;
						$servicioEvento->incluirEvento();
					}
					else
					{
						$valido=false;
						$arrevento ['desevetra'] = $this->daoProcesar->ErrorMsg();
						$servicioEvento->tipoevento=false;
						$servicioEvento->desevetra=$arrevento['desevetra'];
						$servicioEvento->incluirEvento();
					}
					unset($this->daoProcesar);
				}
				
				if ($valido)
				{
					//Creación del Dao con la tabla y campos a modificar.
					$strPk = "codemp='{$codemp}' AND codban='{$as_codban}' AND ctaban='{$as_ctaban}' AND numdoc='{$as_numdoc}'";
					$this->daoProcesar = FabricaDao::CrearDAO("C", "scb_dt_movbco", '', $strPk);
					$this->daoProcesar->numdoc = $as_numdocnew ;
					$resultado = $this->daoProcesar->modificar();
					if ($resultado == 1)
					{
						$servicioEvento->tipoevento=true;
						$servicioEvento->incluirEvento();
					}
					else
					{
						$valido=false;
						$arrevento ['desevetra'] = $this->daoProcesar->ErrorMsg();
						$servicioEvento->tipoevento=false;
						$servicioEvento->desevetra=$arrevento['desevetra'];
						$servicioEvento->incluirEvento();
					}
					unset($this->daoProcesar);
				}
				
				if ($valido)	//-> Eliminacion del movimiento bancario
				{
					//Creación del Dao con la tabla y campos a eliminar. 
					$strPk = "codemp='{$codemp}' AND codban='{$as_codban}' AND ctaban='{$as_ctaban}' AND codope='{$as_codope}' AND numdoc='{$as_numdoc}' AND estmov='{$as_estmov}'";
					$this->daoProcesar = FabricaDao::CrearDAO("C", "scb_movbco", '', $strPk);
					$resultado = $this->daoProcesar->eliminar();
					if ($resultado)
					{
						$servicioEvento->tipoevento=true;
						$servicioEvento->incluirEvento();
					}
					else
					{
						$valido=false;
						$arrevento ['desevetra'] = $this->daoProcesar->ErrorMsg();
						$servicioEvento->tipoevento=false;
						$servicioEvento->desevetra=$arrevento['desevetra'];
						$servicioEvento->incluirEvento();
					}
					unset($this->daoProcesar);
				}	
				
			}//fin de while	
		}
		
		if (DaoGenerico::completarTrans()) 
		{
			$resultado = 1;
			$servicioEvento->tipoevento=true;
			$servicioEvento->incluirEvento(); 		
		}
		else
		{
			$arrevento ['desevetra'] = $this->daoProcesar->ErrorMsg();
			$servicioEvento->tipoevento=false;
			$servicioEvento->desevetra=$arrevento['desevetra'];
			$servicioEvento->incluirEvento();
		}
		  
		//liberando variables y retornando el resultado de la operacion
		unset($this->daoProcesar);	
		return $resultado;
	}	
}
?>