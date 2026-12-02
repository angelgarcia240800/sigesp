<?php
////////////////////////////////////////////////////////////////////////////////////////////////////
//            CLASS:  sigesp_release
//	         Access:  public
//     Programador:  Ing. Wilmer Briceï¿½
//     Description:  Clase que tiene comom funciï¿½ actualizar los nuevos campos y tablas de la base 
//                   de datos SIGESP.db
////////////////////////////////////////////////////////////////////////////////////////////////////
class sigesp_release 
{
	var $io_function;
	var $io_function_db;
	var $io_msg;
	var $io_include;
	var $io_connect;
	var $io_sql;
	
	function sigesp_release()
	{
		require_once("class_sql.php");  
		require_once("sigesp_include.php");
		require_once("class_funciones.php");
		require_once("class_mensajes.php");
		require_once("class_funciones_db.php");
		require_once("class_vistas_db.php");  
		require_once("sigesp_c_seguridad.php");
		$this->io_function=new class_funciones();	
		$this->io_msg=new class_mensajes();
		$this->io_include=new sigesp_include();
		$this->io_connect=$this->io_include->uf_conectar();
		//$this->io_connect->debug=true;
		$this->io_sql=new class_sql($this->io_connect);
		$this->io_function_db=new class_funciones_db($this->io_connect);
		$this->io_vistas_db=new class_vistas_db($this->io_connect);						
		$this->io_seguridad=new sigesp_c_seguridad();		
		$this->ls_codemp=$_SESSION["la_empresa"]["codemp"];		
	} //  end contructor

	function uf_destructor()
	{	
		unset($this->io_function);	
		unset($this->io_msg);				
		unset($this->io_include);				
		unset($this->io_connect);				
		unset($this->io_sql);	
		unset($this->io_seguridad);	
	} // end function uf_destructor

