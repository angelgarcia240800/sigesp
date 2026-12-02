<?php
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_fabricadao.php');
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv.'/modelo/servicio/sss/sigesp_srv_sss_ievento.php');
require_once ($dirsrv.'/modelo/sss/sigesp_dao_sss_registroeventos.php');
require_once ($dirsrv.'/modelo/sss/sigesp_dao_sss_registrofallas.php');

class ServicioEvento implements IEvento 
{
	public $mensaje; 
	public $valido; 
	public $evento;
	public $tipoevento; 
	public $codemp;
	public $codsis;
	public $nomfisico;
	public $desevetra;
	
		
	public function ServicioEvento() 
	{
		$this->mensaje = '';
		$this->valido = true;
	}

	public function incluirEvento()
	{
		if($this->tipoevento)
		{
			$objEvento = new RegistroEventos();
		}
		else
		{
			$objEvento = new RegistroFallas();
		}
		// Registro del Evento
		$objEvento->codemp = $this->codemp;
		$objEvento->codsis = $this->codsis;
		$objEvento->nomfisico = $this->nomfisico;
		$objEvento->evento = $this->evento;
		$objEvento->desevetra = $this->desevetra;
		$objEvento->incluir();
		unset($objEvento);
	}	
}
?>