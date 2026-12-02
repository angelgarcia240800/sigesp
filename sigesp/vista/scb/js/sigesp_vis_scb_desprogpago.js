///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 17-11-2012
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESARROLLADOR: ING. CARLOS ZAMBRANO
// * @DESCRIPCION: js correspondiente a la vista de desprogramacion de pagos
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmDesprogPago = null;  //instancia del formulario de desprogramacion de pagos
var gridSolicitudProg=null;
var Actualizar = null;

barraherramienta = true; 
Ext.onReady(function()
{
	
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 			INICIO DEL FORMULARIO DESPROGRAMACION DE PAGOS
//**********************************************************************************************************************************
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
		           posicion:'position:absolute;left:15px;top:35px',
		           tittxt:'Banco',
		           idtxt:'codban',
		           campovalue:'codban',
		           anchoetiquetatext:70,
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
						{name: 'estact'},
						{name: 'codban'}
				]);
	
	var dsctabanco = new Ext.data.Store({
					 	reader: new Ext.data.JsonReader({
					 	root: 'raiz',             
					 	id: "id"},ctabanco)
	  			});
						
	var cmctabanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 60, sortable: true, dataIndex: 'ctaban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 45, sortable: true, dataIndex: 'dencta'},
						{header: "<H1 align='center'>Tipo</H1>", width: 25, sortable: true, dataIndex: 'nomtipcta' },
						{header: "<H1 align='center'>Contable</H1>", width: 35, sortable: true, dataIndex: 'sc_cuenta'},
						{header: "<H1 align='center'>Descripci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'denominacion'},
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
		           posicion:'position:absolute;left:15px;top:65px',
		           tittxt:'Cuenta',
		           idtxt:'ctaban',
		           campovalue:'ctaban',
		           anchoetiquetatext:70,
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
	//Creando el campo de solicitudes a programar 
	var reSolicitudProg = Ext.data.Record.create([
						{name: 'numsol'}, 
						{name: 'monsol'},
						{name: 'codproben'},
						{name: 'fecpropag'}, 
						{name: 'codban'},
						{name: 'ctaban'},
						{name: 'saldo'},  
						{name: 'fecemisol'},
						{name: 'nomban'},
						{name: 'nomctaban'}
						]);

	var dsSolicitudProg =  new Ext.data.Store({
						reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reSolicitudProg)
					});
    						
	var cmSolicitudProg = new Ext.grid.ColumnModel([
						new Ext.grid.CheckboxSelectionModel(),
						{header: "<CENTER>Solicitud</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'numsol'},
						{header: "<CENTER>Monto</CENTER>", align: 'right', width: 30, sortable: true, dataIndex: 'monsol'},
						{header: "<CENTER>Proveedor / Beneficiario</CENTER>", align: 'center', width: 80, sortable: true, dataIndex: 'codproben'},
						{header: "<CENTER>Fecha Programada</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'fecpropag',renderer:formatoFechaGrid},
						{header: "<CENTER>Banco</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'nomban'},
						{header: "<CENTER>Cuenta Banco</CENTER>", align: 'center', width: 60, sortable: true, dataIndex: 'nomctaban'},

					]);

	//creando datastore y columnmodel para la grid de solicitudes a programar
	 gridSolicitudProg = new Ext.grid.EditorGridPanel({
	 		width:850,
	 		height:250,
			frame:true,
			title:"<H1 align='center'>Solicitudes Programadas</H1>",
			style: 'position:absolute;left:20px;top:135px',
			autoScroll:true,
     		border:true,
     		ds: dsSolicitudProg,
       		cm: cmSolicitudProg,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------	 
//**********************************************************************************************************************************
//Creacion del formulario de Desprogramacion de Pagos
	var Xpos = ((screen.width/2)-(450));
	frmDesprogPago = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 900,
		height: 440,
		title: "<H1 align='center'>Desprogramaci&#243;n de Pagos</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
		items: [{
				xtype:"fieldset", 
				style: 'position:absolute;left:20px;top:5px',
				border:true,
				width: 850,
				cls :'fondo',
				height: 115,
				items: [{
						style:'position:absolute;left:-55px;top:13px',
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
										id:'tipo_destino',		
										binding:true,
										items: [{
												boxLabel: "Proveedor", 
												name: "rbstipopb", 
												inputValue: 'P', 
												listeners:
												{	
													'check': function (checkbox, checked) 
													{
														if(checked)
														{
															//	buscarsolicitudes('P');
															CatalogoProveedores();
														}
													}
												}
											},
											{
											boxLabel: "Beneficiario", 
											name: "rbstipopb", 
											inputValue: 'B',
											listeners:
											{	
												'check': function (checkbox, checked) 
												{
													if(checked)
													{
														//	buscarsolicitudes('B');
														CatalogoBeneficiarios();
													}
												}
											}
											}]
									}]
								}]
						},
						{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:620px;top:15px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 50,
								items: [{
										xtype:"datefield",
										labelSeparator :'',
										fieldLabel:"Fecha",
										id: 'fecmov',
										width: 150,
										allowBlank:true,
										value: new Date().format('d-m-Y'),
										autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
										changeCheck: function()
										{
											var v = this.getValue();
											act_data_store_desprogramacion('fecmov',v);
											if(String(v) !== String(this.startValue))
											{
												this.fireEvent('change', this, v, this.startValue);
											} 
										},							 
										initEvents : function()
										{
											AgregarKeyPress(this);
										}
									}]
								}]
						},
						cmbbanco.fieldsetCatalogo,
						cmbctabanco.fieldsetCatalogo,
						{
						style:'position:absolute;left:750px;top:75px',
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
										handler: function()
										{ 
											if (Ext.getCmp('tipo_destino').items.items[0].checked)
											{
												buscarsolicitudes('P');
											}
											else if (Ext.getCmp('tipo_destino').items.items[1].checked)
											{
												buscarsolicitudes('B');
											}
											else
											{
												Ext.Msg.show({
												title:'Mensaje',
												msg:'Debe seleccionar Proveedor / Beneficiario',
												buttons: Ext.Msg.OK,
												icon: Ext.MessageBox.INFO
												});
											}
										}
									}]
								}]
						}]
			},gridSolicitudProg]
	});	
});
//----------------------------------------------------------------------------------------------------------------------------------
//Fin del formulario de Desprogramacion de Pagos
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************
//							INICIO DE CREACION DE CATALOGO DE PROVEEDORES Y BENEFICIARIOS
//**********************************************************************************************************************************
function CatalogoProveedores()
{
//	Creando el campo de buscar proveedores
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

//	fin creando datastore y columnmodel para el catalogo de buscar proveedores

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
//	----------------------------------------------------------------------------------------------------------------------------------
//	Creacion del formulario del catalogo de proveedores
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
//	----------------------------------------------------------------------------------------------------------------------------------	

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
//Fin del Catalogo de Proveedores

// Creacion del Catalogo de Beneficiarios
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
//Fin del Catalogo de Beneficiarios
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
	function act_data_store_desprogramacion(criterio,cadena)
	{
		frmDesprogPago.filter(criterio,cadena);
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
	
	function buscarsolicitudes(tipproben)
	{
		var codban = Ext.getCmp('codban').getValue();
		var ctaban = Ext.getCmp('ctaban').getValue();
		var fecmov = Ext.getCmp('fecmov').getValue();
		fecmov = fecmov.format(Date.patterns.fechacorta);
		
		obtenerMensaje('procesar','','Buscando Datos');
		var JSONObject = {
				'operacion' : 'buscar_solicitudes_des',
				'tipproben' : tipproben,
				'codban'    : codban,
				'ctaban'   	: ctaban,
				'fecmov'	: fecmov
			}
		var ObjSon = JSON.stringify(JSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : '../../controlador/scb/sigesp_ctr_scb_desprogpago.php',
			params : parametros,
			method: 'POST',
			success: function ( resultado, request){
				Ext.Msg.hide();
				var datos = resultado.responseText;
				var objetoSolicitudes = eval('(' + datos + ')');
				if(objetoSolicitudes!=''){
					if(objetoSolicitudes!='0'){
						if(objetoSolicitudes.raiz==null || objetoSolicitudes.raiz==''){
							Ext.MessageBox.show({
								title:'Advertencia',
								msg:'No existen datos para mostrar',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.WARNING
			 				});
							gridSolicitudProg.store.removeAll();
						}
						else{
							dsSolicitudProg.loadData(objetoSolicitudes);
						}
					}
				}
			}	
		});
	}

//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 							BOTONES 
//**********************************************************************************************************************************
function irCancelar(){
	limpiarFormulario(frmDesprogPago);
	gridSolicitudProg.store.removeAll();

}

function irNuevo(){
	limpiarFormulario(frmDesprogPago);
	gridSolicitudProg.store.removeAll();
}

function irBuscar()
{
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
		formulario:frmDesprogPago
		//onAceptar:true
		// fnOnAceptar:deshabilitarCedula
	});
	
