<?php
$dirsrvscb = "";
$dirsrvscb = dirname(__FILE__);
$dirsrvscb = str_replace("\\","/",$dirsrvscb);
$dirsrvscb = str_replace("/modelo/servicio/scb","",$dirsrvscb); 
require_once ($dirsrvscb."/base/librerias/php/general/sigesp_lib_fabricadao.php");
require_once ($dirsrvscb."/modelo/servicio/scb/sigesp_srv_scb_ireverso_entregach.php");
require_once ($dirsrvscb."/modelo/servicio/sss/sigesp_srv_sss_evento.php");


/**
 * @author Ingeniero Domingo Calicchio
 * @desc clase que sirve a la pantalla parametro de clasificacion, esta implementa
 *       la logica del negocio y maneja los recursos de base de datos
 */
class servicioCheque implements ireverso_entregach 
{
	private $daoCheques;
	private $daoRegistroEvento;
	private $daoRegistroFalla;
	public  $mensaje; 
	public  $valido; 
	
	public function servicioCheque() 
	{
		$this->daoCheques = null;
		$this->daoRegistroEvento = null;
		$this->daoRegistroFalla  = null;
		$this->mensaje = '';
		$this->valido = true;
	}
		
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function cargarDatos($codemp, $as_tipproben, $as_codproben, $ls_cedula, $ls_nombre)
	{
		$ls_cadaux = "";
	  	$ls_sqlaux = "";
	  	
		if($as_tipproben=='P')
		{
			if (!empty($as_codproben))
			   {
			     $ls_sqlaux = " AND scb_movbco.cod_pro = '".$as_codproben."' ";
			   }

			$cadenasql = " 	SELECT 	scb_movbco.numdoc as numdoc, scb_movbco.conmov as conmov, scb_movbco.fecmov as fecmov, ".
						 " 			scb_movbco.monto as monto, scb_movbco.chevau as chevau, scb_movbco.codban as codban, ".
						 " 			scb_banco.nomban as nomban, scb_movbco.ctaban as ctaban, scb_ctabanco.dencta as dencta, ". 
						 " 			scb_movbco.cod_pro as codproben, rpc_proveedor.nompro as nomproben ".
						 " 	FROM scb_movbco, scb_banco, scb_ctabanco, rpc_proveedor ".
						 " 	WHERE scb_movbco.estmov='C' ".
						 " 	AND (scb_movbco.estbpd='P' OR scb_movbco.estbpd='D' OR scb_movbco.estbpd='M') ".
						 " 	AND scb_movbco.estimpche=1 ".
						 " 	AND scb_movbco.codope='CH' ".
						 " 	AND scb_movbco.emicheproc=1 $ls_sqlaux ".					   
						 " 	AND scb_movbco.tipo_destino='P' ".
						 " 	AND scb_movbco.codemp = '".$codemp."' ".
					     " 	AND scb_movbco.emicheced like '%$ls_cedula%' ". 
					     " 	AND scb_movbco.emichenom like '%$ls_nombre%' ".
						 " 	AND scb_movbco.codban = scb_banco.codban ". 
						 " 	AND scb_movbco.ctaban=scb_ctabanco.ctaban ".
						 " 	AND scb_movbco.cod_pro=rpc_proveedor.cod_pro ".
						 " 	AND scb_movbco.codemp = scb_banco.codemp ".
						 " 	AND scb_ctabanco.codemp=scb_movbco.codemp ".
						 " 	AND rpc_proveedor.codemp = scb_movbco.codemp";
		}
		elseif($as_tipproben=='B')
		{
			if (!empty($as_codproben))
			   {
			     $ls_sqlaux = " AND trim(scb_movbco.ced_bene)= trim('".$as_codproben."') ";
			   }
			
			$cadenasql = " 	SELECT 	scb_movbco.numdoc as numdoc, scb_movbco.conmov as conmov, scb_movbco.fecmov as fecmov, ".
						 "			scb_movbco.monto as monto, scb_movbco.chevau as chevau, scb_movbco.codban as codban, ".
						 "			scb_banco.nomban as nomban, scb_movbco.ctaban as ctaban, scb_ctabanco.dencta as dencta, ". 
						 "			scb_movbco.ced_bene as codproben, rpc_beneficiario.nombene as nomproben ".
						 " 	FROM scb_movbco, scb_banco, scb_ctabanco, rpc_beneficiario ".
						 "	WHERE scb_movbco.estmov='C' ".
						 " 	AND (scb_movbco.estbpd='P' OR scb_movbco.estbpd='D' OR scb_movbco.estbpd='M') ".
						 "	AND scb_movbco.estimpche=1 ".
						 "	AND scb_movbco.codope='CH' ".
						 "	AND scb_movbco.emicheproc=1 $ls_sqlaux ". 							
						 "	AND scb_movbco.tipo_destino='B' ".
						 " 	AND scb_movbco.codemp = '".$codemp."' ". 
						 " 	AND scb_movbco.emicheced like '%$ls_cedula%' ".
						 "	AND scb_movbco.emichenom like '%$ls_nombre%' ".
						 "	AND scb_movbco.codban = scb_banco.codban ".
						 "	AND scb_movbco.ctaban=scb_ctabanco.ctaban ".
						 "	AND scb_movbco.ced_bene=rpc_beneficiario.ced_bene ". 
						 "	AND scb_movbco.codemp = scb_banco.codemp ".
						 "	AND scb_ctabanco.codemp=scb_movbco.codemp ".
						 "	AND rpc_beneficiario.codemp = scb_movbco.codemp";
		}
		else
		{
			$cadenasql = " 	SELECT 	scb_movbco.numdoc as numdoc, scb_movbco.conmov as conmov, scb_movbco.fecmov as fecmov, ".
						 "			scb_movbco.monto as monto, scb_movbco.chevau as chevau, scb_movbco.codban as codban, ".
						 "			scb_banco.nomban as nomban, scb_movbco.ctaban as ctaban, scb_ctabanco.dencta as dencta, ".
						 "			scb_movbco.ced_bene as codproben, rpc_beneficiario.nombene as nomproben ".
						 " 	FROM  scb_movbco, scb_banco, scb_ctabanco, rpc_beneficiario ".
						 "	WHERE scb_movbco.estmov='C' ". 
						 "	AND (scb_movbco.estbpd='D') OR (scb_movbco.estbpd='M') ".
						 "	AND scb_movbco.estimpche=1 ".
						 "	AND scb_movbco.codope='CH' ".   
						 "	AND scb_movbco.codban = scb_banco.codban ".
						 "	AND scb_movbco.ctaban=scb_ctabanco.ctaban ".
						 "	AND scb_movbco.ced_bene=rpc_beneficiario.ced_bene ". 
						 "	AND scb_movbco.ced_bene= '".$as_codproben."' ".
						 "	AND tipo_destino='-' ". 
						 "	AND emicheproc=1 ".
						 "	AND scb_movbco.codemp = '".$codemp."' ".
						 "	AND scb_movbco.codemp = scb_banco.codemp ".
						 "	AND scb_ctabanco.codemp=scb_movbco.codemp ".
						 "	AND rpc_beneficiario.codemp = scb_movbco.codemp ". 
						 "	AND emicheced like '%$ls_cedula%' ".
						 "	AND emichenom like '%$ls_nombre%'";
		}
		//echo $cadenasql;
		//break;
		$conexionbd = ConexionBaseDatos::getInstanciaConexion();
		$resultado = $conexionbd->Execute ( $cadenasql );
		if ($resultado===false)
		{
			$mensaje .= '  ->'.$conexionbd->ErrorMsg();
		}
		else
		return $resultado;
	}
		
