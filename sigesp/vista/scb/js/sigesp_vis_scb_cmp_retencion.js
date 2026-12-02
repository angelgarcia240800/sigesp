///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 28-12-2012
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista crear retenciones iva
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmCrearCmpRetencion = null;  //instancia del formulario de retenciones iva
var Actualizar = null;
var cmbfecha = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_retencionesiva.php'; //ruta del controlador
var rutac ='../../controlador/scb/sigesp_ctr_scb_cmp_retencion.php'; //ruta del controlador
var rutapb ='../../controlador/scb/sigesp_ctr_scb_pagos.php'; //ruta del controlador

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                     INICIO DEL FORMULARIO TIPO DE RETENCION	
//**********************************************************************************************************************************
	var textCatbene = new Ext.form.TextField({
		labelSeparator:'',
		fieldLabel:'Hasta',
		name:'beneficiario',
		id:'cat_bene',
		width:150,
		binding:true,
		hiddenvalue:'',
		defaultvalue:'',
		allowBlank:true,
		autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
	})
	
	var textCatprov = new Ext.form.TextField({
		labelSeparator:'',
		fieldLabel:'Desde',
		name:'proveedor',
		id:'cat_prov',
		width:150,
		binding:true,
		hiddenvalue:'',
		defaultvalue:'',
		allowBlank:true,
		autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
	})
	
	var radio = new Ext.form.RadioGroup({
		labelSeparator:'',
		columns: [100, 180, 100],
		id:'tipo_rete',
		binding:true,
		items: [{
			boxLabel: "IVA", 
			name: "rbstipodes", 
			inputValue: "I",
			disabled: true,
			listeners:{	
			'check': function (checkbox, checked) 
			{
			if(checked){}
			}
			}
		},
		{
		boxLabel: "Impuesto Municipal", 
		name: "rbstipodes", 
		disabled: true,
		inputValue: "M",
		listeners:{	
			'check': function (checkbox, checked) 
			{
				if(checked){}
			}
			}
		},
		{
		boxLabel: "1x1000", 
		name: "rbstipodes", 
		disabled: true,
		inputValue: "1",
		listeners:{	
			'check': function (checkbox, checked) 
			{
				if(checked){}
			}
		}
		}]
	})
	
	var radioproben = new Ext.form.RadioGroup({
		labelSeparator:'',
		columns: [120, 120],
		id:'prov_bene',
		binding:true,
		items: [{
				boxLabel: "Proveedor", 
				name: "rbstipodes", 
				inputValue: 'P',
				disabled: true,
				listeners:{	
					'check': function (checkbox, checked) 
					{
						if(checked)
						{
							Ext.getCmp('cat_prov').setValue('');
							Ext.getCmp('cat_bene').setValue('');
							//Ext.getCmp('prov_bene').setValue('P');
						}
					}
					}
				},
				{
				boxLabel: "Beneficiario", 
				name: "rbstipodes", 
				inputValue: 'B',
				disabled: true,
				listeners:{	
					'check': function (checkbox, checked) 
					{
						if(checked)
						{
							Ext.getCmp('cat_prov').setValue('');
							Ext.getCmp('cat_bene').setValue('');
							//Ext.getCmp('prov_bene').setValue('B');
						}
					}
				}
				}]
	})
	
	//creacion del formulario de datos del documento de respaldo
	var frmTipoRetencion = new Ext.form.FieldSet({
	 		title:"Tipo de Retenci&#243;n",
			style: 'position:absolute;left:10px;top:10px',
			border:true,
			width: 665,
			cls :'fondo',
			height: 60,
			items: [{
					style:'position:absolute;left:70px;top:10px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items:[radio]
						}]
					}]
	});
