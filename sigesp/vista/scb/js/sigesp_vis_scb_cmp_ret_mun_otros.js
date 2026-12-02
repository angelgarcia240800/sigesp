///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 08-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista otros comprobantes municipales
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//FALTA TERMINARLA
var frmModificarCmpRetencion = null;  //instancia del formulario de otros comprobantes municipales
var frmSujetoRetencion = null;
var Actualizar = null;
var btnBuscarPorImpu = null;
barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                     INICIO DEL FORMULARIO SUJETO RETENCION	
//**********************************************************************************************************************************	
	//creando store para la tipo concepto
	var filas = [
				['0','01'],
				['5','02'],
				['10','03'], 
				['15','04'],
				['20','05'],
				['30','06'],
				['35','07'],
				['40','08'],
				['45','09'],
				['50','10'],
				['55','11'],
				['60','12']
				]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stfilas = new Ext.data.SimpleStore({
	//fin creando store para el combo tipo concepto
		fields : ['etiqueta','valor'],
		data : filas
	});

	//creando objeto combo tipo concepto
	var cmbfilas = new Ext.form.ComboBox({
		store : stfilas,
		fieldLabel : 'Agregar Filas',
		labelSeparator : '',
		editable : false,
		emptyText:'- Seleccione -',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'filas',			//ID INCORRECTO
		width : 100,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//creando datastore y columnmodel para la grid de contables
	var reDetaComprobante = Ext.data.Record.create([
		{name: 'nroopera'},
		{name: 'factura'},
		{name: 'nrocontr'},
		{name: 'fecha'},
		{name: 'totsiniva'},
		{name: 'totconiva'},
		{name: 'basimpon'},				//TODOS LOS ID SON INCORRECTOS
		{name: 'porimpue'},
		{name: 'totimpue'},
		{name: 'impreten'},
		{name: 'nrodocum'},
		{name: 'nrochequ'},
		{name: 'editar'}
	]);

	var dsDetaComprobante =  new Ext.data.Store({
	reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetaComprobante )
	});
					
	var cmDetaComprobante = new Ext.grid.ColumnModel([
		{header: "<CENTER>Factura</CENTER>", width: 45, sortable: true, dataIndex: 'factura',  editor: new Ext.form.TextField({allowBlank: false})},
		{header: "<CENTER>N&#186; Control</CENTER>", width: 60, sortable: true, dataIndex: 'nrocontr',  editor: new Ext.form.TextField({allowBlank: false})},
		{header: "<CENTER>Fecha</CENTER>", width: 40, sortable: true, dataIndex: 'fecha',  editor: new Ext.form.TextField({allowBlank: false})},
		{header: "<CENTER>Total sin IVA</CENTER>", width: 60, sortable: true, dataIndex: 'totconiva',  editor: new Ext.form.TextField({allowBlank: false})},
		{header: "<CENTER>Total con IVA</CENTER>", width: 60, sortable: true, dataIndex: 'totsiniva',  editor: new Ext.form.TextField({allowBlank: false})},
		{header: "<CENTER>Base Imponible</CENTER>", width: 70, sortable: true, dataIndex: 'basimpon',  editor: new Ext.form.TextField({allowBlank: false})},
		{header: "<CENTER>Porcentaje Impuesto</CENTER>", width: 90, sortable: true, dataIndex: 'porimpue'}, //, editor: btnBuscarPorImpu
		{header: "<CENTER>Total Impuesto</CENTER>", width: 70, sortable: true, dataIndex: 'totimpue',  editor: new Ext.form.TextField({allowBlank: false})},
		{header: "<CENTER>Retenci&#243;n Municipal</CENTER>", width: 80, sortable: true, dataIndex: 'impreten'},
		{header: "<CENTER>N&#186; Solicitud de Pago</CENTER>", width: 70, sortable: true, dataIndex: 'nrodocum',  editor: new Ext.form.TextField({allowBlank: false})},
	]);

	//creando grid para los detalles contables
	gridDetalleComprobante = new Ext.grid.EditorGridPanel({
		width:1190,
		height:250,
		frame:true,
		title:"<H1 align='center'>Detalle Comprobante</H1>",
		style: 'position:absolute;left:-5px;top:150px',
		autoScroll:true,
		border:true,
		ds: dsDetaComprobante,
		cm: cmDetaComprobante,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
		stripeRows: true,
		viewConfig: {forceFit:true},
		tbar:[{
				text:'Agregar Detalle',
				tooltip:'Agregar',
				iconCls:'bmenuagregar',
				id:'btagrebie',
				handler: function(){
						}
				}],
	});
//-----------------------------------------------------------------------------------------------------------------------------------
	//creacion del formulario de datos del documento de respaldo
	frmSujetoRetencion = new Ext.FormPanel({
			width: 1200,
			height: 450,
			style: 'position:absolute;left:-5px;top:90px',
			title: "<H1 align='center'>Sujeto Retenci&#243;n</H1>",
			frame: true,
			autoScroll: true,
			items: [{
					style:'position:absolute;left:-35px;top:15px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items:[{
									xtype:"radiogroup",
									labelSeparator:'',
									columns: [150, 150],
									id:'prov_bene',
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
											}]
									}]
							}]
					},
					{
					style:'position:absolute;left:15px;top:45px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:50,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'C&#243;digo',
									name:'codprovbene',
									id:'codprovbene',		//ID INCORRECTO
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
					style:'position:absolute;left:15px;top:75px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:50,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'Nombre',
									name:'nomprovbene',
									id:'nomprovbene',		//ID INCORRECTO
									width:900,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
								}]
							}]
					},
					{
					style:'position:absolute;left:480px;top:105px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 text:'Agregar una Fila',
									 id:'btnagregar',
									 iconCls:'bmenuagregar',
									 handler: function(){
										Ext.Msg.show({
											title:'Mensaje',
											msg:'Aqui se deben agregar las filas indicadas a la grid',
											buttons: Ext.Msg.OK,
											icon: Ext.MessageBox.INFO
										});
									 }
								}]
							}]
					},
					{
					style:'position:absolute;left:620px;top:105px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:80,
							items: [cmbfilas]
						}]
					},gridDetalleComprobante]
	});
