///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 09-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de entrega de cheques
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmEntregaCh = null;  //instancia del formulario de entrega de cheques
var gridChEntregar=null;
var Actualizar = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_pagos.php'; //ruta del controlador
var rutach ='../../controlador/scb/sigesp_ctr_scb_entregach.php'; //ruta del controlador

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO DATOS DE ORIGEN
//**********************************************************************************************************************************
	//Creando el campo de solicitudes a programar 
	var reChEntregar = Ext.data.Record.create([
						{name: 'numdoc'}, 
						{name: 'conmov'},
						{name: 'monto'},
						{name: 'fecmov'}, 
						{name: 'codban'},
						{name: 'ctaban'},
						{name: 'chevau'}
						]);

	var dsChEntregar =  new Ext.data.Store({
						reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reChEntregar)
					});
    						
	var cmChEntregar = new Ext.grid.ColumnModel([
						new Ext.grid.CheckboxSelectionModel(),
						{header: "<CENTER>Documento</CENTER>", align: 'center', width: 40, sortable: true, dataIndex: 'numdoc'},
						{header: "<CENTER>Descripci&#243;n</CENTER>", align: 'center', width: 70, sortable: true, dataIndex: 'conmov'},
						{header: "<CENTER>Monto</CENTER>", align: 'center', width: 25, sortable: true, dataIndex: 'monto'},
						{header: "<CENTER>Fecha</CENTER>", align: 'center', width: 30, sortable: true, dataIndex: 'fecmov'},
						{header: "<CENTER>Banco</CENTER>", align: 'center', width: 40, sortable: true, dataIndex: 'codban'},
						{header: "<CENTER>Cuenta</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'ctaban'},
						{header: "<CENTER>Voucher</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'chevau'},
					]);

	//creando datastore y columnmodel para la grid de solicitudes a programar
	 gridChEntregar = new Ext.grid.EditorGridPanel({
	 		width:900,
	 		height:220,
			frame:true,
			title:"<H1 align='center'>Cheques a Entregar</H1>",
			style: 'position:absolute;left:10px;top:140px',
			autoScroll:true,
     		border:true,
     		ds: dsChEntregar,
       		cm: cmChEntregar,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------	 
	var frmChEntregar = new Ext.form.FieldSet({  
	    	title:"Datos de Entrega",
			style: 'position:absolute;left:10px;top:105px',
			border:true,
			width: 915,
			cls :'fondo',
			height: 380,
			items: [{
					style:'position:absolute;left:15px;top:25px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:60,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'C&#233;dula',
									name:'cedula',
									id:'cedula',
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
					style:'position:absolute;left:660px;top:25px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:55,
							items: [{
									xtype:"datefield",
									labelSeparator:'',
									fieldLabel:'Fecha',
									name:'fechaent',
									id:'fecent',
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
					style:'position:absolute;left:15px;top:55px',
					layout:"form",
					border:false,
					labelWidth:60,
					items: [{
							 xtype:"textfield",
							 labelSeparator:'',
							 fieldLabel:'Nombre',
							 name:'nombre',
							 id:'nombre',
							 width:790,
							 binding:true,
							 hiddenvalue:'',
							 defaultvalue:'',
							 allowBlank:true,
							 autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '40', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ ');"}
						}]
					},
					{
					style:'position:absolute;left:80px;top:90px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 text:'Cargar Cheques',
									 id:'btnaceptar',
									 iconCls:'bmenuaceptar',
									 handler: function()
									  {
										  if (Ext.getCmp('codproben').getValue() == '')
										  {
											  Ext.Msg.show({
													title:'Mensaje',
													msg:'Debe seleccionar un Proveedor / Beneficiario',
													buttons: Ext.Msg.OK,
													icon: Ext.MessageBox.INFO
													});
										  }
										  else
										  {
											  obtenerMensaje('procesar','','Buscando Datos');
												
											  if(Ext.getCmp('proben').items.items[0].checked)
											  {
												  proben2 = 'P';
											  }
											  else if(Ext.getCmp('proben').items.items[1].checked)
											  {
												  proben2 = 'B';
											  }
											  codproben2 = Ext.getCmp('codproben').getValue();
													
											  var JSONObject = {
												  'operacion' : 'cargar_datos',
												  'proben' : proben2,
												  'codproben' : codproben2
																}
											  var ObjSon = JSON.stringify(JSONObject);
											  var parametros = 'ObjSon='+ObjSon; 
											  Ext.Ajax.request({
												url : rutach,
												params : parametros,
												method: 'POST',
												success: function (resultado, request)
												{
													Ext.Msg.hide();
													var datos = resultado.responseText;
													var objetoDatosGrid = eval('(' + datos + ')');
													if(objetoDatosGrid!='')
													{
														gridChEntregar.store.loadData(objetoDatosGrid);
													}
												}	
											  });
										  }
									}
								}]
						}]
				},gridChEntregar]
	});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 			INICIO DEL FORMULARIO ENTREGA DE CHEQUES
//**********************************************************************************************************************************
//Creacion del formulario
	var Xpos = ((screen.width/2)-(475));
	frmEntregaCh = new Ext.FormPanel({
	applyTo: 'formulario',
	width: 965,
	height: 515,
	title: "<H1 align='center'>Entrega de Cheques</H1>",
	frame: true,
	autoScroll: true,
	style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
	items: [{
			xtype:"fieldset", 
	    	style: 'position:absolute;left:10px;top:10px',
	    	border:true,
	    	width: 915,
	    	cls :'fondo',
	    	height: 80,
			items: [{
					style:'position:absolute;left:185px;top:10px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:150,
							items:[{
									xtype:"radiogroup",
									labelSeparator:'',
									fieldLabel:'Tipo Destino',
									columns: [120, 120, 120],
									id:'proben',		
									binding:true,
									items: [{
											boxLabel: "Proveedor", 
											name: "rbstipopb", 
											inputValue: 'P', 
											listeners:{	
														'check': function (checkbox, checked) 
															{
																if(checked)
																{
																	Ext.getCmp('codproben').setValue('');
																	Ext.getCmp('nomproben').setValue('');
																	CatalogoProveedores();
																}
															}
														}
											},
											{
											boxLabel: "Beneficiario", 
											name: "rbstipopb", 
											inputValue: 'B',
											listeners:{	
														'check': function (checkbox, checked) 
														{
															if(checked)
															{
																Ext.getCmp('codproben').setValue('');
																Ext.getCmp('nomproben').setValue('');
																CatalogoBeneficiarios();
															}
														}
													}
											},
											{
											boxLabel: "Ninguno", 
											name: "rbstipopb", 
											inputValue: 'N',
											listeners:{	
														'check': function (checkbox, checked) 
															{
																if(checked)
																{
																	Ext.getCmp('codproben').setValue('');
																	Ext.getCmp('nomproben').setValue('');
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
					style:'position:absolute;left:15px;top:40px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:150,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'Proveedor / Beneficiario',
									name:'codproben',
									id:'codproben',	
									width:150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									readOnly:true,
									autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
								}]
							}]
					},
					{
					style:'position:absolute;left:320px;top:40px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:10,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									name:'nomproben',
									id:'nomproben',	
									width:350,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									readOnly:true
								}]
						}]
					}]
	 		},frmChEntregar]
	});			
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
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
	//	sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
		stripeRows: true,
		viewConfig: {forceFit:true}
	});
	
	gridVentanaProveedor.on({
	'rowdblclick': {
		fn: function(grid, numFila, evento){
			var registro = grid.getStore().getAt(numFila);
			Ext.getCmp('codproben').setValue(registro.get('cod_pro'));
			Ext.getCmp('nomproben').setValue(registro.get('nompro'));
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
										Ext.getCmp('codproben').setValue(registro.get('cod_pro'));
										Ext.getCmp('nomproben').setValue(registro.get('nompro'));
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
		//layout:'fit',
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
	//	sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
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
											Ext.getCmp('codproben').setValue(registro.get('ced_bene'));
											var nombre = registro.get('nombene');
											var apellido = registro.get('apebene');
											Ext.getCmp('nomproben').setValue(nombre+" "+apellido);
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
		//layout:'fit',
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
function irNuevo()
{
	limpiarFormulario(frmEntregaCh);
}

function irGuardar()
{
	//var cadjson = '';
	if ((Ext.getCmp('codproben').getValue() != '') && (Ext.getCmp('cedula').getValue() != '') && (Ext.getCmp('nombre').getValue() != ''))
	{
		if(Ext.getCmp('proben').items.items[0].checked)
		{
			proben2 = 'P';
		}
		else if(Ext.getCmp('proben').items.items[1].checked)
		{
			proben2 = 'B';
		}
		codproben2 = Ext.getCmp('codproben').getValue();
		cedula2 = Ext.getCmp('cedula').getValue();
		nombre2 = Ext.getCmp('nombre').getValue();
		fecent2 = Ext.getCmp('fecent').getValue();
		fecent2 = fecent2.format(Date.patterns.fechacorta);
		
		arrEntregaChq = gridChEntregar.getSelectionModel().getSelections();
		total = arrEntregaChq.length;
		
		if (total > 0)
		{
			for (i=0; i < total; i++)
			{
				obtenerMensaje('procesar','','Procesando Datos');
				var JSONObject = {
						'operacion' : 'guardar_datos',
						'proben'	: proben2,				
						'codproben' : codproben2,
						'cedula'    : cedula2,
						'nombre' 	: nombre2,
						'fecent' 	: fecent2,
						'numdoc'    : arrEntregaChq[i].get('numdoc'),
						'codban' 	: arrEntregaChq[i].get('codban'),
						'ctaban'	: arrEntregaChq[i].get('ctaban'),			
						'estpro' 	: 1
					}
				objdata=JSON.stringify(JSONObject);
				var parametros = 'ObjSon='+objdata; 
				Ext.Ajax.request({
					url : rutach,
					params : parametros,
					method: 'POST',
					success: function (resultado, request)
					{ 
						datos = resultado.responseText;
						Ext.Msg.hide();
						if (datos==1)
						{	
							Ext.MessageBox.alert('Mensaje', 'La entrega ha sido procesada exitosamente');
							gridChEntregar.store.removeAll();
						}
						else
						{
							Ext.MessageBox.alert('Error', 'Ocurrio un error al registrar la entrega');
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
		else
		{
			Ext.Msg.show({
						  title:'Mensaje',
						  msg:'Debe selecionar un registro',
						  buttons: Ext.Msg.OK,
						  icon: Ext.MessageBox.INFO
						  });
		}
		}
		else
		{
			Ext.Msg.show({
						  title:'Mensaje',
						  msg:'Debe completar los datos',
						  buttons: Ext.Msg.OK,
						  icon: Ext.MessageBox.INFO
						  });
		}
}

