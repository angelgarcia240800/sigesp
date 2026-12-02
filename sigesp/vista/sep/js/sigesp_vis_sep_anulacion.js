/**
 * @fecha de creaciÃ³n: 05-11-2012
 */
var plSolicitud      = null;  //instancia del formulario de beneficiario
barraherramienta    = true;

	var reSolicitud = Ext.data.Record.create([
	        {name: 'numsol'},
			{name: 'denuniadm'},
			{name: 'fecregsol'},
			{name: 'nombre'},
			{name: 'estsol'},
			{name: 'monto'}
     ]);
            	
	var dsSolicitud =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reSolicitud)
    });
    						
	var cmSolicitud = new Ext.grid.ColumnModel([
	  new Ext.grid.CheckboxSelectionModel(),
	     {header: "<H1 align='center'>Nro de Solicitud</H1>",align: 'center', width: 36, sortable: true, dataIndex: 'numsol'},
	     {header: "<H1 align='center'>Unidad Ejecutora</H1>",align: 'center', width: 35, sortable: true, dataIndex: 'denuniadm'},          
	     {header: "<H1 align='center'>Fecha de Registro</H1>",align: 'center', width: 35, sortable: true, dataIndex: 'fecregsol'},          
	     {header: "<H1 align='center'>Prov/Bene</H1>",align: 'center', width: 45, sortable: true, dataIndex: 'nombre'},          
	     {header: "<H1 align='center'>Estatus</H1>",align: 'center', width: 28, sortable: true, dataIndex: 'estsol',renderer: mostrarEstatus},          
	     {header: "<H1 align='center'>Monto</H1>",align: 'center', width: 20, sortable: true, dataIndex: 'monto'},                          
    ]);
	
	//creando datastore y columnmodel para la grid de solicitud de ejecucion presupuestaria
    gridSolicitud = new Ext.grid.GridPanel({
 		width:700,
 		height:210,
		frame:true,
		title:"<H1 align='center'>Solicitudes de Ejecución Presupuestaria</H1>",
		style: 'position:absolute;left:10px;top:195px',
		autoScroll:true,
		enableColumnHide: false,
		enableHdMenu: false,
 		border:true,
 		ds: dsSolicitud,
   		cm: cmSolicitud,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
   		stripeRows: true,
  		viewConfig: {forceFit:true}
    });
    
	//-------------------------------------------------------------------------------------------------------------------------	

