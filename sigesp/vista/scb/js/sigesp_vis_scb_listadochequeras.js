///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 17-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de listado de chequeras
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmChequeras = null;  //instancia del formulario de listado de chequeras
var Actualizar = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_listadochequeras.php'; //ruta del controlador

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 			INICIO DEL FORMULARIO LISTADO DE CHEQUERAS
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
				posicion:'position:absolute;left:15px;top:5px',
				tittxt:'Banco',
				idtxt:'codban',
				campovalue:'codban',
				anchoetiquetatext:100,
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
						{header: "<H1 align='center'>Descripci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'denominacion'}, //DATO INCORRECTO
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
					posicion:'position:absolute;left:15px;top:35px',
					tittxt:'Cuenta',
					idtxt:'ctaban',
					campovalue:'ctaban',
					anchoetiquetatext:100,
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
//**********************************************************************************************************************************
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmChequeras = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 750,
		height: 162,
		title: "<H1 align='center'>Listado de Chequeras</H1>",
		frame: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
		items: [{
				xtype:"fieldset", 
				style: 'position:absolute;left:10px;top:5px',
				border:true,
				width: 720,
				cls :'fondo',
				height: 115,
				items: [
						cmbbanco.fieldsetCatalogo,
						cmbctabanco.fieldsetCatalogo,
						{
						style:'position:absolute;left:25px;top:75px',
						layout:"column",
						defaults:{border: false},
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [{
										xtype:'textfield',
										labelSeparator:'',
										fieldLabel:'Chequera',
										name:'chequera',
										id:'cat_chequera',								
										width: 150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
										}]
								}]
						},
						{
						style:'position:absolute;left:285px;top:75px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								items: [{
										 xtype:"button",
										 id:'btnBuscarCheques',
										 iconCls:'menubuscar',
										 handler: function(){ 
											if(Ext.getCmp('codban').getValue()=='')  
											{
											  Ext.Msg.show({
												  title:'Mensaje',
												  msg:'Seleccione el Banco',
												  buttons: Ext.Msg.OK,
												  icon: Ext.MessageBox.INFO
												  });
											}
											else if(Ext.getCmp('ctaban').getValue()=='')  
											{
											  Ext.Msg.show({
												  title:'Mensaje',
												  msg:'Seleccione la Cuenta',
												  buttons: Ext.Msg.OK,
												  icon: Ext.MessageBox.INFO
												  });
											}
											else{
												CatalogoCheques();
											}
										}
									}]
							}]
						}]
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
	function CatalogoCheques()
	{
		//Creando el campo de chequeras 
		var reChequera = Ext.data.Record.create([
							{name: 'codban'},
							{name: 'nomban'},
							{name: 'ctaban'},
							{name: 'dencta'},
							{name: 'numchequera'}
					]);
			
		var dsChequera = new Ext.data.Store({
							reader: new Ext.data.JsonReader({
							root: 'raiz',             
							id: "id"},reChequera)
					});
							
		var cmChequera = new Ext.grid.ColumnModel([
							{header: "<H1 align='center'>Chequera</H1>", align: 'center', width: 30, sortable: true, dataIndex: 'numchequera'},
							{header: "<H1 align='center'>Banco</H1>", align: 'center', width: 80, sortable: true, dataIndex: 'nomban'},
							{header: "<H1 align='center'>Cuenta</H1>", align: 'center', width: 50, sortable: true, dataIndex: 'ctaban' }
					]);
		//fin creando datastore y columnmodel para el catalogo de chequeras 
	
		 gridBuscarCheques = new Ext.grid.GridPanel({
				width:555,
				height:190,
				frame:true,
				style: 'position:absolute;left:15px;top:150px',
				autoScroll:true,
				border:true,
				ds: dsChequera,
				cm: cmChequera,
				sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
				stripeRows: true,
				viewConfig: {forceFit:true}
		});
		
		gridBuscarCheques.on({
		'rowdblclick': {
			fn: function(grid, numFila, evento)
			{
				var registro = grid.getStore().getAt(numFila);
					Ext.getCmp('cat_banco').setValue(registro.get('nomban'));
					Ext.getCmp('cat_cuenta').setValue(registro.get('ctaban'));
					Ext.getCmp('cat_nombre').setValue(registro.get('dencta'));
					Ext.getCmp('cat_chequera').setValue(registro.get('numchequera'));
					gridBuscarCheques.destroy();
					ventanaCatalogoCheques.destroy();
			}}
		});
	//----------------------------------------------------------------------------------------------------------------------------------
		//Creacion del formulario del catalogo de proveedores
		var frmBuscarCheques = new Ext.FormPanel({
				width: 600,
				height: 410,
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
										labelWidth:100,
										items: [{
												xtype:'textfield',
												labelSeparator:'',
												fieldLabel:'Banco',
												name:'banco',
												id:'cat_banco',		//ID INCORRECTO									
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
										labelWidth:100,
										items: [{
												xtype:'textfield',
												labelSeparator:'',
												fieldLabel:'Cuenta',
												name:'cuenta',
												id:'cat_cuenta',		//ID INCORRECTO									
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
										labelWidth:100,
										items: [{
												xtype:'textfield',
												labelSeparator:'',
												fieldLabel:'Nombre',
												name:'nombre',
												id:'cat_nombre',		//ID INCORRECTO									
												width: 150,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'',
												autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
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
												id: 'btnBuscarChq',
												text: 'Buscar',
												width: 300,
												height: 300,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'',
												iconCls: 'menubuscar',
												handler: function(){
													obtenerMensaje('procesar','','Buscando Datos');
													codban2 = Ext.getCmp('codban').getValue();
													ctaban2 = Ext.getCmp('ctaban').getValue();
													var JSONObject = {
														'operacion' : 'catalogo_chequera','codban':codban2,'ctaban':ctaban2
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
																var objetoCheques = eval('(' + datos + ')');
																if(objetoCheques!='')
																{
																	gridBuscarCheques.store.loadData(objetoCheques);
																}
															}	
														});
												}
											}]
										}]
								}]
						},gridBuscarCheques,
						{
						layout:"column",
						defaults:{border: false},
						style:'position:absolute;left:405px;top:350px', 
						border:false,
						items:[{
								buttons: [{
								text:'Aceptar',  
								handler: function(){
									var registro2 = gridBuscarCheques.getSelectionModel().getSelected();	        	
									if(registro2!= undefined)
									{
										Ext.getCmp('cat_chequera').setValue(registro2.get('numchequera'));
										gridBuscarCheques.destroy();
										ventanaCatalogoCheques.destroy();	        		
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
										ventanaCatalogoCheques.close();
									}
								}]
							}]
						}]  
		  });
	//----------------------------------------------------------------------------------------------------------------------------------	
		
		var ventanaCatalogoCheques = new Ext.Window({
				title: "<H1 align='center'>Cat&#225;logo de Cheques</H1>",
				width:614,
				height:438,
				modal: true,
				closable:false,
				plain: false,
				frame:true,
				items:[frmBuscarCheques]
		
		});
		
		ventanaCatalogoCheques.show();
	}
//FIN DEL FORMULARIO CATALOGO CUENTAS PRESUPUESTARIAS//
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
function irImprimir()
{	
	if (Ext.getCmp('cat_chequera').getValue() == '')
	{
		Ext.Msg.show({
		  title:'Mensaje',
		  msg:'Debe establecer el Código del Banco, Número de Cuenta Bancaria y Número de Chequera',
		  buttons: Ext.Msg.OK,
		  icon: Ext.MessageBox.INFO
		  });
	}
	else
	{		
		var JSONObject = 
		{
				'codban'     : Ext.getCmp('codban').getValue(),
				'nomban'	 : Ext.getCmp('nomban').getValue(),	
				'ctaban'     : Ext.getCmp('ctaban').getValue(),
				'cat_chequera' : Ext.getCmp('cat_chequera').getValue()
		}
		var ObjSon = JSON.stringify(JSONObject);	 
		window.open("reportes/sigesp_scb_rpp_listado_chequeras_pdf.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
	}
}
