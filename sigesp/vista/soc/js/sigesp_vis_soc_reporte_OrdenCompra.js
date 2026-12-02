/**
 * 
 */
var fromReporteOrdenCompra = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;
var gridOrdCom = null;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//Datos del estatus de la compra
	var opcimp = [ [ 'PDF', 'P' ], 
	               [ 'EXCEL', 'E' ] ];
	
	var stOpcimp = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : opcimp
	});
	
    //-------------------------------------------------------------------------------------
	
	var botbusDesOrdCom = new Ext.Button({
		id: 'botbusquedaDesde',
		iconCls: 'menubuscar',
		style:'position:absolute;left:215px;top:10px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoOrdCom(boton.id)
           }
        }
	});	
	var botbusHasOrdCom = new Ext.Button({
		id: 'botbusquedaHasta',
		iconCls: 'menubuscar',
		style:'position:absolute;left:585px;top:10px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoOrdCom(boton.id)
           }
        }
	});	
	
	//--------------------------------------------------------------------------------------------

	function ventanaCatalogoOrdCom(idBoton){	
		
		if(Ext.getCmp('estcondat').items.items[0].checked){
			var tipord = Ext.getCmp('estcondat').items.items[0].inputValue;
			var dentipo = 'Bienes';
		}
		if(Ext.getCmp('estcondat').items.items[1].checked){
			var tipord = Ext.getCmp('estcondat').items.items[1].inputValue;
			var dentipo = 'Servicios';
		}
		if(Ext.getCmp('estcondat').items.items[2].checked){
			var tipord = '';
			var dentipo = 'Ambas (Bien-Servicio)';
		}
		
		//Creando el campo de proveedor
		var Proveedor = Ext.data.Record.create([
			  {name: 'cod_pro'},                             
			  {name: 'nompro'},
			  {name: 'dirpro'},
			  {name: 'rifpro'}
		]);
		                                    	
		var dsProveedor =  new Ext.data.Store({
			 reader: new Ext.data.JsonReader({
			 root: 'raiz',             
			 id: "id"},Proveedor)
		});
		                                    						
		var colmodelcatproveedor = new Ext.grid.ColumnModel([
			 {header: "<H1 align='center'>Código</H1>", width: 20, sortable: true,   dataIndex: 'cod_pro'},
			 {header: "<H1 align='center'>Nombre</H1>", width: 40, sortable: true, dataIndex: 'nompro'},
			 {header: "<H1 align='center'>Dirección</H1>", width: 80, sortable: true, dataIndex: 'dirpro'},
			 {header: "<H1 align='center'>RIF</H1>", width: 30, sortable: true, dataIndex: 'rifpro'}
		]);
			
		//componente campocatalogo para el campo proveedor
		comcampocatproveedor = new com.sigesp.vista.comCampoCatalogo({
				titvencat: "<H1 align='center'>Catálogo de Proveedores</H1>",
				anchoformbus: 450,
				altoformbus:180, 
				anchogrid: 450,
				altogrid: 400,
				anchoven: 470,
				altoven: 470,
				anchofieldset: 850,
				datosgridcat: dsProveedor,
				colmodelocat: colmodelcatproveedor, 
				rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_cambioestatus.php',
				parametros: "ObjSon={'operacion': 'buscarProveedores'",
				arrfiltro:[{etiqueta:'Codigo',id:'codprove',valor:'cod_pro',longitud:'10'},
						   {etiqueta:'Nombre',id:'nomprove',valor:'nompro'},
						   {etiqueta:'Direccion',id:'dirprove',valor:'dirpro'},
						   {etiqueta:'RIF',id:'rifprove',valor:'rifpro'}],
				posicion:'position:absolute;left:5px;top:70px', 
				tittxt:'Proveedor',
				idtxt:'cod_proveed',
				campovalue:'cod_pro',
				anchoetiquetatext:150, 
				anchotext:150,
				anchocoltext:0.37, 
				idlabel:'nombpro',
				labelvalue:'nompro',
				anchocoletiqueta:0.50, 
				anchoetiqueta:230,
				tipbus:'P',
				binding:'C',
				hiddenvalue:'',
				defaultvalue:'---',
				allowblank:true	
		});
		//fin componente para el campo proveedor/
			    	
		//Creando datastore y columnmodel para el catalogo de orden de compra
		var reVentana = Ext.data.Record.create([
		          {name: 'numordcom'}, 
		          {name: 'cod_pro'},
		          {name: 'nompro'},
		          {name: 'obscom'},
		          {name: 'estcondat'},
		          {name: 'estcom'},
		          {name: 'fecordcom'},
		          {name: 'montot'}
		]);
			                                        	
		var dsVentana =  new Ext.data.Store({
		         reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
		});
			                                						
		var cmVentana = new Ext.grid.ColumnModel([ 
		         new Ext.grid.CheckboxSelectionModel,
			     {header: "<H1 align='center'>Número</H1>", width: 30, sortable: true, dataIndex: 'numordcom'},
			     {header: "<H1 align='center'>Proveedor</H1>", width: 40, sortable: true, dataIndex: 'nompro'},
			     {header: "<H1 align='center'>Concepto</H1>", width: 40, sortable: true, dataIndex: 'obscom'},
			     {header: "<H1 align='center'>Tipo</H1>", width: 30, sortable: true, dataIndex: 'estcondat', renderer: mostrarBieSer},
			     {header: "<H1 align='center'>Estatus</H1>", width: 30, sortable: true, dataIndex: 'estcom', renderer: mostrarEstatus},
			     {header: "<H1 align='center'>Fecha de Registro</H1>", width: 60, sortable: true, dataIndex: 'fecordcom'},
			     {header: "<H1 align='center'>Monto</H1>", width: 30, sortable: true, dataIndex: 'montot'}
		]);
			 
		//Creando grid para el catalogo de orden de compra
		var gridVentanaCatalogoOrdCom = new Ext.grid.GridPanel({
			width:650,
			height:250,
			frame:true,
			style: 'position:absolute;left:0px;top:160px',
			autoScroll:true,
			border:true,
			ds: dsVentana,
			cm: cmVentana,
			sm: new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
			stripeRows: true,
			viewConfig: {forceFit:true}
		});
			
		var	formVentanaCatalogo = new Ext.FormPanel({
			width: 690,
			height: 450,
			style: 'position:absolute;left:5px;top:10px',
			frame: true,
			autoScroll:false,
			items: [{
				xtype:"fieldset", 
				title:'Datos de la Orden de Compra',
				style: 'position:absolute;left:15px;top:10px',
				border:true,
				cls: 'fondo',
				width: 650,
				height: 150,
				items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:20px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 150,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Nro. Orden de Compra',
							id: 'numeordcom',									
							width: 150,
							autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"},
							changeCheck: function(){
								var textvalor = this.getValue();
								dsVentana.filter('numeordcom',textvalor,true);
								if(String(textvalor) !== String(this.startValue)){
									this.fireEvent('change', this, textvalor, this.startValue);
								} 
							}, 
							initEvents: function(){
								AgregarKeyPress(this);
							}
						}]
					}]
				},
				{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:50px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 150,
						items: [{
							xtype: 'textfield',
							fieldLabel: 'Tipo',
							labelSeparator :'',
							id: 'tipbieser',
							disabled : true,
							width: 150,
							value: dentipo,
							changeCheck: function(){
								var textvalor = this.getValue();
								dsVentana.filter('tipbieser',textvalor,true);
								if(String(textvalor) !== String(this.startValue)){
									this.fireEvent('change', this, textvalor, this.startValue);
								} 
							}, 
							initEvents: function(){
								AgregarKeyPress(this);
							}
						}]
					}]
				},comcampocatproveedor.fieldsetCatalogo,
				{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:380px;top:20px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 100,
						items: [{
							xtype:"datefield",
							labelSeparator :'',
							fieldLabel:"Fecha Desde",
							name: 'fechadesde',
							id: 'fecdes',
							allowBlank:true,
							value: new Date().format('01/m/Y'),
							autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
							changeCheck: function(){
								var textvalor = this.getValue();
								dsVentana.filter('fecdes',textvalor,true);
								if(String(textvalor) !== String(this.startValue)){
									this.fireEvent('change', this, textvalor, this.startValue);
								} 
							}, 
							initEvents: function(){
								AgregarKeyPress(this);
							}
						}]
					}]
				},
				{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:380px;top:50px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 100,
						items: [{
							xtype:"datefield",
							fieldLabel:"Hasta",
							labelSeparator :'',
							name: 'fechahasta',
							id: 'fechas',
							allowBlank:true,
							value: new Date().format('d/m/Y'),
							autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
							changeCheck: function(){
								var textvalor = this.getValue();
								dsVentana.filter('fechas',textvalor,true);
								if(String(textvalor) !== String(this.startValue)){
									this.fireEvent('change', this, textvalor, this.startValue);
								} 
							}, 
							initEvents: function(){
								AgregarKeyPress(this);
							}
						}]
					}]
				}, gridVentanaCatalogoOrdCom,
				{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:420px;top:110px', 
					border:false,
					items:[{
						layout:"form",
						border:false,
						items:[{
							xtype: 'button',
							fieldLabel: '',
							id: 'btagregar',
							text: 'Buscar Orden de Compra',
							iconCls: 'menubuscar',
							handler: function(){
								if(Ext.getCmp('fecdes').getValue().format('Y/m/d')>Ext.getCmp('fechas').getValue().format('Y/m/d')){
				    				Ext.MessageBox.show({
					 					title:'Advertencia',
					 					msg:'El rango de fechas no es valido!!!',
					 					buttons: Ext.Msg.OK,
					 					icon: Ext.MessageBox.WARNING
					 				});
				    			}
								else{
									obtenerMensaje('procesar','','Buscando Datos');
				   					
			   						//Buscar ordenes de compra
					   				var JSONObject = {
					   					'operacion'     : 'buscar_ordenes_compra',
					   					'numeordcom'    : Ext.getCmp('numeordcom').getValue(),
					   					'tipbieser'     : tipord,
					   					'codpro'        : Ext.getCmp('codpro').getValue(),
					   					'fecordcomdes'  : Ext.getCmp('fecdes').getValue().format('Y/m/d'),
					   					'fecordcomhas'  : Ext.getCmp('fechas').getValue().format('Y/m/d')
					   				}
					   				
					   				var ObjSon = JSON.stringify(JSONObject);
					   				var parametros = 'ObjSon='+ObjSon; 
					   				Ext.Ajax.request({
					   					url : '../../controlador/soc/sigesp_ctr_soc_registro_orden_compra.php',
					   					params : parametros,
					   					method: 'POST',
					   					success: function ( resultado, request){
					   						Ext.Msg.hide();
					   						var datos = resultado.responseText;
					   						var objOrdCom = eval('(' + datos + ')');
					   						if(objOrdCom!=''){
					   							if(objOrdCom!='0'){
					   								if(objOrdCom.raiz == null || objOrdCom.raiz ==''){
					   									Ext.MessageBox.show({
										 					title:'Advertencia',
										 					msg:'No existen datos para mostrar',
										 					buttons: Ext.Msg.OK,
										 					icon: Ext.MessageBox.WARNING
										 				});
													}
													else{
					   									gridVentanaCatalogoOrdCom.store.loadData(objOrdCom);
													}
					   							}
					   							else{
					   								Ext.MessageBox.show({
										 				title:'Advertencia',
										 				msg:'',
										 				buttons: Ext.Msg.OK,
										 				icon: Ext.MessageBox.WARNING
										 			});
					   							}
					   						}
					   					}//fin del success	
					   				});//fin del ajax request
								}
							}
						}]
					}]
				}]
			}]
		});
	    var ventanaEstructura = new Ext.Window({
	    	width:700, 
	        height:520,
	    	border:false,
	    	modal: true,
	    	closable:false,
	    	frame:true,
	    	title:"<H1 align='center'>Cat&#225;logo de Ordenes de Compra</H1>",
	    	items:
	    		[formVentanaCatalogo],
	    		buttons:[{
	       			text:'Aceptar',  
	       	        handler: function(){
	    				var registro = gridVentanaCatalogoOrdCom.getSelectionModel().getSelected();	        	
	    				if(registro!= undefined){
	    					if(idBoton=='botbusquedaDesde'){
	    						Ext.getCmp('numordcomdes').setValue(registro.get('numordcom'));
	    						Ext.getCmp('numordcomhas').setValue(registro.get('numordcom'));
	    						gridVentanaCatalogoOrdCom.destroy();
	    						ventanaEstructura.destroy();	        		
	       					}
	       					else if(idBoton=='botbusquedaHasta'){
	       		        			Ext.getCmp('numordcomhas').setValue(registro.get('numordcom'));
	       		        			gridVentanaCatalogoOrdCom.destroy();
	       		        			ventanaEstructura.destroy();
	       					}
	    				}
	    				else{
	    					Ext.MessageBox.show({
	    						title:'Mensaje',
	    						msg:'Debe seleccionar al menos un registro a procesar',
	    						buttons: Ext.Msg.OK,
	    						icon: Ext.MessageBox.INFO
	    					});
	    				}
	    			}
	       	       },{
	       	    	   text: 'Salir',
	       	    	   handler: function(){
	       	    	   	    ventanaEstructura.destroy();
	       	       	   }
	       	    }] 	
	    });
	    ventanaEstructura.show();			
	}
	
	//Funcion que retorna Bien si es B ó Servicio si es S para ser mostrado en la gridVentanaCatalogoOrdCom
	function mostrarBieSer(valor)
	{
		if(valor=='B'){
			return 'Bien';
		}
		else
			return 'Servicio';
	}

	//Funcion que retorna el nombre del Estatus para ser mostrado en la gridVentanaCatalogoOrdCom
	function mostrarEstatus(valor)
	{
		if(valor=='1'){
			return 'COMPROMETIDA(PROCESADA)';
		}
		else
			return 'EMITIDA';
	}

	//--------------------------------------------------------------------------------------------

	var unidad_ejecutora = Ext.data.Record.create([
  		{name: 'coduniadm'},
  		{name: 'denuniadm'}
  	]);
  	
  	var dsUnidadEjecutora =  new Ext.data.Store({
  	    reader: new Ext.data.JsonReader({
  		root: 'raiz',             
  		id: "id"},unidad_ejecutora)
  	});
  						
  	var cmcatUnidadEjecutora = new Ext.grid.ColumnModel([
          {header: "Código", width: 20, sortable: true,   dataIndex: 'coduniadm'},
          {header: "Denominación", width: 40, sortable: true, dataIndex: 'denuniadm'}
  	]);
  	//componente campocatalogo para el campo cuentas contables
  	
  	comcampocatUnidadEjecutora = new com.sigesp.vista.comCampoCatalogo({
  			titvencat: "<H1 align='center'>Cat&#225;logo de Unidades Ejecutoras</H1>",
  			anchoformbus: 450,
  			altoformbus:100,
  			anchogrid: 450,
  			altogrid: 400,
  			anchoven: 500,
  			altoven: 400,
  			anchofieldset: 850,
  			datosgridcat: dsUnidadEjecutora,
  			colmodelocat: cmcatUnidadEjecutora,
  			rutacontrolador:'../../controlador/sep/sigesp_ctr_sep_solicitud.php',
  			parametros: "ObjSon={'operacion': 'buscarUnidadEjecutora','origen':'2'}",
  			arrfiltro:[{etiqueta:'Codigo',id:'codicuentad',valor:'unidadcod',longitud:'10'},
  					   {etiqueta:'Descripcion',id:'descuentad',valor:'unidadden'}],
  			posicion:'position:absolute;left:15px;top:0px',
  			tittxt:'Desde',
  			idtxt:'coduniadmdes',
  			campovalue:'coduniadm',
  			anchoetiquetatext:35,
  			anchotext:120,
  			anchocoltext:0.20,
  			idlabel:'denuniadm',
  			labelvalue:'',
  			anchocoletiqueta:0.50,
  			anchoetiqueta:0,
  			tipbus:'L',
  			binding:'C',
  			hiddenvalue:'',
  			defaultvalue:'',
  			allowblank:false
  	});

  	comcampocatUnidadEjecutorahasta = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Unidades Ejecutoras</H1>",
		anchoformbus: 450,
		altoformbus:100,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		anchofieldset: 850,
		datosgridcat: dsUnidadEjecutora,
		colmodelocat: cmcatUnidadEjecutora,
		rutacontrolador:'../../controlador/sep/sigesp_ctr_sep_solicitud.php',
		parametros: "ObjSon={'operacion': 'buscarUnidadEjecutora','origen':'2'}",
		arrfiltro:[{etiqueta:'Codigo',id:'codicuenta',valor:'unidadcod',longitud:'10'},
				   {etiqueta:'Descripcion',id:'descuenta',valor:'unidadden'}],
		posicion:'position:absolute;left:390px;top:0px',
		tittxt:'Hasta',
		idtxt:'coduniadmhas',
		campovalue:'coduniadm',
		anchoetiquetatext:35,
		anchotext:120,
		anchocoltext:0.20,
		idlabel:'denuniadmhasta',
		labelvalue:'',
		anchocoletiqueta:0.50,
		anchoetiqueta:0,
		tipbus:'L',
		binding:'C',
		hiddenvalue:'',
		defaultvalue:'',
		allowblank:false
});
	
	//--------------------------------------------------------------------------------------------
	
    //Creando el campo de proveedor
	var Proveedor = Ext.data.Record.create([
		  {name: 'cod_pro'},                             
		  {name: 'nompro'},
		  {name: 'dirpro'},
		  {name: 'rifpro'}
	]);
	                                    	
	var dsProveedor =  new Ext.data.Store({
		 reader: new Ext.data.JsonReader({
		 root: 'raiz',             
		 id: "id"},Proveedor)
	});
	                                    						
	var colmodelcatproveedor = new Ext.grid.ColumnModel([
		 {header: "<H1 align='center'>Codigo</H1>", width: 20, sortable: true,   dataIndex: 'cod_pro'},
		 {header: "<H1 align='center'>Nombre</H1>", width: 40, sortable: true, dataIndex: 'nompro'},
		 {header: "<H1 align='center'>Direccion</H1>", width: 80, sortable: true, dataIndex: 'dirpro'},
		 {header: "<H1 align='center'>RIF</H1>", width: 30, sortable: true, dataIndex: 'rifpro'}
	]);
		
	//componente campocatalogo para el campo proveedor
	comcampocatproveedor = new com.sigesp.vista.comCampoCatalogo({
			titvencat: "<H1 align='center'>Cat&#225;logo de Proveedores</H1>",
			anchoformbus: 450,
			altoformbus:180, 
			anchogrid: 450,
			altogrid: 400,
			anchoven: 470,
			altoven: 470,
			anchofieldset: 850,
			datosgridcat: dsProveedor,
			colmodelocat: colmodelcatproveedor, 
			rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_cambioestatus.php',
			parametros: "ObjSon={'operacion': 'buscarProveedores'",
			arrfiltro:[{etiqueta:'Codigo',id:'codpro',valor:'cod_pro',longitud:'10'},
					   {etiqueta:'Nombre',id:'nompro',valor:'nom_pro'},
					   {etiqueta:'Direccion',id:'dirpro',valor:'dir_pro'},
					   {etiqueta:'RIF',id:'rifpro',valor:'rif_pro'}],
			posicion:'position:absolute;left:15px;top:0px', 
			tittxt:'Desde',
			idtxt:'codprodes',
			campovalue:'cod_pro',
			anchoetiquetatext:35,
			anchotext:120,
			anchocoltext:0.20, 
			idlabel:'nombp',
			labelvalue:'',
			anchocoletiqueta:0.50, 
			anchoetiqueta:0,
			tipbus:'P',
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'---',
			allowblank:true
	});
	
	comcampocatproveedorhasta = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Proveedores</H1>",
		anchoformbus: 450,
		altoformbus:180, 
		anchogrid: 450,
		altogrid: 400,
		anchoven: 470,
		altoven: 470,
		anchofieldset: 850,
		datosgridcat: dsProveedor,
		colmodelocat: colmodelcatproveedor, 
		rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_cambioestatus.php',
		parametros: "ObjSon={'operacion': 'buscarProveedores'",
		arrfiltro:[{etiqueta:'Codigo',id:'codpr',valor:'cod_pro',longitud:'10'},
				   {etiqueta:'Nombre',id:'nompr',valor:'nom_pro'},
				   {etiqueta:'Direccion',id:'dirpr',valor:'dir_pro'},
				   {etiqueta:'RIF',id:'rifpr',valor:'rif_pro'}],
		posicion:'position:absolute;left:390px;top:0px', 
		tittxt:'Hasta',
		idtxt:'codprohas',
		campovalue:'cod_pro',
		anchoetiquetatext:35,
		anchotext:120,
		anchocoltext:0.20, 
		idlabel:'nombp',
		labelvalue:'',
		anchocoletiqueta:0.50, 
		anchoetiqueta:0,
		tipbus:'P',
		binding:'C',
		hiddenvalue:'',
		defaultvalue:'---',
		allowblank:true
	});
	
    //--------------------------------------------------------------------------------------------
	
	var botbusDesArtSer = new Ext.Button({
		id: 'botbusquedaDesdeArtSer',
		iconCls: 'menubuscar',
		style:'position:absolute;left:200px;top:45px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoArtSer(boton.id)
           }
        }
	});	
	var botbusHasArtSer = new Ext.Button({
		id: 'botbusquedaHastaArtSer',
		iconCls: 'menubuscar',
		style:'position:absolute;left:570px;top:45px',
		listeners:{
            'click' : function(boton){
				ventanaCatalogoArtSer(boton.id)
           }
        }
	});
	
	//--------------------------------------------------------------------------------------------

	function ventanaCatalogoArtSer(idBoton){	
		
		if(Ext.getCmp('tipart').items.items[0].checked){
			 Ext.MessageBox.show({
				 title:'Mensaje',
				 msg: 'Debe indicar si es Artículos o Servicios',
				 buttons: Ext.Msg.OK,
				 icon: Ext.MessageBox.INFO
	 		 });
		}
		else if (Ext.getCmp('tipart').items.items[1].checked){
			var tipo = Ext.getCmp('estcondat').items.items[1].inputValue;
			var concepto = 'Bienes';
				
			//Creacion del combo tipo de bienes
			var reTipBie = Ext.data.Record.create([
				{name:'codtipart'},
				{name:'dentipart'}           
			]);

			var	dsTipBie =  new Ext.data.Store({
				reader: new Ext.data.JsonReader({root: 'raiz', id: "id"},reTipBie)
			});
				
			var myJSONObject = {
				"operacion": 'buscarTipoArticulo'
			};	
			
			var ObjSon = JSON.stringify(myJSONObject);
			var parametros = 'ObjSon='+ObjSon; 
			Ext.Ajax.request({
				url : '../../controlador/soc/sigesp_ctr_soc_solicitud_cotizacion.php',
				params : parametros,
				method: 'POST',
				success: function (resultado, request) { 
					var datos = resultado.responseText;  
					if(datos!=''){
						var DatosNuevo = eval('(' + datos + ')');
						dsTipBie.loadData(DatosNuevo);
					}
				}//fin de success
			});//fin de ajax request
			
			//Creando datastore y columnmodel para el catalogo de bienes
			var reVentana = Ext.data.Record.create([
          	          {name: 'codart'}, 
          	          {name: 'denart'},
          	          {name: 'dentipart'},
          	          {name: 'spg_cuenta'}
	      	]);
	      	                                        	
	      	var dsVentana =  new Ext.data.Store({
	      	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	      	});
	      	                                						
	      	 var cmVentana = new Ext.grid.ColumnModel([
	      	           new Ext.grid.CheckboxSelectionModel(),
	      	           {header: "<H1 align='center'>Código</H1>", width: 40, sortable: true, dataIndex: 'codart'},
	      	           {header: "<H1 align='center'>Denominación</H1>", width: 60, sortable: true, dataIndex: 'denart'},
	      	           {header: "<H1 align='center'>Tipo</H1>", width: 60, sortable: true, dataIndex: 'dentipart'},
	      	           {header: "<H1 align='center'>Cuenta</H1>", width: 30, sortable: true, dataIndex: 'spg_cuenta'}
	      	]);
          	
	      	//Creando grid para el catalogo de bienes
	      	var gridVentanaCatalogoBienes = new Ext.grid.GridPanel({
	      		width:500,
	       		height:200,
	      		frame:true,
	      		style: 'position:absolute;left:0px;top:120px',
	      		autoScroll:true,
	      		border:true,
	      		ds: dsVentana,
	      		cm: cmVentana,
	      		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
	      		stripeRows: true,
	      		viewConfig: {forceFit:true}
	      	});
	
			//Creacion del formulario del catalogo bienes
			var formVentanaCatalogo = new Ext.FormPanel({
				width: 550,
				height: 350,
				frame:true,
				autoScroll:false,
				items: [{
					xtype:"fieldset", 
				    title:'Datos del Artículo',
				    style: 'position:absolute;left:15px;top:10px',
					border:true,
					cls: 'fondo',
					width: 500,
					height: 110,
					items:[{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:20px',
						items: [{
							layout: "form",
							border: false,
							labelWidth: 100,
							items: [{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Código',
								name: 'codigo',
								id: 'codart',									
								width: 150,
								autoCreate: {tag: 'input', type: 'text', size: '50', autocomplete: 'off', maxlength: '20'},
								changeCheck: function(){
									var textvalor = this.getValue();
									dsVentana.filter('codart',textvalor,true);
										if(String(textvalor) !== String(this.startValue)){
											this.fireEvent('change', this, textvalor, this.startValue);
										} 
								}, 
								initEvents: function(){
									AgregarKeyPress(this);
								}
							}]
						}]
			 		},
			 		{
			 			layout: "column",
						border: false,
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:50px',
						items: [{
							layout: "form",
							border: false,
							labelWidth: 100,			
							items: [{
								xtype:"combo",
		 			        	store: dsTipBie,
		 			        	labelSeparator :'',
		 			        	valueField: 'codtipart',
		 			        	displayField: 'dentipart', 
		 			        	id:'codtipart',
		 			        	typeAhead: true,
		 			        	mode: 'local',
						        triggerAction: 'all',
						        fieldLabel:'Tipo',
						   	    listWidth:200,
						   	    editable:false,
						        width:200,
								changeCheck: function(){
									var textvalor = this.getValue();
									dsVentana.filter('codtipart',textvalor,true);
									if(String(textvalor) !== String(this.startValue)){
										this.fireEvent('change', this, textvalor, this.startValue);
									} 
								}, 
								initEvents: function(){
									AgregarKeyPress(this);
								}
				    		}]
			     		}]
			   		},
			   		{
			   			layout:"column",
				   		defaults: {border: false},
				   		style: 'position:absolute;left:410px;top:75px', 
				   		border:false,
				   		items:[{
				   			layout:"form",
				   			border:false,
				   			items:[{
				   				xtype: 'button',
				   				fieldLabel: '',
				   				id: 'btagregar',
				   				text: 'Buscar',
				   				iconCls: 'menubuscar',
				   				handler: function(){
				   				
				   					obtenerMensaje('procesar','','Buscando Datos');
				   					
			   						//buscar bienes
				   					var JSONObject = {
					   					'operacion'  : 'buscar_bienes',
					   					'codart'     : Ext.getCmp('codart').getValue(),
					   					'codtipart'  : Ext.getCmp('codtipart').getValue(),
					   					'origenCat'  : 'Reporte'
					   				}
			   				
					   				var ObjSon = JSON.stringify(JSONObject);
					   				var parametros = 'ObjSon='+ObjSon; 
					   				Ext.Ajax.request({
					   					url : '../../controlador/soc/sigesp_ctr_soc_registro_orden_compra.php',
					   					params : parametros,
					   					method: 'POST',
					   					success: function ( resultado, request){
					   						Ext.Msg.hide();
					   						var datos = resultado.responseText;
					   						var objBienes = eval('(' + datos + ')');
					   						if(objBienes!=''){
					   							if(objBienes!='0'){
					   								if(objBienes.raiz == null || objBienes.raiz ==''){
					   									Ext.MessageBox.show({
										 					title:'Advertencia',
										 					msg:'No existen datos para mostrar',
										 					buttons: Ext.Msg.OK,
										 					icon: Ext.MessageBox.WARNING
										 				});
													}
													else{
					   									gridVentanaCatalogoBienes.store.loadData(objBienes);
													}
					   							}
					   							else{
					   								Ext.MessageBox.show({
										 				title:'Advertencia',
										 				msg:'Debe configurar en Empresa los digitos de las cuentas de gastos',
										 				buttons: Ext.Msg.OK,
										 				icon: Ext.MessageBox.WARNING
										 			});
					   							}
					   						}
					   					}//fin del success	
					   				});//fin del ajax request
				   		        }
				   			}]
				   		}]
					},
					gridVentanaCatalogoBienes]  
				}]   
			});
	
		    var ventanaEstructura = new Ext.Window({
			    width:560,
			    height:420,
				border:false,
				modal: true,
				closable:false,
				frame:true,
				title:"<H1 align='center'>Cat&#225;logo de Artículos</H1>",
				items:
					[formVentanaCatalogo],
					buttons:[{
			   			text:'Aceptar',  
			   	        handler: function(){
							var registro = gridVentanaCatalogoBienes.getSelectionModel().getSelected();	        	
							if(registro!= undefined){
								if(idBoton=='botbusquedaDesdeArtSer'){
									Ext.getCmp('codartserdes').setValue(registro.get('codart'));
									gridVentanaCatalogoBienes.destroy();
									ventanaEstructura.destroy();	        		
			   					}
			   					else if(idBoton=='botbusquedaHastaArtSer'){
			   		        			Ext.getCmp('codartserhas').setValue(registro.get('codart'));
			   		        			gridVentanaCatalogoBienes.destroy();
			   		        			ventanaEstructura.destroy();
			   					}
							}
							else{
								Ext.MessageBox.show({
									title:'Mensaje',
									msg:'Debe seleccionar al menos un registro a procesar',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.INFO
								});
							}
						}
			   	       },{
			   	    	   text: 'Salir',
			   	    	   handler: function(){
			   	    	   	    ventanaEstructura.destroy();
			   	       	   }
			   	    }] 	
			});
		    ventanaEstructura.show();
		}
		else if(Ext.getCmp('tipart').items.items[2].checked){
			var tipo = Ext.getCmp('estcondat').items.items[2].inputValue;
			var concepto = 'Servicios';
			//Creando datastore y columnmodel para el catalogo de servicio
			var reVentana = Ext.data.Record.create([
	      	    {name: 'codser'}, 
				{name: 'denser'},
				{name: 'preser'},
				{name: 'spg_cuenta'}
	      	]);
	      	                                        	
	      	var dsVentana =  new Ext.data.Store({
			    reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
			});
			                                						
			var cmVentana = new Ext.grid.ColumnModel([
				new Ext.grid.CheckboxSelectionModel(),
			    {header: "<H1 align='center'>Código</H1>", width: 20, sortable: true, dataIndex: 'codser'},
			    {header: "<H1 align='center'>Denominación</H1>", width: 50, sortable: true, dataIndex: 'denser'},
			    {header: "<H1 align='center'>Precio Unitario</H1>", width: 30, sortable: true, dataIndex: 'preser'},
			    {header: "<H1 align='center'>Cuenta</H1>", width: 30, sortable: true, dataIndex: 'spg_cuenta'}
			]);
			
			//Creando grid del catalogo de servicios
			var gridVentanaCatalogoServicios = new Ext.grid.GridPanel({
			 		width:500,
			 		height:230,
					frame:true,
					style: 'position:absolute;left:0px;top:90px',
					autoScroll:true,
					border:true,
					ds: dsVentana,
					cm: cmVentana,
					sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
					stripeRows: true,
					viewConfig: {forceFit:true}
			});
	
			//Creacion del formulario del catalogo servicios
			var formVentanaCatalogo = new Ext.FormPanel({
				width: 550,
				height: 400,
				frame: true,
				autoScroll:false,
				items: [{
					xtype:"fieldset", 
					title:'Datos del Servicio',
					style: 'position:absolute;left:15px;top:10px',
					border: true,
					width: 500,
					cls: 'fondo',
					height: 80,
					items:[{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:20px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 70,
								items: [{
									xtype: 'textfield',
									labelSeparator :'',
									fieldLabel: 'Código',
									name: 'codigo',
									id: 'codser',									
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"},
									changeCheck: function(){
									    var textvalor = this.getValue();
										dsVentana.filter('codser',textvalor,true);
											if(String(textvalor) !== String(this.startValue)){
												this.fireEvent('change', this, textvalor, this.startValue);
											} 
									}, 
									initEvents: function(){
										AgregarKeyPress(this);
									}
								}]
						}]
	     			},gridVentanaCatalogoServicios,
		       		{
		       			layout:"column",
		   				defaults: {border: false},
		   				style: 'position:absolute;left:400px;top:40px',
		   				border:false,
		   				items:[{
		   						layout:"form",
		   						border:false,
		   						items:[{
		   							xtype: 'button',
					   				labelSeparator :'',
					   				fieldLabel: '',
					   				id: 'btagregar',
					   				text: 'Buscar',
					   				width: 300,
					   				height: 300,
					   				binding:true,
					   				hiddenvalue:'',
					   				defaultvalue:'',
					   				iconCls: 'menubuscar',
					   				handler: function(){
					   					obtenerMensaje('procesar','','Buscando Datos');
							   				
										//buscar  servicios
										var JSONObject = {
											'operacion'  : 'buscar_servicio',
											'codser'     : Ext.getCmp('codser').getValue(),
											'origenCat'  : 'Reporte'
										}
								
										var ObjSon = JSON.stringify(JSONObject);
										var parametros = 'ObjSon='+ObjSon; 
										Ext.Ajax.request({
											url : '../../controlador/soc/sigesp_ctr_soc_registro_orden_compra.php',
											params : parametros,
											method: 'POST',
											success: function ( resultado, request){
												Ext.Msg.hide();
												var datos = resultado.responseText;
												var objServicio = eval('(' + datos + ')');
												if(objServicio!=''){
													if(objServicio.raiz == null || objServicio.raiz ==''){
					   									Ext.MessageBox.show({
										 					title:'Advertencia',
										 					msg:'No existen datos para mostrar',
										 					buttons: Ext.Msg.OK,
										 					icon: Ext.MessageBox.WARNING
										 				});
													}
													else{
														gridVentanaCatalogoServicios.store.loadData(objServicio);
													}
												}
											}//fin del success	
										});//fin del ajax request
									}
		   			  			}]
		   				}]
		   			}]  
		     	}]
		    });
	
		    var ventanaEstructura = new Ext.Window({
			    width:560,
				height:420,
				border:false,
				modal: true,
				closable:false,
				frame:true,
				title:"<H1 align='center'>Cat&#225;logo de Servicios</H1>",
				items:
					[formVentanaCatalogo],
					buttons:[{
			   			text:'Aceptar',  
			   	        handler: function(){
							var registro = gridVentanaCatalogoServicios.getSelectionModel().getSelected();	        	
							if(registro!= undefined){
								if(idBoton=='botbusquedaDesdeArtSer'){
									Ext.getCmp('codartserdes').setValue(registro.get('codser'));
									gridVentanaCatalogoServicios.destroy();
									ventanaEstructura.destroy();	        		
			   					}
			   					else if(idBoton=='botbusquedaHastaArtSer'){
			   		        			Ext.getCmp('codartserhas').setValue(registro.get('codser'));
			   		        			gridVentanaCatalogoServicios.destroy();
			   		        			ventanaEstructura.destroy();
			   					}
							}
							else{
								Ext.MessageBox.show({
									title:'Mensaje',
									msg:'Debe seleccionar al menos un registro a procesar',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.INFO
								});
							}
						}
			   	       },{
			   	    	   text: 'Salir',
			   	    	   handler: function(){
			   	    	   	    ventanaEstructura.destroy();
			   	       	   }
			   	    }] 	
			});
		    ventanaEstructura.show();
		}
	}
	
    //-------------------------------------------------------------------------------------------------------------------------	
	
	//Creando el campo de orden de compra
	var reOrdCom = Ext.data.Record.create([
	   {name: 'numordcom'},
       {name: 'estcondat'}, 
       {name: 'cod_pro'},
       {name: 'nompro'},
       {name: 'concom'},
       {name: 'fecordcom'},
       {name: 'montot'},
       {name: 'obscom'}
	]);
	                                        	
	var dsOrdCom =  new Ext.data.Store({
       reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reOrdCom)
	});
	                                										
	var cmOrdCom = new Ext.grid.ColumnModel([
	    new Ext.grid.CheckboxSelectionModel(),
		{header: "<H1 align='center'>Número de Orden</H1>", width: 60, sortable: true, dataIndex: 'numordcom'},
		{header: "<H1 align='center'>Tipo</H1>", width: 30, sortable: true, dataIndex: 'estcondat', renderer: MostrarTipo},
		{header: "<H1 align='center'>Proveedor/Beneficiario</H1>", width: 80, sortable: true, dataIndex: 'nompro'},
	    {header: "<H1 align='center'>Concepto</H1>", width: 50, sortable: true, dataIndex: 'obscom'},
	    {header: "<H1 align='center'>Fecha</H1>", width: 30, sortable: true, dataIndex: 'fecordcom'},
		{header: "<H1 align='center'>Monto</H1>", width: 30, sortable: true, dataIndex: 'montot'}	
	]);
		
	//fin creando datastore y columnmodel para el catalogo de Orden de Compra
	
	//creando grid para los detalles de Orden de Compra
	gridOrdCom = new Ext.grid.GridPanel({
	 		width:650,
	 		height:200,
			frame:true,
			title:"<H1 align='center'>Ordenes de Compra</H1>",
			style: 'position:absolute;left:10px;top:665px',
			autoScroll:true,
     		border:true,
     		ds: dsOrdCom,
     		cm: cmOrdCom,
     		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
			stripeRows: true,
			viewConfig: {forceFit:true}
	});
	
    //-------------------------------------------------------------------------------------------------------------------------	
	
	var botBuscar = new Ext.Button({
		id: 'botbuscar',
		iconCls: 'menubuscar',
		text: 'Buscar',
		style:'position:absolute;left:555px;top:565px', 
		handler: function(){
		
			var valido = true;
			var radiouno= Ext.getCmp('estcondat'); //tipo de orden de compra (bienes-servicios-ambas)
			if (radiouno.items.items[0].checked){
				var tipord = radiouno.items.items[0].inputValue;
			}
			if(radiouno.items.items[1].checked){
				var tipord = radiouno.items.items[1].inputValue;
			}
			if(radiouno.items.items[2].checked){
				var tipord = radiouno.items.items[2].inputValue;
			}
			
			var radiodos = Ext.getCmp('tipart'); //detalle (todos-articulos-servicios)
			if(radiodos.items.items[0].checked){
				var tipo = radiodos.items.items[0].inputValue;
			}
			if(radiodos.items.items[1].checked){
				var tipo = radiodos.items.items[1].inputValue;
			}
			if(radiodos.items.items[2].checked){
				var tipo = radiodos.items.items[2].inputValue;
			}
			if(Ext.getCmp('emitida').checked){ //Estatus Emitida
				var estemi = 1;
			}
			else{
				var estemi = 0;
			}
			if(Ext.getCmp('emitidaapro').checked){ //Estatus Emitida (Aprobada)
				var estemiapro = 1;
			}
			else{
				var estemiapro = 0;
			}
			if(Ext.getCmp('compro').checked){ //Estatus Comprometida (Procesada)
				var estcom = 1;
			}
			else{
				var estcom = 0;
			}
			if(Ext.getCmp('anulada').checked){ //Estatus Enulada
				var estanu = 1;
			}
			else{
				var estanu = 0;
			}
			if(Ext.getCmp('entcompra').checked){//Estatus Ent. Compra
				var estentcom = 1;
			}
			else{
				var estentcom = 0;
			}
			
			if(((tipo=='S') && (tipord=='B')) || ((tipo=='B') && (tipord=='S'))){
				valido = false;
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'No puede hacer busquedas de Bienes con detalles de Servicios o viceversa !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if(((Ext.getCmp('numordcomdes').getValue()!="") && (Ext.getCmp('numordcomhas').getValue()=="")) || ((Ext.getCmp('numordcomdes').getValue()=="") && (Ext.getCmp('numordcomhas').getValue()!=""))){
				valido = false;
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'Debe Completar el Rango de Busqueda por Número de Orden de Compra !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if((Ext.getCmp('numordcomdes').getValue()) > (Ext.getCmp('numordcomhas').getValue())){
				valido = false;
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'El Rango de Busqueda por Número de Orden de Compra No es Correcto !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if(((Ext.getCmp('codprodes').getValue()!="") && (Ext.getCmp('codprohas').getValue()=="")) || ((Ext.getCmp('codprodes').getValue()=="") && (Ext.getCmp('codprohas').getValue()!=""))){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'Debe Completar el Rango de Busqueda por Proveedor !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if((Ext.getCmp('codprodes').getValue()) > (Ext.getCmp('codprohas').getValue())){
				   valido = false;
				   Ext.Msg.show({
						title:'Mensaje',
						msg: 'El Rango de Busqueda por Proveedor No es Correcto !!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.ERROR
					});
			}
			if(((Ext.getCmp('fecordcomdes').getValue()!="") && (Ext.getCmp('fecordcomhas').getValue()=="")) || ((Ext.getCmp('fecordcomdes').getValue()=="") && (Ext.getCmp('fecordcomhas').getValue()!=""))){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'Debe Completar el Rango de Busqueda por Fechas !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if(((Ext.getCmp('fecordcomdes').getValue())>(Ext.getCmp('fecordcomhas').getValue()))){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'El Rango de Fecha No es Correcto !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if(((Ext.getCmp('coduniadmdes').getValue()!="") && (Ext.getCmp('coduniadmhas').getValue()=="")) || ((Ext.getCmp('coduniadmdes').getValue()=="") && (Ext.getCmp('coduniadmhas').getValue()!=""))){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'Debe Completar el Rango de Busqueda por Departamento !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if((Ext.getCmp('coduniadmdes').getValue()) > (Ext.getCmp('coduniadmhas').getValue())){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'El Rango de Busqueda por Departamento No es Correcto !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if(((Ext.getCmp('codartserdes').getValue()!="") && (Ext.getCmp('codartserhas').getValue()=="")) || ((Ext.getCmp('codartserdes').getValue()=="") && (Ext.getCmp('codartserhas').getValue()!=""))){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'Debe Completar el Rango de Busqueda por Artículo !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if((Ext.getCmp('codartserdes').getValue()) > (Ext.getCmp('codartserhas').getValue())){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'El Rango de Busqueda por Artículo No es Correcto !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if(valido){
				obtenerMensaje('procesar','','Buscando Datos');
				
			    //Buscar modificaciones a ordenes de compra
				var JSONObject = {
					'operacion' : 'buscar_orden_compra',
					'numordcomdes' : Ext.getCmp('numordcomdes').getValue(),
					'numordcomhas' : Ext.getCmp('numordcomhas').getValue(),
					'tipo'         : tipord,
					'codprodes'    : Ext.getCmp('codprodes').getValue(),
				    'codprohas'    : Ext.getCmp('codprohas').getValue(),
				    'fecordcomdes' : Ext.getCmp('fecordcomdes').getValue(),
				    'fecordcomhas' : Ext.getCmp('fecordcomhas').getValue(),
				    'coduniejedes' : Ext.getCmp('coduniadmdes').getValue(),
				    'coduniejehas' : Ext.getCmp('coduniadmhas').getValue(),
				    'codartdes'    : Ext.getCmp('codartserdes').getValue(),
				    'codarthas'    : Ext.getCmp('codartserhas').getValue(),
				    'codserdes'    : Ext.getCmp('codartserdes').getValue(),
				    'codserhas'    : Ext.getCmp('codartserhas').getValue(),
				    'esttip'       : tipo,
				    'estemi'       : estemi,
				    'estemiapro'   : estemiapro,
				    'estcom'       : estcom,
				    'estanu'       : estanu,
				    'estentcom'    : estentcom
				}
				
				var ObjSon = JSON.stringify(JSONObject);
				var parametros = 'ObjSon='+ObjSon; 
				Ext.Ajax.request({
					url : '../../controlador/soc/sigesp_ctr_soc_reporte_OrdenCompra.php',
					params : parametros,
					method: 'POST',
					success: function ( resultado, request){
						Ext.Msg.hide();
						var datos = resultado.responseText;
						var objetoMovbco = eval('(' + datos + ')');
						if(objetoMovbco!=''){
							gridOrdCom.store.loadData(objetoMovbco);
							fromReporteOrdenCompra.add(gridOrdCom);
							fromReporteOrdenCompra.doLayout();
						}
					}	
				});
			}
   		}
	});
	
	//--------------------------------------------------------------------------------------------
	
	var	fromTipoImpresion = new Ext.form.FieldSet({
			title:'Tipo de Impresion',
			style: 'position:absolute;left:10px;top:10px',
			border:true,
			width: 670,
			cls :'fondo',
			height: 58,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:160px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'combo',
						fieldLabel: '',
						labelSeparator :'',
						id: 'tipoimp',
						store : stOpcimp,
						editable : false,
						displayField : 'col',
						valueField : 'tipo',
						typeAhead : true,
						triggerAction : 'all',
						mode : 'local',
						emptyText:'----Seleccione----',
						listWidth:150,
						width:150,
						changeCheck: function(){
							var textvalor = this.getValue();
							dsSolCot.filter('tiposolcot',textvalor,true);
							if(String(textvalor) !== String(this.startValue)){
								this.fireEvent('change', this, textvalor, this.startValue);
							} 
						}, 
						initEvents: function(){
							AgregarKeyPress(this);
						}
					}]
				}]
			}]
	})
	
	//--------------------------------------------------------------------------------------------
	
	var	fromTipoOrdenCompra = new Ext.form.FieldSet({
    		title:'Tipo de Orden de Compra',
    		style: 'position:absolute;left:10px;top:80px',
    		border:true,
    		width: 670,
    		cls :'fondo',
    		height: 60,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:140px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: "radiogroup",
						fieldLabel: "",
						labelSeparator :'',
						columns: [100, 100, 100],
						id:"estcondat",
						binding:true,
						items: [
						        {boxLabel: 'Bienes', name: 'tipo_orden_compra',inputValue: 'B'},
						        {boxLabel: 'Servicios', name: 'tipo_orden_compra', inputValue: 'S'},
						        {boxLabel: 'Ambas', name: 'tipo_orden_compra',inputValue: 'A',checked:true}
						        ]
					}]
				}]
			}]
  	})
	
	//--------------------------------------------------------------------------------------------
	
	var	fromOrdenCompra = new Ext.form.FieldSet({
    		title:'Orden de Compra',
    		style: 'position:absolute;left:10px;top:150px',
    		border:true,
    		width: 670,
    		cls :'fondo',
    		height: 60,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:25px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 35,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Desde',
						id: 'numordcomdes',
						width: 140,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
    		},botbusDesOrdCom,
    		{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:400px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 30,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Hasta',
						id: 'numordcomhas',
						width: 140,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
	        },botbusHasOrdCom]
  	})
	
	//--------------------------------------------------------------------------------------------
	
	var	fromProveedor = new Ext.form.FieldSet({
    		title:'Proveedor',
    		style: 'position:absolute;left:10px;top:220px',
    		border:true,
    		width: 670,
    		cls :'fondo',
    		height: 60,
    		items:[				    	
		comcampocatproveedor.fieldsetCatalogo,
		comcampocatproveedorhasta.fieldsetCatalogo]  
  	})
	
	//--------------------------------------------------------------------------------------------

	var	fromFecha = new Ext.form.FieldSet({
    		title:'Fecha',
    		style: 'position:absolute;left:10px;top:290px',
    		border:true,
    		width: 670,
    		cls :'fondo',
    		height: 60,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:25px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 35,
					items: [{
						xtype:"datefield",
						labelSeparator :'',
						fieldLabel:"Desde",
						name:'fecdes',
						id: 'fecordcomdes',
						allowBlank:true,
						width:120,
						value: new Date().format('01/m/Y'),
						changeCheck: function(){
							var textvalor = this.getValue();
							dsOrdCom.filter('fecordcomdes',textvalor,true);
							if(String(textvalor) !== String(this.startValue)){
								this.fireEvent('change', this, textvalor, this.startValue);
							} 
						}, 
						initEvents: function(){
							AgregarKeyPress(this);
						},
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					}]
				}]
			},
			{	
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:400px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 35,
					items: [{
						xtype:"datefield",
						labelSeparator :'',
						fieldLabel:"Hasta",
						name:'fechas',
						id: 'fecordcomhas',
						allowBlank:true,
						width:120,
						value: new Date().format('d/m/Y'),
						changeCheck: function(){
							var textvalor = this.getValue();
							dsOrdCom.filter('fecordcomhas',textvalor,true);
							if(String(textvalor) !== String(this.startValue)){
								this.fireEvent('change', this, textvalor, this.startValue);
							} 
						}, 
						initEvents: function(){
							AgregarKeyPress(this);
						},
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					}]
				}]
			}]  
  	})
	
	//--------------------------------------------------------------------------------------------
	
	var	fromUniEje = new Ext.form.FieldSet({
    		title:'Unidad Ejecutora',
    		style: 'position:absolute;left:10px;top:360px',
    		border:true,
    		width: 670,
    		cls :'fondo',
    		height: 60,
    		items:[		
			comcampocatUnidadEjecutora.fieldsetCatalogo,
			comcampocatUnidadEjecutorahasta.fieldsetCatalogo]  		
  	})
	
	//--------------------------------------------------------------------------------------------
	
	var	fromArtSer = new Ext.form.FieldSet({
    		title:'',
    		style: 'position:absolute;left:10px;top:435px',
    		border:true,
    		width: 670,
    		cls :'fondo',
    		height: 80,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:80px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: "radiogroup",
						labelSeparator:'',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',	
						columns: [80,100,100],
						id:"tipart",
						items: [
					        {boxLabel: 'Todas', name: 'tipo',inputValue: 'T', checked:true, listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('codartdes').setValue('');
										Ext.getCmp('codarthas').setValue('');
									}
								}
					        }},
					        {boxLabel: 'Artículos', name: 'tipo', inputValue: 'A',	listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('codartdes').setValue('');
										Ext.getCmp('codarthas').setValue('');
									}
								}
							}},
					        {boxLabel: 'Servicios', name: 'tipo', inputValue: 'S',listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('codartdes').setValue('');
										Ext.getCmp('codarthas').setValue('');
									}
								}
							}}
						]
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:25px;top:45px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 35,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Desde',
						id: 'codartserdes',
						width: 120,
						disabled: true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusDesArtSer,
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:400px;top:45px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 30,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Hasta',
						id: 'codartserhas',
						width: 120,
						disabled: true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]	
			},botbusHasArtSer]
	})
	
	//--------------------------------------------------------------------------------------------
	
	var	fromEstatus = new Ext.form.FieldSet({
    		title:'Estatus',
    		style: 'position:absolute;left:10px;top:525px',
    		border:true,
    		width: 510,
    		cls :'fondo',
    		height: 90,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:80px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Emitida',
						id: 'emitida',
						inputValue:1,
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:225px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Emitida (Aprobada)',
						id: 'emitidaapro',
						inputValue:1,
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:365px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Comprometida (Procesada)',
						id: 'compro',
						inputValue:1,
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:80px;top:40px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Anulada',
						id: 'anulada',
						inputValue:1,
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:225px;top:40px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Ent. Compra',
						id: 'entcompra',
						inputValue:1,
						allowBlank:true
					}]
				}]
			}] 
  	})
	
	//--------------------------------------------------------------------------------------------
	
	//Creacion del formulario
	var Xpos = ((screen.width/2)-(650/2)); //375
	var Ypos = ((screen.height/2)-(650/2));
	fromReporteOrdenCompra = new Ext.FormPanel({
		applyTo: 'formReporteOrdenCompra',
		width:740, //700
		height: 500,
		title: "<H1 align='center'>Reporte Orden de Compra</H1>",
		frame:true,
		autoScroll:true,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'position:absolute;margin-left:'+Xpos+'px;margin-top:25px;', 
		items: [fromTipoImpresion,
		        fromTipoOrdenCompra,
		        fromOrdenCompra,
			    fromProveedor,
			    fromFecha,
			    fromUniEje,
			    fromArtSer,
			    fromEstatus,
			    botBuscar
			    ]
		});	
		     
		fromReporteOrdenCompra.doLayout();
	});	

	//-------------------------------------------------------------------------------------------------------------------------	

	function irCancelar(){
		limpiarFormulario(fromReporteOrdenCompra);
		gridOrdCom.store.removeAll();
	}
	
	function irNuevo(){
		
	}
	
	function irGuardar(){
		
	}
	
	function irBuscar(){
		
	}
	
	function irEliminar(){
		
	}
	
	function irAnular(){
		
	}
	
	function irProcesar(){
		
	}
	
	function irImprimir(){
		
		var registro = gridOrdCom.getSelectionModel().getSelections();
		if(registro.length>0){
			var ordenes = '';
			for(var i=0; i<=registro.length-1; i++){
				var ordcom=registro[i];
				numsol = ordcom.get('numordcom');
				tipo = ordcom.get('estcondat');
				if(i==0){
					ordenes=numsol+">"+tipo;	
				}
				else{
					ordenes=ordenes+">>"+numsol+">"+tipo;
				}
			}
			if(ordenes==""){
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'Debe seleccionar documentos para imprimir !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.INFO
				});
			}
			else{
				tiporeporte = "SELECTIVO";
				var JSONObject = {
						'ordenes'     : ordenes,
						'tiporeporte' : tiporeporte,	
				}
				var ObjSon = JSON.stringify(JSONObject);
				if(Ext.getCmp('tipoimp').getValue()=='E'){
					window.open("reporte/sigesp_soc_rpp_listado_orden_compra_excel.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes"); 
				}
				else{
					window.open("reporte/sigesp_soc_rpp_listado_orden_compra.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
				}
			}
		}
		else{
			//tipo de orden de compra (bienes-servicios-ambas)
			if (Ext.getCmp('estcondat').items.items[0].checked){
				var tipord = Ext.getCmp('estcondat').items.items[0].inputValue;
			}
			if(Ext.getCmp('estcondat').items.items[1].checked){
				var tipord = Ext.getCmp('estcondat').items.items[1].inputValue;
			}
			if(Ext.getCmp('estcondat').items.items[2].checked){
				var tipord = Ext.getCmp('estcondat').items.items[2].inputValue;
			}
			
			//detalle (todos-articulos-servicios)
			if(Ext.getCmp('tipart').items.items[0].checked){
				var tipo = Ext.getCmp('tipart').items.items[0].inputValue;
			}
			if(Ext.getCmp('tipart').items.items[1].checked){
				var tipo = Ext.getCmp('tipart').items.items[1].inputValue;
			}
			if(Ext.getCmp('tipart').items.items[2].checked){
				var tipo = Ext.getCmp('tipart').items.items[2].inputValue;
			}
			
			//Estatus
			if(Ext.getCmp('emitida').checked){ //Estatus Emitida
				var estemi = '1';
			}
			else{
				var estemi = '0';
			}
			if(Ext.getCmp('emitidaapro').checked){ //Estatus Emitida (Aprobada)
				var estemiapro = '1';
			}
			else{
				var estemiapro = '0';
			}
			if(Ext.getCmp('compro').checked){ //Estatus Comprometida (Procesada)
				var estcom = '2';
			}
			else{
				var estcom = '0';
			}
			if(Ext.getCmp('anulada').checked){ //Estatus Enulada
				var estanu = '1';
			}
			else{
				var estanu = '0';
			}
			if(Ext.getCmp('entcompra').checked){//Estatus Ent. Compra
				var estentcom = '1';
			}
			else{
				var estentcom = '0';
			}
			var tiporeporte = "NORMAL";
			var valido = true;
			if(((tipo=='S') && (tipord=='B')) || ((tipo=='B') && (tipord=='S'))){
				valido = false;
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'No puede hacer busquedas de Bienes con detalles de Servicios o viceversa !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if(((Ext.getCmp('numordcomdes').getValue()!="") && (Ext.getCmp('numordcomhas').getValue()=="")) || ((Ext.getCmp('numordcomdes').getValue()=="") && (Ext.getCmp('numordcomhas').getValue()!=""))){
				valido = false;
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'Debe Completar el Rango de Busqueda por Número de Orden de Compra !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if((Ext.getCmp('numordcomdes').getValue()) > (Ext.getCmp('numordcomhas').getValue())){
				valido = false;
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'El Rango de Busqueda por Número de Orden de Compra No es Correcto !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if(((Ext.getCmp('codprodes').getValue()!="") && (Ext.getCmp('codprohas').getValue()=="")) || ((Ext.getCmp('codprodes').getValue()=="") && (Ext.getCmp('codprohas').getValue()!=""))){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'Debe Completar el Rango de Busqueda por Proveedor !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if((Ext.getCmp('codprodes').getValue()) > (Ext.getCmp('codprohas').getValue())){
				   valido = false;
				   Ext.Msg.show({
						title:'Mensaje',
						msg: 'El Rango de Busqueda por Proveedor No es Correcto !!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.ERROR
					});
			}
			if(((Ext.getCmp('fecordcomdes').getValue()!="") && (Ext.getCmp('fecordcomhas').getValue()=="")) || ((Ext.getCmp('fecordcomdes').getValue()=="") && (Ext.getCmp('fecordcomhas').getValue()!=""))){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'Debe Completar el Rango de Busqueda por Fechas !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if(((Ext.getCmp('fecordcomdes').getValue())>(Ext.getCmp('fecordcomhas').getValue()))){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'El Rango de Fecha No es Correcto !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if(((Ext.getCmp('coduniadmdes').getValue()!="") && (Ext.getCmp('coduniadmhas').getValue()=="")) || ((Ext.getCmp('coduniadmdes').getValue()=="") && (Ext.getCmp('coduniadmhas').getValue()!=""))){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'Debe Completar el Rango de Busqueda por Departamento !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if((Ext.getCmp('coduniadmdes').getValue()) > (Ext.getCmp('coduniadmhas').getValue())){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'El Rango de Busqueda por Departamento No es Correcto !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if(((Ext.getCmp('codartserdes').getValue()!="") && (Ext.getCmp('codartserhas').getValue()=="")) || ((Ext.getCmp('codartserdes').getValue()=="") && (Ext.getCmp('codartserhas').getValue()!=""))){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'Debe Completar el Rango de Busqueda por Artículo !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if((Ext.getCmp('codartserdes').getValue()) > (Ext.getCmp('codartserhas').getValue())){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'El Rango de Busqueda por Artículo No es Correcto !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			
			if(valido){
				var JSONObject = {
						'numordcomdes' : Ext.getCmp('numordcomdes').getValue(),
						'numordcomhas' : Ext.getCmp('numordcomhas').getValue(),
						'tipo'         : tipord,
						'codprodes'    : Ext.getCmp('codprodes').getValue(),
					    'codprohas'    : Ext.getCmp('codprohas').getValue(),
					    'fecordcomdes' : Ext.getCmp('fecordcomdes').getValue(),
					    'fecordcomhas' : Ext.getCmp('fecordcomhas').getValue(),
					    'coduniadmdes' : Ext.getCmp('coduniadmdes').getValue(),
					    'coduniadmhas' : Ext.getCmp('coduniadmhas').getValue(),
					    'codartdes'    : Ext.getCmp('codartserdes').getValue(),
					    'codarthas'    : Ext.getCmp('codartserhas').getValue(),
					    'codserdes'    : Ext.getCmp('codartserdes').getValue(),
					    'codserhas'    : Ext.getCmp('codartserhas').getValue(),
					    'esttip'       : tipo,
					    'estemi'       : estemi,
					    'estemiapro'   : estemiapro,
					    'estcom'       : estcom,
					    'estanu'       : estanu,
					    'estentcom'    : estentcom,
					    'tiporeporte'  : tiporeporte
				
				}
				var ObjSon = JSON.stringify(JSONObject);	
				if(Ext.getCmp('tipoimp').getValue()=='E'){
					window.open("reporte/sigesp_soc_rpp_listado_orden_compra_excel.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes"); 
				}
				else{
					window.open("reporte/sigesp_soc_rpp_listado_orden_compra.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
				}
			}
		}
	}
	
	function irDescargar(){
		
	}
	
	function MostrarTipo(valor){
		if(valor=='B'){
			return 'Bienes';
		}
		else if(valor=='S'){
			return 'Servicios';
		}
	}
	
	
	
	