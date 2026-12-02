<?php
$dirsrv = $_SERVER['DOCUMENT_ROOT'].'/'.$_SESSION['sigesp_sitioweb'];
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_fabricadao.php');
require_once ($dirsrv.'/base/librerias/php/general/sigesp_lib_funciones.php');
require_once ($dirsrv."/modelo/servicio/soc/sigesp_srv_soc_ireporte_OrdenCompra.php");
require_once ($dirsrv."/modelo/servicio/sss/sigesp_srv_sss_evento.php");

class ServicioReporteOrdenCompra implements IReporteOrdenCompra {

	public  $mensaje; 
	public  $valido; 
	private $conexionBaseDatos; 
	private $servicioComprobante;
	private $daoReporteEvento;
	private $daoReporteOrdenCompra;
	private $daoPais;
	
	public function ServicioReporteOrdenCompra() {
		$this->mensaje = '';
		$this->valido = true;
		$this->daoReporteOrdenCompra = null;
		$this->daoRegistroEvento = null;
		$this->daoPais = null;
	}
    
    public function buscarRepOrdCom($codemp,$numordcomdes,$numordcomhas,$tipo,$codprodes,$codprohas,$fecordcomdes,$fecordcomhas,$coduniejedes,$coduniejehas,$codartdes,$codarthas,$codserdes,$codserhas,$esttip,$estemi,$estemiapro,$estcom,$estanu,$estentcom){
    	$this->conexionBaseDatos = ConexionBaseDatos::getInstanciaConexion();
    	
		if((!empty($numordcomdes)) && (!empty($numordcomhas))){
		   $criterio_a = "numordcom >='{$numordcomdes}'  AND  numordcom <='{$numordcomhas}'";
		}
		else{
		   $criterio_a ="";
		}
		if((!empty($codprodes)) && (!empty($codprohas))){
			if($criterio_a==""){
				$CA_AND="";   //CA = Criterio A
			}
			else{
				$CA_AND="  AND  ";
			}
		   $criterio_b  =  $criterio_a.$CA_AND." cod_pro >='{$codprodes}' AND  cod_pro <='{$codprohas}'";
		}
		else{
		   $criterio_b = $criterio_a;
		}
		if((!empty($fecordcomdes)) && (!empty($fecordcomhas))){
			$fecordcomdes = convertirFechaBd($fecordcomdes);
			$fecordcomhas = convertirFechaBd($fecordcomhas);
 	 	    if($criterio_b==""){
				$CB_AND="";  //CB = Criterio B
			}
			else{
				$CB_AND="  AND  ";
			}
			$criterio_c = $criterio_b.$CB_AND."  fecordcom >='{$fecordcomdes}'  AND  fecordcom <='{$fecordcomhas}'";
			 }
		else{
			$criterio_c = $criterio_b;
		}
		if(($estanucom==0) && ($estanu==0) && ($estemi==0) && ($estcom==0) && ($estemiapro==0) && ($estentcom==0)){
			$criterio_d = $criterio_c;
		}
		else{
		   if($estanucom!=0){
			  $cadena=" (  estcom = 6 ";
		   }
		   else{
			 $cadena="";
		   }
		   if($estemi!=0){
		   	  if($estemiapro!=0){
				  if($cadena!=""){
					 $cad=" OR  estcom = 1  ";
					 $cadena=$cadena.$cad;
				  }
				  else{
					  $cadena=" ( estcom = 1 ";
				  }
			  }
			  else{
				  if($cadena!=""){
					 $cad=" OR   (estcom = 1 AND estapro=0) ";
					 $cadena=$cadena.$cad;
				  }
				  else{
					  $cadena=" (  (estcom = 1 AND  estapro=0) ";
				  }
			  }
		   }
		   else{
			 $cadena=$cadena;
		   }
		   if($estemiapro!=0){
			  if($cadena!=""){
				 $cad=" OR   (estcom = 1 AND estapro=1) ";
				 $cadena=$cadena.$cad;
			  }
			  else{
				 $cadena=" (  (estcom = 1 AND  estapro=1)";
			  }
		   }
		   else{
			 $cadena=$cadena;
		   }
		   if($estcom!=0){
			  if($cadena!=""){
				 $cad=" OR   estcom = 2  ";
				 $cadena=$cadena.$cad;
			  }
			  else{
				 $cadena=" (  estcom = 2 ";
			  }
		   }
		   else{
			 $cadena=$cadena;
		   }
		   if($estanu!=0){
			  if($cadena!=""){
				 $cad=" OR   estcom = 3  ";
				 $cadena=$cadena.$cad;
			  }
			  else{
				 $cadena=" (  estcom = 3 ";
			  }
		   }
		   else{
			 $cadena=$cadena;
		   }
		   if($estentcom!=0){
			  if($cadena!=""){
				 $cad=" OR   estcom = 4  ";
				 $cadena=$cadena.$cad;
			  }
			  else{
				 $cadena=" (  estcom = 4 ";
			  }
		   }
		   else{
			   $cadena=$cadena;
		   }
		   $parentesis="   )   ";

		   if(empty($criterio_c)){
			  $CC_AND=""; //CC = Criterio C
		   }
		   else{
			  $CC_AND="   AND   ";
		   }
		   $criterio_d=$criterio_c.$CC_AND.$cadena.$parentesis;
	    }   
	    if(empty($criterio_d)){
			$CD_AND="";  //CD = Criterio D
		}
		else{
			$CD_AND="  AND  ";
		}
		if((($coduniejedes!="") && ($coduniejehas!="")) && (($numordcomdes!="") && ($numordcomhas!=""))){
			$criterio_e  =  $criterio_d.$CD_AND." soc_ordencompra.coduniadm >='{$coduniadmdes}'  AND  soc_ordencompra.coduniadm <='{$coduniadmhas}'";
		}
		else{
			if((($coduniejedes!="") && ($coduniejehas!="")) && (($numordcomdes=="") && ($numordcomhas==""))){
				$criterio_e  =  $criterio_d.$CD_AND." soc_ordencompra.coduniadm >='{$as_coduniadmdes}'  AND  soc_ordencompra.coduniadm <='{$as_coduniadmhas}'";
			}
			else{
				if(($coduniejedes=="") && ($coduniejehas=="")){
					$criterio_e = $criterio_d;
				}
			}
		}
		if(($esttip=="T") || ($esttip=="A")){
			//************************        Busqueda por Artículo  ******************************
			if(empty($criterio_e)){
				$CE_AND="";  //CD = Criterio D
			}
			else{
				$CE_AND="  AND  ";
			}
			if(($codartdes!="") && ($codarthas!="")){
				$criterio_f = $criterio_e.$CE_AND."  numordcom in (SELECT numordcom  ".                                           
																"  FROM soc_dt_bienes ".                                           
																"  WHERE codart >='{$codartdes}' AND codart<='{$codarthas}' )";
			}
			else{
				$criterio_f = $criterio_e;
			}
		}
		else{
		  $criterio_f = $criterio_e;
		}
		if(($esttip=="T") || ($esttip=="S")){
			//************************        Busqueda por Servicios  ******************************
			if(empty($criterio_f)){
				$CF_AND="";  //CD = Criterio D
			}
			else{
				$CF_AND="  AND  ";
			}
			if(($codserdes!="") && ($codserhas!="")){
				$criterio_g = $criterio_f.$CF_AND."  numordcom in (SELECT numordcom ".                                            
																"  FROM soc_dt_servicio ".                                          
																"  WHERE codser >='{$codserdes}' AND codser<='{$codserhas}')";
			}
			else{
				$criterio_g = $criterio_f;
			}
		}
		else{
		   $criterio_g = $criterio_f;
		}
		if(($tipo=="A")  ||  ($tipo=="")){
			 $criterio_h = $criterio_g;
		}
		else{
			if(empty($criterio_g)){
				$CG_AND=""; //CC = Criterio C
			}
			else{
				$CG_AND="   AND   ";
			}
			if($tipo=="B"){
				$criterio_h = $criterio_g.$CG_AND." estcondat='B' ";
			}
			else{
				if($tipo=="S"){
					$criterio_h = $criterio_g.$CG_AND." estcondat='S' ";
				}
			 }
		}
		if($criterio_h!=""){
		   $cadenasql=" SELECT *,PROV.nompro  _".
		              " FROM soc_ordencompra ".
		   			  "	INNER JOIN rpc_proveedor PROV USING(codemp,cod_pro) ".
				      "	WHERE codemp='{$codemp}'  AND {$criterio_h} ".
				      "	ORDER BY numordcom ASC";
		}
		else{
		   $cadenasql=" SELECT *,PROV.nompro ".
		              " FROM soc_ordencompra ".
		   			  "	INNER JOIN rpc_proveedor PROV USING(codemp,cod_pro) ".
				      "	WHERE codemp='{$codemp}' ".
				      "	ORDER BY numordcom ASC";
		}
    	return $this->conexionBaseDatos->Execute($cadenasql);
    }
}
?>