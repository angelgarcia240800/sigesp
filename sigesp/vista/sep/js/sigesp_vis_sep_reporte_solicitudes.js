barraherramienta = true;
gridVentanaBeneficiario=null;
var gridSolicitudes = null;
Ext.onReady(function(){
	
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//creacion del datastore para el combo tipo de impresion
   	var opcimp = [ [ 'PDF', 'P' ], 
	               [ 'EXCEL', 'E' ] ];
	
	var stOpcimp = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : opcimp
	}); //Fin de store para el tipo de impresion
	
	//-------------------------------------------------------------------------------------------------------------------------	

	//creacion del datastore y colunmodel para el campo unidad ejecutora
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
   			arrfiltro:[{etiqueta:'Código',id:'codiunieje',valor:'unidadcod'},
   					   {etiqueta:'Descripción',id:'denounieje',valor:'unidadden'}],
   			posicion:'position:absolute;left:40px;top:0px',
   			tittxt:'Desde',
   			idtxt:'coduniadma',
   			campovalue:'coduniadm',
   			anchoetiquetatext:50,
   			anchotext:120,
   			anchocoltext:0.22,
   			idlabel:'denuniadma',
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
			arrfiltro:[{etiqueta:'Código',id:'codigounieje',valor:'unidadcod'},
					   {etiqueta:'Descripción',id:'denomiunieje',valor:'unidadden'}],
			posicion:'position:absolute;left:400px;top:0px',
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
	
	//-------------------------------------------------------------------------------------------------------------------------	

	//creacion del datastore y colunmodel para el campo usuario
	var usuarios = Ext.data.Record.create([
  		{name: 'codusu'},
  		{name: 'nomusu'},
  		{name: 'apeusu'}
  	]);
  	
  	var dsUsuarios =  new Ext.data.Store({
  	    reader: new Ext.data.JsonReader({
  		root: 'raiz',             
  		id: "id"},usuarios)
  	});
  						
  	var cmcatUsuarios = new Ext.grid.ColumnModel([
          {header: "<H1 align='center'>Código</H1>", width: 20, sortable: true,   dataIndex: 'codusu'},
          {header: "<H1 align='center'>Nombre</H1>", width: 40, sortable: true, dataIndex: 'nomusu'},
          {header: "<H1 align='center'>Apellido</H1>", width: 40, sortable: true, dataIndex: 'apeusu'}
    ]);
  	
  	//componente campocatalogo para el campo cuentas contables
  	comcampocatUsuarios = new com.sigesp.vista.comCampoCatalogo({
  			titvencat: "<H1 align='center'>Cat&#225;logo de Usuarios</H1>",
  			anchoformbus: 450,
  			altoformbus:120,
  			anchogrid: 450,
  			altogrid: 400,
  			anchoven: 500,
  			altoven: 400,
  			anchofieldset: 850,
  			datosgridcat: dsUsuarios,
  			colmodelocat: cmcatUsuarios,
  			rutacontrolador:'../../controlador/sep/sigesp_ctr_sep_reporte.php',
  			parametros: "ObjSon={'operacion': 'buscarUsuarios'}",
  			arrfiltro:[{etiqueta:'Código',id:'codiusua',valor:'uniddadcod'},
  					   {etiqueta:'Descripción',id:'denousua',valor:'udnidadden'}],
  			posicion:'position:absolute;left:40px;top:0px',
  			tittxt:'Desde',
  			idtxt:'codusudes',
  			campovalue:'codusu',
  			anchoetiquetatext:50,
  			anchotext:120,
  			anchocoltext:0.22,
  			idlabel:'nomusu',
  			labelvalue:'',
  			anchocoletiqueta:0.50,
  			anchoetiqueta:0,
  			tipbus:'L',
  			binding:'C',
  			hiddenvalue:'',
  			defaultvalue:'',
  			allowblank:false
  	});
  	
  	comcampocatUsuarioshasta = new com.sigesp.vista.comCampoCatalogo({
			titvencat: "<H1 align='center'>Cat&#225;logo de Usuarios</H1>",
			anchoformbus: 450,
			altoformbus:120,
			anchogrid: 450,
			altogrid: 400,
			anchoven: 500,
			altoven: 400,
			anchofieldset: 850,
			datosgridcat: dsUsuarios,
			colmodelocat: cmcatUsuarios,
			rutacontrolador:'../../controlador/sep/sigesp_ctr_sep_reporte.php',
			parametros: "ObjSon={'operacion': 'buscarUsuarios'}",
			arrfiltro:[{etiqueta:'Código',id:'codigousua',valor:'unidadcodaa'},
					   {etiqueta:'Descripción',id:'denomiusua',valor:'unidadadena'}],
			posicion:'position:absolute;left:400px;top:0px',
			tittxt:'Hasta',
			idtxt:'codusuhas',
			campovalue:'codusu',
			anchoetiquetatext:50,
			anchotext:120,
			anchocoltext:0.22,
			idlabel:'nomusua',
			labelvalue:'',
			anchocoletiqueta:0.50,
			anchoetiqueta:0,
			tipbus:'L',
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'',
			allowblank:false
	});
  	
	//-------------------------------------------------------------------------------------------------------------------------	

	//creacion de los botones para la busqueda de los proveedores-beneficiarios o todos	
	var botbusquedaDesde2 = new Ext.Button({
		id: 'botbusquedaDesde',
		iconCls: 'menubuscar',
		style:'position:absolute;left:230px;top:55px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoTipo(boton.id)
           }
        }
	});	
	var botbusquedaHasta2 = new Ext.Button({
		id: 'botbusquedaHasta',
		iconCls: 'menubuscar',
		style:'position:absolute;left:595px;top:55px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogoTipo(boton.id)
           }
        }
	});	
	
	var botbusquedaDesde = new Ext.Button({
		id: 'botbusquedaDesde',
		iconCls: 'menubuscar',
		style:'position:absolute;left:245px;top:10px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogo(boton.id,'','');
           }
        }
	});
	var botbusquedaHasta = new Ext.Button({
		id: 'botbusquedaHasta',
		iconCls: 'menubuscar',
		style:'position:absolute;left:595px;top:10px',
		listeners:{
            'click' : function(boton){
            	ventanaCatalogo(boton.id,'codigo','nombre');
           }
        }
	});
	
	//--------------------------------------------------------------------------------------------
	
	//creacion del formpanel tipo de impresion 
	var	fromTipoImpresion = new Ext.form.FieldSet({
			title:'Tipo de Impresión',
			style: 'position:absolute;left:10px;top:80px',
			border:true,
			width: 660,
			cls :'fondo',
			height: 60,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:180px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'combo',
						fieldLabel: 'Tipo',
						labelSeparator :'',
						id: 'tipoimp',
						store : stOpcimp,
						editable : false,
						displayField : 'col',
						valueField : 'tipo',
						typeAhead : true,
						triggerAction : 'all',
						mode : 'local',
						emptyText:'PDF',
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
	
	//creacion del formpanel para las solicitudes
	var	fromSolicitudes = new Ext.form.FieldSet({
			title:'Solicitudes',
			style: 'position:absolute;left:10px;top:10px',
			border:true,
			width: 660,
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
				style: 'position:absolute;left:410px;top:10px',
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
	
	//--------------------------------------------------------------------------------------------
	
	//creacion del formpanel para la busqueda de los proveedore-beneficiarios o todos
	var	fromProvBene= new Ext.form.FieldSet({
			title:'Destino',
			style: 'position:absolute;left:10px;top:150px',
			border:true,
			width: 660,
			cls :'fondo',
			height: 105,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:120px;top:10px',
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
					        {boxLabel: 'Todas', name: 'ordenbene',inputValue: 'T',checked:true},
					        {boxLabel: 'Proveedor', name: 'ordenbene', inputValue: 'P',	listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('codprobendes').setValue('');
										Ext.getCmp('codprobenhas').setValue('');
									}
								}
							}},
					        {boxLabel: 'Beneficiario', name: 'ordenbene', inputValue: 'B',listeners:{	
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
				style: 'position:absolute;left:45px;top:55px',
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
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusquedaDesde2,
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:410px;top:55px',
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
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusquedaHasta2] 
  	})
	
	//--------------------------------------------------------------------------------------------
	
	//creacion del formpanel para el rango de fechas
	var	fromTipoFecha= new Ext.form.FieldSet({
			title:'Fecha de Registro',
			style: 'position:absolute;left:10px;top:265px',
			border:true,
			width: 660,
			cls :'fondo',
			height: 60,
			items:[{
				layout: "form",
				border: false,
				labelWidth: 50,
				columnWidth: 0.5,
				style:'position:absolute;left:45px;top:10px',
				items: [{
					xtype:"datefield",
					fieldLabel:"Desde",
					name:"Fecregistrornc",
					allowBlank:true,
					labelSeparator:"",
					width:120,
					binding:true,
					defaultvalue:'1900-01-01',
					hiddenvalue:'',
					id:"fegregdes",
					value: '01-'+new Date().format('m-Y'),
					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
				}]
			},
			{
				layout: "form",
				border: false,
				labelWidth: 50,
				columnWidth: 0.5,
				style:'position:absolute;left:410px;top:10px',
				items: [{
					xtype:"datefield",
					fieldLabel:"Hasta",
					name:"Fecregist",
					allowBlank:true,
					width:120,
					labelSeparator:"",
					binding:true,
					defaultvalue:'1900-01-01',
					hiddenvalue:'',
					id:"fegreghas",
					value: new Date().format('d-m-Y'),
					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
				}]
			}]  
  	})
	
	//--------------------------------------------------------------------------------------------
	
	//creacion del formpanel para el tipo de unidad
	var	fromTipoUnidad= new Ext.form.FieldSet({
			title:'Unidad Ejecutora',
			style: 'position:absolute;left:10px;top:335px',
			border:true,
			width: 660,
			cls :'fondo',
			height: 60,
			items:[
			       comcampocatUnidadEjecutora.fieldsetCatalogo,
			       comcampocatUnidadEjecutorahasta.fieldsetCatalogo
			]  
  	})
	
	//--------------------------------------------------------------------------------------------
	
	//creacion del formpanel para el tipo de usuario
	var	fromTipoUsuario= new Ext.form.FieldSet({
			title:'Usuario',
			style: 'position:absolute;left:10px;top:405px',
			border:true,
			width: 660,
			cls :'fondo',
			height: 60,
			items:[
			       comcampocatUsuarios.fieldsetCatalogo,
			       comcampocatUsuarioshasta.fieldsetCatalogo
			]  	
		
  	})
	
	//--------------------------------------------------------------------------------------------
	
	//creacion del formpanel para el tipo de orden
	var	fromTipoOrden= new Ext.form.FieldSet({
			title:'Tipo de Solictud',
			style: 'position:absolute;left:10px;top:475px',
			border:true,
			width: 660,
			cls :'fondo',
			height: 60,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:100px;top:10px',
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
						columns: [75,75,75,100],
						id:'tipsol',
						items: [
						        {boxLabel: 'Todas', name: 'ordenbene',inputValue: 'T',checked:true},
						        {boxLabel: 'Bienes', name: 'ordenbene', inputValue: 'B'},
						        {boxLabel: 'Servicios', name: 'ordenbene', inputValue: 'S'},
						        {boxLabel: 'Conceptos', name: 'ordenbene', inputValue: 'C'}
						]
					}]
				}]
			}] 
  	})
	
	//--------------------------------------------------------------------------------------------
	
	//creacion del formpanel para el estatus de la solicitud 
    var	fromEstatus= new Ext.form.FieldSet({
			title:'Estatus',
			style: 'position:absolute;left:10px;top:545px',
			border:true,
			width: 660,
			cls :'fondo',
			height: 80,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:30px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Registrada',
						id: 'Registrada',
						inputValue:1,
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:145px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Procesada',
						id: 'Procesada',
						inputValue:1,
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:255px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Emitida',
						id: 'Emitida',
						inputValue:1,
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:385px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Anulada',
						id: 'Anulada',
						inputValue:1,
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:30px;top:30px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Contabilizada',
						id: 'Contabilizada',
						inputValue:1,
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:145px;top:30px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Despachada',
						id: 'Despachada',
						inputValue:1,
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:255px;top:30px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Aprobada',
						id: 'Aprobada',
						inputValue:1,
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:385px;top:30px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						fieldLabel: 'Pagada',
						id: 'Pagada',
						inputValue:1,
						allowBlank:true
					}]
				}]
			}]
  	})
	
	//--------------------------------------------------------------------------------------------
	
	//creacion del formpanel para el orden en el cual va hacer impreso la solicitud
	var	fromOrdenado= new Ext.form.FieldSet({
			title:'Ordenado por',
			style: 'position:absolute;left:10px;top:635px',
			border:true,
			width: 450,
			cls :'fondo',
			height: 60,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:80px;top:10px',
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
						columns: [150,150],
						id:'orden',
						items: [
						        {boxLabel: 'Codigo de solicitud', name: 'ordenbene',inputValue: 'C',checked:true},
						        {boxLabel: 'Unidad Ejecutora', name: 'ordenbene', inputValue: 'U'}
						]
					}]
				}]
			}]  
  	})
	
	//--------------------------------------------------------------------------------------------

    //Creacion del formulario principal
	var Xpos = ((screen.width/2)-(350));
	var Ypos = ((screen.height/2)-(650/2));
		plReporteSolicitudes = new Ext.FormPanel({
		applyTo: 'formulario',
		width:700,
		height: 510,
		title: "<H1 align='center'>Reporte de Solicitudes de Ejecucion Presupuestaria</H1>",
		frame:true,
		autoScroll:true,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'position:absolute;margin-left:'+Xpos+'px;margin-top:10px;',
		items: [fromSolicitudes,
		        fromTipoImpresion,
		        fromProvBene,
		        fromTipoFecha,
		        fromTipoUnidad,
		        fromTipoUsuario,
		        fromTipoOrden,
		        fromEstatus,
		        fromOrdenado,
		        botBuscar
		        ]
	});	
		plReporteSolicitudes.doLayout();
});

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
	
	if(codigo=='' && nombre==''){
		codigo = 'codigo_uniadm';
		nombre = 'deno_uniadm';
	}
	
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
       	arrfiltro:[{etiqueta:'Código',id:codigo,valor:'unidadcod'},
       			   {etiqueta:'Descripción',id:nombre,valor:'unidadden'}],
       	posicion:'position:absolute;left:5px;top:160px',
       	tittxt:'Unidad Ejecutora',
    	idtxt:'coduniadm',
    	campovalue:'coduniadm',
    	anchoetiquetatext:100,
    	anchotext:100,
    	anchocoltext:0.25,
    	idlabel:'denuniadm',
    	labelvalue:'denuniadm',
    	anchocoletiqueta:0.50,
    	anchoetiqueta:290,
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
	     {header: "<H1 align='center'>Nro. de Solicitud</H1>", width: 40, sortable: true, align: 'center', dataIndex: 'numsol'},
	     {header: "<H1 align='center'>Unidad Ejecutora</H1>", width: 40, sortable: true, align: 'center', dataIndex: 'coduniadm'},          
	     {header: "<H1 align='center'>Fecha</H1>", width: 40, sortable: true, align: 'center', dataIndex: 'fecregsol'},          
	     {header: "<H1 align='center'>Prov/Bene</H1>", width: 30, sortable: true, dataIndex: 'cod_pro'},          
	     {header: "<H1 align='center'>Estatus</H1>", width: 25, sortable: true, align: 'center', dataIndex: 'estsol', renderer: MostrarEstatus},          
	     {header: "<H1 align='center'>Monto</H1>", width: 25, sortable: true, align: 'right', dataIndex: 'monto'},          
	]);
	        	
	//creando datastore y columnmodel para la grid de cambio de estatus de proveedor
	gridBusquedaSolicitudes = new Ext.grid.GridPanel({
	 		width:590,
	 		height:300,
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
	 			height:240,
	 			width:590,
	 			cls:'fondo',
	 		    items:[{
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
	 						binding:true,
	 						hiddenvalue:'',
	 						defaultvalue:'',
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
	     			        labelSeparator :'',
	     			        store: dsTipoSolicitud,
	     			        displayField:'descripcion',
	     			        valueField:'codtipsol',
	     			        id:"codtipsoli",
	     			        typeAhead: true,
	     			        mode: 'local',
	     			        triggerAction: 'all',
	     			        fieldLabel:'Tipo',
	     			   	    listWidth:300,
	     			   	    editable:false,
	     			        width:300,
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
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
 						}]
		 			}]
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
	 		   							'coduniadm' : Ext.getCmp('coduniadm').getValue(),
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
													gridBusquedaSolicitudes.store.loadData(objetoProveedores);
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
		 			style: 'position:absolute;left:10px;top:110px',
		 			items: [{
 						layout: "form",
 						border: false,
 						labelWidth: 105,
 						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Artículo',
							id: 'codart',
							width: 200,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
 						}]
		 			}]
	             },
	             {
	            	 layout: "column",
		     		 border: false,
		     		 defaults: {border: false},
		     		 style: 'position:absolute;left:10px;top:140px',
		     		 items: [{
		     			layout: "form",
		     			border: false,
		     			labelWidth: 105,			
		     			items: [{
	     			        xtype:"combo",
	     			        store: dsDestino,
	     			        labelSeparator :'',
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
	            	 style: 'position:absolute;left:225px;top:140px',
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
	            			 //allowBlank:false,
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
					style:'position:absolute;left:400px;top:110px',
					items: [{
						xtype:"datefield",
						fieldLabel:"Hasta",
						name:"Fecregist",
						labelSeparator :'',
						allowBlank:true,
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
	 	
	 	function MostrarEstatus(valor){
	 		if(valor=='P'){
	 			return 'Procesado';
	 		}
	 		if(valor=='R'){
	 			return 'Registrado';
	 		}
	 		if(valor=='E'){
	 			return 'Emitido';
	 		}
	 		if(valor=='A'){
	 			return 'Anulado';
	 		}
	 	}
	 	
	 	ventanaEstructura.show();
		  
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
			          {header: "<H1 align='center'>Código</H1>", width: 20, sortable: true, dataIndex: 'cod_pro'},
			          {header: "<H1 align='center'>Nombre</H1>", width: 70, sortable: true, dataIndex: 'nompro'}          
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
					   cls: 'fondo',
					   border:true,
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
								   fieldLabel: 'Direccion',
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
				   //layout:'fit',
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
                 {name: 'apebene'},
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
        	 	height:200,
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
	    		    	Ext.getCmp('nombrei').setValue(registro.get('nombene'));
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
			    			Ext.getCmp('nombrei').setValue(registro.get('nombene'));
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
	else if (Ext.getCmp('tipproben').items.items[1].checked){
		//orden = Ext.getCmp('tipproben').items.items[1].inputValue;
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
	    		height:120,
	    		cls:'fondo',
	    		width:550,
	    		items:[{
	    			layout: "column",
	    			defaults: {border: false},
	    			style: 'position:absolute;left:15px;top:20px',
	    			items:[{
	    				layout: "form",
	    				border: false,
	    				labelWidth: 80,
	    				items: [{
	    					xtype: 'textfield',
	    					labelSeparator :'',
	    					fieldLabel: 'Código',
	    					id: 'cod_pro',   									
	    					width: 150,
	    					binding:true,
	    					hiddenvalue:'',
	    					defaultvalue:'',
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
	    					width: 350,
	    					binding:true,
	    					hiddenvalue:'',
	    					defaultvalue:'',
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
	    	//layout:'fit',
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
		// orden = Ext.getCmp('tipproben').items.items[2].inputValue;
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
	    	 {header: "<H1 align='center'>Nombre</H1>", width: 55, sortable: true, dataIndex: 'nombene'},          
	    	 {header: "<H1 align='center'>Apellido</H1>", width: 25, sortable: true, dataIndex: 'apebene'}          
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
		   				Ext.getCmp('codprobendes').setValue(registro.get('ced_bene'));
		   				gridVentanaProveedor.destroy();
		   				ventanaEstructura.destroy();	        		
		   			}
		   			else if(idBoton=='botbusquedaHasta'){
		   				Ext.getCmp('codprobenhas').setValue(registro.get('ced_bene'));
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
			   title:'Datos del Beneficiario',
			   style: 'position:absolute;left:20px;top:10px',
			   border:true,
			   height:120,
			   cls:'fondo',
			   width:550,
			   items:[ {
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
         				   binding:true,
         				   hiddenvalue:'',
         				   defaultvalue:'',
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
														gridVentanaProveedor.store.loadData(objetoBeneficiarios);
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
			   		var registro = gridVentanaProveedor.getSelectionModel().getSelected();	        	
			   		if(registro!= undefined){
			   			if(idBoton=='botbusquedaDesde'){
			   				Ext.getCmp('codprobendes').setValue(registro.get('ced_bene'));
			   				gridVentanaProveedor.destroy();
			   				ventanaEstructura.destroy();	        		
			   			}
			   			else if(idBoton=='botbusquedaHasta'){
			   				Ext.getCmp('codprobenhas').setValue(registro.get('ced_bene'));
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
}

function irCancelar(){
	limpiarFormulario(plReporteSolicitudes);
	gridSolicitudes.store.removeAll();
}
function irNuevo(){
}
function irAnular(){
}
function irProcesar(){
}
function irDescargar(){
}
function irGuardar(){
}
function irBuscar(){
}
function irAyuda(){
}
function irEliminar(){
}
function imprimir(){
	//orden de la busqueda
	if(Ext.getCmp('orden').items.items[0].checked){
		 orden = Ext.getCmp('orden').items.items[0].inputValue;
	}
	if(Ext.getCmp('orden').items.items[1].checked){
		orden = Ext.getCmp('orden').items.items[1].inputValue;
	}
	
	//tipo de destino
	if(Ext.getCmp('tipproben').items.items[0].checked){
		tipproben = "";
	}
	if(Ext.getCmp('tipproben').items.items[1].checked){
		tipproben = Ext.getCmp('tipproben').items.items[1].inputValue;
	}
    if(Ext.getCmp('tipproben').items.items[2].checked){
    	tipproben = Ext.getCmp('tipproben').items.items[2].inputValue;
    }
    
    //tipo se solicitud
	if(Ext.getCmp('tipsol').items.items[0].checked){
		tipsol = "";
	}
	if(Ext.getCmp('tipsol').items.items[1].checked){
		tipsol = Ext.getCmp('tipsol').items.items[1].inputValue;
	}
    if(Ext.getCmp('tipsol').items.items[2].checked){
    	tipsol = Ext.getCmp('tipsol').items.items[2].inputValue;
    }
	if(Ext.getCmp('tipsol').items.items[3].checked){
		tipsol = Ext.getCmp('tipsol').items.items[3].inputValue;
	}
	
	//estatus
	if(Ext.getCmp('Registrada').checked){ 
		var registrada = 1;
	}
	else{
		var registrada = 0;
	}
	if(Ext.getCmp('Procesada').checked){ 
		var procesada = 1;
	}
	else{
		var procesada = 0;
	}
	if(Ext.getCmp('Emitida').checked){ 
		var emitida = 1;
	}
	else{
		var emitida = 0;
	}
	if(Ext.getCmp('Anulada').checked){ 
		var anulada = 1;
	}
	else{
		var anulada = 0;
	}
	if(Ext.getCmp('Contabilizada').checked){
		var contabilizada = 1;
	}
	else{
		var contabilizada = 0;
	}
	if(Ext.getCmp('Despachada').checked){
		var despachada = 1;
	}
	else{
		var despachada = 0;
	}
	if(Ext.getCmp('Aprobada').checked){
		var aprobada = 1;
	}
	else{
		var aprobada = 0;
	}
	if(Ext.getCmp('Pagada').checked){
		var pagada = 1;
	}
	else{
		var pagada = 0;
	}
	
	//orden
	if(Ext.getCmp('orden').items.items[0].checked){
		var orden = "numsol";
	}
	if(Ext.getCmp('orden').items.items[1].checked){
		var orden = "spg_unidadadministrativa.denuniadm";
	}
	
	var valido = true;
	if(typeof(gridSolicitudes) == 'object' && gridSolicitudes != null){
		gridSolicitudes.destroy();
	}
	if(((Ext.getCmp('numsoldes').getValue()!="") && (Ext.getCmp('numsolhas').getValue()=="")) || ((Ext.getCmp('numsoldes').getValue()=="") && (Ext.getCmp('numsolhas').getValue()!=""))){
		valido = false;
		Ext.Msg.show({
			title:'Mensaje',
			msg: 'Debe Completar el Rango de Busqueda por Número de Solicitud !!!',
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
	if(((Ext.getCmp('fegregdes').getValue())>(Ext.getCmp('fegreghas').getValue()))){
	   valido = false;
	   Ext.Msg.show({
			title:'Mensaje',
			msg: 'El Rango de Fecha No es Correcto !!!',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.ERROR
		});
	}
	if(((Ext.getCmp('coduniadma').getValue()!="") && (Ext.getCmp('codunihas').getValue()=="")) || ((Ext.getCmp('coduniadma').getValue()=="") && (Ext.getCmp('codunihas').getValue()!=""))){
	   valido = false;
	   Ext.Msg.show({
			title:'Mensaje',
			msg: 'Debe Completar el Rango de Busqueda por Unidad Ejecutora !!!',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.ERROR
		});
	}
	if((Ext.getCmp('coduniadma').getValue()) > (Ext.getCmp('codunihas').getValue())){
	   valido = false;
	   Ext.Msg.show({
			title:'Mensaje',
			msg: 'El Rango de Busqueda por Unidad Ejecutora No es Correcto !!!',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.ERROR
		});
	}
	if(((Ext.getCmp('codusudes').getValue()!="") && (Ext.getCmp('codusuhas').getValue()=="")) || ((Ext.getCmp('codusudes').getValue()=="") && (Ext.getCmp('codusuhas').getValue()!=""))){
	   valido = false;
	   Ext.Msg.show({
			title:'Mensaje',
			msg: 'Debe Completar el Rango de Busqueda por Usuario !!!',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.ERROR
		});
	}
	if((Ext.getCmp('codusudes').getValue()) > (Ext.getCmp('codusuhas').getValue())){
	   valido = false;
	   Ext.Msg.show({
			title:'Mensaje',
			msg: 'El Rango de Busqueda por Usuario No es Correcto !!!',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.ERROR
		});
	}
	
	if(valido){
		var tiporeporte = "NORMAL";
		var JSONObject = {
				'numsoldes'     : Ext.getCmp('numsoldes').getValue(),
			    'numsolhas'     : Ext.getCmp('numsolhas').getValue(),   
			    'tipproben'     : tipproben,
		        'codprobendes'  : Ext.getCmp('codprobendes').getValue(),
			    'codprobenhas'  : Ext.getCmp('codprobenhas').getValue(),
			    'fegregdes'     : Ext.getCmp('fegregdes').getValue(),
			    'fegreghas'     : Ext.getCmp('fegreghas').getValue(),
			    'fegregdes'     : Ext.getCmp('fegregdes').getValue(),
			    'fegreghas'     : Ext.getCmp('fegreghas').getValue(),
			    'codunides'     : Ext.getCmp('coduniadma').getValue(),
			    'codunihas'     : Ext.getCmp('codunihas').getValue(),
		        'tipsol'        : tipsol,
		        'codusudes'     : Ext.getCmp('codusudes').getValue(),
			    'codusuhas'     : Ext.getCmp('codusuhas').getValue(),
			    'registrada'    : registrada,
			    'emitida'       : emitida,
			    'contabilizada' : contabilizada,
			    'procesada'     : procesada,
			    'anulada'       : anulada,
			    'despachada'    : despachada,
			    'aprobada'		: aprobada,
	            'pagada'		: pagada,
		        'orden'         : orden,
		        'tiporeporte'   : tiporeporte
		
		}
		var ObjSon = JSON.stringify(JSONObject);
		if(Ext.getCmp('tipoimp').getValue()=='E'){
			window.open("reportes/sigesp_sep_rpp_solicitudes_excel.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes"); 
		}
		else{
			window.open("reportes/sigesp_sep_rpp_solicitudes.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
		}
	}
}
function irImprimir(){
	if(gridSolicitudes!=null){
		if(gridSolicitudes.getStore().getCount()==0){
			imprimir();
		}
		else{
			var registro = gridSolicitudes.getSelectionModel().getSelections();
			if(registro.length>0){
				var solicitudes = "";
				for(var i=0; i<=registro.length-1; i++){
					if(i==0){
						solicitudes=registro[i].get('numsol');	
					}
					else{
						solicitudes=solicitudes+">>"+registro[i].get('numsol');
					}
				}
				if(solicitudes==""){
					Ext.Msg.show({
						title:'Mensaje',
						msg: 'Debe seleccionar los documentos a imprimir !!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
				}
				else{
					tiporeporte = "SELECTIVO";
					var JSONObject = {
							'solicitudes' : solicitudes,
							'tiporeporte' : tiporeporte,	
					}
					var ObjSon = JSON.stringify(JSONObject);
					if(Ext.getCmp('tipoimp').getValue()=='E'){
						window.open("reportes/sigesp_sep_rpp_solicitudes_excel.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes"); 
					}
					else{
						window.open("reportes/sigesp_sep_rpp_solicitudes.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
					}
				}
			}
			else{
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'Debe seleccionar los documentos a imprimir !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.INFO
				});
			}
		}
	}
	else{
		imprimir();
	}    
}
var botBuscar = new Ext.Button({
	id: 'botbuscar',
	iconCls: 'menubuscar',
	text: 'Buscar',
	style:'position:absolute;left:500px;top:660px', 
	handler: function(){
		var orden='';
		var tipproben='';
		var tipsol='';
		
		//orden de la busqueda
		if(Ext.getCmp('orden').items.items[0].checked){
			 orden = Ext.getCmp('orden').items.items[0].inputValue;
		}
		if(Ext.getCmp('orden').items.items[1].checked){
			orden = Ext.getCmp('orden').items.items[1].inputValue;
		}
		
		//tipo de destino
		if(Ext.getCmp('tipproben').items.items[0].checked){
			tipproben = "";
		}
		if(Ext.getCmp('tipproben').items.items[1].checked){
			tipproben = Ext.getCmp('tipproben').items.items[1].inputValue;
		}
	    if(Ext.getCmp('tipproben').items.items[2].checked){
	    	tipproben = Ext.getCmp('tipproben').items.items[2].inputValue;
	    }
	    
	    //tipo se solicitud
		if(Ext.getCmp('tipsol').items.items[0].checked){
			tipsol = "";
		}
		if(Ext.getCmp('tipsol').items.items[1].checked){
			tipsol = Ext.getCmp('tipsol').items.items[1].inputValue;
		}
	    if(Ext.getCmp('tipsol').items.items[2].checked){
	    	tipsol = Ext.getCmp('tipsol').items.items[2].inputValue;
	    }
		if(Ext.getCmp('tipsol').items.items[3].checked){
			tipsol = Ext.getCmp('tipsol').items.items[3].inputValue;
		}
		
		//estatus
		if(Ext.getCmp('Registrada').checked){ 
			var registrada = 1;
		}
		else{
			var registrada = 0;
		}
		if(Ext.getCmp('Procesada').checked){ 
			var procesada = 1;
		}
		else{
			var procesada = 0;
		}
		if(Ext.getCmp('Emitida').checked){ 
			var emitida = 1;
		}
		else{
			var emitida = 0;
		}
		if(Ext.getCmp('Anulada').checked){ 
			var anulada = 1;
		}
		else{
			var anulada = 0;
		}
		if(Ext.getCmp('Contabilizada').checked){
			var contabilizada = 1;
		}
		else{
			var contabilizada = 0;
		}
		if(Ext.getCmp('Despachada').checked){
			var despachada = 1;
		}
		else{
			var despachada = 0;
		}
		if(Ext.getCmp('Aprobada').checked){
			var aprobada = 1;
		}
		else{
			var aprobada = 0;
		}
		if(Ext.getCmp('Pagada').checked){
			var pagada = 1;
		}
		else{
			var pagada = 0;
		}
	
		if(Ext.getCmp('fegregdes').getValue() == '' ||  Ext.getCmp('fegreghas').getValue() ==''){
			Ext.Msg.show({
				title:'Advertencia',
				msg: 'Debe indicar las fechas para el intervalo de busqueda',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.WARNING
			});  
		}
		else{
			var valido = true;
			if(typeof(gridSolicitudes) == 'object' && gridSolicitudes != null){
				gridSolicitudes.destroy();
			}
			if(((Ext.getCmp('numsoldes').getValue()!="") && (Ext.getCmp('numsolhas').getValue()=="")) || ((Ext.getCmp('numsoldes').getValue()=="") && (Ext.getCmp('numsolhas').getValue()!=""))){
				valido = false;
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'Debe Completar el Rango de Busqueda por Número de Solicitud !!!',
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
			if(((Ext.getCmp('fegregdes').getValue())>(Ext.getCmp('fegreghas').getValue()))){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'El Rango de Fecha No es Correcto !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if(((Ext.getCmp('coduniadma').getValue()!="") && (Ext.getCmp('codunihas').getValue()=="")) || ((Ext.getCmp('coduniadma').getValue()=="") && (Ext.getCmp('codunihas').getValue()!=""))){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'Debe Completar el Rango de Busqueda por Unidad Ejecutora !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if((Ext.getCmp('coduniadma').getValue()) > (Ext.getCmp('codunihas').getValue())){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'El Rango de Busqueda por Unidad Ejecutora No es Correcto !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if(((Ext.getCmp('codusudes').getValue()!="") && (Ext.getCmp('codusuhas').getValue()=="")) || ((Ext.getCmp('codusudes').getValue()=="") && (Ext.getCmp('codusuhas').getValue()!=""))){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'Debe Completar el Rango de Busqueda por Usuario !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			if((Ext.getCmp('codusudes').getValue()) > (Ext.getCmp('codusuhas').getValue())){
			   valido = false;
			   Ext.Msg.show({
					title:'Mensaje',
					msg: 'El Rango de Busqueda por Usuario No es Correcto !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			
			if(valido){
				// creando datastore y columnmodel para la grid
			    // de bienes
				var reSolicitudes = Ext.data.Record.create([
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
               	var dsSolicitudes =  new Ext.data.Store({
               		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reSolicitudes)
               	});
               	var cmSolicitudes = new Ext.grid.ColumnModel([
               	       new Ext.grid.CheckboxSelectionModel(),
                       {header: "<H1 align='center'>Solicitud</H1>",align: 'center', width: 50, sortable: true, dataIndex: 'numsol'},
                       {header: "<H1 align='center'>Prov/Bene</H1>",align: 'center', width: 60, sortable: true, dataIndex: 'cod_pro'},
               		   {header: "<H1 align='center'>Concepto</H1>",align: 'center', width: 60, sortable: true, dataIndex: 'consol'},
               		   {header: "<H1 align='center'>Fecha</H1>",align: 'center', width: 40, sortable: true, dataIndex: 'fecregsol'},
               		   {header: "<H1 align='center'>Monto</H1>",align: 'right', width: 40, sortable: true, dataIndex: 'monto'}
                ]);
                   //Creando la grid de solicitudes 
                gridSolicitudes = new Ext.grid.GridPanel({
                	width:670,
                	height:200,
               		frame:true,
               		title:"<H1 align='center'>Solicitudes de Ejecucion Presupuestaria</H1>",
               		style: 'position:absolute;left:0px;top:730px',
               		autoScroll:true,
                	border:true,
                	ds: dsSolicitudes,
                  	cm: cmSolicitudes,
               		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
                  	stripeRows: true,
                 	viewConfig: {forceFit:true}
                });
                
			    plReporteSolicitudes.add(gridSolicitudes);
			    plReporteSolicitudes.doLayout();
			   
			    obtenerMensaje('procesar','','Buscando Datos');
			    var JSONObject = {
					   'operacion'     : 'buscarSolicitudes',
			           'numsoldes'     : Ext.getCmp('numsoldes').getValue(),
				       'numsolhas'     : Ext.getCmp('numsolhas').getValue(),   
				       'tipproben'     : tipproben,
				       'codprobendes'  : Ext.getCmp('codprobendes').getValue(),
				       'codprobenhas'  : Ext.getCmp('codprobenhas').getValue(),
				       'fegregdes'     : Ext.getCmp('fegregdes').getValue(),
				       'fegreghas'     : Ext.getCmp('fegreghas').getValue(),
				       'codunides'     : Ext.getCmp('coduniadma').getValue(),
				       'codunihas'     : Ext.getCmp('codunihas').getValue(),
				       'tipsol'        : tipsol,
				       'codusudes'     : Ext.getCmp('codusudes').getValue(),
				       'codusuhas'     : Ext.getCmp('codusuhas').getValue(),
				       'registrada'    : registrada,
				       'emitida'       : emitida,
				       'contabilizada' : contabilizada,
				       'procesada'     : procesada,
				       'anulada'       : anulada,
				       'despachada'    : despachada,
				       'aprobada'  	   : aprobada,
				       'pagada'		   : pagada,
				       'orden'         : orden
			   }			
			   var ObjSon = JSON.stringify(JSONObject);
			   var parametros = 'ObjSon='+ObjSon; 
			   Ext.Ajax.request({
				  url : '../../controlador/sep/sigesp_ctr_sep_reporte.php',
				  params : parametros,
				  method: 'POST',
				  success: function ( resultado, request){
				   	   Ext.Msg.hide();
				   	   var datos = resultado.responseText;
				   	   var objetoSolicitud = eval('(' + datos + ')');
				   	   if(objetoSolicitud!=''){
				   		   if(objetoSolicitud.raiz == null || objetoSolicitud.raiz ==''){
				   			   Ext.MessageBox.show({
				   				   title:'Advertencia',
				   				   msg:'No existen datos para mostrar',
				   				   buttons: Ext.Msg.OK,
				   				   icon: Ext.MessageBox.WARNING
				   			   });
				   		   }
				   		   else{
				   			   gridSolicitudes.store.loadData(objetoSolicitud);
				   		   }
				   	   }
			   	   }			
			  });
		   }
	   }
	}
});


