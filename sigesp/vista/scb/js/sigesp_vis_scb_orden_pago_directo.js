///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 18-12-2012
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de orden pago directo
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmOrdenPagoDirecto = null;  //instancia del formulario de orden pago directo
var Actualizar = null;
barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                     INICIO DEL FORMULARIO DATOS DEL DOCUMENTO RESPALDO	
//**********************************************************************************************************************************
	//creando store para la forma de pago
	var formapago = [
					['Directa','DI'],
					['Avance','AV'] 
					]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stformapago = new Ext.data.SimpleStore({
	//fin creando store para el combo forma de pago
		fields : ['etiqueta','valor'],
		data : formapago
	});

	//creando objeto combo forma de pago
	var cmbformapago = new Ext.form.ComboBox({
		store : stformapago,
		fieldLabel : 'Forma de Pago',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'formapago',		//ID INCORRECTO
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//creando store para la forma de pago
	var mediopago = [
					['Abono en Cuenta','AC'],
					['Transferencia','TR'],
					['Carta de Crédito','CC'],
					['Título o Abono de la Deuda Pública','TA'],
					['Efectivo','EF']
					]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stmediopago = new Ext.data.SimpleStore({
	//fin creando store para el combo forma de pago
		fields : ['etiqueta','valor'],
		data : mediopago
	});

	//creando objeto combo forma de pago
	var cmbmediopago = new Ext.form.ComboBox({
		store : stmediopago,
		fieldLabel : 'Medio de Pago',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'mediopago',		//ID INCORRECTO
		width : 220,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//creacion del formulario de datos del documento de respaldo
	var frmDocumentoRespaldo = new Ext.form.FieldSet({
			width: 920,
			height: 145,
			style: 'position:absolute;left:10px;top:390px',
			title: 'Datos del Documento de Respaldo',
			cls :'fondo',
			autoScroll:false,
			items: [{
					style:'position:absolute;left:15px;top:15px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'Tipo Documento',
									name:'tipodocumento',
									id:'tipdoc',		//ID INCORRECTO			SOLO ADMITE 2 CARACTERES (LETRA Y/O NUMERO)						
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
								}]
						}]
					},
					{
					style:'position:absolute;left:310px;top:15px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:115,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'N&#176; Documento',
									name:'nrodocumento',
									id:'nrodoc',		//ID INCORRECTO									
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
								}]
							}]
					},
					{
					style:'position:absolute;left:660px;top:15px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:90,
							items: [{
									 xtype:"datefield",
									 labelSeparator:'',
									 fieldLabel:'Fecha de Pago',
									 name:'fechapag',
									 id:'fecpag',		//ID INCORRECTO
									 width:150,
									 binding:true,
									 hiddenvalue:'',
									 defaultvalue:'1900-01-01',
									 allowBlank:true,
									 autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
								}]
						}]
					},	
					{
					style:'position:absolute;left:15px;top:52px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'Tipo de Registro',
									name:'tiporegistro',
									id:'tipreg',		//ID INCORRECTO	
									emptyText:'CAUSADO',
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									disabled:true
								}]
						}]
					},
					{
					style:'position:absolute;left:310px;top:52px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:115,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'Fte. Financiamiento',
									name:'ftefina',
									id:'ftefina',			//ID INCORRECTO
									width:150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true
								}]
						}]
					},
					{
					style:'position:absolute;left:591px;top:52px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 id:'btnBuscarFF',
									 iconCls:'menubuscar',
									 handler:CatalogoFteFinanciamiento
								}]
							}]
					},
					{
					style:'position:absolute;left:660px;top:52px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:90,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'Origen',
									name:'origen',
									id:'origen',		//ID INCORRECTO									
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
								}]
						}]
					},
					{
					style:'position:absolute;left:15px;top:89px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [cmbformapago]
						}]
					},	
					{
					style:'position:absolute;left:310px;top:89px',
					layout:"column",
					border:false,
					items: [{
								layout:"form",
								border:false,
								labelWidth:98,
								items: [cmbmediopago]
							}]
					},
					{
					style:'position:absolute;left:660px;top:89px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:90,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'N&#176; Control',
									name:'nrocontrol',
									id:'nrocon',		//ID INCORRECTO									
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
								}]
						}]
					}]  
	  	});
//----------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO TOTAL PRESUPUESTO	
//**********************************************************************************************************************************
	var frmTotalPresupuesto = new Ext.form.FieldSet({
			width: 280,
			height: 47,
			style: 'position:absolute;left:625px;top:339px',
			frame: true,
			autoScroll:false,
			items: [{
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							laberWidth:100,
							items: [{
									xtype:"textfield",
									fieldLabel:'Total Presupuesto',
									labelSeparator:'',
									id:'totalpresupuesto',
									width:150
							   }]
						}]
					}]
	});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO TOTAL CONTABLE
//**********************************************************************************************************************************
	var frmTotalContable = new Ext.form.FieldSet({
			width: 280,
			height: 98,
			style: 'position:absolute;left:625px;top:665px',
			frame: true,
			autoScroll:false,
			items: [{
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							laberWidth: 100,
							items: [{
									xtype:"textfield",
									fieldLabel: 'Total Debe',
									labelSeparator:'',
									id:'nctotaldeb',
									width:150
							   }]
						}]
					},
					{
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							laberWidth: 100,
							items: [{												
									xtype:"textfield",
									fieldLabel: 'Total Haber',
									labelSeparator:'',
									id:'nctotalhab',
									width:150
								}]
							}]
					},
					{
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							laberWidth: 100,
							items: [{
									xtype:"textfield",
									fieldLabel: 'Diferencia',
									labelSeparator:'',
									id:'ncdif',
									width:150
							   }]
							}]
					}]
	});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                     			INICIO DEL FORMULARIO AUTORIZADO AL COBRO
//**********************************************************************************************************************************
	//Creando el campo de banco 
	var banco = Ext.data.Record.create([
						{name: 'codban'},
						{name: 'nomban'},
						{name: 'ctaban'},
						{name: 'dencta'}
				]);
	
	var dsbanco = new Ext.data.Store({
				  	reader: new Ext.data.JsonReader({
				  	root: 'raiz',             
				  	id: "id"},banco)
	  			});
						
	var cmbanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 30, sortable: true,   dataIndex: 'codban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'nomban'},
          				{header: "<H1 align='center'>Cuenta</H1>", width: 30, sortable: true,   dataIndex: 'ctaban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'dencta'}
				]);
	//fin creando datastore y columnmodel para el catalogo de bancos 
	
	//componente campocatalogo para el campo banco
	cmbbanco = new com.sigesp.vista.comCampoCatalogo({
				titvencat: "<H1 align='center'>Cat&#225;logo de Bancos</H1>",
				id: 'catalogobanco',
				anchoformbus: 450,
				altoformbus:130,
				anchogrid: 450,
				altogrid: 400,
				anchoven: 500,
				altoven: 400,
				datosgridcat: dsbanco,
				colmodelocat: cmbanco,
				rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_progpago.php',
//				rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_pagodirecto.php',
				parametros: "ObjSon={'operacion': 'catalogo_banco'}",
				arrfiltro:[{etiqueta:'C&#243;digo',id:'codiban',valor:'codban'},
						   {etiqueta:'Nombre',id:'nombban',valor:'nomban'}],
				posicion:'position:absolute;left:90px;top:32px',
				tittxt:'Banco',
				idtxt:'codban',
				campovalue:'codban',
				anchoetiquetatext:60,
				anchotext:150,
				anchocoltext:0.35,
				idlabel:'nomban',
				labelvalue:'nomban',
				anchocoletiqueta:0.65,
				anchoetiqueta:300,
				tipbus:'P',
				binding:'C',
				anchofieldset: 655,
				hiddenvalue:'',
				defaultvalue:'',
				allowblank:true
	});
	//fin componente para el campo banco
