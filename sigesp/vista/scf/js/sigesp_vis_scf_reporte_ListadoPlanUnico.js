/**
 * 
 */
var fromReporteListadoPlanUnico = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//Datos del tipo de impresion
	var opcimp = [ [ 'PDF', 'P' ], 
	               [ 'EXCEL', 'E' ] ];
	
	var stOpcimp = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : opcimp
	});
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//componente catalogo de proveedores
	var reCatCuenta = Ext.data.Record.create([
		{name: 'sc_cuenta'}, //campo obligatorio                             
        {name: 'denominacion'}, //campo obligatorio
        {name: 'status'}, //campo obligatorio
	]);

	var comcampocatcuentacontable = new com.sigesp.vista.comCatalogoCuentaContable({
		idComponente:'scfuno',
		reCatalogo: reCatCuenta,
		valorStatus:'',
		rutacontrolador:'../../controlador/scg/sigesp_ctr_scg_comcatcuentacontable.php',
		parametros: "ObjSon={'operacion': 'buscarCuentaContables'",
		validarCuenta: false,
		soloCatalogo: true,
		arrSetCampo:[{campo:'sc_cuenta_uno',valor:'sc_cuenta'},
		             {campo:'sc_cuenta_dos',valor:'sc_cuenta'}],
		numFiltroNoVacio: 1
	});
	
	var botbusDesCueCon = new Ext.Button({
		id: 'botbusquedaDesdeCueCon',
		iconCls: 'menubuscar',
		style:'position:absolute;left:215px;top:10px',
		listeners:{
            'click' : function(boton){
				comcampocatcuentacontable.mostrarVentana();
           }
        }
	});	
	
	//componente catalogo de proveedores
	var reCatCuenta = Ext.data.Record.create([
		{name: 'sc_cuenta'}, //campo obligatorio                             
        {name: 'denominacion'}, //campo obligatorio
        {name: 'status'}, //campo obligatorio
	]);

	var comcampocatcuentacontable = new com.sigesp.vista.comCatalogoCuentaContable({
		idComponente:'scfdos',
		reCatalogo: reCatCuenta,
		valorStatus:'',
		rutacontrolador:'../../controlador/scg/sigesp_ctr_scg_comcatcuentacontable.php',
		parametros: "ObjSon={'operacion': 'buscarCuentaContables'",
		validarCuenta: true,
		soloCatalogo: true,
		arrSetCampo:[{campo:'sc_cuenta_dos',valor:'sc_cuenta'}],
		numFiltroNoVacio: 1
	});
	
	var botbusHasCueCon = new Ext.Button({
		id: 'botbusquedaHastaCueCon',
		iconCls: 'menubuscar',
		style:'position:absolute;left:595px;top:10px',
		listeners:{
            'click' : function(boton){
				comcampocatcuentacontable.mostrarVentana();
           }
        }
	});	

	//--------------------------------------------------------------------------------------------
	
	fieldset = new Ext.form.FieldSet({
		width: 650,
		height: 60,
		title: 'Cuentas Contables',
		style: 'position:absolute;left:15px;top:15px',
		cls :'fondo',
		items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:45px;top:10px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 35,
						items: [{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Desde',
								id: 'sc_cuenta_uno',
								width: 120,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
							}]
						}]
				},botbusDesCueCon,
				{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:430px;top:10px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 30,
						items: [{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Hasta',
								id: 'sc_cuenta_dos',
								width: 120,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
							}]
						}]
				},botbusHasCueCon]
	})
	
	//--------------------------------------------------------------------------------------------

	fieldsetdos = new Ext.form.FieldSet({
		width: 650,
		height: 60,
		title: '',
		style: 'position:absolute;left:15px;top:90px',
		cls :'fondo',
		items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:210px;top:20px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 90,
						items: [{
								xtype: 'combo',
								fieldLabel: 'Tipo Impresión',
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
								width:150
							}]
						}]
				}]
	})

	//--------------------------------------------------------------------------------------------

	//Creacion del formulario
	var Xpos = ((screen.width/2)-(375));
	var Ypos = ((screen.height/2)-(550/2));
	fromReporteListadoPlanUnico = new Ext.FormPanel({
		applyTo: 'formReporteListadoPlanUnico',
		width:690,
		height: 200,
		title: "<H1 align='center'>Reporte Plan Único de Cuentas</H1>",
		frame:true,
		autoScroll:true,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',   
		items: [fieldset,fieldsetdos]
		});	
		     
		fromReporteListadoPlanUnico.doLayout();
});	

	//-------------------------------------------------------------------------------------------------------------------------	
	
	function irCancelar(){
		limpiarFormulario(fromReporteListadoPlanUnico);
	}
	
	function irImprimir(){
		var tiporeporte='P';
		if(Ext.getCmp('tipoimp').getValue()!=''){
			tiporeporte = Ext.getCmp('tipoimp').getValue();
		}
		var cuentadesde = Ext.getCmp('sc_cuenta_uno').getValue();
		var cuentahasta = Ext.getCmp('sc_cuenta_dos').getValue();
		if(tiporeporte=='E'){
			pagina="reportes/sigesp_scf_rpp_planunicocuenta_excel.php?cuentadesde="+cuentadesde+"&cuentahasta="+cuentahasta;
			window.open(pagina,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
		}
		else{
			pagina="reportes/sigesp_scf_rpp_planunicocuenta.php?cuentadesde="+cuentadesde+"&cuentahasta="+cuentahasta;
			window.open(pagina,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");	
		}
		irCancelar();
	}