Ext.onReady(function(){
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';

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
        {header: "<H1 align='center'>Código</H1>", width: 20, sortable: true,   dataIndex: 'coduniadm'},
        {header: "<H1 align='center'>Denominación</H1>", width: 40, sortable: true, dataIndex: 'denuniadm'}
    ]);
    // componente campocatalogo para el campo Unidad Ejecutora
          	
  	comcampocatUnidadEjecutora = new com.sigesp.vista.comCampoCatalogo({
  		titvencat: "<H1 align='center'>Cat&#225;logo de Unidades Ejecutoras</H1>",
  		anchoformbus: 450,
  		altoformbus:120,
  		anchogrid: 450,
  		altogrid: 400,
  		anchoven: 500,
  		altoven: 400,
  		anchofieldset: 850,
  		datosgridcat: dsUnidadEjecutora,
  		colmodelocat: cmcatUnidadEjecutora,
  		rutacontrolador:'../../controlador/sep/sigesp_ctr_sep_solicitud.php',
  		parametros: "ObjSon={'operacion': 'buscarUnidadEjecutora', 'origen':'2'}",
  		arrfiltro:[{etiqueta:'Código',id:'codicuenta',valor:'unidadcod'},
  				  {etiqueta:'Descripción',id:'descuenta',valor:'unidadden'}],
  		posicion:'position:absolute;left:5px;top:40px',
  		tittxt:'Unidad Ejecutora',
		idtxt:'coduniadma',
		campovalue:'coduniadm',
		anchoetiquetatext:150,
		anchotext:120,
		anchocoltext:0.34,
		idlabel:'denuniadma',
		labelvalue:'denuniadm',
		anchocoletiqueta:0.50,
		anchoetiqueta:350,
		tipbus:'L',
		binding:'C',
		hiddenvalue:'',
		defaultvalue:''             			
  	});

	//-------------------------------------------------------------------------------------------------------------------------	

  	var reTipoSolicitud = [['B','Bienes'],
                           ['O','Conceptos'],
                           ['S','Servicios']]; 
	
    var dsTipoSolicitud = new Ext.data.SimpleStore({
        fields: ['codigo', 'denominacion'],
        data : reTipoSolicitud
    });

	//-------------------------------------------------------------------------------------------------------------------------	

    var arregloDestino = [['-','-- Seleccione --'],
                          ['P','PROVEEDOR'],
                          ['B','BENEFICIARIO']
    ];// Arreglo que contiene los Tipo destino
									
    var dsDestino = new Ext.data.SimpleStore({
  	   fields: ['codigo', 'denominacion'],
  	   data : arregloDestino // Se asocian los Tipo destino disponibles
    });
 	
	//-------------------------------------------------------------------------------------------------------------------------	

  	var reVentana = Ext.data.Record.create([
       {name: 'numsol'},
	   {name: 'codtipsol'},
	   {name: 'codfuefin'},
	   {name: 'fecregsol'},
	   {name: 'estsol'},
	   {name: 'consol'},
	   {name: 'tipo_destino'},
	   {name: 'coduniadm'},
	   {name: 'numdocori'},
	   {name: 'conanusep'},
	   {name: 'monto'},
	   {name: 'cod_pro'},
	   {name: 'ced_bene'}
	]);
           	
  	var dsVentana =  new Ext.data.Store({
  		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
  	});
   						
  	var cmVentana = new Ext.grid.ColumnModel([
        new Ext.grid.CheckboxSelectionModel(),
	    {header: "Numero de Solicitud", width: 40, sortable: true, dataIndex: 'numsol'},
        {header: "Unidad Ejecutora ", width: 50, sortable: true, dataIndex: 'coduniadm'},          
        {header: "Fecha de registro", width: 50, sortable: true, dataIndex: 'fecregsol'},          
        {header: "Proveedor/Beneficiario", width: 50, sortable: true, dataIndex: 'cod_pro'},          
        {header: "Estatus", width: 50, sortable: true, dataIndex: 'estsol'},          
        {header: "Monto", width: 50, sortable: true, dataIndex: 'monto'},          
    ]);
   	
	//-------------------------------------------------------------------------------------------------------------------------	

  	var Xpos = ((screen.width/2)-(390));
  	var Ypos = ((screen.height/2)-(650/2));
  	plSolicitud = new Ext.FormPanel({
 		applyTo: 'formulario',
 		width: 750,
 		height: 450,
 		title: "<H1 align='center'>Anulación de Solicitud de Ejecución Presupuestaria</H1>",
 		frame:true,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', //'margin-top:80px;margin-left:'+Xpos+'px',
 		items: [{
 			xtype:"fieldset", 
 			title:'Datos de la Anulación',
 			style: 'position:absolute;left:10px;top:5px',
 			border:true,
 			width: 700,
 			cls :'fondo',
 			height: 180,
 			items:[{
 				layout: "column",
 				defaults: {border: false},
 				style: 'position:absolute;left:530px;top:20px',
 				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype:"datefield",
						fieldLabel:"Fecha",
						labelSeparator :'',
						name:"Fecha",
						id:"fecanusep",
						width:100,		
						defaultvalue:'1900-01-01',
						value: new Date().format('d-m-Y'),
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
						changeCheck: function(){
							var textvalor = this.getValue();
							dsSolicitud.filter('fecanusep',textvalor,true);
							if(String(textvalor) !== String(this.startValue)){
								this.fireEvent('change', this, textvalor, this.startValue);
							} 
						}, 
						initEvents: function(){
							AgregarKeyPress(this);
						},
					}]	
 				}]
 			},
 			{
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
 						fieldLabel: 'Solicitud',
 						id: 'numsol',
 						width: 120,
 						formatonumerico:false,
 						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '50', onkeypress: "return keyRestrict(event,'0123456789');"},
 						changeCheck: function(){
							var textvalor = this.getValue();
							dsSolicitud.filter('numsol',textvalor,true);
							if(String(textvalor) !== String(this.startValue)){
								this.fireEvent('change', this, textvalor, this.startValue);
							} 
						}, 
						initEvents: function(){
							AgregarKeyPress(this);
						},
 					}]
 				}]
 			},
 			{
 				layout: "column",
 				border: false,
 				defaults: {border: false},
 				style: 'position:absolute;left:335px;top:20px',
 				items: [{
 					layout: "form",
 					border: false,
 					labelWidth: 50,			
 					items: [{
 						xtype:"combo",
 						store: dsTipoSolicitud,		    			        
 						displayField:'denominacion',
 						valueField:'codigo',
 						id:"codtipsol",
 						labelSeparator:'',
 						typeAhead: true,
 						mode: 'local',
 						triggerAction: 'all',
 						selectOnFocus:true,
 						fieldLabel:'Tipo',
 						listWidth:120,
 						editable:false,
 						width:120,
 						changeCheck: function(){
							var textvalor = this.getValue();
							dsSolicitud.filter('codtipsol',textvalor,true);
							if(String(textvalor) !== String(this.startValue)){
								this.fireEvent('change', this, textvalor, this.startValue);
							} 
						}, 
						initEvents: function(){
							AgregarKeyPress(this);
						}
 					}]
 				}]
 			},comcampocatUnidadEjecutora.fieldsetCatalogo,
 			{
 				layout: "form",
 				border: false,
 				labelWidth: 150,
 				columnWidth: 0.5,
 				style:'position:absolute;left:15px;top:80px',
 				items: [{
 					xtype:"datefield",
 					fieldLabel:"Fecha de Registro Desde",
 					name:"Fecregistrornc",
 					width:120,
 					labelSeparator:'',
 					value: '01-'+new Date().format('m-Y'), 
 					id:"fechadesd",
 					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
 					changeCheck: function(){
						var textvalor = this.getValue();
						dsSolicitud.filter('fechadesd',textvalor,true);
						if(String(textvalor) !== String(this.startValue)){
							this.fireEvent('change', this, textvalor, this.startValue);
						} 
					}, 
					initEvents: function(){
						AgregarKeyPress(this);
					},
 				}]
 			},
 			{
 				layout: "form",
 				border: false,
 				labelWidth: 50,
 				columnWidth: 0.5,
 				style:'position:absolute;left:335px;top:80px',
 				items: [{
 					xtype:"datefield",
 					fieldLabel:"Hasta",
 					name:"fechahas",
 					width:120,
 					labelSeparator:'',
 					value: new Date().format('d-m-Y'), 					
 					id:"fechahas",
 					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
 					changeCheck: function(){
						var textvalor = this.getValue();
						dsSolicitud.filter('fechahas',textvalor,true);
						if(String(textvalor) !== String(this.startValue)){
							this.fireEvent('change', this, textvalor, this.startValue);
						} 
					}, 
					initEvents: function(){
						AgregarKeyPress(this);
					},
 				}]
 			},
 			{
 				layout: "column",
 				border: false,
 				defaults: {border: false},
 				style: 'position:absolute;left:15px;top:110px',
 				items: [{
 					layout: "form",
 					border: false,
 					labelWidth: 150,			
 					items: [{
 						xtype:"combo",
 						store: dsDestino,			      
 						displayField:'denominacion',
 						valueField:'codigo',
 						id:"tipo_destino",
 						typeAhead: true,
 						labelSeparator:'',
 						mode: 'local',
 						triggerAction: 'all',
 						selectOnFocus:true,
 						fieldLabel:'Destino',
 						listWidth:120,
 						editable:false,
 						width:120,
 						listeners:{'select':destinoSeleccionado},
 						changeCheck: function(){
 							var textvalor = this.getValue();
 							dsSolicitud.filter('tipo_destino',textvalor,true);
 							if(String(textvalor) !== String(this.startValue)){
 								this.fireEvent('change', this, textvalor, this.startValue);
 							} 
 						}, 
 						initEvents: function(){
 							AgregarKeyPress(this);
 						},
 					}]
 				}]
 			},
 			{
 				layout: "column",
 				defaults: {border: false},
 				style: 'position:absolute;left:380px;top:110px',
 				items: [{
 					layout: "form",
 					border: false,
 					labelWidth:5 ,
 					items: [{
 						xtype: 'textfield',
 						labelSeparator :'',
 						fieldLabel: '',
 						id: 'nombre',
 						width: 250,
 						disabled:true,
 						formatonumerico:false
 					}]
 				}]
 			}, {
 				layout: "column",
 				defaults: {border: false},
 				style: 'position:absolute;left:290px;top:110px',
 				items: [{
 					layout: "form",
 					border: false,
 					labelWidth:5 ,
 					items: [{
 						xtype: 'textfield',
 						labelSeparator :'',
 						fieldLabel: '',
 						id: 'nombre1',
 						width: 80,
 						disabled:true,
 						formatonumerico:false
 					}]
 				}]
 			},
 			{
 				layout: "column",
 				defaults: {border: false},
 				style: 'position:absolute;left:30px;top:140px',
 				items: [{
 					layout: "form",
 					border: false,
 					labelWidth: 20,
 					items:[{		    				    	
 						xtype: "radiogroup",
 						fieldLabel: '',
 						labelSeparator:"",	
 						columns: [100,150],
 						id:'anulac',
 						name:'anulac',
 						items: [
 						        {boxLabel: 'Anulación', name: 'check',inputValue: 0, checked:true},
 						        {boxLabel: 'Reversar Anulación', name: 'check', inputValue: 1},	    								
 						]
 					}]
 				}]
 			}]
 		},gridSolicitud]  
 	});	
});

