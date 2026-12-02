///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 09-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de procesar documentos no contabilizables
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmProcesarNoCont = null;  //instancia del formulario de procesar documentos no contabilizables
var gridDocNoCont=null;
var Actualizar = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_procesar_no_contabilizables.php'; //ruta del controlador

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 INICIO DEL FORMULARIO PROCESAR DOCUMENTOS NO CONTABILIZABLES
//**********************************************************************************************************************************
	//creando store para la afectacion
	var accion = [
				 ['Procesar Documentos','P'],
				 ['Reverso de Procesamiento','R']
				 ]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var staccion = new Ext.data.SimpleStore({
		fields : ['etiqueta','valor'],
		data : accion
	});
	//fin creando store para el combo afectacion

	//creando objeto combo afectacion
	var cmbaccion = new Ext.form.ComboBox({
		store : staccion,
		fieldLabel : 'Acci&#243;n',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'codacc',
		width : 180,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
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
		defaultvalue:''
	});
	//fin creando store para el combo tipo operacion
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
							posicion:'position:absolute;left:5px;top:95px',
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
							posicion:'position:absolute;left:5px;top:125px',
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
	//Creando el campo de documentos no contabilizados
	var reDocNoCont = Ext.data.Record.create([
						{name: 'numdoc'},
						{name: 'nomproben'},
						{name: 'fecmov'},
						{name: 'conmov'},
						{name: 'monto'},
						]);

	var dsDocNoCont =  new Ext.data.Store({
						reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDocNoCont)
					});
    						
	var cmDocNoCont = new Ext.grid.ColumnModel([
						new Ext.grid.CheckboxSelectionModel(),
						{header: "<CENTER>Nº Documento</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'numdoc'},
						{header: "<CENTER>Proveedor / Beneficiario</CENTER>", align: 'center', width: 80, sortable: true, dataIndex: 'nomproben'},
						{header: "<CENTER>Fecha</CENTER>", align: 'center', width: 40, sortable: true, dataIndex: 'fecmov'},
						{header: "<CENTER>Concepto</CENTER>", align: 'center', width: 80, sortable: true, dataIndex: 'conmov'},
						{header: "<CENTER>Monto</CENTER>", align: 'center', width: 40, sortable: true, dataIndex: 'monto'}
					]);

	//creando datastore y columnmodel para la grid de documentos no contabilizables
	 gridDocNoCont = new Ext.grid.EditorGridPanel({
	 		width:915,
	 		height:250,
			frame:true,
			title:"<H1 align='center'>Procesar Documentos No Contabilizables</H1>",
			style: 'position:absolute;left:10px;top:200px',
			autoScroll:true,
     		border:true,
     		ds: dsDocNoCont,
       		cm: cmDocNoCont,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------	 
//Creacion del formulario
	var Xpos = ((screen.width/2)-(475));
	frmProcesarNoCont = new Ext.FormPanel({
	applyTo: 'formulario',
	width: 950,
	height: 500,
	title: "<H1 align='center'>Procesar Documentos No Contabilizables</H1>",
	frame: true,
	autoScroll: true,
	style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
	items: [{
			xtype:"fieldset", 
	    	style: 'position:absolute;left:10px;top:5px',
	    	border:true,
	    	width: 915,
	    	cls :'fondo',
	    	height: 175,
			items: [{
					style:'position:absolute;left:15px;top:15px',
					layout:"column",
					border:false,
					items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [cmbaccion]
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
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'N&#186 Documento',
									name:'documento',
									id:'numdoc',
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
					style:'position:absolute;left:690px;top:45px',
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
					{
					style:'position:absolute;left:15px;top:75px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [cmbtipoperacion]
						}]
					},cmbbanco.fieldsetCatalogo,
					cmbctabanco.fieldsetCatalogo,
					{
					style:'position:absolute;left:765px;top:135px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 text:'Buscar Documentos',
									 id:'btnBuscar',
									 iconCls:'menubuscar',
									 handler: function(){
										  if (Ext.getCmp('codacc').getValue() == '')
										  {
											  Ext.Msg.show({
													title:'Mensaje',
													msg:'Por Favor seleccione la acción a realizar',
													buttons: Ext.Msg.OK,
													icon: Ext.MessageBox.INFO
													});
										  }
										  else
										  {
											  obtenerMensaje('procesar','','Buscando Datos');
											  
											  codacc2 = Ext.getCmp('codacc').getValue();
											  numdoc2 = Ext.getCmp('numdoc').getValue();
											  var fecmov2 = Ext.getCmp('fecmov').getValue();
											  codope2 = Ext.getCmp('codope').getValue();
											  codban2 = Ext.getCmp('codban').getValue();
											  ctaban2 = Ext.getCmp('ctaban').getValue();
											  
											  fecmov2 = fecmov2.format(Date.patterns.fechacorta);
													
											  var JSONObject = {
												  'operacion' : 'cargar_datos',
												  'codacc' : codacc2,
												  'numdoc' : numdoc2,
												  'fecmov' : fecmov2,
												  'codope' : codope2,
												  'codban' : codban2,
												  'ctaban' : ctaban2,
																}
											  var ObjSon = JSON.stringify(JSONObject);
											  var parametros = 'ObjSon='+ObjSon; 
											  Ext.Ajax.request({
												url : ruta,
												params : parametros,
												method: 'POST',
												success: function (resultado, request)
												{
													Ext.Msg.hide();
													var datos = resultado.responseText;
													var objetoDatosGrid = eval('(' + datos + ')');
													if(objetoDatosGrid!='')
													{
														if(objetoDatosGrid!='0'){
							   								if(objetoDatosGrid.raiz == null || objetoDatosGrid.raiz ==''){
							   									Ext.MessageBox.show({
												 					title:'Advertencia',
												 					msg:'No existen datos para mostrar',
												 					buttons: Ext.Msg.OK,
												 					icon: Ext.MessageBox.WARNING
												 				});
							   									gridDocNoCont.store.removeAll();
															}
															else{
																dsDocNoCont.loadData(objetoDatosGrid);
																}
							   							}
													}
												}	
											});
										}
									}
								}]
							}]
					}]
	 		},gridDocNoCont]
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
		if(Ext.getCmp('codban').getValue()=='')
		{
			unidadOk = false;
		}
		
		return unidadOk;
	}
