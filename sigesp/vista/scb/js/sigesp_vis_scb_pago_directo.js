///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 17-12-2012
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de pag directo
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmPagoDirecto = null;  //instancia del formulario de pago directo
var Actualizar = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_pago_directo.php'; //ruta del controlador
var rutapb ='../../controlador/scb/sigesp_ctr_scb_pagos.php'; //rutapb del controlador
var rutad ='../../controlador/scb/sigesp_ctr_scb_documentos.php'; //rutad del controlador
var rutae ='../../controlador/scb/sigesp_ctr_scb_emision_chq.php'; //rutae del controlador

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO TOTAL PRESUPUESTO	
//**********************************************************************************************************************************
	var frmTotalPresupuesto = new Ext.form.FieldSet({ 
			width: 280,
			height: 47,
			style: 'position:absolute;left:620px;top:610px',
			frame: true,
			autoScroll:false,
			cls :'fondo',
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
			height: 97,
			style: 'position:absolute;left:620px;top:935px',
			frame: true,
			autoScroll:false,
			cls :'fondo',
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
//                                 				INICIO DEL FORMULARIO PAGO DIRECTO
//**********************************************************************************************************************************
	function llenarComboConceptoCH()
	{
		var myJSONObject ={
				"operacion": 'comboconcepto',
				"mov":'CH'
		};
		
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : rutae,
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var datosc = resultado.responseText;  
				if(datosc!='')
				{
					var DatosCon = eval('(' + datosc + ')');
					dsConcepto.loadData(DatosCon);
				}
			}
		});
	}

	var reConcepto = Ext.data.Record.create([
		{name:'codconmov'},
		{name:'denconmov'}
	]);
	
	var dsConcepto =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "codconmov"},reConcepto)
	});
	
	var cmbConcepto = new Ext.form.ComboBox({
		store:dsConcepto,
		fieldLabel:'Concepto',
		labelSeparator:'',
		editable:false,
		emptyText:'--- Seleccione ---',
		displayField:'denconmov',
		valueField:'codconmov',
		id:'codcon',
		width:179,
		typeAhead:true,
		triggerAction:'all',
		forceselection:true,
		binding:true,
		mode:'local'
	});
	//fin creando store para el combo tipo operacion
//----------------------------------------------------------------------------------------------------------------------------------
	function llenarComboAfectacionCH()
	{
		var myJSONObject ={
				"operacion": 'comboafectacion',
				"res" : 0,
				"sel" : 0,
				"mov" : 'CH'
		};	
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : ruta,
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var datosa = resultado.responseText;  
				if(datosa!='')
				{
					var DatosAfe = eval('(' + datosa + ')');
					dsAfectacion.loadData(DatosAfe);
				}
			}
		});
	}
	
	var reAfectacion = Ext.data.Record.create([
		{name:'operacion'},
		{name:'denominacion'}
	]);
	
	var dsAfectacion =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "operacion"},reAfectacion)
	});

	var cmbafectacion = new Ext.form.ComboBox({
		store : dsAfectacion,
		fieldLabel : 'Afectaci&#243;n',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'denominacion',
		valueField : 'operacion',
		id : 'codafe',
		width : 220,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creando el campo de banco 
	var banco = Ext.data.Record.create([
			{name: 'codban'},
			{name: 'nomban'},
			{name: 'codemp'},
			{name: 'dirban'},
			{name: 'telban'},
			{name: 'conban'},
			{name: 'movcon'},
			{name: 'esttesnac'},
			{name: 'codsudeban'}
	]);
	
	var dsbanco = new Ext.data.Store({
				  	reader: new Ext.data.JsonReader({
				  	root: 'raiz',             
				  	id: "id"},banco)
	  			});
						
	var cmbanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", align: 'center', width: 20, sortable: true,   dataIndex: 'codban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", align: 'center', width: 40, sortable: true, dataIndex: 'nomban'}
				]);
	//fin creando datastore y columnmodel para el catalogo de bancos 
	
	//componente campocatalogo para el campo banco
	cmbbanco = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Bancos</H1>",
		id: 'catalogobanco',
		anchoformbus: 450,
		altoformbus:100,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		datosgridcat: dsbanco,
		colmodelocat: cmbanco,
//		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_conciliacion.php',
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_progpago.php',
		parametros: "ObjSon={'operacion': 'catalogo_banco'}",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'codiban',valor:'codban'},
				   {etiqueta:'Nombre',id:'nombban',valor:'nomban'}],
		posicion:'position:absolute;left:5px;top:59px',
		tittxt:'Banco',
		idtxt:'codban',
		campovalue:'codban',
		anchoetiquetatext:100,
		anchotext:150,
		anchocoltext:0.45,
		idlabel:'nomban',
		labelvalue:'nomban',
		anchocoletiqueta:0.55,
		anchoetiqueta:300,
		tipbus:'L',
		binding:'C',
		hiddenvalue:'',
		defaultvalue:'',
		allowblank:true
});
	//fin componente para el campo banco
//----------------------------------------------------------------------------------------------------------------------------------	
	//Creando el campo de cuentas de bancos 
	var ctabanco = Ext.data.Record.create([
						{name: 'ctaban'},
						{name: 'dencta'},
						{name: 'sc_cuenta'},
						{name: 'denominacion'},
						{name: 'nomban'},
						{name: 'codtipcta'},
						{name: 'nomtipcta'},
						{name: 'fecapr'},
						{name: 'feccie'},
						{name: 'estact'},
						{name: 'codban'}
				]);
	
	var dsctabanco = new Ext.data.Store({
					 	reader: new Ext.data.JsonReader({
					 	root: 'raiz',             
					 	id: "id"},ctabanco)
	  			});
						
	var cmctabanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", align: 'center', width: 30, sortable: true, dataIndex: 'ctaban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", align: 'center', width: 45, sortable: true, dataIndex: 'dencta'},
						{header: "<H1 align='center'>Tipo</H1>", align: 'center', width: 25, sortable: true, dataIndex: 'nomtipcta' },
						{header: "<H1 align='center'>Contable</H1>", align: 'center', width: 35, sortable: true, dataIndex: 'sc_cuenta'},
						{header: "<H1 align='center'>Descripci&#243;n</H1>", align: 'center', width: 40, sortable: true, dataIndex: 'denominacion'},
						{header: "<H1 align='center'>Apertura</H1>", align: 'center', width: 35, sortable: true, dataIndex: 'fecapr'}
				]);
	//fin creando datastore y columnmodel para el catalogo de cuentas de bancos 
	
	//componente campocatalogo para el campo cuentas de bancos
	cmbctabanco = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Cuentas de Bancos</H1>",
		id:'catalagocuenta',
		anchoformbus: 650,
		altoformbus:130,
		anchogrid: 650,
		altogrid: 400,
		anchoven: 700,
		altoven: 400,
		datosgridcat: dsctabanco,
		colmodelocat: cmctabanco,
