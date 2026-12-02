///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 18-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista listado cheques caducados
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmChequesCaducados = null;  //instancia del formulario de listado cheques caducados
var Actualizar = null;

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                     	INICIO DEL FORMULARIO INTERVALO EMISION CHEQUES
//**********************************************************************************************************************************
	//creando store para la tipo fecha
	var desde = [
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
	
	var stdesde = new Ext.data.SimpleStore({
	//fin creando store para el combo fecha
		fields : ['etiqueta','valor'],
		data : desde
	});

	//creando objeto combo fecha
	var cmbdesde = new Ext.form.ComboBox({
		store : stdesde,
		fieldLabel : 'Desde',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'mesdes',
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//creando store para la tipo fecha
	var hasta = [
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
	
	var sthasta = new Ext.data.SimpleStore({
	//fin creando store para el combo fecha
		fields : ['etiqueta','valor'],
		data : hasta
	});

	//creando objeto combo fecha
	var cmbhasta= new Ext.form.ComboBox({
		store : sthasta,
		fieldLabel : 'Hasta',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'meshas',
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//creacion del formulario de datos de proveedor / beneficiario
	var frmIntervaloEmisChq = new Ext.form.FieldSet({ 
			title:"Intervalo de Emisi&#243;n de Cheques",
			style: 'position:absolute;left:10px;top:105px',
			border:true,
			width: 715,
			cls :'fondo',
			height: 65,
			items: [{
					style:'position:absolute;left:35px;top:15px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:50,
							items: [cmbdesde]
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
							items: [cmbhasta]
						}]
					}]
	});
//----------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 			INICIO DEL FORMULARIO FECHA TOPE CADUCIDAD
//**********************************************************************************************************************************
	//creacion del formulario de datos de intervalo de fechas
	var frmFechaTope = new Ext.form.FieldSet({
		title:"Fecha Tope de Caducidad",
		style: 'position:absolute;left:10px;top:185px',
		border:true,
		width: 715,
		cls :'fondo',
		height: 65,
		items: [{
				style:'position:absolute;left:40px;top:15px',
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
//                                 	INICIO DEL FORMULARIO LISTADOS CHEQUES CADUCADOS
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
//Creacion del formulario pagos
	var Xpos = ((screen.width/2)-(380));
	frmChequesCaducados = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 750,
		height: 300,
		title: "<H1 align='center'>Cheques Caducados</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
		items: [{
				xtype:"fieldset", 
	   			style: 'position:absolute;left:10px;top:10px',
	   			border:true,
	   			width: 715,
	   			cls :'fondo',
	   			height: 82,
	   			items: [
	   			        cmbbanco.fieldsetCatalogo,
	   			        cmbctabanco.fieldsetCatalogo,
	   			        ]	
			},frmIntervaloEmisChq,frmFechaTope]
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
	var fechas2 = Ext.getCmp('fechas').getValue();
	fechas2 = fechas2.format(Date.patterns.fechacorta);
		
	var JSONObject = {
			'codban'     : Ext.getCmp('codban').getValue(),
			'nomban'	 : Ext.getCmp('nomban').getValue(),	
		    'ctaban'     : Ext.getCmp('ctaban').getValue(),
			'dencta'	 : Ext.getCmp('dencta').getValue(),
			'mesdes'	 : Ext.getCmp('mesdes').getValue(),
			'meshas'	 : Ext.getCmp('meshas').getValue(),
		    'fechas'     : fechas2
	}
	
	var ObjSon = JSON.stringify(JSONObject);	 
	window.open("reportes/sigesp_scb_rpp_chq_caducados.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
}