//----------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                     		INICIO DEL FORMULARIO PERIODO	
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
	cmbfecha = new Ext.form.ComboBox({
		store : stfecha,
		fieldLabel : 'Mes',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
	//	emptyText: new Date().format('M'),
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'fecmes',
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});

	//creacion del formulario de datos del documento de respaldo
	var frmPeriodo = new Ext.form.FieldSet({
			title:"Per&#237;odo",
			style: 'position:absolute;left:10px;top:80px',
			border:true,
			width: 665,
			cls :'fondo',
			height: 60,
			items: [{
					style:'position:absolute;left:15px;top:10px',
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
					style:'position:absolute;left:495px;top:10px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:50,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'Año',
									name:'año',
									id:'fecano',
									value: new Date().format('Y'),
									width:100,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									readOnly:true,
								}]
							}]
					}]
	});
	
	function MesActual(){
		mes = new Date().format('m');
		return mes;
	}
//----------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                     INICIO DEL FORMULARIO PROVEEDOR / BENEFICIARIO	
//**********************************************************************************************************************************
	//creacion del formulario de datos del documento de respaldo
	var frmProvBene = new Ext.form.FieldSet({
		title:"Proveedor / Beneficiario",
		style: 'position:absolute;left:10px;top:150px',
		border:true,
		width: 665,
		cls :'fondo',
		height: 100,
		items: [{
				style:'position:absolute;left:135px;top:10px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						labelWidth:100,
						items:[radioproben]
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
						items: [textCatprov]
					}]
				},
				{
				style:'position:absolute;left:230px;top:45px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						items: [{
								xtype:"button",
								id:'btnBuscarProv',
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
				style:'position:absolute;left:410px;top:45px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						labelWidth:50,
						items: [textCatbene]
					}]
				},
				{
				style:'position:absolute;left:625px;top:45px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						items: [{
								xtype:"button",
								id:'btnBuscarBene',
								iconCls:'menubuscar',
								handler:function(boton)
								{
									if(Ext.getCmp('prov_bene').items.items[0].checked)
									{
										CatalogoProveedores(boton.id);
									}
									else if(Ext.getCmp('prov_bene').items.items[1].checked)	
									{
										CatalogoBeneficiarios(boton.id);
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
//                                 			INICIO DEL FORMULARIO COMPROBANTE DE RETENCION IVA
//**********************************************************************************************************************************
//----------------------------------------------------------------------------------------------------------------------------------
//*********************************************************************************************************************************
function obtenerValor(){
	Ext.getCmp('cat_bene').setValue(Ext.getCmp('cat_prov').getValue());
}
	
//Creacion del formulario conciliacion bancaria
	var Xpos = ((screen.width/2)-(350));
	frmCrearCmpRetencion = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 700,
		height: 300,
		title: "<H1 align='center'>Comprobante de Retenci&#243;n Iva</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
		items: [
		        frmTipoRetencion,
		        frmPeriodo,
		        frmProvBene,
		        {
	        	xtype: 'hidden',
	        	id: 'codcom',
	        	binding:true,
	        	defaultvalue:'----------'
		        }]			   	
	});
	Ext.getCmp('fecmes').setValue(MesActual());
	Ext.getCmp('cat_prov').on('blur',obtenerValor);
	ValidacionSeguridad();
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
	function ValidacionSeguridad()
	{
		var arregloJson = "{'operacion':'validar_seguridad'}";
		validar= eval('(' + arregloJson + ')');
		ObjSon=Ext.util.JSON.encode(validar);
		parametros = 'ObjSon='+ObjSon;
		Ext.Ajax.request({
			url : ruta,
			params : parametros,
			method: 'POST',
			success: function ( resultado, request )
			{ 
				datos = resultado.responseText;
				switch(datos)
				{
					case '0': 
						Ext.Msg.show({
						title:'Mensaje',
						msg: 'Los Comprobantes de Retenciones se generan por el Módulo de Cuentas por Pagar',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.WARNING,
						fn: function ()
						{	
							location.href='sigesp_vis_scb_inicio.html';
						}
						});
					break;
				}
			},
			failure: function ( result, request)
			{ 
				Ext.MessageBox.alert('Error','Ha ocurrido un error en la operaci&#243;n, por favor intente de nuevo'); 
			} 
		});
	}
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoProveedores(idBoton)
{
	var reVentana = Ext.data.Record.create([
            {name: 'cod_pro'},
            {name: 'nompro'},
            {name: 'dirpro'},
            {name: 'rifpro'},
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
		height:260,
		frame:true,
		title:"",
		style: 'position:absolute;left:20px;top:205px',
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
				if(idBoton == 'btnBuscarProv')
				{
					Ext.getCmp('cat_prov').setValue(registro.get('cod_pro'));
					Ext.getCmp('cat_bene').setValue(registro.get('cod_pro'));
				}
				else if(idBoton == 'btnBuscarBene')
				{
					Ext.getCmp('cat_bene').setValue(registro.get('cod_pro'));
				}
				gridVentanaProveedor.destroy();
				ventanaEstructura.destroy();
				Actualizar = 1;
			}
		}
	});

	var formVentanaCatalogo= new Ext.FormPanel({
		width: 690,
		height: 480,
		title: '',
		style: 'position:absolute;left:5px;top:10px',
		frame: true,
		autoScroll:false,
		items: [{
				xtype:"fieldset", 
				title:'Datos del Proveedor',
				style: 'position:absolute;left:20px;top:5px',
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
											else
											{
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
		},gridVentanaProveedor]  
	});
	var ventanaEstructura = new Ext.Window({
		width:700,
		height:550,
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
					//	setDataFrom(frmOrdenPagoDirectoCP,registro);
						if(idBoton == 'btnBuscarProv')
						{
							Ext.getCmp('cat_prov').setValue(registro.get('cod_pro'));
							Ext.getCmp('cat_bene').setValue(registro.get('cod_pro'));
						}
						else if(idBoton == 'btnBuscarBene')
						{
							Ext.getCmp('cat_bene').setValue(registro.get('cod_pro'));
						}
						gridVentanaProveedor.destroy();
						ventanaEstructura.destroy();
						Actualizar = 1;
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
			handler: function(){
			ventanaEstructura.destroy();
			}
		}] 	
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
				{name: 'dirbene'}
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
		height:210,
		frame:true,
		title:"",
		style: 'position:absolute;left:20px;top:150px',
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
			var registro = gridVentanaBeneficiario.getStore().getAt(numFila);
			if(idBoton == 'btnBuscarProv')
			{
				Ext.getCmp('cat_prov').setValue(registro.get('ced_bene'));
				Ext.getCmp('cat_bene').setValue(registro.get('ced_bene'));
			}
			else if(idBoton == 'btnBuscarBene')
			{
				Ext.getCmp('cat_bene').setValue(registro.get('ced_bene'));
			}
			gridVentanaBeneficiario.destroy();
			ventanaEstructura.destroy();
			Actualizar = 1;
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
				height:125,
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
				},gridVentanaBeneficiario]  
	});
	var ventanaEstructura = new Ext.Window({
		width:600,
		height:450,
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
							if(registro!= undefined)
							{
								if(idBoton == 'btnBuscarProv')
								{
									Ext.getCmp('cat_prov').setValue(registro.get('ced_bene'));
									Ext.getCmp('cat_bene').setValue(registro.get('ced_bene'));
								}
								else if(idBoton == 'btnBuscarBene')
								{
									Ext.getCmp('cat_bene').setValue(registro.get('ced_bene'));
								}
								gridVentanaBeneficiario.destroy();
								ventanaEstructura.destroy();
								Actualizar = 1;
							}
							else {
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
						handler: function(){
							ventanaEstructura.destroy();
						}
					}] 	
	});
	
	function act_data_store_beneficiarios(criterio,cadena)
	{
		dsVentana.filter(criterio,cadena);
	}
	ventanaEstructura.show();
	}