//		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_conciliacion.php',
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_progpago.php',
		parametros: "ObjSon={'operacion': 'catalogo_ctabanco'",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'ctasban',valor:'ctaban'},
				   {etiqueta:'Nombre',id:'densban',valor:'dencta'}],
		posicion:'position:absolute;left:5px;top:86px',
		tittxt:'Cuenta',
		idtxt:'ctaban',
		campovalue:'ctaban',
		anchoetiquetatext:100,
		anchotext:150,
		anchocoltext:0.45,
		idlabel:'dencta',
		labelvalue:'dencta',
		anchocoletiqueta:0.55,
		anchoetiqueta:300,
		tipbus:'P',
		binding:'C',
		arrtxtfiltro:['codban'],
		hiddenvalue:'',
		defaultvalue:'',
		allowblank:true,
		validarMostrar:1,
		fnValidarMostrar: validarCatalogoBanco,
		msjValidarMostrar: 'Debe seleccionar el Banco asociado a la Cuenta',
		onAceptar:true,
		fnOnAceptar:buscarTipoCuenta
});
	//fin componente para el campo cuentas de bancos 
//----------------------------------------------------------------------------------------------------------------------------------	  
	//Creando el campo de fuente de financiamiento
	var fuente_financ = Ext.data.Record.create([
		{name: 'codfuefin'},
		{name: 'denfuefin'}
	]);
	var dsfuentefin =  new Ext.data.Store({
	    reader: new Ext.data.JsonReader({
	    root: 'raiz',             
	    id: "id"},fuente_financ)
	});					
	var colmodelcaFuenteFinanc = new Ext.grid.ColumnModel([
		{header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'codfuefin'},
		{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'denfuefin'}
	]);	
	//componente campocatalogo para el campo fuente de financiamiento
	comcampocatFuenteFinanc = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Fuente de Financiamiento</H1>",
		anchoformbus: 450,
		altoformbus:100,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		anchofieldset: 850,
		datosgridcat: dsfuentefin,
		colmodelocat: colmodelcaFuenteFinanc, 
		rutacontrolador:'../../controlador/sep/sigesp_ctr_sep_solicitud.php',
		parametros: "ObjSon={'operacion': 'buscarFuenteFinanciamiento','origen_catalogo': 'SCB'}",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'codff',valor:'codfuefin'},
				   {etiqueta:'Denominaci&#243;n',id:'denff',valor:'denfuefin'}],
		posicion:'position:absolute;left:5px;top:275px',
		tittxt:'Fuente de Financiamiento',
		idtxt:'codfuefin',
		campovalue:'codfuefin',
		anchoetiquetatext:150,
		anchotext:100,
		anchocoltext:0.308,
		idlabel:'dfuefin',
		labelvalue:'denfuefin',
		anchocoletiqueta:0.642,
		anchoetiqueta:235,
		tipbus:'L', 
		binding:'C',
		hiddenvalue:'',
		defaultvalue:'--',
		allowblank:true
	//	arrtxtfiltro:['codestpro1','codestpro2','codestpro3','codestpro4','codestpro5','estcla'], //esta
	//	validarMostrar:1,
	//	fnValidarMostrar: validarUnidadesEjecutoras,
	//	msjValidarMostrar: 'Debe seleccionar la Unidad Ejecutora'
	});
	// fin componente para el campo fuente de financiamiento 
//-------------------------------------------------------------------------------------------------------------------------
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
		gridchDetallesGastos = new Ext.grid.EditorGridPanel({
			width:900,
			height:250,
			frame:true,
			title:"<H1 align='center'>Detalles Presupuestarios</H1>",
			style: 'position:absolute;left:10px;top:345px',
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
//----------------------------------------------------------------------------------------------------------------------------------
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
		gridchDetallesContables = new Ext.grid.EditorGridPanel({
			width:900,
			height:250,
			frame:true,
			title:"<H1 align='center'>Detalles Contable</H1>",
			style: 'position:absolute;left:10px;top:670px',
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
					id:'btnagrecont',
					handler:AgregarContable
					},
					{
						text:'Agregar detalle Retenciones',
						tooltip:'Agregar',
						iconCls:'bmenuagregar',
						id:'btnagreret',
						handler:AgregarDeducciones
					}]
		});
