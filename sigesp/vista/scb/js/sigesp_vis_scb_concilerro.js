///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 11-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de conciliacion bancaria
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmConciliacionBancaria = null;  //instancia del formulario de conciliacion bancaria
var Actualizar = null;
barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                     INICIO DEL FORMULARIO DETALLES DE LA CONCILIACION	
//**********************************************************************************************************************************
	//creacion del formulario de datos del documento de respaldo
	var frmDetaConciliacion = new Ext.form.FieldSet({
			width: 920,
			height: 155,
			style: 'position:absolute;left:10px;top:560px',
			title: "<H1 align='center'>Detalles de la Conciliaci&#243;n</H1>",
			autoScroll:false,
			cls:'fondo',
			items: [{
					style:'position:absolute;left:15px;top:15px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:220,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'Saldo seg&#250;n Banco',
									name:'saldo_ban',
									id:'saldoban',		//ID INCORRECTO							
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
								}]
							}]
					},
					{
					style:'position:absolute;left:500px;top:15px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:220,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'Saldo seg&#250;n Libro',
									name:'saldo_lib',
									id:'saldolib',		//ID INCORRECTO			SOLO ADMITE 2 CARACTERES (LETRA Y/O NUMERO)						
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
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
							labelWidth:220,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'Transacciones no Registradas en Banco',
									name:'trans_ban',
									id:'transban',		//ID INCORRECTO									
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
									}]
							}]
					},
					{
					style:'position:absolute;left:500px;top:45px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:220,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'Transacciones no Registradas en Libro',
									name:'trans_lib',
									id:'translib',		//ID INCORRECTO									
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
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
							labelWidth:220,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'Error en Banco',
									name:'error',
									id:'error',		//ID INCORRECTO								
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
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
							labelWidth:220,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'Saldo Movimientos Conciliados',
									name:'saldo_mc',
									id:'saldomc',		//ID INCORRECTO									
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
								}]
						}]
					},	
					{
					style:'position:absolute;left:500px;top:105px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:220,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'Diferencia',
									name:'diferencia',
									id:'difer',		//ID INCORRECTO									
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
//                                 			INICIO DEL FORMULARIO CONCILIACION BANCARIA
//**********************************************************************************************************************************
	var year = new Date().format('Y');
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
		fieldLabel : 'Mes/Año',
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
		mode : 'local',
		listeners: {
			'select': function(){
				if(this.getValue()=='01')
				{	
					Ext.getCmp('perio').setValue('01'+"/"+year);
				}
				if(this.getValue()=='02')
				{	
					Ext.getCmp('perio').setValue('02'+"/"+year);
				}
				if(this.getValue()=='03')
				{	
					Ext.getCmp('perio').setValue('03'+"/"+year);
				}
				if(this.getValue()=='04')
				{	
					Ext.getCmp('perio').setValue('04'+"/"+year);
				}
				if(this.getValue()=='05')
				{	
					Ext.getCmp('perio').setValue('05'+"/"+year);
				}
				if(this.getValue()=='06')
				{	
					Ext.getCmp('perio').setValue('06'+"/"+year);
				}
				if(this.getValue()=='07')
				{	
					Ext.getCmp('perio').setValue('07'+"/"+year);
				}
				if(this.getValue()=='08')
				{	
					Ext.getCmp('perio').setValue('08'+"/"+year);
				}
				if(this.getValue()=='09')
				{	
					Ext.getCmp('perio').setValue('09'+"/"+year);
				}
				if(this.getValue()=='10')
				{	
					Ext.getCmp('perio').setValue('10'+"/"+year);
				}
				if(this.getValue()=='11')
				{	
					Ext.getCmp('perio').setValue('11'+"/"+year);
				}
				if(this.getValue()=='12')
				{	
					Ext.getCmp('perio').setValue('12'+"/"+year);
				}
			}
	}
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
//		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_conciliacion.php',
//		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_pagodirecto.php',
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_progpago.php',
		parametros: "ObjSon={'operacion': 'catalogo_banco'}",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'codiban',valor:'codban'},
		           {etiqueta:'Nombre',id:'nombban',valor:'nomban'}],
		           posicion:'position:absolute;left:5px;top:32px',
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
		           tipbus:'P',
		           binding:'C',
		           anchofieldset: 600,
		           hiddenvalue:'',
		           defaultvalue:'',
		           allowblank:true
	});
	//fin componente para el campo banco
