///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 16-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de relacion selectiva de cheques / carta orden
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmRelacionSel = null;  //instancia del formulario de relacion selectiva de cheques / carta orden
var Actualizar = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_selectivos_cheques_co.php'; //ruta del controlador
var fechaPrimera = obtenerPrimerDiaMes();

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 	INICIO DEL FORMULARIO RELACION SELECTIVA DE CHEQUES / CARTA ORDEN
//**********************************************************************************************************************************
//**********************************************************************************************************************************
	var opcimp = [ 
				 [ 'PDF', 'P' ], 
	             [ 'EXCEL', 'E' ] 
				 ];
	
	var stOpcimp = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : opcimp
	}); //Fin de store para el tipo de impresion
	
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
							posicion:'position:absolute;left:10px;top:40px',
							tittxt:'Banco',
							idtxt:'codban',
							campovalue:'codban',
							anchoetiquetatext:105,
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
							posicion:'position:absolute;left:10px;top:70px',
							tittxt:'Cuenta Bancaria',
							idtxt:'ctaban',
							campovalue:'ctaban',
							anchoetiquetatext:105,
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
	var reDocumentos = Ext.data.Record.create([
						{name: 'numdoc'}, 
						{name: 'codope'},
						{name: 'nomproben'},
						{name: 'fecmov'},
						{name: 'monto'},
						{name: 'codconmov'},
						{name: 'estmov'}
						]);

	var dsDocumentos =  new Ext.data.Store({
						reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDocumentos)
					});
    						
	var cmDocumentos = new Ext.grid.ColumnModel([
						new Ext.grid.CheckboxSelectionModel(),
						{header: "<CENTER>Documento</CENTER>", align: 'center', width: 35, sortable: true, dataIndex: 'numdoc'},
						{header: "<CENTER>Operaci&#243;n</CENTER>", align: 'center', width: 30, sortable: true, dataIndex: 'codope'},
						{header: "<CENTER>Beneficiario</CENTER>", align: 'center', width: 80, sortable: true, dataIndex: 'nomproben'},
						{header: "<CENTER>Fecha</CENTER>", align: 'center', width: 30, sortable: true, dataIndex: 'fecmov'},
						{header: "<CENTER>Monto</CENTER>", align: 'center', width: 30, sortable: true, dataIndex: 'monto'}
					]);

	//creando datastore y columnmodel para la grid de solicitudes a programar
	 gridDocumentos = new Ext.grid.EditorGridPanel({
	 		width:720,
	 		height:250,
			frame:true,
			title:"<H1 align='center'>Listado de Documentos</H1>",
			style: 'position:absolute;left:10px;top:210px',
			autoScroll:true,
     		border:true,
     		ds: dsDocumentos,
       		cm: cmDocumentos,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------	 
//**********************************************************************************************************************************
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmRelacionSel = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 770,
		height: 480,
		title: "<H1 align='center'>Relaci&#243;n Selectiva de Cheques / Carta Orden</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
		items: [{
				xtype:"fieldset", 
		    	style: 'position:absolute;left:10px;top:10px',
		    	border:true,
		    	width: 720,
		    	cls :'fondo',
		    	height: 185,
				items: [{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:20px;top:20px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 105,
								items: [{
										xtype: 'combo',
										fieldLabel: 'Tipo de Impresi&#243;n',
										labelSeparator :'',
										id: 'tipoimp',
										store : stOpcimp,
										editable : false,
										displayField : 'col',
										valueField : 'tipo',
										typeAhead : true,
										triggerAction : 'all',
										mode : 'local',
										emptyText:'PDF',
										listWidth:150,
										width:150,
										changeCheck: function()
										{
											var textvalor = this.getValue();
											dsSolCot.filter('tiposolcot',textvalor,true);
											if(String(textvalor) !== String(this.startValue))
											{
												this.fireEvent('change', this, textvalor, this.startValue);
											} 
										}, 
										initEvents: function()
										{
											AgregarKeyPress(this);
										}
									}]
							}]
						},
						cmbbanco.fieldsetCatalogo,
						cmbctabanco.fieldsetCatalogo,
						{
						style:'position:absolute;left:20px;top:110px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:105,
								items: [{
										 xtype:"datefield",
										 labelSeparator:'',
										 fieldLabel:'Desde',
										 name:'fechades',
										 id:'fecdes',
										 value: fechaPrimera,
										 width:150,
										 binding :true,
										 hiddenvalue:'',
										 defaultvalue:'1900-01-01',
										 allowBlank:true,
										 autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
									}]
							}]
						},
						{
						style:'position:absolute;left:470px;top:110px',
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
						style:'position:absolute;left:623px;top:145px',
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
											if(Ext.getCmp('ctaban').getValue()=='')  
											{
											  Ext.Msg.show({
											  title:'Mensaje',
											  msg:'Debe establecer el Código del Banco y Número de Cuenta Bancaria para realizar la Búsqueda',
											  buttons: Ext.Msg.OK,
											  icon: Ext.MessageBox.INFO
											  });
											}
											else{
												obtenerMensaje('procesar','','Buscando Datos');
												codban2 = Ext.getCmp('codban').getValue();
												ctaban2 = Ext.getCmp('ctaban').getValue();
												var fecdes2 = Ext.getCmp('fecdes').getValue();
												var fechas2 = Ext.getCmp('fechas').getValue();
												
												fecdes2= fecdes2.format(Date.patterns.fechacorta);
												fechas2= fechas2.format(Date.patterns.fechacorta);
												compara=ue_comparar_intervalo(fecdes2, fechas2);
												
												if (compara)
												{
													var JSONObject = {
														'operacion' : 	'buscar_datos','codban':codban2,'ctaban':ctaban2,
																		'fecdes':fecdes2,'fechas':fechas2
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
															var objetoDatosGrid = eval('(' + datos + ')');
															if(objetoDatosGrid!='')
															{
																gridDocumentos.store.loadData(objetoDatosGrid);
															}
														}	
													});
												}
												else{
													  Ext.Msg.show({
													  title:'Mensaje',
													  msg:'Fecha Desde debe ser menor que Fecha Hasta',
													  buttons: Ext.Msg.OK,
													  icon: Ext.MessageBox.INFO
													  });
													}
												}	
											}
										}]
								}]
						}]
	 		},gridDocumentos]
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
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
function irImprimir()
{
	var cadjson = '';
	var chkmarc=0;
	codban2 = Ext.getCmp('codban').getValue();
	nomban2 = Ext.getCmp('nomban').getValue();
	ctaban2 = Ext.getCmp('ctaban').getValue();
	var fecdes2 = Ext.getCmp('fecdes').getValue();
	var fechas2 = Ext.getCmp('fechas').getValue();
	
	fecdes2= fecdes2.format(Date.patterns.fechacorta);
	fechas2= fechas2.format(Date.patterns.fechacorta);
	compara=ue_comparar_intervalo(fecdes2, fechas2);
	
	var arrDocumentos = gridDocumentos.getSelectionModel().getSelections(); 
	var total = arrDocumentos.length;
	
	if(total > 0)
	{
		for (i=0; i < total; i++)
		{
			chkmarc=1;
			if(i==0)
			{
				cadjson = arrDocumentos[i].get('numdoc');
			}
			else
			{
				cadjson +=">>"+arrDocumentos[i].get('numdoc');
			}
		}
	}
			
	if((codban2 == '') || (ctaban2 == '') || (nomban2 == ''))
	{
		Ext.Msg.show({
					  title:'Mensaje',
					  msg:'Debe establecer el Código del Banco y Número de Cuenta Bancaria para realizar la Búsqueda',
					  buttons: Ext.Msg.OK,
					  icon: Ext.MessageBox.INFO
					  });
	}
	else
	{
		var JSONObject = 
		{
		  'arregloDocumentos' : cadjson,
		  'codban' : codban2,
		  'nomban' : nomban2,
		  'ctaban' : ctaban2,
		  'fecdes' : fecdes2,
		  'fechas' : fechas2,
		  'chked'  : chkmarc
		}
		var ObjSon = JSON.stringify(JSONObject);
		if(Ext.getCmp('tipoimp').getValue() == 'E')
		{
			window.open("reportes/sigesp_scb_rpp_cheques_co_excel.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
		}
		else{
			window.open("reportes/sigesp_scb_rpp_cheques_co_pdf.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
		}
	}
}