//----------------------------------------------------------------------------------------------------------------------------------
//*********************************************************************************************************************************
//Creacion del formulario movimiento banco
	var Xpos = ((screen.width/2)-(475));
	frmPagoDirecto = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 950,
		height: 500,
		title: "<H1 align='center'>Pago Directo</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
		items: [{
				xtype:"fieldset", 
		    	style: 'position:absolute;left:10px;top:5px',
		    	border:true,
		    	width: 900,
		    	cls :'fondo',
		    	height: 325,
				items: [{
						style:'position:absolute;left:15px;top:15px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Operaci&#243;n',
										name:'operacion',
										id:'codope',
										value:'CH',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										readOnly:true
									}]
							}]
						},
						{
						style:'position:absolute;left:554px;top:15px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:150,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'N&#176; Orden Pago Ministerio',
										name:'numordpagmin',
										id:'numordpagmin',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										readOnly:true
									}]
								}]
						},
						{
						style:'position:absolute;left:864px;top:15px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								items: [{
										 xtype:"button",
										 id:'btnBuscarOP',
										 iconCls:'menubuscar',
										 handler:CatalogoNumOrdPagMin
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
								labelWidth:100,
								items: [cmbConcepto]
							}]
						},
						cmbbanco.fieldsetCatalogo,
						{
						style:'position:absolute;left:634px;top:69px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:70,
								items: [{
										 xtype:"textfield",
										 labelSeparator:'',
										 style:'font-weight:bold',							 
										 fieldLabel:'<H1>Disponible</H1>',
										 name:'disponible',
										 id:'dispon',
										 width:150,
										 binding:true,
										 hiddenvalue:'',
										 defaultvalue:'',
										 allowBlank:true,
										 readOnly:true
										}]
								}]
						},
						cmbctabanco.fieldsetCatalogo,
						{
						style:'position:absolute;left:634px;top:96px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:70,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Contable',
										name:'contable',
										id:'tipcta',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										readOnly:true
										}]
								}]
						}, 
						{
						style:'position:absolute;left:15px;top:123px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Documento',
										name:'documento',
										id:'docchq',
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
						style:'position:absolute;left:275px;top:123px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								items: [{
										 xtype:"button",
										 id:'btnBuscarChq',		//ID INCORRECTO
										 iconCls:'menubuscar',
										 handler: function(){
											  if(Ext.getCmp('ctaban').getValue()=='')
											  {
												  Ext.Msg.show({
													title:'Mensaje',
													msg:'Seleccione el Banco y la Cuenta a la que pertenece el Cheque',
													buttons: Ext.Msg.OK,
													icon: Ext.MessageBox.INFO
												  });
											  }
											  else{
													CatalogoCheques();
												}
										 }
										}]
								}]
						},
						{
						style:'position:absolute;left:634px;top:123px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:70,
								items: [{
										 xtype:"datefield",
										 labelSeparator:'',
										 fieldLabel:'Fecha',
										 name:'fechamov',
										 id:'fecmov',
										 value: new Date().format('Y-m-d'),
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
						style:'position:absolute;left:15px;top:150px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [cmbafectacion]
							}]
						},
						{
						style:'position:absolute;left:634px;top:150px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:70,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Voucher',
										name:'voucher',
										id:'chevou',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										readOnly:true,
									 	listeners:{
											'blur' : function(campo)
											{
												verificarVoucher(campo.getValue());
											}
										}
									}]
								}]
						},
						{
						style:'position:absolute;left:15px;top:177px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Concepto',
										name:'concepto',
										id:'codconmov',
										width:740,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true
									}]
							}]
						},
						{
						style:'position:absolute;left:15px;top:204px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:150,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Concepto Anulacion',
										name:'conceanula',
										id:'conanu',
										width:690,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										readOnly:true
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
								labelWidth:100,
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
															Ext.getCmp('codproben').setValue('');
															Ext.getCmp('provbene').setValue('');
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
						style:'position:absolute;left:354px;top:231px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:40,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										name:'codproben',
										id:'codproben',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										readOnly:true
									}]
								}]
						},
						{
						style:'position:absolute;left:520px;top:231px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:40,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										name:'nomproben',
										id:'provbene',
										width:295,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										}]
								}]
						},
						{	
						style:'position:absolute;left:15px;top:258px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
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
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789');"},
										listeners:{
											'blur':function(objeto)
											{
												var numero = objeto.getValue();
												valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
												objeto.setValue(valor);
												Ext.getCmp('monobjret').setValue(valor);	
											},
											'focus':function(objeto)
											{
												var numero = formatoNumericoEdicion(objeto.getValue());
												objeto.setValue(numero);
											}
										}												
									}]
								}]
						},
						{
						style:'position:absolute;left:344px;top:258px',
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
										allowBlank:true,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789');"},
										listeners:{
											'blur':function(objeto)
											{
												var numero = objeto.getValue();
												valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
												objeto.setValue(valor);
												if ((Ext.getCmp('monobjret').getValue()) > (Ext.getCmp('monto').getValue()))
												{
													Ext.Msg.show({
																	title:'Mensaje',
																	msg:'Monto Objeto a Retención no puede ser mayor al del Movimiento',
																	buttons: Ext.Msg.OK,
																	icon: Ext.MessageBox.INFO
																	});
													Ext.getCmp('monobjret').setValue('');
												}
											},
											'focus':function(objeto)
											{
												var numero = formatoNumericoEdicion(objeto.getValue());
												objeto.setValue(numero);
											}
										}												
								}]
							}]
						},
						{
						style:'position:absolute;left:604px;top:258px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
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
										allowBlank:true,
										readOnly:true,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789');"}
									}]
								}]
						},
						comcampocatFuenteFinanc.fieldsetCatalogo,
						{
						style:'position:absolute;left:604px;top:285px',			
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
										allowBlank:true,
									}]
							}]
						},
						{
						style:'position:absolute;left:400px;top:1000px',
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
	 		},gridchDetallesGastos,frmTotalPresupuesto,gridchDetallesContables,frmTotalContable]
	});
	llenarComboConceptoCH();
	llenarComboAfectacionCH();
	llenarVoucher();
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
//funcion para validar si el no. orden pago ministerio fue seleccionada o tipeada
	function validarOrdenpagoMin()
	{
		var unidadOk = true;
		if(Ext.getCmp('numordpagmin').getValue()==''){
			unidadOk = false;
		}
		
		return unidadOk;
	}

//funcion para validar si dentro del catalogo de banco se ha seleccionado alguna entidad bancaria
	function validarCatalogoBanco()
	{
		var unidadOk = true;
		if(Ext.getCmp('codban').getValue()==''){
			unidadOk = false;
		}
		
		return unidadOk;
	}

//funcion para validar si el no. carta orden fue tipeado
	function validarCartaOrden()
	{
		var unidadOk = true;
		if(Ext.getCmp('numcarord').getValue()==''){
			unidadOk = false;
		}
		
		return unidadOk;
	}
	
	function buscarTipoCuenta()
	{
		var codigoban = Ext.getCmp('codban').getValue();
		var codigoctaban = Ext.getCmp('ctaban').getValue();
		var myJSONObject = {
					"operacion":"buscarcontablecta",
					"codban":codigoban,
					"codcta":codigoctaban 
				};
					
			var ObjSon=JSON.stringify(myJSONObject);
			var parametros ='ObjSon='+ObjSon;
			Ext.Ajax.request({
				url: rutae,
				params: parametros,
				method: 'POST',
				success: function ( result, request )
				{ 
					var cuenta = result.responseText;
					if (cuenta != "")
					{
						Ext.getCmp('tipcta').setValue(cuenta);
					}
					else
					{
						//Ext.getCmp('tipcta').setValue('---');
					}
				},
				failure: function ( result, request)
				{ 
					Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
				}
			});
		buscarSaldo();
	}
	
	function buscarSaldo()
	{
		var codigoban = Ext.getCmp('codban').getValue();
		var codigoctaban = Ext.getCmp('ctaban').getValue();
		var myJSONObject = {
					"operacion":"buscarsaldo",
					"codban":codigoban,
					"codcta":codigoctaban 
				};
					
			var ObjSon=JSON.stringify(myJSONObject);
			var parametros ='ObjSon='+ObjSon;
			Ext.Ajax.request({
				url: '../../controlador/scb/sigesp_ctr_scb_progpago.php',
				params: parametros,
				method: 'POST',
				success: function ( result, request )
				{ 
					var saldo = result.responseText;
					if (saldo != "")
					{
						Ext.getCmp('dispon').setValue(saldo);
					}
					else
					{
						Ext.getCmp('dispon').setValue(0.00);
					}
				},
				failure: function ( result, request)
				{ 
					Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
				}
			});
	}
	
	function llenarVoucher()
	{
		var myJSONObject = {
			"operacion":"buscarvoucher" 
		};
				
		var ObjSon=Ext.util.JSON.encode(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: rutae,
			params: parametros,
			method: 'POST',
			success: function ( result, request ) { 
				var chevou = result.responseText;
				if (chevou != "")
				{
					chevou=chevou.substring(10,25);
					Ext.getCmp('chevou').setValue(chevou);
				}
			},
			failure: function ( result, request){ 
					Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}
		});		
	}
	
	function verificarVoucher(campo)
	{
		var myJSONObject = {
				"operacion":'verificar_voucher',
				"chevou" : campo
			};
		var ObjSon= JSON.stringify(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: rutae,
			params: parametros,
			method: 'POST',
			success: function ( result, request ) 
			{ 
				var voucher = result.responseText;
				if (voucher.length != 0)
				{
					Ext.Msg.show({
								title:'Advertencia',
								msg: 'El número de voucher ya existe!',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.WARNING
								});
					llenarVoucher();
				}
			}
		});
	}
	
	function mostrarCheck(islr) 
	{
		if (islr=='1')
		{
  			return '<img src="../../base/imagenes/aceptar.png" style="border-style:none" />';
 		}
		else
		{
			return '<img src="../../base/imagenes/cancelar.png" style="border-style:none" />';
		}
	}
	
	function buscarDeducciones()
	{
		ls_documento = Ext.getCmp('docchq').getValue();
		ldec_objret = Ext.getCmp('monobjret').getValue();
		
		var JSONObject = {
			'operacion' : 'buscar_deducciones',
			'documento' : ls_documento,
			'objret'	: ldec_objret
							}
		var ObjSon = JSON.stringify(JSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : '../../controlador/scb/sigesp_ctr_scb_transferencias.php',
			params : parametros,
			method: 'POST',
			success: function ( resultado, request)
			{
				Ext.Msg.hide();
				var datos = resultado.responseText;
				var objetoMovbco = eval('(' + datos + ')');
				if(objetoMovbco!='')
				{
					gridBuscarDeduccion.store.loadData(objetoMovbco);
				}
			}	
		});
	}
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoNumOrdPagMin()
{
//funcion para validar si dentro del catalogo de banco se ha seleccionado alguna entidad bancaria
	function validarCatalogoBanco2()
	{
		var unidadOk = true;
		if(Ext.getCmp('catcodban').getValue()=='')
		{
			unidadOk = false;
		}
		
		return unidadOk;
	}
//----------------------------------------------------------------------------------------------------------------------------------
	//creando store para la operacion
	var catoperacion = 	[ 
						['Depósito','DP'],
						['Nota Crédito','NC']
						];	// arreglo que contiene los Documentos que se pueden controlar
	
	var stcatoperacion = new Ext.data.SimpleStore({
		fields : [ 'etiqueta' , 'valor' ],
		data : catoperacion
	});
	
	var cmbcatoperacion = new Ext.form.ComboBox({
		store:stcatoperacion,
		fieldLabel:'Operaci&#243;n',
		labelSeparator:'',
		editable:false,
		emptyText:'--- Seleccione ---',
		displayField:'etiqueta',
		valueField:'valor',
		id:'catcodope',		//ID INCORRECTO
		width:150,
		typeAhead:true,
		triggerAction:'all',
		forceselection:true,
		binding:true,
		mode:'local',
		hiddenvalue:'',
		defaultvalue:'',
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creando el campo de banco 
	var catbanco = Ext.data.Record.create([
						{name: 'codban'},
						{name: 'nomban'}
				]);
	
	var dscatbanco = new Ext.data.Store({
				  	reader: new Ext.data.JsonReader({
				  	root: 'raiz',             
				  	id: "id"},catbanco)
	  			});
						
	var cmcatbanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'codban'},
          				{header: "<H1 align='center'>Nombre</H1>", width: 40, sortable: true, dataIndex: 'nomban'}
				]);
	//fin creando datastore y columnmodel para el catalogo de bancos 
	
	//componente campocatalogo para el campo banco
	cmbcatbanco = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Bancos</H1>",
		//id: 'catalogobancos',
		anchoformbus: 450,
		altoformbus:100,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		datosgridcat: dscatbanco,
		colmodelocat: cmcatbanco,
