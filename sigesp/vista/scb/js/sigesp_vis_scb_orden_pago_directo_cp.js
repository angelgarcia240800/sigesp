///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 19-12-2012
// * @DESARROLLADOR: ING. CARLOS ZAMBRANO
// * @DESCRIPCION: js correspondiente a la vista de orden pago directo
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmOrdenPagoDirectoCP = null;  //instancia del formulario de orden pago directo con compromiso previo
var gridDetallesContables = null;
var gridDetallesGastos = null;
var Actualizar = null;
var busco = false;
var ruta ='../../controlador/scb/sigesp_ctr_scb_orden_pago_directo_cp.php'; //rutae del controlador
var rutat ='../../controlador/scb/sigesp_ctr_scb_transferencias.php'; //rutae del controlador
var rutae ='../../controlador/scb/sigesp_ctr_scb_emision_chq.php'; //ruta del controlador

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
					['Directa','D'],
					['Avance','A'] 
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
		id : 'formapago',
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
					['Abono en Cuenta','1'],
					['Transferencia','2'],
					['Carta de Crédito','3'],
					['Título o Abono de la Deuda Pública','4'],
					['Efectivo','5']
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
		id : 'mediopago',
		width : 220,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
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
		posicion:'position:absolute;left:5px;top:69px',
		tittxt:'Fuente de Financiamiento',
		idtxt:'codfuefin',
		campovalue:'codfuefin',
		anchoetiquetatext:150,
		anchotext:100,
		anchocoltext:0.308,
		idlabel:'denfuefin',
		labelvalue:'denfuefin',
		anchocoletiqueta:0.64,
		anchoetiqueta:250,
		tipbus:'L', 
		binding:'C',
		hiddenvalue:'',
		defaultvalue:'--',
		allowblank:true
	});
	// fin componente para el campo fuente de financiamiento 
//-------------------------------------------------------------------------------------------------------------------------
	//creacion del formulario de datos del documento de respaldo
	var frmDocumentoRespaldo = new Ext.FormPanel({
			width: 920,
			height: 200,
			style: 'position:absolute;left:-10px;top:415px',
			autoScroll:false,
			items: [{
					xtype:"fieldset", 
			    	title:"Datos del Documento de Respaldo",
					style: 'position:absolute;left:10px;top:5px',
					border:true,
					width: 900,
					cls :'fondo',
					height: 145,
					items: [{
							style:'position:absolute;left:15px;top:25px',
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
											id:'tipdocres',					
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '2', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
										}]
									}]
							},
							{
							style:'position:absolute;left:300px;top:25px',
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
											id:'numdocres',								
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');"},
											listeners:{
												'blur' : function(campo)
												 {
													llenar_campo_nrodoc(campo.getValue());
												 }
											 }
										}]
									}]
							},
							{
							style:'position:absolute;left:640px;top:25px',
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
											 id:'fecordpag',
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
											id:'tipregres',
											emptyText:'CAUSADO',
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											disabled:true
										}]
									}]
							},
							comcampocatFuenteFinanc.fieldsetCatalogo,
							{
							style:'position:absolute;left:640px;top:79px',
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
											name:'codorigen',
											id:'codorigen',								
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
										}]
								}]
							},
							{
							style:'position:absolute;left:15px;top:106px',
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
							style:'position:absolute;left:300px;top:106px',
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
							style:'position:absolute;left:640px;top:106px',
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
											id:'numcontrol',								
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');"},
											listeners:{
												'blur' : function(campo)
												 {
													llenar_campo_control(campo.getValue());
												 }
											 }
											}]
									}]
							}]  
	 				}]
			
	  	});
//----------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO TOTAL PRESUPUESTO	
//**********************************************************************************************************************************
	var frmTotalPresupuesto = new Ext.FormPanel({
			width: 280,
			height: 37,
			style: 'position:absolute;left:620px;top:349px',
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
	var frmTotalContable = new Ext.FormPanel({
			width: 280,
			height: 88,
			style: 'position:absolute;left:620px;top:649px',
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
									id:'totaldebe',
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
									id:'totalhaber',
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
									id:'totaldiferencia',
									width:150,
								   }]
							}]
					}]
	});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                     			INICIO DEL FORMULARIO AUTORIZADO AL COBRO
//**********************************************************************************************************************************
	//Creando el campo de codbanco 
	var codbanco = Ext.data.Record.create([
						{name: 'codban'},
						{name: 'nomban'}
				]);
	
	var dsbanco = new Ext.data.Store({
				  	reader: new Ext.data.JsonReader({
				  	root: 'raiz',             
				  	id: "id"},codbanco)
	  			});
						
	var cmbanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'codban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'nomban'}
				]);
	//fin creando datastore y columnmodel para el catalogo de bancos 
	
	//componente campocatalogo para el campo codbanco
	cmbbanco = new com.sigesp.vista.comCampoCatalogo({
							titvencat: "<H1 align='center'>Cat&#225;logo de Bancos</H1>",
							id: 'catalogobanco',
							anchoformbus: 450,
							altoformbus:105,
							anchogrid: 450,
							altogrid: 400,
							anchoven: 500,
							altoven: 400,
							datosgridcat: dsbanco,
							colmodelocat: cmbanco,
							rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_progpago.php',
							parametros: "ObjSon={'operacion': 'catalogo_banco'}",
							arrfiltro:[{etiqueta:'C&#243;digo',id:'codiban',valor:'codban'},
									   {etiqueta:'Nombre',id:'nombban',valor:'nomban'}],
							posicion:'position:absolute;left:50px;top:42px',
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
							tipbus:'L',
							binding:'C',
							hiddenvalue:'',
							defaultvalue:'',
							allowblank:true
				});
	//fin componente para el campo codbanco
//----------------------------------------------------------------------------------------------------------------------------------
	//creando datastore y columnmodel para la grid de gastos
	var reDetaGasto = Ext.data.Record.create([
								{name: 'estadistico'},
								{name: 'programatica'},
								{name: 'compromisopre'},
								{name: 'descripcion'},
								{name: 'procede'},
								{name: 'operacion'},
								{name: 'monto'},
								{name: 'suma'},
								{name: 'codestpro1'},
								{name: 'codestpro2'},
								{name: 'codestpro3'},
								{name: 'codestpro4'},
								{name: 'codestpro5'},
								{name: 'estcla'}
							]);
							
	var dsDetaGasto =  new Ext.data.Store({
							reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetaGasto )
							});
												
	var cmDetaGasto = new Ext.grid.ColumnModel([
								new Ext.grid.CheckboxSelectionModel(),
								{header: "<CENTER>Cuenta</CENTER>", align: 'center', width: 40, sortable: true, dataIndex: 'estadistico'},
								{header: "<CENTER>Programático</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'programatica'},
								{header: "<CENTER>Documento</CENTER>", align: 'center', width: 60, sortable: true, dataIndex: 'compromisopre'},
								{header: "<CENTER>Descripción</CENTER>", align: 'center', width: 80, sortable: true, dataIndex: 'descripcion'},
								{header: "<CENTER>Procede</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'procede'},
								{header: "<CENTER>Operación</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'operacion'},
								{header: "<CENTER>Monto</CENTER>", align: 'right', width: 40, sortable: true, dataIndex: 'monto'}
							]);
														
	//creando grid para los detalles de gastos
	gridDetallesGastos = new Ext.grid.EditorGridPanel({
								width:900,
								height:250,
								frame:true,
								title:"<H1 align='center'>Detalles Presupuestarios</H1>",
								style: 'position:absolute;left:0px;top:100px',
								autoScroll:true,
								border:true,
								ds: dsDetaGasto,
								cm: cmDetaGasto,
								sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
								stripeRows: true,
								viewConfig: {forceFit:true},
								tbar:[{
										text:'Agregar detalle Compromiso',
										tooltip:'Agregar',
										iconCls:'bmenuagregar',
										id:'btagrecom',
										handler: function()
										{
											if(Ext.getCmp('fecordpag').getValue() != '')
											{
												if((Ext.getCmp('estmodordpag').getValue() != '') && (Ext.getCmp('numdoc').getValue() != '') 
												&& (Ext.getCmp('codbanori').getValue() != '') && (Ext.getCmp('codproben').getValue() != '') 
												&& (Ext.getCmp('conmov').getValue() != ''))
												{
													AgregarCompromisos();	
												}
												else
												{
													Ext.MessageBox.show({
														title:'Mensaje',
														msg:'Complete los datos del Movimiento',
														buttons: Ext.Msg.OK,
														icon: Ext.MessageBox.INFO
													});
												}
											}
											else
											{
												Ext.MessageBox.show({
													title:'Mensaje',
													msg:'La Fecha del documento de respaldo no puede ser nula',
													buttons: Ext.Msg.OK,
													icon: Ext.MessageBox.INFO
												});
											}
										}
									},
									{
									text:'Eliminar detalle Compromiso',
									tooltip:'Eliminar',
									iconCls:'remover',
									id:'btelimcom',
									handler: function()
									{
										arreglo = gridDetallesGastos.getSelectionModel().getSelections();
										arregloGas = gridDetallesGastos.getStore();
										arregloCon = gridDetallesContables.getStore();
										if(arreglo.length>0)
										{
											for(var j=arreglo.length-1; j>=0; j--)
											{
												for(var k=arregloCon.getCount()-1; k>=0; k--)
												{
													codigo = arreglo[j];
													if(arregloCon.getAt(k).get('compromisocon')==codigo.get('compromisopre'))
													{
														gridDetallesContables.getStore().remove(arregloCon.getAt(k));
													}
												}
												for(var k=arregloGas.getCount()-1; k>=0; k--)
												{
													codigo = arreglo[j];
													if(arregloGas.getAt(k).get('compromisopre')==codigo.get('compromisopre'))
													{
														gridDetallesGastos.getStore().remove(arregloGas.getAt(k));
													}
												}
													//	gridDetallesGastos.getStore().remove(arreglo[j]);
											}
													AcumularTotalesContables();
													AcumularTotalesGastos(gridDetallesGastos,'totalpresupuesto');
										}
										else
										{
											Ext.Msg.show({
												title:'Mensaje',
												msg: 'Debe seleccionar los registros a Eliminar',
												buttons: Ext.Msg.OK,
												icon: Ext.MessageBox.INFO
											});
										}
									}
									}]
							});
//-----------------------------------------------------------------------------------------------------------------------------------																						
	//creando datastore y columnmodel para la grid de contables
	var reDetaContable = Ext.data.Record.create([
								{name: 'sc_cuenta'},
								{name: 'compromisocon'},
								{name: 'descripcion'},
								{name: 'procede'},
								{name: 'operacion'},
								{name: 'monto'},
								{name: 'deduccion'},
								{name: 'montodebe'},
								{name: 'montohaber'}
							]);
						
	var dsDetaContable =  new Ext.data.Store({
							reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetaContable )
							});
												
	var cmDetaContable = new Ext.grid.ColumnModel([
								new Ext.grid.CheckboxSelectionModel(),
								{header: "<CENTER>Cuenta</CENTER>", align: 'center', width: 40, sortable: true, dataIndex: 'sc_cuenta'},
								{header: "<CENTER>Documento</CENTER>", align: 'center', width: 60, sortable: true, dataIndex: 'compromisocon'},
								{header: "<CENTER>Descripción</CENTER>", align: 'center', width: 80, sortable: true, dataIndex: 'descripcion'},
								{header: "<CENTER>Procede</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'procede'},
								{header: "<CENTER>Debe / Haber</CENTER>", align: 'center', width: 60, sortable: true, dataIndex: 'operacion'},
								{header: "<CENTER>Monto</CENTER>", align: 'right', width: 40, sortable: true, dataIndex: 'monto'},
								{header: "<CENTER>Deducción</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'deduccion'}
							]);
						
	//creando grid para los detalles contables
	gridDetallesContables = new Ext.grid.EditorGridPanel({
								width:900,
								height:250,
								frame:true,
								title:"<H1 align='center'>Detalles Contable</H1>",
								style: 'position:absolute;left:0px;top:400px',
								autoScroll:true,
								border:true,
								ds: dsDetaContable,
								cm: cmDetaContable,
								sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
								stripeRows: true,
								viewConfig: {forceFit:true},
								tbar:[{
										text:'Agregar detalle Contable',
										tooltip:'Agregar',
										iconCls:'bmenuagregar',
										id:'btagrecon',
										handler:function()
										{
      										if(gridDetallesGastos.getStore().getCount()==0)
											{
												Ext.MessageBox.show({
													title:'Mensaje',
													msg:'Debe Agregar previamente un Compromiso',
													buttons: Ext.Msg.OK,
													icon: Ext.MessageBox.INFO
												});
											}
											else
											{
												if(Ext.getCmp('fecordpag').getValue() != '')
												{
													if(Ext.getCmp('monobjret').getValue() > Ext.getCmp('monto').getValue())
													{
														Ext.MessageBox.show({
															title:'Mensaje',
															msg:'El monto objeto retención no puede ser mayor al monto',
															buttons: Ext.Msg.OK,
															icon: Ext.MessageBox.INFO
														});
													}
													else
													{
														if((Ext.getCmp('estmodordpag').getValue() != '') && (Ext.getCmp('numdoc').getValue() != '') 
														&& (Ext.getCmp('sc_cuenta').getValue() != '') && (Ext.getCmp('ctaban').getValue() != '') 
														&& (Ext.getCmp('codproben').getValue() != '') && (Ext.getCmp('conmov').getValue() != ''))
														{
															AgregarContable();
														}
														else
														{
															Ext.MessageBox.show({
																title:'Mensaje',
																msg:'Complete los datos del Movimiento',
																buttons: Ext.Msg.OK,
																icon: Ext.MessageBox.INFO
															});
														}
													}
												}
												else
												{
													Ext.MessageBox.show({
														title:'Mensaje',
														msg:'La Fecha del documento de respaldo no puede ser nula',
														buttons: Ext.Msg.OK,
														icon: Ext.MessageBox.INFO
													});
												}
											}
										}
										},
									  	{
										text:'Agregar detalle Retenciones',
										tooltip:'Agregar',
										iconCls:'bmenuagregar',
										id:'btagreded',
										handler: function()
										{
											if (Ext.getCmp('monobjret').getValue() == '')
											{
												Ext.Msg.show({
												  title:'Mensaje',
												  msg:'Indique el Monto Objeto a Retención',
												  buttons: Ext.Msg.OK,
												  icon: Ext.MessageBox.INFO
												  });
											}
											else if ((Ext.getCmp('monto').getValue() == '') || (Ext.getCmp('monobjret').getValue() == ''))
											{
												Ext.Msg.show({
												  title:'Mensaje',
												  msg:'Debe establecer el Monto y el Monto Objeto a Retención para realizar la Búsqueda',
												  buttons: Ext.Msg.OK,
												  icon: Ext.MessageBox.INFO
												  });
											}
											else
											{
												AgregarRetenciones();
											}
										}
										},
									  	{
										text:'Eliminar',
										tooltip:'Eliminar',
										iconCls:'remover',
										id:'btelimconret',
										handler: function()
										{
											arreglo = gridDetallesContables.getSelectionModel().getSelections();
											if(arreglo.length>0)
											{
												for(var j=arreglo.length-1; j>=0; j--)
												{
													gridDetallesContables.getStore().remove(arreglo[j]);
												}
		  										AcumularTotalesContables();
											}
											else
											{
												Ext.Msg.show({
													title:'Mensaje',
													msg: 'Debe seleccionar el registro a Eliminar',
													buttons: Ext.Msg.OK,
													icon: Ext.MessageBox.INFO
												});
											}
										}
										}]
							});
//-----------------------------------------------------------------------------------------------------------------------------------
	//creacion del formulario autorizado al cobro
	var frmAutorizadoCobro = new Ext.FormPanel({
			width: 920,
			height: 790,
			style: 'position:absolute;left:-10px;top:575px',
			autoScroll:false,
			items: [{
					xtype:"fieldset", 
			    	title:"Autorizado al Cobro",
					style: 'position:absolute;left:10px;top:5px',
					border:true,
					width: 900,
					cls :'fondo',
					height: 90,
					items: [{
							style:'position:absolute;left:60px;top:25px',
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
											id:'nomcob',								
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
										}]
									}]
							},
							{
							style:'position:absolute;left:600px;top:25px',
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
											id:'rifcob',								
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											allowBlank:false,
											autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '12'},
											listeners:
											{
												'blur' : function(campo)
												{
													var regExPattern = /^[JV]-\d{8}-\d$/
														if (!campo.getValue().match(regExPattern))
														{
															Ext.Msg.show({
																title:'Advertencia',
																msg: 'El formato del RIF es incorrecto, use [JGVE]-[99999999]-[9]',
																buttons: Ext.Msg.OK,
																icon: Ext.MessageBox.WARNING
															});
														}
													uf_verificar_rif(campo.getValue());
												}
											}
											}]
										}]
								},cmbbanco.fieldsetCatalogo,
								{
								style:'position:absolute;left:600px;top:52px',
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
												id:'ctacob',								
												width: 150,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'',
												autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
									}]
								},gridDetallesGastos,frmTotalPresupuesto,
								gridDetallesContables,frmTotalContable,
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
	 				}]
	});
//-----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 INICIO DEL FORMULARIO ORDEN DE PAGO DIRECTO CON COMPROMISO PREVIO
//**********************************************************************************************************************************
	//creando store para la modadlidad
	var estmodordpag = [
					['Pago a Proveedores','PP'],
					['Pago Organismo Adscritos','OA'], 
					['Fondo en Avance/Fondo en Anticipo','CM']
					]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stmodalidad = new Ext.data.SimpleStore({
	//fin creando store para el combo estmodordpag
		fields : ['etiqueta','valor'],
		data : estmodordpag
	});

	//creando objeto combo estmodordpag
	var cmbmodalidad = new Ext.form.ComboBox({
		store : stmodalidad,
		fieldLabel : 'Modalidad',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'estmodordpag',
		width : 220,
		defaultvalue:'---',
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local',
		listeners: {
		'select': function()
		{
			if (this.getValue() == 'CM')
			{	
				Ext.getCmp('estserext').disable();
			}
			else
			{
				Ext.getCmp('estserext').enable();
			}
		}
	   }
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
		id : 'conordpag',
		width : 220,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	//	disabled:true
	});