//----------------------------------------------------------------------------------------------------------------------------------	
	//Creando el campo de cuentas de bancos 
	var ctabanco = Ext.data.Record.create([
						{name: 'codban'},
						{name: 'ctaban'},
						{name: 'codemp'},
						{name: 'codtipcta'},
						{name: 'ctabanext'},
						{name: 'dencta'},
						{name: 'sc_cuenta'},
						{name: 'fecapr'},
						{name: 'feccie'},
						{name: 'estact'},
						{name: 'ctaserext'}
				]);
	
	var dsctabanco = new Ext.data.Store({
					 	reader: new Ext.data.JsonReader({
					 	root: 'raiz',             
					 	id: "id"},ctabanco)
	  			});
						
	var cmctabanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 30, sortable: true, dataIndex: 'ctaban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 45, sortable: true, dataIndex: 'dencta'},
						{header: "<H1 align='center'>Tipo</H1>", width: 25, sortable: true, dataIndex: 'codtipcta' },
						{header: "<H1 align='center'>Contable</H1>", width: 35, sortable: true, dataIndex: 'sc_cuenta'},
						{header: "<H1 align='center'>Descrpci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'ctabanext'}, //DATO INCORRECTO
						{header: "<H1 align='center'>Apertura</H1>", width: 35, sortable: true, dataIndex: 'fecapr'}
				]);
	//fin creando datastore y columnmodel para el catalogo de cuentas de bancos 
	
	//componente campocatalogo para el campo cuentas de bancos
	cmbctabanco = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Cuentas de Bancos</H1>",
		id:'catalagocuenta',
		anchoformbus: 570,
		altoformbus:130,
		anchogrid: 570,
		altogrid: 400,
		anchoven: 600,
		altoven: 400,
		datosgridcat: dsctabanco,
		colmodelocat: cmctabanco,
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_pagodirecto.php',
		parametros: "ObjSon={'operacion': 'catalogo_ctabanco'}",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'ctasban',valor:'ctaban'},
		           {etiqueta:'Nombre',id:'densban',valor:'dencta'}],
		           posicion:'position:absolute;left:5px;top:59px',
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
		           anchofieldset: 600,
		           hiddenvalue:'',
		           defaultvalue:'',
		           allowblank:true,
		           validarMostrar:1,
		           fnValidarMostrar: validarCatalogoBanco,
		           msjValidarMostrar: 'Debe seleccionar el Banco asociado a la Cuenta'
	});
	//fin componente para el campo cuentas de bancos 
//----------------------------------------------------------------------------------------------------------------------------------	  
	//creando datastore y columnmodel para la grid de gastos
	var reMovimientos = Ext.data.Record.create([
		{name: 'docum'},
		{name: 'fecha'},
		{name: 'conce'},
		{name: 'monto'},
		{name: 'opera'},
		{name: 'est_mov'},
		{name: 'fec_con'},
		{name: 'estreglib'},
		{name: 'car_ord'}
	]);
	
	var dsMovimientos =  new Ext.data.Store({
	reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reMovimientos )
	});
						
	var cmMovimientos = new Ext.grid.ColumnModel([
		{header: "<CENTER>Todos</CENTER>", width:30, sortable:true, editor: new Ext.grid.CheckboxSelectionModel()},
		{header: "<CENTER>Documento</CENTER>", width: 45, sortable: true, dataIndex: 'docum'},
		{header: "<CENTER>Fecha</CENTER>", width: 32, sortable: true, dataIndex: 'fecha'},
		{header: "<CENTER>Concepto</CENTER>", width: 40, sortable: true, dataIndex: 'conce'},
		{header: "<CENTER>Monto</CENTER>", width: 31, sortable: true, dataIndex: 'monto'},
		{header: "<CENTER>Operaci&#243;n</CENTER>", width: 41, sortable: true, dataIndex: 'opera'},
		{header: "<CENTER>Estatus Movimiento</CENTER>", width: 62, sortable: true, dataIndex: 'est_mov'},
		{header: "<CENTER>Fecha Conciliaci&#243;n</CENTER>", width: 62, sortable: true, dataIndex: 'fec_con'},
		{header: "<CENTER>Registro Libro Conciliaci&#243;n</CENTER>", width: 80, sortable: true, dataIndex: 'estreglib'},
		{header: "<CENTER>Carta Orden</CENTER>", width: 45, sortable: true, dataIndex: 'car_ord'}
	]);
								
	//creando grid para los detalles de gastos
	gridMovimientos = new Ext.grid.EditorGridPanel({
		width:900,
		height:200,
		frame:true,
		title:"<H1 align='center'>Movimientos Bancarios a conciliar</H1>",
		style: 'position:absolute;left:15px;top:270px',
		autoScroll:true,
		border:true,
		ds: dsMovimientos,
		cm: cmMovimientos,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
		stripeRows: true,
		viewConfig: {forceFit:true}
	});
