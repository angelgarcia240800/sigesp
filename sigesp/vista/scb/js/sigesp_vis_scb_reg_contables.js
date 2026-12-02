///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 17-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la registros contables
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmRegistrosContables = null;  //instancia del formulario de registros contables
var Actualizar = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_reg_contables.php'; //ruta del controlador
var fechaPrimera = obtenerPrimerDiaMes();

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO INTERVALO FECHAS
//**********************************************************************************************************************************
	//creacion del formulario de datos de intervalo de fechas
	var frmIntervaloFechas = new Ext.form.FieldSet({
	    	title:'Intervalo de Fechas',
			style: 'position:absolute;left:10px;top:135px',
			border:true,
			width: 720,
			cls :'fondo',
			height: 65,
			items: [{
					style:'position:absolute;left:25px;top:10px',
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
					style:'position:absolute;left:460px;top:10px',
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
					}]
	});			
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO OPERACIONES
//**********************************************************************************************************************************
	//creacion del formulario de datos de operaciones
	var frmOperaciones = new Ext.form.FieldSet({
	    	title:'Operaciones',
			style: 'position:absolute;left:10px;top:210px',
			border:true,
			width: 720,
			cls :'fondo',
			height: 60,
			items: [{
					style:'position:absolute;left:-80px;top:10px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:150,
							items:[{
									xtype:"radiogroup",
									labelSeparator:'',
									columns: [80, 130, 130, 100, 80, 80],
									id:'codope',		
									binding:true,
									items: [{
											boxLabel: "Todas", 
											name: "rbstipopb", 
											inputValue: 'T',
											checked:true
											},
											{
											boxLabel: "Nota D&#233;bito", 
											name: "rbstipopb", 
											inputValue: 'ND'
											},
											{
											boxLabel: "Nota Cr&#233;dito", 
											name: "rbstipopb", 
											inputValue: 'NC'
											},
											{
											boxLabel: "Dep&#243;sito", 
											name: "rbstipopb", 
											inputValue: 'DP'
											},
											{
											boxLabel: "Retiro", 
											name: "rbstipopb", 
											inputValue: 'RE'
											},
											{
											boxLabel: "Cheque", 
											name: "rbstipopb", 
											inputValue: 'CH'
											}]
									}]
							}]
					}]
	});			
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO LISTADO DE PAGOS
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
		posicion:'position:absolute;left:15px;top:10px',
		tittxt:'Banco',
		idtxt:'codban',
		campovalue:'codban',
		anchoetiquetatext:110,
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
		posicion:'position:absolute;left:15px;top:40px',
		tittxt:'Cuenta Bancaria',
		idtxt:'ctaban',
		campovalue:'ctaban',
		anchoetiquetatext:110,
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
		msjValidarMostrar: 'Debe seleccionar el Banco asociado a la Cuenta',
		onAceptar:true,
		fnOnAceptar:buscarTipoCuenta
});
	//fin componente para el campo cuentas de bancos 
//----------------------------------------------------------------------------------------------------------------------------------	  
	//creando store para el filtrar
	var filtrar = 	[
					['Documento','DO'],
					['Operación','OP'],
					['Fecha','FE'],
					['Beneficiario','BE'],
					['Monto','MO'],
					['Banco','BA']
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
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
//Creacion del formulario pagos
	var Xpos = ((screen.width/2)-(380));
	frmRegistrosContables = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 770,
		height: 400,
		title: "<H1 align='center'>Listado de Registros Contables</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
		items: [{
				xtype:"fieldset", 
				style: 'position:absolute;left:10px;top:10px',
				border:true,
				width: 720,
				cls :'fondo',
				height: 115,
				items: [cmbbanco.fieldsetCatalogo,
						cmbctabanco.fieldsetCatalogo,
						{
						style:'position:absolute;left:25px;top:80px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:110,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Tipo de Cuenta',
										name:'tipcta',
										id:'tipcta',
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										disabled:true,
										//listeners:
									}]
								}]
						}]
	 			},frmIntervaloFechas,frmOperaciones,
	 			{
		 		xtype:"fieldset", 
				style: 'position:absolute;left:10px;top:285px',
				border:true,
				width: 720,
				cls :'fondo',
				height: 60,
				items: [{
						style:'position:absolute;left:25px;top:20px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:70,
								items: [cmbfiltrar]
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
	function validarCatalogoBanco(){
		var unidadOk = true;
		if(Ext.getCmp('codban').getValue()==''){
			unidadOk = false;
		}
		
		return unidadOk;
	}
//----------------------------------------------------------------------------------------------------------------------------------
	function buscarTipoCuenta()
	{
		var codigoban = Ext.getCmp('codban').getValue();
		var codigoctaban = Ext.getCmp('ctaban').getValue();
		var myJSONObject = {
					"operacion":"buscar_tipocuenta",
					"codban":codigoban,
					"ctaban":codigoctaban 
				};
					
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: ruta,
			params: parametros,
			method: 'POST',
			success: function ( result, request )
			{ 
				var cuenta = result.responseText;
				if (cuenta != "")
				{
					Ext.getCmp('tipcta').setValue(cuenta);
				}
				else
				{
					//Ext.getCmp('tipcta').setValue('---');
				}
			},
			failure: function ( result, request)
			{ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}
		});	
	}
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
function irImprimir()
{	 	
	var fecdes2 = Ext.getCmp('fecdes').getValue();
	var fechas2 = Ext.getCmp('fechas').getValue();
	fecdes2 = fecdes2.format(Date.patterns.fechacorta);
	fechas2 = fechas2.format(Date.patterns.fechacorta);
	
	if(Ext.getCmp('codope').items.items[0].checked)
	{
		codope2 = 'T';
	}
	else if(Ext.getCmp('codope').items.items[1].checked)
	{
		codope2 = 'ND';
	}
	else if(Ext.getCmp('codope').items.items[2].checked)
	{
		codope2 = 'NC';
	}
	else if(Ext.getCmp('codope').items.items[3].checked)
	{
		codope2 = 'DP';
	}
	else if(Ext.getCmp('codope').items.items[4].checked)
	{
		codope2 = 'RE';
	}
	else if(Ext.getCmp('codope').items.items[5].checked)
	{
		codope2 = 'CH';
	}
	
	
	var JSONObject = {
			'codban'     : Ext.getCmp('codban').getValue(),
		    'ctaban'     : Ext.getCmp('ctaban').getValue(),
		    'fecdes'     : fecdes2,
		    'fechas'     : fechas2,
			'codope'     : codope2,
            'codfil'	 : Ext.getCmp('codfil').getValue()	
	}
	var ObjSon = JSON.stringify(JSONObject);	 
	window.open("reportes/sigesp_scb_rpp_reg_contables_pdf.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");

	
}