//----------------------------------------------------------------------------------------------------------------------------------
	//creando datastore y columnmodel para la grid de gastos
	var reDetaGasto = Ext.data.Record.create([
								{name: 'spg_cuenta'},
								{name: 'codestpro'},
								{name: 'numdoc'},
								{name: 'descmov'},		//ID INCORRECTO
								{name: 'documento'},
								{name: 'procede_doc'},
								{name: 'operacion'},
								{name: 'monto'},
								{name: 'edicion'},
							]);
							
	var dsDetaGasto =  new Ext.data.Store({
							reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetaGasto )
							});
												
	var cmDetaGasto = new Ext.grid.ColumnModel([
								new Ext.grid.CheckboxSelectionModel(),
								{header: "<CENTER>Cuenta</CENTER>", width: 40, sortable: true, dataIndex: 'spg_cuenta'},
								{header: "<CENTER>Programático</CENTER>", width: 50, sortable: true, dataIndex: 'codestpro'},
								{header: "<CENTER>Documento</CENTER>", width: 60, sortable: true, dataIndex: 'numdoc', editor: new Ext.form.TextField({allowBlank: false})},
								{header: "<CENTER>Descripción</CENTER>", width: 80, sortable: true, dataIndex: 'descmov'},
								{header: "<CENTER>Procede</CENTER>", width: 50, sortable: true, dataIndex: 'procede_doc'},
								{header: "<CENTER>Operación</CENTER>", width: 50, sortable: true, dataIndex: 'operacion'},
								{header: "<CENTER>Monto</CENTER>", width: 40, sortable: true, dataIndex: 'monto'},
								{header: "<CENTER>Edición</CENTER>", width: 40, sortable: true, dataIndex: 'edicion'},
							]);
														
	//creando grid para los detalles de gastos
	gridDetallesGastos = new Ext.grid.EditorGridPanel({
		width:900,
		height:250,
		frame:true,
		title:"<H1 align='center'>Detalles Presupuestarios</H1>",
		style: 'position:absolute;left:10px;top:80px',
		autoScroll:true,
		border:true,
		ds: dsDetaGasto,
		cm: cmDetaGasto,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
		stripeRows: true,
		viewConfig: {forceFit:true},
		tbar:[{
				text:'Agregar detalle Presupuesto',
				tooltip:'Agregar',
				iconCls:'bmenuagregar',
				id:'btagrebie',
				handler:AgregarPresupuesto
			}],
	});
//-----------------------------------------------------------------------------------------------------------------------------------																						
	//creando datastore y columnmodel para la grid de contables
	var reDetaContable = Ext.data.Record.create([
			{name: 'sc_cuenta'},
			{name: 'denominacion'},
			{name: 'referencia'},
			{name: 'procede'},				//CHEQUEAR TODOS ESOS ID
			{name: 'debhab'},
			{name: 'monto'},
			{name: 'deduccion'},
			{name: 'edicion'},
		]);
						
	var dsDetaContable =  new Ext.data.Store({
							reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetaContable )
							});
											
	var cmDetaContable = new Ext.grid.ColumnModel([
			new Ext.grid.CheckboxSelectionModel(),
			{header: "<CENTER>Cuenta</CENTER>", width: 40, sortable: true, dataIndex: 'sc_cuenta'},
			{header: "<CENTER>Documento</CENTER>", width: 60, sortable: true, dataIndex: 'denominacion'},
			{header: "<CENTER>Descripción</CENTER>", width: 80, sortable: true, dataIndex: 'referencia', editor: new Ext.form.TextField({allowBlank: false})},
			{header: "<CENTER>Procede</CENTER>", width: 50, sortable: true, dataIndex: 'procede'},
			{header: "<CENTER>Debe / Haber</CENTER>", width: 60, sortable: true, dataIndex: 'debhab'},
			{header: "<CENTER>Monto</CENTER>", width: 40, sortable: true, dataIndex: 'monto'},
			{header: "<CENTER>Deducción</CENTER>", width: 50, sortable: true, dataIndex: 'deduccion'},
			{header: "<CENTER>Edición</CENTER>", width: 50, sortable: true, dataIndex: 'edicion'}
			
		]);
						
	//creando grid para los detalles contables
	gridDetallesContables = new Ext.grid.EditorGridPanel({
			width:900,
			height:250,
			frame:true,
			title:"<H1 align='center'>Detalles Contable</H1>",
			style: 'position:absolute;left:10px;top:400px',
			autoScroll:true,
			border:true,
			ds: dsDetaContable,
			cm: cmDetaContable,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
			stripeRows: true,
			viewConfig: {forceFit:true},
			tbar:[{
					text:'Agregar detalle Contable',
					tooltip:'Agregar',
					iconCls:'bmenuagregar',
					id:'btagrebie',
					handler:AgregarContable
			}],
		});
//-----------------------------------------------------------------------------------------------------------------------------------
	//creacion del formulario autorizado al cobro
	var frmAutorizadoCobro = new Ext.form.FieldSet({
			width: 920,
			height: 820,
			style: 'position:absolute;left:10px;top:554px',
			title: 'Autorizado al Cobro',
			cls :'fondo',
			autoScroll:false,
			items: [{
					style:'position:absolute;left:100px;top:15px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:60,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'Nombre',
									name:'nombre',
									id:'nomcob',		//ID INCORRECTO									
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
									}]
							}]
					},
					{
					style:'position:absolute;left:560px;top:15px',
					layout:"column",
					border:false,
					items: [{ 
							layout:"form",
							border:false,
							labelWidth:70,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'R.I.F.',
									name:'rif',
									id:'rifcob',		//ID INCORRECTO									
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
								}]
							}]
					},
					cmbbanco.fieldsetCatalogo,
					{
					style:'position:absolute;left:560px;top:42px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:70,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'Cuenta N&#176;',
									name:'ctanum',
									id:'ctanum',		//ID INCORRECTO									
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789');"}
								}]
						}]
					},
					gridDetallesGastos,
					frmTotalPresupuesto,
					gridDetallesContables,
					frmTotalContable,
					{
					style:'position:absolute;left:380px;top:750px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 text:'Volver Arriba',
									 id:'btnvolver',
									 iconCls:'menuatras',
									 listeners: {
													'click': function ()
													{
														alert("AQUI AUTOMATICAMENTE DEBE SUBIR AL INICIO");	
													}
												}
								}]
						}]
					}]  
	});
//----------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                            	INICIO DEL FORMULARIO ORDEN DE PAGO DIRECTA
//**********************************************************************************************************************************
	//creando store para la modadlidad
	var modalidad = [
					['Pago a Proveedores','PP'],
					['Pago Organismo Adscritos','PO'], 
					['Fondo en Avance/Fondo en Anticipo','FA']
					]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stmodalidad = new Ext.data.SimpleStore({
	//fin creando store para el combo modalidad
		fields : ['etiqueta','valor'],
		data : modalidad
	});

	//creando objeto combo modalidad
	var cmbmodalidad = new Ext.form.ComboBox({
		store : stmodalidad,
		fieldLabel : 'Modalidad',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'modalidad',		//ID INCORRECTO
		width : 220,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//creando store para la tipo concepto
	var tipo_concepto = [
                  		]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var sttipoconcepto = new Ext.data.SimpleStore({
	//fin creando store para el combo tipo concepto
		fields : ['etiqueta','valor'],
		data : tipo_concepto
	});

	//creando objeto combo tipo concepto
	var cmbtipoconcepto = new Ext.form.ComboBox({
		store : sttipoconcepto,
		fieldLabel : 'Tipo Concepto',
		labelSeparator : '',
		editable : false,
		emptyText:'Ninguno',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'conpagdir',
		width : 220,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creando el campo de unidad administradora 
	var unidad_admin = Ext.data.Record.create([
						{name: 'codunad'},		//ID INCORRECTO
						{name: 'nomunad'},		//ID INCORRECTO
						{name: 'unicen'},		//ID INCORRECTO
						{name: 'respon'}		//ID INCORRECTO
				]);
	
	var dsunidad_admin = new Ext.data.Store({
				  	reader: new Ext.data.JsonReader({
				  	root: 'raiz',             
				  	id: "id"},unidad_admin)
	  			});
						
	var cmunidad_admin = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 30, sortable: true,   dataIndex: 'codban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'nomban'},
          				{header: "<H1 align='center'>Unidad Central</H1>", width: 40, sortable: true,   dataIndex: 'unicen'},
          				{header: "<H1 align='center'>Responsable</H1>", width: 40, sortable: true,   dataIndex: 'respon'}
				]);
	//fin creando datastore y columnmodel para el catalogo de unidades administradoras 
	
	//componente campocatalogo para el campo banco
	cmbunidad_admin = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Unidades Administradoras</H1>",
		id: 'catalogounidad_admin',
		anchoformbus: 450,
		altoformbus:100,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		datosgridcat: dsunidad_admin,
		colmodelocat: cmunidad_admin,
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_pagodirecto.php',
		parametros: "ObjSon={'operacion': 'catalogo_unidad_admin'}",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'codiunad',valor:'codunad'},
				   {etiqueta:'Nombre',id:'nombunad',valor:'nomunad'}],
		posicion:'position:absolute;left:5px;top:59px',
		tittxt:'Unidad Administradora',
		idtxt:'codunad',
		campovalue:'codunad',
		anchoetiquetatext:130,
		anchotext:150,
		anchocoltext:0.45,
		idlabel:'nomunad',
		labelvalue:'nomunad',
		anchocoletiqueta:0.55,
		anchoetiqueta:300,
		tipbus:'L',
		binding:'C',
		anchofieldset: 667,
		hiddenvalue:'',
		defaultvalue:'',
		allowblank:true
	});
	//fin componente para el campo unidad administradora
