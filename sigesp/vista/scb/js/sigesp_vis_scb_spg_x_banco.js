///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 17-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista movimientos presupuestarios por banco
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmMovPresu = null;  //instancia del formulario de movimientos presupuestarios por banco
var Actualizar = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_spg_x_banco.php'; //ruta del controlador
var fechaPrimera = obtenerPrimerDiaMes();

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                     			INICIO DEL FORMULARIO BANCOS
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
							anchoetiquetatext:50,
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
							anchoetiquetatext:50,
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
	//creacion del formulario de datos bancos
	var frmBancos = new Ext.form.FieldSet({ 
					title:"Bancos",
					style: 'position:absolute;left:10px;top:10px',
					border:true,
					width: 715,
					cls :'fondo',
					height: 100,
					items: [
							cmbbanco.fieldsetCatalogo,
							cmbctabanco.fieldsetCatalogo,
							]
	});
//----------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                     		INICIO DEL FORMULARIO INTERVALO CUENTAS	
//**********************************************************************************************************************************
	//creacion del formulario de datos de proveedor / beneficiario
	var frmIntervaloCuentas = new Ext.form.FieldSet({
		title:"Intervalo de Cuentas",
		style: 'position:absolute;left:10px;top:120px',
		border:true,
		width: 715,
		cls :'fondo',
		height: 60,
		items: [{
				style:'position:absolute;left:25px;top:10px',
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
								name:'desde',
								id:'cat_ctades',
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
				style:'position:absolute;left:235px;top:10px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						items: [{
								xtype:"button",
								id:'btnBuscarDesde',
								iconCls:'menubuscar',
								handler: function(boton)
								{
								CatalogoCtasPresupuestarias(boton.id);
								}
						}]
				}]
				},
				{
				style:'position:absolute;left:460px;top:10px',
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
								name:'hasta',
								id:'cat_ctahas',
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
				style:'position:absolute;left:670px;top:10px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						items: [{
								xtype:"button",
								id:'btnBuscarHasta',
								iconCls:'menubuscar',
								handler: function(boton)
								{
								CatalogoCtasPresupuestarias(boton.id);
								}
							}]
						}]
				}]
	});