//		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_conciliacion.php',
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_progpago.php',
		parametros: "ObjSon={'operacion': 'catalogo_banco'}",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'codiban2',valor:'codban'},
				   {etiqueta:'Denominaci&#243;n',id:'nombban2',valor:'nomban'}],
		posicion:'position:absolute;left:5px;top:59px',
		tittxt:'Banco',
		idtxt:'catcodban',
		campovalue:'codban',
		anchoetiquetatext:100,
		anchotext:125,
		anchocoltext:0.40,
		idlabel:'catnomban',
		labelvalue:'nomban',
		anchocoletiqueta:0.55,
		anchoetiqueta:300,
		tipbus:'L',
		binding:'C',
		anchofieldset: 600,
		hiddenvalue:'',
		defaultvalue:'',
		allowblank:true
});
	//fin componente para el campo banco
//----------------------------------------------------------------------------------------------------------------------------------	
	//Creando el campo de cuentas de bancos 
	var catctabanco = Ext.data.Record.create([
						{name: 'ctaban'},
						{name: 'dencta'},
						{name: 'sc_cuenta'},
						{name: 'denominacion'},
						{name: 'nomban'},
						{name: 'codtipcta'},
						{name: 'nomtipcta'},
						{name: 'fecapr'},
						{name: 'feccie'},
						{name: 'estact'}
				]);
	
	var dscatctabanco = new Ext.data.Store({
					 	reader: new Ext.data.JsonReader({
					 	root: 'raiz',             
					 	id: "id"},catctabanco)
	  			});
						
	var cmcatctabanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 80, sortable: true, dataIndex: 'ctaban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 45, sortable: true, dataIndex: 'dencta'},
						{header: "<H1 align='center'>Tipo</H1>", width: 25, sortable: true, dataIndex: 'nomtipcta' },
						{header: "<H1 align='center'>Contable</H1>", width: 35, sortable: true, dataIndex: 'sc_cuenta'},
						{header: "<H1 align='center'>Descrpci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'denominacion'}, 
						{header: "<H1 align='center'>Apertura</H1>", width: 35, sortable: true, dataIndex: 'fecapr'}
				]);
	//fin creando datastore y columnmodel para el catalogo de cuentas de bancos 
	
	//componente campocatalogo para el campo cuentas de bancos
	cmbcatctabanco = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Cuentas de Bancos</H1>",
		//id:'catalagocuentas',
		anchoformbus: 570,
		altoformbus:130,
		anchogrid: 570,
		altogrid: 400,
		anchoven: 600,
		altoven: 400,
		datosgridcat: dscatctabanco,
		colmodelocat: cmcatctabanco,
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_progpago.php',
////		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_conciliacion.php',
		rutacontrolador:rutae,
		parametros: "ObjSon={'operacion': 'catalogo_ctabanco_numpag'",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'ctaiban2',valor:'ctaban'},
				   {etiqueta:'Denominaci&#243;n',id:'deniban2',valor:'dencta'}],
		posicion:'position:absolute;left:5px;top:86px',
		tittxt:'C&#243;digo',
		idtxt:'catctaban',
		campovalue:'ctaban',
		anchoetiquetatext:100,
		anchotext:125,
		anchocoltext:0.40,
		idlabel:'catdencta',
		labelvalue:'dencta',
		anchocoletiqueta:0.55,
		anchoetiqueta:300,
		tipbus:'P',
		binding:'C',
		anchofieldset: 600,
		arrtxtfiltro:['catcodban'],
		hiddenvalue:'',
		defaultvalue:'',
		allowblank:true,
		validarMostrar:1,
		fnValidarMostrar: validarCatalogoBanco2,
		msjValidarMostrar: 'Debe seleccionar el Banco asociado a la Cuenta'
});
	//fin componente para el campo cuentas de bancos 
