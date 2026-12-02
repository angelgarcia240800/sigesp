///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 08-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista modificar retenciones 1x1000
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmModificarCmpRetencion = null;  //instancia del formulario de retenciones 1x1000
var frmSujetoRetencion = null;
var Actualizar = null;
barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                     INICIO DEL FORMULARIO SUJETO RETENCION	
//**********************************************************************************************************************************	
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
		{header: "<CENTER>N&#186; Operaci&#243;n</CENTER>", width: 70, sortable: true, dataIndex: 'nroopera'},
		{header: "<CENTER>Factura</CENTER>", width: 45, sortable: true, dataIndex: 'factura'},
		{header: "<CENTER>Fecha</CENTER>", width: 40, sortable: true, dataIndex: 'fecha'},
		{header: "<CENTER>Total sin IVA</CENTER>", width: 60, sortable: true, dataIndex: 'totconiva'},
		{header: "<CENTER>Total con IVA</CENTER>", width: 60, sortable: true, dataIndex: 'totsiniva'},
		{header: "<CENTER>Base Imponible</CENTER>", width: 70, sortable: true, dataIndex: 'basimpon'},
		{header: "<CENTER>Porcentaje Impuesto</CENTER>", width: 90, sortable: true, dataIndex: 'porimpue'},
		{header: "<CENTER>Total Impuesto</CENTER>", width: 70, sortable: true, dataIndex: 'totimpue'},
		{header: "<CENTER>Impuesto Retenido</CENTER>", width: 80, sortable: true, dataIndex: 'impreten'},
		{header: "<CENTER>N&#186; Documento</CENTER>", width: 70, sortable: true, dataIndex: 'nrodocum'},
		{header: "<CENTER>Edici&#243;n</CENTER>", width: 40, sortable: true, dataIndex: 'editar'}
	]);

	//creando grid para los detalles contables
	gridDetalleComprobante = new Ext.grid.EditorGridPanel({
		width:1190,
		height:250,
		frame:true,
		title:"<H1 align='center'>Detalle Comprobante</H1>",
		style: 'position:absolute;left:-5px;top:120px',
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
					style:'position:absolute;left:15px;top:15px',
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
									fieldLabel:'Direcci&#243;n',
									name:'dirprovbene',
									id:'dirprovbene',		//ID INCORRECTO
									width:900,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
								}]
							}]
					},gridDetalleComprobante]
	});
//----------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 			INICIO DEL FORMULARIO COMPROBANTE DE RETENCION 1x1000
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
		title: "<H1 align='center'>Modificaci&#243;n de Comprobante de Retenci&#243;n 1x1000</H1>",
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
						items: [cmbfecha]
					}]
				},
				{				
				style:'position:absolute;left:244px;top:15px',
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
				},frmSujetoRetencion]			   	
	});		
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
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
	 		width:600,
	 		height:220,
			frame:true,
			style: 'position:absolute;left:0px;top:150px',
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
			width: 700,
			height: 470,
			style: 'position:absolute;left:0px;top:0px',
			frame: true,
			autoScroll:false,
			items: [{
					xtype:"fieldset", 
					title:'',
					style:'position:absolute;left:45px;top:15px',
					border:true,
					width:600,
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
							},gridBuscarProveedor,
							{
							style: 'position:absolute;left:503px;top:75px',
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
							},
							{
							layout:"column",
							defaults:{border: false},
							style:'position:absolute;left:436px;top:380px', 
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
					}]   
	  });
//----------------------------------------------------------------------------------------------------------------------------------	
	
	var ventanaCatalogoProveedor = new Ext.Window({
    		title: "<H1 align='center'>Cat&#225;logo de Proveedores</H1>",
            width:700,
            height:470,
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
	 		width:600,
	 		height:220,
			frame:true,
			style: 'position:absolute;left:0px;top:120px',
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
			width: 700,
			height: 470,
			style: 'position:absolute;left:0px;top:0px',
			frame: true,
			autoScroll:false,
			items: [{
					xtype:"fieldset", 
					title:'',
					style:'position:absolute;left:45px;top:15px',
					border:true,
					width:600,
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
		 					},gridBuscarBeneficiario,
							{
							style: 'position:absolute;left:503px;top:45px',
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
							},
							{
							layout:"column",
							defaults:{border: false},
							style:'position:absolute;left:436px;top:380px', 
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
			}]   
	  	});
//----------------------------------------------------------------------------------------------------------------------------------	
	
	var ventanaCatalogoBeneficiario = new Ext.Window({
    		title: "<H1 align='center'>Cat&#225;logo de Beneficiarios</H1>",
            width:700,
            height:470,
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