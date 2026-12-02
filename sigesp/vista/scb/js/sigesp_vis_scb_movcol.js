///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 26-12-2012
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de colocaciones
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmMovimientoColocacion = null;  //instancia del formulario de movimientos de colocacion
var Actualizar = null;
barraherramienta = true;
var gridndDetallesContables = null;
var gridndDetallesGastos=null;
var griddpDetallesContables=null;
var griddpDetallesIngresos=null;
var gridncDetallesContables=null;
var gridncDetallesIngresos=null;
var frmTotalIngreso=null;
var frmTotalPresupuesto=null;
var frmTotalContable=null;

Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 					INICIO DEL FORMULARIO AUXILIAR	
//**********************************************************************************************************************************
	//creando store para la afectacion
	var afectacion = 	[
						['Cobrado','CB'],
						['Devengado y Cobrado','DC']
						]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stafectacion = new Ext.data.SimpleStore({
		fields : ['etiqueta','valor'],
		data : afectacion
	});
	//fin creando store para el combo afectacion

	//creando objeto combo afectacion
	var cmbafectacion = new Ext.form.ComboBox({
		store : stafectacion,
		fieldLabel : 'Afectaci&#243;n',
		labelSeparator : '',
		editable : false,
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'codafect', // falta colocar el campo id correctamente
		width : 220,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------	
	//creacion del formulario de datos que dependen de la opcion del combo operacion
	var frmCmbAfectacion = new Ext.form.FieldSet({
		width: 400,
		style: 'position:absolute;left:10px;top:165px',
		autoScroll:false,
		height: 45,
		cls :'fondo',
		items: [{
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						labelWidth:130,
						items: [cmbafectacion]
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
		style: 'position:absolute;left:650px;top:585px',
		cls:'fondo',
		items: [{
				style:'position:absolute;left:10px;top:10px',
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
//                                 				INICIO DEL FORMULARIO TOTAL INGRESO
//**********************************************************************************************************************************
	var frmTotalIngreso = new Ext.form.FieldSet({
		width: 280,
		height: 47,
		style: 'position:absolute;left:650px;top:585px',
		cls:'fondo',
		items: [{
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						laberWidth:100,
						items: [{
								xtype:"textfield",
								fieldLabel:'Total Ingreso',
								labelSeparator:'',
								id:'totalingreso',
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
		style: 'position:absolute;left:650px;top:910px',
		frame: true,
		autoScroll:false,
		cls:'fondo',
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
	
	
//------------------------------------CREACION DE LOS GRIDS INGRESO, CONTABLE Y PRESUPUESTARIO--------------------------------------
	var reDetaIngreso = Ext.data.Record.create([
						{name: 'spi_cuenta'},
						{name: 'denominacion'},
						{name: 'sc_cuenta'},
						{name: 'documento'},
						{name: 'operacion'},
						{name: 'monto'},
						{name: 'edicion'}
					]);
	            							            							
	var dsDetaIngreso =  new Ext.data.Store({
	reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetaIngreso )
	});
	            												
	var cmDetaIngreso = new Ext.grid.ColumnModel([
		new Ext.grid.CheckboxSelectionModel(),
		{header: "<CENTER>Cuenta</CENTER>", width: 40, sortable: true, dataIndex: 'spi_cuenta'},
		{header: "<CENTER>Descripción</CENTER>", width: 80, sortable: true, dataIndex: 'denominacion'},
		{header: "<CENTER>Procede</CENTER>", width: 60, sortable: true, dataIndex: 'sc_cuenta', editor: new Ext.form.TextField({allowBlank: false})},
		{header: "<CENTER>Documento</CENTER>", width: 60, sortable: true, dataIndex: 'documento'},
		{header: "<CENTER>Operación</CENTER>", width: 50, sortable: true, dataIndex: 'operacion'},
		{header: "<CENTER>Monto</CENTER>", width: 40, sortable: true, dataIndex: 'monto'},
		{header: "<CENTER>Edición</CENTER>", width: 40, sortable: true, dataIndex: 'edicion'},
	]);
	            							
	//creando grid para los detalles de ingresos
	gridncDetallesIngresos = new Ext.grid.EditorGridPanel({
		width:930,
		height:250,
		frame:true,
		title:"<H1 align='center'>Detalle Ingresos</H1>",
		style: 'position:absolute;left:10px;top:320px',
		autoScroll:true,
		border:true,
		ds: dsDetaIngreso,
		cm: cmDetaIngreso,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
		stripeRows: true,
		viewConfig: {forceFit:true},
		tbar:[{
				text:'Agregar detalle Ingreso',
				tooltip:'Agregar',
				iconCls:'bmenuagregar',
				id:'btagreing',
				handler:AgregarIngreso
				}],
	});
	//FIN DE GRID INGRESO 'NC'
	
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
	gridncDetallesContables = new Ext.grid.EditorGridPanel({
		width:930,
		height:250,
		frame:true,
		title:"<H1 align='center'>Detalles Contable </H1>",
		style: 'position:absolute;left:10px;top:645px',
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
				id:'btagrecon',
				handler:AgregarContable
				}],
	});
// FIN DE GRID CONTABLE 'NC'
	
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
	gridndDetallesGastos = new Ext.grid.EditorGridPanel({
		width:930,
		height:250,
		frame:true,
		title:"<H1 align='center'>Detalles Presupuestarios</H1>",
		style: 'position:absolute;left:10px;top:320px',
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
//FIN DE GRID DE GASTOS 'ND'
	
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
	gridndDetallesContables = new Ext.grid.EditorGridPanel({
		width:930,
		height:250,
		frame:true,
		title:"<H1 align='center'>Detalles Contable</H1>",
		style: 'position:absolute;left:10px;top:645px',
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
				id:'btagrecon',
				handler:AgregarContable
				}],
	});
//FIN DE GRID CONTABLE 'ND'	
	
	//creando datastore y columnmodel para la grid de ingresos
	var reDetaIngreso = Ext.data.Record.create([
		{name: 'spi_cuenta'},
		{name: 'denominacion'},
		{name: 'sc_cuenta'},
		{name: 'documento'},
		{name: 'operacion'},
		{name: 'monto'},
		{name: 'edicion'}
	]);
	
	var dsDetaIngreso =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetaIngreso )
	});
						
	var cmDetaIngreso = new Ext.grid.ColumnModel([
		new Ext.grid.CheckboxSelectionModel(),
		{header: "<CENTER>Cuenta</CENTER>", width: 40, sortable: true, dataIndex: 'spi_cuenta'},
		{header: "<CENTER>Descripción</CENTER>", width: 80, sortable: true, dataIndex: 'denominacion'},
		{header: "<CENTER>Procede</CENTER>", width: 60, sortable: true, dataIndex: 'sc_cuenta', editor: new Ext.form.TextField({allowBlank: false})},
		{header: "<CENTER>Documento</CENTER>", width: 60, sortable: true, dataIndex: 'documento'},
		{header: "<CENTER>Operación</CENTER>", width: 50, sortable: true, dataIndex: 'operacion'},
		{header: "<CENTER>Monto</CENTER>", width: 40, sortable: true, dataIndex: 'monto'},
		{header: "<CENTER>Edición</CENTER>", width: 40, sortable: true, dataIndex: 'edicion'},
	]);
	
	//creando grid para los detalles de ingresos
	griddpDetallesIngresos = new Ext.grid.EditorGridPanel({
		width:930,
		height:250,
		frame:true,
		title:"<H1 align='center'>Detalle Ingresos </H1>",
		style: 'position:absolute;left:10px;top:320px',
		autoScroll:true,
		border:true,
		ds: dsDetaIngreso,
		cm: cmDetaIngreso,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
		stripeRows: true,
		viewConfig: {forceFit:true},
		tbar:[{
				text:'Agregar detalle Ingreso',
				tooltip:'Agregar',
				iconCls:'bmenuagregar',
				id:'btagreing',
				handler:AgregarIngreso
				}],
	});

//FIN DE GRID DE INGRESO 'DP'
	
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
	griddpDetallesContables = new Ext.grid.EditorGridPanel({
		width:930,
		height:250,
		frame:true,
		title:"<H1 align='center'>Detalles Contable</H1>",
		style: 'position:absolute;left:10px;top:645px',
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
				id:'btagrecon',
				handler:AgregarContable
				}],
	});
	
	//FIN DE GRID CONTABLE 'DP'

//------------------------------------FIN DE LA CREACION DE LOS GRIDS INGRESO, CONTABLE Y PRESUPUESTARIO----------------------------

//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 			INICIO DEL FORMULARIO MOVIMIENTOS DE COLOCACION
//**********************************************************************************************************************************
	//creando store para la operacion
	var operacion = [ 
					['Nota Débito','ND'], 
					['Nota Crédito','NC'],
					['Depósito','DP'],
					];	// arreglo que contiene los Documentos que se pueden controlar
	
	var stoperacion = new Ext.data.SimpleStore({
		fields : [ 'etiqueta' , 'valor' ],
		data : operacion
	});
	
	var cmbtipoperacion = new Ext.form.ComboBox({
		store:stoperacion,
		fieldLabel:'Operaci&#243;n',
		labelSeparator:'',
		editable:false,
		emptyText:'--- Seleccione ---',
		displayField:'etiqueta',
		valueField:'valor',
		id:'codope',
		width:150,
		typeAhead:true,
		triggerAction:'all',
		forceselection:true,
		binding:true,
		mode:'local',
		hiddenvalue:'',
		defaultvalue:'',
		listeners: {
					'select': function(){
						if(this.getValue()=='NC')
						{	
							Ext.getCmp('blInt').enable();
							Ext.getCmp('blNCo').enable();
							
							frmTotalIngreso.show();
							frmTotalPresupuesto.hide();
							
							if (typeof(gridncDetallesIngresos) == 'object' && gridncDetallesIngresos!= null)
							{  
							
								gridndDetallesGastos.hide();
								griddpDetallesIngresos.hide();
								gridncDetallesIngresos.store.removeAll();
								frmMovimientoColocacion.add(gridncDetallesIngresos);
								gridncDetallesIngresos.show();
							}
							
																					
							if (typeof(gridncDetallesContables) == 'object' && gridncDetallesContables != null)
							{  
								gridndDetallesContables.hide();
								griddpDetallesContables.hide();
								gridncDetallesContables.store.removeAll();
								frmMovimientoColocacion.add(gridncDetallesContables);
								gridncDetallesContables.show();
								
							}
							
							frmMovimientoColocacion.add(frmTotalIngreso);
							frmTotalIngreso.show();
							frmMovimientoColocacion.add(frmTotalContable);
							frmTotalContable.show();
							frmMovimientoColocacion.doLayout();
							
						}
						else if(this.getValue()=='ND')
						{
							Ext.getCmp('blInt').disable();
							Ext.getCmp('blNCo').enable();
							frmTotalIngreso.hide();
							frmTotalPresupuesto.show();
						
							if (typeof(gridndDetallesGastos) == 'object' && gridndDetallesGastos != null)
							{  
								gridncDetallesIngresos.hide();
								griddpDetallesIngresos.hide();
								gridndDetallesGastos.store.removeAll();
								frmMovimientoColocacion.add(gridndDetallesGastos);
								gridndDetallesGastos.show();
							}
														
							if (typeof(gridndDetallesContables) == 'object' && gridndDetallesContables != null)
							{  
								gridncDetallesContables.hide();
								griddpDetallesContables.hide();
								gridndDetallesContables.store.removeAll();
								frmMovimientoColocacion.add(gridndDetallesContables);
								gridndDetallesContables.show();
							}
							
							frmMovimientoColocacion.add(frmTotalPresupuesto);
							frmTotalPresupuesto.show();
							frmMovimientoColocacion.add(frmTotalContable);
							frmTotalContable.show();
							frmMovimientoColocacion.doLayout();
						
						}
						else if(this.getValue()=='DP')
						{	
							Ext.getCmp('blInt').disable();
							Ext.getCmp('blNCo').enable()
							frmTotalIngreso.show();
							frmTotalPresupuesto.hide();
										
							if (typeof(griddpDetallesIngresos) == 'object' && griddpDetallesIngresos != null)
							{
								gridncDetallesIngresos.hide();
								gridndDetallesGastos.hide();
								griddpDetallesIngresos.store.removeAll();
								frmMovimientoColocacion.add(griddpDetallesIngresos);
								griddpDetallesIngresos.show();		
							}
							
							if (typeof(griddpDetallesContables) == 'object' && griddpDetallesContables != null)
							{  
								gridncDetallesContables.hide();
								gridndDetallesContables.hide();
								griddpDetallesContables.store.removeAll();
								frmMovimientoColocacion.add(griddpDetallesContables);
								griddpDetallesContables.show();
							}
							
							frmMovimientoColocacion.add(frmTotalIngreso);
							frmTotalIngreso.show();
							frmMovimientoColocacion.add(frmTotalContable);
							frmTotalContable.show();
							frmMovimientoColocacion.doLayout();

						}
					}
		
				}
	});
	//fin creando store para el combo tipo operacion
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
  				{header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'codban'},
  				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'nomban'}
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
//			rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_conciliacion.php',
			rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_progpago.php',
//			rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
			parametros: "ObjSon={'operacion': 'catalogo_banco'}",
			arrfiltro:[{etiqueta:'C&#243;digo',id:'codiban',valor:'codban'},
					   {etiqueta:'Nombre',id:'nombban',valor:'nomban'}],
			posicion:'position:absolute;left:5px;top:32px',
			tittxt:'Banco',
			idtxt:'codban',
			campovalue:'codban',
			anchoetiquetatext:130,
			anchotext:150,
			anchocoltext:0.45,
			idlabel:'nomban',
			labelvalue:'nomban',
			anchocoletiqueta:0.55,
			anchoetiqueta:300,
			tipbus:'P',
			binding:'C',
			anchofieldset: 665,
			hiddenvalue:'',
			defaultvalue:'',
			allowblank:true
		});
	//fin componente para el campo banco
//----------------------------------------------------------------------------------------------------------------------------------	

//----------------------------------------------------------------------------------------------------------------------------------
	//creando store para la tipo concepto
	var tipo_concepto = [
                    	['Ninguno','NG'],
						['Cr&#233;dito','CR'], 
	            		['D&#233;bito','DB'],
						['Cheque','CH'],
						['Dep&#243;sito','DP'],
						['Retiro','RT'],
						['PAGO JUNTA LIQUIDADORA','PL']
                  		]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var sttipoconcepto = new Ext.data.SimpleStore({
		fields : ['etiqueta','valor'],
		data : tipo_concepto
	});
	//fin creando store para el combo tipo concepto

	//creando objeto combo tipo concepto
	var cmbtipoconcepto = new Ext.form.ComboBox({
		store : sttipoconcepto,
		fieldLabel : 'Concepto',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'codtipcon', // falta colocar el campo id correctamente
		width : 220,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
//*********************************************************************************************************************************
//Creacion del formulario conciliacion bancaria
	var Xpos = ((screen.width/2)-(475));
	frmMovimientoColocacion = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 980,
		height: 500,
		title: "<H1 align='center'>Movimientos de Colocaci&#243;n</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
		items: [{
				xtype:"fieldset", 
				style: 'position:absolute;left:10px;top:10px',
				border:true,
				width: 930,
				cls :'fondo',
				height: 295,
				items: [{				
						style:'position:absolute;left:15px;top:15px',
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
										id:'numerrdoc',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:false,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
										}]
								}]
						},
						{
						style:'position:absolute;left:680px;top:15px',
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
						cmbbanco.fieldsetCatalogo,
						{
						style:'position:absolute;left:15px;top:69px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Colocaci&#243;n',
										name:'colocacion',
										id:'colocacion',			//ID INCORRECTO
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true
									}]
							}]
						},
						{
						style:'position:absolute;left:311px;top:69px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								items: [{
										xtype:"button",
										id:'btnBuscarColocaciones',
										iconCls:'menubuscar',
										handler:CatalogoColocaciones
									}]
								}]
						},
						{
						style:'position:absolute;left:15px;top:96px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Cuenta Bancaria',
										name:'contable',
										id:'conmov',  //FALTA ID CORRECTO
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:false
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
								labelWidth:130,
								items: [cmbtipoperacion]
							}]
						},
						{
						style: 'position:absolute;left:15px;top:150px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items: [cmbafectacion]
							}]
						},
						{
						style:'position:absolute;left:610px;top:150px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:70,
								items: [cmbtipoconcepto]
							}]
						},
						{
						style:'position:absolute;left:15px;top:178px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Concepto Movimiento',
										name:'concepto',
										id:'codconmov',
										width:755,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true
									}]
								}]
						},
						{
						style:'position:absolute;left:15px;top:205px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Tasa',
										name:'tasa',
										id:'tasa',			//ID INCORRECTO
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true
									}]
								}]
						},
						{	
						style:'position:absolute;left:15px;top:233px',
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
						style:'position:absolute;left:46px;top:260px',			
						layout:'column',
						items: [{
								layout:"form",
								border:false,
								items: [{
										xtype:'checkboxgroup',  //EL CHECK DE NO CONTABILIZABLE DESPUES DE SELECCINARLO, DEBE PERMANECER SIEMPRE ASI, SIN PERMITIR AL USUARIO QUE LO DESCARTE
										labelSeparator:'',      //FALTA VALIDAR LOS CHECK DE MANERA QUE SE MUESTREN DEPENDIENDO DE LA OPERACION
										columns:[150,150],
										vertical:true,
										items: [
										        { boxLabel: 'Interes', id:'blInt', name: 'rb', inputValue: '1' },
										        { boxLabel: 'No Contabilizable', id:'blNCo',  name: 'rb', inputValue: '3' },
										        ]
									}]
								}]
						}]
			}]
	});	
	validarCatalogoBanco();
	//irNuevo();
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
//funcion para validar si dentro del catalogo de banco se ha seleccionado alguna entidad bancaria
	function validarCatalogoBanco(){
		var unidadOk = true;
		if(Ext.getCmp('codban').getValue()==''){
			unidadOk = false;
		}
		
		return unidadOk;
	}
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoColocaciones()
{
	//Creando el campo de buscar proveedores
	var reBuscarColoc = Ext.data.Record.create([
			{name: 'codcol'},
			{name: 'dencol'},
			{name: 'codban'},
			{name: 'tipcol'},
			{name: 'ctaban'},					//CHEQUEAR TODOS LOS ID
			{name: 'dencta'},
			{name: 'fecapr'},
			{name: 'feccie'},
			{name: 'tasint'},
			{name: 'dias'},
	]);
	                                        	
	var dsBuscarColoc =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscarColoc)
	});
	                                						
	var cmBuscarColoc = new Ext.grid.ColumnModel([ 
			{header: "<H1 align='center'>C&#243;digo</H1>", width: 45, sortable: true, dataIndex: 'codcol'},
			{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 70, sortable: true, dataIndex: 'dencol'},
			{header: "<H1 align='center'>Banco</H1>", width: 45, sortable: true, dataIndex: 'codban' },
			{header: "<H1 align='center'>Tipo de Colocaci&#243;n</H1>", width: 90, sortable: true, dataIndex: 'tipcol'},
			{header: "<H1 align='center'>Cuenta</H1>", width: 45, sortable: true, dataIndex: 'ctaban'},
			{header: "<H1 align='center'>Denominaci&#243;n Cuenta</H1>", width: 97, sortable: true, dataIndex: 'dencta'},
			{header: "<H1 align='center'>Apertura</H1>", width: 52, sortable: true, dataIndex: 'fecapr'},
			{header: "<H1 align='center'>Culminaci&#243;n</H1>", width: 65, sortable: true, dataIndex: 'feccie'},
			{header: "<H1 align='center'>Tasa Inter&#233;s</H1>", width: 65, sortable: true, dataIndex: 'tasint'},
			{header: "<H1 align='center'>D&#237;as</H1>", width: 35, sortable: true, dataIndex: 'dias'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar proveedores

	 gridBuscarColocaciones = new Ext.grid.GridPanel({
	 		width:975,
	 		height:220,
			frame:true,
			style: 'position:absolute;left:5px;top:150px',
			autoScroll:true,
			border:true,
			ds: dsBuscarColoc,
    		cm: cmBuscarColoc,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario del catalogo de proveedores
	 var frmBuscarColocaciones = new Ext.FormPanel({
		 width: 1000,
		 height: 440,
		 style: 'position:absolute;left:7px;top:0px',
		 frame: true,
		 autoScroll:false,
		 items: [{
				 xtype:"fieldset", 
				 title:'',
				 style:'position:absolute;left:15px;top:15px',
				 border:true,
				 width:955,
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
										 fieldLabel:'Cuenta',
										 name:'cuenta',
										 id:'ctaban',		//ID INCORRECTO									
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
										 fieldLabel:'Banco',
										 name:'banco',
										 id:'codbanco',		//ID INCORRECTO									
										 width: 150,
										 binding:true,
										 hiddenvalue:'',
										 defaultvalue:'',
										 autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
									 }]
						 		}]
						},
						{
						 style: 'position:absolute;left:853px;top:75px',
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
										 id: 'btnBuscarColoc',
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
											 var ctaban  = Ext.getCmp('ctaban').getValue();
											 var catnomprov  = Ext.getCmp('catnomprov').getValue();
											 var codbanco  = Ext.getCmp('codbanco').getValue();
											
					
											 var JSONObject = {
												 'operacion' : 'buscar_servicio',
												 'ctaban'    : ctaban,
												 'catnomprov' : catnomprov,
												 'codbanco'  : codbanco
												 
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
																 gridBuscarColocaciones.store.removeAll();
															 }
															 else{
																 gridBuscarColocaciones.getStore().loadData(objetoMovbco);
																//dsBuscarColoc.loadData(objetoMovbco);
															 }
														 }
													 }
												 }	
											 });
						 				}
						 			}]
				 				}]
						}]
		 		},gridBuscarColocaciones,
		 		{
				 layout:"column",
				 defaults:{border: false},
				 style:'position:absolute;left:815px;top:380px', 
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
    		title: "<H1 align='center'>Cat&#225;logo de Colocaciones</H1>",
            width:1014,
            height:468,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmBuscarColocaciones]
	
	});
	
	ventanaCatalogoProveedor.show();
}
//FIN DEL FORMULARIO CATALOGO COLOCACIONES//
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
				 cls:'fondo',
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
														
														 if(objetoMovbco!='0'){
							   								if(objetoMovbco.raiz == null || objetoMovbco.raiz ==''){
							   									Ext.MessageBox.show({
												 					title:'Advertencia',
												 					msg:'No existen datos para mostrar',
												 					buttons: Ext.Msg.OK,
												 					icon: Ext.MessageBox.WARNING
												 				});
							   									gridBuscarCtaPresup.store.removeAll();
															}
															else{
																dsBuscar.loadData(objetoMovbco);
																}
								   							}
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
function CatalogoCtaIngreso()
{
	//Creando el campo de buscar no. orden pago ministerio
	var reBuscar = Ext.data.Record.create([
	          {name: 'ctaing'}, 		//FALTA ID
			  {name: 'denom'},			//FALTA ID
			  {name: 'conta'},			//FALTA ID
			  {name: 'dispo'}			//FALTA ID
	]);
	                                        	
	var dsBuscar =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscar)
	});
	                                						
	var cmBuscar = new Ext.grid.ColumnModel([ 
	           {header: "<H1 align='center'>Cuenta</H1>", width: 60, sortable: true, dataIndex: 'ctaing'},
			   {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 80, sortable: true, dataIndex: 'denom'},
			   {header: "<H1 align='center'>Contable</H1>", width: 50, sortable: true, dataIndex: 'conta'},
			   {header: "<H1 align='center'>Disponible</H1>", width: 50, sortable: true, dataIndex: 'dispo'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar no. orden pago ministerio

	 gridBuscarCtaIngreso = new Ext.grid.GridPanel({
	 		width:750,
	 		height:200,
			frame:true,
			style: 'position:absolute;left:15px;top:160px',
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
	 var frmBuscarCtaIngreso = new Ext.FormPanel({
		 width: 800,
		 height: 430,
		 style: 'position:absolute;left:7px;top:0px',
		 frame: true,
		 autoScroll:false,
		 items: [{
				 xtype:"fieldset", 
				 title:'',
				 style: 'position:absolute;left:15px;top:15px',
				 border:true,
				 width: 750,
				 height: 120,
				 cls:'fondo',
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
						 style: 'position:absolute;left:15px;top:75px',
						 layout: "column",
						 defaults: {border: false},
						 items: [{
								 layout: "form",
								 border: false,
								 labelWidth: 100,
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
						 style: 'position:absolute;left:650px;top:75px',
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
														
														if(objetoMovbco!='0'){
							   								if(objetoMovbco.raiz == null || objetoMovbco.raiz ==''){
							   									Ext.MessageBox.show({
												 					title:'Advertencia',
												 					msg:'No existen datos para mostrar',
												 					buttons: Ext.Msg.OK,
												 					icon: Ext.MessageBox.WARNING
												 				});
							   									gridBuscarCtaIngreso.store.removeAll();
															}
															else{
																dsBuscar.loadData(objetoMovbco);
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
												 }	
											 });
								 		}
								 		}]
						 		}]
				 		}]
		 		},gridBuscarCtaIngreso,
		 		{
				 layout:"column",
				 defaults: {border: false},
				 style: 'position:absolute;left:600px;top:370px', 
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
							 ventanaCatalogoCtaIngreso.close();
						 }
						 }]
					 }]
		 		}]  
	 });