//----------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO INTERVALO FECHAS
//**********************************************************************************************************************************
	//creacion del formulario de datos de intervalo de fechas
	var frmIntervaloFechas = new Ext.form.FieldSet({
		title:"Intervalo de Fechas",
		style: 'position:absolute;left:10px;top:185px',
		border:true,
		width: 715,
		cls :'fondo',
		height: 65,
		items: [{
				style:'position:absolute;left:25px;top:15px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						labelWidth:50,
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
				style:'position:absolute;left:460px;top:15px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						labelWidth:50,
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
				}]
	});			
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO ORDEN
//**********************************************************************************************************************************
	//creacion del formulario de datos de operaciones
	var frmOrden= new Ext.form.FieldSet({
		title:"Orden",
		style: 'position:absolute;left:10px;top:260px',
		border:true,
		width: 715,
		cls :'fondo',
		height: 60,
		items: [{
				style:'position:absolute;left:40px;top:10px',			
				layout:'column',
				items: [{
						layout:"form",
						border:false,
						items: [{
								xtype:'checkboxgroup', 
								labelSeparator:'',     
								columns:[110,140,125,140],
								vertical:true,
								items: [
								        { boxLabel: 'Fechas', id:'fecha', name: 'rb', inputValue: '1' },
								        { boxLabel: 'Documento', id:'documento', name: 'rb', inputValue: '2' },
								        { boxLabel: 'Procede', id:'procede',  name: 'rb', inputValue: '3' },
								        { boxLabel: 'Beneficiario', id:'beneficiario', name: 'rb', inputValue: '4' }
								        ]
							}]
					}]
				}]
	});			
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 INICIO DEL FORMULARIO MOVIMIENTOS PRESUPUESTARIOS POR BANCO
//**********************************************************************************************************************************
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmMovPresu = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 752,
		height: 380,
		title: "<H1 align='center'>Movimientos Presupuestarios por Banco</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
		items: [
				frmBancos,
				frmIntervaloCuentas,
				frmIntervaloFechas,
				frmOrden,
				]			   	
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
	function CatalogoCtasPresupuestarias(idBoton)
	{
		var reCtasPres = Ext.data.Record.create([
							{name: 'spg_cuenta'},
							{name: 'denominacion'},
							{name: 'estcla'},
							{name: 'status'}
					//		{name: 'color'}
					]);
		
		var dsCtasPres = new Ext.data.Store({
						reader: new Ext.data.JsonReader({
						root: 'raiz',             
						id: "id"},reCtasPres)
					});
							
		var cmCtasPres = new Ext.grid.ColumnModel([
							{header: "<H1 align='center'>C&#243;digo</H1>", align: 'center', width: 50, sortable: true,   dataIndex: 'spg_cuenta'},
							{header: "<H1 align='center'>Denominaci&#243;n</H1>", align: 'center', width: 80, sortable: true, dataIndex: 'denominacion'},
							{header: "<H1 align='center'>Tipo</H1>", align: 'center', width: 30, sortable: true, dataIndex: 'estcla'},
					]);
		//fin creando datastore y columnmodel para el catalogo de cuentas presupuestarias
	
		 gridBuscarCtasPres = new Ext.grid.GridPanel({
				width:555,
				height:220,
				frame:true,
				style: 'position:absolute;left:15px;top:120px',
				autoScroll:true,
				border:true,
				ds: dsCtasPres,
				cm: cmCtasPres,
				sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
				stripeRows: true,
				viewConfig: {forceFit:true}
		});
		 
		gridBuscarCtasPres.getView().getRowClass = function(record, index)
		{
			if(record.data.status!='S')
			{
				return 'celda-azul';
			}
			else
			{
				return 'celda_blanca';
			}
		}
		
		if (idBoton == 'btnBuscarDesde')
		{
			gridBuscarCtasPres.on({
			'rowdblclick': {
				fn: function(grid, numFila, evento)
				{
					var registro = grid.getStore().getAt(numFila);
					if (registro.get('status') != 'S')
					{
						Ext.getCmp('cat_ctades').setValue(registro.get('spg_cuenta'));
						Ext.getCmp('codctapre').setValue(registro.get('spg_cuenta'));
						Ext.getCmp('denctapres').setValue(registro.get('denominacion'));
						gridBuscarCtasPres.destroy();
						ventanaCatalogoCtasPres.destroy();
					}
					else
					{
						Ext.MessageBox.show({
							title:'Mensaje',
							msg:'Debe seleccionar un registro disponible a procesar',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO,
							fn: function ()
							{	
								Ext.getCmp('cat_ctades').setValue('');
							//	ventanaCatalogoCtasPres.destroy();
							}
							});
					}
				}}
			});
		}
		else
		{
			gridBuscarCtasPres.on({
			'rowdblclick': {
				fn: function(grid, numFila, evento)
				{
					var registro = grid.getStore().getAt(numFila);
					if (registro.get('status') != 'S')
					{
						Ext.getCmp('cat_ctahas').setValue(registro.get('spg_cuenta'));
						Ext.getCmp('codctapre').setValue(registro.get('spg_cuenta'));
						Ext.getCmp('denctapres').setValue(registro.get('denominacion'));
						gridBuscarCtasPres.destroy();
						ventanaCatalogoCtasPres.destroy();
					}
					else
					{
						Ext.MessageBox.show({
							title:'Mensaje',
							msg:'Debe seleccionar un registro disponible a procesar',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO,
							fn: function ()
							{	
								Ext.getCmp('cat_ctahas').setValue('');
							//	ventanaCatalogoCtasPres.destroy();
							}
							});
					}
				}}
			});
		}
	//----------------------------------------------------------------------------------------------------------------------------------
		//Creacion del formulario del catalogo de proveedores
		var frmBuscarCtasPres = new Ext.FormPanel({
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
					height:83,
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
											fieldLabel:'C&#243;digo',
											name:'codigoprov',
											id:'codctapre',		//ID INCORRECTO									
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
											fieldLabel:'Denominaci&#243;n',
											name:'denominacion',
											id:'denctapres',		//ID INCORRECTO									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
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
											id: 'btnBuscarCtaPres',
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
														'operacion' : 'buscar_ctaspresu',
														'cuenta' : Ext.getCmp('codctapre').getValue(),
														'denominacion' :Ext.getCmp('denctapres').getValue()
												}
												//alert("PASO");	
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
														var objetoCtasPres = eval('(' + datos + ')');
														if(objetoCtasPres!='')
														{
															gridBuscarCtasPres.store.loadData(objetoCtasPres);
														}
													}	
												});
											}
										}]
									}]
							}]
					},gridBuscarCtasPres,
					{
					layout:"column",
					defaults:{border: false},
					style:'position:absolute;left:405px;top:350px', 
					border:false,
					items:[{
							buttons: [{
									text:'Aceptar',  
									handler: function(){
										var registro2 = gridBuscarCtasPres.getSelectionModel().getSelected();
										if ((registro2 != undefined) && (registro2.get('status') != 'S'))
										{
											if (idBoton == 'btnBuscarDesde')
											{
												Ext.getCmp('cat_ctades').setValue(registro2.get('spg_cuenta'));
												gridBuscarCtasPres.destroy();
												ventanaCatalogoCtasPres.destroy();
											}
											else
											{
												Ext.getCmp('cat_ctahas').setValue(registro2.get('spg_cuenta'));
												gridBuscarCtasPres.destroy();
												ventanaCatalogoCtasPres.destroy();	        		
											}
										}
										else
										{
											Ext.MessageBox.show({
												title:'Mensaje',
												msg:'Debe seleccionar un registro disponible a procesar',
												buttons: Ext.Msg.OK,
												icon: Ext.MessageBox.INFO,
												fn: function ()
												{	
												Ext.getCmp('cat_ctades').setValue('');
												Ext.getCmp('cat_ctahas').setValue('');
												//	ventanaCatalogoCtasPres.destroy();
												}
											});
										}
									}
								},												
								{
									text:'Salir',
									handler:function(){
									ventanaCatalogoCtasPres.close();
								}
								}]
							}]
					}]  
		});
	//----------------------------------------------------------------------------------------------------------------------------------	
		
		var ventanaCatalogoCtasPres = new Ext.Window({
				title: "<H1 align='center'>Cat&#225;logo de Cuentas Presupuestaria</H1>",
				width:614,
				height:438,
				modal: true,
				closable:false,
				plain: false,
				frame:true,
				items:[frmBuscarCtasPres]
		
		});
		
		ventanaCatalogoCtasPres.show();
	}
