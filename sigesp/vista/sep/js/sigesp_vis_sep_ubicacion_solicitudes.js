barraherramienta = true;
Ext.onReady(function(){
	
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	//-------------------------------------------------------------------------------------------------------------------------	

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
      	//componente campocatalogo para el campo cuentas contables
      	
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
		arrfiltro:[{etiqueta:'Código',id:'codicuenata',valor:'unidadcod'},
				   {etiqueta:'Descripción',id:'descuentas',valor:'unidadden'}],
		posicion:'position:absolute;left:35px;top:0px',
		tittxt:'Desde',
		idtxt:'codunides',
		campovalue:'coduniadm',
		anchoetiquetatext:50,
		anchotext:120,
		anchocoltext:0.22,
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
		arrfiltro:[{etiqueta:'Código',id:'codiuniadm',valor:'unidadcod'},
				   {etiqueta:'Descripción',id:'denouniadm',valor:'unidadden'}],
		posicion:'position:absolute;left:300px;top:0px',
		tittxt:'Hasta',
		idtxt:'codunihas',
		campovalue:'coduniadm',
		anchoetiquetatext:50,
		anchotext:120,
		anchocoltext:0.22,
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
      	
	var checkboxes = new Ext.form.CheckboxGroup({  
		style: 'position:absolute;left:70px;top:0px',  // 'font-weight: bold;',
		labelWidth: 50,
		labelSeparator :'',
	    columns:4,
	    items:[  
	        {boxLabel: 'Registrada',id:'registrada',inputValue:'1', name: 'cb-otros'}, //campo marcado desde el principio  
	        {boxLabel: 'Procesada',id:'procesada',inputValue:'2', name: 'cb-otros'},  
	        {boxLabel: 'Emitida', id:'emitida',inputValue:'3',name: 'cb-otros'},  
	        {boxLabel: 'Anulada',id:'anulada',inputValue:'4', name: 'cb-otros'},
	        {boxLabel: 'Contabilizada',id:'contabilizada',inputValue:'5', name: 'cb-otros'},  
	        {boxLabel: 'Despachada', id:'despachada',inputValue:'6',name: 'cb-otros'},  
	        {boxLabel: 'Aprobada',id:'aprobada',inputValue:'7', name: 'cb-otros'},
	        {boxLabel: 'Pagada', id:'pagada',inputValue:'8',name: 'cb-otros'}
	    ]  
	}); 
		
	var botbusquedaDesde2 = new Ext.Button({
		id: 'botbusquedaDesde',
		iconCls: 'menubuscar',
		style:'position:absolute;left:223px;top:45px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoTipo(boton.id)
           }
        }
	});
	var botbusquedaHasta2 = new Ext.Button({
		id: 'botbusquedaHasta',
		iconCls: 'menubuscar',
		style:'position:absolute;left:505px;top:45px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoTipo(boton.id)
           }
        }
	});	
	
	var botbusquedaDesde = new Ext.Button({
		id: 'botbusquedaDesde',
		iconCls: 'menubuscar',
		style:'position:absolute;left:223px;top:10px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogo(boton.id,'','');
           }
        }
	});
	var botbusquedaHasta = new Ext.Button({
		id: 'botbusquedaHasta',
		iconCls: 'menubuscar',
		style:'position:absolute;left:505px;top:10px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogo(boton.id,'codigo','nombre');
           }
        }
	});


