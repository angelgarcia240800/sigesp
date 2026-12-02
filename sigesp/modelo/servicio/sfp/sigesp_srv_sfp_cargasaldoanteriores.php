<?php
$dirsrvsfp = "";
$dirsrvsfp = dirname(__FILE__);
$dirsrvsfp = str_replace("\\","/",$dirsrvsfp);
$dirsrvsfp = str_replace("/modelo/servicio/sfp","",$dirsrvsfp);
require_once ($dirsrvsfp."/base/librerias/php/general/sigesp_lib_fabricadao.php");
//require_once ($dirsrvsfp."/modelo/servicio/sfp/sigesp_srv_sfp_icargasaldocontable.php");

class ServicioCargaSaladoAnterior {
	private $daoSaldoAnterior;
	
	public function ServicioCargaSaladoAnterior() {
		$this->daoSaldoAnterior = null;
	}
	
	public function buscarCuentas($codemp, $anPresupuesto) {
		/* OJO HAY QUE REVISAR ESTA CONSULTA
		 * SE COLOCO EL SUBSTRING RIGIDO SUPUESTAMENTE DEBERIA 
		 * BUSCAR LA LONGITUD DEL FORMATO DEL PLAN DE CUENTA 
		 */
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSql         = "select sigesp_sfp_plancuentas.monto_anreal,
									 sigesp_sfp_plancuentas.estatus,
									 sigesp_sfp_plancuentas.monto_anest,
									 sigesp_sfp_plancuentas.sig_cuenta as codcuenta,
									 sigesp_sfp_plancuentas.denominacion as dencuenta,
									 sigesp_sfp_plancuentas.estatus,
									 s1.denominacion as dendebe,
									 s2.denominacion as denhaber,
									 s1.sc_cuenta as codigodebe,
									 s2.sc_cuenta as codigohaber,
									 coalesce(sigesp_sfp_asociacion.codcaif,'No Disponible') as codcaif ,
									 coalesce(sigesp_sfp_asociacion.codcaif,'No Aplica')  as codvardebe,
									 coalesce(s3.desplacaif,caif1.desplacaif)  as denvardebe,
									 coalesce(sigesp_sfp_asociacion.codcaif_haber,'No Aplica') as codvarhaber ,
									 coalesce(s4.desplacaif,'No Aplica') as denvarhaber 	
								from sigesp_sfp_plancuentas 
									inner join sigesp_sfp_asociacion on substr(sigesp_sfp_plancuentas.sig_cuenta,1,9)=sigesp_sfp_asociacion.sig_cuenta 
									left outer join sigesp_plan_unico_caif as caif1 on caif1.codplacaif=sigesp_sfp_asociacion.codcaif
									inner join sigesp_sfp_plan_unico s1 on s1.sc_cuenta=sigesp_sfp_asociacion.sc_cuenta 
									inner join sigesp_sfp_plan_unico s2 on s2.sc_cuenta=sigesp_sfp_asociacion.sc_cuenta_haber 
									left outer join sigesp_plan_unico_caif s3 on s3.codplacaif=sigesp_sfp_asociacion.codcaif
									left outer join sigesp_plan_unico_caif s4 on s4.codplacaif=sigesp_sfp_asociacion.codcaif_haber
								where sigesp_sfp_plancuentas.codemp='{$codemp}' and 
									  sigesp_sfp_plancuentas.ano_presupuesto={$anPresupuesto} and 
									  sigesp_sfp_plancuentas.estatus='C'
								order by sigesp_sfp_plancuentas.sig_cuenta asc";		
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		return $dataSet;
	}
	
	public function guardarMontos($codemp, $anPresupuesto, $arrJson) {
		$procesado = true;
		DaoGenerico::iniciarTrans();
		foreach ($arrJson as $cuenta) {
			$filtro = "codemp='{$codemp}' AND ano_presupuesto={$anPresupuesto} and sig_cuenta='{$cuenta->sig_cuenta}'";
			$this->daoSaldoAnterior = FabricaDao::CrearDAO('C', 'sigesp_sfp_plancuentas', null, $filtro);
			$this->daoSaldoAnterior->monto_anest  = formatoNumericoBd($cuenta->monto_anest);
			$this->daoSaldoAnterior->monto_anreal = formatoNumericoBd($cuenta->monto_anreal);
			if(!$this->daoSaldoAnterior->modificar()){
				break;
			}
		}
		
				
		if (!DaoGenerico::completarTrans()) {
			$procesado = false;
		}
		    	
		return $procesado;
	}
}
?>