//----------------------------------------------------------------------------------------------------------------------------------	
	
	var ventanaCatalogoCtaIngreso = new Ext.Window({
    		title: "<H1 align='center'>Cat&#225;logo de Cuentas de Ingreso</H1>",
            width:814,
            height:458,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmBuscarCtaIngreso]
	
	});
	
	ventanaCatalogoCtaIngreso.show();
}
//FIN DEL FORMULARIO CATALOGO CUENTAS INGRESOS//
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
				 cls:'fondo',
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
													 'fecdes'    : fecdes,
													 'fechas'    : fechas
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
							   									gridBuscarCtaContable.store.removeAll();
															}
															else{
																dsBuscar.loadData(objetoMovbco);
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
	    	   style: 'position:absolute;left:0px;top:220px',
	    	   border:true,
	    	   width: 750,
	    	   height: 210,
	    	   cls:'fondo',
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
function AgregarIngreso()
{
	//Creacion del formulario de agregar presupuesto
	var frmAgregarIngreso = new Ext.FormPanel({
		width: 770,
		height: 290,
		style: 'position:absolute;left:7px;top:0px',
		frame: true,
		autoScroll:false,
		items:[{
	    	   xtype:"fieldset", 
	    	   title:'',
	    	   style: 'position:absolute;left:15px;top:15px',
	    	   border:true,
	    	   width: 720,
	    	   height: 210,
	    	   cls:'fondo',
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
				    				   fieldLabel:'Cuenta',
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
				    				   handler:CatalogoCtaIngreso
				    			   }]
		    	   				}]
		    	   		},									
		    	   		{
		    	   		style:'position:absolute;left:15px;top:135px',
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
				    				   name:'opeingre',
				    				   id:'catopeingre',		//ID INCORRECTO									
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
		    	   		}]
		       },
		       {
	    	   layout:"column",
	    	   defaults:{border: false},
	    	   style:'position:absolute;left:570px;top:235px', 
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
		    			   ventanaAgregarIngreso.close();
		    		   }
		    		   }]
		    	   }]
		       }]  
	});