    function uf_check_update($aa_seguridad) // main()
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//	     Function: uf_check_update
		//		   Access: public 
		//	  Description: chequea los updates
		//	   Creado Por: Ing. Wilmer Briceï¿½
		// Fecha Creaciï¿½: 06/07/2006 								Fecha ï¿½tima Modificaciï¿½ : 
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$lb_valido=true;
		$this->io_sql->begin_transaction();	
		$ls_nro_release="";   
		$lb_existe = $this->io_function_db->uf_select_column('sno_constanciatrabajo','consumcont');
		if (!$lb_existe)
		{
			$this->io_msg->message(utf8_encode(" Release Version 2017_12_01 "));				   	   
			$lb_valido=$this->uf_create_release_db_libre_V_2017_12_01();
			$ls_nro_release.=" - 2017_12_01";   
		}
		$lb_existe = $this->io_function_db->uf_select_column('sigesp_empresa','costo');
		if (!$lb_existe)
		{
			$this->io_msg->message(utf8_encode(" Release Version 2018_02_01 "));				   	   
			$lb_valido=$this->uf_create_release_db_libre_V_2018_02_01();
			$ls_nro_release.=" - 2018_02_01";   
		}
		$lb_existe = $this->io_function_db->uf_select_table('sno_historicocargo');
		if (!$lb_existe)
		{
			$this->io_msg->message(utf8_encode(" Release Version 2018_03_01 "));				   	   
			$lb_valido=$this->uf_create_release_db_libre_V_2018_03_01();
			$ls_nro_release.=" - 2018_03_01";   
		}
		$lb_existe = $this->io_function_db->uf_select_column('sigesp_empresa','filindspg');
		if (!$lb_existe)
		{
			$this->io_msg->message(utf8_encode(" Release Version 2018_04_01 "));				   	   
			$lb_valido=$this->uf_create_release_db_libre_V_2018_04_01();
			$ls_nro_release.=" - 2018_04_01";   
		}
		$lb_existe = $this->io_function_db->uf_select_table('sigesp_ctrl_numero');
		if ($lb_existe)
		{
			$lb_existe = $this->uf_select_config('CFG','RELEASE','2018_05_01');		
			if (!$lb_existe)
			{
				$this->io_msg->message(utf8_encode(" Release Version 2018_05_01 "));	
				$lb_valido=$this->uf_create_release_db_libre_V_2018_05_01();
				$ls_nro_release.=" - 2018_05_01";   
			}
		}
		else
		{
			$this->uf_insert_config('CFG','RELEASE','2018_05_01');		
		}
		$lb_existe = $this->io_function_db->uf_select_column('sep_solicitud','numsolini');
		if (!$lb_existe)
		{
			$this->io_msg->message(utf8_encode(" Release Version 2018_06_01 "));				   	   
			$lb_valido=$this->uf_create_release_db_libre_V_2018_06_01();
			$ls_nro_release.=" - 2018_06_01";   
		}
		$lb_existe = $this->io_function_db->uf_select_table('mis_sigesp_cxc');
		if ($lb_existe)
		{
                    $lb_existe = $this->io_function_db->uf_select_column('mis_sigesp_cxc','codestpro1');
                    if (!$lb_existe)
                    {
                            $this->io_msg->message(utf8_encode(" Release Version 2018_06_02 "));				   	   
                            $lb_valido=$this->uf_create_release_db_libre_V_2018_06_02();
                            $ls_nro_release.=" - 2018_06_02";   
                    }
		}
		$lb_existe = $this->io_function_db->uf_select_column('sep_solicitud','obssol');
		if (!$lb_existe)
		{
			$this->io_msg->message(utf8_encode(" Release Version 2018_07_01 "));				   	   
			$lb_valido=$this->uf_create_release_db_libre_V_2018_07_01();
			$ls_nro_release.=" - 2018_07_01";   
		}
		///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$existe=false;
		if ($_SESSION["ls_gestor"]=="POSTGRES")
		{
			$existe=$this->io_function_db->uf_select_type_columna('sno_personalnomina','cauegrper','text');
		}
		else
		{
			$existe=$this->io_function_db->uf_select_type_columna('sno_personalnomina','cauegrper','longtext');
		}
		if (!$existe)
		{
			$this->io_msg->message(utf8_encode(" Release Version 2018_09_01 "));
			$lb_valido=$this->uf_create_release_db_libre_V_2018_09_01();
			$ls_nro_release.=" - 2018_09_01 ";
		}
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$lb_existe = $this->io_function_db->uf_select_column('sep_tiposolicitud','estdifiva');
		if (!$lb_existe)
		{
			$this->io_msg->message(utf8_encode(" Release Version 2018_09_02 "));				   	   
			$lb_valido=$this->uf_create_release_db_libre_V_2018_09_02();
			$ls_nro_release.=" - 2018_09_02";   
		}		
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$lb_existe = $this->io_function_db->uf_select_table('sigesp_prefijos');
		if (!$lb_existe)
		{
			$this->io_msg->message(utf8_encode(" Release Version 2018_09_03 "));				   	   
			$lb_valido=$this->uf_create_release_db_libre_V_2018_09_03();
			$ls_nro_release.=" - 2018_09_03";   
		}
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$lb_existe = $this->io_function_db->uf_select_table('scb_archivoconciliacion');
		if (!$lb_existe)
		{
			$this->io_msg->message(utf8_encode(" Release Version 2018_10_01 "));				   	   
			$lb_valido=$this->uf_create_release_db_libre_V_2018_10_01();
			$ls_nro_release.=" - 2018_10_01";   
		}
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		if($lb_valido)
		{ 
			/////////////////////////////////         SEGURIDAD               /////////////////////////////		
			$ls_evento="PROCESS";
			$ls_descripcion="Ejecutó el release ".$ls_nro_release;
			$lb_valido= $this->io_seguridad->uf_sss_insert_eventos_ventana($aa_seguridad["empresa"],
											$aa_seguridad["sistema"],$ls_evento,$aa_seguridad["logusr"],
											$aa_seguridad["ventanas"],$ls_descripcion);
			/////////////////////////////////         SEGURIDAD               /////////////////////////////
		}
		if($lb_valido)
		{

			$this->io_sql->commit();
		}
		else
		{
			$this->io_sql->rollback();
		}
		return $lb_valido;
	} // end function 
	/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////	
	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_create_release_db_libre_V_2017_12_01()
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//	     Function: uf_create_release_db_libre_V_2017_12_01
		//		   Access: public
		//        Modulos: sep
		//	  Description:
		// Fecha Creacion: 01/12/2017								Fecha Ultima Modificacion :
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$lb_valido=true;
		$ls_sql="";
		switch(strtoupper($_SESSION["ls_gestor"]))
		{
			case "MYSQLT":
 			   $ls_sql= " ALTER TABLE sno_constanciatrabajo ".
						"	ADD consumcont text;";
			   break;

			case "MYSQLI":
 			   $ls_sql= " ALTER TABLE sno_constanciatrabajo ".
						"	ADD consumcont text;";
			   break;
			   
			case "POSTGRES":
			   $ls_sql= " ALTER TABLE sno_constanciatrabajo ".
						"	ADD consumcont text;";
		        break;	 			  
		}
		if (!empty($ls_sql))
		{
			$li_row=$this->io_sql->execute($ls_sql);
			if($li_row===false)
			{
				$this->io_msg->message("Problemas al ejecutar Release 2017_12_01");
				$lb_valido=false;
			}
		}
		return $lb_valido;
	} // end function uf_create_release_db_libre_V_2017_12_01
	//-----------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_create_release_db_libre_V_2018_02_01()
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//	     Function: uf_create_release_db_libre_V_2018_02_01
		//		   Access: public
		//        Modulos: sep
		//	  Description:
		// Fecha Creacion: 01/12/2017								Fecha Ultima Modificacion :
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$lb_valido=true;
		$ls_sql="";
		switch(strtoupper($_SESSION["ls_gestor"]))
		{
			case "MYSQLT":
 			   $ls_sql= " ALTER TABLE sigesp_empresa ".
						"	ADD costo varchar(3);";
			   break;

			case "MYSQLI":
 			   $ls_sql= " ALTER TABLE sigesp_empresa ".
						"	ADD costo varchar(3);";
			   break;
			   
			case "POSTGRES":
 			   $ls_sql= " ALTER TABLE sigesp_empresa ".
						"	ADD costo varchar(3);";
		        break;	 			  
		}
		if (!empty($ls_sql))
		{
			$li_row=$this->io_sql->execute($ls_sql);
			if($li_row===false)
			{
				$this->io_msg->message("Problemas al ejecutar Release 2018_02_01");
				$lb_valido=false;
			}
		}
		return $lb_valido;
	} // end function uf_create_release_db_libre_V_2018_02_01
	//-----------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------------------------------------------------------------------------------------
    function uf_create_release_db_libre_V_2018_03_01()
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//	     Function: uf_create_release_db_libre_V_2018_03_01
		//		   Access: public 
		//        Modulos: SNO
		//	  Description: Crea la tabla sno_categoria_rango
		// Fecha Creacion: 18/06/2008 								Fecha Ultima Modificacion : 
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
	   $lb_valido=true;
	   $ls_sql="";
	   switch($_SESSION["ls_gestor"])
	   {
			case "POSTGRES":
			    $ls_sql="  CREATE TABLE sno_historicocargo ( ".
						"  codemp char(4) NOT NULL,          ".
						"  fecmov date NOT NULL,          ".
						"  codnom char(4) NOT NULL,          ".
						"  codper char(10) NOT NULL,         ".
						"  codasicar char(10) NOT NULL,      ".
						"  codtab  char(20) NOT NULL,        ".
						"  codgra char(20) NOT NULL,         ".
						"  codpas char(20) NOT NULL,         ".
						"  codcar char(10) NOT NULL,         ".
						"  desnom text,          			 ".
						"  descar text,          			 ".
						"  desasicar text,       			 ".
						"  destab text,          			 ".
						"  CONSTRAINT pk_sno_historicocargo PRIMARY KEY (codemp, fecmov, codnom, codper, codasicar, codtab, codgra, codpas, codcar), ".
						"  CONSTRAINT fk_sno_historicocargo___sigesp_empresa FOREIGN KEY (codemp)   ".
						"	  REFERENCES sigesp_empresa (codemp) MATCH SIMPLE              ".
						"	  ON UPDATE RESTRICT ON DELETE RESTRICT,         ".
						"  CONSTRAINT fk_sno_historicocargo___sno_personal FOREIGN KEY (codemp, codper)   ".
						"	  REFERENCES sno_personal (codemp, codper) MATCH SIMPLE              ".
						"	  ON UPDATE RESTRICT ON DELETE RESTRICT) WITHOUT OIDS;         ";
			   break;
		}	
		$li_row=$this->io_sql->execute($ls_sql);
		if($li_row===false)
		{ 
			 $this->io_msg->message("uf_create_release_db_libre_V_2018_03_01");
			 $lb_valido=false;
		}
	    return $lb_valido;	
	} // end function uf_create_release_db_libre_V_2018_03_01
	//-----------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_create_release_db_libre_V_2018_04_01()
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//	     Function: uf_create_release_db_libre_V_2018_04_01
		//		   Access: public
		//        Modulos: sep
		//	  Description:
		// Fecha Creacion: 01/12/2017								Fecha Ultima Modificacion :
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$lb_valido=true;
		$ls_sql="";
		switch(strtoupper($_SESSION["ls_gestor"]))
		{
			case "MYSQLT":
 			   $ls_sql= " ALTER TABLE sigesp_empresa ".
						"	ADD filindspg smallint default 0;";
			   break;

			case "MYSQLI":
 			   $ls_sql= " ALTER TABLE sigesp_empresa ".
						"	ADD filindspg char(1) smallint default 0;";
			   break;
			   
			case "POSTGRES":
 			   $ls_sql= " ALTER TABLE sigesp_empresa ".
						"	ADD filindspg smallint default 0;";
		        break;	 			  
		}
		if (!empty($ls_sql))
		{
			$li_row=$this->io_sql->execute($ls_sql);
			if($li_row===false)
			{
				$this->io_msg->message("Problemas al ejecutar Release 2018_04_01");
				$lb_valido=false;
			}
		}
		return $lb_valido;
	} // end function uf_create_release_db_libre_V_2018_04_01
	//-----------------------------------------------------------------------------------------------------------------------------------

	//---------------------------------------------------------------------------------------------------------------------------------
	function uf_create_release_db_libre_V_2018_05_01()
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//	     Function: uf_create_release_db_libre_V_2018_05_01
		//		   Access: public 
		//        Modulos: CFG
		//	  Description: 
		// Fecha Creacion: 05/05/2018								Fecha Ultima Modificacion : 
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
	   $lb_valido=true;	   
	   switch($_SESSION["ls_gestor"])
	   {
			case "MYSQLT":
		       $ls_sql= " UPDATE sigesp_ctrl_numero ".
		                "    SET id = CONCAT('0',trim(id)) ".
		       			"  WHERE length(trim(id)) = 3";                           					
			break;
			 
			case "POSTGRES":
		       $ls_sql= " UPDATE sigesp_ctrl_numero ".
		                "    SET id = '0'||trim(id) ".
		       			"  WHERE length(trim(id)) = 3";
			break;				  
		}
		if (!empty($ls_sql))
		{	
			 $li_row=$this->io_sql->execute($ls_sql);
			 if($li_row===false)
			 { 
				 $this->io_msg->message("Problemas al ejecutar Release 2018_05_01");
				 $lb_valido=false;
			 }
		}
	    if ($lb_valido)
		{
			$this->uf_insert_config('CFG','RELEASE','2018_05_01');
		}
	    return $lb_valido;	
	} // end function uf_create_release_db_libre_V_2018_05_01 
