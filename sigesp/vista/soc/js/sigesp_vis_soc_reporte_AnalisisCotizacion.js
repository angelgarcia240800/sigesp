/**
 * 
 */
var fromReporteAnalisisCotizacion = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;
var gridAnaCot = null;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';

	//Datos del tipo distribucion
	var tipo = [ ['BIENES', 'B'], 
	             ['SERVICIOS', 'S'] ];
	
	var stTipo = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : tipo 
	});
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	var botbusDesAnaCot = new Ext.Button({
		id: 'botbusquedaDesdeAnaCot',
		iconCls: 'menubuscar',
		style:'position:absolute;left:215px;top:10px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoAnaCot(boton.id)
           }
        }
	});	
	var botbusHasAnaCot = new Ext.Button({
		id: 'botbusquedaHastaAnaCot',
		iconCls: 'menubuscar',
		style:'position:absolute;left:585px;top:10px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoAnaCot(boton.id)
           }
        }
	});	
	
	//--------------------------------------------------------------------------------------------

	function ventanaCatalogoAnaCot(idBoton){

		//Creando el campo de analisis de cotizacion
		var reVentana = Ext.data.Record.create([
	          {name: 'numanacot'}, 
	          {name: 'numsolcot'},
	          {name: 'obsana'},
			  {name: 'fecanacot'},
	          {name: 'tipsolcot'},
	          {name: 'estana'}
		]);
		                                        	
		var dsVentana =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
		});
		                                						
		 var cmVentana = new Ext.grid.ColumnModel([
	           new Ext.grid.CheckboxSelectionModel(),
	           {header: "<H1 align='center'>Nro. Análisis</H1>", width: 50, sortable: true, dataIndex: 'numanacot'},
	           {header: "<H1 align='center'>Nro. Solicitud</H1>", width: 50, sortable: true, dataIndex: 'numsolcot'},
	           {header: "<H1 align='center'>Observación</H1>", width: 50, sortable: true, dataIndex: 'obsana'},
	           {header: "<H1 align='center'>Fecha</H1>", width: 30, sortable: true, dataIndex: 'fecanacot', renderer: Ext.util.Format.dateRenderer('m/d/Y')},
	           {header: "<H1 align='center'>Tipo</H1>", width: 30, align: 'center', sortable: true, dataIndex: 'tipsolcot', renderer: mostrarBieSer},
			   {header: "<H1 align='center'>Estatus</H1>", width: 40, sortable: true, dataIndex: 'estana', renderer: mostrarEstatus}
		]);
		
		//fin creando datastore y columnmodel para el catalogo de analisis de cotizacion
		 
		 gridVentanaCatalogoAnaCot = new Ext.grid.GridPanel({
		 		width:550,
		 		height:270,
				frame:true,
				style: 'position:absolute;left:0px;top:130px',
				autoScroll:true,
				border:true,
				ds: dsVentana,
	    		cm: cmVentana,
				sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
	    		stripeRows: true,
	    		viewConfig: {forceFit:true}
		});
		
		//Creacion del formulario del catalogo de analisis de cotizacion
		var formVentanaCatalogo = new Ext.FormPanel({
				width: 600,
				height: 450,
				style: 'position:absolute;left:5px;top:10px',
				frame: true,
				autoScroll:false,
				items: [{
					xtype:"fieldset", 
					title:'Datos del Análisis de Cotización',
					style: 'position:absolute;left:15px;top:10px',
					border:true,
					width: 550,
					cls:'fondo',
					height: 120,
					items:[ {
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:20px',
						items: [{
							layout: "form",
							border: false,
							labelWidth: 130,
							items: [{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Nro. Solicitud Cotización',
								name: 'nro_solicitud',
								id: 'numsolcot',									
								width: 150,
								changeCheck: function(){
									var textvalor = this.getValue();
									dsVentana.filter('numsolcot',textvalor,true);
									if(String(textvalor) !== String(this.startValue)){
										this.fireEvent('change', this, textvalor, this.startValue);
									} 
								}, 
								initEvents: function(){
									AgregarKeyPress(this);
								},
								autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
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
							labelWidth: 130,
							items: [{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Nro. Análisis Cotización',
								name: 'nro_anacot',
								id: 'numanacot',									
								width: 150,
								changeCheck: function(){
									var textvalor = this.getValue();
									dsVentana.filter('numanacot',textvalor,true);
									if(String(textvalor) !== String(this.startValue)){
										this.fireEvent('change', this, textvalor, this.startValue);
									} 
								}, 
								initEvents: function(){
									AgregarKeyPress(this);
								},
								autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
							}]
						}]
					},
					{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:360px;top:20px',
						items: [{
							layout: "form",
							border: false,
							labelWidth: 50,
							items: [{
								xtype:"datefield",
								labelSeparator :'',
								fieldLabel:"Desde",
								id: 'fecanacotdesde',
								allowBlank:true,
								changeCheck: function(){
									var textvalor = this.getValue();
									dsVentana.filter('fecanacotdesde',textvalor,true);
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
						style: 'position:absolute;left:360px;top:50px',
						items: [{
							layout: "form",
							border: false,
							labelWidth: 50,
							items: [{
								xtype:"datefield",
								fieldLabel:"Hasta",
								labelSeparator :'',
								id: 'fecanacothasta',
								allowBlank:true,
								changeCheck: function(){
									var textvalor = this.getValue();
									dsVentana.filter('fecanacothasta',textvalor,true);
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
					},gridVentanaCatalogoAnaCot,
					{
				   		layout:"column",
				   		defaults: {border: false},
				   		style: 'position:absolute;left:400px;top:85px',
				   		border:false,
				   		items:[{
				   			layout:"form",
				   			border:false,
				   			items:[{
				   				xtype: 'button',
				   				labelSeparator :'',
				   				fieldLabel: '',
				   				id: 'btbuscar',
				   				text: 'Buscar Solicitud',
				   				width: 300,
				   				height: 300,
				   				iconCls: 'menubuscar',
				   				handler: function(){
			   				
				   				    obtenerMensaje('procesar','','Buscando Datos');
					   				
									//buscar solicitudes de cotizacion
				   				    var JSONObject = {
					   					'operacion'      : 'buscar_anacot',
					   					'numsolcot'      : Ext.getCmp('numsolcot').getValue(),
					   					'numanacot'      : Ext.getCmp('numanacot').getValue(),
					   					'fecdes'         : Ext.getCmp('fecanacotdesde').getValue(),
				   			    	    'fechas'         : Ext.getCmp('fecanacothasta').getValue()
					   				}
								
					   				var ObjSon = JSON.stringify(JSONObject);
					   				var parametros = 'ObjSon='+ObjSon; 
					   				Ext.Ajax.request({
					   					url : '../../controlador/soc/sigesp_ctr_soc_analisis_cotizacion.php',
					   					params : parametros,
					   					method: 'POST',
					   					success: function (resultado, request){
						   					Ext.Msg.hide();
					   						var datos = resultado.responseText;
					   						var objAnacot = eval('(' + datos + ')');
					   						if(objAnacot!=''){
					   							if(objAnacot!='0'){
					   								if(objAnacot.raiz == null || objAnacot.raiz ==''){
					   									Ext.MessageBox.show({
										 					title:'Advertencia',
										 					msg:'No existen datos para mostrar',
										 					buttons: Ext.Msg.OK,
										 					icon: Ext.MessageBox.WARNING
										 				});
													}
													else{
														gridVentanaCatalogoAnaCot.store.loadData(objAnacot);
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
		   	     	}]  
				}]   	
			});
		
		//Funcion que retorna Bien si es B ó Servicio si es S para ser mostrado en la gridVentanaCatalogoOrdCom
		function mostrarBieSer(valor)
		{
			if(valor=='B'){
				return 'Bien';
			}
			else
				return 'Servicio';
		}
		
		//Funcion que retorna el estatus del analisis de cotizacion para ser mostrado en la gridVentanaCatalogoOrdCom
		function mostrarEstatus(valor)
		{
			if(valor==0){
				return 'Registrada';
			}
			if(valor==1){
				return 'Procesada';
			}
			else
				return '-------';
		}
		
	    var ventanaEstructura = new Ext.Window({
	    	width:600,
			height:520,
	    	border:false,
	    	modal: true,
	    	closable:false,
	    	frame:true,
	    	title:"<H1 align='center'>Cat&#225;logo de Análisis de Cotización</H1>",
	    	items:
	    		[formVentanaCatalogo],
	    		buttons:[{
	       			text:'Aceptar',  
	       	        handler: function(){
	    				var registro = gridVentanaCatalogoAnaCot.getSelectionModel().getSelected();	        	
	    				if(registro!= undefined){
	    					if(idBoton=='botbusquedaDesdeAnaCot'){
	    						Ext.getCmp('numanacotdes').setValue(registro.get('numanacot'));
	    						gridVentanaCatalogoAnaCot.destroy();
	    						ventanaEstructura.destroy();	        		
	       					}
	       					else if(idBoton=='botbusquedaHastaAnaCot'){
	       		        			Ext.getCmp('numanacothas').setValue(registro.get('numanacot'));
	       		        			gridVentanaCatalogoAnaCot.destroy();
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

    //-------------------------------------------------------------------------------------------------------------------------	
	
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
			arrfiltro:[{etiqueta:'Código',id:'codpro',valor:'codpro',longitud:'10'},
					   {etiqueta:'Nombre',id:'nompro',valor:'nom_pro'},
					   {etiqueta:'Dirección',id:'dirpro',valor:'dir_pro'},
					   {etiqueta:'RIF',id:'rifpro',valor:'rif_pro'}],
			posicion:'position:absolute;left:40px;top:0px', 
			tittxt:'Desde',
			idtxt:'codprodes',
			campovalue:'cod_pro',
			anchoetiquetatext:35, //60
			anchotext:120, //100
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
		arrfiltro:[{etiqueta:'Código',id:'codp',valor:'codpro',longitud:'10'},
				   {etiqueta:'Nombre',id:'nomp',valor:'nom_pro'},
				   {etiqueta:'Dirección',id:'dirp',valor:'dir_pro'},
				   {etiqueta:'RIF',id:'rifp',valor:'rif_pro'}],
		posicion:'position:absolute;left:410px;top:0px', 
		tittxt:'Hasta',
		idtxt:'codprohas',
		campovalue:'cod_pro',
		anchoetiquetatext:30,
		anchotext:120,
		anchocoltext:0.19, 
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
	
	//Creando el campo de analisis de cotizacion
	var reVentana = Ext.data.Record.create([
		   {name: 'numanacot'},
	       {name: 'tipsolcot'}, 
	       {name: 'obsana'},
	       {name: 'fecanacot'}
	]);
	                                        	
	var dsVentana =  new Ext.data.Store({
		   reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	});
	                                										
	var comVentana = new Ext.grid.ColumnModel([
		{header: "<H1 align='center'>Número de Orden</H1>", width: 60, sortable: true, dataIndex: 'numanacot'},
		{header: "<H1 align='center'>Tipo</H1>", width: 30, sortable: true, dataIndex: 'tipsolcot', renderer: MostrarTipo},
	    {header: "<H1 align='center'>Observacion</H1>", width: 50, sortable: true, dataIndex: 'obsana'},
	    {header: "<H1 align='center'>Fecha</H1>", width: 30, sortable: true, dataIndex: 'fecanacot'}	
	]);
	//fin creando datastore y columnmodel para el catalogo de analisis de cotizaciones
	
	//Creando grid para los detalles de analisis de cotizacion
	gridAnaCot = new Ext.grid.GridPanel({
	 		width:650,
	 		height:200,
			frame:true,
			title:"<H1 align='center'>Analísis de Cotizaciones</H1>",
			style: 'position:absolute;left:10px;top:720px',
			autoScroll:true,
     		border:true,
     		ds: dsVentana,
     		cm: comVentana,
			stripeRows: true,
			viewConfig: {forceFit:true}
	});

	//--------------------------------------------------------------------------------------------
	
	var fromAnaCot = new Ext.form.FieldSet({
    		title:'Análisis de Cotización',
    		style: 'position:absolute;left:10px;top:10px',
    		border:true,
    		width: 650,
    		cls :'fondo',
    		height: 60,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:45px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 35,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Desde',
						id: 'numanacotdes',
						width: 120,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
	        },botbusDesAnaCot,
	        {
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:420px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 30,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Hasta',
						id: 'numanacothas',
						width: 120,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
	        },botbusHasAnaCot]
	})

	//--------------------------------------------------------------------------------------------

	var fromProveedores = new Ext.form.FieldSet({
    		title:'Proveedores',
    		style: 'position:absolute;left:10px;top:80px',
    		border:true,
    		width: 650,
    		cls :'fondo',
    		height: 60,
    		items:[comcampocatproveedor.fieldsetCatalogo,
    		       comcampocatproveedorhasta.fieldsetCatalogo
    		       ]
	}) 

	//--------------------------------------------------------------------------------------------

	var fromFecAnaCot = new Ext.form.FieldSet({
    		title:'Fecha del Análisis de Cotización',
    		style: 'position:absolute;left:10px;top:150px',
    		border:true,
    		width: 650,
    		cls :'fondo',
    		height: 60,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:50px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 35,
					items: [{
						xtype: "datefield",
						labelSeparator: '',
						fieldLabel: 'Desde',
						id: 'fecanacotdes',
						allowBlank: true,
						width: 120,
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:420px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 35,
					items: [{
						xtype: "datefield",
						labelSeparator: '',
						fieldLabel: 'Hasta',
						id: 'fecanacothas',
						width: 120,
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					}]
				}]
			}]
	})

	//--------------------------------------------------------------------------------------------

	var fromTipo = new Ext.form.FieldSet({
			title:'Tipo del Análisis de Cotización',
			style: 'position:absolute;left:10px;top:220px',
			border:true,
			width: 650,
			cls :'fondo',
			height: 60,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:220px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'combo',
						labelSeparator: '',
						fieldLabel: 'Tipo',
						id: 'tipsolcot',
						store: stTipo,
						editable: false,
						displayField: 'col',
						valueField: 'tipo',
						typeAhead: true,
						triggerAction: 'all',
						mode: 'local',
						emptyText: '----Seleccione----',
						listWidth: 120,
						width: 120,
						changeCheck: function(){
							var textvalor = this.getValue();
							dsAnaCot.filter('tipsolcot',textvalor,true);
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

	//Creacion del formulario
	var Xpos = ((screen.width/2)-(375));
	var Ypos = ((screen.height/2)-(650/2));
	fromReporteAnalisisCotizacion = new Ext.FormPanel({
		applyTo: 'formReporteAnalisisCotizacion',
		width:690,
		height: 350,
		title: "<H1 align='center'>Reporte de An&#225;lisis de Cotizaci&#243;n</H1>",
		frame:true,
		autoScroll:true,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'margin-left:'+Xpos+'px;margin-top:70px;', 
		items: [fromAnaCot,
		        fromProveedores,
		        fromFecAnaCot,
		        fromTipo
		        ]
		});	
		     
		fromReporteAnalisisCotizacion.doLayout();
});	

	//-------------------------------------------------------------------------------------------------------------------------	
	
	function irCancelar(){
		limpiarFormulario(fromReporteAnalisisCotizacion);
		gridAnaCot.store.removeAll();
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
		var valido = true;
		
		if((Ext.getCmp('numanacotdes').getValue()) > (Ext.getCmp('numanacothas').getValue())){
			valido = false;
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'El Rango de Busqueda por Número de Análisis de Cotización No es Correcto !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
			});
		}
		if((Ext.getCmp('codprodes').getValue()) > (Ext.getCmp('codprohas').getValue())){
			valido = false;
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'El Rango de Busqueda por Código de Proveedor No es Correcto !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
			});
		}
		if((Ext.getCmp('fecanacotdes').getValue()) > (Ext.getCmp('fecanacothas').getValue())){
			valido = false;
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'El Rango de Busqueda por Fecha No es Correcto !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
			});
		}
		if(valido){
			var JSONObject = {
					'numanacotdes' : Ext.getCmp('numanacotdes').getValue(),
				    'numanacothas' : Ext.getCmp('numanacothas').getValue(),
			        'codprodes'    : Ext.getCmp('codprodes').getValue(),
				    'codprohas'    : Ext.getCmp('codprohas').getValue(),
				    'fecanacotdes' : Ext.getCmp('fecanacotdes').getValue(),
				    'fecanacothas' : Ext.getCmp('fecanacothas').getValue(),
				    'tipo'         : Ext.getCmp('tipsolcot').getValue()
			}

			var ObjSon = JSON.stringify(JSONObject);	 
			window.open("reporte/sigesp_soc_rpp_analisis_cotizacion.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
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
	
	

	