//FIN DEL FORMULARIO CATALOGO BENEFICIARIOS//
//----------------------------------------------------------------------------------------------------------------------------------
function irNuevo(){
	limpiarFormulario(frmCrearCmpRetencion);
	var arregloJson = "{'operacion':'buscar_comimpmunmil'}";
	validar= eval('(' + arregloJson + ')');
	ObjSon=Ext.util.JSON.encode(validar);
	parametros = 'ObjSon='+ObjSon;
	Ext.Ajax.request({
		url : rutac,
		params : parametros,
		method: 'POST',
		success: function ( resultado, request )
		{ 
			datos = resultado.responseText;
			Ext.Msg.hide();
			var datajson = eval('(' + datos + ')');
			if(datajson.raiz.iva=='B'){
				Ext.getCmp('tipo_rete').items.items[0].setDisabled(false);
			}
			if(datajson.raiz.mun=='B'){
				Ext.getCmp('tipo_rete').items.items[1].setDisabled(false);
			}
			if(datajson.raiz.mil=='B'){
				Ext.getCmp('tipo_rete').items.items[2].setDisabled(false);
			}
		},
		failure: function ( result, request)
		{ 
			Ext.MessageBox.alert('Error','Ha ocurrido un error en la operaci&#243;n, por favor intente de nuevo'); 
		} 
	});
	mes = new Date().format('m');
	Ext.getCmp('fecmes').setValue(mes);
	Ext.getCmp('prov_bene').items.items[0].setDisabled(false);
	Ext.getCmp('prov_bene').items.items[1].setDisabled(false);
}

	function irProcesar()
	{
		var estpro = '';
		var valido = true;
		var mesact = new Date().format('m');
		var cat_prov2 = "";
		var cat_bene2 = "";
		var fecmes2 = "";
		var fecano2 = "";
		var prov_bene2 = "";
		var tip_com = "";
		
		if (Ext.getCmp('fecmes').getValue() != mesact)
		{
			Ext.Msg.show({
				title:'Mensaje',
				msg:'Sólo es posible generar comprobantes de retención de el mes en curso',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.INFO
			});
		}
		else{
			if(Ext.getCmp('tipo_rete').items.items[0].checked){
				if((Ext.getCmp('prov_bene').items.items[0].checked) || (Ext.getCmp('prov_bene').items.items[1].checked))
				{
					if((Ext.getCmp('cat_prov').getValue() != '') && (Ext.getCmp('cat_bene').getValue() != '')) 
					{
						alert('paso');
						cat_prov2 = Ext.getCmp('cat_prov').getValue();
						cat_bene2 = Ext.getCmp('cat_bene').getValue();
					}
						fecmes2 = Ext.getCmp('fecmes').getValue();
						fecano2 = Ext.getCmp('fecano').getValue();
	
					if(Ext.getCmp('prov_bene').items.items[0].checked){
						prov_bene2 = Ext.getCmp('prov_bene').items.items[0].inputValue;
					}
					if (Ext.getCmp('prov_bene').items.items[1].checked){
						prov_bene2 = Ext.getCmp('prov_bene').items.items[1].inputValue;
					}
					if(Ext.getCmp('tipo_rete').items.items[0].checked){
						tip_com =  Ext.getCmp('tipo_rete').items.items[0].inputValue;
					}
					if(Ext.getCmp('tipo_rete').items.items[1].checked){
						tip_com =  Ext.getCmp('tipo_rete').items.items[1].inputValue;
					}
					if(Ext.getCmp('tipo_rete').items.items[2].checked){
						tip_com =  Ext.getCmp('tipo_rete').items.items[2].inputValue;
					}
				}
				else{
					Ext.Msg.show({
						title:'Mensaje',
						msg:'Debe completar si de Proveedor o Beneficiario',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
					valido = false;
				}
			}
			else if((Ext.getCmp('tipo_rete').items.items[1].checked) || (Ext.getCmp('tipo_rete').items.items[2].checked))
			{
				if((Ext.getCmp('prov_bene').items.items[0].checked) || (Ext.getCmp('prov_bene').items.items[1].checked))
				{
					if((Ext.getCmp('cat_prov').getValue() != '') && (Ext.getCmp('cat_bene').getValue() != '')) 
					{
						cat_prov2 = Ext.getCmp('cat_prov').getValue();
						cat_bene2 = Ext.getCmp('cat_bene').getValue();
						fecmes2 = Ext.getCmp('fecmes').getValue();
						fecano2 = Ext.getCmp('fecano').getValue();
						
						if(Ext.getCmp('prov_bene').items.items[0].checked)
						{
							prov_bene2 = Ext.getCmp('prov_bene').items.items[0].inputValue;
						}
						if (Ext.getCmp('prov_bene').items.items[1].checked)
						{
							prov_bene2 = Ext.getCmp('prov_bene').items.items[1].inputValue;
						}
						if(Ext.getCmp('tipo_rete').items.items[0].checked){
							tip_com =  Ext.getCmp('tipo_rete').items.items[0].inputValue;
						}
						if(Ext.getCmp('tipo_rete').items.items[1].checked){
							tip_com =  Ext.getCmp('tipo_rete').items.items[1].inputValue;
						}
						if(Ext.getCmp('tipo_rete').items.items[2].checked){
							tip_com =  Ext.getCmp('tipo_rete').items.items[2].inputValue;
						}
					}
					else{
						Ext.Msg.show({
							title:'Mensaje',
							msg:'Debe completar los datos del Proveedor o Beneficiario',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
						valido = false;
					}
				}
				else{
					Ext.Msg.show({
						title:'Mensaje',
						msg:'Debe completar si de Proveedor o Beneficiario',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
					valido = false;
				}
			}
			else{
				Ext.Msg.show({
					title:'Mensaje',
					msg:'Debe seleccionar el tipo de comprobante a procesar',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.INFO
				});
				valido = false;
			} 
				
			if(valido){
				obtenerMensaje('procesar','','Procesando Datos');
				var JSONObject = {
						'operacion' : 'generar_comprobante',
						'origen'    : 'CREAR',
						'fecmes'	: fecmes2,				
						'fecano' 	: fecano2,
						'prov_bene' : prov_bene2,
						'cat_prov' 	: cat_prov2,
						'cat_bene'	: cat_bene2,
						'tipo'	    : tip_com
				}	
				objdata=JSON.stringify(JSONObject);
				var parametros = 'ObjSon='+objdata; 
				Ext.Ajax.request({
					url : rutac,
					params : parametros,
					method: 'POST',
					success: function (resultado, request)
					{ 
						datos = resultado.responseText;
						Ext.Msg.hide();
						var datajson = eval('(' + datos + ')');
						if(datajson.raiz.valido)
						{	
							Ext.MessageBox.alert('Mensaje', datajson.raiz.mensaje);
							irCancelar();
						}
						else{
							Ext.MessageBox.alert('Error', datajson.raiz.mensaje);
						}
					},
					failure: function (result,request) 
					{ 
						Ext.Msg.hide();
						Ext.MessageBox.alert('Error', 'Error al procesar la Información'); 
					}					
				});
			}
		}
	}

function irCancelar(){
	limpiarFormulario(frmCrearCmpRetencion);
	Ext.getCmp('tipo_rete').items.items[0].setDisabled(true);
	Ext.getCmp('tipo_rete').items.items[1].setDisabled(true);
	Ext.getCmp('tipo_rete').items.items[2].setDisabled(true);
	Ext.getCmp('prov_bene').items.items[0].setDisabled(true);
	Ext.getCmp('prov_bene').items.items[1].setDisabled(true);
	mes = new Date().format('m');
	Ext.getCmp('fecmes').setValue(mes);
}

function irGuardar(){
	
}

function irEliminar(){
	
}