//----------------------------------------------------------------------------------------------------------------------------------
//	function validarCatalogoUnidadAdmin()
//	{
		//Creando el campo de unidad administradora 
		var unidad_admin = Ext.data.Record.create([
							{name: 'coduac'},
							{name: 'denuac'},		
							{name: 'tipuac'},		
							{name: 'resuac'}		
					]);
		
		var dsunidad_admin = new Ext.data.Store({
						reader: new Ext.data.JsonReader({
						root: 'raiz',             
						id: "id"},unidad_admin)
					});
							
		var cmunidad_admin = new Ext.grid.ColumnModel([
							{header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'coduac'},
							{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 50, sortable: true, dataIndex: 'denuac'},
							{header: "<H1 align='center'>Unidad Central</H1>", width: 35, sortable: true,   dataIndex: 'tipuac'},
							{header: "<H1 align='center'>Responsable</H1>", width: 50, sortable: true,   dataIndex: 'resuac'}
					]);
		//fin creando datastore y columnmodel para el catalogo de unidades administradoras 
		
		//componente campocatalogo para el campo codbanco
		cmbunidad_admin = new com.sigesp.vista.comCampoCatalogo({
								titvencat: "<H1 align='center'>Cat&#225;logo de Unidades Administradoras</H1>",
								id: 'catalogounidad_admin',
								anchoformbus: 450,
								altoformbus:130,
								anchogrid: 450,
								altogrid: 400,
								anchoven: 500,
								altoven: 400,
								datosgridcat: dsunidad_admin,
								colmodelocat: cmunidad_admin,
								rutacontrolador: ruta,
								parametros: "ObjSon={'operacion': 'catalogo_unidades_administradoras'",
								arrfiltro:[{etiqueta:'C&#243;digo',id:'codiuac',valor:'coduac'},
										   {etiqueta:'Denominaci&#243;n',id:'denouac',valor:'denuac'}],
								posicion:'position:absolute;left:5px;top:59px',
								tittxt:'Unidad Administradora',
								idtxt:'coduac',
								campovalue:'coduac',
								anchoetiquetatext:130,
								anchotext:150,
								anchocoltext:0.45,
								idlabel:'denuac',
								labelvalue:'denuac',
								anchocoletiqueta:0.55,
								anchoetiqueta:300,
								tipbus:'P',
								binding:'C',
								datosocultos:1,
								camposocultos:['tipuac'],
								hiddenvalue:'',
								defaultvalue:'',
								allowblank:true
					});
		//fin componente para el campo unidad administradora
	//	frmOrdenPagoDirectoCP.add(cmbunidad_admin);
	//	frmOrdenPagoDirectoCP.doLayout();
//	}
//----------------------------------------------------------------------------------------------------------------------------------	
	//Creando el campo de banco 
	var bancorig = Ext.data.Record.create([
						{name: 'codban'},
						{name: 'nomban'},		
						{name: 'ctaban'},
						{name: 'dencta'},
						{name: 'sc_cuenta'}
				]);
	
	var dsbancorig = new Ext.data.Store({
				  	reader: new Ext.data.JsonReader({
				  	root: 'raiz',             
				  	id: "id"},bancorig)
	  			});
						
	var cmbancorig = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>Banco</H1>", width: 20, sortable: true,   dataIndex: 'codban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'nomban'},
          				{header: "<H1 align='center'>Cuenta</H1>", width: 40, sortable: true,   dataIndex: 'ctaban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'dencta'}
				]);
	//fin creando datastore y columnmodel para el catalogo de bancos 
	
	//componente campocatalogo para el campo banco
	cmbbancorig = new com.sigesp.vista.comCampoCatalogo({
							titvencat: "<H1 align='center'>Cat&#225;logo de Bancos Tesoreria</H1>",
							id: 'catalogobancorigen',
							anchoformbus: 450,
							altoformbus:105,
							anchogrid: 450,
							altogrid: 400,
							anchoven: 500,
							altoven: 400,
							datosgridcat: dsbancorig,
							colmodelocat: cmbancorig,
							rutacontrolador:ruta,
							parametros: "ObjSon={'operacion': 'catalogo_banco_origen'}",
							arrfiltro:[{etiqueta:'C&#243;digo',id:'codibanori',valor:'codban'},
									   {etiqueta:'Denominaci&#243;n',id:'denobanori',valor:'nomban'}],
							posicion:'position:absolute;left:5px;top:140px',
							tittxt:'Banco Origen',
							idtxt:'codbanori',
							campovalue:'codban',
							anchoetiquetatext:130,
							anchotext:150,
							anchocoltext:0.45,
							idlabel:'nombanori',			
							labelvalue:'nomban',
							anchocoletiqueta:0.55,
							anchoetiqueta:300,
							tipbus:'L',
							binding:'C',
							hiddenvalue:'',
							defaultvalue:'',
							allowblank:true,
							datosadicionales: 1,
							camposoadicionales : [{tipo:'cadena',id:'ctaban'}, {tipo:'cadena',id:'dencta'}, {tipo:'cadena',id:'sc_cuenta'}]
				});
	//fin componente para el campo banco