//----------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 			INICIO DEL FORMULARIO COMPROBANTE DE RETENCION
//**********************************************************************************************************************************
	//creando store para la tipo concepto
	var fecha = [
				['ENERO','01'],
				['FEBRERO','02'], 
				['MARZO','03'],
				['ABRIL','04'],
				['MAYO','05'],
				['JUNIO','06'],
				['JULIO','07'],
				['AGOSTO','08'],
				['SEPTIEMBRE','09'],
				['OCTUBRE','10'],
				['NOVIEMBRE','11'],
				['DICIEMBRE','12'],
				]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stfecha = new Ext.data.SimpleStore({
	//fin creando store para el combo tipo concepto
		fields : ['etiqueta','valor'],
		data : fecha
	});

	//creando objeto combo tipo concepto
	var cmbfecha = new Ext.form.ComboBox({
		store : stfecha,
		fieldLabel : 'Periodo',
		labelSeparator : '',
		editable : false,
		emptyText:'- Seleccione -',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'fecha',			//ID INCORRECTO
		width : 100,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
//*********************************************************************************************************************************
//Creacion del formulario comprobante de retencion
	var Xpos = ((screen.width/2)-(500));
	frmModificarCmpRetencion = new Ext.FormPanel({
	applyTo: 'formulario',
	width: 1000,
	height: 500,
	title: "<H1 align='center'>Registro Manual de Comprobante de Retenci&#243;n</H1>",
	frame: true,
	autoScroll: true,
	style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
	items: [{
			style:'position:absolute;left:20px;top:15px',
			layout:"column",
			border:false,
			items: [{
					layout:"form",
					border:false,
					labelWidth:85,
					items: [{
							 xtype:"textfield",
							 labelSeparator:'',
							 fieldLabel:'Comprobante',
							 name:'comprobante',
							 id:'cmp', 			//FALTA ID CORRECTO
							 width:150,
							 binding:true,
							 hiddenvalue:'',
							 defaultvalue:'',
							 allowBlank:true,
							 autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
						}]
					}]
			},
			{
			style:'position:absolute;left:650px;top:15px',
			layout:"column",
			border:false,
			items: [{
					layout:"form",
					border:false,
					labelWidth:50,
					items: [cmbfecha]
				}]
			},
			{				
			style:'position:absolute;left:810px;top:15px',
			layout:"column",
			border:false,
			items: [{
					layout:"form",
					border:false,
					labelWidth:10,
					items: [{
							xtype:"textfield",
							labelSeparator:'',
							name:'año',
							id:'año',			//ID INCORRECTO
							value: new Date().format('Y'),
							width:100,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true,
							disabled:true
						}]
					}]
			},
			{
			style:'position:absolute;left:20px;top:45px',
			layout:"column",
			border:false,
			items: [{
					layout:"form",
					border:false,
					labelWidth:85,
					items: [{
							xtype:"textfield",
							labelSeparator:'',
							fieldLabel:'Documento',
							name:'documento',
							id:'documento',		//ID INCORRECTO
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
			style:'position:absolute;left:270px;top:45px',
			layout:"column",
			border:false,
			items: [{
					layout:"form",
					border:false,
					items: [{
							 xtype:"button",
							 id:'btnBuscarMB',		//ID INCORRECTO
							 iconCls:'menubuscar',
							 handler: function(){ 
							 	CatalogoDocumento();
							}
						}]
					}]
			},
			frmSujetoRetencion,
			{
			style:'position:absolute;left:645px;top:301px',
			layout:"column",
			border:false,
			items:[{
					layout:"form",
					border:false,
					items:[{					
							xtype:'button',
							labelSeparator:'',
							fieldLabel:'',
							id:'btnBuscarPorcImpu',
							text:'Buscar',
							width:300,
							height:300,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							iconCls:'menubuscar',
							handler: function(){
								alert("ESTE CAMPO DEBERIA ESTAR VALIDADO POR EL CAMPO DE LA GRID BASE IMPONIBLE");
								if(Ext.getCmp('cmp').getValue()=='')
								{
									Ext.Msg.show({
										title:'Mensaje',
										msg:'Para que pueda seleccionar un cargo la Base Imponible debe ser distinta de cero',
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.INFO
										});
								}
								else{
									CatalogoPorcImpuesto();
								}
							}
						}]
					}]
			},
			{
			style:'position:absolute;left:1055px;top:301px',
			layout:"column",
			border:false,
			items:[{
					layout:"form",
					border:false,
					items:[{					
							xtype:'button',
							labelSeparator:'',
							fieldLabel:'',
							id:'btnBuscarNroCheque',
							text:'Buscar',
							width:300,
							height:300,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							iconCls:'menubuscar',
							handler: function(){
								alert("ESTE CAMPO DEBERIA ESTAR VALIDADO POR EL CAMPO CATALOGO DOCUMENTO");
								if(Ext.getCmp('documento').getValue()=='')
								{
									Ext.Msg.show({
									title:'Mensaje',
									msg:'Introduzca un n&#250;mero de documento',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.INFO
									});
								}
								else{
									CatalogoImpuRetenido();
								}
							}
					}]
				}]
			}]			   	
	});		
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
function CatalogoDocumento()
{
	//creando store para el tipo
	var tipo = 	[
				['Proveedor','P'],
				['Beneficiario','B'],
				['Ninguno','N']
				]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var sttipo = new Ext.data.SimpleStore({
		fields : ['etiqueta','valor'],
		data : tipo
	});
	//fin creando store para el combo tipo

	//creando objeto combo tipo
	var cmbtipo = new Ext.form.ComboBox({
		store : sttipo,
		fieldLabel : 'Tipo',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'codtip', // falta colocar el campo id correctamente
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local',
		listeners: {
			'select': function(){	
				if(this.getValue()=='P')
				{	
					Ext.getCmp('btnBuscarPB').enable();
				}
				else if(this.getValue()=='B')
				{
					Ext.getCmp('btnBuscarPB').enable();
				}
				else if(this.getValue()=='N')
				{
					Ext.getCmp('btnBuscarPB').enable();
				}
			}
		}
	});
	
	//creando store para el operacion
	var operacion = [
					['Todos','T'],
					['Cheque','C'],
					['Orden de Pago Directa','O']
					]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stoperacion = new Ext.data.SimpleStore({
		fields : ['etiqueta','valor'],
		data : operacion
	});
	//fin creando store para el combo operacion

	//creando objeto combo operacion
	var cmboperacion = new Ext.form.ComboBox({
		store : stoperacion,
		fieldLabel : 'Operaci&#243;n',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'codope', // falta colocar el campo id correctamente
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
	
	//Creando el campo de buscar movimientos bancarios
	var reNroCheque = Ext.data.Record.create([
	          {name: 'documento'}, 			//FALTA ID
	          {name: 'operacion'},			//FALTA ID
	          {name: 'fecha'},				//FALTA ID
	          {name: 'concepto'},			//FALTA ID
	          {name: 'monto'},				//FALTA ID
	          {name: 'montoobjret'},		//FALTA ID
			  {name: 'montoret'},			//FALTA ID
	          {name: 'procede'},			//FALTA ID
	          {name: 'voucher'},			//FALTA ID
	          {name: 'proveedor'},			//FALTA ID
	          {name: 'beneficiario'},		//FALTA ID
	          {name: 'nombre_provbene'},	//FALTA ID
	          {name: 'banco'},				//FALTA ID
	          {name: 'nombban'},			//FALTA ID
	          {name: 'cuenta'},				//FALTA ID
	          {name: 'dencta'},				//FALTA ID
	          {name: 'estatus'}				//FALTA ID
	]);
	                                        	
	var dsNroCheque =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reNroCheque)
	});
	                                						
	var cmNroCheque = new Ext.grid.ColumnModel([ 
	           new Ext.grid.CheckboxSelectionModel(),
	           {header: "<H1 align='center'>Documento</H1>", width: 55, sortable: true, dataIndex: 'documento'},
	           {header: "<H1 align='center'>Operaci&#243;n</H1>", width: 55, sortable: true, dataIndex: 'operacion'},
	           {header: "<H1 align='center'>Fecha</H1>", width: 40, sortable: true, dataIndex: 'fecha'},
	           {header: "<H1 align='center'>Concepto</H1>", width: 50, sortable: true, dataIndex: 'concepto'},
	           {header: "<H1 align='center'>Monto</H1>", width: 40, sortable: true, dataIndex: 'monto'},
	           {header: "<H1 align='center'>Monto Objeto Retenci&#243;n</H1>", width: 90, sortable: true, dataIndex: 'montoobjret'},
	           {header: "<H1 align='center'>Monto Retenci&#243;n</H1>", width: 80, sortable: true, dataIndex: 'montoret'},
			   {header: "<H1 align='center'>Procede</H1>", width: 45, sortable: true, dataIndex: 'procede'},
	           {header: "<H1 align='center'>Voucher</H1>", width: 45, sortable: true, dataIndex: 'voucher'},
	           {header: "<H1 align='center'>Proveedor</H1>", width: 55, sortable: true, dataIndex: 'proveedor'},
	           {header: "<H1 align='center'>Beneficiario</H1>", width: 60, sortable: true, dataIndex: 'beneficiario'},
	           {header: "<H1 align='center'>Nombre Proveedor / Beneficiario</H1>", width: 115, sortable: true, dataIndex: 'nombre_provbene'},
	           {header: "<H1 align='center'>Banco</H1>", width: 40, sortable: true, dataIndex: 'banco'},
	           {header: "<H1 align='center'>Nombre Banco</H1>", width: 65, sortable: true, dataIndex: 'nombban'},
	           {header: "<H1 align='center'>Cuenta</H1>", width: 45, sortable: true, dataIndex: 'cuenta'},
	           {header: "<H1 align='center'>Denominaci&#243;n Cuenta</H1>", width: 90, sortable: true, dataIndex: 'dencta'},
	           {header: "<H1 align='center'>Estatus</H1>", width: 45, sortable: true, dataIndex: 'estatus'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar movimientos bancarios

	 gridNroCheque = new Ext.grid.GridPanel({
	 		width:2000,
	 		height:200,
			frame:true,
			style: 'position:absolute;left:15px;top:150px',
			autoScroll:true,
			border:true,
			ds: dsNroCheque,
    		cm: cmNroCheque,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario del catalogo de nro cheque
	var frmBuscarDocumento = new Ext.FormPanel({
			width: 986,
			height: 472,
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:true,
			items:[{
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
									fieldLabel:'Documento',
									name:'documento',
									id:'doc',		//ID INCORRECTO									
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
								}]
							}]
					},
					{
					style:'position:absolute;left:680px;top:18px',
					layout:"column",
					border:false,
					items: [{
							xtype:'label',
							style:'font-weight:bold;border:none',
							text:'Fecha',
							id:'lblfec',
							width:200		
						}]
					},
					{
					style:'position:absolute;left:750px;top:15px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:50,
							items: [{
									 xtype:"datefield",
									 labelSeparator:'',
									 fieldLabel:'Desde',
									 name:'fechadesde',
									 id:'fecdes',			//ID INCORRECTO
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
					style:'position:absolute;left:750px;top:45px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:50,
							items: [{
									 xtype:"datefield",
									 labelSeparator:'',
									 fieldLabel:'Hasta',
									 name:'fechahasta',
									 id:'fechas',			//ID INCORRECTO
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
					style:'position:absolute;left:15px;top:45px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [cmbtipo]
						}]
					},
					{
					style:'position:absolute;left:15px;top:75px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'C&#243;digo/C&#233;dula',
									name:'codced',
									id:'codced',		//ID INCORRECTO									
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
								}]
						}]
					},
					{
					style:'position:absolute;left:280px;top:75px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 id:'btnBuscarPB',
									 iconCls:'menubuscar',
									 disabled:true,
									 handler: function(){
										if(Ext.getCmp('codtip').getValue()=='P')
										{
											CatalogoProveedores();
										}
										else if(Ext.getCmp('codtip').getValue()=='B')
										{
											CatalogoBeneficiarios();
										}
										else if(Ext.getCmp('codtip').getValue()=='N')
										{
											Ext.Msg.show({
												title:'Mensaje',
												msg:'Debe seleccionar un Proveedor / Beneficiario',
												buttons: Ext.Msg.OK,
												icon: Ext.MessageBox.INFO
											});
										}
									}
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
							items: [cmboperacion]
						}]
					},gridNroCheque,
					{
					style:'position:absolute;left:880px;top:105px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 text:'Buscar',
									 id:'btnBuscarCh',
									 iconCls:'menubuscar',
									 listeners: {
										'click': function ()
										{
											alert("AQUI SE PROCESA INFORMACION");	
										}
									}
								}]
							}]
					},
					{
					layout:"column",
					defaults:{border: false},
					style:'position:absolute;left:790px;top:350px', 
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
									ventanaCatalogoMovBan.close();
								}
							}]
						}]
					}]  
	  });
