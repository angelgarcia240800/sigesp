var formCuentaIntegrada = null;
setSistemaVentana('SFP', 'sigesp_spe_integraciongeneral.php');
Ext.onReady(function(){
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//creando datastore y columnmodel para el catalogo de cuenta presupuestaria origen
	var reCuentaPresupuestaria = Ext.data.Record.create([
						{name: 'codigo'},
						{name: 'denominacion'}
				]);
	
	var dsCuentaPresupuestaria =  new Ext.data.Store({
					reader: new Ext.data.JsonReader({
							root: 'raiz',             
							id: "id"   
							},reCuentaPresupuestaria)
	  			});
						
	var cmCuentaPresupuestaria = new Ext.grid.ColumnModel([
          				{header: "Codigo", width: 20, sortable: true,   dataIndex: 'codigo'},
          				{header: "Denominacion", width: 40, sortable: true, dataIndex: 'denominacion'}
	]);
	//fin creando datastore y columnmodel para el catalago cuenta presupuestaria origen
	
	function fnCopiarCuenta(){
		var codcuenta    = formCuentaIntegrada.findById('sig_cuenta').getValue();
		var descuentapre = formCuentaIntegrada.findById('descuentapre').getValue();
		if(codcuenta.substring(0,1) == '3'){
			formCuentaIntegrada.findById('sc_cuenta_haber').setValue(codcuenta);
			formCuentaIntegrada.findById('descuentaconhaber').setValue(descuentapre);
		}
		else{
			formCuentaIntegrada.findById('sc_cuenta').setValue(codcuenta);
			formCuentaIntegrada.findById('descuentacondebe').setValue(descuentapre);
		}
	}
	
	//componente campocatalogo para el campo cuenta presupuestaria origen
	var comCampoCatCuentaPresupuestaria = new com.sigesp.vista.comCampoCatalogo({
							titvencat: 'Catalogo de Cuentas Presupuestarias',
							anchoformbus: 450,
							altoformbus:100,
							anchogrid: 450,
							altogrid: 400,
							anchoven: 500,
							altoven: 400,
							anchofieldset:950,
							datosgridcat: dsCuentaPresupuestaria,
							colmodelocat: cmCuentaPresupuestaria,
							rutacontrolador:'../../controlador/sfp/sigesp_ctr_sfp_cuentaintegrada.php',
							parametros: "ObjSon={'operacion': 'catcuentapresupuestaria'}",
							arrfiltro:[{etiqueta:'Codigo',id:'codpre',valor:'codigo'},
									   {etiqueta:'Descripcion',id:'despre',valor:'denominacion'}],
							posicion:'position:absolute;left:5px;top:0px;width: 950px',
							tittxt:'Cuenta Presupuestaria Origen',
							idtxt:'sig_cuenta',
							campovalue:'codigo',
							anchoetiquetatext:170,
							anchotext:150,
							anchocoltext:0.40,
							idlabel:'descuentapre',
							labelvalue:'denominacion',
							anchocoletiqueta:0.55,
							anchoetiqueta:600,
							tipbus:'L',
							binding:'C',
							hiddenvalue:'',
							defaultvalue:'',
							allowblank:false,
							onAceptar:true,
							fnOnAceptar:fnCopiarCuenta
	});
	//fin componente campocatalogo para el campo cuenta presupuestaria origen
	
	//creando datastore y columnmodel para el catalogo de cuenta contable debe
	var reCuentaContableDebe = Ext.data.Record.create([
						{name: 'codigo'},
						{name: 'denominacion'}
				]);
	
	var dsCuentaContableDebe =  new Ext.data.Store({
					reader: new Ext.data.JsonReader({
							root: 'raiz',             
							id: "id"   
							},reCuentaContableDebe)
	  			});
						
	var cmCuentaContableDebe = new Ext.grid.ColumnModel([
          				{header: "Codigo", width: 20, sortable: true,   dataIndex: 'codigo'},
          				{header: "Denominacion", width: 40, sortable: true, dataIndex: 'denominacion'}
	]);
	//fin creando datastore y columnmodel para el catalago cuenta contable debe
	
	//componente campocatalogo para el campo cuenta contable debe
	var comCampoCatCuentaContableDebe = new com.sigesp.vista.comCampoCatalogo({
							titvencat: 'Catalogo de Cuentas Contables',
							anchoformbus: 450,
							altoformbus:100,
							anchogrid: 450,
							altogrid: 400,
							anchoven: 500,
							altoven: 400,
							anchofieldset:950,
							datosgridcat: dsCuentaContableDebe,
							colmodelocat: cmCuentaContableDebe,
							rutacontrolador:'../../controlador/sfp/sigesp_ctr_sfp_cuentaintegrada.php',
							parametros: "ObjSon={'operacion': 'catcuentacontable'}",
							arrfiltro:[{etiqueta:'Codigo',id:'codcuecond',valor:'codigo'},
									   {etiqueta:'Descripcion',id:'descuecond',valor:'denominacion'}],
							posicion:'position:absolute;left:5px;top:35px;width: 950px',
							tittxt:'Cuenta Contable (Debe)',
							idtxt:'sc_cuenta',
							campovalue:'codigo',
							anchoetiquetatext:170,
							anchotext:150,
							anchocoltext:0.40,
							idlabel:'descuentacondebe',
							labelvalue:'denominacion',
							anchocoletiqueta:0.55,
							anchoetiqueta:600,
							tipbus:'L',
							binding:'C',
							hiddenvalue:'',
							defaultvalue:'',
							allowblank:false
	});
	//fin componente campocatalogo para el campo cuenta contable debe
	
	//creando datastore y columnmodel para el catalogo de cuenta contable haber
	var reCuentaContableHaber = Ext.data.Record.create([
						{name: 'codigo'},
						{name: 'denominacion'}
				]);
	
	var dsCuentaContableHaber =  new Ext.data.Store({
					reader: new Ext.data.JsonReader({
							root: 'raiz',             
							id: "id"   
							},reCuentaContableHaber)
	  			});
						
	var cmCuentaContableHaber = new Ext.grid.ColumnModel([
          				{header: "Codigo", width: 20, sortable: true,   dataIndex: 'codigo'},
          				{header: "Denominacion", width: 40, sortable: true, dataIndex: 'denominacion'}
	]);
	//fin creando datastore y columnmodel para el catalago cuenta contable haber
	
	//componente campocatalogo para el campo cuenta contable haber
	var comCampoCatCuentaContableHaber = new com.sigesp.vista.comCampoCatalogo({
							titvencat: 'Catalogo de Cuentas Contables',
							anchoformbus: 450,
							altoformbus:100,
							anchogrid: 450,
							altogrid: 400,
							anchoven: 500,
							altoven: 400,
							anchofieldset:950,
							datosgridcat: dsCuentaContableHaber,
							colmodelocat: cmCuentaContableHaber,
							rutacontrolador:'../../controlador/sfp/sigesp_ctr_sfp_cuentaintegrada.php',
							parametros: "ObjSon={'operacion': 'catcuentacontable'}",
							arrfiltro:[{etiqueta:'Codigo',id:'codcueconh',valor:'codigo'},
									   {etiqueta:'Descripcion',id:'descueconh',valor:'denominacion'}],
							posicion:'position:absolute;left:5px;top:70px;width: 950px',
							tittxt:'Cuenta Contable (Haber)',
							idtxt:'sc_cuenta_haber',
							campovalue:'codigo',
							anchoetiquetatext:170,
							anchotext:150,
							anchocoltext:0.40,
							idlabel:'descuentaconhaber',
							labelvalue:'denominacion',
							anchocoletiqueta:0.55,
							anchoetiqueta:600,
							tipbus:'L',
							binding:'C',
							hiddenvalue:'',
							defaultvalue:'',
							allowblank:false
	});
	//fin componente campocatalogo para el campo cuenta contable haber
	
	//creando datastore y columnmodel para el catalogo de cuenta caif asociada
	var reCuentaCaifDebe = Ext.data.Record.create([
						{name: 'codigo'},
						{name: 'denominacion'}
				]);
	
	var dsCuentaCaifDebe =  new Ext.data.Store({
					reader: new Ext.data.JsonReader({
							root: 'raiz',             
							id: "id"   
							},reCuentaCaifDebe)
	  			});
						
	var cmCuentaCaifDebe = new Ext.grid.ColumnModel([
          				{header: "Codigo", width: 20, sortable: true,   dataIndex: 'codigo'},
          				{header: "Denominacion", width: 40, sortable: true, dataIndex: 'denominacion'}
	]);
	//fin creando datastore y columnmodel para el catalago cuenta caif asociada
	
	//componente campocatalogo para el campo cuenta caif asociada
	var comCampoCatCuentaCaifDebe = new com.sigesp.vista.comCampoCatalogo({
							titvencat: 'Catalogo de Cuentas CAIF',
							anchoformbus: 450,
							altoformbus:100,
							anchogrid: 450,
							altogrid: 400,
							anchoven: 500,
							altoven: 400,
							anchofieldset:950,
							datosgridcat: dsCuentaCaifDebe,
							colmodelocat: cmCuentaCaifDebe,
							rutacontrolador:'../../controlador/sfp/sigesp_ctr_sfp_cuentaintegrada.php',
							parametros: "ObjSon={'operacion': 'catcuentacaif'}",
							arrfiltro:[{etiqueta:'Codigo',id:'codcaifd',valor:'codigo'},
									   {etiqueta:'Descripcion',id:'descaifd',valor:'denominacion'}],
							posicion:'position:absolute;left:5px;top:105px;width: 950px',
							tittxt:'Cuenta CAIF Debe',
							idtxt:'codcaif',
							campovalue:'codigo',
							anchoetiquetatext:170,
							anchotext:150,
							anchocoltext:0.40,
							idlabel:'descuentacaifd',
							labelvalue:'denominacion',
							anchocoletiqueta:0.55,
							anchoetiqueta:600,
							tipbus:'L',
							binding:'C',
							hiddenvalue:'',
							defaultvalue:'',
							allowblank:false
	});
	//fin componente campocatalogo para el campo cuenta caif asociada
	
	//creando datastore y columnmodel para el catalogo de cuenta caif asociada
	var reCuentaCaifHaber = Ext.data.Record.create([
						{name: 'codigo'},
						{name: 'denominacion'}
				]);
	
	var dsCuentaCaifHaber =  new Ext.data.Store({
					reader: new Ext.data.JsonReader({
							root: 'raiz',             
							id: "id"   
							},reCuentaCaifHaber)
	  			});
						
	var cmCuentaCaifHaber = new Ext.grid.ColumnModel([
          				{header: "Codigo", width: 20, sortable: true,   dataIndex: 'codigo'},
          				{header: "Denominacion", width: 40, sortable: true, dataIndex: 'denominacion'}
	]);
	//fin creando datastore y columnmodel para el catalago cuenta caif asociada
	
	//componente campocatalogo para el campo cuenta caif asociada
	var comCampoCatCuentaCaifHaber = new com.sigesp.vista.comCampoCatalogo({
							titvencat: 'Catalogo de Cuentas CAIF',
							anchoformbus: 450,
							altoformbus:100,
							anchogrid: 450,
							altogrid: 400,
							anchoven: 500,
							altoven: 400,
							anchofieldset:950,
							datosgridcat: dsCuentaCaifHaber,
							colmodelocat: cmCuentaCaifHaber,
							rutacontrolador:'../../controlador/sfp/sigesp_ctr_sfp_cuentaintegrada.php',
							parametros: "ObjSon={'operacion': 'catcuentacaif'}",
							arrfiltro:[{etiqueta:'Codigo',id:'codcaifh',valor:'codigo'},
									   {etiqueta:'Descripcion',id:'descaifh',valor:'denominacion'}],
							posicion:'position:absolute;left:5px;top:140px;width: 950px',
							tittxt:'Cuenta CAIF Haber',
							idtxt:'codcaif_haber',
							campovalue:'codigo',
							anchoetiquetatext:170,
							anchotext:150,
							anchocoltext:0.40,
							idlabel:'descuentacaifh',
							labelvalue:'denominacion',
							anchocoletiqueta:0.55,
							anchoetiqueta:600,
							tipbus:'L',
							binding:'C',
							hiddenvalue:'',
							defaultvalue:'',
							allowblank:false
	});
	//fin componente campocatalogo para el campo cuenta caif asociada
	
	
	
	var Xpos = ((screen.width/2)-(1000/2));
	formCuentaIntegrada = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 1000,
		height: 445,
		title: 'Definici&oacute;n de Cuentas Integradas',
		frame: true,
		autoScroll:true,
		style:'position:absolute;margin-left:'+Xpos+'px;margin-top:65px;',
		items: [comCampoCatCuentaPresupuestaria.fieldsetCatalogo,
		        comCampoCatCuentaContableDebe.fieldsetCatalogo,
		        comCampoCatCuentaContableHaber.fieldsetCatalogo,
		        comCampoCatCuentaCaifDebe.fieldsetCatalogo,
		        comCampoCatCuentaCaifHaber.fieldsetCatalogo,
				{	
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:180px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 130,
						columnWidth: 0.5,
						items: [{
							xtype:'checkbox',
							labelSeparator:'',
							fieldLabel:'Cuenta de movimiento',
							id:'estatus',
							inputValue: 'C',
							binding:true,
							hiddenvalue:'',
							defaultvalue:'S'
						}]
					}]
				}]
	});
});