//creacion del fielset frmMov
	frmMov = new Ext.form.FieldSet({
		title:'',
		style:'position:absolute;left:15px;top:170px',
		border:false,
		width:900,
		height:55,
		items: [{
				style:'position:absolute;left:150px;top:15px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						items: [{
								xtype:"button",
								text:'Cargar Movimientos',
								id:'btnaceptar',
								iconCls:'bmenuaceptar',
								handler: function(){
									if(Ext.getCmp('ctaban').getValue()=='')
									{
										Ext.Msg.show({
										title:'Mensaje',
										msg:'Complete los Datos de la Conciliaci&#243;n (Banco, Cuenta, Per&#237;odo)',
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.INFO
										});
									}
									else{
										}
								}
							}]
						}]
				},
				{
				style:'position:absolute;left:350px;top:15px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						items: [{
								xtype:"button",
								text:'Detalles Conciliaci&#243;n',
								id:'btnaceptar',
								iconCls:'bmenuaceptar',
								listeners: {
									'click': function ()
									{
									alert("AQUI SE DEBE CARGAR LA GRID");	
									}
								}
						}]
					}]
				},	
				{
				style:'position:absolute;left:550px;top:15px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						items: [{
								xtype:"button",
								text:'Errores en Banco',
								id:'btnaceptar',
								iconCls:'bmenuaceptar',
								handler: CatalogoErrorBanco
							}]
					}]
				}]
	});

//-----------------------------------------------------------------------------------------------------------------------------------																						
//*********************************************************************************************************************************
//Creacion del formulario conciliacion bancaria
	var Xpos = ((screen.width/2)-(475));
	frmConciliacionBancaria = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 970,
		height: 500,
		title: "<H1 align='center'>Error de Banco</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
		items: [{				
				style: 'position:absolute;left:10px;top:15px',
				border:true,
				width: 920,
				height: 532,
				xtype:"fieldset",
				cls :'fondo',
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
										fieldLabel:'Per&#237;odo',
										name:'periodo',
										id:'perio',			//ID INCORRECTO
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
						style:'position:absolute;left:320px;top:15px',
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
						style:'position:absolute;left:470px;top:15px',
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
						cmbbanco.fieldsetCatalogo,
						cmbctabanco.fieldsetCatalogo,
						{
						style:'position:absolute;left:15px;top:96px',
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
										name:'ctacon',			//ID INCORRECTO
										id:'numdoc',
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
						style:'position:absolute;left:670px;top:96px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:70,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Disponible',
										name:'disponible',
										id:'dispmov', 		//FALTA ID CORRECTO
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
						style:'position:absolute;left:15px;top:123px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [{
										xtype:"checkbox",
										fieldLabel:'Cerrar Conciliaci&#243;n',
										labelSeparator:'',
										id: 'cerrconc', // FALTA ID CORRECTO
										inputValue:1,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'0',
										allowBlank:false					
								}]
							}]
						},
						{
						style:'position:absolute;left:-40px;top:210px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:150,
								items:[{
										xtype:"radiogroup",
										labelSeparator:'',
										columns: [100, 150, 150, 120, 100, 100],
										id:'codcatop',		
										binding:true,
										items: [{
												boxLabel: "Todas", 
												name: "rbstipopb", 
												inputValue: 'TD', 
												listeners:{
													'check': function (checkbox, checked)
													{
														if(Ext.getCmp('ctaban').getValue()=='')
														{	
															Ext.Msg.show({
																title:'Mensaje',
																msg: 'Complete los datos de la Conciliaci&#243;n (Banco, Cuenta, Per&#237;odo)',
																buttons: Ext.Msg.OK,
																icon: Ext.MessageBox.INFO
															});	
														}
														else{
														}
													}
												}
												},
												{
												boxLabel: "Notas de D&#233;bito", 
												name: "rbstipopb", 
												inputValue: 'ND',
												listeners:{
													'check': function (checkbox, checked)
													{
														if(Ext.getCmp('ctaban').getValue()=='')
														{	
															Ext.Msg.show({
																title:'Mensaje',
																msg: 'Complete los datos de la Conciliaci&#243;n (Banco, Cuenta, Per&#237;odo)',
																buttons: Ext.Msg.OK,
																icon: Ext.MessageBox.INFO
															});	
														}
														else{
														}
													}
												}
												},
												{
												boxLabel: "Notas de Cr&#233;dito", 
												name: "rbstipopb", 
												inputValue: 'NC',
												listeners:{
													'check': function (checkbox, checked)
													{
														if(Ext.getCmp('ctaban').getValue()=='')
														{	
															Ext.Msg.show({
																title:'Mensaje',
																msg: 'Complete los datos de la Conciliaci&#243;n (Banco, Cuenta, Per&#237;odo)',
																buttons: Ext.Msg.OK,
																icon: Ext.MessageBox.INFO
															});	
														}
														else{
														}
													}
												}
												},
												{
												boxLabel: "Dep&#243;sitos", 
												name: "rbstipopb", 
												inputValue: 'DP',
												listeners:{
													'check': function (checkbox, checked)
													{
														if(Ext.getCmp('ctaban').getValue()=='')
														{	
															Ext.Msg.show({
																title:'Mensaje',
																msg: 'Complete los datos de la Conciliaci&#243;n (Banco, Cuenta, Per&#237;odo)',
																buttons: Ext.Msg.OK,
																icon: Ext.MessageBox.INFO
															});	
														}
														else{
														}
													}
												}
												},
												{
												boxLabel: "Retiros", 
												name: "rbstipopb", 
												inputValue: 'RE',
												listeners:{
													'check': function (checkbox, checked)
													{
														if(Ext.getCmp('ctaban').getValue()=='')
														{	
															Ext.Msg.show({
																title:'Mensaje',
																msg: 'Complete los datos de la Conciliaci&#243;n (Banco, Cuenta, Per&#237;odo)',
																buttons: Ext.Msg.OK,
																icon: Ext.MessageBox.INFO
															});	
														}
														else{
														}
													}
													}
												},
												{
												boxLabel: "Cheques", 
												name: "rbstipopb", 
												inputValue: 'CH',
												listeners:{
													'check': function (checkbox, checked)
													{
														if(Ext.getCmp('ctaban').getValue()=='')
														{	
															Ext.Msg.show({
																title:'Mensaje',
																msg: 'Complete los datos de la Conciliaci&#243;n (Banco, Cuenta, Per&#237;odo)',
																buttons: Ext.Msg.OK,
																icon: Ext.MessageBox.INFO
															});	
														}
														else{
														}
													}
												}
												}]
										}]
								}]
						},
						{
						style:'position:absolute;left:15px;top:490px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								items: [{
										xtype:"button",
										text:'Generar Monto a Conciliar',
										id:'btnaceptar',
										iconCls:'bmenuaceptar',
										listeners: {
											'click': function ()
											{
												alert("AQUI SE DEBE CARGAR LA GRID");	
											}
										}
									}]
							}]
						}]
				},frmMov,gridMovimientos,frmDetaConciliacion]
	});		
	irNuevo();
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
function CatalogoErrorBanco()
{
//funcion para validar si dentro del catalogo de banco se ha seleccionado alguna entidad bancaria
	function validarCatalogoBanco2(){
		var unidadOk = true;
		if(Ext.getCmp('codban').getValue()==''){
			unidadOk = false;
		}
		
		return unidadOk;
	}
//----------------------------------------------------------------------------------------------------------------------------------
	//creando store para la operacion
	var operacion = [ 
					['Nota Débito','ND'], 
					['Nota Crédito','NC'],
					['Cheque','CH'],
					['Depósito','DP'],
					['Retiro','RE']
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
						//alert("PASO");
						if(this.getValue()=='NC')
						{	
							Ext.getCmp('codafect').enable();
							Ext.getCmp('chevau').disable();
							Ext.getCmp('blInt').enable();
							Ext.getCmp('blNCo').enable();
						}
						else if(this.getValue()=='ND')
						{
							Ext.getCmp('codafect').enable();
							Ext.getCmp('chevau').disable();
							Ext.getCmp('blInt').disable();
							Ext.getCmp('blNCo').enable();
						}
						else if(this.getValue()=='DP')
						{	
							Ext.getCmp('codafect').enable();
							Ext.getCmp('chevau').disable();
							Ext.getCmp('blInt').disable();
							Ext.getCmp('blNCo').enable();
						}
						else if(this.getValue()=='RE')
						{
							Ext.getCmp('codafect').disable();
							Ext.getCmp('chevau').disable();
							Ext.getCmp('blInt').disable();
							Ext.getCmp('blNCo').enable();
						}
						else if(this.getValue()=='CH')
						{
							Ext.getCmp('codafect').enable();
							Ext.getCmp('chevau').enable();
							Ext.getCmp('blInt').disable();
							Ext.getCmp('blNCo').enable();
						}
				}}
	});
	//fin creando store para el combo tipo operacion
