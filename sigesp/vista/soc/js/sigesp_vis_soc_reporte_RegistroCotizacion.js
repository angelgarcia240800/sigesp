///**
// * 
// */
var fromReporteRegistroCotizacion = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;
var gridRegCot = null;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';

	//Datos del tipo distribucion
	var tipo = [ [ 'BIENES', 'B' ], 
	             [ 'SERVICIOS', 'S' ] ];
	
	var stTipo = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : tipo
	});

  //-------------------------------------------------------------------------------------------------------------------------	

	//Datos del estatus de la cotizacion
	var estatus = [ [ 'REGISTRADA', 'R' ], 
	                [ 'PROCESADA', 'P' ] ];
	
	var stEstatus = new Ext.data.SimpleStore({
		fields : [ 'col', 'estatus' ],
		data : estatus
	});

    //-------------------------------------------------------------------------------------------------------------------------	
	
	var botbusDesCot = new Ext.Button({
		id: 'botbusquedaDesdeCot',
		iconCls: 'menubuscar',
		style:'position:absolute;left:215px;top:10px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoCot(boton.id)
           }
        }
	});	
	var botbusHasCot = new Ext.Button({
		id: 'botbusquedaHastaCot',
		iconCls: 'menubuscar',
		style:'position:absolute;left:590px;top:10px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoCot(boton.id)
           }
        }
	});	
	
	//--------------------------------------------------------------------------------------------

	function ventanaCatalogoCot(idBoton){
		
		//Datos del combo tipo distribucion (bien-servicio)
		var reTipoBieSer = [ [ 'BIENES', 'B' ], 
		             [ 'SERVICIOS', 'S' ] ];
		
		var stTipoBieSer = new Ext.data.SimpleStore({
			fields : [ 'col', 'tipo' ],
			data : reTipoBieSer
		});
		
		//Creando el campo de cotizacion
		var reVentana = Ext.data.Record.create([
	          {name: 'numsolcot'}, 
	          {name: 'numcot'},
	          {name: 'cod_pro'},
	          {name: 'nompro'},
			  {name: 'feccot'},
	          {name: 'poriva'},
	          {name: 'montotcot'}
		]);
		                                        	
		var dsVentana =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
		});
		                                						
		 var cmVentana = new Ext.grid.ColumnModel([
	           new Ext.grid.CheckboxSelectionModel(),
	           {header: "<H1 align='center'>Nro. Solicitud</H1>", width: 50, sortable: true, dataIndex: 'numsolcot'},
	           {header: "<H1 align='center'>Nro. Cotización</H1>", width: 50, sortable: true, dataIndex: 'numcot'},
	           {header: "<H1 align='center'>Proveedor</H1>", width: 50, sortable: true, dataIndex: 'cod_pro'},
	           {header: "<H1 align='center'>Fecha</H1>", width: 30, sortable: true, dataIndex: 'feccot'},
	           {header: "<H1 align='center'>I.V.A</H1>", width: 30, sortable: true, dataIndex: 'poriva'},
			   {header: "<H1 align='center'>Monto Total</H1>", width: 40, sortable: true, dataIndex: 'montotcot'}
		]);
		//fin creando datastore y columnmodel para el catalogo de cotizacion
		 
		 gridVentanaCatalogoCotizacion = new Ext.grid.GridPanel({
		 		width:550,
		 		height:250,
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
		 
		//Creacion del formulario del catalogo de cotizacion
		var formVentanaCatalogo = new Ext.FormPanel({
			width: 600,
			height: 420,
			style: 'position:absolute;left:5px;top:10px',
			frame: true,
			autoScroll:false,
			items: [{
				xtype:"fieldset", 
				title:'Datos de la Cotización',
				style: 'position:absolute;left:15px;top:10px',
				border:true,
				width: 550,
				cls:'fondo',
				height: 125,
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
							fieldLabel: 'Nro. Cotización',
							name: 'nro_cotizacion',
							id: 'numecot',									
							width: 150,
							changeCheck: function(){
								var textvalor = this.getValue();
								dsVentana.filter('numecot',textvalor,true);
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
						labelWidth: 150,
						items: [{
							xtype: 'combo',
							fieldLabel: 'Tipo',
							labelSeparator :'',
							id: 'tipbieser',
							store : stTipoBieSer,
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
							name:'fcotdesde',
							id: 'feccotdesde',
							readOnly: true,
							vtype: 'daterange',
							value: new Date().format('01/m/Y'),
							allowBlank:true,
							changeCheck: function(){
								var textvalor = this.getValue();
								dsVentana.filter('feccotdesde',textvalor,true);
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
							name:'fcothasta',
							id: 'feccothasta',
							vtype: 'daterange',
							value: new Date().format('d/m/Y'),
							readOnly: true,
							allowBlank:true,
							changeCheck: function(){
								var textvalor = this.getValue();
								dsVentana.filter('feccothasta',textvalor,true);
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
				},gridVentanaCatalogoCotizacion,
				{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:450px;top:90px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						items:[{
							xtype: 'button',
							labelSeparator :'',
							fieldLabel: '',
							id: 'btbuscar',
							text: 'Buscar',
							width: 300,
							height: 300,
							iconCls: 'menubuscar',
				   				handler: function(){
		   							
				   					obtenerMensaje('procesar','','Buscando Datos');
								
				   					//Buscar cotizaciones
					   				var JSONObject = {
					   					'operacion'   : 'buscar_cotizaciones',
					   					'numcot'      : Ext.getCmp('numecot').getValue(),
					   					'tipbieser'   : Ext.getCmp('tipbieser').getValue(),
					   					'fecdes'      : Ext.getCmp('feccotdesde').getValue(),
					   					'fechas'      : Ext.getCmp('feccothasta').getValue(),
					   				}
								
					   				var ObjSon = JSON.stringify(JSONObject);
					   				var parametros = 'ObjSon='+ObjSon; 
					   				Ext.Ajax.request({
					   					url : '../../controlador/soc/sigesp_ctr_soc_registro_cotizacion.php',
					   					params : parametros,
					   					method: 'POST',
					   					success: function ( resultado, request){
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
					   									gridVentanaCatalogoCotizacion.store.loadData(objSolcot);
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
			height:500,
			border:false,
			modal: true,
			closable:false,
			frame:true,
			title:"<H1 align='center'>Cat&#225;logo de Cotizaciones</H1>",
			items:
				[formVentanaCatalogo],
				buttons:[{
		   			text:'Aceptar',  
		   	        handler: function(){
						var registro = gridVentanaCatalogoCotizacion.getSelectionModel().getSelected();	        	
						if(registro!= undefined){
							if(idBoton=='botbusquedaDesdeCot'){
								Ext.getCmp('numcotdes').setValue(registro.get('numcot'));
								gridVentanaCatalogoCotizacion.destroy();
								ventanaEstructura.destroy();	        		
		   					}
		   					else if(idBoton=='botbusquedaHastaCot'){
		   		        			Ext.getCmp('numcothas').setValue(registro.get('numcot'));
		   		        			gridVentanaCatalogoCotizacion.destroy();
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
		posicion:'position:absolute;left:415px;top:0px', 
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
	           {header: "<H1 align='center'>Concepto</H1>", width: 90, sortable: true, dataIndex: 'consolcot'},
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
					title:'Datos de la Solicitud de Cotización',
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
							labelWidth: 100,
							items: [{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Nro. Solicitud',
								name: 'nro_solicitud',
								id: 'numsolic',									
								width: 150,
								changeCheck: function(){
									var textvalor = this.getValue();
									dsVentana.filter('numsolic',textvalor,true);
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
								name:'fsoldesde',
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
								name:'fsolhasta',
								id: 'fecsolcothasta',
								value: new Date().format('d/m/Y'),
								allowBlank:true,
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
	
	//--------------------------------------------------------------------------------------------
	
	var	fromCotizacion = new Ext.form.FieldSet({
    		title:'Nro. de Cotización',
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
						id: 'numcotdes',
						width: 120,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
	        },botbusDesCot,
	        {
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:425px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 30,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Hasta',
						id: 'numcothas',
						width: 120,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
	        },botbusHasCot]  	
	})

	//--------------------------------------------------------------------------------------------

    var	fromProveedores = new Ext.form.FieldSet({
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

	var fromFecCot = new Ext.form.FieldSet({
    		title:'Fecha de la Cotización',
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
					   xtype: "datefield",
					   labelSeparator: '',
					   fieldLabel: "Desde",
					   name:'fdesde',
					   id: 'feccotdes',
					   allowBlank: true,
					   value: new Date().format('01/m/Y'),
					   width: 120,
				   	   autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
				   }]
				}]
	    	},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:425px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 30,
					items: [{
						xtype: "datefield",
						labelSeparator: '',
						fieldLabel: "Hasta",
						name:'fhasta',
						id: 'feccothas',
						allowBlank: true,
						value: new Date().format('d/m/Y'),
						width: 120,
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					}]
				}]
		     }]
     })

	//--------------------------------------------------------------------------------------------

	var fromSolCot = new Ext.form.FieldSet({
    		title:'Solicitud de Cotización',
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
				style: 'position:absolute;left:425px;top:10px',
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

	  var fromTipoEstatus = new Ext.form.FieldSet({
    		title:'Tipo y Estatus de la Cotización',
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
						labelSeparator: '',
						fieldLabel: 'Tipo',
						id: 'tiposolcot',
						store: stTipo,
						editable: false,
						displayField: 'col',
						valueField: 'tipo',
						typeAhead: true,
						triggerAction: 'all',
						mode: 'local',
						emptyText:'----Seleccione----',
						listWidth:120,
						width:120,
						changeCheck: function(){
							var textvalor = this.getValue();
							dsRegCot.filter('tiposolcot',textvalor,true);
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
				style: 'position:absolute;left:425px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 40,
					items: [{
						xtype: 'combo',
						labelSeparator: '',
						fieldLabel: 'Estatus',
						id: 'estatus',
						store: stEstatus,
						editable: false,
						displayField: 'col',
						valueField: 'estatus',
						typeAhead: true,
						triggerAction: 'all',
						mode: 'local', 
						emptyText: '----Seleccione----',
						listWidth:120,
						width:120,
						changeCheck: function(){
							var textvalor = this.getValue();
							dsRegCot.filter('estatus',textvalor,true);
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
	fromReporteRegistroCotizacion = new Ext.FormPanel({
		applyTo: 'formReporteRegistroCotizacion',
		width:690,
		height: 400,
		title: "<H1 align='center'>Reporte de Cotizaciones</H1>",
		frame:true,
		autoScroll:true,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'position:absolute;margin-left:'+Xpos+'px;margin-top:25px;', 
		items: [fromCotizacion,
		        fromProveedores,
		        fromFecCot,
			    fromSolCot,
			    fromTipoEstatus
			    ]
		});	
		fromReporteRegistroCotizacion.doLayout();
});	

	//-------------------------------------------------------------------------------------------------------------------------	
	
	function irCancelar(){
		limpiarFormulario(fromReporteRegistroCotizacion);
		gridRegCot.store.removeAll();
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
		
		if((Ext.getCmp('numcotdes').getValue()) > (Ext.getCmp('numcothas').getValue())){
			valido = false;
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'El Rango de Busqueda por Número de Cotización No es Correcto !!!',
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
		if((Ext.getCmp('feccotdes').getValue()) > (Ext.getCmp('feccothas').getValue())){
			valido = false;
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'El Rango de Busqueda por Fecha No es Correcto !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
			});
		}
		if((Ext.getCmp('numsolcotdes').getValue()) > (Ext.getCmp('numsolcothas').getValue())){
			valido = false;
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'El Rango de Busqueda por Número de Solicitud No es Correcto !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
			});
		}
		if(valido){
			var JSONObject = {
					'numcotdes'   : Ext.getCmp('numcotdes').getValue(),
				    'numcothas'   : Ext.getCmp('numcothas').getValue(),
			        'codprodes'   : Ext.getCmp('codprodes').getValue(),
				    'codprohas'   : Ext.getCmp('codprohas').getValue(),
				    'feccotdes'   : Ext.getCmp('feccotdes').getValue(),
				    'feccothas'   : Ext.getCmp('feccothas').getValue(),
				    'numsolcotdes': Ext.getCmp('numsolcotdes').getValue(),
				    'numsolcothas': Ext.getCmp('numsolcothas').getValue(),
				    'tipo'        : Ext.getCmp('tiposolcot').getValue(),
				    'estatus'     : Ext.getCmp('estatus').getValue()
			}

			var ObjSon = JSON.stringify(JSONObject);	 
			window.open("reporte/sigesp_soc_rpp_registro_cotizacion.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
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
	
	

	
