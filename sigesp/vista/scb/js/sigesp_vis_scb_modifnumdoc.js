///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 11-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de actualizacion de movimientos de banco
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmControlDoc = null;  //instancia del formulario de actualizacion de movimientos de banco
var gridActualizarMovBco = null;
var Actualizar = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_modifnumdoc.php'; //ruta del controlador
var fechaPrimera = obtenerPrimerDiaMes();

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 	INICIO DEL FORMULARIO ACTUALIZACION DE MOVIMIENTOS DE BANCO
//**********************************************************************************************************************************
	//Creando el campo de solicitudes a programar 
	var reActualizarMovBco = Ext.data.Record.create([
							{name: 'numdoc'}, 
							{name: 'fecmov'},
							{name: 'conmov'},
							{name: 'codban'},
							{name: 'ctaban'},
							{name: 'codope'},
							{name: 'fecmov'},
							{name: 'conmov'},
							{name: 'estmov'},
							{name: 'estcon'}
						]);

	var dsActualizarMovBco =  new Ext.data.Store({
							reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reActualizarMovBco)
						});
    						
	var cmActualizarMovBco = new Ext.grid.ColumnModel([
							new Ext.grid.CheckboxSelectionModel(),
							{header: "<CENTER>N&#186; Documento</CENTER>", align: 'center', width: 40, sortable: true, dataIndex: 'numdoc'},
							{header: "<CENTER>Fecha Movimiento</CENTER>", align: 'center', width: 30, sortable: true, dataIndex: 'fecmov'},
							{header: "<CENTER>Concepto</CENTER>", align: 'center', width: 100, sortable: true, dataIndex: 'conmov'}
						]);

	//creando datastore y columnmodel para la grid de solicitudes a programar
	 gridActualizarMovBco = new Ext.grid.EditorGridPanel({
 		width:865,
 		height:230,
		frame:true,
		title:"<H1 align='center'>Movimientos de Banco a Actualizar</H1>",
		style: 'position:absolute;left:10px;top:145px',
		autoScroll:true,
 		border:true,
 		ds: dsActualizarMovBco,
   		cm: cmActualizarMovBco,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
   		stripeRows: true,
  		viewConfig: {forceFit:true}
	});
	 
	function act_data_store_documentos(criterio,cadena)
	{
		dsActualizarMovBco.filter(criterio,cadena);
	}
//----------------------------------------------------------------------------------------------------------------------------------	 
//**********************************************************************************************************************************
//Creacion del formulario
	var Xpos = ((screen.width/2)-(450));
	frmControlDoc = new Ext.FormPanel({
	applyTo: 'formulario',
	width: 920,
	height: 407,
	title: "<H1 align='center'>Modificaci&#243;n de Movimientos de Banco</H1>",
	frame: true,
	autoScroll: true,
	style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
	items: [{
			xtype:"fieldset", 
	    	style: 'position:absolute;left:10px;top:10px',
	    	border:true,
	    	width: 865,
	    	cls :'fondo',
	    	height: 120,
			items: [{				
					style:'position:absolute;left:25px;top:20px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:200,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'N&#250;mero de Documento a Buscar',
									name:'documento_buscar',
									id:'numdoc',
									width:150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"},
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
					style:'position:absolute;left:600px;top:20px',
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
					style:'position:absolute;left:25px;top:50px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:200,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'Nuevo N&#250;mero de Documento',
									name:'documento_nuevo',
									id:'nvonumdoc',
									width:150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
								}]
							}]
					},
					{
					style:'position:absolute;left:600px;top:50px',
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
					style:'position:absolute;left:753px;top:85px',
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
										 obtenerMensaje('procesar','','Buscando Datos');
										 documento = Ext.getCmp('numdoc').getValue();
										 var fecdes = Ext.getCmp('fecdes').getValue();
										 var fechas = Ext.getCmp('fechas').getValue();
										 fecdes = fecdes.format(Date.patterns.fechacorta);
										 fechas = fechas.format(Date.patterns.fechacorta);
																									  													  														  
										 var JSONObject = {
											 'operacion' : 'cargar_datos',
											 'codope' 	 : 'CH',
											 'numdoc'	 : documento,
											 'fecdes'    : fecdes,
											 'fechas'    : fechas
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
						   									gridActualizarMovBco.store.removeAll();
														}
														else{
															dsActualizarMovBco.loadData(objetoDatosGrid);
															
														}
													
													}
												}
											}
										});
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
					},
					{
					xtype: 'hidden',
					id: 'estcon',
					binding:true,
					defaultvalue:'---'
					}]
	 		},gridActualizarMovBco]
	});			
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
function irCancelar(){
	limpiarFormulario(frmControlDoc);
	gridActualizarMovBco.store.removeAll();

}

//function irGuardar()
function irProcesar()
{
	var registro = gridActualizarMovBco.getSelectionModel().getSelected();
	if(registro != undefined)
	{
		var estatus = registro.get('estcon');
		if (estatus == 0)
		{
			if (Ext.getCmp('nvonumdoc').getValue() == '')
			{
				Ext.MessageBox.show({
					title:'Mensaje',
					msg:'Debe colocar el nuevo número de documento',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.INFO
				});
			}
			else
			{
				Ext.Msg.show({
					title:'Mensaje',
					msg:'¿Está seguro que desea Modificar el Número de este Documento?. Esta operación no puede reversarse',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.WARNING,
					fn: function ()
					{	
						if(registro != undefined)
						{
							obtenerMensaje('procesar','','Buscando Datos');
							var numdoc = registro.get('numdoc');
						//	var fecha = Ext.getCmp('fecmov').getValue();
						//	fecha = fecha.format(Date.patterns.fechacorta);
							var nuenumdoc = Ext.getCmp('nvonumdoc').getValue();
							Ext.getCmp('codban').setValue(registro.get('codban'));
							Ext.getCmp('ctaban').setValue(registro.get('ctaban'));
							Ext.getCmp('codope').setValue(registro.get('codope'));
							Ext.getCmp('estmov').setValue(registro.get('estmov'));
								
							var JSONObject = {
								'operacion' 	: 'procesar_datos',
								'numdoc' 	  	: numdoc,
								'codban' 	  	: Ext.getCmp('codban').getValue(),
								'ctaban' 	  	: Ext.getCmp('ctaban').getValue(),
								'codope' 	  	: Ext.getCmp('codope').getValue(),
							//	'fecmov'    	: fecha,
								'estmov'		: Ext.getCmp('estmov').getValue(),
								'newdoc'	  	: nuenumdoc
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
										Ext.MessageBox.alert('Mensaje', 'El documento ha sido actualizado exitosamente');
										gridDocumentosNoCont.store.removeAll();
										limpiarFormulario(frmEliminDoc);
									}
									else
									{
										Ext.MessageBox.alert('Error', 'Ocurrio un error al actualizar el documento');
									}
								},
								failure: function (result,request) 
								{ 
									Ext.Msg.hide();
									Ext.MessageBox.alert('Error', 'Error al procesar la Información'); 
								}					
							});
						}
						else 
						{
							Ext.MessageBox.show({
								title:'Mensaje',
								msg:'Debe seleccionar solamente un registro a procesar',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.INFO
							});
						}
					}
				});
			}
		}
		else
		{
			Ext.MessageBox.show({
				title:'Mensaje',
				msg:'El Documento no puede ser cambiado, ya fue Conciliado',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.WARNING
			});
		}
	}
	else
	{
		Ext.MessageBox.show({
			title:'Mensaje',
			msg:'Debe Buscar el Documento que desea Actualizar',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.INFO
		});
	}
}