//----------------------------------------------------------------------------------------------------------------------------------
	//Creando el campo de banco 
	var catbanco = Ext.data.Record.create([
						{name: 'catcodban'},		//ID INCORRECTO
						{name: 'catnomban'},		//ID INCORRECTO
						{name: 'codemp'},
						{name: 'dirban'},
						{name: 'telban'},
						{name: 'conban'},
						{name: 'movcon'},
						{name: 'esttesnac'},
						{name: 'codsudeban'}
				]);
	
	var dscatbanco = new Ext.data.Store({
				  	reader: new Ext.data.JsonReader({
				  	root: 'raiz',             
				  	id: "id"},catbanco)
	  			});
						
	var cmcatbanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'catcodban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'catnomban'}
				]);
	//fin creando datastore y columnmodel para el catalogo de bancos 
	
	//componente campocatalogo para el campo banco
	cmbcatbanco = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Bancos</H1>",
		id: 'catalogobancos',
		anchoformbus: 450,
		altoformbus:130,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		datosgridcat: dscatbanco,
		colmodelocat: cmcatbanco,
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
		parametros: "ObjSon={'operacion': 'catalogo_banco'}",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'cat_codiban',valor:'catcodban'},
		           {etiqueta:'Nombre',id:'cat_nombban',valor:'catnomban'}],
		           posicion:'position:absolute;left:5px;top:32px',
		           tittxt:'Banco',
		           idtxt:'catcodban',
		           campovalue:'catcodban',
		           anchoetiquetatext:130,
		           anchotext:150,
		           anchocoltext:0.45,
		           idlabel:'catnomban',
		           labelvalue:'catnomban',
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
	//Creando el campo de cuentas de bancos 
	var catctabanco = Ext.data.Record.create([
						{name: 'codban'},
						{name: 'catctaban'},		//ID INCORRECTO
						{name: 'codemp'},
						{name: 'codtipcta'},		
						{name: 'ctabanext'},		
						{name: 'catdencta'},		//ID INCORRECTO
						{name: 'sc_cuenta'},		
						{name: 'fecapr'},			
						{name: 'feccie'},
						{name: 'estact'},
						{name: 'ctaserext'}
				]);
	
	var dscatctabanco = new Ext.data.Store({
					 	reader: new Ext.data.JsonReader({
					 	root: 'raiz',             
					 	id: "id"},catctabanco)
	  			});
						
	var cmcatctabanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 30, sortable: true, dataIndex: 'catctaban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 45, sortable: true, dataIndex: 'catdencta'},
						{header: "<H1 align='center'>Tipo</H1>", width: 25, sortable: true, dataIndex: 'codtipcta' },
						{header: "<H1 align='center'>Contable</H1>", width: 35, sortable: true, dataIndex: 'sc_cuenta'},
						{header: "<H1 align='center'>Descrpci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'ctabanext'},
						{header: "<H1 align='center'>Apertura</H1>", width: 35, sortable: true, dataIndex: 'fecapr'}
				]);
	//fin creando datastore y columnmodel para el catalogo de cuentas de bancos 
	
	//componente campocatalogo para el campo cuentas de bancos
	cmbcatctabanco = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Cuentas de Bancos</H1>",
		id:'catalagocuentas',
		anchoformbus: 570,
		altoformbus:130,
		anchogrid: 570,
		altogrid: 400,
		anchoven: 600,
		altoven: 400,
		datosgridcat: dscatctabanco,
		colmodelocat: cmcatctabanco,
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
		parametros: "ObjSon={'operacion': 'catalogo_ctabanco'}",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'cat_ctasban',valor:'catctaban'},
		           {etiqueta:'Denominaci&#243;n',id:'cat_densban',valor:'catdencta'}],
		           posicion:'position:absolute;left:5px;top:59px',
		           tittxt:'C&#243;digo',
		           idtxt:'catctaban',
		           campovalue:'catctaban',
		           anchoetiquetatext:130,
		           anchotext:150,
		           anchocoltext:0.45,
		           idlabel:'catdencta',
		           labelvalue:'catdencta',
		           anchocoletiqueta:0.55,
		           anchoetiqueta:300,
		           tipbus:'P',
		           binding:'C',
		           anchofieldset: 665,
		           hiddenvalue:'',
		           defaultvalue:'',
		           allowblank:true,
		           validarMostrar:1,
		           fnValidarMostrar: validarCatalogoBanco2,
		           msjValidarMostrar: 'Debe seleccionar el Banco asociado a la Cuenta'
				});
	//fin componente para el campo cuentas de bancos 
