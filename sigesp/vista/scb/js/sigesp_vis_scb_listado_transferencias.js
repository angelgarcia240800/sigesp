///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 18-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista listado de ubicacion de documentos
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmListadoUbiDoc = null;  //instancia del formulario de listado de ubicacion de documentos
var Actualizar = null;
var gridDocumentos = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_pagos.php'; //ruta del controlador
var rutalud ='../../controlador/scb/sigesp_ctr_scb_listadoubicaciondocumentos.php'; //ruta del controlador

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                            INICIO DEL FORMULARIO LISTADO DE UBICACION DE DOCUMENTOS
//**********************************************************************************************************************************
	//creando store para la tipo fecha
	var estatus = [
				  ['Todos','T'],
				  ['En la Firma','F'], 
				  ['En Caja','C'],
				  ]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stestatus = new Ext.data.SimpleStore({
	//fin creando store para el combo fecha
		fields : ['etiqueta','valor'],
		data : estatus
	});

	//creando objeto combo fecha
	var cmbestatus = new Ext.form.ComboBox({
		store : stestatus,
		fieldLabel : 'Estatus',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'estcondoc',
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creando el campo de solicitudes a programar 
	var reDocumentos = Ext.data.Record.create([
						{name: 'numero'}, 
						{name: 'fecha'},
						{name: 'nombre'},
						{name: 'tipodoc'},
						{name: 'monto'},
						{name: 'estado'},
						{name: 'fecenv'}
						]);

	var dsDocumentos =  new Ext.data.Store({
						reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDocumentos)
					});
    						
	var cmDocumentos = new Ext.grid.ColumnModel([
						{header: "<CENTER>Documento</CENTER>", align: 'center', width: 35, sortable: true, dataIndex: 'numero'},
						{header: "<CENTER>Fecha Emisi&#243;n</CENTER>", align: 'center', width: 35, sortable: true, dataIndex: 'fecha'},
						{header: "<CENTER>Proveedor / Beneficiario</CENTER>", align: 'center', width: 80, sortable: true, dataIndex: 'nombre'},
						{header: "<CENTER>Tipo</CENTER>", align: 'center', width: 25, sortable: true, dataIndex: 'tipodoc'},
						{header: "<CENTER>Monto</CENTER>", align: 'center', width: 30, sortable: true, dataIndex: 'monto'},
						{header: "<CENTER>Estatus</CENTER>", align: 'center', width: 25, sortable: true, dataIndex: 'estado'},
						{header: "<CENTER>Fecha Env&#237;o</CENTER>", align: 'center', width: 35, sortable: true, dataIndex: 'fecenv'}
					]);

	//creando datastore y columnmodel para la grid de solicitudes a programar
	 gridDocumentos = new Ext.grid.EditorGridPanel({
	 		width:720,
	 		height:260,
			frame:true,
			title:"<H1 align='center'>Listado de Documentos</H1>",
			style: 'position:absolute;left:0px;top:185px',
			autoScroll:true,
     		border:true,
     		ds: dsDocumentos,
       		cm: cmDocumentos,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------	 
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmListadoUbiDoc = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 750,
		height: 495,
		title: "<H1 align='center'>Filtros de B&#250;squeda</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
		items: [{
				xtype:"fieldset", 
				style: 'position:absolute;left:10px;top:5px',
				border:true,
				width: 720,
				cls :'fondo',
				height: 175,
				items: [{
						style:'position:absolute;left:25px;top:15px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:140,
								items:[{
										xtype:"radiogroup",
										labelSeparator:'',
										fieldLabel:'Tipo Destino',
										columns: [150, 150, 150],
										id:'tipoproben',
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
																Ext.getCmp('codproben').setValue('');
																Ext.getCmp('provbene').setValue('');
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
															Ext.getCmp('codproben').setValue('');
															Ext.getCmp('provbene').setValue('');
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
						style:'position:absolute;left:25px;top:50px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:140,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Proveedor / Beneficiario',
										name:'tipodestino',
										id:'codproben',	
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
						style:'position:absolute;left:320px;top:50px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:10,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										name:'provbene',
										id:'provbene',	
										width:360,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										disabled:true
									}]
								}]
						},
						{
						style:'position:absolute;left:25px;top:80px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:60,
								items: [{
										 xtype:"datefield",
										 labelSeparator:'',
										 fieldLabel:'Desde',
										 name:'fechades',
										 id:'fecdes',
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
						style:'position:absolute;left:480px;top:80px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:60,
								items: [{
										 xtype:"datefield",
										 labelSeparator:'',
										 fieldLabel:'Hasta',
										 name:'fechahas',
										 id:'fechas',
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
						style:'position:absolute;left:25px;top:110px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:60,
								items: [cmbestatus]
							}]
						},
						{
						style:'position:absolute;left:25px;top:140px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:140,
								items: [{
										xtype:"checkbox",
										fieldLabel:'Mostrar Solicitudes',
										labelSeparator:'',
										id: 'estsol',
										binding:true,
										hiddenvalue:'',
										defaultvalue:'0',
										allowBlank:false
									}]
								}]
						},
						{
						style:'position:absolute;left:623px;top:140px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								items: [{
										 xtype:"button",
										 text:'Buscar',
										 id:'btnBuscarMB',
										 iconCls:'menubuscar',
										 handler: function(){ 
											if((Ext.getCmp('tipoproben').items.items[0].checked) || (Ext.getCmp('tipoproben').items.items[1].checked)) 
											{
												obtenerMensaje('procesar','','Buscando Datos');
												
												if(Ext.getCmp('tipoproben').items.items[0].checked)
												{
													tipoproben2 = 'P';
												}
												else if(Ext.getCmp('tipoproben').items.items[1].checked)
												{
													tipoproben2 = 'B';
												}
												
												codproben2 = Ext.getCmp('codproben').getValue();
												var fecdes2 = Ext.getCmp('fecdes').getValue();
												var fechas2 = Ext.getCmp('fechas').getValue();
												estcondoc2 = Ext.getCmp('estcondoc').getValue();
												
												if(Ext.getCmp('estsol').checked)
												{
													estsol2 = 1;	
												}
												else
												{
													estsol2 = 0;	
												}
												
												fecdes2= fecdes2.format(Date.patterns.fechacorta);
												fechas2= fechas2.format(Date.patterns.fechacorta);
												compara=ue_comparar_intervalo(fecdes2, fechas2);
												
												if (compara)
												{
													var JSONObject = {
														'operacion' : 	'buscar_datos','tipoproben':tipoproben2,
																		'codproben':codproben2,'fecdes':fecdes2,'fechas':fechas2,
																		'estcondoc':estcondoc2,'estsol':estsol2
																		}
													var ObjSon = JSON.stringify(JSONObject);
													var parametros = 'ObjSon='+ObjSon; 
													Ext.Ajax.request({
														url : rutalud,
														params : parametros,
														method: 'POST',
														success: function ( resultado, request)
														{
															Ext.Msg.hide();
															var datos = resultado.responseText;
															var objetoDatosGrid = eval('(' + datos + ')');
															if(objetoDatosGrid!='')
															{
																gridDocumentos.store.loadData(objetoDatosGrid);
															}
														}	
													});
												}
												else
												{
												Ext.Msg.show({
													title:'Mensaje',
													msg:'Fecha Desde debe ser menor que Fecha Hasta',
													buttons: Ext.Msg.OK,
													icon: Ext.MessageBox.INFO
													});
												}
											}
											else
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
					},gridDocumentos]
	 		}]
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
														url : ruta,
														params : parametros,
														method: 'POST',
														success: function ( resultado, request)
														{
															Ext.Msg.hide();
															var datos = resultado.responseText;
															var objetoPro = eval('(' + datos + ')');
															if(objetoPro!='')
															{
																gridBuscarProveedor.store.loadData(objetoPro);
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
									var registro2 = gridBuscarProveedor.getSelectionModel().getSelected();	        	
									if(registro2!= undefined)
									{
										Ext.getCmp('codproben').setValue(registro2.get('cod_pro'));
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
														url : ruta,
														params : parametros,
														method: 'POST',
														success: function ( resultado, request)
														{
															Ext.Msg.hide();
															var datos = resultado.responseText;
															var objetoBene = eval('(' + datos + ')');
															if(objetoBene!='')
															{
																gridBuscarBeneficiario.store.loadData(objetoBene);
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
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
function irImprimir()
{
	if(Ext.getCmp('tipoproben').items.items[0].checked)
	{
		tipoproben2 = 'P';
	}
	else if(Ext.getCmp('tipoproben').items.items[1].checked)
	{
		tipoproben2 = 'B';
	}
	
	codproben2 = Ext.getCmp('codproben').getValue();
	provbene2 = Ext.getCmp('provbene').getValue();
	var fecdes2 = Ext.getCmp('fecdes').getValue();
	var fechas2 = Ext.getCmp('fechas').getValue();
	estcondoc2 = Ext.getCmp('estcondoc').getValue();
	
	if(Ext.getCmp('estsol').checked)
	{
		estsol2 = 1;	
	}
	else
	{
		estsol2 = 0;	
	}
	
	fecdes2= fecdes2.format(Date.patterns.fechacorta);
	fechas2= fechas2.format(Date.patterns.fechacorta);
	compara=ue_comparar_intervalo(fecdes2, fechas2);
		
	if ((compara) || (codproben2 != ''))
	{
		var JSONObject = 
		{
		  'tipoproben' : tipoproben2,
		  'codproben' : codproben2,
		  'provbene' : provbene2,
		  'fecdes' : fecdes2,
		  'fechas' : fechas2,
		  'estcondoc' : estcondoc2,
		  'estsol' : estsol2
		}
		var ObjSon = JSON.stringify(JSONObject);
		window.open("reportes/sigesp_scb_rpp_listadoubicaciondocumentos.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
	}
	else
	{
		Ext.Msg.show({
		  title:'Mensaje',
		  msg:'Debe establecer un Proveedor / Beneficiario',
		  buttons: Ext.Msg.OK,
		  icon: Ext.MessageBox.INFO
		});
	}
}