//----------------------------------------------------------------------------------------------------------------------------------
	//Creando el campo de buscar no. orden pago ministerio
	var reBuscar = Ext.data.Record.create([
	          {name: 'numordpagmin'}, 
	          {name: 'codnomban'},
	          {name: 'ctanomban'},
			  {name: 'monto'},		
			  {name: 'porrep'},		
			  {name: 'porcon'},		
			  {name: 'disp'}		
	]);
	                                        	
	var dsBuscar =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscar)
	});
	                                						
	var cmBuscar = new Ext.grid.ColumnModel([ 
	           new Ext.grid.CheckboxSelectionModel(),
	           {header: "<H1 align='center'>No. Orden Pago</H1>", width: 70, sortable: true, dataIndex: 'numordpagmin'},
	           {header: "<H1 align='center'>Banco</H1>", width: 40, sortable: true, dataIndex: 'codnomban'},
	           {header: "<H1 align='center'>Cuenta</H1>", width: 45, sortable: true, dataIndex: 'ctanomban'},
			   {header: "<H1 align='center'>Monto</H1>", width: 40, sortable: true, dataIndex: 'monto'},
			   {header: "<H1 align='center'>% Reposici&#243;n</H1>", width: 65, sortable: true, dataIndex: 'porrep'},
			   {header: "<H1 align='center'>% Consumido</H1>", width: 65, sortable: true, dataIndex: 'porcon'},
			   {header: "<H1 align='center'>Disponible</H1>", width: 55, sortable: true, dataIndex: 'disp'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar no. orden pago ministerio

	 gridBuscarNumOrdPagMin = new Ext.grid.GridPanel({
	 		width:750,
	 		height:200,
			frame:true,
			style: 'position:absolute;left:15px;top:170px',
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
	var frmBuscarNumOrdPagMin = new Ext.FormPanel({
			width: 800,
			height: 500,
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:false,
			items: [{
					xtype:"fieldset", 
					style:'position:absolute;left:15px;top:15px',
					border:true,
					width:750,
					cls :'fondo',
					height:135,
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
											fieldLabel:'N&#176; Orden Pago',
											name:'catnumordpagmin',
											id:'catnumordpagmin',									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
									}]
		 					},
							{
							style:'position:absolute;left:470px;top:15px',
							layout:"form",
							border:false,
							labelWidth:50,
							items: [{
									 xtype:"datefield",
									 labelSeparator:'',
									 fieldLabel:'Fecha',
									 name:'catfechamov',
									 id:'catfecmov',
									 width:150,
									 binding:true,
									 hiddenvalue:'',
									 defaultvalue:'1900-01-01',
									 value: obtenerFechaActual(),
									 allowBlank:true,
									 autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
								}]
							},		
							{
							style:'position:absolute;left:15px;top:42px',
							layout:"column",
							border:false,
							items: [{
									layout:"form",
									border:false,
									labelWidth:100,
									items: [cmbcatoperacion]
									}]
							},	
							cmbcatbanco.fieldsetCatalogo,
							cmbcatctabanco.fieldsetCatalogo,
							{
							layout:"column",
							defaults: {border: false},
							style: 'position:absolute;left:650px;top:97px',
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
											handler: function()
											{
												obtenerMensaje('procesar','','Buscando Datos');
													//buscar a solicitudes de ejecucion presupuestaria
												var numpagmin  = Ext.getCmp('catnumordpagmin').getValue();
												var codopepagmin  = Ext.getCmp('catcodope').getValue();
												if (codopepagmin=="")
												{
													codopepagmin="-";
												}
												var fecmovpagmin  = Ext.getCmp('catfecmov').getValue().format('Y-m-d');
												var codbanpagmin  = Ext.getCmp('codiban2').getValue();
												var ctabanpagmin  = Ext.getCmp('ctaiban2').getValue();
										
												var JSONObject = {
														'operacion' : 'buscar_ordpagmin',
														'numpagmin'    : numpagmin,
														'opepagmin'    : codopepagmin,
														'fecpagmin'    : fecmovpagmin,
														'banpagmin'    : codbanpagmin,
														'ctapagmin'    : ctabanpagmin
											 	 }
									
												var ObjSon = JSON.stringify(JSONObject);
												var parametros = 'ObjSon='+ObjSon; 
												Ext.Ajax.request({
													url : rutae,
													params : parametros,
													method: 'POST',
													success: function ( resultado, request)
													{
														Ext.Msg.hide();
														var datos = resultado.responseText;
														var objetoMovbcopagmin = eval('(' + datos + ')');
														if(objetoMovbcopagmin!='')
														{
															if(objetoMovbcopagmin!='0'){
											   					if(objetoMovbcopagmin.raiz == null || objetoMovbcopagmin.raiz ==''){
											   						Ext.MessageBox.show({
																 	title:'Advertencia',
																 	msg:'No existen datos para mostrar',
																 	buttons: Ext.Msg.OK,
																 	icon: Ext.MessageBox.WARNING
																 	});
											   						gridBuscarNumOrdPagMin.store.removeAll();
																}
																else{
																	dsBuscar.loadData(objetoMovbcopagmin);
																}
											   				}
														}
													}	
												});
											}
										}]
									}]
							}]
					},
					gridBuscarNumOrdPagMin,
					{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:600px;top:380px', 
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
											cmbcatbanco.destruirVentana();
											cmbcatctabanco.destruirVentana();
											ventanaCatalogoNumOrdPagMin.close();
										}
									}]
							}]
					}]  
	  	});

//----------------------------------------------------------------------------------------------------------------------------------	
	
	var ventanaCatalogoNumOrdPagMin = new Ext.Window({
    		title: "<H1 align='center'>Cat&#225;logo de Ordenes de Pago Ministerio</H1>",
            width:814,
            height:450,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmBuscarNumOrdPagMin]
	
	});
	
	ventanaCatalogoNumOrdPagMin.show();
	}