//----------------------------------------------------------------------------------------------------------------------------------
	//creando store para la afectacion
	var afectacion = 	[
                    	['Cobrado','CB'],
						['Devengado y Cobrado','DC'],
						['COMPROMISO, CAUSADO, PAGADO','CP'],
						['PAGO','PG']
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
		emptyText:'--- Seleccione ---',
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
		fieldLabel : 'Tipo Concepto',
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
	//creando store para la tipo ajuste
	var tipo_ajuste = [
					  ['Partidas no Registradas en Banco','NG']
					  ]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var sttipoajuste = new Ext.data.SimpleStore({
		fields : ['etiqueta','valor'],
		data : tipo_ajuste
	});
	//fin creando store para el combo tipo ajuste

	//creando objeto combo tipo concepto
	var cmbtipoajuste = new Ext.form.ComboBox({
		store : sttipoajuste,
		fieldLabel : 'Tipo Ajuste',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'codtipajus', // falta colocar el campo id correctamente
		width : 220,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario del catalogo de errores en banco
	var frmErrorBanco = new Ext.FormPanel({
			width: 805,
			height: 405,
			style: 'position:absolute;left:5px;top:0px',
			frame: true,
			autoScroll: true,
			items: [{
					xtype:"fieldset", 
					title:'',
					border:true,
					width: 790,
					height: 390,
					cls: 'fondo',
					style: 'position:absolute;left:0px;top:0px',
					items:[{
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
							style:'position:absolute;left:550px;top:15px',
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
											 width:150,
											 binding:true,
											 hiddenvalue:'',
											 defaultvalue:'1900-01-01',
											 allowBlank:true,
											 autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
										}]
									}]
							},
							cmbcatbanco.fieldsetCatalogo,
							cmbcatctabanco.fieldsetCatalogo,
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
											fieldLabel:'Cuenta Contable',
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
							style:'position:absolute;left:550px;top:96px',
							layout:"form",
							border:false,
							labelWidth:70,
							items: [{
									 xtype:"textfield",
									 labelSeparator:'',
									 fieldLabel:'Disponible',
									 name:'disponible',
									 id:'disperrmov', //FALTA ID CORRECTO
									 width:150,
									 binding:true,
									 hiddenvalue:'',
									 defaultvalue:'',
									 allowBlank:true,
									 autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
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
							style:'position:absolute;left:550px;top:123px',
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
											id:'chevau',
											width:150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											allowBlank:false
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
									labelWidth:130,
									items: [cmbafectacion]
								}]
							},
							{
							style:'position:absolute;left:450px;top:150px',
							layout:"column",
							border:false,
							items: [{
									layout:"form",
									border:false,
									labelWidth:100,
									items: [cmbtipoconcepto]
								}]
							},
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
											fieldLabel:'Concepto Movimiento',
											name:'concepto',
											id:'codconmov',
											width:625,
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
									labelWidth:130,
									items: [cmbtipoajuste]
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
							style:'position:absolute;left:390px;top:231px',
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
							style:'position:absolute;left:465px;top:258px',
							layout:"column",
							border:false,
							items: [{
									layout:"form",
									border:false,
									labelWidth:155,
									items: [{
											xtype:"textfield",
											labelSeparator:'',
											fieldLabel:'Monto Objeto a Retenci&#243;n', //CHEQUEAR! SE DEBE LLENAR SOLO COLOCANDO EL MISMO MONTO CON OPCION A MODIFICARLO A UN VALOR < AL MONTO SIEMPRE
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
											fieldLabel:'Monto Retenido', //CHEQUEAR! ESTE VALOR TAMBIEN LO DEBE MOSTRAR SOLO, VIENE DE UN CALCULO (MONTO_RETENIDO=MONTO-MOR) "CREO QUE ES ASI"
											name:'monret',
											id:'monret',  //FALTA ID CORRECTO
											width:150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											allowBlank:false
										}]
								}]
							},
							{
							style:'position:absolute;left:46px;top:312px',			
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
							},
							{
							layout:"column",
							defaults:{border: false},
							style:'position:absolute;left:600px;top:350px', 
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
										ventanaCatalogoErrorBanco.close();
									}
									}]
								}]
							}]
				}]
	});		