///-----------------------------------------------------------------------------------------------------------------------------------

	
	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_create_release_db_libre_V_2018_06_01()
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//	     Function: uf_create_release_db_libre_V_2018_06_01
		//		   Access: public
		//        Modulos: sep
		//	  Description:
		// Fecha Creacion: 01/12/2017								Fecha Ultima Modificacion :
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$lb_valido=true;
		$ls_sql="";
		switch(strtoupper($_SESSION["ls_gestor"]))
		{
			case "MYSQLT":
 			   $ls_sql= " ALTER TABLE sep_solicitud ".
                                    "	ADD numsolini varchar(15) default '---------------';";
			   break;

			case "MYSQLI":
 			   $ls_sql= " ALTER TABLE sep_solicitud ".
                                    "	ADD numsolini varchar(15)  default '---------------';";
			   break;
			   
			case "POSTGRES":
 			   $ls_sql= " ALTER TABLE sep_solicitud ".
				"	ADD numsolini varchar(15) default '---------------';";
		        break;	 			  
		}
		if (!empty($ls_sql))
		{
			$li_row=$this->io_sql->execute($ls_sql);
			if($li_row===false)
			{
				$this->io_msg->message("Problemas al ejecutar Release 2018_06_01");
				$lb_valido=false;
			}
		}
		return $lb_valido;
	} // end function uf_create_release_db_libre_V_2018_06_01
	//-----------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_create_release_db_libre_V_2018_06_02()
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//	     Function: uf_create_release_db_libre_V_2018_06_02
		//		   Access: public
		//        Modulos: sep
		//	  Description:
		// Fecha Creacion: 01/12/2017								Fecha Ultima Modificacion :
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$lb_valido=true;
		$ls_sql="";
		switch(strtoupper($_SESSION["ls_gestor"]))
		{
			case "MYSQLT":
                            $ls_sql= " ALTER TABLE mis_sigesp_cxc ".
                                     "   ADD COLUMN codestpro1 varchar(25) default '-------------------------',  ".
                                     "   ADD COLUMN codestpro2 varchar(25) default '-------------------------',  ".
                                     "   ADD COLUMN codestpro3 varchar(25) default '-------------------------',  ".
                                     "   ADD COLUMN codestpro4 varchar(25) default '-------------------------',  ".
                                     "   ADD COLUMN codestpro5 varchar(25) default '-------------------------',  ".
                                     "   ADD COLUMN estcla char(1) default '-' ";                        
                            break;

			case "MYSQLI":
                            $ls_sql= " ALTER TABLE mis_sigesp_cxc ".
                                     "   ADD COLUMN codestpro1 varchar(25) default '-------------------------',  ".
                                     "   ADD COLUMN codestpro2 varchar(25) default '-------------------------',  ".
                                     "   ADD COLUMN codestpro3 varchar(25) default '-------------------------',  ".
                                     "   ADD COLUMN codestpro4 varchar(25) default '-------------------------',  ".
                                     "   ADD COLUMN codestpro5 varchar(25) default '-------------------------',  ".
                                     "   ADD COLUMN estcla char(1) default '-' ";                        
			   break;
			   
			case "POSTGRES":
                            $ls_sql= " ALTER TABLE mis_sigesp_cxc ".
                                     "   ADD COLUMN codestpro1 varchar(25) default '-------------------------',  ".
                                     "   ADD COLUMN codestpro2 varchar(25) default '-------------------------',  ".
                                     "   ADD COLUMN codestpro3 varchar(25) default '-------------------------',  ".
                                     "   ADD COLUMN codestpro4 varchar(25) default '-------------------------',  ".
                                     "   ADD COLUMN codestpro5 varchar(25) default '-------------------------',  ".
                                     "   ADD COLUMN estcla char(1) default '-' ";                        
		        break;	 			  
		}
		if (!empty($ls_sql))
		{
			$li_row=$this->io_sql->execute($ls_sql);
			if($li_row===false)
			{
				$this->io_msg->message("Problemas al ejecutar Release 2018_06_02");
				$lb_valido=false;
			}
		}
		return $lb_valido;
	} // end function uf_create_release_db_libre_V_2018_06_02
	//-----------------------------------------------------------------------------------------------------------------------------------
	
	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_create_release_db_libre_V_2018_07_01()
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//	     Function: uf_create_release_db_libre_V_2018_07_01
		//		   Access: public
		//        Modulos: sep
		//	  Description:
		// Fecha Creacion: 01/12/2017								Fecha Ultima Modificacion :
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$lb_valido=true;
		$ls_sql="";
		switch(strtoupper($_SESSION["ls_gestor"]))
		{
			case "MYSQLT":
 			   $ls_sql= " ALTER TABLE sep_solicitud ".
                                    "	ADD obssol text;";
			   break;

			case "MYSQLI":
 			   $ls_sql= " ALTER TABLE sep_solicitud ".
                                    "	ADD obssol text;";
			   break;
			   
			case "POSTGRES":
 			   $ls_sql= " ALTER TABLE sep_solicitud ".
				"	ADD obssol text;";
		        break;	 			  
		}
		if (!empty($ls_sql))
		{
			$li_row=$this->io_sql->execute($ls_sql);
			if($li_row===false)
			{
				$this->io_msg->message("Problemas al ejecutar Release 2018_07_01");
				$lb_valido=false;
			}
		}
		return $lb_valido;
	} // end function uf_create_release_db_libre_V_2018_07_01
	//-----------------------------------------------------------------------------------------------------------------------------------

        //-----------------------------------------------------------------------------------------------------------------------------------
        function uf_create_release_db_libre_V_2018_09_01()
        {
            $lb_valido=true;
            switch($_SESSION["ls_gestor"])
            {
                    case "MYSQLT":
                        $ls_sql=" ALTER TABLE sno_personalnomina MODIFY COLUMN cauegrper                     ".
                               "  LONGTEXT CHARACTER SET utf8 COLLATE utf8_general_ci NOT  NULL;  ";				
                       break;

                    case "MYSQLI":
                        $ls_sql=" ALTER TABLE sno_personalnomina MODIFY COLUMN cauegrper                     ".
                               "  LONGTEXT CHARACTER SET utf8 COLLATE utf8_general_ci NOT  NULL;  ";				
                       break;

                    case "POSTGRES":
                       $ls_sql= " ALTER TABLE sno_personalnomina ALTER cauegrper TYPE text;";

                            break;  				  
            }
            if (!empty($ls_sql))
            {	
                    $li_row=$this->io_sql->execute($ls_sql);
                    if($li_row===false)
                    { 
                            $this->io_msg->message("Problemas al ejecutar Release 2018_09_01-01");
                            $lb_valido=false;
                    }
            }	
            if ($lb_valido)
            {
                switch($_SESSION["ls_gestor"])
                {
                        case "MYSQLT":
                            $ls_sql=" ALTER TABLE sno_personal MODIFY COLUMN cauegrper                     ".
                                   "  LONGTEXT CHARACTER SET utf8 COLLATE utf8_general_ci NOT  NULL;  ";				
                           break;

                        case "MYSQLI":
                            $ls_sql=" ALTER TABLE sno_personal MODIFY COLUMN cauegrper                     ".
                                   "  LONGTEXT CHARACTER SET utf8 COLLATE utf8_general_ci NOT  NULL;  ";				
                           break;

                        case "POSTGRES":
                           $ls_sql= " ALTER TABLE sno_personal ALTER cauegrper TYPE text;";

                                break;  				  
                }
                if (!empty($ls_sql))
                {	
                        $li_row=$this->io_sql->execute($ls_sql);
                        if($li_row===false)
                        { 
                                $this->io_msg->message("Problemas al ejecutar Release 2018_09_01-02");
                                $lb_valido=false;
                        }
                }	                
            }
            if ($lb_valido)
            {
                switch($_SESSION["ls_gestor"])
                {
                        case "MYSQLT":
                            $ls_sql=" ALTER TABLE sno_personal MODIFY COLUMN obsegrper                     ".
                                   "  LONGTEXT CHARACTER SET utf8 COLLATE utf8_general_ci NOT  NULL;  ";				
                           break;

                        case "MYSQLI":
                            $ls_sql=" ALTER TABLE sno_personal MODIFY COLUMN obsegrper                     ".
                                   "  LONGTEXT CHARACTER SET utf8 COLLATE utf8_general_ci NOT  NULL;  ";				
                           break;

                        case "POSTGRES":
                           $ls_sql= " ALTER TABLE sno_personal ALTER obsegrper TYPE text;";

                                break;  				  
                }
                if (!empty($ls_sql))
                {	
                        $li_row=$this->io_sql->execute($ls_sql);
                        if($li_row===false)
                        { 
                                $this->io_msg->message("Problemas al ejecutar Release 2018_09_01-03");
                                $lb_valido=false;
                        }
                }	                
            }
	    return $lb_valido;	
	} // end function uf_create_release_db_libre_V_2018_09_01
	//-----------------------------------------------------------------------------------------------------------------------------------

	//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_create_release_db_libre_V_2018_09_02()
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//	     Function: uf_create_release_db_libre_V_2018_09_02
		//		   Access: public
		//        Modulos: sep
		//	  Description:
		// Fecha Creacion: 01/12/2017								Fecha Ultima Modificacion :
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		$lb_valido=true;
		$ls_sql="";
		switch(strtoupper($_SESSION["ls_gestor"]))
		{
			case "MYSQLT":
 			   $ls_sql= " ALTER TABLE sep_tiposolicitud ".
                                    "	ADD estdifiva varchar(1);";
			   break;

			case "MYSQLI":
 			   $ls_sql= " ALTER TABLE sep_tiposolicitud ".
                                    "	ADD estdifiva varchar(1);";
			   break;
			   
			case "POSTGRES":
 			   $ls_sql= " ALTER TABLE sep_tiposolicitud ".
				"	ADD estdifiva varchar(1);";
		        break;	 			  
		}
		if (!empty($ls_sql))
		{
			$li_row=$this->io_sql->execute($ls_sql);
			if($li_row===false)
			{
				$this->io_msg->message("Problemas al ejecutar Release 2018_09_02");
				$lb_valido=false;
			}
		}
		if ($lb_valido)
		{
		    $ls_codemp=$_SESSION["la_empresa"]["codemp"];
		    $ls_sql=" INSERT INTO sep_conceptos (codemp,codconsep,denconsep, monconsepe, obsconesp,spg_cuenta) VALUES ".
			        "                             ('".$ls_codemp."','00000','Por Defecto',0,'----------','403180100')"; 
			$li_row=$this->io_sql->execute($ls_sql);
			if($li_row===false)
			{
				$this->io_msg->message("Problemas al ejecutar Release 2018_09_02-02 ERROR->".$this->io_function->uf_convertirmsg($this->io_sql->message));
				$lb_valido=false;
			}
		}	
		return $lb_valido;
	} // end function uf_create_release_db_libre_V_2018_09_02
	//-----------------------------------------------------------------------------------------------------------------------------------
        
	//-----------------------------------------------------------------------------------------------------------------------------------
        function uf_create_release_db_libre_V_2018_09_03()
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//	     Function: uf_create_release_db_libre_V_2018_09_03
		//		   Access: public 
		//        Modulos: SNO
		//	  Description: Crea la tabla sno_categoria_rango
		// Fecha Creacion: 18/06/2008 								Fecha Ultima Modificacion : 
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
	   $lb_valido=true;
	   $ls_sql="";
	   switch($_SESSION["ls_gestor"])
	   {
			case "POSTGRES":
			    $ls_sql="  CREATE TABLE sigesp_prefijos ( ".
                                    "  codemp character(4) NOT NULL DEFAULT '0001',          ".
                                    "  id character(4) NOT NULL,          ".
                                    "  codsis character(3) NOT NULL,          ".
                                    "  procede character(6) NOT NULL,          ".
                                    "  prefijo character(6) NOT NULL,          ".
                                    "  nro_inicial integer NOT NULL DEFAULT 0,       ".
                                    "  nro_final integer NOT NULL DEFAULT 0,        ".
                                    "  maxlen integer NOT NULL DEFAULT 0,         ".
                                    "  nro_actual character(15) NOT NULL,          ".
                                    "  estcompscg character(1) DEFAULT 0,         ".
                                    "  estact integer DEFAULT 0,          			 ".
                                    "  CONSTRAINT pk_sigesp_prefijos PRIMARY KEY (codemp, id, codsis, procede, prefijo), ".
                                    "  CONSTRAINT fk_sigesp_prefijos___sigesp_empresa FOREIGN KEY (codemp)   ".
                                    "	  REFERENCES sigesp_empresa (codemp) MATCH SIMPLE              ".
                                    "	  ON UPDATE RESTRICT ON DELETE RESTRICT,         ".
                                    "  CONSTRAINT fk_sigesp_prefijos___sigesp_procedencias FOREIGN KEY (procede)   ".
                                    "	  REFERENCES sigesp_procedencias (procede)  MATCH SIMPLE              ".
                                    "	  ON UPDATE RESTRICT ON DELETE RESTRICT) WITHOUT OIDS;         ";
			   break;
		}	
            $li_row=$this->io_sql->execute($ls_sql);
            if($li_row===false)
            { 
                     $this->io_msg->message("uf_create_release_db_libre_V_2018_09_03-01");
                     $lb_valido=false;
            }
            if ( $lb_valido)
            {
                $ls_sql="";
                switch($_SESSION["ls_gestor"])
                {
                             case "POSTGRES":
                                 $ls_sql="  CREATE TABLE sigesp_dt_prefijos ( ".
                                         "  codemp character(4) NOT NULL DEFAULT '0001',          ".
                                         "  id character(4) NOT NULL,          ".
                                         "  codsis character(3) NOT NULL,          ".
                                         "  procede character(6) NOT NULL,          ".
                                         "  prefijo character(6) NOT NULL,          ".
                                         "  codusu character varying(30) NOT NULL,       ".
                                         "  CONSTRAINT pk_sigesp_dt_prefijos PRIMARY KEY (codemp, id, codsis, procede, prefijo, codusu), ".
                                         "  CONSTRAINT fk_sigesp_dt_prefijos___sigesp_prefijos FOREIGN KEY (codemp, id, codsis, procede, prefijo)   ".
                                         "	  REFERENCES sigesp_prefijos (codemp, id, codsis, procede, prefijo) MATCH SIMPLE              ".
                                         "	  ON UPDATE RESTRICT ON DELETE RESTRICT,         ".
                                         "  CONSTRAINT fk_sigesp_dt_prefijos___sss_usuarios FOREIGN KEY (codemp, codusu)   ".
                                         "	  REFERENCES sss_usuarios (codemp, codusu)  MATCH SIMPLE              ".
                                         "	  ON UPDATE RESTRICT ON DELETE RESTRICT) WITHOUT OIDS;         ";
                                break;
                     }	
                 $li_row=$this->io_sql->execute($ls_sql);
                 if($li_row===false)
                 { 
                          $this->io_msg->message("uf_create_release_db_libre_V_2018_09_03-02");
                          $lb_valido=false;
                 }
            }
            if ( $lb_valido)
            {
                $ls_sql="INSERT INTO sigesp_prefijos(codemp, codsis, procede, id, prefijo, nro_inicial, nro_final, maxlen, nro_actual, estact, estcompscg) ".
                        "SELECT codemp, codsis, procede, id, prefijo, MAX(nro_inicial), MAX(nro_final),MAX(maxlen), MAX(nro_actual), MAX(estact), MAX(estcompscg) ".
                        "  FROM sigesp_ctrl_numero ".
                        " GROUP BY codemp, codsis, procede, id, prefijo ";
                 $li_row=$this->io_sql->execute($ls_sql);
                 if($li_row===false)
                 { 
                          $this->io_msg->message("uf_create_release_db_libre_V_2018_09_03-03");
                          $lb_valido=false;
                 }
            }
            if ( $lb_valido)
            {
                $ls_sql="INSERT INTO sigesp_dt_prefijos (codemp, codsis, procede, id, prefijo, codusu) ".
                        "SELECT codemp, codsis, procede, id, prefijo, codusu ".
                        "  FROM sigesp_ctrl_numero ".
                        " WHERE trim(codusu) IN (SELECT trim(codusu) FROM sss_usuarios)";
                 $li_row=$this->io_sql->execute($ls_sql);
                 if($li_row===false)
                 { 
                          $this->io_msg->message("uf_create_release_db_libre_V_2018_09_03-04");
                          $lb_valido=false;
                 }
            }
            if ( $lb_valido)
            {
                $ls_sql="DROP TABLE sigesp_ctrl_numero";
                $li_row=$this->io_sql->execute($ls_sql);
                if($li_row===false)
                { 
                          $this->io_msg->message("uf_create_release_db_libre_V_2018_09_03-05");
                          $lb_valido=false;
                }
            }
            if ( $lb_valido)
            {
                $ls_sql="INSERT INTO sigesp_procedencias (procede, codsis, opeproc, desproc) ".
                        " VALUES ('SIVART','SIV','ART','Consecutivo de Articulo') ";
                 $li_row=$this->io_sql->execute($ls_sql);
                 if($li_row===false)
                 { 
                          $this->io_msg->message("uf_create_release_db_libre_V_2018_09_03-04");
                          $lb_valido=false;
                 }
            }
	    return $lb_valido;	
	} // end function uf_create_release_db_libre_V_2018_03_01
	//-----------------------------------------------------------------------------------------------------------------------------------
        
	//-----------------------------------------------------------------------------------------------------------------------------------
        function uf_create_release_db_libre_V_2018_10_01()
	{
		/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		//	     Function: uf_create_release_db_libre_V_2018_10_01
		//		   Access: public 
		//        Modulos: SCB
		//	  Description: Crea la tabla sno_categoria_rango
		// Fecha Creacion: 18/06/2008 								Fecha Ultima Modificacion : 
		////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
	   $lb_valido=true;
	   $ls_sql="";
	   switch($_SESSION["ls_gestor"])
	   {
			case "POSTGRES":
			    $ls_sql="  CREATE TABLE scb_archivoconciliacion ( ".
                                    "  codemp character(4) NOT NULL DEFAULT '0001',          ".
                                    "  codarc character(4) NOT NULL,          ".
                                    "  denarc character varying(120) NOT NULL,          ".
                                    "  tiparc character(1) DEFAULT '0',          ".
                                    "  separc character(1),          ".
                                    "  filiniarc integer DEFAULT 0,       ".
                                    "  ndequarc character varying(120),          ".
                                    "  ncequarc character varying(120),          ".
                                    "  chequarc character varying(120),          ".
                                    "  dpequarc character varying(120),          ".
                                    "  rtequarc character varying(120),          ".
                                    "  CONSTRAINT pk_scb_archivoconciliacion PRIMARY KEY (codemp, codarc), ".
                                    "  CONSTRAINT fk_scb_archivoconciliacion___sigesp_empresa FOREIGN KEY (codemp)   ".
                                    "	  REFERENCES sigesp_empresa (codemp) MATCH SIMPLE              ".
                                    "	  ON UPDATE RESTRICT ON DELETE RESTRICT) WITHOUT OIDS;         ";
			   break;
		}	
		$li_row=$this->io_sql->execute($ls_sql);
		if($li_row===false)
		{ 
				 $this->io_msg->message("uf_create_release_db_libre_V_2018_10_01-01");
				 $lb_valido=false;
		}
		if ( $lb_valido)
		{
			$ls_sql="";
			switch($_SESSION["ls_gestor"])
			{
						 case "POSTGRES":
							 $ls_sql="  CREATE TABLE scb_dt_archivoconciliacion ( ".
									 "  codemp character(4) NOT NULL DEFAULT '0001',          ".
									 "  codarc character(4) NOT NULL,          ".
									 "  codcam integer NOT NULL,          ".
									 "  descam character varying(20) NOT NULL,         ".
									 "  inicam integer NOT NULL DEFAULT 0,          ".
									 "  loncam integer NOT NULL DEFAULT 0,       ".
									 "  colcam character varying(2) NOT NULL DEFAULT '--',       ".
									 "  camrel character varying(30) NOT NULL,       ".
									 "  forcam character varying(10),       ".
									 "  cricam character varying(50),       ".
									 "  CONSTRAINT pk_scb_dt_archivoconciliacion PRIMARY KEY (codemp, codarc, codcam), ".
									 "  CONSTRAINT fk_scb_dt_archivoconciliacion___scb_archivoconciliacion FOREIGN KEY (codemp, codarc)   ".
									 "	  REFERENCES scb_archivoconciliacion (codemp, codarc) MATCH SIMPLE              ".
									 "	  ON UPDATE RESTRICT ON DELETE RESTRICT) WITHOUT OIDS;         ";
							break;
				 }	
			 $li_row=$this->io_sql->execute($ls_sql);
			 if($li_row===false)
			 { 
					  $this->io_msg->message("uf_create_release_db_libre_V_2018_10_01-02");
					  $lb_valido=false;
			 }
		}
		if ( $lb_valido)
		{
			$ls_sql="DROP TABLE scb_confconciliacion";
			$li_row=$this->io_sql->execute($ls_sql);
			if($li_row===false)
			{ 
					  $this->io_msg->message("uf_create_release_db_libre_V_2018_10_01-03");
					  $lb_valido=false;
			}
		}
	    return $lb_valido;	
	} // end function uf_create_release_db_libre_V_2018_10_01
	//-----------------------------------------------------------------------------------------------------------------------------------
	
	
	///////////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////OTROS PROCESOS ADICIONALES//////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////////