//	function deshabilitarCedula(){
//		Ext.getCmp('ced_bene').disable();
//	}
	comcatparametrocla.mostrarVentana();  
}

function irGuardar()
{
	valido=true;
	arrSolicitudesProg = gridSolicitudProg.getSelectionModel().getSelections();
	total = arrSolicitudesProg.length;
	var radio= Ext.getCmp('tipo_destino');
	for (var j = 0; j < radio.items.length; j++)
	{
      if (radio.items.items[j].checked)
	  {
      	proben = radio.items.items[j].inputValue;
		break;
      }
    }
	if (total>0)
	{			
		for (i=0; i < total; i++)
		{
			Delay(500);
			obtenerMensaje('procesar','','Procesando Datos');
			var JSONObject = {
					'operacion' : 'desprogramar',
					'codsis'    : sistema,
					'nomven'    : vista,
					'numsol'    : arrSolicitudesProg[i].get('numsol'),
					'fecpropag' : arrSolicitudesProg[i].get('fecpropag'),
					'estmov'    : 'D',
					'codban'    : arrSolicitudesProg[i].get('codban'),
					'ctaban'    : arrSolicitudesProg[i].get('ctaban'),
					'tipproben' : proben
				}
				
			objdata=JSON.stringify(JSONObject);
			var parametros = 'ObjSon='+objdata; 
			Ext.Ajax.request({
				url : '../../controlador/scb/sigesp_ctr_scb_desprogpago.php',
				params : parametros,
				method: 'POST',
				success: function (resultado, request)
				{ 
					datos = resultado.responseText;
					Ext.Msg.hide();
					if (datos==1)
					{	
						Ext.MessageBox.alert('Mensaje', 'La programación se ha eliminado con exito');
					}
					else
					{
						Ext.MessageBox.alert('Error', 'Ocurrio un error al eliminar la programación');
					}
				},
				failure: function (result,request) 
				{ 
					Ext.Msg.hide();
					Ext.MessageBox.alert('Error', 'Error al procesar la Información'); 
				}					
				});
		}
		irCancelar();
	}
	else
	{
		Ext.Msg.hide();
		Ext.MessageBox.alert('Error', 'Seleccione la solicitud a programar y asigne la fecha de programación'); 
	}
}

function irEliminar()
{
	function respuesta(btn){
		if(btn=='yes'){
			var cadjson = getItems(frmDesprogPago,'eliminar','N',null,null);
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
								limpiarFormulario(frmDesprogPago);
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

function irImprimir()
{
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