//FIN DEL FORMULARIO NR. ORDEN PAGO MINISTERIO//
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoCheques()
{
	//Creando el campo de buscar cheques
	var codigoban2    = Ext.getCmp('codban').getValue();
	var codigoctaban2 = Ext.getCmp('ctaban').getValue();
	
	var reBuscarChq = Ext.data.Record.create([
	          {name: 'cheque'}, 
	          {name: 'chequera'},
	          {name: 'banco'},	
			  {name: 'cuenta'},	
			  {name: 'estatus'}	
	]);
	                                        	
	var dsBuscarChq =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscarChq)
	});
	
	var cmBuscarChq = new Ext.grid.ColumnModel([ 
	           new Ext.grid.CheckboxSelectionModel(),
	           {header: "<H1 align='center'>Cheque</H1>", width: 50, sortable: true, dataIndex: 'cheque'},
	           {header: "<H1 align='center'>Chequera</H1>", width: 50, sortable: true, dataIndex: 'chequera'},
	           {header: "<H1 align='center'>Banco</H1>", width: 50, sortable: true, dataIndex: 'banco'},
			   {header: "<H1 align='center'>Cuenta</H1>", width: 50, sortable: true, dataIndex: 'cuenta'},
			   {header: "<H1 align='center'>Estatus</H1>", width: 40, sortable: true, dataIndex: 'estatus'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar cheques

	 gridBuscarCheque = new Ext.grid.GridPanel({
	 		width:650,
	 		height:220,
			frame:true,
			style: 'position:absolute;left:20px;top:120px',
			autoScroll:true,
			border:true,
			ds: dsBuscarChq,
    		cm: cmBuscarChq,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario del catalogo de cheques
	var frmBuscarCheque = new Ext.FormPanel({
			width: 700,
			height: 410,
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:false,
			items: [{
					xtype:"fieldset",
					style:'position:absolute;left:20px;top:15px',
					border:true,
					width:650,
					cls :'fondo',
					height:80,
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
											fieldLabel:'Banco',
											name:'banchq',
											id:'banchq',		//ID INCORRECTO									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											value:codigoban2,
											disabled:true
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
											fieldLabel:'Cuenta',
											name:'ctachq',
											id:'ctachq',		//ID INCORRECTO									
											width: 170,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											value:codigoctaban2,
											disabled:true
										}]
								}]
		 					},							
							{
							style: 'position:absolute;left:550px;top:45px',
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
											id: 'btnBuscarChq',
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
												var bancochq  = Ext.getCmp('banchq').getValue();
												var cuentachq  = Ext.getCmp('ctachq').getValue();
							
												var JSONObject = {
													'operacion' : 'buscar_numdoc_chq',
													'banco'     : bancochq,
													'cuenta'    : cuentachq
												}
								
												var ObjSon = JSON.stringify(JSONObject);
												var parametros = 'ObjSon='+ObjSon; 
												Ext.Ajax.request({
													url : rutae,
													params : parametros,
													method: 'POST',
													success: function ( resultado, request)
													{
														Ext.Msg.hide();
														var datos = resultado.responseText;
														var objetoNumdocChq = eval('(' + datos + ')');
														if(objetoNumdocChq!='')
														{
															if(objetoNumdocChq!='0'){
								   								if(objetoNumdocChq.raiz == null || objetoNumdocChq.raiz ==''){
								   									Ext.MessageBox.show({
													 					title:'Advertencia',
													 					msg:'No existen datos para mostrar',
													 					buttons: Ext.Msg.OK,
													 					icon: Ext.MessageBox.WARNING
													 				});
								   									gridBuscarCheque.store.removeAll();
																}
																else{
																	dsBuscarChq.loadData(objetoNumdocChq);
																}
								   							}
														}
													}	
												});
											}
											}]
									}]
							}]
					},gridBuscarCheque,
					{
					layout:"column",
					defaults:{border: false},
					style:'position:absolute;left:505px;top:350px', 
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
									ventanaCatalogoCheque.close();
									}
								}]
							}]
					}]  
	  	});
//----------------------------------------------------------------------------------------------------------------------------------	
	
	var ventanaCatalogoCheque = new Ext.Window({
    		title: "<H1 align='center'>Cat&#225;logo Cheques</H1>",
            width:714,
            height:438,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmBuscarCheque]
	
	});
	
	ventanaCatalogoCheque.show();
	}