//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_select_config($as_codsis,$as_seccion,$as_entry)
	{
		$lb_existe=false;
		$ls_codemp=$_SESSION["la_empresa"]["codemp"];
		$ls_sql="SELECT * ".
			    "  FROM sigesp_config ".
			    " WHERE codemp='".$ls_codemp."' ".
			    "   AND codsis='".$as_codsis."' ".
			    "   AND seccion='".$as_seccion."' ".
			    "   AND entry='".$as_entry."' ";
		$rs_data=$this->io_sql->select($ls_sql);
		if($rs_data===false)
		{
			$this->io_msg->message("No existe la tabla.");
			return false;
		}
		else
		{
			if(!$rs_data->EOF)
			{
				$lb_existe=true;
			}
		}
		return $lb_existe;
	}//fin de uf_select_config
//-----------------------------------------------------------------------------------------------------------------------------------

//-----------------------------------------------------------------------------------------------------------------------------------
	function uf_insert_config($as_codsis,$as_seccion,$as_entry)
	{
		$ls_codemp=$_SESSION["la_empresa"]["codemp"];
		$lb_valido=true;
		if (!$this->uf_select_config($as_codsis,$as_seccion,$as_entry))
		{
			$ls_sql="INSERT INTO sigesp_config(codemp, codsis, seccion, entry, type, value)".
					"     VALUES ('".$ls_codemp."','".$as_codsis."','".$as_seccion."','".$as_entry."','C',' ')";	
			$li_row=$this->io_sql->execute($ls_sql);
			if($li_row===false)
			{
				print $this->io_sql->message;
				$this->io_msg->message("CLASE->release MÃ‰TODO->uf_insert_config ERROR->".$this->io_function->uf_convertirmsg($this->io_sql->message));
				$lb_valido=false;
			}
		}
		return $lb_valido;

	}	
