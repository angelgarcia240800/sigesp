<?php
class sigesp_spg_class_compromiso_causado_parcial {
	private $datemp;
	private $conexion;
	private $io_sql;

	public function sigesp_spg_class_compromiso_causado_parcial() {
		require_once("../../../shared/class_folder/class_sql.php");
		require_once("../../../shared/class_folder/sigesp_include.php");
		$in = new sigesp_include();
		$this->conexion = $in->uf_conectar();
		$this->io_sql = new class_sql($this->conexion);
		$this->datemp = $_SESSION["la_empresa"];
	}

	public function uf_obtener_compromisos($fecdes, $fechas) {

/*		$cadenaSql = 
		    "SELECT CMP.total,
		            PMV.*,
       	        CASE CMP.tipo_destino
					        WHEN 'P' THEN CMP.cod_pro 
            		  ELSE	CMP.ced_bene 
         				END AS codigo,
       					CASE CMP.tipo_destino
								  WHEN 'P' THEN (SELECT nompro FROM rpc_proveedor RPC WHERE RPC.codemp=PMV.codemp AND RPC.cod_pro=CMP.cod_pro)
          				ELSE (SELECT nombene || apebene FROM rpc_beneficiario BEN WHERE BEN.codemp=PMV.codemp AND BEN.ced_bene=CMP.ced_bene)
         				END AS nombre, 
         				CMP.tipo_destino 
						FROM spg_dt_cmp PMV 
						  INNER JOIN sigesp_cmp CMP 
						     ON PMV.codemp=CMP.codemp AND PMV.procede=CMP.procede AND PMV.comprobante=CMP.comprobante AND
                     PMV.fecha=CMP.fecha  AND PMV.codban=CMP.codban AND  PMV.ctaban=CMP.ctaban 
						  INNER JOIN spg_operaciones POP 
							   ON PMV.operacion=POP.operacion 
						WHERE PMV.codemp='{$this->datemp['codemp']}' AND
						      PMV.fecha BETWEEN '{$fecdes}' AND '{$fechas}' AND 
      						POP.comprometer=1 AND 
        					POP.causar=0 AND 
      						POP.pagar=0 and documento = 'IMVI-O-CP-20010'
						ORDER BY codigo, nombre, PMV.fecha";
*/
			$cadenaSql = 
				"SELECT 
				    spg_dt_cmp.documento, 
				  	MAX(spg_dt_cmp.procede) procede,
				  	spg_dt_cmp.codestpro1, 
				  	spg_dt_cmp.codestpro2, 
				  	spg_dt_cmp.codestpro3, 
				  	spg_dt_cmp.codestpro4, 
				  	spg_dt_cmp.codestpro5, 
				  	spg_dt_cmp.spg_cuenta,
				  	spg_dt_cmp.estcla,
				  	MAX(spg_dt_cmp.fecha) fecha, 
				  	CASE sigesp_cmp.tipo_destino
		           WHEN 'P' THEN sigesp_cmp.cod_pro 
		           ELSE sigesp_cmp.ced_bene 
				  	END AS codigo,
						CASE sigesp_cmp.tipo_destino
			    	   WHEN 'P' THEN MAX(rpc_proveedor.nompro)
			    	   ELSE MAX(rpc_beneficiario.nombene || rpc_beneficiario.apebene)
				  	END AS nombre, 
				  	sigesp_cmp.tipo_destino, 
				  	SUM(spg_dt_cmp.monto) AS monto
		   FROM 
				  	spg_dt_cmp, 
				  	sigesp_cmp, 
				  	spg_operaciones,
				  	rpc_beneficiario,
				  	rpc_proveedor
		   WHERE 
				  	spg_dt_cmp.codemp = sigesp_cmp.codemp AND
				  	spg_dt_cmp.procede = sigesp_cmp.procede AND
				  	spg_dt_cmp.comprobante = sigesp_cmp.comprobante AND
				  	spg_dt_cmp.codban = sigesp_cmp.codban AND
				  	spg_dt_cmp.ctaban = sigesp_cmp.ctaban AND
				  	spg_dt_cmp.operacion = spg_operaciones.operacion AND
				  	sigesp_cmp.ced_bene = rpc_beneficiario.ced_bene AND
				  	sigesp_cmp.cod_pro = rpc_proveedor.cod_pro AND
				  	spg_operaciones.comprometer = 1 AND 
				  	spg_operaciones.causar = 0 AND 
				  	spg_operaciones.pagar = 0
		   GROUP BY 
		        sigesp_cmp.tipo_destino, 
		        codigo, 
		        spg_dt_cmp.documento, 
		        spg_dt_cmp.codestpro1, 
		        spg_dt_cmp.codestpro2, 
				  	spg_dt_cmp.codestpro3, 
				  	spg_dt_cmp.codestpro4, 
				  	spg_dt_cmp.codestpro5, 
				  	spg_dt_cmp.estcla,
		        spg_dt_cmp.spg_cuenta
		   ORDER BY
		        sigesp_cmp.tipo_destino, 
		        codigo, 
		        spg_dt_cmp.documento, 
		        spg_dt_cmp.codestpro1, 
		        spg_dt_cmp.codestpro2, 
		  			spg_dt_cmp.codestpro3, 
		  			spg_dt_cmp.codestpro4, 
		  			spg_dt_cmp.codestpro5, 
		  			spg_dt_cmp.estcla,
		        spg_dt_cmp.spg_cuenta";
        



/*					"SELECT 
  						spg_dt_cmp.documento, 
  						MAX(spg_dt_cmp.procede) procede,
  						MAX(spg_dt_cmp.codestpro1) codestpro1, 
  						MAX(spg_dt_cmp.codestpro2) codestpro2, 
  						MAX(spg_dt_cmp.codestpro3) codestpro3, 
  						MAX(spg_dt_cmp.codestpro4) codestpro4, 
  						MAX(spg_dt_cmp.codestpro5) codestpro5, 
  						MAX(spg_dt_cmp.spg_cuenta) spg_cuenta,
  						MAX(spg_dt_cmp.estcla) estcla,
  						MIN(spg_dt_cmp.fecha) fecha, 
  						CASE sigesp_cmp.tipo_destino
     						WHEN 'P' THEN sigesp_cmp.cod_pro 
     						ELSE sigesp_cmp.ced_bene 
  						END AS codigo,
							CASE sigesp_cmp.tipo_destino
    						WHEN 'P' THEN MAX(rpc_proveedor.nompro)
    						ELSE MAX(rpc_beneficiario.nombene || rpc_beneficiario.apebene)
  						END AS nombre, 
  						sigesp_cmp.tipo_destino, 
  						SUM(spg_dt_cmp.monto) AS monto
						FROM 
  						spg_dt_cmp, 
  						sigesp_cmp, 
  						spg_operaciones,
  						rpc_beneficiario,
  						rpc_proveedor
						WHERE 
  						spg_dt_cmp.codemp = sigesp_cmp.codemp AND
  						spg_dt_cmp.procede = sigesp_cmp.procede AND
  						spg_dt_cmp.comprobante = sigesp_cmp.comprobante AND
  						spg_dt_cmp.codban = sigesp_cmp.codban AND
  						spg_dt_cmp.ctaban = sigesp_cmp.ctaban AND
  						spg_dt_cmp.operacion = spg_operaciones.operacion AND
  						sigesp_cmp.ced_bene = rpc_beneficiario.ced_bene AND
  						sigesp_cmp.cod_pro = rpc_proveedor.cod_pro AND
  						spg_operaciones.comprometer = 1 AND 
  						spg_operaciones.causar = 0 AND 
  						spg_operaciones.pagar = 0
						GROUP BY sigesp_cmp.tipo_destino, codigo, spg_dt_cmp.documento, spg_dt_cmp.spg_cuenta
						ORDER BY sigesp_cmp.tipo_destino, codigo, spg_dt_cmp.documento, spg_dt_cmp.spg_cuenta";

//  						spg_dt_cmp.fecha BETWEEN '{$fecdes}' AND '{$fechas}' AND 

*/

						
//print $cadenaSql."<br /><br />";
//die();

		return $this->io_sql->select($cadenaSql);
	}

