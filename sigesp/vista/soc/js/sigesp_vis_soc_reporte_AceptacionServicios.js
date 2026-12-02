/**
 * 
 */
var fromReporteAceptacionServicios = null; //varibale para almacenar la instacia de objeto de formulario
barraherramienta = true;
var gridAceSer = null;

Ext.onReady(function (){
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//Creando el campo de personal
	var rePersonal = Ext.data.Record.create([
		  {name: 'cedper'},
		  {name: 'nomper'},
		  {name: 'apeper'},
		  {name: 'nomcompleto'},
		  {name: 'codcar'}
	]);
	                                    	
	var dsPersonal =  new Ext.data.Store({
		 reader: new Ext.data.JsonReader({
		 root: 'raiz',             
		 id: "id"},rePersonal)
	});
	                                    						
	var colmodelcatpersonal = new Ext.grid.ColumnModel([
		 {header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'cedper'},
		 {header: "<H1 align='center'>Nombre</H1>", width: 40, sortable: true, dataIndex: 'nomcompleto'}
	]);
		
	//componente campocatalogo para el campo personal
	comcampocatpersonal = new com.sigesp.vista.comCampoCatalogo({
			titvencat: "<H1 align='center'>Catálogo de Personal</H1>",
			anchoformbus: 450,
			altoformbus:150,
			anchogrid: 450,
			altogrid: 400,
			anchoven: 470,
			altoven: 470,
			anchofieldset: 850,
			datosgridcat: dsPersonal,
			colmodelocat: colmodelcatpersonal, 
			rutacontrolador:'../../controlador/soc/sigesp_ctr_soc_solicitud_cotizacion.php',
			parametros: "ObjSon={'operacion': 'buscarPersonal'",
			arrfiltro:[{etiqueta:'Código',id:'ced_per',valor:'cedper',longitud:'10'},
					   {etiqueta:'Nombre',id:'nom_per',valor:'nomper'},
					   {etiqueta:'Apellido',id:'ape_per',valor:'apeper'}],
			posicion:'position:absolute;left:5px;top:40px',
			tittxt:'Personal',
			idtxt:'cedper',
			campovalue:'cedper',
			anchoetiquetatext:120,
			anchotext:120,
			anchocoltext:0.31,
			idlabel:'nomperdes',
			labelvalue:'nomcompleto',
			anchocoletiqueta:0.50,
			anchoetiqueta:200,
			tipbus:'P',
			binding:'C',
			binding:true,
			hiddenvalue:'',
			defaultvalue:'---',
			allowblank:true
	});
	//fin componente para el campo personal/
	
    //-------------------------------------------------------------------------------------------------------------------------	
	
	var botbusOrdCom = new Ext.Button({
		id: 'botbusOrdCom',
		iconCls: 'menubuscar',
		style:'position:absolute;left:275px;top:20px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoOrdCom(boton.id)
           }
        }
	});	
	
	function ventanaCatalogoOrdCom(idBoton){
		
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
				arrfiltro:[{etiqueta:'Código',id:'codpr',valor:'cod_pro',longitud:'10'},
						   {etiqueta:'Nombre',id:'nompr',valor:'nompro'},
						   {etiqueta:'Dirección',id:'dirpr',valor:'dirpro'},
						   {etiqueta:'RIF',id:'rifpr',valor:'rifpro'}],
				posicion:'position:absolute;left:5px;top:70px', 
				tittxt:'Proveedor',
				idtxt:'codpro',
				campovalue:'cod_pro',
				anchoetiquetatext:150, 
				anchotext:150,
				anchocoltext:0.38, 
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
							value: 'Servicio',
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
				},gridVentanaCatalogoOrdCom,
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
								
			   					obtenerMensaje('procesar','','Buscando Datos');
			   					
		   						//Buscar ordenes de compra
				   				var JSONObject = {
				   					'operacion'     : 'buscar_ordenes_compra',
				   					'numeordcom'    : Ext.getCmp('numeordcom').getValue(),
				   					'tipbieser'     : 'S',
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
	    	title:"<H1 align='center'>Catálogo de Ordenes de Compra</H1>",
	    	items:
	    		[formVentanaCatalogo],
	    		buttons:[{
	       			text:'Aceptar',  
	       	        handler: function(){
	    				var registro = gridVentanaCatalogoOrdCom.getSelectionModel().getSelected();	        	
	    				if(registro!= undefined){
	    					if(idBoton=='botbusOrdCom'){
	    						Ext.getCmp('numoc').setValue(registro.get('numordcom'));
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
	
    //-------------------------------------------------------------------------------------------------------------------------	
	
	var fromDatos = new Ext.form.FieldSet({
    		title:'Datos de la Aceptación de Servicio',
    		style: 'position:absolute;left:30px;top:30px',
    		border:true,
    		width: 520,
    		cls :'fondo',
    		height: 160,
    		items:[comcampocatpersonal.fieldsetCatalogo,
		        {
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
							fieldLabel: 'Orden de Servicio',
							id: 'numoc',
							width: 120,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
						}]
					}]
		        },botbusOrdCom,
				{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:80px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 120,
						items: [{
							xtype: 'textfield',
							labelSeparator: '',
							fieldLabel: 'Rep. del Proveedor',
							id: 'reppro',
							width:250,
							autoCreate: {tag: 'input', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
						}]
					}]
				},
				{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:110px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 120,
						items: [{
							xtype: 'datefield',
							labelSeparator: '',
							fieldLabel: 'Fecha Servicio',
							id: 'fecser',
							allowBlank: true,
							width: 120
						}]
					}]
				}
			]
	})

    //-------------------------------------------------------------------------------------------------------------------------	
	
	//Creacion del formulario principal
	var Xpos = ((screen.width/2)-(650/2));
	var Ypos = ((screen.height/2)-(650/2));
	fromReporteAceptacionServicios = new Ext.FormPanel({
		applyTo: 'formReporteAceptacionServicios',
		width: 600,
		height: 260,
		title: "<H1 align='center'>Aceptaci&#243;n de Servicios</H1>",
		frame: true,
		autoScroll: false, 
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', //'position:absolute;margin-left:'+Xpos+'px;margin-top:25px;',
		items: [fromDatos]
	});
	
	fromReporteAceptacionServicios.doLayout();

});	
	
	//-------------------------------------------------------------------------------------------------------------------------	

	function irCancelar(){
		limpiarFormulario(fromReporteAceptacionServicios);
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
		
		numordcom = Ext.getCmp('numoc').getValue();
		cedper = Ext.getCmp('cedper').getValue();
		if(numordcom=="" && cedper==""){
			Ext.MessageBox.show({
				title:'Mensaje',
				msg:'Debe Completar los Datos del Reporte (Número y Fecha de la Orden de Servicio) !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.INFO
			});
		}
		else{
			var JSONObject = {
					'numordcom' : numordcom,
				    'cedper'    : cedper,
				    'nomper'    : Ext.getCmp('nomperdes').getValue(),
			        'nomreppro' : Ext.getCmp('reppro').getValue(),
				    'fecser'    : Ext.getCmp('fecser').getValue()
			}
			
			var ObjSon = JSON.stringify(JSONObject);	 
			window.open("reporte/sigesp_soc_rpp_aceptacion_servicios.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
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