//----------------------------------------------------------------------------------------------------------------------------------	
	//Creando el campo de proyecto 
	var proyecto = Ext.data.Record.create([
						{name: 'codban'},		//ID INCORRECTO
						{name: 'nomban'},		//ID INCORRECTO
						{name: 'tipo'},			//ID INCORRECTO
						{name: 'uniadm'}		//ID INCORRECTO
				]);
	
	var dsproyecto = new Ext.data.Store({
				  	reader: new Ext.data.JsonReader({
				  	root: 'raiz',             
				  	id: "id"},proyecto)
	  			});
						
	var cmproyecto = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 30, sortable: true,   dataIndex: 'codban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'nomban'},
          				{header: "<H1 align='center'>Tipo</H1>", width: 20, sortable: true,   dataIndex: 'tipo'},
          				{header: "<H1 align='center'>Unidad Administrativa</H1>", width: 55, sortable: true,   dataIndex: 'uniadm'}
				]);
	//fin creando datastore y columnmodel para el catalogo de sector 
	
	//componente campocatalogo para el campo proyecto
	cmbproyecto = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo SECTOR -> (ESTRUCTURA DE 5 NIVELES)</H1>",
		id: 'catalogoproyecto',
		anchoformbus: 450,
		altoformbus:130,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		datosgridcat: dsproyecto,
		colmodelocat: cmproyecto,
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_pagodirecto.php',
		parametros: "ObjSon={'operacion': 'catalogo_proyecto'}",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'codiban',valor:'codbanc'},
				   {etiqueta:'Nombre',id:'nombban',valor:'nombanc'}],
		posicion:'position:absolute;left:5px;top:86px',
		tittxt:'Proyecto',
		idtxt:'codbanc',
		campovalue:'codbanc',
		anchoetiquetatext:130,
		anchotext:150,
		anchocoltext:0.45,
		idlabel:'nombanc',
		labelvalue:'nombanc',
		anchocoletiqueta:0.55,
		anchoetiqueta:300,
		tipbus:'P',
		binding:'C',
		anchofieldset: 667,
		hiddenvalue:'',
		defaultvalue:'',
		allowblank:true,
		//validarMostrar:1,
		//fnValidarMostrar: validarUnidadAdmin,
		//msjValidarMostrar: 'Seleccione una Unidad Administrativa'

});
	//fin componente para el campo proyecto
//----------------------------------------------------------------------------------------------------------------------------------	
	//Creando el campo de banco 
	var bancorig = Ext.data.Record.create([
						{name: 'codbanori'},		//ID INCORRECTO
						{name: 'nombanori'},		//ID INCORRECTO
						{name: 'ctaban'},
						{name: 'dencta'}
				]);
	
	var dsbancorig = new Ext.data.Store({
				  	reader: new Ext.data.JsonReader({
				  	root: 'raiz',             
				  	id: "id"},bancorig)
	  			});
						
	var cmbancorig = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 30, sortable: true,   dataIndex: 'codbanori'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'nombanori'},
          				{header: "<H1 align='center'>Cuenta</H1>", width: 30, sortable: true,   dataIndex: 'ctaban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'dencta'}
				]);
	//fin creando datastore y columnmodel para el catalogo de bancos 
	
	//componente campocatalogo para el campo banco
	cmbbancorig = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Bancos</H1>",
		id: 'catalogobanco',
		anchoformbus: 450,
		altoformbus:130,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		datosgridcat: dsbancorig,
		colmodelocat: cmbancorig,
//		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_conciliacion.php',
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_pagodirecto.php',
		parametros: "ObjSon={'operacion': 'catalogo_banco'}",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'codibanori',valor:'codbanori'},
				   {etiqueta:'Nombre',id:'nombbanori',valor:'nombanori'}],
		posicion:'position:absolute;left:5px;top:113px',
		tittxt:'Banco Origen',
		idtxt:'codbanori',
		campovalue:'codbanori',
		anchoetiquetatext:130,
		anchotext:150,
		anchocoltext:0.45,
		idlabel:'nombanori',
		labelvalue:'nombanori',
		anchocoletiqueta:0.55,
		anchoetiqueta:300,
		tipbus:'P',
		binding:'C',
		anchofieldset: 667,
		hiddenvalue:'',
		defaultvalue:'',
		allowblank:true
});
	//fin componente para el campo banco
//----------------------------------------------------------------------------------------------------------------------------------	
//Creacion del formulario orden pago directa
	var Xpos = ((screen.width/2)-(475));
	frmOrdenPagoDirecto = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 970,
		height: 500,
		title: "<H1 align='center'>Orden de Pago Directa</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
		items: [{
				xtype:"fieldset", 
				style: 'position:absolute;left:10px;top:10px',
				border:true,
				width: 920,
				cls :'fondo',
				height: 360,	
				items: [{
						style:'position:absolute;left:15px;top:15px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items: [cmbmodalidad]
							}]
						},
						{
						style:'position:absolute;left:481px;top:15px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [{
										xtype:"checkbox",
										fieldLabel:'Servicio Exterior',
										labelSeparator:'',
										id: 'serext', 		// FALTA ID CORRECTO
										inputValue:1,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'0',
										allowBlank:false,
									}]
							}]
						},
						{
						style:'position:absolute;left:15px;top:42px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Documento',
										name:'documento',
										id:'doccheq',		//ID INCORRECTO
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										disabled:true,
										autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
										}]
								}]
						},
						{
						style:'position:absolute;left:660px;top:42px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:90,
								items: [{
										xtype:"datefield",
										labelSeparator:'',
										fieldLabel:'Fecha',
										name:'fechamov',
										id:'fecmov',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'1900-01-01',
										allowBlank:true,
										autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
									}]
								}]
						},			
						cmbunidad_admin.fieldsetCatalogo,
						cmbproyecto.fieldsetCatalogo,
						cmbbancorig.fieldsetCatalogo,
						{
						style:'position:absolute;left:660px;top:123px',
						layout:"form",
						border:false,
						labelWidth:90,
						items: [{
								xtype:"textfield",
								labelSeparator:'',
								fieldLabel:'Cuenta Origen',
								name:'ctaorigen',
								id:'ctaori', 		//FALTA ID CORRECTO
								width:150,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								allowBlank:true,
								disabled:true,
								autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
							}]
						},
						{
						style:'position:absolute;left:15px;top:150px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items:[{
										xtype:"radiogroup",
										labelSeparator:'',
										fieldLabel:'Tipo Destino',
										columns: [100, 100, 100],
										id:'tipo_destino',
										binding:true,
										items: [{
												boxLabel: "Proveedor", 
												name: "rbstipodes", 
												inputValue: 'P', 
												listeners:{	
													'check': function (checkbox, checked) 
													{
														if(checked)
														{
															CatalogoProveedores();																			
														}
													}
													}
												},
												{
												boxLabel: "Beneficiario", 
												name: "rbstipodes", 
												inputValue: 'B',
												listeners:{	
													'check': function (checkbox, checked) 
													{
														if(checked)
														{
															CatalogoBeneficiarios();
														}
													}
												}
												},
												{ 
												boxLabel: "Ninguno", 
												name: "rbstipodes", 
												inputValue: 'N',
												listeners:{	
													'check': function (checkbox, checked) 
													{
														if(checked)
														{
															Ext.Msg.show({
																title:'Mensaje',
																msg:'Debe seleccionar un Proveedor / Beneficiario',
																buttons: Ext.Msg.OK,
																icon: Ext.MessageBox.INFO
															});
														}
													}
												}
												}]
										}]
								}]
						},
						{
						style:'position:absolute;left:405px;top:150px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:40,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										name:'tipodestino',
										id:'tipodestino',		//ID INCORRECTO
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
									}]
								}]
						},
						{
						style:'position:absolute;left:15px;top:177px',
						layout:"form",
						border:false,
						labelWidth:130,
						items: [{
								xtype:"textfield",
								labelSeparator:'',
								fieldLabel:'Banco',
								name:'banco',
								id:'ban', 		//FALTA ID CORRECTO
								width:150,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								allowBlank:true,
								disabled:true,
								autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
							}]
						},
						{
						style:'position:absolute;left:15px;top:204px',
						layout:"form",
						border:false,
						labelWidth:130,
						items: [{
								xtype:"textfield",
								labelSeparator:'',
								fieldLabel:'Cuenta',
								name:'cuenta',
								id:'cta', 		//FALTA ID CORRECTO
								width:150,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								allowBlank:true,
								disabled:true,
								autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
								}]
						},
						{
						style:'position:absolute;left:660px;top:204px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:90,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Contable',
										name:'contable',
										id:'conmov',  //FALTA ID CORRECTO
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:false,
										disabled:true
										}]
								}]
						},
						{
						style:'position:absolute;left:15px;top:231px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Operaci&#243;n',
										name:'operacion',
										id:'codope',
										emptyText:'OP',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										disabled:true
									}]
								}]
						},
						{
						style:'position:absolute;left:375px;top:231px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:70,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Afectaci&#243;n',
										name:'afectacion',
										id:'codafe',			//ID INCORRECTO
										emptyText:'CCP',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										disabled:true
									}]
							}]
						},
						{
						style:'position:absolute;left:610px;top:236px',
						layout:"column",
						border:false,
						items: [{
								xtype:'label',
								style:'font-weight:bold;border:none',
								text:'Compromete Causa y Paga',
								id:'lblccp',
								width:200		
							}]
						},
						{
						style:'position:absolute;left:15px;top:258px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items: [cmbtipoconcepto]
							}]
						},
						{
						style:'position:absolute;left:481px;top:258px',			
						layout:'column',
						items: [{
								layout:"form",
								border:false,
								items: [{
										xtype:"checkbox",
										fieldLabel:'No Contabilizable',
										labelSeparator:'',
										id: 'nocont', 		// FALTA ID CORRECTO
										inputValue:1,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'0',
										allowBlank:false,
									}]
							}]
						},
						{
						style:'position:absolute;left:15px;top:285px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Concepto',
										name:'concepto',
										id:'codconmov',
										width:754,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true
									}]
								}]
						},
						{	
						style:'position:absolute;left:15px;top:312px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Monto',
										name:'montomov',
										id:'monto',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789');"}
									}]
								}]
						},
						{
						style:'position:absolute;left:395px;top:312px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:50,
								items: [{  
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'M.O.R.', //CHEQUEAR! SE DEBE LLENAR SOLO COLOCANDO EL MISMO MONTO CON OPCION A MODIFICARLO A UN VALOR < AL MONTO SIEMPRE
										name:'monobre',
										id:'monobjret',  //FALTA ID CORRECTO
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:false
									}]
							}]
						},
						{
						style:'position:absolute;left:660px;top:312px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:90,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Monto Retenido', //CHEQUEAR! ESTE VALOR TAMBIEN LO DEBE MOSTRAR SOLO, VIENE DE UN CALCULO (MONTO_RETENIDO=MONTO-MOR) "CREO QUE ES ASI"
										name:'monret',
										id:'monret',  //FALTA ID CORRECTO
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:false,
										disabled:true
									}]
							}]
						}]
				},frmDocumentoRespaldo,frmAutorizadoCobro]
		});		
	irNuevo();
});
//----------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
//funcion para validar si el no. orden pago ministerio fue seleccionada o tipeada
	function validarOrdenpagoMin(){
		var unidadOk = true;
		if(Ext.getCmp('numordpagmin').getValue()==''){
			unidadOk = false;
		}
		
		return unidadOk;
	}
