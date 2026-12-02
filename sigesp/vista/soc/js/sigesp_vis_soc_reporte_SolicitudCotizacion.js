/**
 * 
 */
var fromReporteSolicitudCotizacion = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;
var gridSolCot = null;


Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//Datos del combo tipo distribucion
	var tipo = [ [ 'BIENES', 'B' ], 
	             [ 'SERVICIOS', 'S' ] ];
	
	var stTipo = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : tipo
	});
	
    //-------------------------------------------------------------------------------------------------------------------------	
	
	//Datos del combo estatus
	var estatus = [ [ 'REGISTRADA', 'R' ], 
	                [ 'PROCESADA', 'P' ] ];  
	
	var stEstatus = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : estatus
	});
	
    //-------------------------------------------------------------------------------------------------------------------------	
	
	var botbusDesSolCot = new Ext.Button({
		id: 'botbusquedaDesde',
		iconCls: 'menubuscar',
		style:'position:absolute;left:215px;top:10px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoSolCot(boton.id)
           }
        }
	});	
	var botbusHasSolCot = new Ext.Button({
		id: 'botbusquedaHasta',
		iconCls: 'menubuscar',
		style:'position:absolute;left:590px;top:10px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoSolCot(boton.id)
           }
        }
	});	
	
	//--------------------------------------------------------------------------------------------

	function ventanaCatalogoSolCot(idBoton){
		
		//Data del combo tipo distribucion
		var reTipo = [ [ 'BIENES', 'B' ], 
		             [ 'SERVICIOS', 'S' ] ];
		
		var stTipoDis = new Ext.data.SimpleStore({
			fields : [ 'col', 'tipo' ],
			data : reTipo
		});
		
		//Creando el campo de solicitud de cotizacion
		var reVentana = Ext.data.Record.create([
	          {name: 'numsolcot'}, 
	          {name: 'consolcot'},
	          {name: 'fecsol'}
		]);
		                                        	
		var dsVentana =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
		});
		                                						
		 var cmVentana = new Ext.grid.ColumnModel([
	           new Ext.grid.CheckboxSelectionModel(),
	           {header: "<H1 align='center'>Nro. Solicitud</H1>", width: 40, align: 'center', sortable: true, dataIndex: 'numsolcot'},
	           {header: "<H1 align='center'>Concepto</H1>", width: 80, sortable: true, dataIndex: 'consolcot'},
			   {header: "<H1 align='center'>Fecha</H1>", width: 30, align: 'center', sortable: true, dataIndex: 'fecsol'}
		]);
		//fin creando datastore y columnmodel para el catalogo de solicitud de cotizacion
		 
		 gridVentanaCatalogoSolCot = new Ext.grid.GridPanel({
		 		width:550,
		 		height:280,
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
		
		//Creacion del formulario del catalogo de solicitud de cotizacion
		var formVentanaCatalogo = new Ext.FormPanel({
				width: 600,
				height: 450,
				style: 'position:absolute;left:5px;top:10px',
				frame: true,
				autoScroll:false,
				items: [{
					xtype:"fieldset", 
					title:'Datos de la Solicitud',
					style: 'position:absolute;left:15px;top:10px',
					border:true,
					width: 550,
					cls :'fondo',
					height: 120,
					items:[ {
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
								fieldLabel: 'Nro. Solicitud',
								name: 'nro_solicitud',
								id: 'numsolic',									
								width: 150,
								autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"},
								changeCheck: function(){
									var textvalor = this.getValue();
									dsVentana.filter('numsolic',textvalor,true);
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
							labelWidth: 100,
							items: [{
								xtype: 'combo',
								fieldLabel: 'Tipo',
								labelSeparator :'',
								id: 'tipsol',
								store : stTipoDis,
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
									dsVentana.filter('tipsol',textvalor,true);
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
						style: 'position:absolute;left:360px;top:20px',
						items: [{
							layout: "form",
							border: false,
							labelWidth: 50,
							items: [{
								xtype:"datefield",
								labelSeparator :'',
								fieldLabel:"Desde",
								name:'fdesde',
								id: 'fecsolcotdesde',
								allowBlank:true,
								value: new Date().format('01/m/Y'),
								changeCheck: function(){
									var textvalor = this.getValue();
									dsVentana.filter('fecsolcotdesde',textvalor,true);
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
								name:'fhasta',
								id: 'fecsolcothasta',
								allowBlank:true,
								value: new Date().format('d/m/Y'),
								changeCheck: function(){
									var textvalor = this.getValue();
									dsVentana.filter('fecsolcothasta',textvalor,true);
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
					},gridVentanaCatalogoSolCot,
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
					   					'operacion'      : 'buscar_solcot',
					   					'numsolcot'      : Ext.getCmp('numsolic').getValue(),
					   					'tipsolcot'      : Ext.getCmp('tipsol').getValue(),
					   					'codpro'         : '',
					   					'fecdes'         : Ext.getCmp('fecsolcotdesde').getValue(),
				   			    	    'fechas'         : Ext.getCmp('fecsolcothasta').getValue()
					   				}
								
					   				var ObjSon = JSON.stringify(JSONObject);
					   				var parametros = 'ObjSon='+ObjSon; 
					   				Ext.Ajax.request({
					   					url : '../../controlador/soc/sigesp_ctr_soc_solicitud_cotizacion.php',
					   					params : parametros,
					   					method: 'POST',
					   					success: function (resultado, request){
						   					Ext.Msg.hide();
					   						var datos = resultado.responseText;
					   						var objSolcot = eval('(' + datos + ')');
					   						if(objSolcot!=''){
					   							if(objSolcot!='0'){
					   								if(objSolcot.raiz == null || objSolcot.raiz ==''){
					   									Ext.MessageBox.show({
										 					title:'Advertencia',
										 					msg:'No existen datos para mostrar',
										 					buttons: Ext.Msg.OK,
										 					icon: Ext.MessageBox.WARNING
										 				});
													}
													else{
					   									gridVentanaCatalogoSolCot.store.loadData(objSolcot);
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
		
	    var ventanaEstructura = new Ext.Window({
	    	width:600,
			height:520,
	    	border:false,
	    	modal: true,
	    	closable:false,
	    	frame:true,
	    	title:"<H1 align='center'>Cat&#225;logo de Solicitudes de Cotización</H1>",
	    	items:
	    		[formVentanaCatalogo],
	    		buttons:[{
	       			text:'Aceptar',  
	       	        handler: function(){
	    				var registro = gridVentanaCatalogoSolCot.getSelectionModel().getSelected();	        	
	    				if(registro!= undefined){
	    					if(idBoton=='botbusquedaDesde'){
	    						Ext.getCmp('numsolcotdes').setValue(registro.get('numsolcot'));
	    						gridVentanaCatalogoSolCot.destroy();
	    						ventanaEstructura.destroy();	        		
	       					}
	       					else if(idBoton=='botbusquedaHasta'){
	       		        			Ext.getCmp('numsolcothas').setValue(registro.get('numsolcot'));
	       		        			gridVentanaCatalogoSolCot.destroy();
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
			anchoven: 480,
			altoven: 480,
			anchofieldset: 850,
			datosgridcat: dsProveedor,
			cls:'fondo',
			colmodelocat: colmodelcatproveedor, 
			rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_cambioestatus.php',
			parametros: "ObjSon={'operacion': 'buscarProveedores'",
			arrfiltro:[{etiqueta:'Código',id:'codpr',valor:'codpro',longitud:'10'},
					   {etiqueta:'Nombre',id:'nompr',valor:'nom_pro'},
					   {etiqueta:'Dirección',id:'dirpr',valor:'dir_pro'},
					   {etiqueta:'RIF',id:'rifpr',valor:'rif_pro'}],
			posicion:'position:absolute;left:35px;top:0px', 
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
		arrfiltro:[{etiqueta:'Código',id:'codp',valor:'codpro',longitud:'10'},
				   {etiqueta:'Nombre',id:'nomp',valor:'nom_pro'},
				   {etiqueta:'Dirección',id:'dirp',valor:'dir_pro'},
				   {etiqueta:'RIF',id:'rifp',valor:'rif_pro'}],
		posicion:'position:absolute;left:420px;top:0px', 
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
		
    //-------------------------------------------------------------------------------------------------------------------------	
	
	var botbusDesSEP = new Ext.Button({
		id: 'botbusquedaDesdeSEP',
		iconCls: 'menubuscar',
		style:'position:absolute;left:215px;top:10px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoSEP(boton.id)
           }
        }
	});	
	var botbusHasSEP = new Ext.Button({
		id: 'botbusquedaHastaSEP',
		iconCls: 'menubuscar',
		style:'position:absolute;left:595px;top:10px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoSEP(boton.id)
           }
        }
	});	
	
	//--------------------------------------------------------------------------------------------
	
	function ventanaCatalogoSEP(idBoton){
		
		//Datos del combo tipo distribucion (Bienes-Servicios)
		var reTipoDis = [ [ 'BIENES', 'B' ], 
		             [ 'SERVICIOS', 'S' ] ];
		
		var stTipoDis = new Ext.data.SimpleStore({
			fields : [ 'col', 'tipo' ],
			data : reTipoDis
		});
		
		//Creando el campo de solicitud de ejecucion presupuestaria
		var reVentana = Ext.data.Record.create([
		          {name: 'numsol'}, 
		          {name: 'consol'},
		          {name: 'nompro'},
				  {name: 'fecregsol'},
				  {name: 'estsol'},
				  {name: 'monto'}
		]);
		                                        	
		var dsVentana =  new Ext.data.Store({
		           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
		});
		                                						
		 var cmVentana = new Ext.grid.ColumnModel([ 
		           new Ext.grid.CheckboxSelectionModel(),
		           {header: "<H1 align='center'>Nro. Solicitud</H1>", width: 50, sortable: true, dataIndex: 'numsol'},
		           {header: "<H1 align='center'>Concepto</H1>", width: 80, sortable: true, dataIndex: 'consol'},
		           {header: "<H1 align='center'>Proveedor</H1>", width: 50, sortable: true, dataIndex: 'nompro'},
				   {header: "<H1 align='center'>Fecha</H1>", width: 40, sortable: true, dataIndex: 'fecregsol'},
				   {header: "<H1 align='center'>Estatus</H1>", width: 40, sortable: true, dataIndex: 'estsol', renderer: mostrarEstatu},
				   {header: "<H1 align='center'>Monto</H1>", width: 50, sortable: true, dataIndex: 'monto'}
		]);
		//fin creando datastore y columnmodel para el catalogo de solicitud de ejecucion presupuestaria
		 
		 var gridVentanaCatalogoSolEjePre = new Ext.grid.GridPanel({
		 		width:550,
		 		height:240,
				frame:true,
				style: 'position:absolute;left:0px;top:200px',
				autoScroll:true,
				border:true,
				ds: dsVentana,
	    		cm: cmVentana,
				sm: new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
	    		stripeRows: true,
	    		viewConfig: {forceFit:true}
		});
		
		//Creando el campo de proveedor
		var reProveedor = Ext.data.Record.create([
			  {name: 'cod_pro'},                             
			  {name: 'nompro'},
			  {name: 'dirpro'},
			  {name: 'rifpro'}
		]);
		                                    	
		var dsProveedor =  new Ext.data.Store({
			 reader: new Ext.data.JsonReader({
			 root: 'raiz',             
			 id: "id"},reProveedor)
		});
		                                    						
		var colmodelcatProveedor = new Ext.grid.ColumnModel([
			 {header: "<H1 align='center'>Código</H1>", width: 20, sortable: true,   dataIndex: 'cod_pro'},
			 {header: "<H1 align='center'>Nombre</H1>", width: 40, sortable: true, dataIndex: 'nompro'},
			 {header: "<H1 align='center'>Dirección</H1>", width: 80, sortable: true, dataIndex: 'dirpro'},
			 {header: "<H1 align='center'>RIF</H1>", width: 30, sortable: true, dataIndex: 'rifpro'}
		]);
		
		//componente campocatalogo para el campo Proveedores
		comcampocatProveedor = new com.sigesp.vista.comCampoCatalogo({
				titvencat: "<H1 align='center'>Cat&#225;logo de Proveedores</H1>",
				anchoformbus: 450,
				altoformbus:180, 
				anchogrid: 450,
				altogrid: 400,
				anchoven: 470,
				altoven: 470,
				anchofieldset: 850,
				datosgridcat: dsProveedor,
				colmodelocat: colmodelcatProveedor, 
				rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_cambioestatus.php',
				parametros: "ObjSon={'operacion': 'buscarProveedores'",
				arrfiltro:[{etiqueta:'Código',id:'cp',valor:'cod_pro',longitud:'10'},
						   {etiqueta:'Nombre',id:'np',valor:'nompro'},
						   {etiqueta:'Dirección',id:'dp',valor:'dirpro'},
						   {etiqueta:'RIF',id:'rp',valor:'rifpro'}],
				posicion:'position:absolute;left:5px;top:70px',
				tittxt:'Proveedor',
				idtxt:'codpro',
				campovalue:'cod_pro',
				anchoetiquetatext:120, 
				anchotext:150,
				anchocoltext:0.35,
				idlabel:'nomprove',
				labelvalue:'nomp',
				anchocoletiqueta:0.50,
				anchoetiqueta:170, 
				tipbus:'P',
				binding:'C',
				hiddenvalue:'',
				defaultvalue:'---',
				allowblank:true
		});
       	    	 
       	 var formVentanaCatalogo1= new Ext.FormPanel({
       		width: 580,
    		height: 480,
    		style: 'position:absolute;left:5px;top:10px',
    		frame: true,
    		autoScroll:false,
    		items: [{
    			xtype:"fieldset", 
    			title:'Datos de la Solicitud de Ejecución Presupuestaria',
    			style: 'position:absolute;left:15px;top:10px',
    			border:true,
    			width: 550,
    			cls :'fondo',
    			height: 180,
    			items:[{
    				layout: "column",
    				defaults: {border: false},
    				style: 'position:absolute;left:15px;top:20px',
    				items: [{
    					layout: "form",
    					border: false,
    					labelWidth: 120,
    					items: [{
    						xtype: 'textfield',
    						labelSeparator :'',
    						fieldLabel: 'Nro. Solicitud',
    						name: 'nro_solicitud',
    						id: 'numsol',									
    						width: 150,
    						changeCheck: function(){
    							var textvalor = this.getValue();
    							dsVentana.filter('numsol',textvalor,true);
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
    			},comcampocatProveedor.fieldsetCatalogo,
    			{
    				layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:110px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						labelWidth:120,
						items:[{
							xtype: 'combo',
							fieldLabel: 'Tipo',
							labelSeparator :'',
							id: 'tipsc',
							store : stTipoDis,
							editable : false,
							displayField : 'col',
							valueField : 'tipo',
							typeAhead : true,
							triggerAction : 'all',
							mode : 'local',
					        emptyText:'----Seleccione----',
					   	    listWidth:150,
					        width:150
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
    					labelWidth: 120,
    					items: [{
    						xtype:"datefield",
    						labelSeparator :'',
    						fieldLabel:" Fecha Desde",
    						name:"fechadesde",
    						id: 'fecdes',
    						width: 120,
    						allowBlank:true,
    						value: new Date().format('01/m/Y'),
    						changeCheck: function(){
    							var textvalor = this.getValue();
    							dsVentana.filter('fecdes',textvalor,true);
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
    				style: 'position:absolute;left:330px;top:50px',
    				items: [{
    					layout: "form",
    					border: false,
    					labelWidth: 50,
    					items: [{
    						xtype:"datefield",
    						fieldLabel:"Hasta",
    						labelSeparator :'',
    						name:"fechahasta",
    						id: 'fechas',
    						width: 120,
    						allowBlank:true,
    						value: new Date().format('d/m/Y'),
    						changeCheck: function(){
    							var textvalor = this.getValue();
    							dsVentana.filter('fechas',textvalor,true);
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
    			},gridVentanaCatalogoSolEjePre,
    			{
    				layout:"column",
    		   		defaults: {border: false},
    		   		style: 'position:absolute;left:400px;top:140px',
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
    		   				iconCls: 'menubuscar',
    		   				handler: function(){
       				
    			   				obtenerMensaje('procesar','','Buscando Datos');
    			   				
    							//Buscar solicitudes de ejecucion presupuestaria (sep)
    			   				var JSONObject = {
    								'operacion'  : 'buscarSolicitudes',
    								'numsol'     : Ext.getCmp('numsol').getValue(),
    								'tipo'       : Ext.getCmp('tipsc').getValue(),
    								'fechadesd'  : Ext.getCmp('fecdes').getValue(),
    								'fechahas'   : Ext.getCmp('fechas').getValue(),
    								'destino'    : 'P',
    								'codpro'     : Ext.getCmp('codpro').getValue(),
    								'coduniadm'  : ''
    							}
    							
    							var ObjSon = JSON.stringify(JSONObject);
    			   				var parametros = 'ObjSon='+ObjSon; 
    			   				Ext.Ajax.request({
    			   					url : '../../controlador/sep/sigesp_ctr_sep_solicitud.php',
    			   					params : parametros,
    			   					method: 'POST',
    			   					success: function ( resultado, request){
    			   						Ext.Msg.hide();
    			   						var datos = resultado.responseText;
    			   						var objSolEjePre = eval('(' + datos + ')');
    			   						if(objSolEjePre!=''){
    			   							if(objSolEjePre!='0'){
    			   								if(objSolEjePre.raiz == null || objSolEjePre.raiz ==''){
    			   									Ext.MessageBox.show({
    								 					title:'Advertencia',
    								 					msg:'No existen datos para mostrar',
    								 					buttons: Ext.Msg.OK,
    								 					icon: Ext.MessageBox.WARNING
    								 				});
    											}
    											else{
    												gridVentanaCatalogoSolEjePre.store.loadData(objSolEjePre);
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
       	//formVentanaCatalogo.render(document.body);
       	
       	 var ventanaEstructura1 = new Ext.Window({
       	    width:600,
       	    height:550,
       	    border:false,
       	    modal: true,
       	    closable:false,
       	    frame:true,
       	    title:"<H1 align='center'>Cat&#225;logo de Solicitudes de Ejecución Presupuestaria</H1>",
       	    items:
       	        [formVentanaCatalogo1],
       	        buttons:[{
       				text:'Aceptar',  
       		        handler: function(){
       	        		var registro = gridVentanaCatalogoSolEjePre.getSelectionModel().getSelected();	        	
       	        		if(registro!= undefined){
       	        			if(idBoton=='botbusquedaDesdeSEP'){
       	        				Ext.getCmp('numsoldes').setValue(registro.get('numsol'));
       	        				gridVentanaCatalogoSolEjePre.destroy();
       	        				ventanaEstructura1.destroy();	        		
       						}
       						else if(idBoton=='botbusquedaHastaSEP'){
       			        			Ext.getCmp('numsolhas').setValue(registro.get('numsol'));
       			        			gridVentanaCatalogoSolEjePre.destroy();
       			        			ventanaEstructura1.destroy();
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
       	            	ventanaEstructura1.destroy();
       		    	}
       		    }] 	
       	   });
           ventanaEstructura1.show();
           
           //Funcion que retorna el nombre del Estatus para ser mostrado en la gridVentanaCatalogoSolEjePre
           function mostrarEstatu(valor){
        	   if(valor=='A'){
           			return 'Anulado';
           		}
           		if(valor=='P'){
           			return 'Procesado';
           		}
           		if(valor=='R'){
           			return 'Registrado';
           		}
           		if(valor=='E'){
           			return 'Emitido';
           		}
           		else
           			return '----';
           }
	}
	
    //-------------------------------------------------------------------------------------------------------------------------	
	
	var	fromSolCot = new Ext.form.FieldSet({
    		title:'Solicitud de Cotización',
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
						id: 'numsolcotdes',
						width: 120,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
	        },botbusDesSolCot,
	        {
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:430px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 30,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Hasta',
						id: 'numsolcothas',
						width: 120,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
	        },botbusHasSolCot]  
  	})	
	
	//--------------------------------------------------------------------------------------------
	
	var	fromProveedor = new Ext.form.FieldSet({
    		title:'Proveedor',
    		style: 'position:absolute;left:10px;top:80px',
    		border:true,
    		width: 650,
    		cls :'fondo',
    		height: 60,
    		items:[				    	
				comcampocatproveedor.fieldsetCatalogo,
				comcampocatproveedorhasta.fieldsetCatalogo]  

  	})
	
	//--------------------------------------------------------------------------------------------
	
	var	fromFechaSol = new Ext.form.FieldSet({
    		title:'Fecha de la Solicitud',
    		style: 'position:absolute;left:10px;top:150px',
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
						xtype:"datefield",
						labelSeparator :'',
						fieldLabel:"Desde",
						name: 'fechdes',
						id: 'fecregsoldes',
						allowBlank:true,
						value: new Date().format('01/m/Y'),
						width:120,
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:430px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 30,
					items: [{
						xtype:"datefield",
						labelSeparator :'',
						fieldLabel:"Hasta",
						name: 'fechhasta',
						id: 'fecregsolhas',
						allowBlank:true,
						value: new Date().format('d/m/Y'),
						width:120,
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					}]
				}]
        }]  
  	})
	
	//--------------------------------------------------------------------------------------------
	
	var	fromSolEjePre = new Ext.form.FieldSet({
    		title:'Solicitud de Ejecución Presupuestaria',
    		style: 'position:absolute;left:10px;top:220px',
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
						id: 'numsoldes',
						width: 120,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
	        },botbusDesSEP,
	        {
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:430px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 30,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Hasta',
						id: 'numsolhas',
						width: 120,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
	        },botbusHasSEP]  
  	})

	//--------------------------------------------------------------------------------------------
	
	var	fromTipoEstatus = new Ext.form.FieldSet({
    		title:'Tipo y Estatus de la Solicitud',
    		style: 'position:absolute;left:10px;top:290px',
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
						xtype: 'combo',
						fieldLabel: 'Tipo',
						labelSeparator :'',
						id: 'tiposolcot',
						store : stTipo,
						editable : false,
						displayField : 'col',
						valueField : 'tipo',
						typeAhead : true,
						triggerAction : 'all',
						mode : 'local',
						emptyText:'----Seleccione----',
						listWidth:150,
						width:120,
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
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:430px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 40,
					items: [{
						xtype: 'combo',
						fieldLabel: 'Estatus',
						labelSeparator :'',
						id: 'estatus',
						store : stEstatus,
						editable : false,
						displayField : 'col',
						valueField : 'tipo',
						typeAhead : true,
						triggerAction : 'all',
						mode : 'local',
						emptyText:'----Seleccione----',
						listWidth:120,
						width:120,
						changeCheck: function(){
							var textvalor = this.getValue();
							dsSolCot.filter('estatus',textvalor,true);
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
	fromReporteSolicitudCotizacion = new Ext.FormPanel({
		applyTo: 'formReporteSolicitudCotizacion',
		width:690,
		height: 400,
		title: "<H1 align='center'>Reporte de Solicitudes de Cotizaci&#243;n</H1>",
		frame:true,
		autoScroll:true,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', //'position:absolute;margin-left:'+Xpos+'px;margin-top:25px;', 
			items: [fromSolCot,
			        fromProveedor,
			        fromFechaSol,
			        fromSolEjePre,
			        fromTipoEstatus
			        ]
		});	
		fromReporteSolicitudCotizacion.doLayout();
	});

	//-------------------------------------------------------------------------------------------------------------------------	
	
	function irCancelar(){
		limpiarFormulario(fromReporteSolicitudCotizacions);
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
		var valido = true;
		
		if((Ext.getCmp('numsolcotdes').getValue()) > (Ext.getCmp('numsolcothas').getValue())){
			valido = false;
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'El Rango de Busqueda por Número de la Solicitud No es Correcto !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
			});
		}
		if((Ext.getCmp('codprodes').getValue()) > (Ext.getCmp('codprohas').getValue())){
			valido = false;
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'El Rango de Busqueda por Codigo de Proveedor No es Correcto !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
			});
		}
		if((Ext.getCmp('fecregsoldes').getValue()) > (Ext.getCmp('fecregsolhas').getValue())){
			valido = false;
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'El Rango de Busqueda por Fecha No es Correcto !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
			});
		}
		if((Ext.getCmp('numsoldes').getValue()) > (Ext.getCmp('numsolhas').getValue())){
			valido = false;
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'El Rango de Busqueda por Número de la Solicitud de Ejecución Presupuestaria  No es Correcto !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
			});
		}
		
		if(valido){
			var JSONObject = {
					'numsolcotdes' : Ext.getCmp('numsolcotdes').getValue(),
				    'numsolcothas' : Ext.getCmp('numsolcothas').getValue(),
			        'codprodes'    : Ext.getCmp('codprodes').getValue(),
				    'codprohas'    : Ext.getCmp('codprohas').getValue(),
				    'fecregsoldes' : Ext.getCmp('fecregsoldes').getValue().format('d/m/Y'),
				    'fecregsolhas' : Ext.getCmp('fecregsolhas').getValue().format('d/m/Y'),
				    'numsoldes'    : Ext.getCmp('numsoldes').getValue(),
				    'numsolhas'    : Ext.getCmp('numsolhas').getValue(),
				    'tipo'         : Ext.getCmp('tiposolcot').getValue(),
				    'estatus'      : Ext.getCmp('estatus').getValue()
			}

			var ObjSon = JSON.stringify(JSONObject);	 
			window.open("reporte/sigesp_soc_rpp_solicitud_cotizacion.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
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

