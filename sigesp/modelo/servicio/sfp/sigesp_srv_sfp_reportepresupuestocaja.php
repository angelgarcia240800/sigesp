<?php
$dirsrvsfp = "";
$dirsrvsfp = dirname(__FILE__);
$dirsrvsfp = str_replace("\\","/",$dirsrvsfp);
$dirsrvsfp = str_replace("/modelo/servicio/sfp","",$dirsrvsfp);
require_once ($dirsrvsfp."/base/librerias/php/general/sigesp_lib_funciones.php");
require_once ($dirsrvsfp."/modelo/servicio/sfp/sigesp_srv_sfp_estadoresultado.php");
require_once ($dirsrvsfp."/modelo/servicio/sfp/sigesp_srv_sfp_plancuenta.php");

class ServicioReportePresupuestoCaja {
	private $servicioEstadoResultado;
	private $servicioPlanCuenta;
	
	public function ServicioReportePresupuestoCaja() {
		$this->servicioEstadoResultado = new ServicioEstadoResultado();
		$this->servicioPlanCuenta      = new ServicioPlanCuenta();
	}
	
	public function obtenerSaldoTotalIngreso($codemp, $annoPresupuesto, $cuenta) {
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cuentasinceros=uf_spg_cuenta_sin_cero(trim($cuenta));
		
		$cadenaSql = "select sigesp_plan_unico_re.denominacion,
							 COALESCE((select sum(monto_anest) from sigesp_sfp_plancuentas where codemp='{$codemp}' and ano_presupuesto='{$annoPresupuesto}' and sig_cuenta like '{$cuentasinceros}%'),0000) as anestimado ,
							 COALESCE((select sum(monto_anreal)  from sigesp_sfp_plancuentas where codemp='{$codemp}' and ano_presupuesto='{$annoPresupuesto}' and sig_cuenta like '{$cuentasinceros}%'),0000) as anreal,
							 {$cuenta} as codcuenta,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then enero when cuentaporcobrar<>'' or cuentaporcobrar is not null then enerocob end),0000) as enero,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then febrero when cuentaporcobrar<>'' or cuentaporcobrar is not null then febrerocob end),000) as febrero,
					 		 COALESCE(sum(marzo),000)+COALESCE(sum(marzocob),000) as marzo , 
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then abril when cuentaporcobrar<>'' or cuentaporcobrar is not null then abrilcob end),000) as abril,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then mayo when cuentaporcobrar<>'' or cuentaporcobrar is not null then mayocob end),000) as mayo,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then junio when cuentaporcobrar<>'' or cuentaporcobrar is not null then juniocob end),000) as junio,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then julio when cuentaporcobrar<>'' or cuentaporcobrar is not null then juliocob end),0000) as julio, 
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then agosto when cuentaporcobrar<>'' or cuentaporcobrar is not null then agostocob end),000) as agosto,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then septiembre when cuentaporcobrar<>'' or cuentaporcobrar is not null then septiembrecob end),000) as septiembre, 
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then octubre when cuentaporcobrar<>'' or cuentaporcobrar is not null then octubrecob end),000) as octubre,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then noviembre when cuentaporcobrar<>'' or cuentaporcobrar is not null then noviembrecob end),000) as noviembre,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then noviembre when cuentaporcobrar<>'' or cuentaporcobrar is not null then noviembrecob end),000) as diciembre,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then enero+febrero when cuentaporcobrar<>'' or cuentaporcobrar is not null then enerocob+febrerocob end),0000) as bimestre1,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then marzo+abril when cuentaporcobrar<>'' or cuentaporcobrar is not null then marzocob+abrilcob end),000) as bimestre2,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then mayo+junio when cuentaporcobrar<>'' or cuentaporcobrar is not null then mayocob+juniocob end),000) as bimestre3, 
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then julio+agosto when cuentaporcobrar<>'' or cuentaporcobrar is not null then juliocob+agostocob end),000) as bimestre4,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then septiembre+octubre when cuentaporcobrar<>'' or cuentaporcobrar is not null then septiembrecob+octubrecob end),000) as bimestre5,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then noviembre+diciembre when cuentaporcobrar<>'' or cuentaporcobrar is not null then noviembrecob+diciembrecob end),000) as bimestre6,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then enero+febrero+marzo when cuentaporcobrar<>'' or cuentaporcobrar is not null then enerocob+febrerocob+marzocob end),0000) as trimestre1,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then abril+mayo+junio when cuentaporcobrar<>'' or cuentaporcobrar is not null then abrilcob+mayocob+juniocob end),000) as trimestre2,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then julio+agosto+septiembre when cuentaporcobrar<>'' or cuentaporcobrar is not null then juliocob+agostocob+septiembrecob end),000) as trimestre3, 
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then octubre+noviembre+diciembre when cuentaporcobrar<>'' or cuentaporcobrar is not null then octubrecob+noviembrecob+diciembrecob end),000) as trimestre4,
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then enero+febrero+marzo+abril+mayo+junio when cuentaporcobrar<>'' or cuentaporcobrar is not null then enerocob+febrerocob+marzocob+abrilcob+mayocob+juniocob end),0000) as semestre1, 
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then julio+agosto+septiembre+octubre+noviembre+diciembre when cuentaporcobrar<>'' or cuentaporcobrar is not null then juliocob+agostocob+septiembrecob+octubrecob+noviembrecob+diciembrecob end),000) as semestre2,			 
					 		 COALESCE(sum(case when cuentaporcobrar='' or cuentaporcobrar isnull  then enero+febrero+marzo+abril+mayo+junio+julio+agosto+septiembre+octubre+noviembre+diciembre when cuentaporcobrar<>'' or cuentaporcobrar is not null then enerocob+febrerocob+marzocob+abrilcob+mayocob+juniocob+juliocob+agostocob+septiembrecob+octubrecob+noviembrecob+diciembrecob end),000) as montoglobal 
					 	from spe_plan_ingr 
					 		inner join sigesp_plan_unico_re on substr(spe_plan_ingr.sig_cuenta,1,9)=sigesp_plan_unico_re.sig_cuenta 
					 	where codemp='{$codemp}' and ano_presupuesto={$annoPresupuesto} and 
					 	      spe_plan_ingr.sig_cuenta like '{$cuentasinceros}%' and  spe_plan_ingr.sig_cuenta not like '31101%' 
					 	group by sigesp_plan_unico_re.denominacion";		
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		return $dataSet;
	}
	
	public function buscarSaldoEgEstRes($codemp, $anPresupuesto) {
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSql         = "select COALESCE((select sum(monto_anest) from sigesp_sfp_plancuentas where codemp='{$codemp}' and ano_presupuesto='{$anPresupuesto}' and sig_cuenta like '401%' or sig_cuenta like '402%' or sig_cuenta like '403%' or sig_cuenta like '407%' or sig_cuenta like '404%' or sig_cuenta like '405%'),0000) as anestimadogas ,
		                             COALESCE((select sum(monto_anreal) from sigesp_sfp_plancuentas where codemp='{$codemp}' and ano_presupuesto='{$anPresupuesto}' and sig_cuenta like '401%' or sig_cuenta like '402%' or sig_cuenta like '403%' or sig_cuenta like '407%' or sig_cuenta like '404%' or sig_cuenta like '405%'),0000) as anrealgas, 
		                             COALESCE(sum((enero+febrero+marzo)),0000) as trimestre1gas,
		                             COALESCE(sum((abril+mayo+junio)),000) as trimestre2gas,
		                             COALESCE(sum((julio+agosto+septiembre)),000) as trimestre3gas, 
		                             COALESCE(sum((octubre+noviembre+diciembre)),000) as trimestre4gas,
			  						 COALESCE(sum(enero),0000) as enerog,COALESCE(sum(febrero),000)as febrerog,
			  						 COALESCE(sum(marzo),000) as marzog , 
			  						 COALESCE(sum(abril),000) as abrilg,
			  						 COALESCE(sum(mayo),000)as mayog,
			  						 COALESCE(sum(junio),000) as juniog,
			  						 COALESCE(sum(julio),0000)as juliog ,
			  						 COALESCE(sum(agosto),000) as agostog,
			  						 COALESCE(sum(septiembre),000) as septiembreg, 
			  						 COALESCE(sum(octubre),000) as octubreg,
			  						 COALESCE(sum(noviembre),000) as noviembreg,
			  						 COALESCE(sum(diciembre),000) as diciembreg,
			  						 COALESCE(sum((enero+febrero)),0000) as bimestre1g,
			  						 COALESCE(sum((marzo+abril)),000) as bimestre2g,
			  						 COALESCE(sum((mayo+junio)),000) as bimestre3g, 
			  						 COALESCE(sum((julio+agosto)),000) as bimestre4g,
			  						 COALESCE(sum((septiembre+octubre)),000) as bimestre5g,
			  						 COALESCE(sum((noviembre+diciembre)),000) as bimestre6g,	
			   						 COALESCE(sum((enero+febrero+marzo+abril+mayo+junio)),0000) as semestre1g, 
			   						 COALESCE(sum((julio+agosto+septiembre+octubre+noviembre+diciembre)),000) as semestre2g,
			  						 COALESCE(sum((enero+febrero+marzo+abril+mayo+junio+julio+agosto+septiembre+octubre+noviembre+diciembre)),000) as montoglobalgas 
			  					from  spe_int_cuentas 
			  					where codemp='{$codemp}' and ano_presupuesto={$anPresupuesto} and 
			  					      (spe_int_cuentas.sig_cuenta like '401%' or spe_int_cuentas.sig_cuenta like '402%' or 
			  					      spe_int_cuentas.sig_cuenta like '403%' or spe_int_cuentas.sig_cuenta like '407%' or 
			  					      spe_int_cuentas.sig_cuenta like '404%' or spe_int_cuentas.sig_cuenta like '405%' or 
			  					      spe_int_cuentas.sig_cuenta like '411%' or spe_int_cuentas.sig_cuenta like '40806%' or 
			  					      spe_int_cuentas.sig_cuenta like '40802%' or spe_int_cuentas.sig_cuenta like '40803%' or 
			  					      spe_int_cuentas.sig_cuenta like '40808%' or spe_int_cuentas.sig_cuenta like '40899%')";		
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		return $dataSet;
	}
	
	public function buscarSaldoIncial($codemp, $annoPresupuesto, $cuenta) {
		$conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
		$cadenaSql         = "select COALESCE(sum(monto_anreal),000) as saldoinicialpasin, COALESCE(sum(monto_anest),000) as saldoinicialtri1  
								from sigesp_sfp_saldoscon 
								where sc_cuenta like '{$cuenta}%' and ano_presupuesto={$annoPresupuesto} and codemp='{$codemp}'";		
		$dataSet  = $conexionBaseDatos->Execute ( $cadenaSql );
		unset($conexionBaseDatos);
		return $dataSet;
	}
	
	public function reportePresupuestoCaja($codemp, $anPresupuesto){
	
		$la_cuenta[18]=array();
		// ----> 1.  INGRESOS CORRIENTES
		$la_cuenta[0]["cuenta"]='300000000';
		$la_cuenta[1]["cuenta"]='305010000';
		$la_cuenta[2]["cuenta"]='301090000';
		$la_cuenta[3]["cuenta"]='408070000'; // ---> Menos Descuentos, Bonificaciones y Devoluciones
        // ---> Ventas Netas
        $la_cuenta[4]["cuenta"]='301000000';
		$la_cuenta[5]["cuenta"]='303000000';
		// ---> 2. GASTOS CORRIENTES
		$la_cuenta[6]["cuenta"]='305020000';
		$la_cuenta[7]["cuenta"]='306000000';
		$la_cuenta[8]["cuenta"]='307000000';
		$la_cuenta[9]["cuenta"]='308000000';
		$la_cuenta[10]["cuenta"]='309000000';
		$la_cuenta[11]["cuenta"]='311000000';
		$la_cuenta[12]["cuenta"]='312000000';
		$la_cuenta[13]["cuenta"]='313000000';
		$la_cuenta[14]["cuenta"]='400000000';
		$la_cuenta[15]["cuenta"]='401000000';
		$la_cuenta[16]["cuenta"]='402000000';
		$la_cuenta[17]["cuenta"]='404000000';
		// ---> Variación de Inventarios (Detallar)
		// ---> b. Otros Gastos Corrientes
		$la_cuenta[18]["cuenta"]='407000000';
		$la_cuenta[19]["cuenta"]='408020000';
		$la_cuenta[20]["cuenta"]='408030000';
		$la_cuenta[21]["cuenta"]='408060000';
		$la_cuenta[22]["cuenta"]='408080000';
		$la_cuenta[23]["cuenta"]='408990000';
		$la_cuenta[24]["cuenta"]='408080000';
		$la_cuenta[25]["cuenta"]='409000000';
		$la_cuenta[26]["cuenta"]='411000000';
		$la_cuenta[27]["cuenta"]='412000000';
		$la_cuenta[28]["cuenta"]='413000000';
	    
		$datastore0=array();
	    $id0=0;
		$datastore1=array();
	    $id1=0;
	    $datastore2=array();
	    $id2=0;
	    $datastore3=array();
	    $id3=0;
	    $datastore4=array();
	    $id4=0;
	    $datastore5=array();
	    $id5=0;
	    $datastore6=array();
	    $id6=0;
	    $datastore7=array();
	    $id7=0;
	    $datastore8=array();
	    $id8=0;
	    
		for($i=0;$i<=27;$i++){
			if($i==0){
				$resp = $this->servicioEstadoResultado->obtenerSaldo($codemp, $anPresupuesto, $la_cuenta[$i]["cuenta"]);
				if($resp!=false){		  						
					$datastore0[$id0]=$this->obtenerSaldoTotalIngreso($codemp, $anPresupuesto, $la_cuenta[$i]["cuenta"]);	
			  		$id0++;
			  		$resp->Close();
				}
				unset($resp);
			}
			
			if($i==1 || $i==2){
				$cuentasinceros=uf_spg_cuenta_sin_cero($la_cuenta[$i]["cuenta"]);
				$rsGrupo = $this->servicioPlanCuenta->obtenerGrupoCuenta($cuentasinceros, $la_cuenta[$i]["cuenta"]);
				while(!$rsGrupo->EOF){
					$cuentaGrupo = $rsGrupo->fields['sig_cuenta'];
					$resp = $this->servicioEstadoResultado->obtenerSaldo($codemp, $anPresupuesto, $cuentaGrupo);
					if($resp!=false){
						$datastore1[$id1]=$resp;	
					  	$id1++;
					}
					$rsGrupo->MoveNext();
				}
				unset($rsGrupo);
			}
			
			if($i==3){
				$cuentasinceros=uf_spg_cuenta_sin_cero($la_cuenta[$i]["cuenta"]);
				$rsGrupo = $this->servicioPlanCuenta->obtenerGrupoCuenta($cuentasinceros, $la_cuenta[$i]["cuenta"]);
				while(!$rsGrupo->EOF){
					$cuentaGrupo = $rsGrupo->fields['sig_cuenta'];
					$resp = $this->servicioEstadoResultado->obtenerSaldo($codemp, $anPresupuesto, $cuentaGrupo);
					if($resp!=false){		  						
							$datastore2[$id2]=$resp;	
					  		$id2++;
					}
					$rsGrupo->MoveNext();
				}
				unset($rsGrupo);
			}
  			
  				
  			if($i>3 && $i<=5){
				$cuentasinceros=uf_spg_cuenta_sin_cero($la_cuenta[$i]["cuenta"]);
				$rsGrupo = $this->servicioPlanCuenta->obtenerGrupoCuenta($cuentasinceros, $la_cuenta[$i]["cuenta"]);
				while(!$rsGrupo->EOF){
					$cuentaGrupo = $rsGrupo->fields['sig_cuenta'];
					$resp = $this->servicioEstadoResultado->obtenerSaldo($codemp, $anPresupuesto, $cuentaGrupo);
					if($resp!=false){
						$datastore3[$id3]=$resp;	
					  	$id3++;
					}
					$rsGrupo->MoveNext();
				}
				unset($rsGrupo);	
  			}
  			
  			
			if($i>5 && $i<=7){
				$cuentasinceros=uf_spg_cuenta_sin_cero($la_cuenta[$i]["cuenta"]);
				$rsGrupo = $this->servicioPlanCuenta->obtenerGrupoCuenta($cuentasinceros, $la_cuenta[$i]["cuenta"]);
				while(!$rsGrupo->EOF){
					$cuentaGrupo = $rsGrupo->fields['sig_cuenta'];
					$resp = $this->servicioEstadoResultado->obtenerSaldo($codemp, $anPresupuesto, $cuentaGrupo);
					if($resp!=false)
					{		  						
						$datastore4[$id4]=$resp;	
				  		$id4++;
					}
					$rsGrupo->MoveNext();
				}
  				unset($rsGrupo);	
    		}
    		
    		if($i>7 && $i<=13){
    			$cuentasinceros=uf_spg_cuenta_sin_cero($la_cuenta[$i]["cuenta"]);
				$rsGrupo = $this->servicioPlanCuenta->obtenerGrupoCuenta($cuentasinceros, $la_cuenta[$i]["cuenta"]);
				while(!$rsGrupo->EOF){
					$cuentaGrupo = $rsGrupo->fields['sig_cuenta'];
					if(trim($cuentaGrupo)!="311010000"){
						$resp = $this->servicioEstadoResultado->obtenerSaldo($codemp, $anPresupuesto, $cuentaGrupo);
						if($resp!=false){
							$datastore5[$id5]=$resp;	
						  		$id5++;
						}
					}
					$rsGrupo->MoveNext();					
				}
  				unset($rsGrupo);	
    		}
    		
  			
  			if($i==14){
  				$datastore6[0]=$this->buscarSaldoEgEstRes($codemp, $anPresupuesto);
		  		$id6++;
  			}
  			
  			if($i>14 && $i<=16){
  				$cuentasinceros=uf_spg_cuenta_sin_cero($la_cuenta[$i]["cuenta"]);
  				$rsGrupo = $this->servicioPlanCuenta->obtenerGrupoCuenta($cuentasinceros, $la_cuenta[$i]["cuenta"]);
				while(!$rsGrupo->EOF){
					$cuentaGrupo = $rsGrupo->fields['sig_cuenta'];
					$resp = $this->servicioEstadoResultado->obtenerSaldo($codemp, $anPresupuesto, $cuentaGrupo);
					if($resp!=false){		  						
						$datastore7[$id7]=$resp;	
				  		$id7++;
					}
					$rsGrupo->MoveNext();
				}
				unset($rsGrupo);
  			}
  			
  			if($i>=17 && $i<=28){
  				$cuentasinceros=uf_spg_cuenta_sin_cero($la_cuenta[$i]["cuenta"]);
				$rsGrupo = $this->servicioPlanCuenta->obtenerGrupoCuenta($cuentasinceros, $la_cuenta[$i]["cuenta"]);
				while(!$rsGrupo->EOF){
					$cuentaGrupo = $rsGrupo->fields['sig_cuenta'];
					$resp = $this->servicioEstadoResultado->obtenerSaldo($codemp, $anPresupuesto, $cuentaGrupo);
					if($resp!=false)
					{		  						
						$datastore8[$id8]=$resp;	
				  		$id8++;
					}
					$rsGrupo->MoveNext();
				}
				unset($rsGrupo);
  			}
   		}	 		
		
   		if($id0==0){
			$datastore0[0] = $this->servicioEstadoResultado->obtenerDatosPorDefecto();
		}
		if($id1==0){
			$datastore1[0] = $this->servicioEstadoResultado->obtenerDatosPorDefecto();
		}	
		if($id2==0){
			$datastore2[0] = $this->servicioEstadoResultado->obtenerDatosPorDefecto();
		}
		if($id3==0)
		{
			$datastore3[0] = $this->servicioEstadoResultado->obtenerDatosPorDefecto();
		}
		if($id4==0)
		{
			$datastore4[0] = $this->servicioEstadoResultado->obtenerDatosPorDefecto();
		}
		if($id5==0)
		{
			$datastore5[0] = $this->servicioEstadoResultado->obtenerDatosPorDefecto();
		}
		if($id6==0)
		{
			$datastore6[0] = $this->servicioEstadoResultado->obtenerDatosPorDefecto();
		}
		
		if($id7==0)
		{
			$datastore7[0] = $this->servicioEstadoResultado->obtenerDatosPorDefecto();
		}
		
		if($id8==0)
		{
			$datastore8[0] = $this->servicioEstadoResultado->obtenerDatosPorDefecto();
		}
      		
   		$datastorei[0]= $this->buscarSaldoIncial($codemp, $anPresupuesto, '11101');
   		$arrDatos["datastorei"]=$datastorei;
   		$arrDatos["datos0"]=$datastore0;
		$arrDatos["datos1"]=$datastore1;
		$arrDatos["datos2"]=$datastore2;
		$arrDatos["datos3"]=$datastore3;
		$arrDatos["datos4"]=$datastore4;
		$arrDatos["datos5"]=$datastore5;
		$arrDatos["datos6"]=$datastore6;
		$arrDatos["datos7"]=$datastore7;
		$arrDatos["datos8"]=$datastore8;
  		return  $arrDatos;
	}//fin uf_spg_reportes_presupuesto_de_caja
	
}
?>