//FIN DEL FORMULARIO CATALOGO CHEQUES//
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
			  {name: 'cod_pro'},
			  {name: 'nompro'},
			  {name: 'rifpro'}
	]);
												
	var dsBuscarProv =  new Ext.data.Store({
			   reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscarProv)
	});
															
	var cmBuscarProv = new Ext.grid.ColumnModel([ 
			   {header: "<H1 align='center'>C&#243;digo</H1>", align: 'center', width: 40, sortable: true, dataIndex: 'cod_pro'},
			   {header: "<H1 align='center'>Nombre del Proovedor</H1>", align: 'center', width: 80, sortable: true, dataIndex: 'nompro'},
			   {header: "<H1 align='center'>RIF</H1>", align: 'center', width: 50, sortable: true, dataIndex: 'rifpro'}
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
	
	gridBuscarProveedor.on({
	'rowdblclick': {
		fn: function(grid, numFila, evento){
			var registro = grid.getStore().getAt(numFila);
			Ext.getCmp('catcodprov').setValue(registro.get('cod_pro'));
			Ext.getCmp('catnomprov').setValue(registro.get('nompro'));
			Ext.getCmp('catrifprov').setValue(registro.get('rifpro'));
			Ext.getCmp('codproben').setValue(registro.get('cod_pro'));
			Ext.getCmp('provbene').setValue(registro.get('nompro'));
			gridBuscarProveedor.destroy();
			ventanaCatalogoProveedor.destroy();
			}
		}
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
					cls :'fondo',
					height:113,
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
											id:'catrifprov',		//ID INCORRECTO									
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
													'operacion' : 'buscar_proveedores',
																	}
					
												var ObjSon = JSON.stringify(JSONObject);
												var parametros = 'ObjSon='+ObjSon; 
												Ext.Ajax.request({
													url : rutapb,
													params : parametros,
													method: 'POST',
													success: function ( resultado, request)
													{
														Ext.Msg.hide();
														var datos = resultado.responseText;
														var objetoPro = eval('(' + datos + ')');
														if(objetoPro!='')
														{
															if(objetoPro!='0'){
																if(objetoPro.raiz == null || objetoPro.raiz ==''){
								   									Ext.MessageBox.show({
													 					title:'Advertencia',
													 					msg:'No existen datos para mostrar',
													 					buttons: Ext.Msg.OK,
													 					icon: Ext.MessageBox.WARNING
													 				});
								   									gridBuscarProveedor.store.removeAll();
																}
																else{
																	dsBuscarProv.loadData(objetoPro);
																	}
								   							}
														}
													}	
												});
											}
										}]
									}]
							}]
					},
					gridBuscarProveedor,
					{
					layout:"column",
					defaults:{border: false},
					style:'position:absolute;left:405px;top:380px', 
					border:false,
					items:[{
							buttons: [{
										text:'Aceptar',  
										handler: function(){
											var registro2 = gridBuscarProveedor.getSelectionModel().getSelected();	        	
											if(registro2!= undefined)
											{
												Ext.getCmp('codproben').setValue(registro2.get('cod_pro'));
												Ext.getCmp('provbene').setValue(registro2.get('nompro'));
												gridBuscarProveedor.destroy();
												ventanaCatalogoProveedor.destroy();
											}
											else 
											{
												Ext.MessageBox.show({
												title:'Mensaje',
												msg:'Debe seleccionar al menos un registro a procesar',
												buttons: Ext.Msg.OK,
												icon: Ext.MessageBox.INFO
												});
											}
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
			  {name: 'ced_bene'}, 	
			  {name: 'nombene'}		
	]);
												
	var dsBuscarBene =  new Ext.data.Store({
			   reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscarBene)
	});
															
	var cmBuscarBene = new Ext.grid.ColumnModel([ 
			   new Ext.grid.CheckboxSelectionModel(),
			   {header: "<H1 align='center'>C&#233;dula</H1>", align: 'center', width: 40, sortable: true, dataIndex: 'ced_bene'},
			   {header: "<H1 align='center'>Nombre del Beneficiario</H1>", align: 'center', width: 80, sortable: true, dataIndex: 'nombene'}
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
	 
	gridBuscarBeneficiario.on({
	'rowdblclick': {
		fn: function(grid, numFila, evento){
			var registro = grid.getStore().getAt(numFila);
			Ext.getCmp('catcedprov').setValue(registro.get('ced_bene'));
			Ext.getCmp('catnombene').setValue(registro.get('nombene'));
			Ext.getCmp('codproben').setValue(registro.get('ced_bene'));
			Ext.getCmp('provbene').setValue(registro.get('nombene'));
			gridBuscarBeneficiario.destroy();
			ventanaCatalogoBeneficiario.destroy();
			}
		}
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
					cls :'fondo',
					height:83,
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
													url : rutapb,
													params : parametros,
													method: 'POST',
													success: function ( resultado, request)
													{
														Ext.Msg.hide();
														var datos = resultado.responseText;
														var objetoBene = eval('(' + datos + ')');
														if(objetoBene!='')
														{
															if(objetoBene!='0'){
								   								if(objetoBene.raiz == null || objetoBene.raiz ==''){
								   									Ext.MessageBox.show({
													 					title:'Advertencia',
													 					msg:'No existen datos para mostrar',
													 					buttons: Ext.Msg.OK,
													 					icon: Ext.MessageBox.WARNING
													 				});
								   									gridBuscarBeneficiario.store.removeAll();
																}
																else{
																	dsBuscarBene.loadData(objetoBene);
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
									var registro2 = gridBuscarBeneficiario.getSelectionModel().getSelected();	        	
									if(registro2!= undefined)
									{
										Ext.getCmp('codproben').setValue(registro2.get('ced_bene'));
										Ext.getCmp('provbene').setValue(registro2.get('nombene'));
										gridBuscarBeneficiario.destroy();
										ventanaCatalogoBeneficiario.destroy();
									}
									else 
									{
										Ext.MessageBox.show({
										title:'Mensaje',
										msg:'Debe seleccionar al menos un registro a procesar',
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.INFO
										});
									}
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
													var numsol  = Ext.getCmp('numsol').getValue();
													var tipdessol  = Ext.getCmp('tipdessol').getValue();
													var coddepar  = Ext.getCmp('coddepar').getValue();
													var fecdes  = Ext.getCmp('fecdes').getValue();
													var fechas  = Ext.getCmp('fechas').getValue();
								
													var JSONObject = {
														'operacion' : 'buscar_servicio',
														'numsol'    : numsol,
														'tipdessol' : tipdessol,
														'coddepar'  : coddepar,
														'fecdes'   	: fecdes,
														'fechas'   	: fechas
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
																gridBuscarNumOrdPagMin.store.loadData(objetoMovbco);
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
												var numsol  = Ext.getCmp('numsol').getValue();
												var tipdessol  = Ext.getCmp('tipdessol').getValue();
												var coddepar  = Ext.getCmp('coddepar').getValue();
												var fecdes  = Ext.getCmp('fecdes').getValue();
												var fechas  = Ext.getCmp('fechas').getValue();
							
												var JSONObject = {
													'operacion' : 'buscar_servicio',
													'numsol'    : numsol,
													'tipdessol' : tipdessol,
													'coddepar'  : coddepar,
													'fecdes'   	: fecdes,
													'fechas'   	: fechas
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
															gridBuscarNumOrdPagMin.store.loadData(objetoMovbco);
														}
													}	
												});
											}
										}]
									}]
							}]
					},
					gridBuscarCtaContable,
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
	if ((Ext.getCmp('codcon').getValue() == '') || (Ext.getCmp('codban').getValue() == '') || (Ext.getCmp('dispon').getValue() == '') 
	 || (Ext.getCmp('ctaban').getValue() == '') || (Ext.getCmp('tipcta').getValue() == '') || (Ext.getCmp('docchq').getValue() == '') 
	 || (Ext.getCmp('codafe').getValue() == '') || (Ext.getCmp('codconmov').getValue() == '') || (Ext.getCmp('codproben').getValue() == '')
	 || (Ext.getCmp('provbene').getValue() == '') || (Ext.getCmp('monto').getValue() == '') || (Ext.getCmp('monobjret').getValue() == ''))
	{
		Ext.Msg.show({
					title:'Mensaje',
					msg:'Debe completar los datos del Movimiento',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.INFO
					});
	}
	else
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
						style: 'position:absolute;left:0px;top:220px',
						border:true,
						width: 750,
	    				cls :'fondo',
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
											 /*handler: function(){
																  if(Ext.getCmp('idtxt').getValue()!='1')
																  {
																	  Ext.Msg.show({
																					title:'Mensaje',
																					msg:'Debe completar todos los datos',
																					buttons: Ext.Msg.OK,
																					icon: Ext.MessageBox.INFO
																					});
																  }
																  else{
																		CatalogoCtaPresupuestaria();
																		}
																  }*/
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
	}
