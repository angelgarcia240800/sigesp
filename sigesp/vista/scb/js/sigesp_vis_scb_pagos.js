///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 16-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista pagos
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmPagos = null;  //instancia del formulario de pagos
var Actualizar = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_pagos.php'; //ruta del controlador
var fechaPrimera = obtenerPrimerDiaMes();
var codgenesp2="";
var prov_bene2="";
var codope2="";
var idBoton2="";
barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                     		INICIO DEL FORMULARIO PROVEEDOR / BENEFICIARIO	
//**********************************************************************************************************************************
	//creacion del formulario de datos de proveedor / beneficiario
	var frmProvBene = new Ext.form.FieldSet({
		title:"Proveedor / Beneficiario",
		style: 'position:absolute;left:10px;top:130px',
		border:true,
		width: 715,
		cls :'fondo',
		height: 100,
		items: [{
				style:'position:absolute;left:70px;top:15px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						labelWidth:100,
						items:[{
								xtype:"radiogroup",
								labelSeparator:'',
								columns: [150, 150, 150],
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
													Ext.getCmp('cat_prov').setValue('');
													Ext.getCmp('cat_bene').setValue('');
													idBoton2='btnBuscarProv';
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
													Ext.getCmp('cat_prov').setValue('');
													Ext.getCmp('cat_bene').setValue('');
													idBoton2='btnBuscarBene';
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
													Ext.getCmp('cat_prov').setValue('');
													Ext.getCmp('cat_bene').setValue('');
													idBoton2='N';
												}
											}
										}
										}]
								}]
						}]
				},
				{
				style:'position:absolute;left:25px;top:50px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						labelWidth:50,
						items: [{
								xtype:"textfield",
								labelSeparator:'',
								fieldLabel:'Desde',
								name:'proveedor',
								id:'cat_prov',	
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
				style:'position:absolute;left:235px;top:50px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						items: [{
								xtype:"button",
								id:'btnBuscarProv',
								iconCls:'menubuscar',
								handler:	function(boton)
								{
									if(Ext.getCmp('prov_bene').items.items[0].checked)
									{
										CatalogoProveedores(boton.id);
									}
									else if(Ext.getCmp('prov_bene').items.items[1].checked)	
									{
										CatalogoBeneficiarios(boton.id);
									}
									else if(Ext.getCmp('prov_bene').items.items[2].checked)	
									{
										Ext.Msg.show({
											title:'Mensaje',
											msg:'Debe seleccionar un Proveedor / Beneficiario',
											buttons: Ext.Msg.OK,
											icon: Ext.MessageBox.INFO
										});
									}
									else if((Ext.getCmp('prov_bene').items.items[0] != 'P') && (Ext.getCmp('prov_bene').items.items[1] != 'B'))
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
				style:'position:absolute;left:450px;top:50px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						labelWidth:50,
						items: [{
								xtype:"textfield",
								labelSeparator:'',
								fieldLabel:'Hasta',
								name:'beneficiario',
								id:'cat_bene',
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
				style:'position:absolute;left:660px;top:50px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						items: [{
								xtype:"button",
								id:'btnBuscarBene',
								iconCls:'menubuscar',
								handler: function(boton)
								{
									if(Ext.getCmp('prov_bene').items.items[0].checked)
									{
										CatalogoProveedores(boton.id);
									}
									else if(Ext.getCmp('prov_bene').items.items[1].checked)	
									{
										CatalogoBeneficiarios(boton.id);
									}
									else if(Ext.getCmp('prov_bene').items.items[2].checked)	
									{
										Ext.Msg.show({
											title:'Mensaje',
											msg:'Debe seleccionar un Proveedor / Beneficiario',
											buttons: Ext.Msg.OK,
											icon: Ext.MessageBox.INFO
										});
									}
									else if((Ext.getCmp('prov_bene').items.items[0] != 'P') && (Ext.getCmp('prov_bene').items.items[1] != 'B'))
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
				}]
	});
//----------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO INTERVALO FECHAS
//**********************************************************************************************************************************
	//creacion del formulario de datos de intervalo de fechas
	var frmIntervaloFechas = new Ext.form.FieldSet({
		title:"Intervalo de Fechas",
		style: 'position:absolute;left:10px;top:240px',
		border:true,
		width: 715,
		cls :'fondo',
		height: 65,
		items: [{
				style:'position:absolute;left:25px;top:15px',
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
								id:'fecdesde',
								value: fechaPrimera,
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
				style:'position:absolute;left:450px;top:15px',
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
								id:'fechasta',
								value: new Date().format('Y-m-d'),
								width:150,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'1900-01-01',
								allowBlank:true,
								autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
								}]
						}]
				}]

	});			
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO OPERACIONES
//**********************************************************************************************************************************
	//creacion del formulario de datos de operaciones
	var frmOperaciones = new Ext.form.FieldSet({
		title:"Operaciones",
		style: 'position:absolute;left:10px;top:315px',
		border:true,
		width: 715,
		cls :'fondo',
		height: 60,
		items: [{
				style:'position:absolute;left:-70px;top:10px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						labelWidth:150,
						items:[{
								xtype:"radiogroup",
								labelSeparator:'',
								columns: [100, 110, 250, 150],
								id:'codope',		
								binding:true,
								items: [{
										boxLabel: "Todos", 
										name: "rbstipopb", 
										inputValue: 'T',
										checked:true
										},
										{
										boxLabel: "Cheque", 
										name: "rbstipopb", 
										inputValue: 'CH'
										},
										{
										boxLabel: "Notas D&#233;bito (Pagos de N&#243;mina)", 
										name: "rbstipopb", 
										inputValue: 'ND'
										},
										{
										boxLabel: "Carta Orden", 
										name: "rbstipopb", 
										inputValue: 'CO'
										}]
								}]
						}]
				}]
	});			
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO LISTADO DE PAGOS
//**********************************************************************************************************************************
	var opcimp = [ 
				 [ 'PDF', 'P' ], 
	             [ 'EXCEL', 'E' ] 
				 ];
	
	var stOpcimp = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : opcimp
	}); //Fin de store para el tipo de impresion
	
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
							altoformbus:100,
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
							posicion:'position:absolute;left:15px;top:30px',
							idboton:'btnBanco',
							tittxt:'Banco',
							idtxt:'codban',
							campovalue:'codban',
							anchoetiquetatext:110,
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
						{name: 'estact'}
				]);
	
	var dsctabanco = new Ext.data.Store({
					 	reader: new Ext.data.JsonReader({
					 	root: 'raiz',             
					 	id: "id"},ctabanco)
	  			});
						
	var cmctabanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 30, sortable: true, dataIndex: 'ctaban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 45, sortable: true, dataIndex: 'dencta'},
						{header: "<H1 align='center'>Tipo</H1>", width: 25, sortable: true, dataIndex: 'nomtipcta' },
						{header: "<H1 align='center'>Contable</H1>", width: 35, sortable: true, dataIndex: 'sc_cuenta'},
						{header: "<H1 align='center'>Descripci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'denominacion'}, //DATO INCORRECTO
						{header: "<H1 align='center'>Apertura</H1>", width: 35, sortable: true, dataIndex: 'fecapr'}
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
							rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_progpago.php',
							parametros: "ObjSon={'operacion': 'catalogo_ctabanco'",
							arrfiltro:[{etiqueta:'C&#243;digo',id:'ctasban',valor:'ctaban'},
									   {etiqueta:'Nombre',id:'densban',valor:'dencta'}],
							posicion:'position:absolute;left:15px;top:60px',
							idboton:'btnCuenta',
							tittxt:'Cuenta Bancaria',
							idtxt:'ctaban',
							campovalue:'ctaban',
							anchoetiquetatext:110,
							anchotext:150,
							anchocoltext:0.35,
							idlabel:'dencta',
							labelvalue:'dencta',
							anchocoletiqueta:0.65,
							anchoetiqueta:300,
							tipbus:'P',
							binding:'C',
							arrtxtfiltro:['codban'],
							hiddenvalue:'',
							defaultvalue:'',
							allowblank:true,
							validarMostrar:1,
							fnValidarMostrar: validarCatalogoBanco,
							msjValidarMostrar: 'Debe seleccionar el Banco asociado a la Cuenta'
				});
	//fin componente para el campo cuentas de bancos 