///------------------------------------------------------------------------------------------------------------------------------

//------------------------------------------------------------------------------------------------------------------------------------
    function uf_buscar_unidad()
	{
		$ls_sql="";
		$lb_valido=true;
		$valor=0;	
	    switch(strtoupper($_SESSION["ls_gestor"]))
		{
			case "MYSQLT":
			   $ls_sql= "  SELECT count(*) as valor from spg_dt_unidadadministrativa WHERE coduniadm='----------' ";					
		    break;
			case "MYSQLI":
			   $ls_sql= "  SELECT count(*) as valor from spg_dt_unidadadministrativa WHERE coduniadm='----------' ";					
		    break;
			case "POSTGRES":
				 $ls_sql= "  SELECT count(*) as valor from spg_dt_unidadadministrativa WHERE coduniadm='----------' ";													
			break;  				  
		   
		}
		if (!empty($ls_sql))
		{	
			$li_row=$this->io_sql->select($ls_sql); 
			if($li_row===false)
			{ 
				$this->io_msg->message("Problemas uf_buscar_unidad");
				$lb_valido=false;
			}
			else
			{
				if($row=$this->io_sql->fetch_row($li_row))
				{
					$valor=$row["valor"];
				}
			}
		}
	    return $valor;
	}//fin del la funcion
