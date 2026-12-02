///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 17-11-2012
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de eliminacion de cheques no contabilizados
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmEliminDoc = null;  //instancia del formulario de eliminacion de cheques no contabilizables
var gridDocumentosNoCont=null;
var Actualizar = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_elimin_doc_no_conta.php'; //ruta del controlador
var fechaPrimer= obtenerPrimerDiaMes();
barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 			INICIO DEL FORMULARIO ELIMINACION DE CHEQUES
//**********************************************************************************************************************************
	//creando store para el filtrar
	var filtrar = 	[
					['Cheques','CH'],
					['Carta Orden','CO']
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
		mode : 'local',
		listeners: {
			'select': function()
			{
				if (this.getValue() == 'CH')
				{	
				//	Ext.getCmp('operacion').setValue('Nota de Crébito');
				//	Ext.getCmp('operacion').setValue('NC');
					Ext.getCmp('numcarord').disable();
					Ext.getCmp('estanu').enable();
				}
				else if (this.getValue() == 'CO')
				{
				//	Ext.getCmp('operacion').setValue('Depósito');
				//	Ext.getCmp('operacion').setValue('DP');
					Ext.getCmp('numcarord').enable();
					Ext.getCmp('estanu').disable();
					Ext.getCmp('estanu').setValue('');
				}
			}
		}
	});