//-------------------------------------------------------------------------------	
	var	fromSolicitudes = new Ext.form.FieldSet({
			title:'Solicitudes',
			style: 'position:absolute;left:10px;top:10px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 60,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:45px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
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
			},botbusquedaDesde,
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:325px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Hasta',
						name: 'proveedesde',
						id: 'numsolhas',
						width: 120,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusquedaHasta]
  	})
	var	fromTipoUnidad= new Ext.form.FieldSet({
			title:'Unidad Ejecutora',
			style: 'position:absolute;left:10px;top:185px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 60,
			items:[			
			       comcampocatUnidadEjecutora.fieldsetCatalogo,
			       comcampocatUnidadEjecutorahasta.fieldsetCatalogo,
			]	 		
  	})	
	var	fromProvBene= new Ext.form.FieldSet({
			title:'Destino',
			style: 'position:absolute;left:10px;top:80px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 95,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:65px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items:[{		    				    	
						xtype: "radiogroup",
						labelSeparator:'',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',	
						columns: [80,100,100],
						id:'tipproben',
						items: [
						        {boxLabel: 'Todas', name: 'ordenbene',inputValue: '0',checked:true},
						        {boxLabel: 'Proveedor', name: 'ordenbene', inputValue: '1',listeners:{	
						        	'check': function (checkbox, checked){
						        		if(checked){
						        			Ext.getCmp('codprobendes').setValue('');
						        			Ext.getCmp('codprobenhas').setValue('');
						        		}
						        	}
						        }},
						        {boxLabel: 'Beneficiario', name: 'ordenbene', inputValue: '2',listeners:{	
						        	'check': function (checkbox, checked){
						        		if(checked){
						        			Ext.getCmp('codprobendes').setValue('');
						        			Ext.getCmp('codprobenhas').setValue('');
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
				style: 'position:absolute;left:45px;top:45px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Desde',
						id: 'codprobendes',
						width: 120,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusquedaDesde2,
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:325px;top:45px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Hasta',
						name: 'proveedesde',
						id: 'codprobenhas',
						width: 120,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusquedaHasta2]  
  	})	
	
	
	var	fromEstatus= new Ext.form.FieldSet({
			title:'Estatus',
			style: 'position:absolute;left:10px;top:255px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 80,
			items:[checkboxes]  	
  	})
	
	//Creacion del formulario
	var Xpos = ((screen.width/2)-(300));
	var Ypos = ((screen.height/2)-(650/2));
	plReporteBeneficiario = new Ext.FormPanel({
		applyTo: 'formulario',
		width:600,
		height: 400,
		title: "<H1 align='center'>Ubicación de Solicitudes de Ejecución Presupuestaria</H1>",
		frame:true,
		autoScroll:true,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'margin-top:100px;margin-left:'+Xpos+'px',
		items: [fromSolicitudes,
		        fromProvBene,
		        fromTipoUnidad,
		        fromEstatus
		        ]
	});	
	plReporteBeneficiario.doLayout();
});

function irCancelar(){
	limpiarFormulario(plReporteBeneficiario);
}

function ventanaCatalogo(idBoton,codigo,nombre){			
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
	//componente campocatalogo para el campo cuentas contables
    
	if(codigo=='' && nombre==''){
		codigo = 'codicuenta';
		nombre = 'descuenta';
	}
	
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
       	arrfiltro:[{etiqueta:'Código',id:codigo,valor:'unidadcod'},
       			   {etiqueta:'Descripción',id:nombre,valor:'unidadden'}],
       	posicion:'position:absolute;left:25px;top:155px',
       	tittxt:'Unidad Ejecutora',
    	idtxt:'coduniadma',
    	campovalue:'coduniadm',
    	anchoetiquetatext:100,
    	anchotext:100,
    	anchocoltext:0.25,
    	idlabel:'denuniadma',
    	labelvalue:'denuniadm',
    	anchocoletiqueta:0.50,
    	anchoetiqueta:300,
    	tipbus:'L',
    	binding:'C',
    	hiddenvalue:'',
    	defaultvalue:''             			
    });

    var reTipoSolicitud = Ext.data.Record.create([
           {name: 'codtipsol'},
 	       {name: 'modsep'},
 	       {name: 'descripcion'}
      ]);
	  	                    	
    var dsTipoSolicitud =  new Ext.data.Store({
    	reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reTipoSolicitud)
    });
    function buscarTipoSolicitud(){
    		
    	var myJSONObject ={
    			"operacion":"buscarTipoSolicitud" 
    };
    			
    var ObjSon=Ext.util.JSON.encode(myJSONObject);
    var parametros ='ObjSon='+ObjSon;
    Ext.Ajax.request({
    	url: '../../controlador/sep/sigesp_ctr_sep_solicitud.php',
    	params: parametros,
    	method: 'POST',
    	success: function ( result, request ) { 
    	         var datosTipoSolicitud = eval('(' + result.responseText + ')');
    	         dsTipoSolicitud.loadData(datosTipoSolicitud);		            
    		       
    },
    	failure: function ( result, request){ 
    		Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
        }
        });			                    	
    }
   buscarTipoSolicitud(); 

    var arregloDestino = [
        ['-','-- Seleccione --'],
        ['P','PROVEEDOR'],
        ['B','BENEFICIARIO']
    ]; // Arreglo que contiene los Documentos que se pueden controlar

	var dsDestino = new Ext.data.SimpleStore({
	    fields: ['codigo', 'denominacion'],
	    data : arregloDestino // Se asocian los documentos disponibles
	});
	  	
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
	     {header: "<H1 align='center'>Nro de Solicitud</H1>", width: 40, align: 'center', sortable: true, dataIndex: 'numsol'},
	     {header: "<H1 align='center'>Unidad Ejecutora</H1>", width: 40, align: 'center', sortable: true, dataIndex: 'coduniadm'},          
	     {header: "<H1 align='center'>Fecha</H1>", width: 40, align: 'center', sortable: true, dataIndex: 'fecregsol'},          
	     {header: "<H1 align='center'>Prov/Bene</H1>", width: 30, sortable: true, dataIndex: 'cod_pro'},          
	     {header: "<H1 align='center'>Estatus</H1>", width: 30, sortable: true, align: 'center', dataIndex: 'estsol', renderer: MostrarEstatus},          
	     {header: "<H1 align='center'>Monto</H1>", width: 30, sortable: true, align: 'right', dataIndex: 'monto'},          
	]);
	        	
	//creando datastore y columnmodel para la grid de cambio de estatus de proveedor
	gridBusquedaSolicitudes = new Ext.grid.GridPanel({
	 		width:590,
	 		height:200,
			frame:true,
			title:"<H1 align='center'>Cantidad de Registros</H1>",
			style: 'position:absolute;left:0px;top:240px',
			autoScroll:true,
     		border:true,
     		ds: dsVentana,
       		cm: cmVentana,
       		stripeRows: true,
      		viewConfig: {forceFit:true}
	});
	
	gridBusquedaSolicitudes.on({
		'rowdblclick': {
			fn: function(grid, numFila, evento){
		    	var registro = grid.getStore().getAt(numFila);
		    	if(idBoton=='botbusquedaDesde'){
    				Ext.getCmp('numsoldes').setValue(registro.get('numsol'));
	        		gridBusquedaSolicitudes.destroy();
	        		ventanaEstructura.destroy();	        		
    			}
    			else if(idBoton=='botbusquedaHasta'){
    				Ext.getCmp('numsolhas').setValue(registro.get('numsol'));
    				gridBusquedaSolicitudes.destroy();
    				ventanaEstructura.destroy();
    			}
		    }
		}
	});
	
	var formVentanaCatalogo= new Ext.FormPanel({
	      width: 630,
	      height: 485,
	  	  title: '',
	  	  style: 'position:absolute;left:5px;top:10px',
	  	  frame: true,
	  	  autoScroll:false,
	  	  items: [{
	 			xtype:"fieldset", 
	 		    title:'Datos de la Solicitud',
	 			style: 'position:absolute;left:20px;top:10px',
	 		    border:true,
	 			height:230,
	 			cls:'fondo',
	 			width:590,
	 		    items:[ {
	 				layout: "column",
	 				defaults: {border: false},
	 				style: 'position:absolute;left:10px;top:20px',
	 				items: [{
	 					layout: "form",
	 					border: false,
	 					labelWidth: 105,
	 					items: [{
	 						xtype: 'textfield',
	 						labelSeparator :'',
	 						fieldLabel: 'Número',
	 						id: 'numsola',								
	 						width: 200,
	 						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"},
	 						changeCheck: function(){
								var valor = this.getValue();
								dsVentana.filter('numsol',valor,true,false);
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
	     		border: false,
	     		defaults: {border: false},
	     		style: 'position:absolute;left:10px;top:50px',
	     		items: [{
	     			layout: "form",
	     			border: false,
	     			labelWidth: 105,			
	     			items: [{
	     				xtype:"combo",
	     				store: dsTipoSolicitud,
	     				labelSeparator :'',
	     				displayField:'descripcion',
	     				valueField:'codtipsol',
	     				id:"codtipsoli",
	     				typeAhead: true,
	     				mode: 'local',
	     				triggerAction: 'all',
	     				fieldLabel:'Tipo',
	     				listWidth:300,
	     				editable:false,
	     				width:300
	     			}]
	     		}]
	         },comcampocatUnidadEjecutora.fieldsetCatalogo,
	         {
	 			layout: "column",
	 			defaults: {border: false},
	 			style: 'position:absolute;left:10px;top:80px',
	 			items: [{
	 				layout: "form",
	 				border: false,
	 				labelWidth: 105,
	 				items: [{
	 					xtype: 'textfield',
	 					labelSeparator :'',
	 					fieldLabel: 'Concepto',
	 					id: 'consoli',
	 					width: 200,
	 					changeCheck: function(){
							var valor = this.getValue();
							dsVentana.filter('consol',valor,true,false);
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
	        	 xtype: 'hidden',
	        	 id: 'codpro',
	        	 binding:true,
	        	 allowBlank:true,
	        	 defaultvalue:'----------'
	         },{
	        	 xtype: 'hidden',
	        	 id: 'cedbene',
	        	 binding:true,
	        	 allowBlank:true,
	        	 defaultvalue:'----------'
	         },
	         {
     			layout:"column",
		   		defaults: {border: false},
		   		style: 'position:absolute;left:500px;top:195px', 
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
		   					var valor = Ext.util.Format.substr(Ext.getCmp('codtipsoli').getValue(),0,2);
		   					var JSONObject = { 
		   							'operacion' : 'buscarSolicitudes',
		   							'numsol'    : Ext.getCmp('numsola').getValue(),
		   							'codtipsol' : valor,
		   							'concepto'  : Ext.getCmp('consoli').getValue(),
		   							'destino'   : Ext.getCmp('tipo_destinoi').getValue(),
		   							'fechadesd' : Ext.getCmp('fechadesd').getValue(),
		   							'fechahas'  : Ext.getCmp('fechahas').getValue(),
		   							'coduniadm' : Ext.getCmp('coduniadma').getValue(),
		   							'codpro'    : Ext.getCmp('codpro').getValue(),
	   							    'cedbene'   : Ext.getCmp('cedbene').getValue()
		   							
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
		   							var objetoSolicitudes = eval('(' + datos + ')');
		   							if(objetoSolicitudes!=''){
	 		   							if(objetoSolicitudes!='0'){
			   								if(objetoSolicitudes.raiz == null || objetoSolicitudes.raiz ==''){
			   									Ext.MessageBox.show({
								 					title:'Advertencia',
								 					msg:'No existen datos para mostrar',
								 					buttons: Ext.Msg.OK,
								 					icon: Ext.MessageBox.WARNING
								 				});
											}
											else{
												gridBusquedaSolicitudes.store.loadData(objetoSolicitudes);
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
 			}, 
	         {
	 			layout: "column",
	 			defaults: {border: false},
	 			style: 'position:absolute;left:10px;top:105px',
	 			items: [{
	 				layout: "form",
	 				border: false,
	 				labelWidth: 105,
	 				items: [{
	 					xtype: 'textfield',
	 					labelSeparator:'',
	 					fieldLabel: 'Articulo',
	 					id: 'codart',
	 					width: 200
	 				}]
	 			}]
	         },
	         {	
	        	 layout: "column",
	     		 border: false,
	     		 defaults: {border: false},
	     		 style: 'position:absolute;left:10px;top:135px',
	     		 items: [{
	     			 layout: "form",
	     			 border: false,
	     			 labelWidth: 105,			
	     			 items: [{
	     				 xtype:"combo",
	     				 store: dsDestino,
	     				 labelSeparator:'',
	     				 displayField:'denominacion',
	     				 valueField:'codigo',
	     				 id:"tipo_destinoi",
	     				 typeAhead: true,
	     				 mode: 'local',
	     				 triggerAction: 'all',
	     				 fieldLabel:'Destino',
	     				 listWidth:250,
	     				 editable:false,
	     				 width:110,
	     				 listeners:{'select':tipoVentanaSeleccionado}
	     			 }]
	     		 }]
	         },
	         {
	        	 layout: "column",
	        	 defaults: {border: false},
	        	 style: 'position:absolute;left:225px;top:135px',
	        	 items: [{
	        		 layout: "form",
	        		 border: false,
	        		 labelWidth:5 ,
	        		 items: [{
	        			 xtype: 'textfield',
	        			 labelSeparator :'',
	        			 fieldLabel: '',
	        			 id: 'nombrei',
	        			 width: 350,
	        			 disabled:true,
	        			 binding:true,
	        			 formatonumerico:false,
	        			 hiddenvalue:'',
	        			 defaultvalue:'',
	        		 }]
	        	 }]
		     },gridBusquedaSolicitudes,
		     {
		    	 layout: "form",
		    	 border: false,
		    	 labelWidth: 50,
		    	 columnWidth: 0.5,
		    	 style:'position:absolute;left:400px;top:80px',
		    	 items: [{
		    		 xtype:"datefield",
		    		 fieldLabel:"Desde",
		    		 labelSeparator :'',
		    		 name:"Fecregistrornc",
		    		 allowBlank:true,
		    		 width:100,
		    		 binding:true,
		    		 defaultvalue:'1900-01-01',
		    		 hiddenvalue:'',
		    		 id:"fechadesd",
		    		 autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
		    	 }]
			},
			{
				layout: "form",
				border: false,
				labelWidth: 50,
				columnWidth: 0.5,
				style:'position:absolute;left:400px;top:105px',
				items: [{
					xtype:"datefield",
					fieldLabel:"Hasta",
					name:"Fecregist",
					allowBlank:true,
					labelSeparator :'',
					width:100,
					binding:true,
					defaultvalue:'1900-01-01',
					hiddenvalue:'',
					id:"fechahas",
					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
				}]
			}]
	  	 }] 		
	 });
	 var ventanaEstructura = new Ext.Window({
	    width:650,
	    height:560,
	    border:false,
	    modal: true,
	    closable:false,
	    frame:true,
	    title:"<H1 align='center'>Cat&#225;logo de Solicitudes</H1>",
	    items:[formVentanaCatalogo],
	    buttons:[{
	    	text:'Aceptar',  
	    	handler: function(){
	    		var registro = gridBusquedaSolicitudes.getSelectionModel().getSelected();	        	
	    		if(registro!= undefined){
	    			if(idBoton=='botbusquedaDesde'){
	    				Ext.getCmp('numsoldes').setValue(registro.get('numsol'));
		        		gridBusquedaSolicitudes.destroy();
		        		ventanaEstructura.destroy();	        		
	    			}
	    			else if(idBoton=='botbusquedaHasta'){
	    				Ext.getCmp('numsolhas').setValue(registro.get('numsol'));
	    				gridBusquedaSolicitudes.destroy();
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
    
    function MostrarEstatus(valor){
    	if(valor=='P'){
    		return 'Procesado';
    	}
    	if(valor=='E'){
    		return 'Emitido';
    	}
    	if(valor=='R'){
    		return 'Registrado';
    	}
    	if(valor=='A'){
    		return 'Anulado';
    	}
    }
		  
	function tipoVentanaSeleccionado(){  
	   valor2=Ext.getCmp('tipo_destinoi').getValue();	
	   if(valor2=='P'){
		   var reVentana = Ext.data.Record.create([
		        {name: 'cod_pro'}, 
		        {name: 'nompro'},
		        {name: 'dirpro'},
		   ]);
		   var dsVentana =  new Ext.data.Store({
		         reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
		   });
		   var cmVentana = new Ext.grid.ColumnModel([
		         {header: "<H1 align='center'>Código</H1>", width: 30, sortable: true, dataIndex: 'cod_pro'},
		         {header: "<H1 align='center'>Nombre</H1>", width: 100, sortable: true, dataIndex: 'nompro'}          
		   ]);			                	
		   //creando datastore y columnmodel para la grid de cambio de estatus de proveedor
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
	    		    	Ext.getCmp('nombrei').setValue(registro.get('nompro'));			           
				  		Ext.getCmp('cedbene').setValue('');
				  		Ext.getCmp('codpro').setValue(registro.get('cod_pro'));
				  		gridVentanaProveedor.destroy();
				  		ventanaEstructura.destroy();	
	    		    }
	    		}
		   });
		   var formVentanaCatalogo= new Ext.FormPanel({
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
							  autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"},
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
			 		   				
			 		   				if((Ext.getCmp('cod_pro').getValue() == '') && (Ext.getCmp('nompro').getValue() == '') 
			 		   						&& (Ext.getCmp('dirpro').getValue() == '')){
										Ext.Msg.show({
											title:'Mensaje',
											msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
											buttons: Ext.Msg.OK,
											icon: Ext.MessageBox.INFO
										});
									}
			 		   				else{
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
				  		 Ext.getCmp('nombrei').setValue(registro.get('nompro'));			           
				  		 Ext.getCmp('cedbene').setValue('');
				  		 Ext.getCmp('codpro').setValue(registro.get('cod_pro'));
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
	    else if(valor2=='B'){				  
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
           	//creando datastore y columnmodel para la grid de cambio de estatus de proveedor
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
	    		    	Ext.getCmp('nombrei').setValue(registro.get('nombene'))					        	
		    			Ext.getCmp('codpro').setValue('');
		    			Ext.getCmp('cedbene').setValue(registro.get('ced_bene'));
		    			gridVentanaBeneficiario.destroy();
		    			ventanaEstructura.destroy();
	    		    }
	    		}
        	});
			var	formVentanaCatalogo1= new Ext.FormPanel({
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
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"},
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
							items:[{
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
			 		   				
			 		   				if((Ext.getCmp('ced_bene').getValue() == '') && (Ext.getCmp('nombene').getValue() == '')
			 		   						&& (Ext.getCmp('apebene').getValue() == '')){
				   						Ext.Msg.show({
				   							title:'Mensaje',
				   							msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
				   							buttons: Ext.Msg.OK,
				   							icon: Ext.MessageBox.INFO
				   						});
				   					}
			 		   				else{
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
	 		   					}
	 		   				}]
	 		   			}]
	    			},gridVentanaBeneficiario] 
		 		}] 		
			});
			var ventanaEstructura = new Ext.Window({
			    width:600,
			    height:450,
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
			    			Ext.getCmp('nombrei').setValue(registro.get('nombene'))					        	
			    			Ext.getCmp('codpro').setValue('');
			    			Ext.getCmp('cedbene').setValue(registro.get('ced_bene'));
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
	function act_data_store_proveedores(criterio,cadena){
		dsVentana.filter(criterio,cadena);
	}
	function act_data_store_proveedores(criterio,cadena){
		dsVentana.filter(criterio,cadena);
	}	
}
function ventanaCatalogoTipo(idBoton){			
	
	 if(Ext.getCmp('tipproben').items.items[0].checked){
		 //orden = Ext.getCmp('orden').items.items[0].inputValue;
		 Ext.MessageBox.show({
			title:'Mensaje',
			msg: 'Debe indicar si es proveedor o beneficiario',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.INFO
		 });
	 }
	 else if(Ext.getCmp('tipproben').items.items[1].checked){
		 tipproben = Ext.getCmp('tipproben').items.items[1].inputValue;
		 var reVentana = Ext.data.Record.create([
		        {name: 'cod_pro'}, 
	    	    {name: 'nompro'},
	    	    {name: 'dirpro'},
	     ]);
		 var dsVentana =  new Ext.data.Store({
			 reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
		 });
		 var cmVentana = new Ext.grid.ColumnModel([
	    	 {header: "<H1 align='center'>Código</H1>", width: 20, sortable: true, dataIndex: 'cod_pro'},
	    	 {header: "<H1 align='center'>Nombre</H1>", width: 50, sortable: true, dataIndex: 'nompro'},          
	    	 {header: "<H1 align='center'>Dirección</H1>", width: 50, sortable: true, dataIndex: 'dirpro'}          
	     ]);
		 //creando datastore y columnmodel para la grid de cambio de estatus de proveedor
		 gridVentanaProveedor = new Ext.grid.GridPanel({
			 width:550,
			 height:210,
			 frame:true,
			 title:"<H1 align='center'>Cantidad de Registros</H1>",
			 style: 'position:absolute;left:0px;top:130px',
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
			 		if(idBoton=='botbusquedaDesde'){
        	 			Ext.getCmp('codprobendes').setValue(registro.get('cod_pro'));
        	 			gridVentanaProveedor.destroy();
        	 			ventanaEstructura.destroy();	        		
  					}
  					else if(idBoton=='botbusquedaHasta'){
  		        		Ext.getCmp('codprobenhas').setValue(registro.get('cod_pro'));
  	                	gridVentanaProveedor.destroy();
  		        		ventanaEstructura.destroy();
  					}
		 		}
		 	}
	     });
		 var formVentanaCatalogo= new Ext.FormPanel({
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
				 height:120,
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
							 id: 'cod_pro',   									
							 width: 150,
							 autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"},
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
        			layout:"column",
 		   			defaults: {border: false},
 		   			style: 'position:absolute;left:450px;top:85px', 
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
		 		   				
 		   						if((Ext.getCmp('cod_pro').getValue() == '') && (Ext.getCmp('nompro').getValue() == '')){
									Ext.Msg.show({
										title:'Mensaje',
										msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.INFO
									});
								}
 		   						else{
	 		   						obtenerMensaje('procesar','','Buscando Datos');
				 		   			var JSONObject = { 
		 		   							'operacion' : 'catalogo',
		 		   							'codi_pro'  : Ext.getCmp('cod_pro').getValue(),
		 		   							'nombpro'   : Ext.getCmp('nompro').getValue()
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
            	 		if(idBoton=='botbusquedaDesde'){
            	 			Ext.getCmp('codprobendes').setValue(registro.get('cod_pro'));
            	 			gridVentanaProveedor.destroy();
            	 			ventanaEstructura.destroy();	        		
      					}
      					else if(idBoton=='botbusquedaHasta'){
      		        		Ext.getCmp('codprobenhas').setValue(registro.get('cod_pro'));
      	                	gridVentanaProveedor.destroy();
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
	 else if(Ext.getCmp('tipproben').items.items[2].checked){
		 tipproben = Ext.getCmp('tipproben').items.items[2].inputValue;
		 var reVentana = Ext.data.Record.create([
		        {name: 'ced_bene'}, 
	    	    {name: 'nombene'},
	    	    {name: 'apebene'},
	     ]);
		 var dsVentana =  new Ext.data.Store({
			 reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
		 });
		 var cmVentana = new Ext.grid.ColumnModel([
		        {header: "<H1 align='center'>Código</H1>", width: 20, sortable: true, dataIndex: 'ced_bene'},
		        {header: "<H1 align='center'>Nombre</H1>", width: 50, sortable: true, dataIndex: 'nombene'},          
		        {header: "<H1 align='center'>Apellido</H1>", width: 50, sortable: true, dataIndex: 'apebene'}          
		 ]);
		 //creando datastore y columnmodel para la grid de cambio de estatus de proveedor
		 gridVentanaBeneficiario = new Ext.grid.GridPanel({
			 width:550,
			 height:210,
			 frame:true,
			 title:"<H1 align='center'>Cantidad de Registros</H1>",
			 style: 'position:absolute;left:0px;top:130px',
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
			 		if(idBoton=='botbusquedaDesde'){
 			 			Ext.getCmp('codprobendes').setValue(registro.get('ced_bene'));
    	        		gridVentanaBeneficiario.destroy();
    	        		ventanaEstructura.destroy();	        		
 			 		}
 			 		else if(idBoton=='botbusquedaHasta'){
 			 			Ext.getCmp('codprobenhas').setValue(registro.get('ced_bene'));
 			 			gridVentanaBeneficiario.destroy();
 			 			ventanaEstructura.destroy();
 			 		}
		 		}
		 	}
		 });
	 	 var formVentanaCatalogo= new Ext.FormPanel({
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
	 			 height:120,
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
	 						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"},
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
        			layout:"column",
 		   			defaults: {border: false},
 		   			style: 'position:absolute;left:450px;top:85px', 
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
		 		   				
	 		   					if((Ext.getCmp('ced_bene').getValue() == '') && (Ext.getCmp('nombene').getValue() == '')){
			   						Ext.Msg.show({
			   							title:'Mensaje',
			   							msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
			   							buttons: Ext.Msg.OK,
			   							icon: Ext.MessageBox.INFO
			   						});
			   					}
	 		   					else{
		 		   					obtenerMensaje('procesar','','Buscando Datos');
				 		   			var JSONObject = { 
		 		   							'operacion' : 'catalogo_beneficiario',
		 		   							'mced_bene' : Ext.getCmp('ced_bene').getValue(),
		 		   							'mnombene'  : Ext.getCmp('nombene').getValue()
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
	 		 items:[formVentanaCatalogo],
	 		 buttons:[{
	 			 text:'Aceptar',  
	 			 handler: function(){
	 			 	var registro = gridVentanaBeneficiario.getSelectionModel().getSelected();	        	
	 			 	if(registro!= undefined){
	 			 		if(idBoton=='botbusquedaDesde'){
	 			 			Ext.getCmp('codprobendes').setValue(registro.get('ced_bene'));
        	        		gridVentanaBeneficiario.destroy();
        	        		ventanaEstructura.destroy();	        		
	 			 		}
	 			 		else if(idBoton=='botbusquedaHasta'){
	 			 			Ext.getCmp('codprobenhas').setValue(registro.get('ced_bene'));
	 			 			gridVentanaBeneficiario.destroy();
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

function irImprimir(){
	var valido=true;
	if((Ext.getCmp('numsoldes').getValue()) > (Ext.getCmp('numsolhas').getValue())){
		valido = false;
		Ext.Msg.show({
			title:'Mensaje',
			msg: 'El Rango de Busqueda por Número de Solicitud No es Correcto !!!',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.ERROR
		});
	}
	if((Ext.getCmp('numsoldes').getValue()) > (Ext.getCmp('numsolhas').getValue())){
		valido = false;
		Ext.Msg.show({
			title:'Mensaje',
			msg: 'El Rango de Busqueda por Número de Solicitud No es Correcto !!!',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.ERROR
		});
	}
	if(((Ext.getCmp('codprobendes').getValue()!="") && (Ext.getCmp('codprobenhas').getValue()=="")) || ((Ext.getCmp('codprobendes').getValue()=="") && (Ext.getCmp('codprobendes').getValue()!=""))){
	   valido = false;
	   Ext.Msg.show({
			title:'Mensaje',
			msg: 'Debe Completar el Rango de Busqueda por Proveedor o Beneficiario !!!',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.ERROR
		});
	}
	if((Ext.getCmp('codprobendes').getValue()) > (Ext.getCmp('codprobenhas').getValue())){
		   valido = false;
		   Ext.Msg.show({
				title:'Mensaje',
				msg: 'El Rango de Busqueda por Proveedor o Beneficiario No es Correcto !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
			});
	}
	if(((Ext.getCmp('codunides').getValue()!="") && (Ext.getCmp('codunihas').getValue()=="")) || ((Ext.getCmp('codunides').getValue()=="") && (Ext.getCmp('codunihas').getValue()!=""))){
		   valido = false;
		   Ext.Msg.show({
				title:'Mensaje',
				msg: 'Debe Completar el Rango de Busqueda por Unidad Ejecutora !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
			});
		}
		if((Ext.getCmp('codunides').getValue()) > (Ext.getCmp('codunihas').getValue())){
		   valido = false;
		   Ext.Msg.show({
				title:'Mensaje',
				msg: 'El Rango de Busqueda por Unidad Ejecutora No es Correcto !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
			});
		}
	if(Ext.getCmp('tipproben').items.items[0].checked)
	{
		tipproben = Ext.getCmp('tipproben').items.items[0].inputValue;
	}
	else 
		  if (Ext.getCmp('tipproben').items.items[1].checked)
		   {
			  tipproben = Ext.getCmp('tipproben').items.items[1].inputValue;
		   }
    else 
	     if (Ext.getCmp('tipproben').items.items[2].checked)
	      {
		     tipproben = Ext.getCmp('tipproben').items.items[2].inputValue;
	      }
	if(valido){
	var JSONObject = {
			'numsoldes'     : Ext.getCmp('numsoldes').getValue(),
		    'numsolhas'     : Ext.getCmp('numsolhas').getValue(),   
		    'tipproben'     : tipproben,
	        'codprobendes'  : Ext.getCmp('codprobendes').getValue(),
		    'codprobenhas'  : Ext.getCmp('codprobenhas').getValue(),		  
		    'codunides'     : Ext.getCmp('codunides').getValue(),
		    'codunihas'     : Ext.getCmp('codunihas').getValue(),	      
		    'registrada'    : Ext.getCmp('registrada').checked,
		    'emitida'       : Ext.getCmp('emitida').checked,
		    'contabilizada' : Ext.getCmp('contabilizada').checked,
		    'procesada'     : Ext.getCmp('procesada').checked,
		    'anulada'       : Ext.getCmp('anulada').checked,
		    'despachada'    : Ext.getCmp('despachada').checked,		    
            'aprobada'		: Ext.getCmp('aprobada').checked,
            'pagada'		: Ext.getCmp('pagada').checked,
		
	}			
	var ObjSon = JSON.stringify(JSONObject);
	window.open("reportes/sigesp_sep_rpp_ubicacionsolicitudes.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
   }
}