////------------------------------------------------------------------------------------------------------------------------------- 

///-------------------------------------------------------------------------------------------------------------------------------------
    function uf_buscar_sep_solicitud()
	{
		$ls_sql="";
		$lb_valido=true;
		$valor1=0;	
	    switch(strtoupper($_SESSION["ls_gestor"]))
		{
			case "MYSQLT":
			   $ls_sql= " select count(*) as valor from sep_solicitud where numsol='---------------' ";					
		    break;
			case "MYSQLI":
			   $ls_sql= " select count(*) as valor from sep_solicitud where numsol='---------------' ";					
		    break;
			case "POSTGRES":
				$ls_sql= " select count(*) as valor from sep_solicitud where numsol='---------------' ";													
			break;  				  
		} 
		if (!empty($ls_sql))
		{	
			$li_row=$this->io_sql->select($ls_sql); 
			if($li_row===false)
			{
				$this->io_msg->message("uf_buscar_sep_solicitud");
				$lb_valido=false;
			}
			else
			{
				if($row=$this->io_sql->fetch_row($li_row))
				{ 
					$valor1=$row["valor"];
				}
			}
		} 
	    return $valor1;
	}//fin del la funcion
///------------------------------------------------------------------------------------------------------------------------------------


} // end class uf_check_update()
?>