//----------------------------------------------------------------------------------------------------------------------------------	
	var ventanaAgregarIngreso = new Ext.Window({
    		title: "<H1 align='center'>Entrada de Comprobante de Ingresos</H1>",
            width:784,
            height:318,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmAgregarIngreso]
	
	});
	ventanaAgregarIngreso.show();
}
//FIN DEL FORMULARIO AGREGAR INGRESO//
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
	limpiarFormulario(frmMovimientoColocacion);
}

function irNuevo(){
	limpiarFormulario(frmMovimientoColocacion);
//	frmMovimientoColocacion.remove(frmTotalIngreso);
//	frmMovimientoColocacion.remove(frmTotalContable);
//	frmMovimientoColocacion.remove(frmTotalPresupuesto);
	
	gridndDetallesContables.store.removeAll();
	gridndDetallesContables.hide();
//	gridndDetallesContables.destroy();
	
	gridndDetallesGastos.store.removeAll();
	gridndDetallesGastos.hide();
//	gridndDetallesGastos.destroy();
	
	griddpDetallesContables.store.removeAll();
	griddpDetallesContables.hide();
//	griddpDetallesContables.destroy();
	
	griddpDetallesIngresos.store.removeAll();
	griddpDetallesIngresos.hide();
//	griddpDetallesIngresos.destroy();
	
	gridncDetallesContables.store.removeAll();
	gridncDetallesContables.hide();
//	gridncDetallesContables.destroy();
	
	gridncDetallesIngresos.store.removeAll();
	gridncDetallesIngresos.hide();
//	gridncDetallesIngresos.destroy();
	
	limpiarFormulario(frmTotalIngreso);
	limpiarFormulario(frmTotalContable);
	limpiarFormulario(frmTotalPresupuesto);
	
//	frmTotalIngreso.hide();
//	frmTotalPresupuesto.hide();
//	frmTotalContable.hide();
	
	
	
	//Ext.getCmp('codope').setValue('NC');
}

function irBuscar(){
  
}

function irGuardar(){
	var cadjson = '';
	if(Actualizar == null) {
		cadjson      = getItems(frmMovimientoColocacion,'incluir','N',null,null);
	} 
    else {
    	cadjson      = getItems(frmMovimientoColocacion,'actualizar','N',null,null);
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
						limpiarFormulario(frmMovimientoColocacion);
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
			var cadjson = getItems(frmMovimientoColocacion,'eliminar','N',null,null);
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
								limpiarFormulario(frmMovimientoColocacion);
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