//----------------------------------------------------------------------------------------------------------------------------------
function irCancelar()
{
	limpiarFormulario(frmProcesarNoCont);
	gridDocNoCont.store.removeAll();
}

function irNuevo()
{
	limpiarFormulario(frmProcesarNoCont);
}

function irGuardar()
{
	if (Ext.getCmp('codacc').getValue() != '')
	{
		codacc2 = Ext.getCmp('codacc').getValue();
		numdoc2 = Ext.getCmp('numdoc').getValue();
		codope2 = Ext.getCmp('codope').getValue();
		codban2 = Ext.getCmp('codban').getValue();
		ctaban2 = Ext.getCmp('ctaban').getValue();
		
		arrDocumentos = gridDocNoCont.getSelectionModel().getSelections();
		total = arrDocumentos.length;
		
		if (total > 0)
		{
			for (i=0; i < total; i++)
			{
				obtenerMensaje('procesar','','Procesando Datos');
				var JSONObject = {
						'operacion' : 'guardar_datos',
						'codacc'	: codacc2,				
						'codope' 	: codope2,
						'codban' 	: codban2,
						'ctaban' 	: ctaban2,
						'numdoc'    : arrDocumentos[i].get('numdoc'),
					}
				objdata=JSON.stringify(JSONObject);
				var parametros = 'ObjSon='+objdata; 
				Ext.Ajax.request({
					url : ruta,
					params : parametros,
					method: 'POST',
					success: function (resultado, request)
					{ 
						datos = resultado.responseText;
						Ext.Msg.hide();
						if (datos==1)
						{	
							Ext.MessageBox.alert('Mensaje', 'El documento ha sido procesada exitosamente');
							gridDocNoCont.store.removeAll();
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
						  msg:'Debe selecionar un documento',
						  buttons: Ext.Msg.OK,
						  icon: Ext.MessageBox.INFO
						  });
		}
	}
	else
	{
		Ext.Msg.show({
		  title:'Mensaje',
		  msg:'Por favor seleccione la Acción a realizar',
		  buttons: Ext.Msg.OK,
		  icon: Ext.MessageBox.INFO
		  });
	}
}