//----------------------------------------------------------------------------------------------------------------------------------	
	
	var ventanaCatalogoErrorBanco = new Ext.Window({
    		title: "<H1 align='center'>Errores en Banco</H1>",
            width:815,
            height:435,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmErrorBanco]
	});
	
	ventanaCatalogoErrorBanco.show();
}
//FIN DEL FORMULARIO ERRORES EN BANCO//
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
													},
													failure: function ( result, request){ 
														Ext.MessageBox.alert('Error', 'Error de comunicacion con el servidor'); 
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
					},
					gridBuscarBeneficiario,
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
function irCancelar(){
	limpiarFormulario(frmConciliacionBancaria);
}

function irNuevo(){
	limpiarFormulario(frmConciliacionBancaria);
	//Ext.getCmp('codope').setValue('NC');
}

function irBuscar(){

	function validarCatalogoBanco2(){
		var unidadOk = true;
		if(Ext.getCmp('codban').getValue()==''){
			unidadOk = false;
		}

		return unidadOk;
	}
	var operacion = [ 
	                 ['Nota Débito','ND'], 
	                 ['Nota Crédito','NC'],
	                 ['Cheque','CH'],
	                 ['Depósito','DP'],
	                 ['Retiro','RE']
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
				//alert("PASO");
				if(this.getValue()=='NC')
				{	
					Ext.getCmp('codafect').enable();
					Ext.getCmp('chevau').disable();
					Ext.getCmp('blInt').enable();
					Ext.getCmp('blNCo').enable();
				}
				else if(this.getValue()=='ND')
				{
					Ext.getCmp('codafect').enable();
					Ext.getCmp('chevau').disable();
					Ext.getCmp('blInt').disable();
					Ext.getCmp('blNCo').enable();
				}
				else if(this.getValue()=='DP')
				{	
					Ext.getCmp('codafect').enable();
					Ext.getCmp('chevau').disable();
					Ext.getCmp('blInt').disable();
					Ext.getCmp('blNCo').enable();
				}
				else if(this.getValue()=='RE')
				{
					Ext.getCmp('codafect').disable();
					Ext.getCmp('chevau').disable();
					Ext.getCmp('blInt').disable();
					Ext.getCmp('blNCo').enable();
				}
				else if(this.getValue()=='CH')
				{
					Ext.getCmp('codafect').enable();
					Ext.getCmp('chevau').enable();
					Ext.getCmp('blInt').disable();
					Ext.getCmp('blNCo').enable();
				}
			}
		}
	});
	//fin creando store para el combo tipo operacion