//FIN DEL FORMULARIO AGREGAR PRESUPUESTO//
//----------------------------------------------------------------------------------------------------------------------------------
function AgregarContable()
{
	if ((Ext.getCmp('codcon').getValue() == '') || (Ext.getCmp('codban').getValue() == '') || (Ext.getCmp('dispon').getValue() == '') 
	 || (Ext.getCmp('ctaban').getValue() == '') || (Ext.getCmp('tipcta').getValue() == '') || (Ext.getCmp('docchq').getValue() == '') 
	 || (Ext.getCmp('codafe').getValue() == '') || (Ext.getCmp('codconmov').getValue() == '') || (Ext.getCmp('codproben').getValue() == '')
	 || (Ext.getCmp('provbene').getValue() == '') || (Ext.getCmp('monto').getValue() == '') || (Ext.getCmp('monobjret').getValue() == ''))
	{
		Ext.Msg.show({
					title:'Mensaje',
					msg:'Debe completar los datos del Movimiento',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.INFO
					});
	}
	else
	{
		//creando store para la operacion
		var operacontable = [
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
					style: 'position:absolute;left:15px;top:15px',
					border:true,
					width: 720,
	    			cls :'fondo',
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
	}
//FIN DEL FORMULARIO AGREGAR CONTABLE//
//----------------------------------------------------------------------------------------------------------------------------------
function AgregarDeducciones()
{	
	if ((Ext.getCmp('codcon').getValue() == '') || (Ext.getCmp('codban').getValue() == '') || (Ext.getCmp('dispon').getValue() == '') 
	 || (Ext.getCmp('ctaban').getValue() == '') || (Ext.getCmp('tipcta').getValue() == '') || (Ext.getCmp('docchq').getValue() == '') 
	 || (Ext.getCmp('codafe').getValue() == '') || (Ext.getCmp('codconmov').getValue() == '') || (Ext.getCmp('codproben').getValue() == '')
	 || (Ext.getCmp('provbene').getValue() == '') || (Ext.getCmp('monto').getValue() == '') || (Ext.getCmp('monobjret').getValue() == ''))
	{
		Ext.Msg.show({
		title:'Mensaje',
		msg:'Debe completar los datos del Movimiento',
		buttons: Ext.Msg.OK,
		icon: Ext.MessageBox.INFO
		});
	}
	else
	{
		//Creando el campo de buscar deducciones
		var reBuscarDedu = Ext.data.Record.create([
				  {name: 'codded'}, 		
				  {name: 'dended'},
				  {name: 'formula'}, 		
				  {name: 'islr'},
				  {name: 'iva'}, 		
				  {name: 'estretmun'},
				  {name: 'sc_cuenta'},
				  {name: 'montoret'}, 		
				  {name: 'monded'},
				  {name: 'documento'},
				  {name: 'objret'}
				  ]);
													
		var dsBuscarDedu =  new Ext.data.Store({
				   reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscarDedu)
		});
		
		var smBuscarDedu = new Ext.grid.CheckboxSelectionModel({singleSelect:false});
		
		smBuscarDedu.on({
		'rowselect': {
			fn: function(grid, numFila, registro){
				var monobjret = parseFloat(ue_formato_operaciones(Ext.getCmp('monobjret').getValue()));
				var total = parseFloat(ue_formato_operaciones(Ext.getCmp('totret').getValue()));
				var codigo = registro.get('codded');
				
				var JSONObject = {
					'operacion' : 'calcular_montobjret',
					'objret' 	: monobjret,
					'codded'	: codigo
									}

				var ObjSon = JSON.stringify(JSONObject);
				var parametros = 'ObjSon='+ObjSon; 
				Ext.Ajax.request({
					url : '../../controlador/scb/sigesp_ctr_scb_transferencias.php',
					params : parametros,
					method: 'POST',
					success: function ( resultado, request)
					{
						Ext.Msg.hide();
						var datos = resultado.responseText;
						if(datos!='')	//undefined
						{
						//	var cadena = datos.split('>>>');
						//	var monto = cadena[0];
						//	var total = cadena[1]; 
							datos = parseFloat(ue_formato_operaciones(datos));
							registro.set('montoret',formatoNumericoMostrar(datos,2,'.',',','','','-',''));
							total = parseFloat(total) + parseFloat(datos);
							Ext.getCmp('totret').setValue(formatoNumericoMostrar(total,2,'.',',','','','-',''));
						}
					}	
				});
				}
			},
			'rowdeselect': {
				fn: function(grid, numFila, registro){
				var montoret = registro.get('montoret');
				var	total = Ext.getCmp('totret').getValue(formatoNumericoMostrar(total,2,'.',',','','','-',''));
				total = parseFloat(total) - parseFloat(montoret);		
				registro.set('montoret',formatoNumericoMostrar(0,2,'.',',','','','-',''));
				Ext.getCmp('totret').setValue(formatoNumericoMostrar(total,2,'.',',','','','-',''));
				}
			}
		});
						
		var cmBuscarDedu = new Ext.grid.ColumnModel([ 
					smBuscarDedu,
					{header: "<CENTER>Documento</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'documento'},
				   	{header: "<CENTER>Denominaci&#243;n</CENTER>", align: 'center', width: 80, sortable: true, dataIndex: 'dended'},
				   	{header: "<CENTER>Monto Objeto Retenci&#243;n</CENTER>", align: 'center', width: 70, sortable: true, dataIndex: 'objret'},
				   	{header: "<CENTER>Monto Retenci&#243;n</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'montoret'},
				   	{header: "<CENTER>Monto Deducible</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'monded'},
				   	{header: "<CENTER>ISLR</CENTER>", align: 'center', width: 25, sortable: true, dataIndex: 'islr', renderer: mostrarCheck}
					]);
		//fin creando datastore y columnmodel para el catalogo de buscar deducciones
		
		 gridBuscarDeduccion = new Ext.grid.EditorGridPanel({
				width:750,
				height:270,
				frame:true,
				style: 'position:absolute;left:15px;top:120px',
				title: "<H1 align='center'>Cat&#225;logo de Retenciones</H1>",
				autoScroll:true,
				border:true,
				ds: dsBuscarDedu,
				cm: cmBuscarDedu,
				sm: smBuscarDedu,
			//	sm:	new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
				stripeRows: true,
				viewConfig: {forceFit:true}
		});
	//----------------------------------------------------------------------------------------------------------------------------------
		//Creacion del formulario del catalogo de deducciones
		var frmBuscarDeduccion = new Ext.FormPanel({
				width: 800,
				height: 450,
				style: 'position:absolute;left:7px;top:0px',
				frame: true,
				autoScroll:false,
				items: [{
						xtype:"fieldset", 
						title:'',
						style:'position:absolute;left:15px;top:15px',
						border:true,
						width:750,
						cls :'fondo',
						height:85,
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
												name:'documentoprov',
												id:'catdocprov',
												value: Ext.getCmp('docchq').getValue(),									
												width: 150,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'',
					 							readOnly:true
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
												fieldLabel:'Total Retenido',
												name:'totret',
												id:'totret',
												value: formatoNumericoMostrar(0,2,'.',',','','','-',''),
												width: 150,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'',
					 							readOnly:true
											}]
									}]
								}]
						},gridBuscarDeduccion,
						{
						layout:"column",
						defaults:{border: false},
						style:'position:absolute;left:540px;top:397px', 
						border:false,
						items:[{
								buttons: [{
								text:'Procesar Deducciones',
								iconCls: 'bmenuaceptar',
								handler: function(){
									var registro2 = gridBuscarDeduccion.getSelectionModel().getSelected();	        	
									if(registro2!= undefined)
									{
										Ext.getCmp('monret').setValue(Ext.getCmp('totret').getValue());
										gridBuscarDeduccion.destroy();
										ventanaCatalogoDeduccion.destroy();	        		
									}
									else 
									{
										Ext.MessageBox.show({
										title:'Mensaje',
										msg:'Debe seleccionar al menos un registro a procesar',
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.INFO
										});
									}
								}
								},												
								{
								text:'Salir',
								iconCls: 'menusalir',
								handler:function(){
											ventanaCatalogoDeduccion.close();
													}
								}]
							}]
						}]  
		});
		buscarDeducciones();
//----------------------------------------------------------------------------------------------------------------------------------	
	
		var ventanaCatalogoDeduccion = new Ext.Window({
				title: "<H1 align='center'>Cat&#225;logo Deducciones</H1>",
				width:814,
				height:478,
				modal: true,
				closable:false,
				plain: false,
				frame:true,
				items:[frmBuscarDeduccion]
		
		});
		
		ventanaCatalogoDeduccion.show();
		}
	}
//FIN DEL FORMULARIO CATALOGO DEDUCCIONES//
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 								BOTONES
//**********************************************************************************************************************************
function irCancelar(){
	limpiarFormulario(frmPagoDirecto);
}

function irNuevo(){
	limpiarFormulario(frmPagoDirecto);
	//Ext.getCmp('codope').setValue('NC');
}

function irBuscar(){

}

function irGuardar(){
	var cadjson = '';
	if(Actualizar == null) {
		cadjson      = getItems(frmPagoDirecto,'incluir','N',null,null);
	} 
    else {
    	cadjson      = getItems(frmPagoDirecto,'actualizar','N',null,null);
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
						limpiarFormulario(frmPagoDirecto);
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
			var cadjson = getItems(frmPagoDirecto,'eliminar','N',null,null);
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
								limpiarFormulario(frmPagoDirecto);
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