//---------------------------------------------------------------------------------------------------------------------------------
//funcion para validar si dentro del catalogo de unidad administrativa se ha seleccionado alguna unidad
	function validarUnidadAdmin(){
		var unidadOk = true;
		if(Ext.getCmp('codunad').getValue()==''){
			unidadOk = false;
		}
		
		return unidadOk;
	}
//----------------------------------------------------------------------------------------------------------------------------------
//funcion para validar si el no. carta orden fue tipeado
	function validarCartaOrden(){
		var unidadOk = true;
		if(Ext.getCmp('numcarord').getValue()==''){
			unidadOk = false;
		}
		
		return unidadOk;
	}
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoFteFinanciamiento()
{	
	//Creando el campo de fuentes de financiamiento 
	var fuentefinan = Ext.data.Record.create([
						{name: 'codfuefin'},
						{name: 'nompb'} //ESTA VARIABLE NO ES CORRECTA (DEBE MOSTRAR ORDINARIO O EXTRAORDINARIO)
				]);
	
	var dsfuentefinan = new Ext.data.Store({
					  reader: new Ext.data.JsonReader({
					  root: 'raiz',             
					  id: "id"},fuentefinan)
	  			});
						
	var cmfuentefinan = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'codfuefin'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'nompb'}
				]);
	//fin creando datastore y columnmodel para el catalogo de fuentes de financiamiento
	
	//componente campocatalogo para el campo fuentes de financiamiento
	gridBuscarFteFina = new Ext.grid.GridPanel({
			width:555,
			height:400,
			frame:true,
			style: 'position:absolute;left:15px;top:5px',
			autoScroll:true,
			border:true,
			ds: dsfuentefinan,
			cm: cmfuentefinan,
			stripeRows: true,
			viewConfig: {forceFit:true}
	});
		 
	var frmBuscarFteFina= new Ext.FormPanel({
		width: 600,
		height: 470,
		title: '',
		style: 'position:absolute;left:7px;top:10px',
		frame: true,
		autoScroll:false,
		items: [{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:400px;top:412px', 
				border:false,
				items:[{
						buttons: [{
									text:'Aceptar',  
									handler: function(){
											}
								},
								{
									text:'Salir',
									handler:function(){
									ventanaCatalogoFteFinanciamiento.close();
									}
							}]
					}]
				},gridBuscarFteFina]
	});
	    
	var ventanaCatalogoFteFinanciamiento = new Ext.Window({
		width:614,
		height:510,
		border:false,
		modal: true,
		closable:false,
		frame:true,
		title:"<H1 align='center'>Cat&#225;logo de Fuente de Financiamiento</H1>",
		items: [frmBuscarFteFina],
	});
	ventanaCatalogoFteFinanciamiento.show();
}
//FIN DEL FORMULARIO CATALOGO FUENTE DE FINANCIAMIENTO//
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoProveedores()
{
	//Creando el campo de buscar proveedores
	var reBuscarProv = Ext.data.Record.create([
	          {name: 'codigoprov'}, 	//FALTA ID
	          {name: 'nombreprov'},		//FALTA ID
	          {name: 'rifprov'}			//FALTA ID
	]);
	                                        	
	var dsBuscarProv =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscarProv)
	});
	                                						
	var cmBuscarProv = new Ext.grid.ColumnModel([ 
	           new Ext.grid.CheckboxSelectionModel(),
	           {header: "<H1 align='center'>C&#243;digo</H1>", width: 40, sortable: true, dataIndex: 'codigoprov'},
	           {header: "<H1 align='center'>Nombre del Proovedor</H1>", width: 80, sortable: true, dataIndex: 'nombreprov'},
	           {header: "<H1 align='center'>RIF</H1>", width: 50, sortable: true, dataIndex: 'rifprov'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar proveedores

	 gridBuscarProveedor = new Ext.grid.GridPanel({
	 		width:555,
	 		height:220,
			frame:true,
			style: 'position:absolute;left:15px;top:150px',
			autoScroll:true,
			border:true,
			ds: dsBuscarProv,
    		cm: cmBuscarProv,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario del catalogo de proveedores
	var frmBuscarProveedor = new Ext.FormPanel({
			width: 600,
			height: 440,
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:false,
			items: [{
					xtype:"fieldset", 
					title:'',
					style:'position:absolute;left:15px;top:15px',
					border:true,
					width:555,
					height:113,
					cls:'fondo',
					items:[{
							style:'position:absolute;left:15px;top:15px',
							layout:"column",
							defaults:{border: false},
							items: [{
									layout:"form",
									border:false,
									labelWidth:60,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'C&#243;digo',
											name:'codigoprov',
											id:'catcodprov',		//ID INCORRECTO									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
										}]
									}]
							},
							{
							style:'position:absolute;left:15px;top:45px',
							layout:"column",
							defaults:{border: false},
							items: [{
									layout:"form",
									border:false,
									labelWidth:60,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Nombre',
											name:'nombreprov',
											id:'catnomprov',		//ID INCORRECTO									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
								}]
							},
							{
							style:'position:absolute;left:15px;top:75px',
							layout:"column",
							defaults:{border: false},
							items: [{
									layout:"form",
									border:false,
									labelWidth:60,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'RIF',
											name:'rif',
											id:'rif',		//ID INCORRECTO									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
									}]
							},
							{
							style: 'position:absolute;left:453px;top:75px',
							layout:"column",
							defaults: {border: false},
							border:false,
							items:[{
									layout:"form",
									border:false,
									items:[{					
											xtype: 'button',
											labelSeparator :'',
											fieldLabel: '',
											id: 'btnBuscarProv',
											text: 'Buscar',
											width: 300,
											height: 300,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											iconCls: 'menubuscar',
											handler: function(){
												obtenerMensaje('procesar','','Buscando Datos');
												
												var JSONObject = {
														'operacion' : 'buscar_beneficiarios',
																}
												
												var ObjSon = JSON.stringify(JSONObject);
												var parametros = 'ObjSon='+ObjSon; 
												
												Ext.Ajax.request({
													url : '../../controlador/scb/sigesp_ctr_scb_pagos.php',
													params : parametros,
													method: 'POST',
													success: function ( resultado, request)
													{
														Ext.Msg.hide();
														var datos = resultado.responseText;
														
														var objetoMovbco = eval('(' + datos + ')');
														
														if(objetoMovbco!='')
														{
															if(objetoMovbco!='0'){
								   								if(objetoMovbco.raiz == null || objetoMovbco.raiz ==''){
								   									Ext.MessageBox.show({
													 					title:'Advertencia',
													 					msg:'No existen datos para mostrar',
													 					buttons: Ext.Msg.OK,
													 					icon: Ext.MessageBox.WARNING
													 				});
								   									gridBuscarProveedor.store.removeAll();
																}
																else{
																	dsBuscarProv.loadData(objetoMovbco);
																}
								   							}
														}
													}	
												});
											}
										}]
									}]
							}]
					},gridBuscarProveedor,
					{
					layout:"column",
					defaults:{border: false},
					style:'position:absolute;left:405px;top:380px', 
					border:false,
					items:[{
							buttons: [{
								text:'Aceptar',  
								handler: function(){
											}
								},
								{
								text:'Salir',
								handler:function(){
									ventanaCatalogoProveedor.close();
									}
								}]
							}]
					}]  
	  });
//----------------------------------------------------------------------------------------------------------------------------------	
	
	var ventanaCatalogoProveedor = new Ext.Window({
    		title: "<H1 align='center'>Cat&#225;logo de Proveedores</H1>",
            width:614,
            height:468,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmBuscarProveedor]
	
	});
	
	ventanaCatalogoProveedor.show();
}
//FIN DEL FORMULARIO CATALOGO PROVEEDORES//
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoBeneficiarios()
{
	//Creando el campo de buscar beneficiarios
	var reBuscarBene = Ext.data.Record.create([
	          {name: 'cedulaben'}, 		//FALTA ID
	          {name: 'nombreben'}		//FALTA ID
	]);
	                                        	
	var dsBuscarBene =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscarBene)
	});
	                                						
	var cmBuscarBene = new Ext.grid.ColumnModel([ 
	           new Ext.grid.CheckboxSelectionModel(),
	           {header: "<H1 align='center'>C&#233;dula</H1>", width: 40, sortable: true, dataIndex: 'cedulaben'},
	           {header: "<H1 align='center'>Nombre del Beneficiario</H1>", width: 80, sortable: true, dataIndex: 'nombreben'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar beneficiarios

	 gridBuscarBeneficiario = new Ext.grid.GridPanel({
	 		width:555,
	 		height:250,
			frame:true,
			style: 'position:absolute;left:15px;top:120px',
			autoScroll:true,
			border:true,
			ds: dsBuscarBene,
    		cm: cmBuscarBene,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario del catalogo de beneficiarios
	var frmBuscarBeneficiario = new Ext.FormPanel({
			width: 600,
			height: 440,
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:false,
			items: [{
					xtype:"fieldset", 
					title:'',
					style:'position:absolute;left:15px;top:15px',
					border:true,
					width:555,
					height:83,
					cls:'fondo',
					items:[{
							style:'position:absolute;left:15px;top:15px',
							layout:"column",
							defaults:{border: false},
							items: [{
									layout:"form",
									border:false,
									labelWidth:60,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'C&#233;dula',
											name:'cedulabene',
											id:'catcedprov',		//ID INCORRECTO									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
									}]
		 					},
							{
							style:'position:absolute;left:15px;top:45px',
							layout:"column",
							defaults:{border: false},
							items: [{
									layout:"form",
									border:false,
									labelWidth:60,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Nombre',
											name:'nombrebene',
											id:'catnombene',		//ID INCORRECTO									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
									}]
		 					},
							{
							style: 'position:absolute;left:453px;top:45px',
							layout:"column",
							defaults: {border: false},
							border:false,
							items:[{
									layout:"form",
									border:false,
									items:[{					
											xtype: 'button',
											labelSeparator :'',
											fieldLabel: '',
											id: 'btnBuscarBene',		//ID INCORRECTO
											text: 'Buscar',
											width: 300,
											height: 300,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											iconCls: 'menubuscar',
											handler: function(){
												obtenerMensaje('procesar','','Buscando Datos');
												
												var JSONObject = {
														'operacion' : 'buscar_beneficiarios',
														}
																
												var ObjSon = JSON.stringify(JSONObject);
												var parametros = 'ObjSon='+ObjSon; 
												Ext.Ajax.request({
													url : '../../controlador/scb/sigesp_ctr_scb_pagos.php',
													params : parametros,
													method: 'POST',
													success: function ( resultado, request)
													{
														Ext.Msg.hide();
														var datos = resultado.responseText;
														var objetoMovbco = eval('(' + datos + ')');
														if(objetoMovbco!='')
														{
															if(objetoMovbco!='0'){
								   								if(objetoMovbco.raiz == null || objetoMovbco.raiz ==''){
								   									Ext.MessageBox.show({
													 					title:'Advertencia',
													 					msg:'No existen datos para mostrar',
													 					buttons: Ext.Msg.OK,
													 					icon: Ext.MessageBox.WARNING
													 				});
								   									gridBuscarBeneficiario.store.removeAll();
																}
																else{
																	dsBuscarBene.loadData(objetoMovbco);
																}
								   							}
														}
													}	
												});
											}
											}]
									}]
							}]   
					},gridBuscarBeneficiario,
					{
					layout:"column",
					defaults:{border: false},
					style:'position:absolute;left:405px;top:380px', 
					border:false,
					items:[{
							buttons: [{
								text:'Aceptar',  
								handler: function(){
													}
								},
								{
								text:'Salir',
								handler:function(){
									ventanaCatalogoBeneficiario.close();
								}
							}]
						}]
					}]  
	  	});
//----------------------------------------------------------------------------------------------------------------------------------	
	
	var ventanaCatalogoBeneficiario = new Ext.Window({
    		title: "<H1 align='center'>Cat&#225;logo de Beneficiarios</H1>",
            width:614,
            height:468,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmBuscarBeneficiario]
	
	});
	
	ventanaCatalogoBeneficiario.show();
}
//FIN DEL FORMULARIO CATALOGO BENEFICIARIOS//
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoCtaPresupuestaria()
{
	//Creando el campo de buscar no. orden pago ministerio
	var reBuscar = Ext.data.Record.create([
	          {name: 'presp'}, 		//FALTA ID
	          {name: 'proye'},		//FALTA ID
	          {name: 'acces'},		//FALTA ID
			  {name: 'otros'},		//FALTA ID
			  {name: 'activ'},		//FALTA ID
			  {name: 'uniej'},		//FALTA ID
			  {name: 'denom'},		//FALTA ID
			  {name: 'conta'},		//FALTA ID
			  {name: 'dispo'}		//FALTA ID
	]);
	                                        	
	var dsBuscar =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscar)
	});
	                                						
	var cmBuscar = new Ext.grid.ColumnModel([ 
	           {header: "<H1 align='center'>Presupuestaria</H1>", width: 76, sortable: true, dataIndex: 'presp'},
	           {header: "<H1 align='center'>Proyecto</H1>", width: 55, sortable: true, dataIndex: 'proye'},
	           {header: "<H1 align='center'>Acciones Espec&#237;ficas</H1>", width: 95, sortable: true, dataIndex: 'acces'},
			   {header: "<H1 align='center'>Otros</H1>", width: 39, sortable: true, dataIndex: 'otros'},
			   {header: "<H1 align='center'>Actividad</H1>", width: 55, sortable: true, dataIndex: 'activ'},
			   {header: "<H1 align='center'>Unidad Ejecutora</H1>", width: 80, sortable: true, dataIndex: 'uniej'},
			   {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 72, sortable: true, dataIndex: 'denom'},
			   {header: "<H1 align='center'>Contable</H1>", width: 53, sortable: true, dataIndex: 'conta'},
			   {header: "<H1 align='center'>Disponible</H1>", width: 60, sortable: true, dataIndex: 'dispo'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar no. orden pago ministerio

	 gridBuscarCtaPresup = new Ext.grid.GridPanel({
	 		width:925,
	 		height:190,
			frame:true,
			style: 'position:absolute;left:5px;top:310px',
			autoScroll:true,
			border:true,
			ds: dsBuscar,
    		cm: cmBuscar,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario del catalogo de no. orden de pago ministerio
	var frmBuscarCtaPresup = new Ext.FormPanel({
			width: 950,
			height: 560,
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:false,
			items: [{
					xtype:"fieldset", 
					title:'',
					cls:'fondo',
					style: 'position:absolute;left:5px;top:15px',
					border:true,
					width: 925,
					height: 270,
					items:[{
							style: 'position:absolute;left:15px;top:15px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 200,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Proyecto y/o Acciones Centralizadas',
											name:'proyacccen',
											id:'proyacccen',									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											disabled:true,
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
								}]
		 					},
							{
							style: 'position:absolute;left:15px;top:45px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 200,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Acciones Espec&#237;ficas',
											name:'accesp',
											id:'accesp',									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											disabled:true,
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
									}]
		 					},
							{
							style: 'position:absolute;left:15px;top:75px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 200,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Otros',
											name:'otros',
											id:'otros',									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											disabled:true,
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
									}]
		 					},	
							{
							style: 'position:absolute;left:15px;top:105px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 200,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Actividad',
											name:'actividad',
											id:'actividad',									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											disabled:true,
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
									}]
		 					},
							{
							style: 'position:absolute;left:15px;top:135px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 200,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Unidad Ejecutora',
											name:'unieje',
											id:'unieje',									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											disabled:true,
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
									}]
		 					},	
							{
							style: 'position:absolute;left:15px;top:165px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 200,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'C&#243;digo',
											name:'codigopresu',
											id:'codigopresu',									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
									}]
		 					},	
							{
							style: 'position:absolute;left:15px;top:195px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 200,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Denominaci&#243;n',
											name:'denominacion',
											id:'denominacion',									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
									}]
		 					},
							{
							style: 'position:absolute;left:15px;top:225px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 200,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Cuenta Contable',
											name:'ctacontable',
											id:'ctacontable',									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
									}]
		 					},							
							{
							layout:"column",
							defaults: {border: false},
							style: 'position:absolute;left:830px;top:225px',
							border:false,
							items:[{
									layout:"form",
									border:false,
									items:[{					
											xtype: 'button',
											labelSeparator :'',
											fieldLabel: '',
											id: 'btnBuscarOPM',
											text: 'Buscar',
											width: 300,
											height: 300,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											iconCls: 'menubuscar',
											handler: function(){
												obtenerMensaje('procesar','','Buscando Datos');
												
												//buscar a solicitudes de ejecucion presupuestaria
												var proyacccen  = Ext.getCmp('proyacccen').getValue();
												var accesp  = Ext.getCmp('accesp').getValue();
												var otros  = Ext.getCmp('otros').getValue();
												var actividad  = Ext.getCmp('actividad').getValue();
												var unieje  = Ext.getCmp('unieje').getValue();
												var codigopresu  = Ext.getCmp('codigopresu').getValue();
												var denominacion  = Ext.getCmp('denominacion').getValue();
												var ctacontable  = Ext.getCmp('ctacontable').getValue();
												
												var JSONObject = {
													'operacion' : 'buscar_servicio',
														'proyacccen'    : proyacccen,
														'accesp' : accesp,
														'otros'  : otros,
														'actividad' : actividad,
														'unieje'   	: unieje,
														'codigopresu' : codigopresu,
														'denominacion' : denominacion,
														'ctacontable' : ctacontable
														
																	}
					
												var ObjSon = JSON.stringify(JSONObject);
												var parametros = 'ObjSon='+ObjSon; 
												Ext.Ajax.request({
													url : '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
													params : parametros,
													method: 'POST',
													success: function ( resultado, request)
													{
														Ext.Msg.hide();
														var datos = resultado.responseText;
														var objetoMovbco = eval('(' + datos + ')');
														if(objetoMovbco!='')
														{
															
															if(objetoMovbco!='0'){
																 if(objetoMovbco.raiz == null || objetoMovbco.raiz ==''){
																	 Ext.MessageBox.show({
																		 title:'Advertencia',
																		 msg:'No existen datos para mostrar',
																		 buttons: Ext.Msg.OK,
																		 icon: Ext.MessageBox.WARNING
																	 });
																	 gridBuscarNumOrdPagMin.store.removeAll();
																 }
																 else{
																	 gridBuscarNumOrdPagMin.store.loadData(objetoMovbco);
																 }
															 }
															//gridBuscarNumOrdPagMin.store.loadData(objetoMovbco);
														}
													}	
												});
											}
										}]
									}]
							}]
					},gridBuscarCtaPresup,
					{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:765px;top:507px', 
					border:false,
					items:[{
							buttons: [{
							text:'Aceptar',  
							handler: function(){
												}
									},
							{
							text:'Salir',
							handler:function(){
										ventanaCatalogoCtaPresup.close();
							}
							}]
						}]
					}]  
	  	});