//	----------------------------------------------------------------------------------------------------------------------------------
	//Creando el campo de banco 
	var catbanco = Ext.data.Record.create([
                   {name: 'catcodban'},		//ID INCORRECTO
                   {name: 'catnomban'},		//ID INCORRECTO
                   {name: 'codemp'},
                   {name: 'dirban'},
                   {name: 'telban'},
                   {name: 'conban'},
                   {name: 'movcon'},
                   {name: 'esttesnac'},
                   {name: 'codsudeban'}
                   ]);

	var dscatbanco = new Ext.data.Store({
		reader: new Ext.data.JsonReader({
			root: 'raiz',             
			id: "id"},catbanco)
	});

	var cmcatbanco = new Ext.grid.ColumnModel([
               {header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'catcodban'},
               {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'catnomban'}
               ]);
	//fin creando datastore y columnmodel para el catalogo de bancos 

	//componente campocatalogo para el campo banco
	cmbcatbanco = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Bancos</H1>",
		id: 'catalogobancos',
		anchoformbus: 450,
		altoformbus:130,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		datosgridcat: dscatbanco,
		colmodelocat: cmcatbanco,
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
		parametros: "ObjSon={'operacion': 'catalogo_banco'}",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'cat_codiban',valor:'catcodban'},
		           {etiqueta:'Nombre',id:'cat_nombban',valor:'catnomban'}],
		           posicion:'position:absolute;left:5px;top:32px',
		           tittxt:'Banco',
		           idtxt:'catcodban',
		           campovalue:'catcodban',
		           anchoetiquetatext:130,
		           anchotext:150,
		           anchocoltext:0.45,
		           idlabel:'catnomban',
		           labelvalue:'catnomban',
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
//	----------------------------------------------------------------------------------------------------------------------------------	
	//Creando el campo de cuentas de bancos 
	var catctabanco = Ext.data.Record.create([
                  {name: 'codban'},
                  {name: 'catctaban'},		//ID INCORRECTO
                  {name: 'codemp'},
                  {name: 'codtipcta'},		
                  {name: 'ctabanext'},		
                  {name: 'catdencta'},		//ID INCORRECTO
                  {name: 'sc_cuenta'},		
                  {name: 'fecapr'},			
                  {name: 'feccie'},
                  {name: 'estact'},
                  {name: 'ctaserext'}
                  ]);

	var dscatctabanco = new Ext.data.Store({
		reader: new Ext.data.JsonReader({
			root: 'raiz',             
			id: "id"},catctabanco)
	});

	var cmcatctabanco = new Ext.grid.ColumnModel([
          {header: "<H1 align='center'>C&#243;digo</H1>", width: 30, sortable: true, dataIndex: 'catctaban'},
          {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 45, sortable: true, dataIndex: 'catdencta'},
          {header: "<H1 align='center'>Tipo</H1>", width: 25, sortable: true, dataIndex: 'codtipcta' },
          {header: "<H1 align='center'>Contable</H1>", width: 35, sortable: true, dataIndex: 'sc_cuenta'},
          {header: "<H1 align='center'>Descrpci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'ctabanext'},
          {header: "<H1 align='center'>Apertura</H1>", width: 35, sortable: true, dataIndex: 'fecapr'}
          ]);
	//fin creando datastore y columnmodel para el catalogo de cuentas de bancos 

	//componente campocatalogo para el campo cuentas de bancos
	cmbcatctabanco = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Cuentas de Bancos</H1>",
		id:'catalagocuentas',
		anchoformbus: 570,
		altoformbus:130,
		anchogrid: 570,
		altogrid: 400,
		anchoven: 600,
		altoven: 400,
		datosgridcat: dscatctabanco,
		colmodelocat: cmcatctabanco,
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
		parametros: "ObjSon={'operacion': 'catalogo_ctabanco'}",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'cat_ctasban',valor:'catctaban'},
		           {etiqueta:'Denominaci&#243;n',id:'cat_densban',valor:'catdencta'}],
		           posicion:'position:absolute;left:5px;top:59px',
		           tittxt:'C&#243;digo',
		           idtxt:'catctaban',
		           campovalue:'catctaban',
		           anchoetiquetatext:130,
		           anchotext:150,
		           anchocoltext:0.45,
		           idlabel:'catdencta',
		           labelvalue:'catdencta',
		           anchocoletiqueta:0.55,
		           anchoetiqueta:300,
		           tipbus:'P',
		           binding:'C',
		           anchofieldset: 665,
		           hiddenvalue:'',
		           defaultvalue:'',
		           allowblank:true,
		           validarMostrar:1,
		           fnValidarMostrar: validarCatalogoBanco2,
		           msjValidarMostrar: 'Debe seleccionar el Banco asociado a la Cuenta'
	});
	//fin componente para el campo cuentas de bancos 