//----------------------------------------------------------------------------------------------------------------------------------	
	
	var Xposi = ((screen.width/2)-(500));
	ventanaCatalogoMovBan = new Ext.Window({
		//applyTo: 'ventana',
		style: 'position:absolute;margin-left:'+Xposi+'px;margin-top:15px;',
		title: "<H1 align='center'>Cat&#225;logo de Movimientos Bancarios</H1>",
		width:1000,
		height:500,
		//maximizable:true,
		//minimizable:true,
		modal:true,
		closable:false,
		plain: false,
		frame:true,
		autoScroll:true,
		items:[frmBuscarDocumento]
	
	});
	
	ventanaCatalogoMovBan.show();
}
//FIN DEL FORMULARIO CATALOGO DOCUMENTO//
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
															gridBuscarProveedor.store.loadData(objetoMovbco);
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
															gridBuscarBeneficiario.store.loadData(objetoMovbco);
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
function CatalogoPorcImpuesto()
{
	//Creando el campo de buscar porcentaje impuesto
	var rePorcImpuesto = Ext.data.Record.create([
	          {name: 'codporcimpu'}, 	//FALTA ID
	          {name: 'denporcimpu'},	//FALTA ID
	          {name: 'porcentaje'},		//FALTA ID
			  {name: 'formula'}			//FALTA ID
	]);
	                                        	
	var dsPorcImpuesto =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},rePorcImpuesto)
	});
	                                						
	var cmPorcImpuesto = new Ext.grid.ColumnModel([ 
	           new Ext.grid.CheckboxSelectionModel(),
	           {header: "<H1 align='center'>C&#243;digo</H1>", width: 40, sortable: true, dataIndex: 'codporcimpu'},
	           {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 80, sortable: true, dataIndex: 'denporcimpu'},
	           {header: "<H1 align='center'>Porcentaje</H1>", width: 50, sortable: true, dataIndex: 'porcentaje'},
	           {header: "<H1 align='center'>F&#243;rmula</H1>", width: 50, sortable: true, dataIndex: 'formula'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar porcentaje impuesto

	 gridPorcImpuesto = new Ext.grid.GridPanel({
	 		width:650,
	 		height:270,
			frame:true,
			style: 'position:absolute;left:15px;top:60px',
			autoScroll:true,
			border:true,
			ds: dsPorcImpuesto,
    		cm: cmPorcImpuesto,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario del catalogo de otros creditos
	var frmBuscarPorcImpuesto = new Ext.FormPanel({
			width: 700,
			height: 400,
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:false,
			items: [{
					style:'position:absolute;left:512px;top:15px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
								 xtype:"button",
								 text:'Agregar Otros Cr&#233;ditos',
								 id:'btnaceptar',
								 iconCls:'bmenuaceptar',
								 listeners: {
									'click': function ()
									{
										alert("AQUI SE PROCESA INFORMACION");	
									}
								}
							}]
						}]
					},gridPorcImpuesto,
					{
					layout:"column",
					defaults:{border: false},
					style:'position:absolute;left:500px;top:340px', 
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
										ventanaCatalogoPorcImpuesto.close();
									}
									}]
							}]
					}]  
	  });