//----------------------------------------------------------------------------------------------------------------------------------	
	
	var ventanaCatalogoCtaPresup = new Ext.Window({
    		title: "<H1 align='center'>Cat&#225;logo de Cuentas Presupuestarias de Gasto</H1>",
            width:964,
            height:588,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmBuscarCtaPresup]
	
	});
	
	ventanaCatalogoCtaPresup.show();
}
//FIN DEL FORMULARIO CATALOGO CUENTAS PRESUPUESTARIAS//
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoCtaContable()
{
	//Creando el campo de buscar no. orden pago ministerio
	var reBuscar = Ext.data.Record.create([
	          {name: 'ctacont'}, 		//FALTA ID
			  {name: 'denom'}			//FALTA ID
	]);
	                                        	
	var dsBuscar =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscar)
	});
	                                						
	var cmBuscar = new Ext.grid.ColumnModel([ 
	           {header: "<H1 align='center'>Cuenta</H1>", width: 60, sortable: true, dataIndex: 'ctacont'},
			   {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 100, sortable: true, dataIndex: 'denom'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar no. orden pago ministerio

	 gridBuscarCtaContable = new Ext.grid.GridPanel({
	 		width:750,
	 		height:200,
			frame:true,
			style: 'position:absolute;left:15px;top:130px',
			autoScroll:true,
			border:true,
			ds: dsBuscar,
    		cm: cmBuscar,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario del catalogo de no. orden de pago ministerio
	var frmBuscarCtaContable = new Ext.FormPanel({
			width: 800,
			height: 400,
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:false,
			items: [{
					xtype:"fieldset", 
					title:'',
					cls:'fondo',
					style: 'position:absolute;left:15px;top:15px',
					border:true,
					width: 750,
					height: 90,
					items:[{
							style: 'position:absolute;left:15px;top:15px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 100,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'C&#243;digo',
											name:'codigopresu',
											id:'codigopresu',									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
									}]
		 					},	
							{
							style: 'position:absolute;left:15px;top:45px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 100,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Denominaci&#243;n',
											name:'denominacion',
											id:'denominacion',									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
								}]
		 					},
							{
							layout:"column",
							defaults: {border: false},
							style: 'position:absolute;left:650px;top:45px',
							border:false,
							items:[{
									layout:"form",
									border:false,
									items:[{					
											xtype: 'button',
											labelSeparator :'',
											fieldLabel: '',
											id: 'btnBuscarOPM',
											text: 'Buscar',
											width: 300,
											height: 300,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											iconCls: 'menubuscar',
											handler: function(){
												obtenerMensaje('procesar','','Buscando Datos');
												
												//buscar a solicitudes de ejecucion presupuestaria
												var codigopresu  = Ext.getCmp('codigopresu').getValue();
												var denominacion  = Ext.getCmp('denominacion').getValue();
																			
												var JSONObject = {
													'operacion' : 'buscar_servicio',
													'codigopresu'    : codigopresu,
													'denominacion' : denominacion
														}
					
												var ObjSon = JSON.stringify(JSONObject);
												var parametros = 'ObjSon='+ObjSon; 
												Ext.Ajax.request({
													url : '../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
													params : parametros,
													method: 'POST',
													success: function ( resultado, request)
													{
														
														Ext.Msg.hide();
														var datos = resultado.responseText;
														var objetoMovbco = eval('(' + datos + ')');
														if(objetoMovbco!='')
														{
															if(objetoMovbco!='0'){
																
																if(objetoMovbco.raiz == null || objetoMovbco.raiz ==''){
																	Ext.MessageBox.show({
																		title:'Advertencia',
																		msg:'No existen datos para mostrar',
																		buttons: Ext.Msg.OK,
																		icon: Ext.MessageBox.WARNING
													 				});
																	gridBuscarNumOrdPagMin.store.removeAll();
																}
																else{
																	gridBuscarNumOrdPagMin.store.loadData(objetoMovbco);
																}
															}
														}
													}
												});
											}
										}]
									}]
							}]
					},gridBuscarCtaContable,
					{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:600px;top:340px', 
					border:false,
					items:[{
							buttons: [{
							text:'Aceptar',  
							handler: function(){
												}
										},
							{
								text:'Salir',
								handler:function(){
								ventanaCatalogoCtaContable.close();
							}
							}]
						}]
					}]  
	  	});
//----------------------------------------------------------------------------------------------------------------------------------	
	
	var ventanaCatalogoCtaContable = new Ext.Window({
    		title: "<H1 align='center'>Cat&#225;logo de Cuentas Contables</H1>",
            width:814,
            height:428,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmBuscarCtaContable]
	
	});
	
	ventanaCatalogoCtaContable.show();
}
//FIN DEL FORMULARIO CATALOGO CUENTAS CONTABLES//
//----------------------------------------------------------------------------------------------------------------------------------
function AgregarPresupuesto()
{
	var fieldSetEstructura = new com.sigesp.vista.comFieldSetEstructuraPresupuesto({
	titform: 'Estructura Presupuestaria',
	style:'position:absolute;left:15px;top:15px',
	mostrarDenominacion:true,
	idtxt:'1'
	});
	//agregarListenersEstructura(fieldSetEstructura);

	//Creacion del formulario de agregar presupuesto
	var frmAgregarPresupuesto = new Ext.FormPanel({
			width: 770,
			height: 500,
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:false,
			items:[
					fieldSetEstructura.fieldSetEstPre,
					{
					xtype:"fieldset", 
					title:'',
					cls:'fondo',
					style: 'position:absolute;left:0px;top:220px',
					border:true,
					width: 750,
					height: 210,
					items:[{
							style:'position:absolute;left:110px;top:15px',
							layout:"column",
							border:false,
							items: [{
									layout:"form",
									border:false,
									labelWidth:100,
									items: [{
											xtype:"textfield",
											labelSeparator:'',
											fieldLabel:'Cuenta',
											name:'ctapresup',
											id:'ctapresup',
											width:185,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											allowBlank:true,
											autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
										}]
								}]
							},
							{
							style:'position:absolute;left:410px;top:15px',
							layout:"column",
							border:false,
							items: [{
									layout:"form",
									border:false,
									items: [{
											 xtype:"button",
											 id:'btnBuscarCP',
											 iconCls:'menubuscar',
											 handler:CatalogoCtaPresupuestaria 
										}]
									}]
							},
							{
							style:'position:absolute;left:110px;top:45px',
							layout:"column",
							defaults:{border: false},
							items: [{
									layout:"form",
									border:false,
									labelWidth:100,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Documento',
											name:'docgasto',
											id:'agrdocgasto',		//ID INCORRECTO									
											width: 185,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											disabled:true,
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
										}]
								}]
							},
							{
							style:'position:absolute;left:110px;top:75px',
							layout:"column",
							defaults:{border: false},
							items: [{
									layout:"form",
									border:false,
									labelWidth:100,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Descripci&#243;n',
											name:'desgasto',
											id:'catdesgasto',		//ID INCORRECTO									
											width: 185,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											disabled:true,
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
										}]
									}]
							},
							{
							style:'position:absolute;left:110px;top:105px',
							layout:"column",
							defaults:{border: false},
							items: [{
									layout:"form",
									border:false,
									labelWidth:100,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Procedencia',
											name:'progasto',
											id:'catprogasto',		//ID INCORRECTO									
											width: 185,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											disabled:true,
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
										}]
									}]
							},
							{
							style:'position:absolute;left:110px;top:135px',
							layout:"column",
							defaults:{border: false},
							items: [{
									layout:"form",
									border:false,
									labelWidth:100,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Operaci&#243;n',
											name:'opegasto',
											id:'catopegasto',		//ID INCORRECTO									
											width: 185,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											disabled:true,
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
										}]
								}]
							},
							{
							style:'position:absolute;left:110px;top:165px',
							layout:"column",
							defaults:{border: false},
							items: [{
									layout:"form",
									border:false,
									labelWidth:100,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Monto',
											name:'mongasto',
											id:'catmongasto',		//ID INCORRECTO									
											width: 185,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
										}]
								}]
							},
							{
							style:'position:absolute;left:410px;top:165px',
							layout:"column",
							border:false,
							items: [{
									layout:"form",
									border:false,
									items: [{
											 xtype:"button",
											 id:'btnaceptar',
											 iconCls:'bmenuaceptar',
											 handler: function(){
												  if(Ext.getCmp('ctapresup').getValue()=='')
												  {
													  Ext.Msg.show({
																	title:'Mensaje',
																	msg:'Debe completar todos los datos',
																	buttons: Ext.Msg.OK,
																	icon: Ext.MessageBox.INFO
																	});
												  }
												  else{
														alert("SE DEBE INGRESAR EL MONTO");
												}
											  }
											}]
									}]
							},
							{
							style:'position:absolute;left:445px;top:165px',
							layout:"column",
							border:false,
							items: [{
									layout:"form",
									border:false,
									items: [{
											 xtype:"button",
											 id:'btnaceptar',
											 iconCls:'menueliminar',
											 listeners: {
												'click': function ()
												{
													alert("AQUI SE DEBE CARGAR LA BORRAR EL MONTO INGRESADO");
												}
											}
										}]
									}]
							}]
					},
					{
					layout:"column",
					defaults:{border: false},
					style:'position:absolute;left:585px;top:440px', 
					border:false,
					items:[{
							buttons: [{
									text:'Aceptar',  
									handler: function(){
														}
									},
									{
										text:'Salir',
										handler:function(){
										ventanaAgregarPresupuesto.close();
									}
								}]
						}]
					}]  
	  	});