//----------------------------------------------------------------------------------------------------------------------------------	  
	//creando store para el filtrar
	var filtrar = 	[
					['Documento','D'],
					['Fecha','F'],
					['Solicitud','S'],
					['Cuenta','C'],
					['Monto','M'],
					['Proveedor / Beneficiario','P']
					]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stfiltrar = new Ext.data.SimpleStore({
		fields : ['etiqueta','valor'],
		data : filtrar
	});
	//fin creando store para el combo filtrar

	//creando objeto combo filtrar
	var cmbfiltrar = new Ext.form.ComboBox({
		store : stfiltrar,
		fieldLabel : 'Filtrar por',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'codfil',
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
	
//Creando fieldset de frmFiltrar 
	frmFiltrar = new Ext.form.FieldSet({
			width: 715,
			height: 60,
			style:'position:absolute;left:10px;top:390px',
			cls :'fondo',
			items: [{
					layout:"column",
					style: 'position:absolute;left:30px;top:15px',
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:60,
							items: [cmbfiltrar]
							}]
					},
					{
					layout: "column",
					border: false,
					style: 'position:absolute;left:425px;top:15px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 105,
							items: [{
									xtype: 'combo',
									fieldLabel: 'Tipo de Impresion',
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
									changeCheck: function()
									{
										var textvalor = this.getValue();
										dsSolCot.filter('tiposolcot',textvalor,true);
										if(String(textvalor) !== String(this.startValue))
										{
											this.fireEvent('change', this, textvalor, this.startValue);
										} 
									}, 
									initEvents: function()
									{
										AgregarKeyPress(this);
									}
								}]
						}]
					}]
		});
	