function guardarCuentaIntegrada(){
	var cadjson = getItems(formCuentaIntegrada,'procesar','N','','');
	try {
		var objjson = Ext.util.JSON.decode(cadjson);
		if (typeof(objjson) == 'object') {
			var parametros = 'ObjSon=' + cadjson;
			Ext.Ajax.request({
				url: '../../controlador/sfp/sigesp_ctr_sfp_cuentaintegrada.php',
				params: parametros,
				method: 'POST',
				success: function(resultad, request){
					var datos = resultad.responseText;
					switch (datos) {
						case '0':
							Ext.MessageBox.alert('Mensaje', 'El registro no pudo ser procesado');
							break;
						
						case '1':
							Ext.MessageBox.alert('Mensaje', 'El registro fue incluido con exito ');
							break;
						
						case '2':
							Ext.MessageBox.alert('Mensaje', 'El registro fue modificado con exito ');
							break;
					}
					limpiarFormulario(formCuentaIntegrada);
				},
				failure: function(result, request){
					Ext.MessageBox.alert('Error', 'Ha ocurrido un error en la operaci&#243;n, por favor intente de nuevo');
				}
			});
		}
	}
	catch(e){
		//alert('error'+e);
	}
}

var banderaGrabar = true;
var grabarPersonalizado = guardarCuentaIntegrada;