//---------------------------------------------------------------------------------------------------------------------------------
//Creando el campo de cheques no contabilizados 
	var reDocumentosNoCont = Ext.data.Record.create([
						{name: 'numdoc'},
						{name: 'numcarord'},
						{name: 'conmov'},
						{name: 'monto'},
						{name: 'fecmov'},
						{name: 'cod_pro'},
						{name: 'ced_bene'},
						{name: 'nomproben'},
						{name: 'codban'},
						{name: 'ctaban'},
						{name: 'codope'},
						{name: 'estcon'},
						{name: 'estmov'}
						]);

	var dsDocumentosNoCont =  new Ext.data.Store({
						reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDocumentosNoCont)
					});
    						
	var cmDocumentosNoCont = new Ext.grid.ColumnModel([
						new Ext.grid.CheckboxSelectionModel(),
						{header: "<CENTER>Documento</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'numdoc'},
						{header: "<CENTER>Carta Orden</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'numcarord'},
						{header: "<CENTER>Concepto</CENTER>", align: 'center', width: 60, sortable: true, dataIndex: 'conmov'},
						{header: "<CENTER>Monto</CENTER>", align: 'right', width: 40, sortable: true, dataIndex: 'monto'},
						{header: "<CENTER>Fecha</CENTER>", align: 'center', width: 40, sortable: true, dataIndex: 'fecmov'},
						{header: "<CENTER>Proveedor</CENTER>", align: 'center', width: 40, sortable: true, dataIndex: 'cod_pro'},
						{header: "<CENTER>Beneficiario</CENTER>", align: 'center', width: 45, sortable: true, dataIndex: 'ced_bene'},
						{header: "<CENTER>Nombre Proveedor / Beneficiario</CENTER>", align: 'center', width: 85, sortable: true, dataIndex: 'nomproben'}
					]);

	//creando datastore y columnmodel para la grid de cheques no contabilizados
	 gridDocumentosNoCont = new Ext.grid.EditorGridPanel({
	 		width:920,
	 		height:250,
			frame:true,
			title:"<H1 align='center'>Documentos No Contabilizados</H1>",
			style: 'position:absolute;left:10px;top:195px',
			autoScroll:true,
     		border:true,
     		ds: dsDocumentosNoCont,
       		cm: cmDocumentosNoCont,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true}
	});
	 
	function act_data_store_documentos(criterio,cadena)
	{
		dsDocumentosNoCont.filter(criterio,cadena);
	}
//----------------------------------------------------------------------------------------------------------------------------------	 
//********************************************************************************************************************************
//Creacion del formulario
	var Xpos = ((screen.width/2)-(475));
	frmEliminDoc = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 950,
		height: 500,
		title: "<H1 align='center'>Eliminaci&#243;n de Documentos No Contabilizados</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
		items: [{
				xtype:"fieldset", 
				style: 'position:absolute;left:10px;top:5px',
				border:true,
				width: 920,
				cls :'fondo',
				height: 172,
				items: [{
						style:'position:absolute;left:30px;top:15px',
						layout:"column",
						defaults:{border: false},
						items: [{
								layout:"form",
								border:false,
								labelWidth:70,
								items: [{
										xtype:'textfield',
										labelSeparator:'',
										fieldLabel:'Documento',
										name:'documento',
										id:'numdoc',								
										width: 150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"},
										changeCheck: function()
										{
											var v = this.getValue();
											act_data_store_documentos('numdoc',v);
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
					{
					style:'position:absolute;left:602px;top:15px',
					layout:"column",
					defaults:{border: false},
					items: [{
							layout:"form",
							border:false,
							labelWidth:70,
							items: [{
									xtype:'textfield',
									labelSeparator:'',
									fieldLabel:'Carta Orden',
									name:'cartaord',
									id:'numcarord',								
									width: 150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"},
									changeCheck: function()
									{
										var v = this.getValue();
										act_data_store_documentos('numcarord',v);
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
					{
					style:'position:absolute;left:30px;top:45px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:70,
							items: [{
									xtype:"datefield",
									labelSeparator:'',
									fieldLabel:'Desde',
									name:'fechadesde',
									id:'fecdes',
									value: fechaPrimer,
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
					style:'position:absolute;left:602px;top:45px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:70,
							items: [{
									xtype:"datefield",
									labelSeparator:'',
									fieldLabel:'Hasta',
									name:'fechahasta',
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
						style:'position:absolute;left:30px;top:75px',
						layout:"column",
						border:false,
						items: [{
							layout:"form",
							border:false,
							labelWidth:70,
							items: [cmbfiltrar]
						}]
					},
					{
					style:'position:absolute;left:602px;top:75px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:150,
							items: [{
									xtype:"checkbox",
									fieldLabel:'Mostrar Anulados Monto 0',
									labelSeparator:'',
									id: 'estanu',
									binding:true,
									hiddenvalue:'',
									inputValue:1,
									defaultvalue:'0',
									allowBlank:false,
									disabled: true
								}]
						}]
					},
					{
					style:'position:absolute;left:-50px;top:105px',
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
									id:'codproben',		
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
													//		alert("AQUI VA EL FILTRADO POR PROVEEDORES");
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
														//		alert("AQUI VA EL FILTRADO POR BENEFICIARIOS");
													}
												}
											}
											}]
									}]
							}]
					},
					{
					style:'position:absolute;left:105px;top:135px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									xtype:"button",
									text:'Cargar Documentos',
									id:'btnaceptar',
									iconCls:'bmenuaceptar',
									handler: function()
									{
										if (Ext.getCmp('codfil').getValue() != '')
										{
											obtenerMensaje('procesar','','Buscando Datos');
				
											if (Ext.getCmp('codproben').items.items[0].checked)
											{
												var proben = 'P';
											}
											else if (Ext.getCmp('codproben').items.items[1].checked)
											{
												var proben = 'B';
											}
											else
											{
												var proben = '';
											}
				
											if (Ext.getCmp('estanu').checked)
											{
												var estatus = 1;
											}
											else
											{
												var estatus = 0;
											}
				
											filtro = Ext.getCmp('codfil').getValue();
											documento = Ext.getCmp('numdoc').getValue();
											numcarta = Ext.getCmp('numcarord').getValue();
											var fecdes2 = Ext.getCmp('fecdes').getValue();
											var fechas2 = Ext.getCmp('fechas').getValue();
											fecdes2 = fecdes2.format(Date.patterns.fechacorta);
											fechas2 = fechas2.format(Date.patterns.fechacorta);
				
											var JSONObject = {
													'operacion' : 'cargar_datos',
													'proben' 	  : proben,
													'fecdesde'  : fecdes2,
													'fechasta'  : fechas2,
													'documento' : documento,
													'filtro'    : filtro,
													'numcarord' : numcarta,
													'estatus'	  : estatus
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
														gridDocumentosNoCont.store.loadData(objetoDatosGrid);
													}
												}	
											});
										}
										else
										{
											Ext.MessageBox.show({
												title:'Mensaje',
												msg:'Debe seleccionar el parametro de para filtrar',
												buttons: Ext.Msg.OK,
												icon: Ext.MessageBox.INFO
											});
										}
									}
								}]
							}]
					},
					{
					xtype: 'hidden',
					id: 'codban',
					binding:true,
					defaultvalue:''
					},
					{
					xtype: 'hidden',
					id: 'ctaban',
					binding:true,
					defaultvalue:''
					},
					{
					xtype: 'hidden',
					id: 'codope',
					binding:true,
					defaultvalue:''
					},
					{
					xtype: 'hidden',
					id: 'estmov',
					binding:true,
					defaultvalue:'---'
					}]
		},gridDocumentosNoCont]
	});
	limpiarFormulario(frmEliminDoc);
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************