//----------------------------------------------------------------------------------------------------------------------------------	
	var ventanaAgregarPresupuesto = new Ext.Window({
    		title: "<H1 align='center'>Entrada de Comprobante de Gastos</H1>",
            width:784,
            height:528,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmAgregarPresupuesto]
	
	});
	ventanaAgregarPresupuesto.show();
}
//FIN DEL FORMULARIO AGREGAR PRESUPUESTO//
//----------------------------------------------------------------------------------------------------------------------------------
function AgregarContable()
{
	//creando store para la operacion
	var operacontable = 	[
                    	['Debe','01'],
						['Haber','02']
                  		]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stoperacontable = new Ext.data.SimpleStore({
		fields : ['etiqueta','valor'],
		data : operacontable
	});
	//fin creando store para el combo operacion

	//creando objeto combo operacion
	var cmboperacontable = new Ext.form.ComboBox({
		store : stoperacontable,
		fieldLabel : 'Operaci&#243;n',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'codopecont', // falta colocar el campo id correctamente
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario de agregar presupuesto
	var frmAgregarContable = new Ext.FormPanel({
			width: 770,
			height: 320,
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:false,
			items:[{
					xtype:"fieldset", 
					title:'',
					cls:'fondo',
					style: 'position:absolute;left:15px;top:15px',
					border:true,
					width: 720,
					height: 240,
					items:[{
							style:'position:absolute;left:15px;top:15px',
							layout:"column",
							defaults:{border: false},
							items: [{
									layout:"form",
									border:false,
									labelWidth:100,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Documento',
											name:'docingre',
											id:'agrdocingre',		//ID INCORRECTO									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											disabled:true,
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
										}]
									}]
							},
							{
							style:'position:absolute;left:15px;top:45px',
							layout:"column",
							defaults:{border: false},
							items: [{
									layout:"form",
									border:false,
									labelWidth:100,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Descripci&#243;n',
											name:'desingre',
											id:'catdesingre',		//ID INCORRECTO									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											disabled:true,
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
										}]
								}]
							},
							{
							style:'position:absolute;left:15px;top:75px',
							layout:"column",
							defaults:{border: false},
							items: [{
									layout:"form",
									border:false,
									labelWidth:100,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Procedencia',
											name:'proingre',
											id:'catproingre',		//ID INCORRECTO									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											disabled:true,
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
									}]
								}]
							},
							{
							style:'position:absolute;left:15px;top:105px',
							layout:"column",
							border:false,
							items: [{
									layout:"form",
									border:false,
									labelWidth:100,
									items: [{
											xtype:"textfield",
											labelSeparator:'',
											fieldLabel:'Cuenta Contable',
											name:'ctaingre',
											id:'ctaingre',
											width:150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											allowBlank:true,
											autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
										}]
								}]
							},
							{
							style:'position:absolute;left:280px;top:105px',
							layout:"column",
							border:false,
							items: [{
									layout:"form",
									border:false,
									items: [{
											 xtype:"button",
											 id:'btnBuscarCP',
											 iconCls:'menubuscar',
											 handler:CatalogoCtaContable
										}]
									}]
							},									
							{
							style:'position:absolute;left:15px;top:135px',
							layout:"column",
							border:false,
							items: [{
									layout:"form",
									border:false,
									labelWidth:100,
									items: [cmboperacontable]
								}]
							},
							{
							style:'position:absolute;left:15px;top:165px',
							layout:"column",
							defaults:{border: false},
							items: [{
									layout:"form",
									border:false,
									labelWidth:100,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'Monto',
											name:'moningre',
											id:'catmoningre',		//ID INCORRECTO									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
										}]
									}]
							},
							{
							style:'position:absolute;left:280px;top:165px',
							layout:"column",
							border:false,
							items: [{
									layout:"form",
									border:false,
									items: [{
											 xtype:"button",
											 id:'btnaceptar',
											 iconCls:'bmenuaceptar',
											 handler: function(){
												  if(Ext.getCmp('ctaingre').getValue()=='')
												  {
													  Ext.Msg.show({
																	title:'Mensaje',
																	msg:'Debe completar todos los datos',
																	buttons: Ext.Msg.OK,
																	icon: Ext.MessageBox.INFO
																	});
												  }
												  else{
														alert("SE DEBE INGRESAR EL MONTO");
												}
											}
										}]
								}]
							},
							{
							style:'position:absolute;left:315px;top:165px',
							layout:"column",
							border:false,
							items: [{
									layout:"form",
									border:false,
									items: [{
											 xtype:"button",
											 id:'btnaceptar',
											 iconCls:'menueliminar',
											 listeners: {
															'click': function ()
															{
																alert("AQUI SE DEBE CARGAR LA BORRAR EL MONTO INGRESADO");
															}
											 			}
										}]
								}]
							},
							{				
							style:'position:absolute;left:15px;top:195px',
							layout:"column",
							border:false,
							items: [{
									layout:"form",
									border:false,
									labelWidth:100,
									items: [{
											xtype:"textfield",
											labelSeparator:'',
											fieldLabel:'Fecha',
											name:'fechaactual',
											id:'fechaactual',			//ID INCORRECTO
											value: new Date().format('d-m-Y'),
											width:150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											allowBlank:true,
					 						autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
										}]
								}]
							}]
					},
					{
					layout:"column",
					defaults:{border: false},
					style:'position:absolute;left:570px;top:265px', 
					border:false,
					items:[{
							buttons: [{
									text:'Aceptar',  
									handler: function(){
												}
									},
									{
									text:'Salir',
									handler:function(){
									ventanaAgregarContable.close();
									}
							}]
						}]
					}]  
	  	});