//	----------------------------------------------------------------------------------------------------------------------------------
	//creando store para la afectacion
	var afectacion = [
                 	 ['Cobrado','CB'],
                 	 ['Devengado y Cobrado','DC'],
                 	 ['COMPROMISO, CAUSADO, PAGADO','CP'],
                 	 ['PAGO','PG']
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
		emptyText:'--- Seleccione ---',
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
//	----------------------------------------------------------------------------------------------------------------------------------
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
		fieldLabel : 'Tipo Concepto',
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
//	----------------------------------------------------------------------------------------------------------------------------------
	//creando store para la tipo ajuste
	var tipo_ajuste = [
	                   ['Partidas no Registradas en Banco','NG']
	                   ]; // Arreglo que contiene los Documentos que se pueden controlar

	var sttipoajuste = new Ext.data.SimpleStore({
		fields : ['etiqueta','valor'],
		data : tipo_ajuste
	});
	//fin creando store para el combo tipo ajuste

	//creando objeto combo tipo concepto
	var cmbtipoajuste = new Ext.form.ComboBox({
		store : sttipoajuste,
		fieldLabel : 'Tipo Ajuste',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'codtipajus', // falta colocar el campo id correctamente
		width : 220,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
	var frmErrorBanco = new Ext.FormPanel({
		width: 805,
		height: 405,
		style: 'position:absolute;left:5px;top:0px',
		frame: true,
		autoScroll: true,
		items: [{
				xtype:"fieldset", 
				title:'',
				border:true,
				width: 790,
				height: 390,
				cls: 'fondo',
				style: 'position:absolute;left:0px;top:0px',
				items:[{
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
						style:'position:absolute;left:550px;top:15px',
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
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'1900-01-01',
										allowBlank:true,
										autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
									}]
								}]
						},
						cmbcatbanco.fieldsetCatalogo,
						cmbcatctabanco.fieldsetCatalogo,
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
										fieldLabel:'Cuenta Contable',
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
						style:'position:absolute;left:550px;top:96px',
						layout:"form",
						border:false,
						labelWidth:70,
						items: [{
								xtype:"textfield",
								labelSeparator:'',
								fieldLabel:'Disponible',
								name:'disponible',
								id:'disperrmov', //FALTA ID CORRECTO
								width:150,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								allowBlank:true,
								autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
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
						style:'position:absolute;left:550px;top:123px',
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
										id:'chevau',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:false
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
								labelWidth:130,
								items: [cmbafectacion]
							}]
						},
						{
						style:'position:absolute;left:450px;top:150px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [cmbtipoconcepto]
							}]
						},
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
										fieldLabel:'Concepto Movimiento',
										name:'concepto',
										id:'codconmov',
										width:625,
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
								labelWidth:130,
								items: [cmbtipoajuste]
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
						style:'position:absolute;left:390px;top:231px',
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
						style:'position:absolute;left:465px;top:258px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:155,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Monto Objeto a Retenci&#243;n', //CHEQUEAR! SE DEBE LLENAR SOLO COLOCANDO EL MISMO MONTO CON OPCION A MODIFICARLO A UN VALOR < AL MONTO SIEMPRE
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
										fieldLabel:'Monto Retenido', //CHEQUEAR! ESTE VALOR TAMBIEN LO DEBE MOSTRAR SOLO, VIENE DE UN CALCULO (MONTO_RETENIDO=MONTO-MOR) "CREO QUE ES ASI"
										name:'monret',
										id:'monret',  //FALTA ID CORRECTO
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:false
									}]
								}]
						},
						{
						style:'position:absolute;left:46px;top:312px',			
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
						},
						{
						layout:"column",
						defaults:{border: false},
						style:'position:absolute;left:600px;top:350px', 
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
									ventanaCatalogoErrorBanco.close();
								}
								}]
							}]
						}]
				}]
	});	
	
	var ventanaCatalogoErrorBanco = new Ext.Window({
		title: "<H1 align='center'>Errores en Banco</H1>",
		width:815,
		height:435,
		modal: true,
		closable:false,
		plain: false,
		frame:true,
		items:[frmErrorBanco]
	});
	ventanaCatalogoErrorBanco.show();
}

function irGuardar(){
	var cadjson = '';
	if(Actualizar == null) {
		cadjson      = getItems(frmConciliacionBancaria,'incluir','N',null,null);
	} 
    else {
    	cadjson      = getItems(frmConciliacionBancaria,'actualizar','N',null,null);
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
						limpiarFormulario(frmConciliacionBancaria);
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
			var cadjson = getItems(frmConciliacionBancaria,'eliminar','N',null,null);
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
								limpiarFormulario(frmConciliacionBancaria);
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