function nuevaCuentaIntegrada(){
	limpiarFormulario(formCuentaIntegrada);
	
}
var banderaNuevo = true;
var nuevoPersonalizado = nuevaCuentaIntegrada;

function buscarCuentaIntegrada() {
	//creando datastore y columnmodel para el catalogo de agencias
	var reCuentaIntegrada = Ext.data.Record.create([
						{name: 'sig_cuenta'},
						{name: 'descuentapre'},
						{name: 'sc_cuenta'},
						{name: 'descuentacondebe'},
						{name: 'sc_cuenta_haber'},
						{name: 'descuentaconhaber'},
						{name: 'codcaif'},
						{name: 'descuentacaifd'},
						{name: 'codcaif_haber'},
						{name: 'descuentacaifh'},
						{name: 'estatus'}
		]);
	
	var dsCuentaIntegrada =  new Ext.data.Store({
			reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reCuentaIntegrada)
		});
						
	var cmCuentaIntegrada = new Ext.grid.ColumnModel([
          				{header: "Codigo", width: 20, sortable: true,   dataIndex: 'sig_cuenta'},
          				{header: "Descripcion", width: 40, sortable: true, dataIndex: 'descuentapre'}
        ]);
	//fin creando datastore y columnmodel para el catalogo de agencias
	
	var comCatCuentaIntegrada = new com.sigesp.vista.comCatalogo({
		titvencat: 'Catalogo de Cuentas Integradas',
		anchoformbus: 450,
		altoformbus:130,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		datosgridcat: dsCuentaIntegrada,
		colmodelocat: cmCuentaIntegrada,
		arrfiltro:[{etiqueta:'Codigo',id:'codcuenta',valor:'sig_cuenta'},
				   {etiqueta:'Descripcion',id:'dencuenta',valor:'descuentapre'}],
		rutacontrolador:'../../controlador/sfp/sigesp_ctr_sfp_cuentaintegrada.php',
		parametros: 'ObjSon='+Ext.util.JSON.encode({'operacion': 'catalogo'}),
		tipbus:'L',
		setdatastyle:'F',
		formulario:formCuentaIntegrada
	});
	
	comCatCuentaIntegrada.mostrarVentana();
}

var banderaCatalogo = 'generica';
var buscarGenerica = buscarCuentaIntegrada;

function irProcesar(){
}