//----------------------------------------------------------------------------------------------------------------------------------	
	
	var ventanaCatalogoPorcImpuesto = new Ext.Window({
    		title: "<H1 align='center'>Otros Cr&#233;ditos</H1>",
            width:714,
            height:428,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmBuscarPorcImpuesto]
	
	});
	
	ventanaCatalogoPorcImpuesto.show();
}
//FIN DEL FORMULARIO CATALOGO OTROS CREDITOS//
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoImpuRetenido()
{
	//Creando el campo de buscar porcentaje impuesto
	var reImpuRetenido = Ext.data.Record.create([
	          {name: 'codimpurete'}, 		//FALTA ID
	          {name: 'denimpurete'},		//FALTA ID
	          {name: 'porcentajededu'},		//FALTA ID
			  {name: 'formuladedu'}			//FALTA ID
	]);
	                                        	
	var dsImpuRetenido =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reImpuRetenido)
	});
	                                						
	var cmImpuRetenido = new Ext.grid.ColumnModel([ 
	           new Ext.grid.CheckboxSelectionModel(),
	           {header: "<H1 align='center'>C&#243;digo</H1>", width: 40, sortable: true, dataIndex: 'codimpurete'},
	           {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 80, sortable: true, dataIndex: 'denimpurete'},
	           {header: "<H1 align='center'>Porcentaje</H1>", width: 50, sortable: true, dataIndex: 'porcentajededu'},
	           {header: "<H1 align='center'>F&#243;rmula</H1>", width: 50, sortable: true, dataIndex: 'formuladedu'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar impuesto retenido

	 gridImpuRetenido = new Ext.grid.GridPanel({
	 		width:650,
	 		height:270,
			frame:true,
			style: 'position:absolute;left:15px;top:60px',
			autoScroll:true,
			border:true,
			ds: dsImpuRetenido,
    		cm: cmImpuRetenido,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario del catalogo de deducciones
	var frmBuscarImpuRetenido = new Ext.FormPanel({
			width: 700,
			height: 400,
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:false,
			items: [{
					style:'position:absolute;left:522px;top:15px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 text:'Agregar Deducciones',
									 id:'btnaceptar',
									 iconCls:'bmenuaceptar',
									 listeners: {
													'click': function ()
													{
														alert("AQUI SE PROCESA INFORMACION");	
													}
												}
									}]
							}]
					},gridImpuRetenido,
					{
					layout:"column",
					defaults:{border: false},
					style:'position:absolute;left:500px;top:340px', 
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
									ventanaCatalogoImpuRetenido.close();
								}
							}]
						}]
					}]  
	  });
