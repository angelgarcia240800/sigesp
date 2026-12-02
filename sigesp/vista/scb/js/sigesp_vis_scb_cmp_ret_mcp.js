///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 07-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista crear retenciones municipales
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmCrearCmpRetencion = null;  //instancia del formulario de retenciones municipales
var Actualizar = null;
barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                     INICIO DEL FORMULARIO PROVEEDOR / BENEFICIARIO	
//**********************************************************************************************************************************
	//creacion del formulario de datos del documento de respaldo
	var frmProvBene = new Ext.FormPanel({
			width: 690,
			height: 200,
			style: 'position:absolute;left:-5px;top:60px',
			title: "<H1 align='center'>Proveedor / Beneficiario</H1>",
			frame: true,
			autoScroll:false,
			items: [{
					style:'position:absolute;left:100px;top:15px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items:[{
									xtype:"radiogroup",
									labelSeparator:'',
									columns: [100, 100, 100],
									id:'prov_bene',
									binding:true,
									items: [{
											boxLabel: "Proveedor", 
											name: "rbstipodes", 
											inputValue: 'P', 
											},
											{
											boxLabel: "Beneficiario", 
											name: "rbstipodes", 
											inputValue: 'B',
											},
											{
											boxLabel: "Ninguno", 
											name: "rbstipodes", 
											inputValue: 'N',
											}]
									}]
							}]
					},
					{
					style:'position:absolute;left:15px;top:60px',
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
									id:'cat_prov',		//ID INCORRECTO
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
					style:'position:absolute;left:230px;top:60px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 id:'btnBuscarProv',
									 iconCls:'menubuscar',
									 handler:	function()
									 {
										if(Ext.getCmp('prov_bene').items.items[0].checked)
										{
											CatalogoProveedores();
										}
										else if(Ext.getCmp('prov_bene').items.items[1].checked)	
										{
											CatalogoBeneficiarios();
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
					style:'position:absolute;left:420px;top:60px',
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
									id:'cat_bene',		//ID INCORRECTO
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
					style:'position:absolute;left:635px;top:60px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 id:'btnBuscarBene',
									 iconCls:'menubuscar',
									 handler:	function()
									 {
										if(Ext.getCmp('prov_bene').items.items[0].checked)
										{
											CatalogoProveedores();
										}
										else if(Ext.getCmp('prov_bene').items.items[1].checked)	
										{
											CatalogoBeneficiarios();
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
//                                 			INICIO DEL FORMULARIO COMPROBANTE DE RETENCION IVA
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
		fieldLabel : 'Mes',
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
//Creacion del formulario conciliacion bancaria
	var Xpos = ((screen.width/2)-(350));
	frmCrearCmpRetencion = new Ext.FormPanel({
	applyTo: 'formulario',
	width: 700,
	height: 300,
	title: "<H1 align='center'>Comprobante de Retenciones Municipales</H1>",
	frame: true,
	autoScroll: true,
	style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
	items: [{
			style:'position:absolute;left:15px;top:15px',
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
			style:'position:absolute;left:530px;top:15px',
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
			},frmProvBene]			   	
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
function irCancelar(){
	limpiarFormulario(frmCrearCmpRetencion);
}

function irNuevo(){
	limpiarFormulario(frmCrearCmpRetencion);
	//Ext.getCmp('codope').setValue('NC');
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
		formulario:frmCrearCmpRetencion,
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
		cadjson = getItems(frmCrearCmpRetencion,'incluir','N',null,null);
	} 
    else {
    	cadjson = getItems(frmCrearCmpRetencion,'actualizar','N',null,null);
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
						limpiarFormulario(frmCrearCmpRetencion);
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
			var cadjson = getItems(frmCrearCmpRetencion,'eliminar','N',null,null);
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
								limpiarFormulario(frmCrearCmpRetencion);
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
	else  if (Ext.getCmp('orden').items.items[1].checked)
	{
		orden = Ext.getCmp('orden').items.items[1].inputValue;
	}
	else   if(Ext.getCmp('orden').items.items[2].checked)	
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