//----------------------------------------------------------------------------------------------------------------------------------
//Creacion del formulario pagos
	var Xpos = ((screen.width/2)-(380));
	frmPagos = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 750,
		height: 500,
		title: "<H1 align='center'>Listado de Pagos</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
		items: [{
				xtype:"fieldset", 
		    	style: 'position:absolute;left:10px;top:10px',
		    	border:true,
		    	width: 715,
		    	cls :'fondo',
		    	height: 110,
				items: [{
						style:'position:absolute;left:108px;top:10px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:150,
								items:[{
										xtype:"radiogroup",
										labelSeparator:'',
										columns: [150, 150],
										id:'codgenesp',		
										binding:true,
										items: [{
												boxLabel: "General", 
												name: "rbstipopb", 
												inputValue: 'G', 
												listeners:{	
															'check': function (checkbox, checked) 
																{
																	if(checked)
																	{
																		Ext.getCmp('codban').reset();
																		Ext.getCmp('ctaban').reset();
																		Ext.getCmp('cat_prov').reset();
																		Ext.getCmp('cat_bene').reset();
																		Ext.getCmp('nomban').reset();
																		Ext.getCmp('dencta').reset();
																		Ext.getCmp('btnBanco').disable();
																		Ext.getCmp('btnCuenta').disable();
																		if (idBoton2=='btnBuscarProv')
																		{
																			Ext.getCmp('btnBuscarProv').disable();
																		}
																		else
																		{
																			Ext.getCmp('btnBuscarBene').disable();
																		}
																	}
																}
															}
												},
												{
												boxLabel: "Espec&#237;fico", 
												name: "rbstipopb", 
												inputValue: 'E',
												listeners:{	
													'check': function (checkbox, checked) 
														{
															if(checked)
															{
																Ext.getCmp('codban').reset();
																Ext.getCmp('ctaban').reset();
																Ext.getCmp('cat_prov').reset();
																Ext.getCmp('cat_bene').reset();
																Ext.getCmp('nomban').reset();
																Ext.getCmp('dencta').reset();
																Ext.getCmp('btnBanco').enable();
																Ext.getCmp('btnCuenta').enable();
																if (idBoton2=='btnBuscarProv')
																{
																	Ext.getCmp('btnBuscarProv').enable();
																}
																else
																{
																	Ext.getCmp('btnBuscarBene').enable();
																}
															}
														}
													}
												}]
										}]
								}]
						},cmbbanco.fieldsetCatalogo,
						cmbctabanco.fieldsetCatalogo]	
	 			},frmProvBene,frmIntervaloFechas,frmOperaciones,frmFiltrar]
	 });		
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
//funcion para validar si dentro del catalogo de banco se ha seleccionado alguna entidad bancaria
	function validarCatalogoBanco()
	{
		var unidadOk = true;
		if(Ext.getCmp('codban').getValue()==''){
			unidadOk = false;
		}
		
		return unidadOk;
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

function CatalogoProveedores(idBoton)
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
	//	sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
		stripeRows: true,
		viewConfig: {forceFit:true}
	});
	
	if(idBoton == 'btnBuscarProv')
	{	
		gridVentanaProveedor.on({
		'rowdblclick': {
			fn: function(grid, numFila, evento){
				var registro = grid.getStore().getAt(numFila);
				Ext.getCmp('cat_prov').setValue(registro.get('cod_pro'));
				gridVentanaProveedor.destroy();
				ventanaEstructura.destroy();
				}
			}
		});
	}
	else if(idBoton == 'btnBuscarBene')
	{
		gridVentanaProveedor.on({
		'rowdblclick': {
			fn: function(grid, numFila, evento){
				var registro = grid.getStore().getAt(numFila);
				Ext.getCmp('cat_bene').setValue(registro.get('cod_pro'));
				gridVentanaProveedor.destroy();
				ventanaEstructura.destroy();
				}
			}
		});
	}
		 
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
						style: 'position:absolute;left:15px;top:15px',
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
						style: 'position:absolute;left:15px;top:45px',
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
						style: 'position:absolute;left:15px;top:75px',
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
						style: 'position:absolute;left:15px;top:105px',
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
						style: 'position:absolute;left:300px;top:109px',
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
						style: 'position:absolute;left:15px;top:135px',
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
						style: 'position:absolute;left:300px;top:135px',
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
						style: 'position:absolute;left:560px;top:135px',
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
									if(idBoton == 'btnBuscarProv')
									{
										Ext.getCmp('cat_prov').setValue(registro.get('cod_pro'));
										gridVentanaProveedor.destroy();
										ventanaEstructura.destroy();
									}
									else if(idBoton == 'btnBuscarBene')
									{
										Ext.getCmp('cat_bene').setValue(registro.get('cod_pro'));
										gridVentanaProveedor.destroy();
										ventanaEstructura.destroy();
									}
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
function CatalogoBeneficiarios(idBoton)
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
	//	sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
		stripeRows: true,
		viewConfig: {forceFit:true}
	});
		
	if(idBoton == 'btnBuscarProv')
	{
		gridVentanaBeneficiario.on({
		'rowdblclick': {
			fn: function(grid, numFila, evento){
				var registro = grid.getStore().getAt(numFila);
				Ext.getCmp('cat_prov').setValue(registro.get('ced_bene'));
				gridVentanaBeneficiario.destroy();
				ventanaEstructura.destroy();
				}
			}
		});
	}
	else if(idBoton == 'btnBuscarBene')
	{
		gridVentanaBeneficiario.on({
		'rowdblclick': {
			fn: function(grid, numFila, evento){
				var registro = grid.getStore().getAt(numFila);
				Ext.getCmp('cat_bene').setValue(registro.get('ced_bene'));
				gridVentanaBeneficiario.destroy();
				ventanaEstructura.destroy();
				}
			}
		});
	}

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
						style: 'position:absolute;left:15px;top:15px',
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
						style: 'position:absolute;left:15px;top:45px',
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
						style: 'position:absolute;left:15px;top:75px',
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
						style: 'position:absolute;left:450px;top:75px',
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
									if(idBoton == 'btnBuscarProv')
									{
										Ext.getCmp('cat_prov').setValue(registro.get('ced_bene'));
										gridVentanaBeneficiario.destroy();
										ventanaEstructura.destroy();
									}
									else if(idBoton == 'btnBuscarBene')
									{
										Ext.getCmp('cat_bene').setValue(registro.get('ced_bene'));
										gridVentanaBeneficiario.destroy();
										ventanaEstructura.destroy();
									}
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
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
function irImprimir()
{
	var radio= Ext.getCmp('codgenesp');
	for (var j = 0; j < radio.items.length; j++)
	{
	  if (radio.items.items[j].checked)
	  {
		codgenesp2 = radio.items.items[j].inputValue;
		break;
	  }
	}
	
	var radio2= Ext.getCmp('prov_bene');
	for (var j = 0; j < radio2.items.length; j++)
	{
	  if (radio2.items.items[j].checked)
	  {
		prov_bene2 = radio2.items.items[j].inputValue;
		break;
	  }
	}

	var radio3= Ext.getCmp('codope');
	for (var j = 0; j < radio3.items.length; j++)
	{
	  if (radio3.items.items[j].checked)
	  {
		codope2 = radio3.items.items[j].inputValue;
		break;
	  }
	}
	
	var fecdes2 = Ext.getCmp('fecdesde').getValue();
	var fechas2 = Ext.getCmp('fechasta').getValue();
	fecdes2 = fecdes2.format(Date.patterns.fechacorta);
	fechas2 = fechas2.format(Date.patterns.fechacorta);
	
	var JSONObject = {
		    'codgenesp'  : codgenesp2,
			'codban'     : Ext.getCmp('codban').getValue(),
			'nomban'	 : Ext.getCmp('nomban').getValue(),	
		    'ctaban'     : Ext.getCmp('ctaban').getValue(),
			'dencta'	 : Ext.getCmp('dencta').getValue(),
			'prov_bene'	 : prov_bene2,
			'cat_prov'	 : Ext.getCmp('cat_prov').getValue(),
			'cat_bene'	 : Ext.getCmp('cat_bene').getValue(),
		    'fecdes'     : fecdes2,
		    'fechas'     : fechas2,
			'codope'     : codope2,
            'codfil'	 : Ext.getCmp('codfil').getValue()	
	}
	var ObjSon = JSON.stringify(JSONObject);	 
	if (codgenesp2=="")
	{
		alert("Debe marcar General o Especifico");
	}
	else
	{
		if(Ext.getCmp('tipoimp').getValue() == 'E')
		{
			if (codgenesp2=='E')
			{
				if ((prov_bene2=="")||(Ext.getCmp('codban').getValue()=="")||(Ext.getCmp('ctaban').getValue()=="")||(Ext.getCmp('cat_prov').getValue()=="")||Ext.getCmp('cat_bene').getValue()=="")
				{
					alert("Para este reporte debe llenar proveedor, codigo de banco y cuenta bancaria.")
				}
				else
				{
					window.open("reportes/sigesp_scb_rpp_pagos_excel.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
				}
			}
			else
			{
				window.open("reportes/sigesp_scb_rpp_pagos_excel.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
			}
		}
		else
		{
			if (codgenesp2=='E')
			{
				if ((prov_bene2=="")||(Ext.getCmp('codban').getValue()=="")||(Ext.getCmp('ctaban').getValue()=="")||(Ext.getCmp('cat_prov').getValue()=="")||Ext.getCmp('cat_bene').getValue()=="")
				{
					alert("Para este reporte debe llenar proveedor, codigo de banco y cuenta bancaria.")
				}
				else
				{
					window.open("reportes/sigesp_scb_rpp_pagos_pdf.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
				}
			}
			else
			{
				window.open("reportes/sigesp_scb_rpp_pagos_pdf.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
			}
		}
	}
}