//----------------------------------------------------------------------------------------------------------------------------------	
	
	var ventanaCatalogoImpuRetenido = new Ext.Window({
    		title: "<H1 align='center'>Deducciones</H1>",
            width:714,
            height:428,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmBuscarImpuRetenido]
	
	});
	
	ventanaCatalogoImpuRetenido.show();
}
//FIN DEL FORMULARIO CATALOGO DEDUCCIONES//
//----------------------------------------------------------------------------------------------------------------------------------
function irCancelar(){
	limpiarFormulario(frmModificarCmpRetencion);
}

function irNuevo(){
	limpiarFormulario(frmModificarCmpRetencion);
}

function irBuscar(){
	//creando datastore y columnmodel para el catalogo de agencias
	var registro_parametro = Ext.data.Record.create([
						{name: 'ced_bene'},
						{name: 'nombene'},
						{name: 'apebene'},
						{name: 'dirbene'},
						{name: 'sc_cuenta'},
						{name: 'rifben'},
						{name: 'telbene'},
						{name: 'celbene'},
						{name: 'email'},
						{name: 'codpai'},
						{name: 'codest'},
						{name: 'codmun'},
						{name: 'codpar'},
						{name: 'codbansig'},
						{name: 'codban'},
						{name: 'ctaban'},
						{name: 'fecregben'},
						{name: 'nacben'},
						{name: 'numpasben'},	
						{name: 'codtipcta'},
						{name: 'tipconben'},
						{name: 'codtipcta'}						
		]);	
	var dsparametro =  new Ext.data.Store({
			reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},registro_parametro)
		});						
	var colmodelcatparametro = new Ext.grid.ColumnModel([
          				{header: "Cedula", width: 30, sortable: true,   dataIndex: 'ced_bene'},
          				{header: "Nombre", width: 50, sortable: true, dataIndex: 'nombene'},
          				{header: "Apellido", width: 50, sortable: true, dataIndex: 'apebene'},
          				{header: "Direccion", width: 50, sortable: true, dataIndex: 'dirbene'}          				
        ]);
	//fin creando datastore y columnmodel para el catalogo de agencias	
	comcatparametrocla = new com.sigesp.vista.comCatalogo({
		titvencat: 'Catalogo de Beneficiarios',
		anchoformbus: 450,
		altoformbus:100,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		datosgridcat: dsparametro,
		colmodelocat: colmodelcatparametro,
		arrfiltro:[{etiqueta:'Cedula',id:'coage',valor:'ced_bene'}],
		rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_beneficiario.php',
		parametros: 'ObjSon='+Ext.util.JSON.encode({'operacion': 'catalogo_beneficiario'}),
		tipbus:'L',
		setdatastyle:'F',
		autoScroll:false,
		formulario:frmModificarCmpRetencion,
	    onAceptar:true,
	    fnOnAceptar:deshabilitarCedula
	});
	
	function deshabilitarCedula(){
		Ext.getCmp('ced_bene').disable();
	}
	comcatparametrocla.mostrarVentana();  
}

function irGuardar(){
	var cadjson = '';
	if(Actualizar == null) {
		cadjson      = getItems(frmModificarCmpRetencion,'incluir','N',null,null);
	} 
    else {
    	cadjson      = getItems(frmModificarCmpRetencion,'actualizar','N',null,null);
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
						limpiarFormulario(frmModificarCmpRetencion);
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
			var cadjson = getItems(frmModificarCmpRetencion,'eliminar','N',null,null);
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
								limpiarFormulario(frmModificarCmpRetencion);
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