//FIN DEL FORMULARIO CATALOGO CUENTAS PRESUPUESTARIAS//
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
function irImprimir()
{	
	var codban = Ext.getCmp('codban').getValue();
	var cuenta = Ext.getCmp('ctaban').getValue();
	var cuentades = Ext.getCmp('cat_ctades').getValue();
	var cuentahas = Ext.getCmp('cat_ctahas').getValue();
	
	if(codban =='' || cuenta=='' || cuentades=='' || cuentahas==''){
		Ext.Msg.show({
			title:'Mensaje',
			msg: 'Por Favor Seleccionar todos los parametros de busqueda',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.ERROR
	}); 	
	}
	else{
	var fecdes2 = Ext.getCmp('fecdes').getValue();
	var fechas2 = Ext.getCmp('fechas').getValue();
	fecdes2 = fecdes2.format(Date.patterns.fechacorta);
	fechas2 = fechas2.format(Date.patterns.fechacorta);
		
	var JSONObject = {
			'codban'     : codban,
			'nomban'	 : Ext.getCmp('nomban').getValue(),	
		    'ctaban'     : cuenta,
			'dencta'	 : Ext.getCmp('dencta').getValue(),
			'cat_ctades' : cuentades,
			'cat_ctahas' : cuentahas,
		    'fecdes'     : fecdes2,
		    'fechas'     : fechas2,
		    'fecha'      : Ext.getCmp('fecha').getValue(),
		    'documento'  : Ext.getCmp('documento').getValue(),
		    'procede' 	 : Ext.getCmp('procede').getValue(),
		    'beneficiario' : Ext.getCmp('beneficiario').getValue()
	}
	var ObjSon = JSON.stringify(JSONObject);	 
	window.open("reportes/sigesp_scb_rpp_spg_x_banco.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
}
}