//----------------------------------------------------------------------------------------------------------------------------------	
//Creacion del formulario orden pago directo con compromiso previo
	var Xpos = ((screen.width/2)-(475));
	frmOrdenPagoDirectoCP = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 950,
		height: 510,
		title: "<H1 align='center'>Orden de Pago Directa con Compromiso Previo</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
		items: [{
				xtype:"fieldset", 
				style: 'position:absolute;left:10px;top:5px',
				border:true,
				width: 900,
				cls :'fondo',
				height: 405,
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
						style:'position:absolute;left:497px;top:15px',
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
										id: 'estserext',
										inputValue:1,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'0',
										allowBlank:false,
										disabled:false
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
										id:'numdoc',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');"},
										listeners:{
										  	'blur' : function(campo)
											 {
												llenar_campo_numdoc(campo.getValue());
											 }
										}
										}]
								}]
						},
						{
						style:'position:absolute;left:680px;top:42px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:50,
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
						cmbunidad_admin.fieldsetCatalogo,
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
										fieldLabel:'Proyecto',
										name:'proyecto',
										id:'proyecto',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true
									}]
								}]
						},
						{
						style:'position:absolute;left:305px;top:96px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								items: [{
										xtype:"button",
										id:'btnBuscarProyecto',
										iconCls:'menubuscar',
										handler: function ()
										{
											if (Ext.getCmp('coduac').getValue() != "")
											{
												//creando datastore y columnmodel para el catalogo de cuentas
												var proyecto = Ext.data.Record.create([
																	{name: 'codestpro1'},
																	{name: 'denestpro1'},
																	{name: 'estcla'},
																	{name: 'uniadm'}
																]);
												 
												var dsproyecto = new Ext.data.Store({
																reader: new Ext.data.JsonReader({
																root: 'raiz',             
																id: "id"},proyecto)
															});
																	
												var cmproyecto = new Ext.grid.ColumnModel([
																	{header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true, dataIndex: 'codestpro1'},
																	{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'denestpro1'},
																	{header: "<H1 align='center'>Tipo</H1>", width: 20, sortable: true, dataIndex: 'estcla', renderer: mostrarUniAdm},
																	{header: "<H1 align='center'>Unidad Administrativa</H1>", width: 60, sortable: true, dataIndex: 'uniadm'}
																]);
												//fin creando datastore y columnmodel para el catalogo de sector 
												 
												var comCatalogoProyecto = new com.sigesp.vista.comCatalogo({
																		titvencat: "<H1 align='center'>Cat&#225;logo SECTOR</H1>",
																		id: 'catalogoproyecto',
																		anchoformbus: 450,
																		altoformbus:100,
																		anchogrid: 450,
																		altogrid: 400,
																		anchoven: 500,
																		altoven: 400,
																		datosgridcat: dsproyecto,
																		colmodelocat: cmproyecto,
																		arrfiltro:[{etiqueta:'C&#243;digo',id:'codiestpro1',valor:'codestpro1'},
																				   {etiqueta:'Denominaci&#243;n',id:'denoestpro1',valor:'denestpro1'}],
																		rutacontrolador:ruta,
																		parametros: "ObjSon={'operacion': 'catalogo_proyecto'",
																		tipbus:'LF',
																		binding:'C',
																		arrtxtfiltro:['coduac', 'tipuac'],
																		setdatastyle:'T',
																		idTextfield:'proyecto',
																		setCampo:'codestpro1',
																		datosadicionales: 1,
																		camposoadicionales : [{tipo:'cadena',id:'denestpro1'}]
																	//	idTextfield:'nombproy',
																	//	setCampo:'denestpro1'
																		});
												comCatalogoProyecto.mostrarVentana();
											}
											else 
											{
												Ext.MessageBox.show({
														title:'Mensaje',
														msg:'Debe seleccionar una Unidad Administradora',
														buttons: Ext.Msg.OK,
														icon: Ext.MessageBox.INFO
														});
											}
										}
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
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Nombre Proyecto',
										name:'nombproy',
										id:'denestpro1',
										width:735,
										binding:true,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '300', onkeypress: "return keyRestrict(event,'0123456789 abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"},
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true
									}]
								}]
						},
						cmbbancorig.fieldsetCatalogo,
						{
						style:'position:absolute;left:15px;top:177px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items: [{
										 xtype:"textfield",
										 labelSeparator:'',
										 fieldLabel:'Cuenta Origen',
										 name:'ctaorigen',
										 id:'ctaban',
										 width:200,
										 binding:true,
										 hiddenvalue:'',
										 defaultvalue:'',
										 allowBlank:true,
										 readOnly:true
									}]
							}]
						},
						{
						style:'position:absolute;left:340px;top:177px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:20,
								items: [{
										 xtype:"textfield",
										 labelSeparator:'',
										 name:'denctaorigen',
										 id:'dencta',
										 width:275,
										 binding:true,
										 hiddenvalue:'',
										 defaultvalue:'',
										 allowBlank:true,
										 readOnly:true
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
								labelWidth:130,
								items:[{
										xtype:"radiogroup",
										labelSeparator:'',
										fieldLabel:'Tipo Destino',
										columns: [110, 110, 110],
										id:'tipo_destino',
										binding:true,
										items: [{
												boxLabel: "Proveedor", 
												name: "rbstipodes", 
												inputValue: 'P', 
												listeners:
												{	
													'check': function (checkbox, checked) 
													{
														if(checked)
														{
															if(!busco)
															{
																if(status=='C' && status=='O' && status=='A')
																{
																	Ext.MessageBox.show({
																		title:'Mensaje',
																		msg:'No puede realizar esta operacion el movimiento ya fue Contabilizado o Anulado',
																		buttons: Ext.Msg.OK,
																		icon: Ext.MessageBox.INFO
																	});
																}
																else if(status=='P')
																{
																	Ext.MessageBox.show({
																		title:'Mensaje',
																		msg:'No puede realizar esta operacion el movimiento ya fue Procesado !!!',
																		buttons: Ext.Msg.OK,
																		icon: Ext.MessageBox.INFO
																	});
																}
																else
																{
																	Ext.getCmp('codproben').setValue('');
																	Ext.getCmp('nomproben').setValue('');
																	Ext.getCmp('codbanco').setValue('');
																	Ext.getCmp('nombanco').setValue('');
																	Ext.getCmp('codcuenta').setValue('');
																	Ext.getCmp('dencuenta').setValue('');
																	CatalogoProveedores();
																}
															}																		
														}
													}
												}
												},
												{
												boxLabel: "Beneficiario", 
												name: "rbstipodes", 
												inputValue: 'B',
												listeners:
												{	
													'check': function (checkbox, checked) 
													{
														if(checked)
														{
															if(!busco)
															{
																if(status=='C' && status=='O' && status=='A')
																{
																	Ext.MessageBox.show({
																		title:'Mensaje',
																		msg:'No puede realizar esta operacion el movimiento ya fue Contabilizado o Anulado',
																		buttons: Ext.Msg.OK,
																		icon: Ext.MessageBox.INFO
																	});
																}
																else if(status=='P')
																{
																	Ext.MessageBox.show({
																		title:'Mensaje',
																		msg:'No puede realizar esta operacion el movimiento ya fue Procesado !!!',
																		buttons: Ext.Msg.OK,
																		icon: Ext.MessageBox.INFO
																	});
																}
																else
																{
																	Ext.getCmp('codproben').setValue('');
																	Ext.getCmp('nomproben').setValue('');
																	Ext.getCmp('codbanco').setValue('');
																	Ext.getCmp('nombanco').setValue('');
																	Ext.getCmp('codcuenta').setValue('');
																	Ext.getCmp('dencuenta').setValue('');
																	CatalogoBeneficiarios();
																}
															}																		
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
															Ext.getCmp('nomproben').setValue('');
															Ext.getCmp('codbanco').setValue('');
															Ext.getCmp('nombanco').setValue('');
															Ext.getCmp('codcuenta').setValue('');
															Ext.getCmp('dencuenta').setValue('');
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
						style:'position:absolute;left:420px;top:204px',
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
						style:'position:absolute;left:595px;top:204px',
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
										id:'nomproben',
										width:245,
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
								labelWidth:130,
								items: [{
										 xtype:"textfield",
										 labelSeparator:'',
										 fieldLabel:'Banco',
										 name:'codbanco',
										 id:'codbanco',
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
						style:'position:absolute;left:300px;top:231px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:10,
								items: [{
										 xtype:"textfield",
										 labelSeparator:'',
										 name:'nombanco',
										 id:'nombanco',
										 width:300,
										 binding:true,
										 hiddenvalue:'',
										 defaultvalue:'',
										 allowBlank:true,
										 readOnly:true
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
								labelWidth:130,
								items: [{
										 xtype:"textfield",
										 labelSeparator:'',
										 fieldLabel:'Cuenta',
										 name:'codcuenta',
										 id:'codcuenta',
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
						style:'position:absolute;left:300px;top:258px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:10,
								items: [{
										 xtype:"textfield",
										 labelSeparator:'',
										 name:'dencuenta',
										 id:'dencuenta',
										 width:300,
										 binding:true,
										 hiddenvalue:'',
										 defaultvalue:'',
										 allowBlank:true,
										 readOnly:true
									}]
							}]
						},
						{
						style:'position:absolute;left:630px;top:258px',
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
										name:'contable',
										id:'sc_cuenta',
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
										fieldLabel:'Operaci&#243;n',
										name:'operacion',
										id:'codope',
										value:'OP',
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
						style:'position:absolute;left:390px;top:285px',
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
										emptyText:'CP',
										value:'CP',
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
						style:'position:absolute;left:640px;top:289px',
						layout:"column",
						border:false,
						items: [{
								xtype:'label',
								style:'font-weight:bold;border:none',
								text:'Causa y Paga',
								id:'lblcp',
								width:100		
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
								items: [cmbtipoconcepto]
							}]
						},
						{
						style:'position:absolute;left:497px;top:312px',			
						layout:'column',
						items: [{
								layout:"form",
								border:false,
								items: [{
										xtype:"checkbox",
										fieldLabel:'No Contabilizable',
							 			labelSeparator:'',
										id: 'estmov',
										inputValue:1,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'0',
										allowBlank:true,
									}]
								}]
						},
						{
						style:'position:absolute;left:15px;top:339px',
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
										id:'conmov',
										width:735,
										binding:true,
										hiddenvalue:'',
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '300', onkeypress: "return keyRestrict(event,'0123456789 abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"},
										defaultvalue:'',
										allowBlank:true
									}]
							}]
						},
						{	
						style:'position:absolute;left:15px;top:366px',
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
										readOnly:true,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789.');"},
										listeners:{
											'blur':function(objeto)
											{
												var numero = objeto.getValue();
												valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
												if(valor != '')
												{
													objeto.setValue(valor);
													Ext.getCmp('monobjret').setValue(valor);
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
						style:'position:absolute;left:410px;top:366px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:50,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'M.O.R.',
										name:'monobre',
										id:'monobjret',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789.');"},
										listeners:{
											'blur':function(objeto)
											{
												var numero = objeto.getValue();
												valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
												if(Ext.getCmp('monto').getValue() != '')
												{
													if(valor > Ext.getCmp('monto').getValue())
													{
														Ext.Msg.show({
														  title:'Mensaje',
														  msg:'Monto Objeto a Retención no puede ser mayor al del Movimiento',
														  buttons: Ext.Msg.OK,
														  icon: Ext.MessageBox.INFO
														  });
														Ext.getCmp('monobjret').setValue('');
													}
													else
													{
														objeto.setValue(valor);
													}
												}
												else
												{
													if(valor > Ext.getCmp('monto').getValue())
													{
														Ext.Msg.show({
														  title:'Mensaje',
														  msg:'Monto Objeto a Retención no puede ser mayor al del Movimiento',
														  buttons: Ext.Msg.OK,
														  icon: Ext.MessageBox.INFO
														  });
														Ext.getCmp('monobjret').setValue('');
													}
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
						style:'position:absolute;left:640px;top:366px',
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
										id:'monret',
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
						xtype: 'hidden',
						id: 'coduniadmsig',
						binding:true,
						defaultvalue:''
						},
						{
						xtype: 'hidden',
						id: 'tipuac',
						binding:true,
						defaultvalue:''
						},
						{
						xtype: 'hidden',
						id: 'status',
						binding:true,
						defaultvalue:'-'
						},
						{
						xtype: 'hidden',
						id: 'estciespg',
						binding:true,
						defaultvalue:'',
						allowBlank:true
						},
						{
						xtype: 'hidden',
						id: 'estciespi',
						binding:true,
						defaultvalue:'',
						allowBlank:true
						}, 
						{
						xtype: 'hidden',
						id: 'estciescg',
						binding:true,
						defaultvalue:'N',
						allowBlank:true
						},
						{
						xtype: 'hidden',
						id: 'estmodest',
						binding:true,
						defaultvalue:'',
						allowBlank:true
						},frmDocumentoRespaldo,	frmAutorizadoCobro]
			}]
	
	});		
});
//----------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
	function validarUnidadAdmin()
	{
		var unidadOk = true;
		if(Ext.getCmp('coduniadmsig').getValue()=='')
		{
			unidadOk = false;
		}
		
		return unidadOk;
	}

	function validarCartaOrden()
	{
		var unidadOk = true;
		if(Ext.getCmp('numcarord').getValue()==''){
			unidadOk = false;
		}
		
		return unidadOk;
	}
	
	function mostrarUniAdm(valor)
	{
		if (valor == 'P')
		{
			return 'Proyecto';
		}
		else if(valor == 'A')
		{
			return 'Acción';
		}
	}
	
	function mostrarEstatus(fecha2)
	{
		var fecha1 = new Date();
		fecha1 = fecha1.format(Date.patterns.fechacorta)
		
		vali=false;
		dia1 = fecha1.substr(0,2);
		mes1 = fecha1.substr(3,2);
		ano1 = fecha1.substr(6,4);
		dia2 = fecha2.substr(0,2);
		mes2 = fecha2.substr(3,2);
		ano2 = fecha2.substr(6,4);
		if (ano1 < ano2)
		{
			vali = true; 
		}
		else 
		{ 
			if (ano1 == ano2)
			{ 
				if (mes1 < mes2)
				{
					vali = true; 
				}
				else 
				{ 
					if (mes1 == mes2)
					{
						if (dia1 <= dia2)
						{
							vali = true; 
						}
					}
				} 
			} 	
		}
		if (vali)
		{
			return 'VIGENTE';
		}
		else
		{
			return 'VENCIDO';	
		}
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
		ls_documento = Ext.getCmp('numdoc').getValue();
		ldec_objret = Ext.getCmp('monobjret').getValue();
		
		var JSONObject = {
			'operacion' : 'buscar_deducciones',
			'documento' : ls_documento,
			'objret'	: ldec_objret
							}
		var ObjSon = JSON.stringify(JSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url: rutat,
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
	
	function buscarCompromisos()
	{
	//-----------------------------------------------------	DATOS DEL FORMULARIO ORDEN DE PAGO DIRECTO CON COMPROMISO PREVIO
		ls_modalidad = Ext.getCmp('estmodordpag').getValue();
		if (Ext.getCmp('estserext').checked)
		{
			ls_estserext = 1;	
		}
		else
		{
			ls_estserext = 0;	
		}
		ls_numdoc = Ext.getCmp('numdoc').getValue();
		ls_fecmov = Ext.getCmp('fecmov').getValue();
		ls_fecmov = ls_fecmov.format(Date.patterns.fechacorta);
		ls_coduac = Ext.getCmp('coduniadmsig').getValue();
		ls_denuac = Ext.getCmp('denuac').getValue();
		ls_tipuac = Ext.getCmp('tipuac').getValue();
		ls_proyecto = Ext.getCmp('proyecto').getValue();
		ls_nombproy = Ext.getCmp('denestpro1').getValue();
		ls_codbanori = Ext.getCmp('codbanori').getValue();
		ls_denctaori = Ext.getCmp('nombanori').getValue();
		ls_ctabanori = Ext.getCmp('ctaban').getValue();
		ls_denctaori = Ext.getCmp('dencta').getValue();
		if (Ext.getCmp('tipo_destino').items.items[0].checked)
		{
			var ls_provbene = 'P';
		}
		else if (Ext.getCmp('tipo_destino').items.items[1].checked)
		{
			var ls_provbene = 'B';
		}
		else if (Ext.getCmp('tipo_destino').items.items[2].checked)
		{
			var ls_provbene = 'N';
		}	
		ls_codproben = Ext.getCmp('codproben').getValue();
		ls_nomproben = Ext.getCmp('nomproben').getValue();
		ls_codbanco = Ext.getCmp('codbanco').getValue();
		ls_nombanco = Ext.getCmp('nombanco').getValue();
		ls_codcuenta = Ext.getCmp('codcuenta').getValue();
		ls_dencuenta = Ext.getCmp('dencuenta').getValue();
		ls_sccuenta = Ext.getCmp('sc_cuenta').getValue();
		ls_conordpag = Ext.getCmp('conordpag').getValue();
		if (Ext.getCmp('estmov').checked)
		{
			ls_estmov = 'L';	
		}
		else
		{
			ls_estmov = 'N';	
		}
		ls_codconmov = Ext.getCmp('conmov').getValue();
		ls_monto = Ext.getCmp('monto').getValue();
		ls_monobjret = Ext.getCmp('monobjret').getValue();
		ls_monret = Ext.getCmp('monret').getValue();	
	//----------------------------------------------------	DATOS DEL FORMULARIO DOCUMENTOS DE RESPALDO
		ls_tipdocres = Ext.getCmp('tipdocres').getValue();
		ls_numdocres = Ext.getCmp('numdocres').getValue();
		if (Ext.getCmp('fecordpag').getValue() == '')
		{
			valido = false;
			alert("Fecha del documento de respaldo no puede ser nula");
		}
		else
		{
			ls_fecordpag = Ext.getCmp('fecordpag').getValue();
			ls_fecordpag = ls_fecordpag.format(Date.patterns.fechacorta);
		}
		ls_tipregres = Ext.getCmp('tipregres').getValue();
		ls_codfuefin = Ext.getCmp('codfuefin').getValue();
		ls_denfuefin = Ext.getCmp('denfuefin').getValue();
		ls_codorigen = Ext.getCmp('codorigen').getValue();
		ls_formapago = Ext.getCmp('formapago').getValue();
		ls_mediopago = Ext.getCmp('mediopago').getValue();
		ls_numcontrol = Ext.getCmp('numcontrol').getValue();
	//-----------------------------------------------------	DATOS DEL FORMULARIO AUTORIZADO AL COBRO
		ls_codban = Ext.getCmp('codban').getValue();
		ls_nomban = Ext.getCmp('nomban').getValue();
		ls_nomcob = Ext.getCmp('nomcob').getValue();
		ls_rifcob = Ext.getCmp('rifcob').getValue();
		ls_ctacob = Ext.getCmp('ctacob').getValue();
	//---------------------------------------------------->	44 CAMPOS EN TOTAL	
		obtenerMensaje('procesar','','Buscando Datos');
		
		var JSONObject = {
			'operacion' : 'buscar_compromisos',
			'estmodordpag' : ls_modalidad,
			'extserext'	: ls_estserext,
			'numdoc' 	: ls_numdoc,
			'fecmov'	: ls_fecmov,
			'coduniadmsig'	: ls_coduac,
			'denuac' 	: ls_denuac,
			'tipuac'	: ls_tipuac,
			'proyecto' 	: ls_proyecto,
			'nombproy'	: ls_nombproy,
			'codbanori' : ls_codbanori,
			'denbanori'	: ls_denctaori,
			'ctaban' 	: ls_ctabanori,
			'dencta'	: ls_denctaori,
			'tipo_destino' : ls_provbene,
			'codproben'	: ls_codproben,
			'nomproben' : ls_nomproben,
			'codbanco'	: ls_codbanco,
			'nombanco' 	: ls_nombanco,
			'codcuenta'	: ls_codcuenta,
			'dencuenta' : ls_dencuenta,
			'sc_cuenta'	: ls_sccuenta,
			'codope' 	: 'OP',
			'codafe'	: 'CP',
			'conordpag'	: ls_conordpag,
			'estmov' 	: ls_estmov,
			'codmov'	: ls_codconmov,
			'monto' 	: ls_monto,
			'monobjret'	: ls_monobjret,
			'monret' 	: ls_monret,
			'tipdocres'	: ls_tipdocres,
			'numdocres' : ls_numdocres,
			'fecordpag'	: ls_fecordpag,
			'tipregres' : ls_tipregres,
			'codfuefin'	: ls_codfuefin,
			'denfuefin' : ls_denfuefin,
			'codorigen'	: ls_codorigen,
			'formapago' : ls_formapago,
			'mediopago'	: ls_mediopago,
			'numcontrol': ls_numcontrol,
			'codban'	: ls_codban,
			'nomban' 	: ls_nomban,
			'nomcob'	: ls_nomcob,
			'rifcob' 	: ls_rifcob,
			'ctacob'	: ls_ctacob,
			'procede'	: 'SCBOPD',
			'codtipdoc'	: '00001'
							}
							
		var ObjSon = JSON.stringify(JSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url: ruta,
			params : parametros,
			method: 'POST',
			success: function ( resultado, request)
			{
				Ext.Msg.hide();
				var datos = resultado.responseText;
				var objetoMovbco = eval('(' + datos + ')');
				if(objetoMovbco!='')
				{
					gridCompromisos.store.loadData(objetoMovbco);
				}
			}	
		});
	}
	
	function AcumularTotalesContables()
	{
		var monto = 0;
		var montodebe = 0;
		var montohaber = 0;
		gridDetallesContables.store.each(function (reDetCon)
		{
			if(reDetCon.get('operacion')=='D')
			{
				var monto = reDetCon.get('monto');
				monto = parseFloat(ue_formato_operaciones(monto));
				montodebe += monto; //nctotaldeb
			}
			else
			{
				var monto = reDetCon.get('monto');
				monto = parseFloat(ue_formato_operaciones(monto));
				montohaber += monto; //nctotalhab
			}
			monto = 0;
		});
		var diferencia = montohaber - montodebe;  //ncdif
		Ext.getCmp('totaldebe').setValue(formatoNumericoMostrar(montodebe,2,'.',',','','','-',''));
		Ext.getCmp('totalhaber').setValue(formatoNumericoMostrar(montohaber,2,'.',',','','','-',''));
		Ext.getCmp('totaldiferencia').setValue(formatoNumericoMostrar(diferencia,2,'.',',','','','-',''));
	}
	
	function AcumularTotalesGastos(grid,campo)
	{
		var monto = 0;
		var montotal = 0;
		grid.store.each(function (reDet)
		{
			var monto = reDet.get('monto');
			monto = parseFloat(ue_formato_operaciones(monto));
			montotal += monto; 
			monto = 0;
		}); //totalpresupuesto
		Ext.getCmp(campo).setValue(formatoNumericoMostrar(montotal,2,'.',',','','','-',''));
	}
	
	function llenar_campo_numdoc(campo)
	{
		var codban = Ext.getCmp('codbanori').getValue();
		var ctaban = Ext.getCmp('ctaban').getValue();
		if((codban!='')&&(ctaban!=''))
		{
			var myJSONObject = {
						"operacion" :'llenar_numdoc',
						"numdoc"    : campo
			};
			var ObjSon= JSON.stringify(myJSONObject);
			var parametros ='ObjSon='+ObjSon;
			Ext.Ajax.request({
				url: rutae,
				params: parametros,
				method: 'POST',
				success: function ( result, request ) 
				{ 
					var numdoc = result.responseText;
					if (numdoc.length != 0)
					{
						Ext.getCmp('numdoc').setValue(numdoc);
						campo=numdoc;
						comprobar_numdoc(campo,codban,ctaban,'OP');
					}
				}
			});
		}
		else
		{
			Ext.Msg.show({
				title:'Advertencia',
				msg: 'Debe existir un código de Banco y Cuenta Origen respectivamente!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.WARNING
				});
			Ext.getCmp('numdoc').setValue('');
		}
	}
	
	function llenar_campo_nrodoc(campo)
	{
		var codban = Ext.getCmp('codbanori').getValue();
		var ctaban = Ext.getCmp('ctaban').getValue();

		var myJSONObject = {
						"operacion" :'llenar_numdoc',
						"numdoc"    : campo
					};
		var ObjSon= JSON.stringify(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: rutae,
			params: parametros,
			method: 'POST',
			success: function ( result, request ) 
			{ 
				var numdoc = result.responseText;
				if (numdoc.length != 0)
				{
					if(Ext.getCmp('numdocres').setValue != '')
					{
						Ext.getCmp('numdocres').setValue(numdoc);
						campo=numdoc;
						comprobar_numdoc(campo,codban,ctaban,'OP');
					}
				}
			}
		});
	}
	
	function llenar_campo_control(campo)
	{
		var codban = Ext.getCmp('codbanori').getValue();
		var ctaban = Ext.getCmp('ctaban').getValue();

		var myJSONObject = {
						"operacion" :'llenar_numdoc',
						"numdoc"    : campo
					};
		var ObjSon= JSON.stringify(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: rutae,
			params: parametros,
			method: 'POST',
			success: function ( result, request ) 
			{ 
				var numdoc = result.responseText;
				if (numdoc.length != 0)
				{
					if(Ext.getCmp('numcontrol').setValue != '')
					{
						Ext.getCmp('numcontrol').setValue(numdoc);
						campo=numdoc;
						comprobar_numdoc(campo,codban,ctaban,'OP');
					}
				}
			}
		});
	}

	function comprobar_numdoc(numdoc,codban,ctaban,operacion)
	{
		var myJSONObject = {
						"operacion" :'comprobar_numdoc',
						"numdoc"    : numdoc,
						"codban"    : codban,
						"ctaban"    : ctaban,
						"ope" : operacion
					};
		var ObjSon= JSON.stringify(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		
		Ext.Ajax.request({
			url: rutae,
			params: parametros,
			method: 'POST',
			success: function ( result, request ) 
			{ 
				var numdoc = result.responseText;
				if (numdoc.length != 0)
				{
					Ext.Msg.show({
					title:'Advertencia',
					msg: 'Ya existe un movimiento bancario con ese número de documento!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.WARNING
					});
					Ext.getCmp('numdoc').setValue('');
				}
			}
		});
	}
	
	function uf_verificar_rif(campo)
	{
		var myJSONObject = {
				"operacion":'verificar_rif',
				"rifpro" : campo
			};
		var ObjSon= JSON.stringify(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: '../../controlador/rpc/sigesp_ctr_rpc_proveedor.php',
			params: parametros,
			method: 'POST',
			success: function ( result, request ) 
			{ 
				var codigo = result.responseText;
				if (codigo.length != 0)
				{
					Ext.Msg.show({
						title:'Advertencia',
						msg: 'El RIF ya pertenece a otro proveedor!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.WARNING
						});
					Ext.getCmp('rifpro').setValue('');
				}
			}
		});
	}
//----------------------------------------------------------------------------------------------------------------------------------
				
//---------------------------------------------------------------------------------------------------------------------------------
function CatalogoProveedores()
{			
	var reVentana = Ext.data.Record.create([
				{name: 'cod_pro'},
				{name: 'nompro'},
				{name: 'dirpro'},
				{name: 'rifpro'},
				{name: 'fecvenrnc'},
				{name: 'codban'},
				{name: 'nomban'},
				{name: 'ctaban'},
				{name: 'dencta'}
	]);
					
	var dsVentana =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	});
								
	var cmVentana = new Ext.grid.ColumnModel([
	//		new Ext.grid.CheckboxSelectionModel({singleSelect:true}),								  
			{header: "<H1 align='center'>C&#243;digo</H1>", width: 40, sortable: true, dataIndex: 'cod_pro'},
			{header: "<H1 align='center'>Nombre</H1>", width: 50, sortable: true, dataIndex: 'nompro'},
			{header: "<H1 align='center'>Direcci&#243;n</H1>", width: 50, sortable: true, dataIndex: 'dirpro'},
			{header: "<H1 align='center'>RIF</H1>", width: 40, sortable: true, dataIndex: 'rifpro'},
			{header: "<H1 align='center'>Fecha</H1>", width: 40, sortable: true, dataIndex: 'fecvenrnc'},
			{header: "<H1 align='center'>Reg. Nac. Contratistas</H1>", width: 70, sortable: true, dataIndex: 'fecvenrnc',renderer:mostrarEstatus}
	]);
		
	gridVentanaProveedor = new Ext.grid.GridPanel({
		width:650,
		height:270,
		frame:true,
		title:"",
		style: 'position:absolute;left:15px;top:200px',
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
			Ext.getCmp('codproben').setValue(registro.get('cod_pro'));
			Ext.getCmp('nomproben').setValue(registro.get('nompro'));
			Ext.getCmp('codbanco').setValue(registro.get('codban'));
			Ext.getCmp('nombanco').setValue(registro.get('nomban'));
			Ext.getCmp('codcuenta').setValue(registro.get('ctaban'));
			Ext.getCmp('dencuenta').setValue(registro.get('dencta'));
			gridVentanaProveedor.destroy();
			ventanaEstructura.destroy();
			}
		}
	});
		 
	var formVentanaCatalogo= new Ext.FormPanel({
		width: 690,
		height: 515,
		title: '',
		style: 'position:absolute;left:7px;top:0px',
		frame: true,
		autoScroll:false,
		items: [{
				xtype:"fieldset", 
				title:'Datos del Proveedor',
				style: 'position:absolute;left:15px;top:5px',
				border:true,
				height:185,
				cls: 'fondo',
				width:650,
				items:[{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:25px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 80,
								items: [{
										xtype: 'textfield',
										labelSeparator :'',
										fieldLabel: 'C&#243;digo',
										name: 'codigo',
										id: 'codi_pro',									
										width: 150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"},
										changeCheck: function(){
											var textvalor = this.getValue();
											dsVentana.filter('cod_pro',textvalor,true);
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
						style: 'position:absolute;left:15px;top:55px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 80,
								items: [{
										xtype: 'textfield',
										labelSeparator :'',
										fieldLabel: 'Nombre',
										name: 'nombre',
										id: 'nombpro',
										width: 300,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										changeCheck: function(){
											var v = this.getValue();
											act_data_store_proveedores('nompro',v);
											if(String(v) !== String(this.startValue)){
												this.fireEvent('change', this, v, this.startValue);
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
						style: 'position:absolute;left:15px;top:85px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 80,
								items: [{
										xtype: 'textfield',
										labelSeparator :'',
										fieldLabel: 'Direcci&#243;n',
										name: 'direccion',
										id: 'direcpro',
										width: 450,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										changeCheck: function(){
											var v = this.getValue();
											act_data_store_proveedores('dirpro',v);
											if(String(v) !== String(this.startValue)){
												this.fireEvent('change', this, v, this.startValue);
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
						style: 'position:absolute;left:15px;top:115px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 80,
								items: [{
										xtype: 'textfield',
										labelSeparator :'',
										fieldLabel: 'R.I.F',
										name: 'rif',
										id: 'rifprov',
										width: 150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '12'},
										changeCheck: function(){
											var v = this.getValue();
											act_data_store_proveedores('rifpro',v);
											if(String(v) !== String(this.startValue)){
												this.fireEvent('change', this, v, this.startValue);
											} 
										},							 
										initEvents : function(){
											AgregarKeyPress(this);
										},
									}]
								}]
						},
						{	
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:300px;top:119px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 400,
								items: [{
										xtype: 'label',
										text: 'El formato correcto del RIF es: [JGVE]-[99999999]-[9]',
										disabled: true
									}]
								}]
						},
						{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:145px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 80,
								items: [{
										xtype: 'datefield',
										labelSeparator :'',
										fieldLabel: 'Fecha Desde',
										name: 'fecdesde',
										id: 'fecdes',
										width: 150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'1900-01-01',
										autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
										changeCheck: function(){
											var v = this.getValue();
											act_data_store_proveedores('fecvenrnc',v);
											if(String(v) !== String(this.startValue)){
												this.fireEvent('change', this, v, this.startValue);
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
						style: 'position:absolute;left:300px;top:145px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 80,
								items: [{
										xtype: 'datefield',
										labelSeparator :'',
										fieldLabel: 'Fecha Hasta',
										name: 'fechasta',
										id: 'fechas',
										width: 150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'1900-01-01',
										autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
										changeCheck: function(){
											var v = this.getValue();
											act_data_store_proveedores('fecvenrnc',v);
											if(String(v) !== String(this.startValue)){
												this.fireEvent('change', this, v, this.startValue);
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
						style: 'position:absolute;left:560px;top:145px',
						border:false,
						items:[{
								layout:"form",
								border:false,
								items:[{					
										xtype: 'button',
										labelSeparator :'',
										fieldLabel: '',
										id: 'btnBuscarBene',
										text: 'Buscar',
										width: 300,
										height: 300,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										iconCls: 'menubuscar',
										handler: function()
										{
											if((Ext.getCmp('codi_pro').getValue() == '') && (Ext.getCmp('nombpro').getValue() == '') 
											&& (Ext.getCmp('direcpro').getValue() == '') && (Ext.getCmp('rifprov').getValue() == '')
											&& (Ext.getCmp('fecdes').getValue() == '') && (Ext.getCmp('fechas').getValue() == ''))
											{
												Ext.Msg.show({
													title:'Mensaje',
													msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
													buttons: Ext.Msg.OK,
													icon: Ext.MessageBox.INFO
												});
											}
											else{
												obtenerMensaje('procesar','','Buscando Datos');
												
												var codpro  = Ext.getCmp('codi_pro').getValue();
												var nompro  = Ext.getCmp('nombpro').getValue();
												var dirpro  = Ext.getCmp('direcpro').getValue();
												var rifpro  = Ext.getCmp('rifprov').getValue();
												if ((Ext.getCmp('fecdes').getValue() != '') && (Ext.getCmp('fechas').getValue() != '')){
													var fecdes  = Ext.getCmp('fecdes').getValue().format('Y-m-d');
													var fechas  = Ext.getCmp('fechas').getValue().format('Y-m-d');
												}
												else{
													var fecdes = Ext.getCmp('fecdes').getValue();
													var fechas  = Ext.getCmp('fechas').getValue();
												}
																
												var JSONObject = {
													'operacion'	: 'catalogo',
													'codi_pro'  : codpro,
													'nombpro'   : nompro,
													'direcpro' 	: dirpro,
													'rifprov'   : rifpro,
													'fecdes'   	: fecdes,
													'fechas' 	: fechas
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
						}]
				},gridVentanaProveedor,
				{
				layout:"column",
				defaults:{border: false},
				style:'position:absolute;left:500px;top:469px', 
				border:false,
				items:[{
						buttons: [{
							text:'Aceptar',  
							handler: function()
							{
								var registro = gridVentanaProveedor.getSelectionModel().getSelected();	        	
								if(registro!= undefined)
								{
									Ext.getCmp('codproben').setValue(registro.get('cod_pro'));
									Ext.getCmp('nomproben').setValue(registro.get('nompro'));
									Ext.getCmp('codbanco').setValue(registro.get('codban'));
									Ext.getCmp('nombanco').setValue(registro.get('nomban'));
									Ext.getCmp('codcuenta').setValue(registro.get('ctaban'));
									Ext.getCmp('dencuenta').setValue(registro.get('dencta'));
									gridVentanaProveedor.destroy();
									ventanaEstructura.destroy();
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
							text: 'Salir',
							handler: function()
							{
								ventanaEstructura.destroy();
							}
						}]
					}]
			}]
	});
	var ventanaEstructura = new Ext.Window({
		width:704,
		height:543,
		border:false,
		modal: true,
		closable:false,
		frame:true,
		title:"<H1 align='center'>Cat&#225;logo de Proveedores</H1>",
		items:[formVentanaCatalogo]
	});
	
	function act_data_store_proveedores(criterio,cadena){
		dsVentana.filter(criterio,cadena);
	}
	ventanaEstructura.show();
	}
//FIN DEL FORMULARIO CATALOGO PROVEEDORES//
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoBeneficiarios()
{			
	var reVentana = Ext.data.Record.create([
				{name: 'ced_bene'},
				{name: 'nombene'},
				{name: 'apebene'},
				{name: 'dirbene'},
				{name: 'codban'},
				{name: 'nomban'},
				{name: 'ctaban'},
				{name: 'dencta'}
	]);

	var dsVentana =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	});

	var cmVentana = new Ext.grid.ColumnModel([
			  {header: "<H1 align='center'>C&#243;digo</H1>", width: 40, sortable: true, dataIndex: 'ced_bene'},
			  {header: "<H1 align='center'>Nombre</H1>", width: 50, sortable: true, dataIndex: 'nombene'},
			  {header: "<H1 align='center'>Apellido</H1>", width: 50, sortable: true, dataIndex: 'apebene'},
			  {header: "<H1 align='center'>Direcci&#243;n</H1>", width: 50, sortable: true, dataIndex: 'dirbene'}
	]);

	gridVentanaBeneficiario = new Ext.grid.GridPanel({
		width:550,
		height:270,
		frame:true,
		title:"",
		style: 'position:absolute;left:15px;top:140px',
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
			Ext.getCmp('codproben').setValue(registro.get('ced_bene'));
			var nombre = registro.get('nombene');
			var apellido = registro.get('apebene');
			Ext.getCmp('nomproben').setValue(nombre+" "+apellido);
			Ext.getCmp('codbanco').setValue(registro.get('codban'));
			Ext.getCmp('nombanco').setValue(registro.get('nomban'));
			Ext.getCmp('codcuenta').setValue(registro.get('ctaban'));
			Ext.getCmp('dencuenta').setValue(registro.get('dencta'));
			gridVentanaBeneficiario.destroy();
			ventanaEstructura.destroy();
			}
		}
	});

	var formVentanaCatalogo= new Ext.FormPanel({
		width: 590,
		height: 462,
		title: '',
		style: 'position:absolute;left:7px;top:0px',
		frame: true,
		autoScroll:false,
		items: [{
				xtype:"fieldset", 
				title:'Datos del Beneficiario',
				style: 'position:absolute;left:15px;top:5px',
				border:true,
				height:120,
				width:550,
				cls: 'fondo',
				items:[{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:25px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 50,
								items: [{
										xtype: 'textfield',
										labelSeparator :'',
										fieldLabel: 'C&#243;digo',
										name: 'codigo',
										id: 'cedulabene',									
										width: 150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"},
										changeCheck: function(){
											var v = this.getValue();
											act_data_store_beneficiarios('ced_bene',v);
											if(String(v) !== String(this.startValue)){
												this.fireEvent('change', this, v, this.startValue);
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
						style: 'position:absolute;left:15px;top:55px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 50,
								items: [{
										xtype: 'textfield',
										labelSeparator :'',
										fieldLabel: 'Nombre',
										name: 'nombre',
										id: 'nombrebene',
										width: 350,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										changeCheck: function(){
											var v = this.getValue();
											act_data_store_beneficiarios('nombene',v);
											if(String(v) !== String(this.startValue)){
												this.fireEvent('change', this, v, this.startValue);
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
						style: 'position:absolute;left:15px;top:85px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 50,
								items: [{
										xtype: 'textfield',
										labelSeparator :'',
										fieldLabel: 'Apellido',
										name: 'apellido',
										id: 'apellidobene',
										width: 350,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										changeCheck: function(){
											var v = this.getValue();
											act_data_store_beneficiarios('apebene',v);
											if(String(v) !== String(this.startValue)){
												this.fireEvent('change', this, v, this.startValue);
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
										labelSeparator :'',
										fieldLabel: '',
										id: 'btnBuscarBene',
										text: 'Buscar',
										width: 300,
										height: 300,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										iconCls: 'menubuscar',
										handler: function(){
											if ((Ext.getCmp('cedulabene').getValue() == '') && (Ext.getCmp('nombrebene').getValue() == '') && (Ext.getCmp('apellidobene').getValue() == '')){
												Ext.Msg.show({
													title:'Mensaje',
													msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
													buttons: Ext.Msg.OK,
													icon: Ext.MessageBox.INFO
												});
											}
											else{
												obtenerMensaje('procesar','','Buscando Datos');
					
												var ced_bene  = Ext.getCmp('cedulabene').getValue();
												var nombene  = Ext.getCmp('nombrebene').getValue();
												var apebene  = Ext.getCmp('apellidobene').getValue();
					
												var JSONObject = {
														'operacion'    : 'buscarBeneficiarios',
														'cedulabene'   : ced_bene,
														'nombrebene'   : nombene,
														'apellidobene' : apebene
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
																	gridVentanaBeneficiario.store.loadData(objetoProveedores);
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
						}]
				},gridVentanaBeneficiario,
				{
				layout:"column",
				defaults:{border: false},
				style:'position:absolute;left:400px;top:412px', 
				border:false,
				items:[{
						buttons: [{
							text:'Aceptar',  
							handler: function()
							{
								var registro = gridVentanaBeneficiario.getSelectionModel().getSelected();	        	
								if(registro!= undefined)
								{
									Ext.getCmp('codproben').setValue(registro.get('ced_bene'));
									var nombre = registro.get('nombene');
									var apellido = registro.get('apebene');
									Ext.getCmp('nomproben').setValue(nombre+" "+apellido);
									Ext.getCmp('codbanco').setValue(registro.get('codban'));
									Ext.getCmp('nombanco').setValue(registro.get('nomban'));
									Ext.getCmp('codcuenta').setValue(registro.get('ctaban'));
									Ext.getCmp('dencuenta').setValue(registro.get('dencta'));
									gridVentanaBeneficiario.destroy();
									ventanaEstructura.destroy();
									Actualizar = 1;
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
							text: 'Salir',
							handler: function()
							{
								ventanaEstructura.destroy();
							}
						}]
					}]
			}]  
	});
	var ventanaEstructura = new Ext.Window({
		width:604,
		height:490,
		border:false,
		modal: true,
		closable:false,
		frame:true,
		title:"<H1 align='center'>Cat&#225;logo de Beneficiarios</H1>",
		items:[formVentanaCatalogo]
	});
	
	function act_data_store_beneficiarios(criterio,cadena)
	{
		dsVentana.filter(criterio,cadena);
	}
	ventanaEstructura.show();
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
					},
					gridBuscarCtaPresup,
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
		{name: 'sc_cuenta'},
		{name: 'denominacion'},
		{name: 'estcla'},
		{name: 'status'},	
	]);
	                                        	
	var dsBuscar =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscar)
	});
	                                						
	var cmBuscar = new Ext.grid.ColumnModel([ 
	    {header: "<H1 align='center'>Cuenta</H1>", width: 60, sortable: true, dataIndex: 'sc_cuenta'},
	    {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 100, sortable: true, dataIndex: 'denominacion'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar no. orden pago ministerio

	 gridBuscarCtaContable = new Ext.grid.GridPanel({
	 		width:755,
	 		height:235,
			frame:true,
			style: 'position:absolute;left:15px;top:110px',
			autoScroll:true,
			border:true,
			ds: dsBuscar,
    		cm: cmBuscar,
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
	 
	gridBuscarCtaContable.getView().getRowClass = function(record, index)
	{
		if(record.data.status!='S')
		{
			return 'celda-azul';
		}
		else
		{
			return 'celda_blanca';
		}
	}
	
	gridBuscarCtaContable.on({
		'rowdblclick': {
			fn: function(grid, numFila, evento)
			{
				var registro = gridBuscarCtaContable.getStore().getAt(numFila);
				if (registro.get('status') != 'S')
				{
					Ext.getCmp('ctaingre').setValue(registro.get('sc_cuenta'));
					gridBuscarCtaContable.destroy();
					ventanaCatalogoCtaContable.destroy();
				}
				else
				{
					Ext.MessageBox.show({
						title:'Mensaje',
						msg:'Debe seleccionar un registro disponible a procesar',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO,
					});
				}
			}
		}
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
				style: 'position:absolute;left:15px;top:10px',
				border:true,
				width: 755,
				height: 85,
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
										fieldLabel:'Cuenta',
										name:'cuenta',
										id:'cuenta',									
										width: 150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '25', onkeypress: "return keyRestrict(event,'0123456789');"},
										changeCheck: function(){
											var textvalor = this.getValue();
											dsBuscar.filter('sc_cuenta',textvalor,true);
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
										width: 350,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off'},
										changeCheck: function(){
											var textvalor = this.getValue();
											dsBuscar.filter('denominacion',textvalor,true);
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
						layout:"column",
						defaults: {border: false},
						style: 'position:absolute;left:660px;top:45px',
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
																							
											//busqueda de las cuentas contables
											var JSONObject = {
													'operacion'   : 'buscar_ctascont',
													'cuenta'      : Ext.getCmp('cuenta').getValue(),
													'denominacion': Ext.getCmp('denominacion').getValue()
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
														gridBuscarCtaContable.store.loadData(objetoMovbco);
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
				style: 'position:absolute;left:605px;top:350px', 
				border:false,
				items:[{
						buttons: [{
							text:'Aceptar',  
							handler: function(){
								var registro = gridBuscarCtaContable.getSelectionModel().getSelected()
								if (registro.get('status') != 'S')
								{
									Ext.getCmp('ctaingre').setValue(registro.get('sc_cuenta'));
									Ext.getCmp('estdetcon').setValue(registro.get('status'));
									gridBuscarCtaContable.destroy();
									ventanaCatalogoCtaContable.destroy();
								}
								else
								{
									Ext.MessageBox.show({
										title:'Mensaje',
										msg:'Debe seleccionar un registro disponible a procesar',
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.INFO,
									});
								}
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
function AgregarCompromisos()
{	
	//Creando el campo de fuentes de financiamiento 
	var compromiso = Ext.data.Record.create([
						{name: 'comprobante'},
						{name: 'procedencia'},
						{name: 'fecha'},
						{name: 'descripcion'},
						{name: 'total'},
				]);
	
	var dscompromiso = new Ext.data.Store({
					  reader: new Ext.data.JsonReader({
					  root: 'raiz',             
					  id: "id"},compromiso)
				});
						
	var cmcompromiso = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>Comprobante</H1>", width: 40, sortable: true,   dataIndex: 'comprobante'},
          				{header: "<H1 align='center'>Procede</H1>", width: 20, sortable: true, dataIndex: 'procedencia'},
          				{header: "<H1 align='center'>Fecha</H1>", width: 25, sortable: true,   dataIndex: 'fecha'},
          				{header: "<H1 align='center'>Descripci&#243;n</H1>", width: 80, sortable: true, dataIndex: 'descripcion'},
          				{header: "<H1 align='center'>Total</H1>", align:'right', width: 30, sortable: true, dataIndex: 'total'}
				]);
	//fin creando datastore y columnmodel para el catalogo de fuentes de financiamiento
	
	//componente campocatalogo para el campo fuentes de financiamiento
	gridCompromisos = new Ext.grid.GridPanel({
			width:745,
			height:400,
			frame:true,
			style: 'position:absolute;left:15px;top:10px',
			autoScroll:true,
			border:true,
			ds: dscompromiso,
			cm: cmcompromiso,
			stripeRows: true,
			viewConfig: {forceFit:true}
	});
		 
	var frmBuscarCompromisos= new Ext.FormPanel({
		width: 800,
		height: 480,
		title: '',
		style: 'position:absolute;left:7px;top:0px',
		frame: true,
		autoScroll:false,
		items: [{
				xtype:"fieldset", 
				title:'',
				style:'position:absolute;left:5px;top:05px',
				border:true,
				width:778,
				cls :'fondo',
				height:458,
				items: [{
						layout:"column",
						defaults: {border: false},
						style: 'position:absolute;left:596px;top:415px', 
						border:false,
						items:[{
								buttons: [{
									text:'Aceptar',  
									handler: function()
									{
										var registro = gridCompromisos.getSelectionModel().getSelected();	        	
										if(registro!= undefined)
										{
											var comp = registro.get('comprobante');
											var proc = registro.get('procedencia');
											var fech = registro.get('fecha');
											var desc = registro.get('descripcion');
											var tota = registro.get('total');
											
											if (Ext.getCmp('tipo_destino').items.items[0].checked)
											{
												var ls_provbene = 'P';
											}
											else if (Ext.getCmp('tipo_destino').items.items[1].checked)
											{
												var ls_provbene = 'B';
											}
											else if (Ext.getCmp('tipo_destino').items.items[2].checked)
											{
												var ls_provbene = 'N';
											}	
											var ls_codproben = Ext.getCmp('codproben').getValue();
											var ls_fecmov = Ext.getCmp('fecmov').getValue();
											ls_fecmov = ls_fecmov.format(Date.patterns.fechacorta);
											var ls_numdoc = Ext.getCmp('numdoc').getValue();
											var ls_sccuenta = Ext.getCmp('sc_cuenta').getValue();
																												
											var JSONObject = {
												'operacion' : 'aceptar_compromisos',
												'comprobante' : comp,
												'feccomp'	: fech,
												'procede'	: proc,
												'tipo_destino' : ls_provbene,
												'codproben'	: ls_codproben,
												'fecmov'	: ls_fecmov,
												'codtipdoc'	: '00001',
												'numdoc' 	: ls_numdoc,
												'sc_cuenta'	: ls_sccuenta,
												'codafe'	: 'CP'
																}
																				
											var ObjSon = JSON.stringify(JSONObject);
											var parametros = 'ObjSon='+ObjSon; 
											Ext.Ajax.request({
													url: ruta,
													params : parametros,
													method: 'POST',
													success: function ( resultado, request)
													{
														Ext.Msg.hide();
														var datos = resultado.responseText;
														var result = datos.split("|");
														var Compromisos = result[0];
														var Contables = result[1];
														var Debe = result[2];
														var Haber = result[3];
														var Diferencia = (Debe - Haber);
														
														var objetoOrdPagDirPRE = eval('(' + Compromisos + ')');
														if(objetoOrdPagDirPRE!='')
														{
															gridDetallesGastos.store.loadData(objetoOrdPagDirPRE);
														}
														
														var objetoOrdPagDirCON = eval('(' + Contables + ')');
														if(objetoOrdPagDirCON!='')
														{
															gridDetallesContables.store.loadData(objetoOrdPagDirCON);
														}
														Ext.getCmp('totaldebe').setValue(Debe);
														Ext.getCmp('totalhaber').setValue(Haber);
														Ext.getCmp('totaldiferencia').setValue(formatoNumericoMostrar(Diferencia,2,'.',',','','','-',''));
													}	
											});
															Ext.getCmp('totalpresupuesto').setValue(tota);
															Ext.getCmp('monto').setValue(tota);
															gridCompromisos.destroy();
															ventanaCatalogoCompromiso.destroy();
										}
										else
										{
											Ext.MessageBox.show({
												title:'Mensaje',
												msg:'Debe seleccionar un registro a procesar',
												buttons: Ext.Msg.OK,
												icon: Ext.MessageBox.INFO
											});
										 }
									}
									},
									{
										text:'Salir',
										handler:function(){
											ventanaCatalogoCompromiso.close();
										}
									}]
								}]
							},gridCompromisos]
				}]
	});
	buscarCompromisos();
	    
	var ventanaCatalogoCompromiso = new Ext.Window({
		width:814,
		height:510,
		border:false,
		modal: true,
		closable:false,
		frame:true,
		title:"<H1 align='center'>B&#250;scar Compromisos</H1>",
		items: [frmBuscarCompromisos],
	});
	ventanaCatalogoCompromiso.show();
}
//FIN DEL FORMULARIO AGREGAR PRESUPUESTO//
//----------------------------------------------------------------------------------------------------------------------------------
function AgregarContable()
{
	//creando store para la operacion
	var operacontable = [
                    	['Debe','D'],
						['Haber','H']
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
		height: 290,
		style: 'position:absolute;left:7px;top:0px',
		frame: true,
		autoScroll:false,
		items:[{
				xtype:"fieldset", 
				title:'',
				style: 'position:absolute;left:15px;top:15px',
				border:true,
				cls: 'fondo',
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
										readOnly:true,
										value:Ext.getCmp('numdoc').getValue(),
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
								width: 350,
								value:Ext.getCmp('conmov').getValue(),
								autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789 abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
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
								readOnly:true,
								value:'SCBMOV'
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
								autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '25', onkeypress: "return keyRestrict(event,'0123456789');"}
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
				xtype: 'hidden',
				id: 'estdetcon',
				binding:true,
				defaultvalue:'-'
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
								autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789.');"},
								listeners:{
									'blur':function(objeto)
									{
										var numero = objeto.getValue();
										valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
										objeto.setValue(valor);
									  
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
									handler: function()
									{
										if(Ext.getCmp('ctaingre').getValue()=='' || Ext.getCmp('codopecont').getValue()=='')  
										{
											Ext.Msg.show({
												title:'Mensaje',
												msg:'Debe completar todos los datos',
												buttons: Ext.Msg.OK,
												icon: Ext.MessageBox.INFO
											});
										}
										else
										{
											if(Ext.getCmp('catmoningre').getValue()!='')
											{
												var reDetCon = Ext.data.Record.create([
													 {name: 'sc_cuenta'}, 
													 {name: 'compromisocon'},
													 {name: 'descripcion'},
													 {name: 'procede'},
													 {name: 'operacion'},
													 {name: 'monto'},
													 {name: 'deduccion'},
													 {name: 'estatus'}
												]);
												
												if(Ext.getCmp('codopecont').getValue()!='')
												{
													valor = Ext.getCmp('codopecont').getValue();
													alert(valor);
												}
												
												if(gridDetallesContables.getStore().getCount()==0)
												{
													var detconunoInt = new reDetCon({
														'sc_cuenta':Ext.getCmp('ctaingre').getValue(),
														'compromisocon':Ext.getCmp('agrdocingre').getValue(),
														'descripcion':Ext.getCmp('catdesingre').getValue(),
														'procede':Ext.getCmp('catproingre').getValue(),
														'operacion':valor,
														'monto':Ext.getCmp('catmoningre').getValue(),
														'deduccion':'00000',
														'status':Ext.getCmp('estdetcon').getValue()
													});
													gridDetallesContables.store.insert(0,detconunoInt);
													var detcondosInt = new reDetCon({
														'sc_cuenta':Ext.getCmp('sc_cuenta').getValue(),
														'compromisocon':Ext.getCmp('agrdocingre').getValue(),
														'descripcion':Ext.getCmp('catdesingre').getValue(),
														'procede':Ext.getCmp('catproingre').getValue(),
														'operacion':'H',
														'monto':Ext.getCmp('monto').getValue(),
														'deduccion':'00000',
														'status':Ext.getCmp('status').getValue()
													});
													gridDetallesContables.store.insert(0,detcondosInt);
												}
												else{
													var detconInt = new reDetCon({
															'sc_cuenta':Ext.getCmp('ctaingre').getValue(),
															'compromisocon':Ext.getCmp('agrdocingre').getValue(),
															'descripcion':Ext.getCmp('catdesingre').getValue(),
															'procede':Ext.getCmp('catproingre').getValue(),
															'operacion':valor,
															'monto':Ext.getCmp('catmoningre').getValue(),
															'deduccion':'00000',
															'status':Ext.getCmp('estdetcon').getValue()
													});
													if(validarExistenciaRegistroGrid(detconInt,gridDetallesContables,'sc_cuenta','sc_cuenta',false)){
														gridDetallesContables.store.insert(0,detconInt);
													}
													else{
														var existe = false;
														gridDetallesContables.store.each(function (reDetCon){
															if(reDetCon.get('sc_cuenta')==Ext.getCmp('ctaingre').getValue()){
																if(reDetCon.get('operacion')==valor){
																	existe = true;
																	var montouno = parseFloat(ue_formato_operaciones(reDetCon.get('monto')));
																	var montodos = parseFloat(ue_formato_operaciones(Ext.getCmp('catmoningre').getValue()));
																	reDetCon.set('monto',formatoNumericoMostrar(montouno+montodos,2,'.',',','','','-',''));
																}
															} 
														})
														if(!existe){
															gridDetallesContables.store.insert(0,detconInt);
														}
													}
												}
												AcumularTotalesContables();
												ventanaAgregarContable.close();
											}
											else{
												alert("SE DEBE INGRESAR EL MONTO");
											}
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
									id:'btneliminar',
									iconCls:'menueliminar',
									listeners: {
										'click': function ()
										{
											ventanaAgregarContable.close();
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
									id:'fechaactual',			
									value: Ext.getCmp('fecmov').getValue().format('d-m-Y'),
									width:150,
									autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
								}]
							}]
					}]
			}]  
	});
//----------------------------------------------------------------------------------------------------------------------------------	
	var ventanaAgregarContable = new Ext.Window({
    		title: "<H1 align='center'>Entrada de Movimientos Contables</H1>",
            width:784,
            height:320,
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
function AgregarRetenciones()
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
	'rowselect': 
	{
		fn: function(grid, numFila, registro)
		{
			if (Ext.getCmp('monobjret').getValue() == registro.get('objret'))
			{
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
					url : rutat,
					params : parametros,
					method: 'POST',
					success: function ( resultado, request)
					{
						Ext.Msg.hide();
						var datos = resultado.responseText;
						if(datos!='')
						{
							datos = parseFloat(ue_formato_operaciones(datos));
							registro.set('montoret',formatoNumericoMostrar(datos,2,'.',',','','','-',''));
							total = total + datos;
							Ext.getCmp('totret').setValue(formatoNumericoMostrar(total,2,'.',',','','','-',''));
						}
					}	
				});
			}
			else
			{
				var monobjret = parseFloat(ue_formato_operaciones(registro.get('objret')));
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
							datos = parseFloat(ue_formato_operaciones(datos));
							registro.set('montoret',formatoNumericoMostrar(datos,2,'.',',','','','-',''));
							total = parseFloat(total) + parseFloat(datos);
							Ext.getCmp('totret').setValue(formatoNumericoMostrar(total,2,'.',',','','','-',''));
						}
					}	
				});
			}
		}
	},
	'rowdeselect': 
	{
		fn: function(grid, numFila, registro)
		{
			var montoret = registro.get('montoret');
			var	total = Ext.getCmp('totret').getValue(formatoNumericoMostrar(total,2,'.',',','','','-',''));
			total = total - montoret;		
			registro.set('montoret',formatoNumericoMostrar(0,2,'.',',','','','-',''));
			Ext.getCmp('totret').setValue(formatoNumericoMostrar(total,2,'.',',','','','-',''));
		}
	}
	});

	var cmBuscarDedu = new Ext.grid.ColumnModel([ 
				smBuscarDedu,
				{header: "<CENTER>Documento</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'documento'},
				{header: "<CENTER>Denominaci&#243;n</CENTER>", align: 'center', width: 80, sortable: true, dataIndex: 'dended'},
				{header: "<CENTER>Monto Objeto Retenci&#243;n</CENTER>", align: 'center', width: 70, sortable: true, dataIndex: 'objret', editor: new Ext.form.NumberField({allowBlank: false})},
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
			stripeRows: true,
			viewConfig: {forceFit:true}
	});
	 
	gridBuscarDeduccion.on('afteredit', function(Obj)
	{
		var registro = Obj.record;
		var objeto = registro.get('objret');
		if(objeto!='')
		{
			objeto = parseFloat(ue_formato_operaciones(objeto)); 
		}
		registro.set('objret',formatoNumericoMostrar(objeto,2,'.',',','','','-',''));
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
											value: Ext.getCmp('numdoc').getValue(),									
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
								handler: function()
								{
									var arrRegistro = gridBuscarDeduccion.getSelectionModel().getSelections();
									if(arrRegistro != undefined)
									{
										var acumMonto = 0;
										var documento = Ext.getCmp('numdoc').getValue();
										var reDeduccion = Ext.data.Record.create([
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
						
										for(var i = 0; i < arrRegistro.length; i++) 
										{
											var retencion = arrRegistro[i];
											var retencionI = new reDeduccion({
												'sc_cuenta' : retencion.get('sc_cuenta'),
												'compromisocon' : Ext.getCmp('numdoc').getValue(),
												'descripcion' : retencion.get('dended'),
												'procede' : 'SCBOPD',
												'operacion' : 'H',
												'monto' : retencion.get('montoret'),
												'deduccion' :retencion.get('codded')
											});
											
											gridDetallesContables.store.each(function(reDetaContable)
											{									 
												if((reDetaContable.get('compromisocon') == retencion.get('documento')) && (reDetaContable.get('operacion') == 'H'))
												{
													monto_cont = parseFloat(ue_formato_operaciones(reDetaContable.get('monto')));
													monto_rete = parseFloat(ue_formato_operaciones(Ext.getCmp('totret').getValue()));
													valor = monto_cont - monto_rete;
													reDetaContable.set('monto',formatoNumericoMostrar(valor,2,'.',',','','','-',''));
												}
												
											});
											gridDetallesContables.store.insert(0,retencionI);
										}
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
							handler:function()
							{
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
//FIN DEL FORMULARIO CATALOGO DEDUCCIONES//
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  							BOTONES 
//**********************************************************************************************************************************
function irCancelar(){
	limpiarFormulario(frmOrdenPagoDirectoCP);
}

function irNuevo(){
	limpiarFormulario(frmOrdenPagoDirectoCP);
	gridDetallesGastos.store.removeAll();
	gridDetallesContables.store.removeAll();
	busco = false;
	Actualizar = false;
}

function irBuscar()
{	
	var estatus = [ 
 		['Ninguno','-'], 
 		['No Contabilizado','N'],
 		['Contabilizado','C'],
 		['No Contabilizable','L'],
 		['Anulado','A'],
 		['Original','O']
 		];// arreglo que contiene los Documentos que se pueden controlar
 		
 	var stestatus = new Ext.data.SimpleStore({
 		fields : [ 'etiqueta' , 'valor' ],
 		data : estatus
 	});
 		
 	var cmbestatus = new Ext.form.ComboBox({
 		store:stestatus,
 		fieldLabel:'Estatus',
 		labelSeparator:'',
 		editable:false,
 		emptyText:'--- Seleccione ---',
 		displayField:'etiqueta',
 		valueField:'valor',
 		id:'estatus',
 		width:150,
 		typeAhead:true,
 		triggerAction:'all',
 		forceselection:true,
 		mode:'local',
 	});

	//Creando Simpledatastore y columnmodel para el tipo 
    var arregloDestino = [
         ['-','Ninguno'],
         ['P','PROVEEDOR'],
         ['B','BENEFICIARIO']
    ];// Arreglo que contiene los Documentos que se pueden controlar

	var dsDestino = new Ext.data.SimpleStore({
	   fields: ['codigo', 'denominacion'],
	   data : arregloDestino // Se asocian los documentos disponibles
	});
	
	//Creando datastore y columnmodel para el catalogo de orden de compra
	var reVentana = Ext.data.Record.create([
	          {name: 'estmodordpag'},
			  {name: 'estserext'},
			  {name: 'numdoc'},
			  {name: 'coduniadmsig'},
			  {name: 'codestprosig'},
			  {name: 'denestpro1'},
			  {name: 'denuac'},
	          {name: 'codope'},
	          {name: 'fecmov'},
	          {name: 'conmov'},
	          {name: 'monto'},
	          {name: 'monobjret'},
	          {name: 'monret'},
	          {name: 'procede'},
	          {name: 'chevau'},
	          {name: 'cod_pro'},
	          {name: 'ced_bene'},
	          {name: 'sc_cuenta'},
	          {name: 'nomproben'},
	          {name: 'codban'},
	          {name: 'nomban'},
	          {name: 'ctaban'},
	          {name: 'dencta'},
	          {name: 'estmov'},
	          {name: 'tipo_destino'},
	          {name: 'numordpagmin'},
			  {name: 'bancopro'},
			  {name: 'cuentapro'},
			  {name: 'bancoben'},
			  {name: 'cuentaben'},
	          {name: 'conmov'},
	          {name: 'conanu'},
	          {name: 'codtipfon'},
	          {name: 'dentipfon'},
	          {name: 'codfuefin'},
			  {name: 'denfuefin'},
	          {name: 'numcarord'},
			  {name: 'tipdocressig'},
			  {name: 'numdocressig'},
			  {name: 'fecordpagsig'},
			  {name: 'forpagsig'},
			  {name: 'medpagsig'},
			  {name: 'nrocontrolop'},
			  {name: 'nombenaut'},
			  {name: 'rifbenaut'},
			  {name: 'codbanaut'},
			  {name: 'ctabanaut'},
			  {name: 'nombanaut'}
	]);
		                                        	
	var dsVentana =  new Ext.data.Store({
	         reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	});
		                                						
	var cmVentana = new Ext.grid.ColumnModel([ 
		     {header: "<H1 align='center'>Documento</H1>", width: 50, sortable: true, dataIndex: 'numdoc'},
		     {header: "<H1 align='center'>Operaci&#243;n</H1>", width: 20, sortable: true, dataIndex: 'codope', renderer: mostrarOperacion},
		     {header: "<H1 align='center'>Fecha</H1>", width: 30, sortable: true, dataIndex: 'fecmov'},
		     {header: "<H1 align='center'>Concepto</H1>", width: 40, sortable: true, dataIndex: 'conmov'},
			 {header: "<H1 align='center'>Monto</H1>", width: 30, sortable: true, dataIndex: 'monto'},
		     {header: "<H1 align='center'>Monto <br> Obj.Ret.</H1>", width: 40, sortable: true, dataIndex: 'monobjret'},
		     {header: "<H1 align='center'>Monto <br> Ret.</H1>", width: 30, sortable: true, dataIndex: 'monret'},
		     {header: "<H1 align='center'>Procede</H1>", width: 30, sortable: true, dataIndex: 'procede'},
			 {header: "<H1 align='center'>Voucher</H1>", width: 40, sortable: true, dataIndex: 'chevau'},
			 {header: "<H1 align='center'>Proveedor</H1>", width: 40, sortable: true, dataIndex: 'cod_pro'},
			 {header: "<H1 align='center'>Beneficiario</H1>", width: 40, sortable: true, dataIndex: 'ced_bene'},
		     {header: "<H1 align='center'>Nombre <br> Prov./Benef.</H1>", width: 60, sortable: true, dataIndex: 'nomproben'},
		     {header: "<H1 align='center'>Banco</H1>", width: 25, sortable: true, dataIndex: 'codban'},
		     {header: "<H1 align='center'>Nombre <br> Banco</H1>", width: 30, sortable: true, dataIndex: 'nomban'},
		     {header: "<H1 align='center'>Cuenta</H1>", width: 25, sortable: true, dataIndex: 'ctaban'},
		     {header: "<H1 align='center'>Denominaci&#243;n <br> Cuenta</H1>", width: 60, sortable: true, dataIndex: 'dencta'},
		     {header: "<H1 align='center'>Estatus</H1>", width: 30, sortable: true, dataIndex: 'estmov', renderer: mostrarEstatus},
		     {header: "<H1 align='center'>Carta <br> Orden</H1>", width: 30, sortable: true, dataIndex: 'numcarord'}
	]);
		 
	//Creando grid para el catalogo de orden de compra
	var gridVentanaCatalogo = new Ext.grid.GridPanel({
		width:928,
		height:250,
		frame:true,
		style: 'position:absolute;left:5px;top:170px',
		autoScroll:true,
		border:true,
		ds: dsVentana,
		cm: cmVentana,
		stripeRows: true,
		viewConfig: {forceFit:true}
	});
	
	gridVentanaCatalogo.on({
		'rowdblclick': {
			fn: function(grid, numFila, evento)
			{
		    	var registro = gridVentanaCatalogo.getStore().getAt(numFila);
		    	busco = true;
		    	if(registro!=undefined)
				{
					setDataFrom(frmOrdenPagoDirectoCP,registro);
					Ext.getCmp('codbanori').setValue(registro.get('codban'));
					Ext.getCmp('nombanori').setValue(registro.get('denban'));
					Ext.getCmp('estmodordpag').setValue(registro.get('estmodordpag'));
					Ext.getCmp('coduac').setValue(registro.get('coduniadmsig'));
					Ext.getCmp('proyecto').setValue(registro.get('codestprosig'));
					Ext.getCmp('nombanori').setValue(registro.get('nomban'));
					if(registro.get('tipo_destino') == 'P')
					{
						Ext.getCmp('codbanco').setValue(registro.get('bancopro'));
						Ext.getCmp('codcuenta').setValue(registro.get('cuentapro'));
					}
					else
					{
						Ext.getCmp('codbanco').setValue(registro.get('bancoben'));
						Ext.getCmp('codcuenta').setValue(registro.get('cuentaben'));
					}
					Ext.getCmp('tipdocres').setValue(registro.get('tipdocressig'));
					Ext.getCmp('numdocres').setValue(registro.get('numdocressig'));
					Ext.getCmp('fecordpag').setValue(registro.get('fecordpagsig'));
					Ext.getCmp('formapago').setValue(registro.get('forpagsig'));
					Ext.getCmp('mediopago').setValue(registro.get('medpagsig'));
					Ext.getCmp('numcontrol').setValue(registro.get('nrocontrolop'));
					Ext.getCmp('nomcob').setValue(registro.get('nombenaut'));
					Ext.getCmp('rifcob').setValue(registro.get('rifbenaut'));
					Ext.getCmp('codban').setValue(registro.get('codbanaut'));
					Ext.getCmp('ctacob').setValue(registro.get('ctabanaut'));
					Ext.getCmp('nomban').setValue(registro.get('nombanaut'));
		    		if(registro.get('cod_pro')!='----------')
					{
		    			Ext.getCmp('codproben').setValue(registro.get('cod_pro'));
		    		}
		    		else
					{
		    			Ext.getCmp('codproben').setValue(registro.get('cod_bene'));
		    		}
		    		cargarDetalle(registro);
					Actualizar = true;
					gridVentanaCatalogo.destroy();
					busco = false;
					ventanaEstructura.destroy();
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
		}
	});
		
	var	formVentanaCatalogo = new Ext.FormPanel({
		width: 950,
		height: 480,
		style: 'position:absolute;left:7px;top:0px',
		frame: true,
		autoScroll:false,
		items: [{
				xtype:"fieldset", 
				title:'Datos del Movimiento',
				style: 'position:absolute;left:15px;top:5px',
				border:true,
				cls: 'fondo',
				width: 900,
				height: 150,
				items:[{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:20px;top:25px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 80,
								items: [{
										xtype: 'textfield',
										labelSeparator :'',
										fieldLabel: 'Documento',
										id: 'numerodoc',									
										width: 170,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15'},
										changeCheck: function(){
											var textvalor = this.getValue();
											dsVentana.filter('numdoc',textvalor,true);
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
					style: 'position:absolute;left:670px;top:25px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 50,
							items: [{
									xtype:"datefield",
									labelSeparator :'',
									fieldLabel:"Desde",
									id: 'fecdes',
									width: 150,
									allowBlank:true,
									value: new Date().format('01/m/Y'),
									autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
									changeCheck: function(){
										var textvalor = this.getValue();
										dsVentana.filter('fecmov',textvalor,true);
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
					style: 'position:absolute;left:20px;top:55px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 80,
							items: [{
									xtype:"combo",
									labelSeparator :'',
									store: dsDestino,
									displayField:'denominacion',
									valueField:'codigo',
									emptyText:'--- Seleccione ---',
									id:"tipoproben",
									typeAhead: true,
									mode: 'local',
									triggerAction: 'all',
									selectOnFocus:true,
									fieldLabel:'Tipo',
									listWidth:150,
									editable:false,
									width:150,
									listeners:{'select':destinoSeleccionado}
								}]
						}]
					},
					{
						xtype: 'hidden',
						id: 'cat_cod_pro',
						binding:true,
						defaultvalue:'----------'
					},
					{
						xtype: 'hidden',
						id: 'cat_ced_bene',
						binding:true,
						defaultvalue:'----------'
					},
					{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:265px;top:55px',
					items: [{
							layout: "form",
							border: false,
							labelWidth:5,
							items: [{
									xtype: 'textfield',
									labelSeparator :'',
									fieldLabel: '',
									id: 'nombre',
									width: 340,
									readOnly:true,
									formatonumerico:false,
								}]
							}]
					},
					{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:670px;top:55px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 50,
							items: [{
									xtype:"datefield",
									fieldLabel:"Hasta",
									labelSeparator :'',
									id: 'fechas',
									width: 150,
									allowBlank:true,
									value: new Date().format('d/m/Y'),
									autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
									changeCheck: function(){
										var textvalor = this.getValue();
										dsVentana.filter('fecmov',textvalor,true);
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
					style: 'position:absolute;left:670px;top:85px',
					items: [{
							layout: "form",
							border: false,
							labelWidth:50,
							items: [cmbestatus]
						}]
					},
					{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:804px;top:115px', 
					border:false,
					items:[{
							layout:"form",
							border:false,
							items:[{
									xtype: 'button',
									fieldLabel: '',
									id: 'btagregar',
									text: 'Buscar',
									iconCls: 'menubuscar',
									handler: function()
									{
										if(Ext.getCmp('fecdes').getValue()>Ext.getCmp('fechas').getValue())
										{
						    				Ext.MessageBox.show({
							 					title:'Advertencia',
							 					msg:'El rango de fechas no es valido',
							 					buttons: Ext.Msg.OK,
							 					icon: Ext.MessageBox.WARNING
							 				});
						    			}
										else
										{
											if(Ext.getCmp('tipoproben').getValue()=='P')
											{
												var valor = Ext.getCmp('cat_cod_pro').getValue();
											}
											else
											{
												var valor = Ext.getCmp('cat_ced_bene').getValue();
											}
											var fechadesde = Ext.getCmp('fecdes').getValue();
											fechadesde = fechadesde.format(Date.patterns.fechacorta);
											var fechahasta = Ext.getCmp('fechas').getValue();
											fechahasta = fechahasta.format(Date.patterns.fechacorta);
								
											obtenerMensaje('procesar','','Buscando Datos');
					   						//Buscar ordenes de compra
							   				var JSONObject = {
							   					'operacion'     : 'buscar_ordpagdircp',
							   					'documento'     : Ext.getCmp('numerodoc').getValue(),
							   					'fecdesde'      : fechadesde,
							   					'fechasta'      : fechahasta,
							   					'codope'        : 'OP',
							   					'tipo'          : Ext.getCmp('tipoproben').getValue(),
							   					'proven'        : valor,
							   					'estmov'        : Ext.getCmp('estatus').getValue()
							   				}
							   				
							   				var ObjSon = JSON.stringify(JSONObject);
							   				var parametros = 'ObjSon='+ObjSon; 
							   				Ext.Ajax.request({
							   					url : ruta,
							   					params : parametros,
							   					method: 'POST',
							   					success: function ( resultado, request)
												{
							   						Ext.Msg.hide();
							   						var datos = resultado.responseText;
							   						var objOrdCom = eval('(' + datos + ')');
							   						if(objOrdCom!='')
													{
							   							if(objOrdCom!='0')
														{
							   								if(objOrdCom.raiz == null || objOrdCom.raiz =='')
															{
							   									Ext.MessageBox.show({
												 					title:'Advertencia',
												 					msg:'No existen datos para mostrar',
												 					buttons: Ext.Msg.OK,
												 					icon: Ext.MessageBox.WARNING
												 				});
															}
															else
															{
							   									gridVentanaCatalogo.store.loadData(objOrdCom);
															}
							   							}
							   							else
														{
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
					},
					{
					layout:"column",
					defaults:{border: false},
					style:'position:absolute;left:735px;top:420px', 
					border:false,
					items:[{
							buttons: [{
									text:'Aceptar',  
									handler: function()
									{
										var registro = gridVentanaCatalogo.getSelectionModel().getSelected();	 
							    		busco = true;
							    		if(registro!= undefined)
										{
							    			setDataFrom(frmOrdenPagoDirectoCP,registro);
											Ext.getCmp('codbanori').setValue(registro.get('codban'));
											Ext.getCmp('nombanori').setValue(registro.get('denban'));
											Ext.getCmp('estmodordpag').setValue(registro.get('estmodordpag'));
											Ext.getCmp('coduac').setValue(registro.get('coduniadmsig'));
											Ext.getCmp('proyecto').setValue(registro.get('codestprosig'));
											Ext.getCmp('nombanori').setValue(registro.get('nomban'));
											if(registro.get('tipo_destino') == 'P')
											{
												Ext.getCmp('codbanco').setValue(registro.get('bancopro'));
												Ext.getCmp('codcuenta').setValue(registro.get('cuentapro'));
											}
											else
											{
												Ext.getCmp('codbanco').setValue(registro.get('bancoben'));
												Ext.getCmp('codcuenta').setValue(registro.get('cuentaben'));
											}
											Ext.getCmp('tipdocres').setValue(registro.get('tipdocressig'));
											Ext.getCmp('numdocres').setValue(registro.get('numdocressig'));
											Ext.getCmp('fecordpag').setValue(registro.get('fecordpagsig'));
											Ext.getCmp('formapago').setValue(registro.get('forpagsig'));
											Ext.getCmp('mediopago').setValue(registro.get('medpagsig'));
											Ext.getCmp('numcontrol').setValue(registro.get('nrocontrolop'));
											Ext.getCmp('nomcob').setValue(registro.get('nombenaut'));
											Ext.getCmp('rifcob').setValue(registro.get('rifbenaut'));
											Ext.getCmp('codban').setValue(registro.get('codbanaut'));
											Ext.getCmp('ctacob').setValue(registro.get('ctabanaut'));
											Ext.getCmp('nomban').setValue(registro.get('nombanaut'));
											if(registro.get('cod_pro')!='----------')
											{
												Ext.getCmp('codproben').setValue(registro.get('cod_pro'));
											}
											else
											{
												Ext.getCmp('codproben').setValue(registro.get('cod_bene'));
											}
							    			cargarDetalle(registro);
							    			Actualizar = true;
							    			gridVentanaCatalogo.destroy();
							    			busco = false;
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
								},
								{
									text: 'Salir',
									handler: function()
									{
										ventanaEstructura.destroy();
									}
								}]
						}]
				}]
		},gridVentanaCatalogo]
	});
    var ventanaEstructura = new Ext.Window({
    	width:964, 
        height:508,
        closable:false,
    	border:false,
    	modal: true,
    	frame:true,
    	title:"<H1 align='center'>Cat&#225;logo de Orden de Pago Directa</H1>",
    	items:[formVentanaCatalogo], 	
    });
    ventanaEstructura.show();
    
    function cargarDetalle(registro)
	{
  		var reDetSpg = Ext.data.Record.create([
  		    {name: 'sc_cuenta'}, 
			{name: 'spg_cuenta'},
			{name: 'desmov'},
			{name: 'codestpro'},
			{name: 'procede_doc'},
			{name: 'operacion'},
			{name: 'documento'},
			{name: 'monto'},
			{name: 'estructura'}
  	    ]);
  		var reDetScg = Ext.data.Record.create([
	        {name: 'scg_cuenta'}, 
	        {name: 'documento'},
			{name: 'desmov'},
			{name: 'procede_doc'},
			{name: 'debhab'},
			{name: 'monto'},
			{name: 'codded'}
  		]);  //

		obtenerMensaje('procesar','','Buscando Datos');
		var JSONObject = 
		{
			'operacion' : 'cargar_detspg',
			'numdoc'    : registro.get('numdoc'),
			'codban'    : registro.get('codban'),
			'ctaban'    : registro.get('ctaban'),
			'codope'    : registro.get('codope'),
			'codban'    : registro.get('codban'),
			'estmov'    : registro.get('estmov'),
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
				var resultado = resultado.responseText;
				var objDatos = eval('(' + resultado + ')');
				var datos = objDatos.raiz;
				if (objDatos != "")
				{
					gridDetallesGastos.store.removeAll();
					for(var k=0; k<datos.length; k++)
					{
						var detspgInt = new reDetSpg({
								'estadistico'   :datos[k].spg_cuenta,
								'descripcion'   :datos[k].desmov,
								'programatica'  :datos[k].codestpro,
								'compromisopre' :datos[k].documento,
								'operacion'     :datos[k].operacion,
								'monto'         :datos[k].monto,
								'procede'       :datos[k].procede_doc,
								'codestpro1'  	:datos[k].codestpro1,
								'codestpro2'  	:datos[k].codestpro2,
								'codestpro3'  	:datos[k].codestpro3,
								'codestpro4'  	:datos[k].codestpro4,
								'codestpro5'  	:datos[k].codestpro5,
						});
						gridDetallesGastos.store.insert(0,detspgInt);
					}
					AcumularTotalesGastos(gridDetallesGastos,'totalpresupuesto');
				}
			},
			failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}//fin del success
		});//fin del ajax request

		obtenerMensaje('procesar','','Buscando Datos');
		var JSONObject = 
		{
			'operacion' : 'cargar_detscg',
			'numdoc'    : registro.get('numdoc'),
			'codban'    : registro.get('codban'),
			'ctaban'    : registro.get('ctaban'),
			'codope'    : registro.get('codope'),
			'codban'    : registro.get('codban'),
			'estmov'    : registro.get('estmov'),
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
			  	var resultado = resultado.responseText;
			  	var objDatos = eval('(' + resultado + ')');
			  	var datos = objDatos.raiz;
			  	if (objDatos != "")
				{
			  		gridDetallesContables.store.removeAll();
					for(var k=0; k<datos.length; k++)
					{
						var detscgInt = new reDetScg({
								'sc_cuenta'  	:datos[k].scg_cuenta,
								'descripcion' 	:datos[k].desmov,
								'compromisocon' :datos[k].documento,
								'operacion'     :datos[k].debhab,
								'monto'       	:datos[k].monto,
								'procede'     	:datos[k].procede_doc,
								'deduccion'   	:datos[k].codded,
						});	
						gridDetallesContables.store.insert(0,detscgInt);
	  				}
					AcumularTotalesContables();
				}
		  	},
			failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}//fin del success
		});//fin del ajax request
    }
    
    function mostrarOperacion(valor)
	{
    	if(valor=='CH')
		{
    		return 'Cheque';
    	}
    	else if(valor=='NC')
		{
    		return 'Nota Crédito';
    	}
    	else if(valor=='ND')
		{
    		return 'Nota Dédito';
    	}
    	else if(valor=='DP')
		{
    		return 'Deposito';
    	}
    	else if(valor=='RE')
		{
    		return 'Retiro';
    	}
    	else
		{
    		return 'OP';
    	}
    }
    
    function mostrarEstatus(valor)
	{
    	if(valor=='L')
		{
    		return 'No Contabilizable';
    	}
    	else if(valor=='C')
		{
    		return 'Contabilizado';
    	}
    	else if(valor=='O')
		{
    		return 'Original';
    	}
    	else if(valor=='A')
		{
    		return 'Anulado';
    	}
    	else if(valor=='N')
		{
    		return 'No Contabilizado';
    	}
    	else
		{
    		return 'Ninguno';
    	}
    }
    
    //Funcion que agrega los datos al combo de afectacion
    function llenarComboAceptacion()
	{
    	var myJSONObject ={
				"operacion": 'catalo_formapago',
				"codope"   : Ext.getCmp('codope').getValue(),
		};	
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : ruta,
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var datosafec = resultado.responseText;
				if(datosafec!='')
				{
					var DatosAfec = eval('(' + datosafec + ')');
				}
				dsAfectacion.loadData(DatosAfec);
			}//fin del success
		});//fin del ajax request	
	}
    
    function llenarComboConcepto()
	{
		var myJSONObject ={
				"operacion": 'comboconcepto',
				"mov":Ext.getCmp('codope').getValue(),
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
    
    function destinoSeleccionado()	 //Depende de la seleccion si proveedor o beneficiario, abre su catalogo.
	{
    	valor1 = Ext.getCmp('tipoproben').getValue();	
    	if(valor1=='P')
		{
    		var reVentana = Ext.data.Record.create([
    		      {name: 'cod_pro'},
    		      {name: 'nompro'},
    		      {name: 'dirpro'},
    		      {name: 'rifpro'},
    		      {name: 'fecvenrnc'},
    		      {name: 'codban'},
    		      {name: 'nomban'},
    		      {name: 'ctaban'},
    		      {name: 'dencta'}
    		]);

    		var dsVentana =  new Ext.data.Store({
    			reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
    		});

    		var cmVentana = new Ext.grid.ColumnModel([
    		      {header: "<H1 align='center'>C&#243;digo</H1>", width: 40, sortable: true, dataIndex: 'cod_pro'},
    		      {header: "<H1 align='center'>Nombre</H1>", width: 50, sortable: true, dataIndex: 'nompro'},
    		      {header: "<H1 align='center'>Direcci&#243;n</H1>", width: 50, sortable: true, dataIndex: 'dirpro'},
    		      {header: "<H1 align='center'>RIF</H1>", width: 40, sortable: true, dataIndex: 'rifpro'},
    		      {header: "<H1 align='center'>Fecha</H1>", width: 40, sortable: true, dataIndex: 'fecvenrnc'}
    		]);

    		gridVentanaProveedor = new Ext.grid.GridPanel({
    			width:650,
    			height:270,
    			frame:true,
    			title:"",
    			style: 'position:absolute;left:15px;top:200px',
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
				    	Ext.getCmp('nombre').setValue(registro.get('nompro'));	
						Ext.getCmp('cat_cod_pro').setValue(registro.get('cod_pro'));
						gridVentanaProveedor.destroy();
						ventanaEstructura.destroy();
	    			}
    			}
    		});

    		var formVentanaCatalogo= new Ext.FormPanel({
    			width: 690,
    			height: 515,
    			title: '',
    			style: 'position:absolute;left:7px;top:0px',
    			frame: true,
    			autoScroll:false,
    			items: [{
	    				xtype:"fieldset", 
	    				title:'Datos del Proveedor',
	    				style: 'position:absolute;left:15px;top:5px',
	    				border:true,
	    				height:185,
	    				cls: 'fondo',
	    				width:650,
	    				items:[{
		    					layout: "column",
		    					defaults: {border: false},
		    					style: 'position:absolute;left:15px;top:25px',
		    					items: [{
			    						layout: "form",
			    						border: false,
			    						labelWidth: 80,
			    						items: [{
				    							xtype: 'textfield',
				    							labelSeparator :'',
				    							fieldLabel: 'C&#243;digo',
				    							name: 'codigo',
				    							id: 'catcodi_pro',									
				    							width: 150,
				    							binding:true,
				    							hiddenvalue:'',
				    							defaultvalue:'',
				    							autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"},
				    							changeCheck: function(){
				    								var textvalor = this.getValue();
				    								dsVentana.filter('cod_pro',textvalor,true);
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
		    					style: 'position:absolute;left:15px;top:55px',
		    					items: [{
			    						layout: "form",
			    						border: false,
			    						labelWidth: 80,
			    						items: [{
				    							xtype: 'textfield',
				    							labelSeparator :'',
				    							fieldLabel: 'Nombre',
				    							name: 'nombre',
				    							id: 'catnombpro',
				    							width: 300,
				    							binding:true,
				    							hiddenvalue:'',
				    							defaultvalue:'',
				    							changeCheck: function(){
					    							var v = this.getValue();
					    							act_data_store_proveedores('nompro',v);
					    							if(String(v) !== String(this.startValue)){
					    								this.fireEvent('change', this, v, this.startValue);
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
		    					style: 'position:absolute;left:15px;top:85px',
		    					items: [{
			    						layout: "form",
			    						border: false,
			    						labelWidth: 80,
			    						items: [{
				    							xtype: 'textfield',
				    							labelSeparator :'',
				    							fieldLabel: 'Direcci&#243;n',
				    							name: 'direccion',
				    							id: 'catdirecpro',
				    							width: 450,
				    							binding:true,
				    							hiddenvalue:'',
				    							defaultvalue:'',
				    							changeCheck: function(){
					    							var v = this.getValue();
					    							act_data_store_proveedores('dirpro',v);
					    							if(String(v) !== String(this.startValue)){
					    								this.fireEvent('change', this, v, this.startValue);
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
		    					style: 'position:absolute;left:15px;top:115px',
		    					items: [{
			    						layout: "form",
			    						border: false,
			    						labelWidth: 80,
			    						items: [{
				    							xtype: 'textfield',
				    							labelSeparator :'',
				    							fieldLabel: 'R.I.F',
				    							name: 'rif',
				    							id: 'catrifprov',
				    							width: 150,
				    							binding:true,
				    							hiddenvalue:'',
				    							defaultvalue:'',
				    							autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '12'},
				    							changeCheck: function(){
				    								var v = this.getValue();
				    								act_data_store_proveedores('rifpro',v);
				    								if(String(v) !== String(this.startValue)){
				    									this.fireEvent('change', this, v, this.startValue);
				    								} 
				    							},							 
				    							initEvents : function(){
				    								AgregarKeyPress(this);
				    							},
				    						}]
		    						}]
	    						},
	    						{	
		    					layout: "column",
		    					defaults: {border: false},
		    					style: 'position:absolute;left:300px;top:119px',
		    					items: [{
			    						layout: "form",
			    						border: false,
			    						labelWidth: 400,
			    						items: [{
				    							xtype: 'label',
				    							text: 'El formato correcto del RIF es: [JGVE]-[99999999]-[9]',
				    							disabled: true
				    						}]
		    							}]
	    						},
	    						{
		    					layout: "column",
		    					defaults: {border: false},
		    					style: 'position:absolute;left:15px;top:145px',
		    					items: [{
			    						layout: "form",
			    						border: false,
			    						labelWidth: 80,
			    						items: [{
				    							xtype: 'datefield',
				    							labelSeparator :'',
				    							fieldLabel: 'Fecha Desde',
				    							name: 'fecdesde',
				    							id: 'catfecdes',
				    							width: 150,
				    							binding:true,
				    							hiddenvalue:'',
				    							defaultvalue:'1900-01-01',
				    							autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
				    							changeCheck: function(){
				    								var v = this.getValue();
				    								act_data_store_proveedores('fecvenrnc',v);
				    								if(String(v) !== String(this.startValue)){
				    									this.fireEvent('change', this, v, this.startValue);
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
		    					style: 'position:absolute;left:300px;top:145px',
		    					items: [{
			    						layout: "form",
			    						border: false,
			    						labelWidth: 80,
			    						items: [{
				    							xtype: 'datefield',
				    							labelSeparator :'',
				    							fieldLabel: 'Fecha Hasta',
				    							name: 'fechasta',
				    							id: 'catfechas',
				    							width: 150,
				    							binding:true,
				    							hiddenvalue:'',
				    							defaultvalue:'1900-01-01',
				    							autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
				    							changeCheck: function(){
				    								var v = this.getValue();
				    								act_data_store_proveedores('fecvenrnc',v);
				    								if(String(v) !== String(this.startValue)){
				    									this.fireEvent('change', this, v, this.startValue);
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
		    					style: 'position:absolute;left:560px;top:145px',
		    					border:false,
		    					items:[{
			    						layout:"form",
			    						border:false,
			    						items:[{					
				    							xtype: 'button',
				    							labelSeparator :'',
				    							fieldLabel: '',
				    							id: 'btnBuscarBene',
				    							text: 'Buscar',
				    							width: 300,
				    							height: 300,
				    							binding:true,
				    							hiddenvalue:'',
				    							defaultvalue:'',
				    							iconCls: 'menubuscar',
				    							handler: function()
				    							{
					    							if((Ext.getCmp('catcodi_pro').getValue() == '') && (Ext.getCmp('catnombpro').getValue() == '') 
					    									&& (Ext.getCmp('catdirecpro').getValue() == '') && (Ext.getCmp('catrifprov').getValue() == '')
					    									&& (Ext.getCmp('catfecdes').getValue() == '') && (Ext.getCmp('catfechas').getValue() == ''))
					    							{
					    								Ext.Msg.show({
					    									title:'Mensaje',
					    									msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
					    									buttons: Ext.Msg.OK,
					    									icon: Ext.MessageBox.INFO
					    								});
					    							}
					    							else{
					    								obtenerMensaje('procesar','','Buscando Datos');
					
					    								var codpro  = Ext.getCmp('catcodi_pro').getValue();
					    								var nompro  = Ext.getCmp('catnombpro').getValue();
					    								var dirpro  = Ext.getCmp('catdirecpro').getValue();
					    								var rifpro  = Ext.getCmp('catrifprov').getValue();
					    								if ((Ext.getCmp('catfecdes').getValue() != '') && (Ext.getCmp('catfechas').getValue() != '')){
					    									var fecdes  = Ext.getCmp('catfecdes').getValue().format('Y-m-d');
					    									var fechas  = Ext.getCmp('catfechas').getValue().format('Y-m-d');
					    								}
					    								else{
					    									var fecdes = Ext.getCmp('catfecdes').getValue();
					    									var fechas  = Ext.getCmp('catfechas').getValue();
					    								}
					
					    								var JSONObject = {
					    										'operacion'	: 'catalogo',
					    										'codi_pro'  : codpro,
					    										'nombpro'   : nompro,
					    										'direcpro' 	: dirpro,
					    										'rifprov'   : rifpro,
					    										'fecdes'   	: fecdes,
					    										'fechas' 	: fechas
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
	    						}]
    					},gridVentanaProveedor,
    					{
	    				layout:"column",
	    				defaults:{border: false},
	    				style:'position:absolute;left:500px;top:469px', 
	    				border:false,
	    				items:[{
		    					buttons: [{
		    						text:'Aceptar',  
		    						handler: function()
		    						{
			    						var registro = gridVentanaProveedor.getSelectionModel().getSelected();	        	
			    						if(registro!= undefined)
			    						{
			    	        		    	Ext.getCmp('nombre').setValue(registro.get('nompro'));	
			    	    					Ext.getCmp('cat_cod_pro').setValue(registro.get('cod_pro'));
			    	    					gridVentanaProveedor.destroy();
			    	    					ventanaEstructura.destroy();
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
		    						text: 'Salir',
		    						handler: function()
		    						{
		    							gridVentanaProveedor.destroy();
		    							ventanaEstructura.destroy();
		    						}
		    					}]
		    				}]
    					}]
    		});
    		var ventanaEstructura = new Ext.Window({
    			width:704,
    			height:543,
    			border:false,
    			modal: true,
    			closable:false,
    			frame:true,
    			title:"<H1 align='center'>Cat&#225;logo de Proveedores</H1>",
    			items:[formVentanaCatalogo]
    		});

    		function act_data_store_proveedores(criterio,cadena)
			{
    			dsVentana.filter(criterio,cadena);
    		}
    		ventanaEstructura.show();  
    	}
        else if(valor1=='B')
		{	
        	var reVentana = Ext.data.Record.create([
        	      {name: 'ced_bene'},
        	      {name: 'nombene'},
        	      {name: 'apebene'},
        	      {name: 'dirbene'},
        	      {name: 'codban'},
        	      {name: 'nomban'},
        	      {name: 'ctaban'},
        	      {name: 'dencta'}
        	]);

        	var dsVentana =  new Ext.data.Store({
        		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
        	});

        	var cmVentana = new Ext.grid.ColumnModel([
        	      {header: "<H1 align='center'>C&#243;digo</H1>", width: 40, sortable: true, dataIndex: 'ced_bene'},
        	      {header: "<H1 align='center'>Nombre</H1>", width: 50, sortable: true, dataIndex: 'nombene'},
        	      {header: "<H1 align='center'>Apellido</H1>", width: 50, sortable: true, dataIndex: 'apebene'},
        	      {header: "<H1 align='center'>Direcci&#243;n</H1>", width: 50, sortable: true, dataIndex: 'dirbene'}
        	]);

        	gridVentanaBeneficiario = new Ext.grid.GridPanel({
        		width:550,
        		height:270,
        		frame:true,
        		title:"",
        		style: 'position:absolute;left:15px;top:140px',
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
				    	Ext.getCmp('nombre').setValue(registro.get('nombene'));
						Ext.getCmp('cat_ced_bene').setValue(registro.get('ced_bene'))
						gridVentanaBeneficiario.destroy();
						ventanaEstructura.destroy();	
	        		}
	        	}
        	});

        	var formVentanaCatalogo= new Ext.FormPanel({
        		width: 590,
        		height: 462,
        		title: '',
        		style: 'position:absolute;left:7px;top:0px',
        		frame: true,
        		autoScroll:false,
        		items: [{
	        			xtype:"fieldset", 
	        			title:'Datos del Beneficiario',
	        			style: 'position:absolute;left:15px;top:5px',
	        			border:true,
	        			height:120,
	        			width:550,
	        			cls: 'fondo',
	        			items:[{
		        				layout: "column",
		        				defaults: {border: false},
		        				style: 'position:absolute;left:15px;top:25px',
		        				items: [{
			        					layout: "form",
			        					border: false,
			        					labelWidth: 50,
			        					items: [{
				        						xtype: 'textfield',
				        						labelSeparator :'',
				        						fieldLabel: 'C&#243;digo',
				        						name: 'codigo',
				        						id: 'catcedulabene',									
				        						width: 150,
				        						binding:true,
				        						hiddenvalue:'',
				        						defaultvalue:'',
				        						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"},
				        						changeCheck: function(){
				        							var v = this.getValue();
				        							act_data_store_beneficiarios('ced_bene',v);
				        							if(String(v) !== String(this.startValue)){
				        								this.fireEvent('change', this, v, this.startValue);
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
		        				style: 'position:absolute;left:15px;top:55px',
		        				items: [{
			        					layout: "form",
			        					border: false,
			        					labelWidth: 50,
			        					items: [{
				        						xtype: 'textfield',
				        						labelSeparator :'',
				        						fieldLabel: 'Nombre',
				        						name: 'nombre',
				        						id: 'catnombrebene',
				        						width: 350,
				        						binding:true,
				        						hiddenvalue:'',
				        						defaultvalue:'',
				        						changeCheck: function(){
					        						var v = this.getValue();
					        						act_data_store_beneficiarios('nombene',v);
					        						if(String(v) !== String(this.startValue)){
					        							this.fireEvent('change', this, v, this.startValue);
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
		        				style: 'position:absolute;left:15px;top:85px',
		        				items: [{
			        					layout: "form",
			        					border: false,
			        					labelWidth: 50,
			        					items: [{
				        						xtype: 'textfield',
				        						labelSeparator :'',
				        						fieldLabel: 'Apellido',
				        						name: 'apellido',
				        						id: 'catapellidobene',
				        						width: 350,
				        						binding:true,
				        						hiddenvalue:'',
				        						defaultvalue:'',
				        						changeCheck: function(){
					        						var v = this.getValue();
					        						act_data_store_beneficiarios('apebene',v);
					        						if(String(v) !== String(this.startValue)){
					        							this.fireEvent('change', this, v, this.startValue);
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
				        						labelSeparator :'',
				        						fieldLabel: '',
				        						id: 'btnBuscarBene',
				        						text: 'Buscar',
				        						width: 300,
				        						height: 300,
				        						binding:true,
				        						hiddenvalue:'',
				        						defaultvalue:'',
				        						iconCls: 'menubuscar',
				        						handler: function(){
					        						if ((Ext.getCmp('catcedulabene').getValue() == '') && (Ext.getCmp('catnombrebene').getValue() == '') && (Ext.getCmp('catapellidobene').getValue() == '')){
					        							Ext.Msg.show({
					        								title:'Mensaje',
					        								msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
					        								buttons: Ext.Msg.OK,
					        								icon: Ext.MessageBox.INFO
					        							});
					        						}
					        						else{
					        							obtenerMensaje('procesar','','Buscando Datos');
					
					        							var ced_bene  = Ext.getCmp('catcedulabene').getValue();
					        							var nombene  = Ext.getCmp('catnombrebene').getValue();
					        							var apebene  = Ext.getCmp('catapellidobene').getValue();
					
					        							var JSONObject = {
					        									'operacion'    : 'buscarBeneficiarios',
					        									'cedulabene'   : ced_bene,
					        									'nombrebene'   : nombene,
					        									'apellidobene' : apebene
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
						        											gridVentanaBeneficiario.store.loadData(objetoProveedores);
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
	        					}]
        				},gridVentanaBeneficiario,
        				{
	        			layout:"column",
	        			defaults:{border: false},
	        			style:'position:absolute;left:400px;top:412px', 
	        			border:false,
	        			items:[{
		        				buttons: [{
		        					text:'Aceptar',  
		        					handler: function()
		        					{
			        					var registro = gridVentanaBeneficiario.getSelectionModel().getSelected();	        	
			        					if(registro!= undefined)
			        					{
			                		    	Ext.getCmp('nombre').setValue(registro.get('nombene'));
			                				Ext.getCmp('cat_ced_bene').setValue(registro.get('ced_bene'))
			                				gridVentanaBeneficiario.destroy();
			                				ventanaEstructura.destroy();	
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
		        					text: 'Salir',
		        					handler: function()
		        					{
		        						ventanaEstructura.destroy();
		        					}
		        				}]
	        				}]
        				}]  
        	});
        	var ventanaEstructura = new Ext.Window({
        		width:604,
        		height:490,
        		border:false,
        		modal: true,
        		closable:false,
        		frame:true,
        		title:"<H1 align='center'>Cat&#225;logo de Beneficiarios</H1>",
        		items:[formVentanaCatalogo]
        	});

        	function act_data_store_beneficiarios(criterio,cadena)
        	{
        		dsVentana.filter(criterio,cadena);
        	}
        	ventanaEstructura.show();
    	 }
    } 				// PARA PODER PROBAR Y VALIDAR A LA HORA DE BUSCAR UNA ORDEN DE PAGO CON COMPROMISO PREVIO.
}

function irGuardar()
{
	var cadjson = '';
	var valido = true;
	//-----------------------------------------------------	DATOS DEL FORMULARIO ORDEN DE PAGO DIRECTO CON COMPROMISO PREVIO
	var ls_modalidad = Ext.getCmp('estmodordpag').getValue();
	if (Ext.getCmp('estserext').checked)
	{
		var ls_estserext = 1;	
	}
	else
	{
		var ls_estserext = 0;	
	}
	var ls_numdoc = Ext.getCmp('numdoc').getValue();
	var ls_fecmov = Ext.getCmp('fecmov').getValue();
	ls_fecmov = ls_fecmov.format(Date.patterns.fechacorta);
	var ls_coduac = Ext.getCmp('coduac').getValue();
	var ls_proyecto = Ext.getCmp('proyecto').getValue();
	var ls_nombproy = Ext.getCmp('denestpro1').getValue();
	var ls_codbanori = Ext.getCmp('codbanori').getValue();
	var ls_denctaori = Ext.getCmp('nombanori').getValue();
	var ls_ctabanori = Ext.getCmp('ctaban').getValue();
	var ls_denctaori = Ext.getCmp('dencta').getValue();
	if (Ext.getCmp('tipo_destino').items.items[0].checked)
	{
		var ls_provbene = 'P';
	}
	else if (Ext.getCmp('tipo_destino').items.items[1].checked)
	{
		var ls_provbene = 'B';
	}
	else if (Ext.getCmp('tipo_destino').items.items[2].checked)
	{
		var ls_provbene = 'N';
	}	
	var ls_codproben = Ext.getCmp('codproben').getValue();
	var ls_nomproben = Ext.getCmp('nomproben').getValue();
	var ls_codbanco = Ext.getCmp('codbanco').getValue();
	var ls_nombanco = Ext.getCmp('nombanco').getValue();
	var ls_codcuenta = Ext.getCmp('codcuenta').getValue();
	var ls_dencuenta = Ext.getCmp('dencuenta').getValue();
	var ls_sccuenta = Ext.getCmp('sc_cuenta').getValue();
	var ls_conordpag = Ext.getCmp('conordpag').getValue();
	if (Ext.getCmp('estmov').checked)
	{
		var ls_estmov = 'L';	
	}
	else
	{
		var ls_estmov = 'N';	
	}
	var ls_conmov = Ext.getCmp('conmov').getValue();
	var ls_monto = Ext.getCmp('monto').getValue();
	var ls_monobjret = Ext.getCmp('monobjret').getValue();
	var ls_monret = Ext.getCmp('monret').getValue();
	//----------------------------------------------------	DATOS DEL FORMULARIO DOCUMENTOS DE RESPALDO
	var ls_tipdocres = Ext.getCmp('tipdocres').getValue();
	var ls_numdocres = Ext.getCmp('numdocres').getValue();
	if (Ext.getCmp('fecordpag').getValue() == '')
	{
		valido = false;
		Ext.Msg.show({
					  title:'Mensaje',
					  msg:'Fecha del documento de respaldo no puede ser nula',
					  buttons: Ext.Msg.OK,
					  icon: Ext.MessageBox.INFO
					  });
	}
	else
	{
		var ls_fecordpag = Ext.getCmp('fecordpag').getValue();
		ls_fecordpag = ls_fecordpag.format(Date.patterns.fechacorta);
	}
	var ls_tipregres = Ext.getCmp('tipregres').getValue();
	var ls_denfuefin = Ext.getCmp('denfuefin').getValue();
	var ls_codorigen = Ext.getCmp('codorigen').getValue();
	var ls_formapago = Ext.getCmp('formapago').getValue();
	var ls_mediopago = Ext.getCmp('mediopago').getValue();
	var ls_numcontrol = Ext.getCmp('numcontrol').getValue();
	//-----------------------------------------------------	DATOS DEL FORMULARIO AUTORIZADO AL COBRO
	var	ls_codban = Ext.getCmp('codban').getValue();
	var	ls_nomban = Ext.getCmp('nomban').getValue();
	var	ls_nomcob = Ext.getCmp('nomcob').getValue();
	var	ls_rifcob = Ext.getCmp('rifcob').getValue();
	ls_rifcob = parseFloat(ue_formato_operaciones(ls_rifcob));
	var	ls_ctacob = Ext.getCmp('ctacob').getValue();

	var montotgas = Ext.getCmp('totalpresupuesto').getValue();
	var montotgas = parseFloat(ue_formato_operaciones(montotgas));
	var montotdif = Ext.getCmp('totaldiferencia').getValue();
	var montotdif = parseFloat(ue_formato_operaciones(montotdif));
	

/*	ESTA VALIDACION DEBE IR EN EL TEXTFIELD DE TOTAL DIFERENCIA	
	if(Ext.getCmp('totaldiferencia').getValue()!=formatoNumericoMostrar(0,2,'.',',','','','-',''))
	{
		valido = false;
		Ext.Msg.show({
					  title:'Mensaje',
					  msg:'La diferencia en el detalle contable debe ser 0,00',
					  buttons: Ext.Msg.OK,
					  icon: Ext.MessageBox.INFO
					  });
	}
*/	
	if(ls_estmov=='C' && ls_estmov=='O' && ls_estmov=='A')
	{
		valido = false;
		Ext.Msg.show({
		  title:'Mensaje',
		  msg:'No puede guardar el movimiento porque ya fue Contabilizado o Anulado',
		  buttons: Ext.Msg.OK,
		  icon: Ext.MessageBox.INFO
		  });
	}
	
	ld_monto = parseFloat(ue_formato_operaciones(ls_monto));
	if((valido)&&(ls_provbene!="")&&(ls_conmov!="")&&(ls_codbanori!="")&&(ls_ctabanori!="")&&(ls_numdoc!="")&&(ld_monto>0))
	{
		var ls_codfuefin = "--";
		if(Ext.getCmp('codfuefin').getValue()!='')
		{	
			var ls_codfuefin = Ext.getCmp('codfuefin').getValue();
		}
	
		cadjson = "{'operacion':'incluir', 'estmodordpag':'"+ls_modalidad+"','estserext':'"+ls_estserext+"','numdoc':'"+ls_numdoc+"',"+
				  " 'fecmov':'"+ls_fecmov+"','coduac':'"+ls_coduac+"','codestprosig':'"+ls_proyecto+"','codbanori':'"+ls_codbanori+"',"+
				  "	'ctaban':'"+ls_ctabanori+"','tipo_destino':'"+ls_provbene+"','codproben':'"+ls_codproben+"','nomproben':'"+ls_nomproben+"',"+
				  "	'codbanco':'"+ls_codbanco+"','nombanco':'"+ls_nombanco+"','codcuenta':'"+ls_codcuenta+"','dencuenta':'"+ls_dencuenta+"',"+
				  " 'sc_cuenta':'"+ls_sccuenta+"','codope':'OP','codafe':'CP','conordpag':'"+ls_conordpag+"','estmov':'"+ls_estmov+"',"+
				  " 'conmov':'"+ls_conmov+"','monto':'"+ls_monto+"','monobjret':'"+ls_monobjret+"','monret':'"+ls_monret+"',"+
				  " 'tipdocres':'"+ls_tipdocres+"','numdocres':'"+ls_numdocres+"','fecordpag':'"+ls_fecordpag+"',"+
				  " 'codfuefin':'"+ls_codfuefin+"','codorigen':'"+ls_codorigen+"','formapago':'"+ls_formapago+"',"+
				  " 'mediopago':'"+ls_mediopago+"','numcontrol':'"+ls_numcontrol+"','codban':'"+ls_codban+"','nomban':'"+ls_nomban+"',"+
				  "	'nomcob':'"+ls_nomcob+"','rifcob':'"+ls_rifcob+"','ctacob':'"+ls_ctacob+"','procede':'SCBMOV','codtipdoc':'00001',"+ 
				  " 'chevau':'' ";

		cadjson += ",'detallesScg':[";
		var numDetalle = 0;
		gridDetallesContables.store.each(function (reDetCont)
		{
			if(numDetalle==0)
			{
				cadjson +="{'scg_cuenta':'"+reDetCont.get('sc_cuenta')+"','procede_doc':'"+reDetCont.get('procede')+"'," +
						   "'desmov':'"+reDetCont.get('descripcion')+"','documento':'"+reDetCont.get('compromisocon')+"'," +
						   "'debhab':'"+reDetCont.get('operacion')+"','monto':'"+reDetCont.get('monto')+"'," +
						   "'codded':'"+reDetCont.get('deduccion')+"'}";
			}
	        else
			{
				cadjson +=",{'scg_cuenta':'"+reDetCont.get('sc_cuenta')+"','procede_doc':'"+reDetCont.get('procede')+"'," +
						   "'desmov':'"+reDetCont.get('descripcion')+"','documento':'"+reDetCont.get('compromisocon')+"'," +
						   "'debhab':'"+reDetCont.get('operacion')+"','monto':'"+reDetCont.get('monto')+"'," +
						   "'codded':'"+reDetCont.get('deduccion')+"'}";
	        }
	        numDetalle++;
		});
		cadjson += "],'detallesSpg':[";
		numDetalle = 0;
		
		if(gridDetallesGastos!=undefined)
		{
			gridDetallesGastos.store.each(function (reDetGas)
			{
				if(numDetalle==0)
				{
					cadjson +="{'spgcuenta':'"+reDetGas.get('estadistico')+"','codestpro1':'"+reDetGas.get('codestpro1')+"'," +
							   "'codestpro2':'"+reDetGas.get('codestpro2')+"','codestpro3':'"+reDetGas.get('codestpro3')+"'," +
							   "'codestpro4':'"+reDetGas.get('codestpro4')+"','codestpro5':'"+reDetGas.get('codestpro5')+"'," +
							   "'documento':'"+reDetGas.get('compromisopre')+"','desmov':'"+reDetGas.get('descripcion')+"'," +
							   "'procede_doc':'"+reDetGas.get('procede')+"','monto':'"+reDetGas.get('monto')+"'," +
							   "'operacion':'"+reDetGas.get('operacion')+"','estcla':'"+reDetGas.get('estcla')+"'," +
							   "'codfuefin':'"+ls_codfuefin+"'}";
				}
		        else
				{
					cadjson +=",{'spgcuenta':'"+reDetGas.get('estadistico')+"','codestpro1':'"+reDetGas.get('codestpro1')+"'," +
							   "'codestpro2':'"+reDetGas.get('codestpro2')+"','codestpro3':'"+reDetGas.get('codestpro3')+"'," +
							   "'codestpro4':'"+reDetGas.get('codestpro4')+"','codestpro5':'"+reDetGas.get('codestpro5')+"'," +
							   "'documento':'"+reDetGas.get('compromisopre')+"','desmov':'"+reDetGas.get('descripcion')+"'," +
							   "'procede_doc':'"+reDetGas.get('procede')+"','monto':'"+reDetGas.get('monto')+"'," +
							   "'operacion':'"+reDetGas.get('operacion')+"','estcla':'"+reDetGas.get('estcla')+"'," +
							   "'codfuefin':'"+ls_codfuefin+"'}";
		        }
		        numDetalle++;
			});
		}
		cadjson += "]}";
		
		try 
		{
			var objjson = Ext.util.JSON.decode(cadjson);
			if (typeof(objjson) == 'object') 
			{
				var parametros = 'ObjSon=' + cadjson;
				Ext.Ajax.request({ 
					url : ruta,
					params : parametros,
					method: 'POST',
					success: function ( result, request)
					{
						datos = result.responseText;
						Ext.Msg.hide();
						var datajson = eval('(' + datos + ')');
						if(datajson.raiz.valido)
						{	
							Ext.MessageBox.alert('Mensaje', datajson.raiz.mensaje);
							irNuevo();
							Actualizar=null;
						}
						else
						{
							Ext.MessageBox.alert('Error', datajson.raiz.mensaje);
						}
					}	
				});
			}
		}	
		catch(e)
		{
		//alert('Verifique los datos, esta insertando caracteres invalidos '+e);
		}
	}
	else
	{
		Ext.Msg.show({
		  title:'Mensaje',
		  msg:'No ha Completado los Datos',
		  buttons: Ext.Msg.OK,
		  icon: Ext.MessageBox.INFO
		  });
	}
}

function irEliminar()
{
	Ext.Msg.show({
		title:'Mensaje',
		msg:'¿Está seguro que desea Eliminar este Registro?. Esta operación no puede reversarse',
		buttons: Ext.Msg.OK,
		icon: Ext.MessageBox.WARNING,
		fn: function ()
		{
			var ls_procede = 'SCBMOV';
			if (Ext.getCmp('estmov').checked)
			{
				var ls_estmov = 'L';
				var ls_estbpd = 'C';
			}
			else
			{
				var ls_estmov = 'N';
				var ls_estbpd = 'M';
			}
			var ls_numdoc = Ext.getCmp('numdoc').getValue();
			var ls_codbanori = Ext.getCmp('codbanori').getValue();
			var ls_ctabanori = Ext.getCmp('ctaban').getValue();
			var ls_codope = 'OP';
			var ls_fecmov = Ext.getCmp('fecmov').getValue();
			ls_fecmov = ls_fecmov.format(Date.patterns.fechacorta);
			
			if(ls_estmov!='C' && ls_estmov!='O' && ls_estmov!='A')
			{
				try
				{
					var JSONObject = {
						'operacion' : 'eliminar',
						'estbpd'    : ls_estbpd,
						'procede'   : ls_procede,
						'numdoc'    : ls_numdoc,
						'codbanori' : ls_codbanori,
						'ctaban'    : ls_ctabanori,
						'codope'    : ls_codope,
						'estmov'    : ls_estmov,
						'fecmov'    : ls_fecmov
					}
					var ObjSon = JSON.stringify(JSONObject);
					var parametros = 'ObjSon='+ObjSon; 
					Ext.Ajax.request({
						url : ruta,
						params : parametros,
						method: 'POST',
						success: function ( resultado, request)
						{
							datos = resultado.responseText;
							Ext.Msg.hide();
							var datajson = eval('(' + datos + ')');
							if(datajson.raiz.valido)
							{	
								Ext.MessageBox.alert('Mensaje', datajson.raiz.mensaje);
								irNuevo();
							}
							else
							{
								Ext.MessageBox.alert('Error', datajson.raiz.mensaje);
							}							
						}
					});
				}
				catch(e)
				{
					alert('error'+e);
				}
			}
			else
			{
				Ext.MessageBox.show({
					title:'Mensaje',
					msg:'No puede realizar esta operacion el movimiento ya fue Contabilizado o Anulado',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.INFO
				});
			}
		}
	});
}

function irImprimir()
{
	ls_numdoc = Ext.getCmp('numdoc').getValue();
	ls_codope = 'OP';
	ls_codbanori = Ext.getCmp('codbanori').getValue();
	ls_ctabanori = Ext.getCmp('ctaban').getValue();
	ls_fecmov = Ext.getCmp('fecmov').getValue();
	ls_fecmov = ls_fecmov.format(Date.patterns.fechacorta);
	ls_conmov = Ext.getCmp('conmov').getValue();
	ls_monto = Ext.getCmp('monto').getValue();
	ld_monto = parseFloat(ue_formato_operaciones(ls_monto));
	ls_numdocres = Ext.getCmp('numdocres').getValue();
	ls_fecordpag = Ext.getCmp('fecordpag').getValue();
	ls_fecordpag = ls_fecordpag.format(Date.patterns.fechacorta);
	ls_numcontrol = Ext.getCmp('numcontrol').getValue();
	
	if (Ext.getCmp('tipo_destino').items.items[0].checked)
	{
		ls_provbene = 'P';
		ls_codpro = Ext.getCmp('codproben').getValue();
		ls_cedbene = '';

	}
	else if (Ext.getCmp('tipo_destino').items.items[1].checked)
	{
		ls_provbene = 'B';
		ls_codpro = '';
		ls_cedbene = Ext.getCmp('codproben').getValue();
	}
	else if (Ext.getCmp('tipo_destino').items.items[2].checked)
	{
		ls_provbene = 'N';
		ls_codpro = '';
		ls_cedbene = '';
	}
	ls_nomproben = Ext.getCmp('nomproben').getValue();

	var JSONObject = {
			'numdoc'       : ls_numdoc,
			'codope'	   : ls_codope,	
		    'codbanori'    : ls_codbanori,
			'ctaban'	   : ls_ctabanori,
			'fecmov'	   : ls_fecmov,
			'conmov'	   : ls_conmov,
		    'monto'        : ls_monto,
			'numdocres'	   : ls_numdocres,
			'fecordpag'	   : ls_fecordpag,
			'numcontrol'   : ls_numcontrol,
		    'tipo_destino' : ls_provbene,
			'cod_pro'      : ls_codpro,
			'ced_bene'     : ls_cedbene,
			'nomproben'	   : ls_nomproben
	}	
	var ObjSon = JSON.stringify(JSONObject);	 
	window.open("reportes/sigesp_scb_rpp_ordenpago.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
}