	public function uf_buscar_causado($procede, $documento, $spg_cuenta, $codestpro1, $estcla, $codestpro2, $codestpro3, $codestpro4, $codestpro5) 
	{
		$resultado = array();
		$cadenaSql = 
		    "SELECT PMV.procede, 
		            PMV.comprobante as documento, 
		            PMV.monto, 
		            PMV.spg_cuenta, 
		            PMV.codestpro1, 
		            PMV.estcla, 
		            PMV.codestpro2, 
		            PMV.codestpro3, 
		            PMV.codestpro4, 
		            PMV.codestpro5
				   FROM spg_dt_cmp PMV 
							INNER JOIN spg_operaciones POP 
							   ON PMV.operacion=POP.operacion 
						WHERE PMV.codemp='{$this->datemp['codemp']}' AND
      						PMV.documento='{$documento}' AND
      						PMV.spg_cuenta='{$spg_cuenta}' AND
      						PMV.codestpro1='{$codestpro1}' AND 
      						PMV.estcla='{$estcla}' AND 
      						PMV.codestpro2='{$codestpro2}' AND 
      						PMV.codestpro3='{$codestpro3}' AND 
      						PMV.codestpro4='{$codestpro4}' AND 
      						PMV.codestpro5='{$codestpro5}' AND 
      						POP.comprometer=0 AND 
      						POP.causar=1 AND 
      						POP.pagar=0"; 

//      						PMV.procede_doc='{$procede}' AND 

      						  
		  //print $cadenaSql."<br /><br />";
		$data_causado  = $this->io_sql->select($cadenaSql);
		$total_causado = 0;
		while(!$data_causado->EOF){
			$total_causado = $total_causado + $data_causado->fields['monto'];
			$data_causado->MoveNext();
		}
		$data_causado->MoveFirst();

		$resultado[0] = $total_causado;
		$resultado[1] = $data_causado;

		return $resultado;
	}

