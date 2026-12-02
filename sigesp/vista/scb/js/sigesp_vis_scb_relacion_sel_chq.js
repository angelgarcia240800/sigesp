///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 17-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la relacion selectiva de cheques
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmRelacionSelChq = null;  //instancia del formulario de relacion selectiva de cheques
var Actualizar = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_relacion_sel_chq.php'; //ruta del controlador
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
		tittxt:'Cuenta Bancaria',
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
	//creacion del formulario de datos bancos
	var frmBancos = new Ext.form.FieldSet({ 
		title:"Bancos",
		style: 'position:absolute;left:10px;top:5px',
		border:true,
		width: 720,
		cls :'fondo',
		height: 95,
		items: [
				cmbbanco.fieldsetCatalogo,
				cmbctabanco.fieldsetCatalogo,
				]
	});
//----------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO INTERVALO FECHAS
//**********************************************************************************************************************************
	//creando store para el filtrar
	var tipo_reporte = 	[
						['Listado de Relación de Cheques','01'],
						['Cheque Vouchers','02']
						]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var sttipo_reporte = new Ext.data.SimpleStore({
		fields : ['etiqueta','valor'],
		data : tipo_reporte
	});
	//fin creando store para el combo filtrar

	//creando objeto combo filtrar
	var cmbtipo_reporte = new Ext.form.ComboBox({
		store : sttipo_reporte,
		fieldLabel : 'Tipo de Reporte',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'tiprep',
		width : 200,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//creacion del formulario de datos de intervalo de fechas
	var frmIntervaloFechas = new Ext.form.FieldSet({
   		title:'Intervalo de Fechas',
		style: 'position:absolute;left:10px;top:110px',
		border:true,
		width: 720,
		cls :'fondo',
		height: 130,
		items: [{
				style:'position:absolute;left:75px;top:15px',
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
				style:'position:absolute;left:450px;top:15px',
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
				},
				{
				style:'position:absolute;left:25px;top:45px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						labelWidth:100,
						items: [cmbtipo_reporte]
					}]
				},
				{
				style:'position:absolute;left:450px;top:45px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						labelWidth:215,
						items: [{
								xtype:"checkbox",
								fieldLabel:'Generar TXT (Preindicaci&#243;n Provincial)',
								labelSeparator:'',
								id: 'generar',
								inputValue:1,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'0',
								allowBlank:false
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
						items: [{
								 xtype:"button",
								 text:'Cargar Movimientos',
								 id:'btnaceptar',
								 iconCls:'bmenuaceptar',
								 handler: function(){
									  if(Ext.getCmp('ctaban').getValue()=='')
									  {
										  Ext.Msg.show({
														title:'Mensaje',
														msg:'Seleccione los parámetros de búsqueda',
														buttons: Ext.Msg.OK,
														icon: Ext.MessageBox.INFO
														});
									  }
									  else
									  {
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
																	gridBancos.store.loadData(objetoDatosGrid);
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
								}
								}]
						}]
				}]
	});			
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 		INICIO DEL FORMULARIO RELACION SELECTIVA DE CHEQUES
//**********************************************************************************************************************************
	//creando datastore y columnmodel para la grid de bancos
	var reBancos = Ext.data.Record.create([
		{name: 'numdoc'},
		{name: 'conmov'},
		{name: 'nomproben'},
		{name: 'fecmov'},
		{name: 'monto'}
	]);
	
	var dsBancos =  new Ext.data.Store({
	reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBancos )
	});
						
	var cmBancos = new Ext.grid.ColumnModel([
		new Ext.grid.CheckboxSelectionModel(),
		{header: "<CENTER>Documento</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'numdoc'},
		{header: "<CENTER>Concepto</CENTER>", align: 'center', width: 60, sortable: true, dataIndex: 'conmov'},
		{header: "<CENTER>Proveedor / Beneficiario</CENTER>", align: 'center', width: 60, sortable: true, dataIndex: 'nomproben'},
		{header: "<CENTER>Fecha</CENTER>", align: 'center', width: 30, sortable: true, dataIndex: 'fecmov'},
		{header: "<CENTER>Monto</CENTER>", align: 'center', width: 30, sortable: true, dataIndex: 'monto'}
	]);
								
	//creando grid para los detalles de bancos
	gridBancos = new Ext.grid.EditorGridPanel({
		width:720,
		height:210,
		frame:true,
		title:"<H1 align='center'>Bancos</H1>",
		style: 'position:absolute;left:10px;top:255px',
		autoScroll:true,
		border:true,
		ds: dsBancos,
		cm: cmBancos,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
		stripeRows: true,
		viewConfig: {forceFit:true}
	});
//-----------------------------------------------------------------------------------------------------------------------------------																						
//Creacion del formulario pagos
	var Xpos = ((screen.width/2)-(380));
	frmRelacionSelChq = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 750,
		height: 520,
		title: "<H1 align='center'>Relaci&#243;n Selectiva de Cheques</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
		items: [
				frmBancos,
				frmIntervaloFechas,
				gridBancos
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
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
function irImprimir()
{
	var caddoc = '';
	var cadfec = '';
	var cadope = '';
	codban2 = Ext.getCmp('codban').getValue();
	nomban2 = Ext.getCmp('nomban').getValue();
	ctaban2 = Ext.getCmp('ctaban').getValue();
	dencta2 = Ext.getCmp('dencta').getValue();
	tiprep2 = Ext.getCmp('tiprep').getValue();
	
	var fecdes2 = Ext.getCmp('fecdes').getValue();
	var fechas2 = Ext.getCmp('fechas').getValue();
	
	fecdes2= fecdes2.format(Date.patterns.fechacorta);
	fechas2= fechas2.format(Date.patterns.fechacorta);
	compara=ue_comparar_intervalo(fecdes2, fechas2);
	
	var arrChequeVoucher = gridBancos.getSelectionModel().getSelections(); 
	var total = arrChequeVoucher.length;
	
	if (tiprep2 == '')
	{
		Ext.Msg.show({
					  title:'Mensaje',
					  msg:'Debe establecer el Tipo de Reporte',
					  buttons: Ext.Msg.OK,
					  icon: Ext.MessageBox.INFO
					  });
	}
	else if (tiprep2 == '01')
	{
		if(total > 0)
		{
			for (i=0; i < total; i++)
			{
				codope = 'CH';
				if(i==0)
				{
					caddoc = arrChequeVoucher[i].get('numdoc');
					cadfec = arrChequeVoucher[i].get('fecmov');
					cadope = codope;
				}
				else
				{
					caddoc +=","+arrChequeVoucher[i].get('numdoc');
					cadfec +="-"+arrChequeVoucher[i].get('fecmov');
					cadope +="-"+codope; 
				}
			}
			var JSONObject = 
			{
			  'codban' : codban2,
			  'nomban' : nomban2,
			  'ctaban' : ctaban2,
			  'dencta' : dencta2,			  
			  'fecdes' : fecdes2,
			  'fechas' : fechas2,
			  'arregloDocumentos' : caddoc,
			  'arregloFechas' : cadfec,
			  'arregloOperaciones' : cadope
			}
			var ObjSon = JSON.stringify(JSONObject);
			window.open("reportes/sigesp_scb_rpp_relacion_chq.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
		}
		else
		{
			Ext.Msg.show({
						  title:'Mensaje',
						  msg:'Debe seleccionar al menos un documento',
						  buttons: Ext.Msg.OK,
						  icon: Ext.MessageBox.INFO
						  });
		}
	}
	else if (tiprep2 == '02')
	{
		if(total > 0)
		{
			for (i=0; i < total; i++)
			{
				codope = 'CH';
				if(i==0)
				{
					caddoc = arrChequeVoucher[i].get('numdoc');
					cadfec = arrChequeVoucher[i].get('fecmov');
					cadope = codope;
				}
				else
				{
					caddoc +=","+arrChequeVoucher[i].get('numdoc');
					cadfec +="-"+arrChequeVoucher[i].get('fecmov');
					cadope +="-"+codope; 
				}
			}
			var JSONObject = 
			{
			  'codban' : codban2,
			  'nomban' : nomban2,
			  'ctaban' : ctaban2,
			  'dencta' : dencta2,			  
			  'fecdes' : fecdes2,
			  'fechas' : fechas2,
			  'arregloDocumentos' : caddoc,
			  'arregloFechas' : cadfec,
			  'arregloOperaciones' : cadope,
			  'tipimp' : 'lote'
			}
			var ObjSon = JSON.stringify(JSONObject);
			window.open("reportes/sigesp_scb_rpp_voucher_pdf.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
		}
		else
		{
			Ext.Msg.show({
			  title:'Mensaje',
			  msg:'Debe seleccionar al menos un documento',
			  buttons: Ext.Msg.OK,
			  icon: Ext.MessageBox.INFO
			  });
		}
	}
}
function irDescargar()
{
}
