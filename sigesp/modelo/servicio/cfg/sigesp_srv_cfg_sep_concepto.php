<?php
require_once ($_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION["sigesp_sitioweb"].'/base/librerias/php/general/sigesp_lib_daogenericoplus.php');

class servicioSepConcepto extends DaoGenericoPlus
{
	private $arraydetalles = null;
	
	public function __construct()
	{
		$this->arraydetalles[0] = 'esp_sep_conceptocargos';
        parent::__construct('sep_conceptos',$this->arraydetalles);
    }
    
    function grabarConcepto($arrjson,$codemp)
	{
		$this->setData($arrjson,$codemp);
		$resultado = $this->incluirDto();
		return $resultado;
	}
	
	function eliminarConcepto($arrjson,$codemp)
	{
		$this->setData($arrjson,$codemp);
		$datosCabecera    = $arrjson->datoscabecera[0];
		$arrtabignorar[0] = 'sep_conceptos';
		$arrtabignorar[1] = 'sep_conceptocargos';
		return $this->eliminarDto(true, 'codconsep', $datosCabecera->codconsep, $arrtabignorar);
	}
}
?>