	/* (non-PHPdoc)
	 * @see modelo/servicio/rpc/iparametroclasificacion::buscarParametros()
	 */
	public function guardarDatos($as_tipproben, $as_codproben, $as_cedula, $as_nombre, $ad_fechaentrega, $as_numdoc, $as_codban, $as_ctaban, $ai_procesado)
	{
		$resultado = 0;
		$ls_codemp   = $_SESSION["la_empresa"]["codemp"];
	    $ls_codusu   = $_SESSION["la_logusr"];
		//$arrCheques = $objson->arregloCheque;
		//$total = count($arrCheques);
		
		//Creación del Dao con la tabla y campos a insertar.
		$this->daoProcesar=FabricaDao::CrearDAO("C","scb_movbco");
		$this->daoProcesar->codemp       = $ls_codemp;
		$this->daoProcesar->codusu       = $ls_codusu;
		$this->daoProcesar->tipo_destino = $as_tipproben;
		if ($as_tipproben == 'P')
		{
			$this->daoProcesar->cod_pro  = $as_codproben;
		}
		else
		{
			$this->daoProcesar->ced_bene = $as_codproben;
		}
		$this->daoProcesar->numdoc		 = $as_numdoc;
		$this->daoProcesar->codban		 = $as_codban;
		$this->daoProcesar->ctaban		 = $as_ctaban;
		$this->daoProcesar->emicheced    = ''; 
		$this->daoProcesar->emichenom    = '';
		$this->daoProcesar->emichefec    = '1900-01-01'; 
		$this->daoProcesar->emicheproc   = $ai_procesado;
		$this->daoProcesar->estcondoc 	 = 'C';
		
		//Iniciar transacción
		DaoGenerico::iniciarTrans();
		
		//Insertamos la programación de pago
		$resultado = $this->daoProcesar->modificar();
		
		/*if ($total > 0)
		{
			foreach ($arrCheques as $arreglo)
			{
				$this->daoProcesar->setData($arreglo);
				$this->daoProcesar->numdoc = $numdoc;
				$this->daoProcesar->codban = $codban;
				$this->daoProcesar->ctaban = $ctaban;
			}
		}*/
		
		$servicioEvento = new ServicioEvento();
		$servicioEvento->evento=$arrevento['evento'];
		$servicioEvento->codemp=$arrevento['codemp'];
		$servicioEvento->codsis=$arrevento['codsis'];
		$servicioEvento->nomfisico=$arrevento['nomfisico'];
		$servicioEvento->desevetra=$arrevento['desevetra'];
		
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