	public function uf_buscar_pagado($procede, $documento, $spg_cuenta, $codestpro1, $estcla, $codestpro2, $codestpro3, $codestpro4, $codestpro5) {

		$cadenaSql = "SELECT PMV.procede, PMV.comprobante as documento, PMV.monto, PMV.spg_cuenta, PMV.codestpro1, PMV.estcla, PMV.codestpro2, PMV.codestpro3, PMV.codestpro4, PMV.codestpro5
						FROM spg_dt_cmp PMV 
							INNER JOIN spg_operaciones POP ON PMV.operacion=POP.operacion 
						WHERE PMV.codemp='{$this->datemp['codemp']}' AND
      						  PMV.procede_doc='{$procede}' AND 
      						  PMV.documento='{$documento}' AND
      						  PMV.spg_cuenta='{$spg_cuenta}' AND
      						  PMV.codestpro1='{$codestpro1}' AND 
      						  PMV.estcla='{$estcla}' AND 
      						  PMV.codestpro2='{$codestpro2}' AND 
      						  PMV.codestpro3='{$codestpro3}' AND 
      						  PMV.codestpro4='{$codestpro4}' AND 
      						  PMV.codestpro5='{$codestpro5}' AND POP.comprometer=0 AND POP.causar=0 AND POP.pagar=1";
      						  
      						  
		return $this->io_sql->select($cadenaSql);
	}

	public function uf_buscar_anulado($procede, $documento, $spg_cuenta, $codestpro1, $estcla, $codestpro2, $codestpro3, $codestpro4, $codestpro5) {
		$ld_monto  = 0;
		$cadenaSql = "SELECT PMV.procede, PMV.documento as documento, PMV.monto, PMV.spg_cuenta, PMV.codestpro1, PMV.estcla, PMV.codestpro2, PMV.codestpro3, PMV.codestpro4, PMV.codestpro5
						FROM spg_dt_cmp PMV 
							INNER JOIN spg_operaciones POP ON PMV.operacion=POP.operacion 
						WHERE PMV.codemp='{$this->datemp['codemp']}' AND
      						   PMV.procede='SCBBAH' AND
						      PMV.procede_doc='{$procede}' AND 
      						  PMV.documento='{$documento}' AND
      						  PMV.spg_cuenta='{$spg_cuenta}' AND
      						  PMV.codestpro1='{$codestpro1}' AND 
      						  PMV.estcla='{$estcla}' AND 
      						  PMV.codestpro2='{$codestpro2}' AND 
      						  PMV.codestpro3='{$codestpro3}' AND 
      						  PMV.codestpro4='{$codestpro4}' AND 
      						  PMV.codestpro5='{$codestpro5}' AND POP.comprometer=0 AND POP.causar=0 AND POP.pagar=1";
		$data_anulado = $this->io_sql->select($cadenaSql);

		if(!$data_anulado->EOF){
			$ld_monto = $data_anulado->fields['monto'];
		}

		return $ld_monto;
	}

}