//----------------------------------------------------------------------------------------------------------------------------------	
	var ventanaAgregarContable = new Ext.Window({
    		title: "<H1 align='center'>Entrada de Movimientos Contables</H1>",
            width:784,
            height:348,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmAgregarContable]
	
	});
	ventanaAgregarContable.show();
}
//FIN DEL FORMULARIO AGREGAR CONTABLE//
//----------------------------------------------------------------------------------------------------------------------------------
function irCancelar(){
	limpiarFormulario(frmOrdenPagoDirecto);
}

function irNuevo(){
	limpiarFormulario(frmOrdenPagoDirecto);
	//Ext.getCmp('codope').setValue('NC');
}

function irBuscar(){
	
}

function irGuardar(){
	var cadjson = '';
	if(Actualizar == null) {
		cadjson      = getItems(frmOrdenPagoDirecto,'incluir','N',null,null);
	} 
    else {
    	cadjson      = getItems(frmOrdenPagoDirecto,'actualizar','N',null,null);
    }	
	try {
		var objjson = Ext.util.JSON.decode(cadjson);
		if (typeof(objjson) == 'object') {
			var parametros = 'ObjSon=' + cadjson;
			Ext.Ajax.request({ 
				url : '../../controlador/rpc/sigesp_ctr_rpc_beneficiario.php',
				params : parametros,
				method: 'POST',
				success: function ( result, request){
					var codigo = result.responseText;
					if(String.trim(codigo) == '1'){
						Ext.Msg.show({
							title:'Mensaje',
							msg: exitoguardar,
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						    });
						limpiarFormulario(frmOrdenPagoDirecto);
						Actualizar=null;
					}
					else
					{
						Ext.Msg.show({
							title:'Mensaje',
							msg: errorguardar,
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.ERROR
						 });
					}
				}	
			});
		}
	}	
	catch(e){
			//alert('Verifique los datos, esta insertando caracteres invalidos '+e);
	}	
}

