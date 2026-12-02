<?php
$dirsrvscb = "";
$dirsrvscb = dirname(__FILE__);
$dirsrvscb = str_replace("\\","/",$dirsrvscb);
$dirsrvscb = str_replace("/modelo/servicio/scb","",$dirsrvscb); 
require_once ($dirsrvscb."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvscb.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrvscb."/modelo/servicio/scb/sigesp_srv_scb_iconf_voucher.php");
require_once ($dirsrvscb."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ing. Gerardo Cordero
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioBanco implements iconf_voucher 
{
	private $daoBanco;
	private $daoEmisionChq;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioBanco() 
	{
		$this->daoBanco = null;
		$this->daoEmisionChq = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
	}
	
	 /* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function buscarSudeBancos($codemp) 
	{
		$cadenasql= " SELECT codsudeban, codban, nomban ".
			     	" FROM scb_banco ".
				 	" WHERE codemp = '".$codemp."' ".
					" ORDER BY codban";
	//	echo $cadenasql;
	//	break;		   

		$conexionbd = ConexionBaseDatos::getInstanciaConexion();
		$resultado = $conexionbd->Execute ( $cadenasql );
		unset($conexionbd);
		return $resultado;
	}
	
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarCodigoParametro()
	 */
	public function buscarMedidas($codemp, $as_codsudeban)
	{
		$cadenasql = "	SELECT * ".
				   	 " 	FROM scb_medidas ".
				     " 	WHERE scb_medidas.codemp='".$codemp."' ".
				     " 	AND scb_medidas.codsudeban= '".$as_codsudeban."' ".  
				     " 	ORDER BY codsudeban ASC ";
	//	echo $cadenasql
	//	break; 
				 
		$conexionbd = ConexionBaseDatos::getInstanciaConexion();
		$resultado = $conexionbd->Execute ( $cadenasql );
		unset($conexionbd);
		return $resultado;
	}
	
	public function guardarMedidas($codemp, $objson, $arrevento)
	{
		$resultado = 0;
	    $ls_codusu   = $_SESSION["la_logusr"];
		
		//Creación del Dao con la tabla y campos a insertar.
		$strPk = "codemp='{$codemp}' AND codsudeban='{$objson->codsudeban}'";
		$this->daoGuardar=FabricaDao::CrearDAO("C","scb_medidas", '', $strPk);
		
		$this->daoGuardar->numchx = formatoNumericoBd($objson->numchx,0);
		$this->daoGuardar->numchy = formatoNumericoBd($objson->numchy,0);
		$this->daoGuardar->montox = formatoNumericoBd($objson->montox,0);
		$this->daoGuardar->montoy = formatoNumericoBd($objson->montoy,0);
		$this->daoGuardar->probenx = formatoNumericoBd($objson->probenx,0);
		$this->daoGuardar->probeny = formatoNumericoBd($objson->probeny,0);
		$this->daoGuardar->monlet1x = formatoNumericoBd($objson->monlet1x,0);
		$this->daoGuardar->monlet1y = formatoNumericoBd($objson->monlet1y,0);
		$this->daoGuardar->monlet2x = formatoNumericoBd($objson->monlet2x,0);
		$this->daoGuardar->monlet2y = formatoNumericoBd($objson->monlet2y,0);
		$this->daoGuardar->cdmx = formatoNumericoBd($objson->cdmx,0);
		$this->daoGuardar->cdmy = formatoNumericoBd($objson->cdmy,0);
		$this->daoGuardar->aniox = formatoNumericoBd($objson->aniox,0);
		$this->daoGuardar->anioy = formatoNumericoBd($objson->anioy,0);
		$this->daoGuardar->noendx = formatoNumericoBd($objson->noendx,0);
		$this->daoGuardar->noendy = formatoNumericoBd($objson->noendy,0);
		$this->daoGuardar->caddiax = formatoNumericoBd($objson->caddiax,0);
		$this->daoGuardar->caddiay = formatoNumericoBd($objson->caddiay,0);
		$this->daoGuardar->blqx = formatoNumericoBd($objson->blqx,0);
		$this->daoGuardar->blqy = formatoNumericoBd($objson->blqy,0);
		$this->daoGuardar->elabx = formatoNumericoBd($objson->elabx,0);
		$this->daoGuardar->elaby = formatoNumericoBd($objson->elaby,0);
		$this->daoGuardar->conmovx = formatoNumericoBd($objson->conmovx,0);
		$this->daoGuardar->conmovy = formatoNumericoBd($objson->conmovy,0);

		//Iniciar transacción
		DaoGenerico::iniciarTrans();
		
		$servicioEvento = new ServicioEvento();
		$servicioEvento->evento=$arrevento['evento'];
		$servicioEvento->codemp=$arrevento['codemp'];
		$servicioEvento->codsis=$arrevento['codsis'];
		$servicioEvento->nomfisico=$arrevento['nomfisico'];
		$servicioEvento->desevetra=$arrevento['desevetra'];
		
		//Insertamos la programación de pago
		$resultado = $this->daoGuardar->modificar();
						
		if (DaoGenerico::completarTrans()) 
		{
			$resultado = 1;
			$servicioEvento->tipoevento=true;
			$servicioEvento->incluirEvento(); 		
		}
		else
		{
			$arrevento ['desevetra'] = $this->daoGuardar->ErrorMsg();
			$servicioEvento->tipoevento=false;
			$servicioEvento->desevetra=$arrevento['desevetra'];
			$servicioEvento->incluirEvento();
		}  
	//liberando variables y retornando el resultado de la operacion
	unset($this->daoGuardar);	
    return $resultado;	
	}

}
?>