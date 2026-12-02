///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 16-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de documentos en transito
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmEnTransito = null;  //instancia del formulario de documentos en transito
var Actualizar = null;
barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 			INICIO DEL FORMULARIO DOCUMENTOS EN TRANSITO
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
		posicion:'position:absolute;left:15px;top:0px',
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
		posicion:'position:absolute;left:15px;top:30px',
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
	var year = new Date().format('Y');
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
		fieldLabel : 'Mes/Año',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'fecha',
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local',
		listeners: {
			'select': function(){
				if(this.getValue()=='01')
				{	
					Ext.getCmp('fecper').setValue('01'+"/"+year);
				}
				if(this.getValue()=='02')
				{	
					Ext.getCmp('fecper').setValue('02'+"/"+year);
				}
				if(this.getValue()=='03')
				{	
					Ext.getCmp('fecper').setValue('03'+"/"+year);
				}
				if(this.getValue()=='04')
				{	
					Ext.getCmp('fecper').setValue('04'+"/"+year);
				}
				if(this.getValue()=='05')
				{	
					Ext.getCmp('fecper').setValue('05'+"/"+year);
				}
				if(this.getValue()=='06')
				{	
					Ext.getCmp('fecper').setValue('06'+"/"+year);
				}
				if(this.getValue()=='07')
				{	
					Ext.getCmp('fecper').setValue('07'+"/"+year);
				}
				if(this.getValue()=='08')
				{	
					Ext.getCmp('fecper').setValue('08'+"/"+year);
				}
				if(this.getValue()=='09')
				{	
					Ext.getCmp('fecper').setValue('09'+"/"+year);
				}
				if(this.getValue()=='10')
				{	
					Ext.getCmp('fecper').setValue('10'+"/"+year);
				}
				if(this.getValue()=='11')
				{	
					Ext.getCmp('fecper').setValue('11'+"/"+year);
				}
				if(this.getValue()=='12')
				{	
					Ext.getCmp('fecper').setValue('12'+"/"+year);
				}
			}
		}
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//creando store para el estatus
	var ordenar = [
				  ['Documento','D'],
				  ['Fecha','F'], 
                  ['Operación','O']
                  ]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stordenar = new Ext.data.SimpleStore({
		fields : ['etiqueta','valor'],
		data : ordenar
	});
	//fin creando store para el combo estatus

	//creando objeto combo estatus
	var cmbordenar = new Ext.form.ComboBox({
		store : stordenar,
		fieldLabel : 'Ordenar',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'codord', 
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmEnTransito = new Ext.FormPanel({
	applyTo: 'formulario',
	width: 750,
	height: 180,
	title: "<H1 align='center'>Documentos en Tr&#225;nsito</H1>",
	frame: true,
	style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
	items: [{
			xtype:"fieldset", 
	    	style: 'position:absolute;left:10px;top:5px',
	    	border:true,
	    	width: 720,
	    	cls :'fondo',
	    	height: 135,
			items: [
					cmbbanco.fieldsetCatalogo,
					cmbctabanco.fieldsetCatalogo,
					{				
					style:'position:absolute;left:25px;top:70px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'Per&#237;odo',
									name:'periodo',
									id:'fecper',
									width:150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									readOnly:true
									}]
								}]
					},
					{
					style:'position:absolute;left:330px;top:70px',
					layout:"column",
					border:false,
					items: [{
								layout:"form",
								border:false,
								labelWidth:50,
								items: [cmbfecha]
							}]
					},
					{				
					style:'position:absolute;left:530px;top:70px',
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
									id:'fecano',
									value: new Date().format('Y'),
									width:150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									readOnly:true
								}]
						}]
					},
					{
					style:'position:absolute;left:25px;top:100px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [cmbordenar]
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
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
function irImprimir()
{
	var JSONObject = {
			'codban'     : Ext.getCmp('codban').getValue(),
			'nomban'	 : Ext.getCmp('nomban').getValue(),	
		    'ctaban'     : Ext.getCmp('ctaban').getValue(),
			'dencta'	 : Ext.getCmp('dencta').getValue(),
			'fecper'     : Ext.getCmp('fecper').getValue(),
            'codord'	 : Ext.getCmp('codord').getValue()	
	}
	var ObjSon = JSON.stringify(JSONObject);	 
	window.open("reportes/sigesp_scb_rpp_list_doc_transito.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
}