//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  							BOTONES
//**********************************************************************************************************************************
function irCancelar(){
	limpiarFormulario(frmEliminDoc);
	gridDocumentosNoCont.store.removeAll();

}

function irProcesar()
{
	Ext.Msg.show({
		title:'Mensaje',
		msg:'¿Está seguro que desea Eliminar este(os) Registro(s)?. Esta operación no puede reversarse',
		buttons: Ext.Msg.OK,
		icon: Ext.MessageBox.WARNING,
		fn: function ()
		{	
			var registro = gridDocumentosNoCont.getSelectionModel().getSelections();	        	
			total = registro.length;
			if(registro != undefined)
			{
				if (total>0)
				{
					for (i=0; i < total; i++)
					{
						Delay(500);	
						obtenerMensaje('procesar','','Buscando Datos');
						
						if (Ext.getCmp('codproben').items.items[0].checked)
						{
						  var proben = 'P';
						}
						else if (Ext.getCmp('codproben').items.items[1].checked)
						{
						  var proben = 'B';
						}
						else
						{
						  var proben = '';
						}
						
						if (Ext.getCmp('estanu').checked)
						{
						  var estatus = 1;
						}
						else
						{
						  var estatus = 0;
						}
						
						var numdoc = registro[i].get('numdoc');
						var numcar = registro[i].get('numcarord');
						Ext.getCmp('codban').setValue(registro[i].get('codban'));
						Ext.getCmp('ctaban').setValue(registro[i].get('ctaban'));
						Ext.getCmp('codope').setValue(registro[i].get('codope'));
						Ext.getCmp('estmov').setValue(registro[i].get('estmov'));
						filtro = Ext.getCmp('codfil').getValue();
							
						var JSONObject = {
						  'operacion' 	: 'procesar_datos',
						  'numdoc' 	  	: numdoc,
						  'codban' 	  	: Ext.getCmp('codban').getValue(),
						  'ctaban' 	  	: Ext.getCmp('ctaban').getValue(),
						  'codope' 	  	: Ext.getCmp('codope').getValue(),
						  'estprosol' 	: 'S',
						  'estprogpago' : 'P',
						  'filtro'    	: filtro,
						  'numcarord' 	: numcar,
						  'estmov'		: Ext.getCmp('estmov').getValue(),
						  'estatus'	  	: estatus
						  }
						var ObjSon = JSON.stringify(JSONObject);
						var parametros = 'ObjSon='+ObjSon; 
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
									Ext.MessageBox.alert('Mensaje', 'El documento ha sido procesado exitosamente');
									gridDocumentosNoCont.store.removeAll();
									limpiarFormulario(frmEliminDoc);
								}
								else
								{
									Ext.MessageBox.alert('Error', 'Ocurrio un error al eliminar el documento');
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
	});
}