function irEliminar(){
	
	function respuesta(btn){
		if(btn=='yes'){
			var cadjson = getItems(frmOrdenPagoDirecto,'eliminar','N',null,null);
			try {
				var objjson = Ext.util.JSON.decode(cadjson);
				if (typeof(objjson) == 'object') {
					var parametros = 'ObjSon=' + cadjson;
					Ext.Ajax.request({
						url : '../../controlador/rpc/sigesp_ctr_rpc_beneficiario.php',
						params : parametros,
						method: 'POST',
						success: function ( result, request){
							var codigo = result.responseText;
							if(String.trim(codigo) == '1'){
								Ext.Msg.show({
									title:'Mensaje',
									msg: 'Registro eliminado con &#233;xito',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.INFO
								    });
								limpiarFormulario(frmOrdenPagoDirecto);
								Actualizar=null;
							}
							else{
								Ext.Msg.show({
									title:'Mensaje',
									msg: 'Error al tratar de eliminar el registro <br>',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.ERROR
								    });
							}							
						}	
					});
				}
			}
			catch(e){
				alert('error'+e);
			}
		}
	}	
	if(Actualizar){
		  Ext.MessageBox.confirm('Confirmar', '&#191;Desea eliminar este registro&#63;', respuesta);
	}
	else{
		Ext.Msg.show({
				title:'Mensaje',
				msg: 'El registro debe estar guardado para poder eliminarlo, verifique por favor',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
		}); 
	}
}

function irImprimir(){
	if(Ext.getCmp('orden').items.items[0].checked)
	{
		orden = Ext.getCmp('orden').items.items[0].inputValue;
	}
	else if (Ext.getCmp('orden').items.items[1].checked)
	{
		orden = Ext.getCmp('orden').items.items[1].inputValue;
	}
	else if(Ext.getCmp('orden').items.items[2].checked)	
	{
	  	orden = Ext.getCmp('orden').items.items[2].inputValue;
	}
	obtenerMensaje('procesar','','Buscando Datos');
	var JSONObject = {
		'operacion'    : 'buscarBeneReporte',
		'ced_benedesde' : Ext.getCmp('ced_benedesde').getValue(),
		'ced_benehasta' : Ext.getCmp('ced_benehasta').getValue(),
		'orden'         : orden
	}			
	var ObjSon = JSON.stringify(JSONObject);
	var parametros = 'ObjSon='+ObjSon; 
	Ext.Ajax.request({
		url : '../../controlador/rpc/sigesp_ctr_rpc_reporteBeneficiarios.php',
		params : parametros,
		method: 'POST',
		success: function ( resultado, request){
			Ext.Msg.hide();
			var datos = resultado.responseText;
		    if (datos!=''){		    	
		    	abrirVentana(datos);
		    }   
		    else
		    {
		    	Ext.MessageBox.alert('Mensaje', 'No existen datos para imprimir');  
		    }
		}	
	});
}