function destinoSeleccionado()
{
	valor=Ext.getCmp('codtipsol').getValue();
	valor1=Ext.getCmp('tipo_destino').getValue();	
	
	if(valor1=='P'){
		var reVentana = Ext.data.Record.create([
            {name: 'cod_pro'}, 
            {name: 'nompro'},
            {name: 'dirpro'}
        ]);
                      	
        var dsVentana =  new Ext.data.Store({
          	reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
        });
              						
       	var cmVentana = new Ext.grid.ColumnModel([
             {header: "<H1 align='center'>Código</H1>", width: 20, sortable: true, dataIndex: 'cod_pro'},
             {header: "<H1 align='center'>Nombre</H1>", width: 70, sortable: true, dataIndex: 'nompro'}          
        ]);
              	
        //creando datastore y columnmodel para la grid de proveedor
        gridVentanaProveedor = new Ext.grid.GridPanel({
         	width:550,
          	height:210,
          	frame:true,
          	title:"<H1 align='center'>Cantidad de Registros</H1>",
          	style: 'position:absolute;left:0px;top:140px',
          	autoScroll:true,
            border:true,
            ds: dsVentana,
            cm: cmVentana,
            stripeRows: true,
            viewConfig: {forceFit:true}
        });
        
        gridVentanaProveedor.on({
    		'rowdblclick': {
    			fn: function(grid, numFila, evento){
    		    	var registro = grid.getStore().getAt(numFila);
    		    	Ext.getCmp('nombre1').setValue(registro.get('cod_pro'));			           
					Ext.getCmp('nombre').setValue(registro.get('nompro'));			           
					gridVentanaProveedor.destroy();
					ventanaEstructura.destroy();	
    		    }
    		}
    	});
        
	    var	formVentanaCatalogo= new Ext.FormPanel({
 			width: 590,
 			height: 380,
 			title: '',
 			style: 'position:absolute;left:5px;top:10px',
 			frame: true,
 			autoScroll:false,
 			items: [{
				xtype:"fieldset", 
			    title:'Datos del Proveedor',
			    style: 'position:absolute;left:20px;top:10px',
				border:true,
				cls: 'fondo',
			    height:130,
			    width:550,
				items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:20px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 80,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Código',
							name: 'codigo',
							id: 'cod_pro',								
							width: 150,
							changeCheck: function(){
								var valor = this.getValue();
								dsVentana.filter('cod_pro',valor,true,false);
								if(String(valor) != String(this.startValue)){
									this.fireEvent('change', this, valor, this.startValue);
								} 
							},						 
							initEvents : function(){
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
						labelWidth: 80,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Nombre',
							name: 'nombre',
							id: 'nompro',
							width: 300,
							changeCheck: function(){
								var valor = this.getValue();
								dsVentana.filter('nompro',valor,true,false);
								if(String(valor) != String(this.startValue)){
									this.fireEvent('change', this, valor, this.startValue);
								} 
							},						 
							initEvents : function(){
								AgregarKeyPress(this);
							}
						}]
					}]
                },
                {	
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:80px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 80,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Dirección',
							id: 'dirpro',
							width: 300,
							changeCheck: function(){
								var valor = this.getValue();
								dsVentana.filter('dirpro',valor,true,false);
								if(String(valor) != String(this.startValue)){
									this.fireEvent('change', this, valor, this.startValue);
								} 
							},						 
							initEvents : function(){
								AgregarKeyPress(this);
							}
						}]
					}]	
                },
                {
        			layout:"column",
 		   			defaults: {border: false},
 		   			style: 'position:absolute;left:460px;top:100px', 
 		   			border:false,
 		   			items:[{
 		   				layout:"form",
 		   				border:false,
 		   				items:[{
 		   					xtype: 'button',
 		   					fieldLabel: '',
 		   					text: 'Buscar',
 		   					id: 'btagregar',
 		   					iconCls: 'menubuscar',
 		   					handler: function(){
		 		   				
		 		   				obtenerMensaje('procesar','','Buscando Datos');
			 		   			var JSONObject = { 
	 		   							'operacion' : 'catalogo',
	 		   							'codi_pro'  : Ext.getCmp('cod_pro').getValue(),
	 		   							'nombpro'   : Ext.getCmp('nompro').getValue(),
	 		   							'direcpro'  : Ext.getCmp('dirpro').getValue()
	 		   					}
			 		   			var ObjSon = JSON.stringify(JSONObject);
	 		   					var parametros = 'ObjSon='+ObjSon; 
	 		   					Ext.Ajax.request({
	 		   						url : '../../controlador/rpc/sigesp_ctr_rpc_proveedor.php',
		 		   					params : parametros,
	 		   						method: 'POST',
	 		   						success: function ( resultado, request){
			 		   					Ext.Msg.hide();
	 		   							var datos = resultado.responseText;
	 		   							var objetoProveedores = eval('(' + datos + ')');
	 		   							if(objetoProveedores!=''){
	 		   								if(objetoProveedores!='0'){
	 		   									if(objetoProveedores.raiz == null || objetoProveedores.raiz ==''){
				   									Ext.MessageBox.show({
									 					title:'Advertencia',
									 					msg:'No existen datos para mostrar',
									 					buttons: Ext.Msg.OK,
									 					icon: Ext.MessageBox.WARNING
									 				});
	 		   									}
												else{
													gridVentanaProveedor.store.loadData(objetoProveedores);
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
	 		   						}
	 		   					});
 		   					}
 		   				}]
 		   			}]
    			},gridVentanaProveedor] 
 			}] 		
 	  	});
	    var ventanaEstructura = new Ext.Window({
			width:600,
			height:450,
		    border:false,
			modal: true,
			closable:false,
			frame:true,
			title:"<H1 align='center'>Cat&#225;logo de Proveedores</H1>",
			items:[formVentanaCatalogo],
			buttons:[{
				text:'Aceptar',  
				handler: function(){
					var registro = gridVentanaProveedor.getSelectionModel().getSelected();	        	
					if(registro!= undefined){
						Ext.getCmp('nombre1').setValue(registro.get('cod_pro'));			           
						Ext.getCmp('nombre').setValue(registro.get('nompro'));			           
						gridVentanaProveedor.destroy();
						ventanaEstructura.destroy();	        									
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
    else
	  if(valor1=='B'){				  
		  var reVentana = Ext.data.Record.create([
              {name: 'ced_bene'}, 
              {name: 'nombene'},
              {name: 'apebene'}
          ]);
                          	
          var dsVentana =  new Ext.data.Store({
              reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
          });
                  						
          var cmVentana = new Ext.grid.ColumnModel([
             {header: "<H1 align='center'>Código</H1>", width: 20, sortable: true, dataIndex: 'ced_bene'},
             {header: "<H1 align='center'>Nombre</H1>", width: 70, sortable: true, dataIndex: 'nombene'}          
          ]);
                  	
          //creando datastore y columnmodel para la grid de Beneficiario
          gridVentanaBeneficiario = new Ext.grid.GridPanel({
      	 		width:550,
      	 		height:210,
      			frame:true,
      			title:"<H1 align='center'>Cantidad de Registros</H1>",
      			style: 'position:absolute;left:0px;top:140px',
      			autoScroll:true,
           		border:true,
           		ds: dsVentana,
             	cm: cmVentana,
             	stripeRows: true,
           		viewConfig: {forceFit:true}
      	  });
          
          gridVentanaBeneficiario.on({
	    		'rowdblclick': {
	    			fn: function(grid, numFila, evento){
	    		    	var registro = grid.getStore().getAt(numFila);
	    		    	Ext.getCmp('nombre1').setValue(registro.get('ced_bene'));			           
	        			Ext.getCmp('nombre').setValue(registro.get('nombene'))					        	
	        			gridVentanaBeneficiario.destroy();
	        			ventanaEstructura.destroy();
	    		    }
	    		}
          });
		  var formVentanaCatalogo1= new Ext.FormPanel({
	 			width: 590,
	 			height: 380,
	 			title: '',
	 			style: 'position:absolute;left:5px;top:10px',
	 			frame: true,
	 			autoScroll:false,
	 			items: [{
					xtype:"fieldset", 
				    title:'Datos del Beneficiario',
				    style: 'position:absolute;left:20px;top:10px',
					border:true,
					cls: 'fondo',
				    height:130,
				    width:550,
					items:[{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:20px',
						items: [{
							layout: "form",
							border: false,
							labelWidth: 80,
							items: [{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Cédula',
								id: 'ced_bene',								
								width: 150,
								changeCheck: function(){
									var valor = this.getValue();
									dsVentana.filter('ced_bene',valor,true,false);
									if(String(valor) != String(this.startValue)){
										this.fireEvent('change', this, valor, this.startValue);
									} 
								},							 
	        					initEvents : function(){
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
							labelWidth: 80,
							items: [{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Nombre',
								id: 'nombene',
								width: 300,
								changeCheck: function(){
									var valor = this.getValue();
									dsVentana.filter('nombene',valor,true,false);
									if(String(valor) != String(this.startValue)){
										this.fireEvent('change', this, valor, this.startValue);
									} 
								},							 
	        					initEvents : function(){
	        						AgregarKeyPress(this);
	        					}
							}]	
						}]
					},
					{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:80px',
						items: [{
							layout: "form",
							border: false,
							labelWidth: 80,
							items: [{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Apellido',
								id: 'apebene',
								width: 300,
								changeCheck: function(){
									var valor = this.getValue();
									dsVentana.filter('apebene',valor,true,false);
									if(String(valor) != String(this.startValue)){
										this.fireEvent('change', this, valor, this.startValue);
									} 
								},							 
	        					initEvents : function(){
	        						AgregarKeyPress(this);
	        					}
							}]	
						}]
					},
					{
	        			layout:"column",
	 		   			defaults: {border: false},
	 		   			style: 'position:absolute;left:460px;top:100px', 
	 		   			border:false,
	 		   			items:[{
	 		   				layout:"form",
	 		   				border:false,
	 		   				items:[{
	 		   					xtype: 'button',
	 		   					fieldLabel: '',
	 		   					text: 'Buscar',
	 		   					id: 'btagregar',
	 		   					iconCls: 'menubuscar',
	 		   					handler: function(){
			 		   				
			 		   				obtenerMensaje('procesar','','Buscando Datos');
				 		   			var JSONObject = { 
		 		   							'operacion' : 'catalogo_beneficiario',
		 		   							'mced_bene' : Ext.getCmp('ced_bene').getValue(),
		 		   							'mnombene'  : Ext.getCmp('nombene').getValue(),
		 		   							'mapebene'  : Ext.getCmp('apebene').getValue()
		 		   					}
				 		   			var ObjSon = JSON.stringify(JSONObject);
		 		   					var parametros = 'ObjSon='+ObjSon; 
		 		   					Ext.Ajax.request({
		 		   						url : '../../controlador/rpc/sigesp_ctr_rpc_beneficiario.php',
			 		   					params : parametros,
		 		   						method: 'POST',
		 		   						success: function ( resultado, request){
				 		   					Ext.Msg.hide();
		 		   							var datos = resultado.responseText;
		 		   							var objetoBeneficiarios = eval('(' + datos + ')');
		 		   							if(objetoBeneficiarios!=''){
		 		   								if(objetoBeneficiarios!='0'){
		 		   									if(objetoBeneficiarios.raiz == null || objetoBeneficiarios.raiz ==''){
					   									Ext.MessageBox.show({
										 					title:'Advertencia',
										 					msg:'No existen datos para mostrar',
										 					buttons: Ext.Msg.OK,
										 					icon: Ext.MessageBox.WARNING
										 				});
		 		   									}
													else{
														gridVentanaBeneficiario.store.loadData(objetoBeneficiarios);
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
		 		   						}
		 		   					});
	 		   					}
	 		   				}]
	 		   			}]
	    			},gridVentanaBeneficiario] 
	 		   }] 		
	 	  });
		  var ventanaEstructura = new Ext.Window({
		    	width:600,
		        height:450,
		        //layout:'fit',
		        border:false,
		        modal: true,
		        closable:false,
		        frame:true,
		        title:"<H1 align='center'>Cat&#225;logo de Beneficiarios</H1>",
		        items:[formVentanaCatalogo1],
		        buttons:[{
		        	text:'Aceptar',  
		        	handler: function(){
		        		var registro = gridVentanaBeneficiario.getSelectionModel().getSelected();	        	
		        		if(registro!= undefined){
		        			Ext.getCmp('nombre1').setValue(registro.get('ced_bene'));			           
		        			Ext.getCmp('nombre').setValue(registro.get('nombene'))					        	
		        			gridVentanaBeneficiario.destroy();
		        			ventanaEstructura.destroy();	        									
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

function irCancelar(){
	limpiarFormulario(plSolicitud);
	gridSolicitud.store.removeAll();	
}

function irNuevo(){
	limpiarFormulario(plSolicitud);
	gridSolicitud.store.removeAll();
}

function irProcesar()
{
	valido=true;
	arrSolicitud = gridSolicitud.getSelectionModel().getSelections();
	total = arrSolicitud.length;
	var anulac = Ext.getCmp('anulac');
	if(anulac.items.items[0].checked)
	{
		tipooperacion = anulac.items.items[0].inputValue;
	}
	else
	{
		tipooperacion = anulac.items.items[1].inputValue;
	}
	if(total>0)
	{			
		for(i=0; i<total; i++)
		{
			fecha = new String(Ext.get('fecanusep').getValue());
			fecha = fecha.substring(6,10)+'-'+fecha.substring(3,5)+'-'+fecha.substring(0,2);
			if(fecha!="")
			{
				fechanu=(Ext.getCmp('fecanusep').getValue().format('Y-m-d'));
				fechareg1= Ext.util.Format.substr(arrSolicitud[i].get('fecregsol'),0,2);
				fechareg2= Ext.util.Format.substr(arrSolicitud[i].get('fecregsol'),3,2);
				fechareg3= Ext.util.Format.substr(arrSolicitud[i].get('fecregsol'),6,4);			  
				fecharegistro = fechareg3+'-'+fechareg2+'-'+fechareg1;		
				fechareg= arrSolicitud[i].get('fecregsol');
				numsol= gridSolicitud.getStore().getAt(i);
				if(fecharegistro > fechanu)
				{
					Ext.Msg.show({
						title:'Mensaje',
						msg: 'La Fecha de Registro de la Solicitud '+numsol.get('numsol')+' debe ser menor a la fecha de Anulación',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.WARNING
					});
					valido=false;
				}
				else
				{
					valido=true;
				}
				if(valido)
				{
					Delay(500);
					obtenerMensaje('procesar','','Procesando Datos');
					var JSONObject = {
							'operacion' : 'anular_reversoanular',
							'codsis'    : sistema,
							'nomven'    : vista,
							'numsol'    : arrSolicitud[i].get('numsol'),
							'tipooperacion' : tipooperacion,
							'fecha'     : fecha
					}
					objdata=JSON.stringify(JSONObject);
					var parametros = 'ObjSon='+objdata; 
					Ext.Ajax.request({
						url : '../../controlador/sep/sigesp_ctr_sep_anulacion.php',
						params : parametros,
						method: 'POST',
						success: function (resultado, request){
							datos = resultado.responseText;
							Ext.Msg.hide();
							var datajson = eval('(' + datos + ')');
							if(datajson.raiz.valido==true){
								Ext.MessageBox.alert('Mensaje', datajson.raiz.mensaje);
							}
							else{
								Ext.MessageBox.alert('Error', datajson.raiz.mensaje);
							}
						},
						failure: function (result,request){ 
							Ext.Msg.hide();
							Ext.MessageBox.alert('Error', 'Error al procesar la InformaciÃ³n'); 
						}					
					});
				}
			}
			else{
				Ext.MessageBox.alert('Error', 'Se debe Indicar la Fecha de Contabilizacion'); 
			}
		}
		irCancelar();
	}
	else{
		Ext.Msg.show({
			title:'Advertencia',
			msg: 'Debe marcar la(s) solicitud(es) a anular',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.WARNING
		});  	
	}
}

function irBuscar(){
	fechapro=(Ext.getCmp('fecanusep').getValue().format('Y-m-d'));
	fechadesd=(Ext.getCmp('fechadesd').getValue().format('Y-m-d'));
	fechahas=(Ext.getCmp('fechahas').getValue().format('Y-m-d'));
	if(fechapro > fechadesd && fechapro < fechahas){
		Ext.Msg.show({
			title:'Mensaje',
			msg: 'La Fecha de Aprobación no debe estar dentro del intervalo de fechas de Busquedas',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.WARNING
		});
	}
	else{
		var numsol    = Ext.getCmp('numsol').getValue();
		var tipo = Ext.getCmp('codtipsol').getValue();
		var coduniadm = Ext.getCmp('coduniadma').getValue();
		var tipproben = Ext.getCmp('tipo_destino').getValue();
		var proben    = Ext.getCmp('nombre1').getValue();
		var anulac = Ext.getCmp('anulac');
		if(tipo=='Bienes'){
			tipo='B';
		}
		else if(tipo=='Conceptos'){
			tipo='O';
		}
		else if(tipo=='Servicios'){
			tipo='S';
		}
		if(anulac.items.items[0].checked){
			tipooperacion = anulac.items.items[0].inputValue;
		}
		else{
			tipooperacion = anulac.items.items[1].inputValue;
		}
		var codpro = '----------';
		var cedbene = '----------';
		if(tipproben =='P'){
			codpro = proben;
        }
        else if(tipproben =='B'){
        	cedbene=proben;
        }
		obtenerMensaje('procesar','','Buscando Datos');
		var JSONObject = {
				'operacion'    : 'buscarSolicitudes',
				'numsol'       : numsol,
				'codtipsol'    : '',
				'coduniadm'    : coduniadm,
				'fechadesd'    : fechadesd,
				'fechahas'     : fechahas,
				'tipooperacion': tipooperacion,
				'concepto'     : '',
				'destino'      : tipproben,
				'tipo'         : tipo,
				'codpro'       : codpro,
				'cedbene'      : cedbene,
				'descripcion'  :'',
				'origen_catalogo':'ANULACION'
				
		};
		var ObjSon = JSON.stringify(JSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : '../../controlador/sep/sigesp_ctr_sep_solicitud.php',
			params : parametros,
			method: 'POST',
			success: function( resultado, request){
				Ext.Msg.hide();
				var datos = resultado.responseText;
				var objetoSep = eval('(' + datos + ')');
				if(objetoSep.raiz == null || objetoSep.raiz ==''){
					Ext.MessageBox.show({
						title:'Advertencia',
						msg:'No existen datos para mostrar',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.WARNING
					});
					gridSolicitud.store.removeAll();
				}
				else{
					dsSolicitud.loadData(objetoSep);
				}
			}	
		});
	}
}

function mostrarEstatus(valor)
{
	if(valor=='P'){
		return 'Procesada';
	}
	else if(valor=='E'){
		return "Emitida";	
	}
	else if(valor=='C'){
		return 'Contabilizada';
	}
	else if(valor=='R'){
		return "Registrada";	
	}
	else if(valor=='A'){
		return 'Anulada';
	}
}