/**
 * 
 */
var fromReporteUbicacionOrdenCompra = null; //varibale para almacenar la instacia de objeto de formulario
barraherramienta = true;
var gridUbiOrdCom = null;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';

	var botbusDesOrdCom = new Ext.Button({
		id: 'botbusquedaDesde',
		iconCls: 'menubuscar',
		style:'position:absolute;left:215px;top:10px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoOrdCom(boton.id,'','','','');
           }
        }
	});	
	var botbusHasOrdCom = new Ext.Button({
		id: 'botbusquedaHasta',
		iconCls: 'menubuscar',
		style:'position:absolute;left:585px;top:10px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoOrdCom(boton.id,'codigo','nombre','direccion','rif');
           }
        }
	});	
	
	//--------------------------------------------------------------------------------------------

	function ventanaCatalogoOrdCom(idBoton,codigo,nombre,direccion,rif){	
		
		if(Ext.getCmp('tipordcom').items.items[0].checked){
			var tipord = Ext.getCmp('tipordcom').items.items[0].inputValue;
			var dentipo = 'Bienes';
		}
		if(Ext.getCmp('tipordcom').items.items[1].checked){
			var tipord = Ext.getCmp('tipordcom').items.items[1].inputValue;
			var dentipo = 'Servicios';
		}
		if(Ext.getCmp('tipordcom').items.items[2].checked){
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
		
		if(codigo=='' && nombre=='' && direccion=='' && rif==''){
			codigo = 'codiprov';
			nombre = 'nombprov';
			direccion = 'direcprov';
			rif = 'rifprov';
		}
			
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
				arrfiltro:[{etiqueta:'Código',id:codigo,valor:'codpro',longitud:'10'},
						   {etiqueta:'Nombre',id:nombre,valor:'nom_pro'},
						   {etiqueta:'Dirección',id:direccion,valor:'dir_pro'},
						   {etiqueta:'RIF',id:rif,valor:'rif_pro'}],
				posicion:'position:absolute;left:5px;top:70px', 
				tittxt:'Proveedor',
				idtxt:'codpro',
				campovalue:'cod_pro',
				anchoetiquetatext:100, 
				anchotext:150,
				anchocoltext:0.33, 
				idlabel:'nombpro',
				labelvalue:'nompro',
				anchocoletiqueta:0.50, 
				anchoetiqueta:280,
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
			     {header: "<H1 align='center'>Número</H1>", width: 40, sortable: true, dataIndex: 'numordcom'},
			     {header: "<H1 align='center'>Proveedor</H1>", width: 40, sortable: true, dataIndex: 'nompro'},
			     {header: "<H1 align='center'>Concepto</H1>", width: 40, sortable: true, dataIndex: 'obscom'},
			     {header: "<H1 align='center'>Tipo</H1>", width: 30, sortable: true, dataIndex: 'estcondat', renderer: mostrarBieSer},
			     {header: "<H1 align='center'>Estatus</H1>", width: 30, sortable: true, dataIndex: 'estcom', renderer: mostrarEstatus},
			     {header: "<H1 align='center'>Fecha</H1>", width: 30, sortable: true, dataIndex: 'fecordcom'},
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
				width: 650,
				cls:'fondo',
				height: 150,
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
							fieldLabel: 'Nro. de Orden',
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
						labelWidth: 100,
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
							id: 'fecdes',
							allowBlank:true,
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
							id: 'fechas',
							allowBlank:true,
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
					style: 'position:absolute;left:420px;top:115px', 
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
							if(Ext.getCmp('fecdes').getValue()>Ext.getCmp('fechas').getValue()){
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
				   					'fecordcomdes'  : Ext.getCmp('fecdes').getValue(),
				   					'fecordcomhas'  : Ext.getCmp('fechas').getValue()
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
	
	//----------------------------------------------------------------------------------------------
	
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
			arrfiltro:[{etiqueta:'Código',id:'codprs',valor:'codpro',longitud:'10'},
					   {etiqueta:'Nombre',id:'nomprs',valor:'nom_pro'},
					   {etiqueta:'Dirección',id:'dirprs',valor:'dir_pro'},
					   {etiqueta:'RIF',id:'rifprs',valor:'rif_pro'}],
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
		arrfiltro:[{etiqueta:'Código',id:'codprd',valor:'codpro',longitud:'10'},
				   {etiqueta:'Nombre',id:'nomprd',valor:'nom_pro'},
				   {etiqueta:'Dirección',id:'dirprd',valor:'dir_pro'},
				   {etiqueta:'RIF',id:'rifprd',valor:'rif_pro'}],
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
	
	var fromTipoOrdCom = new Ext.form.FieldSet({
    		title:'Tipo de Orden de Compra',
    		style: 'position:absolute;left:10px;top:10px',
    		border:true,
    		width: 650,
    		cls :'fondo',
    		height: 60,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:110px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth:50,
					items:[{
						xtype: "radiogroup",
						labelSeparator: '',
						fieldLabel: '',
						id: 'tipordcom',
						columns: [100, 100, 100],
						binding: true,
						items: [
						        {boxLabel: 'Bienes', name: 'tipo_orden_compra', inputValue: 'B'},
						        {boxLabel: 'Servicios', name: 'tipo_orden_compra', inputValue: 'S'},
						        {boxLabel: 'Ambas', name: 'tipo_orden_compra', inputValue: 'A', checked: true}
						        ]
					}]
				}]
			}]
	})
	
	//--------------------------------------------------------------------------------------------

	var fromOrdCom = new Ext.form.FieldSet({
    		title:'Orden de Compra',
    		style: 'position:absolute;left:10px;top:80px',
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
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Desde',
						id: 'numordcomdes',
						width: 120,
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
				style: 'position:absolute;left:420px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 30,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Hasta',
						id: 'numordcomhas',
						width: 120,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
	        },botbusHasOrdCom]
	}) 

	
	//--------------------------------------------------------------------------------------------

	var fromProveedor = new Ext.form.FieldSet({
		title:'Proveedor',
		style: 'position:absolute;left:10px;top:150px',
		border:true,
		width: 650,
		cls :'fondo',
		height: 65,
		items:[comcampocatproveedor.fieldsetCatalogo,
		       comcampocatproveedorhasta.fieldsetCatalogo]
})
	
	//--------------------------------------------------------------------------------------------

	//Creacion del formulario
	var Xpos = ((screen.width/2)-(350));
	var Ypos = ((screen.height/2)-(650/2));
	fromReporteUbicacionOrdenCompra = new Ext.FormPanel({
		applyTo: 'formReporteUbicacionOrdenCompra',
		width:690,
		height: 280,
		title: "<H1 align='center'>Reporte Ubicaci&#243;n de Orden de Compra</H1>",
		frame:true,
		autoScroll:true,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', //'position:absolute;margin-left:'+Xpos+'px;margin-top:25px;', 
		items: [fromTipoOrdCom,
		        fromOrdCom,
			    fromProveedor
			    ]
		});	
		     
		fromReporteUbicacionOrdenCompra.doLayout();
});	

	//-------------------------------------------------------------------------------------------------------------------------	

	function irCancelar(){
		limpiarFormulario(fromReporteUbicacionOrdenCompra);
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
		
		if((Ext.getCmp('numordcomdes').getValue()) > (Ext.getCmp('numordcomhas').getValue())){
			valido = false;
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'El Rango de Busqueda por Número de Orden de Compra No es Correcto !!!',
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
		if(valido){
			//tipo de orden de compra (bienes-servicios-ambas)
			if (Ext.getCmp('tipordcom').items.items[0].checked){
				var tipord = Ext.getCmp('tipordcom').items.items[0].inputValue;
			}
			if(Ext.getCmp('tipordcom').items.items[1].checked){
				var tipord = Ext.getCmp('tipordcom').items.items[1].inputValue;
			}
			if(Ext.getCmp('tipordcom').items.items[2].checked){
				var tipord = '';
			}
			
			var JSONObject = {
					'tipordcom'   : tipord,
				    'numordcomdes': Ext.getCmp('numordcomdes').getValue(),
			        'numordcomhas': Ext.getCmp('numordcomhas').getValue(),
				    'codprodes'   : Ext.getCmp('codprodes').getValue(),
				    'codprohas'   : Ext.getCmp('codprohas').getValue()
			}
			
			var ObjSon = JSON.stringify(JSONObject);	 
			window.open("reporte/sigesp_soc_rpp_ubicacioncompra.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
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