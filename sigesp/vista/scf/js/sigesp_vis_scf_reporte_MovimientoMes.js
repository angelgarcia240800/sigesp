/**
 * 
 */
var fromReporteMovimientoMes = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//Datos de los meses
	var mes = [ ['ENERO', '01'], 
	            ['FEBRERO', '02'],
	            ['MARZO', '03'],
	            ['ABRIL', '04'],
	            ['MAYO', '05'],
	            ['JUNIO', '06'],
	            ['JULIO', '07'],
	            ['AGOSTO', '08'],
	            ['SEPTIEMBRE', '09'],
	            ['OCTUBRE', '10'],
	            ['NOVIEMBRE', '11'],
	            ['DICIEMBRE', '12']];
	
	var stMes = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : mes 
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
		style:'position:absolute;left:585px;top:10px',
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
				style: 'position:absolute;left:425px;top:10px',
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
		title: 'Período',
		style: 'position:absolute;left:15px;top:85px',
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
								xtype: 'combo',
								labelSeparator: '',
								fieldLabel: 'Mes',
								id: 'mes',
								store: stMes,
								editable: false,
								displayField: 'col',
								valueField: 'tipo',
								typeAhead: true,
								triggerAction: 'all',
								mode: 'local',
								emptyText: 'ENERO',
								listWidth: 100,
								width: 100,
							}]
						}]
				},
				{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:430px;top:10px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 35,
						items: [{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Año',
								id: 'ano',
								readOnly:true,
								value:new Date().format('Y'),
								width:100
							}]
						}]
				}]
	})

	//--------------------------------------------------------------------------------------------

	fieldsettres = new Ext.form.FieldSet({
		width: 650,
		height: 60,
		title: 'Ordenar',
		style: 'position:absolute;left:15px;top:155px',
		cls :'fondo',
		items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:150px;top:10px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 45,
						items: [{
								xtype: "radiogroup",
								labelSeparator:'',
								binding:true,
								hiddenvalue:'',
								defaultvalue:'0',	
								columns: [150,100],
								id:"ordenamiento",
								items: [
							        {boxLabel: 'Ascendente', name: 'tipo', inputValue: '0', checked:true},
							        {boxLabel: 'Descendente', name: 'tipo', inputValue: '1'}
								]
							}]
						}]
				}]
	})
	
	//--------------------------------------------------------------------------------------------

	fieldsetcuatro = new Ext.form.FieldSet({
		width: 650,
		height: 60,
		title: 'Ordenar',
		style: 'position:absolute;left:15px;top:225px',
		cls :'fondo',
		items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:140px;top:10px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 70,
						items: [{
								xtype: 'checkbox',
								labelSeparator :'',
								fieldLabel: '',
								id: 'mostrar',
								inputValue:1,
								allowBlank:true
							}]
						}]
				},
				{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:240px;top:15px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 200,
						items: [{	
								xtype: 'label',
								style:'',
								text: 'Mostrar cuentas sin movimientos',
								id: 'estpro',
								width: 100
							}]
						}]
				}]
	})

	//--------------------------------------------------------------------------------------------

	//Creacion del formulario
	var Xpos = ((screen.width/2)-(375));
	var Ypos = ((screen.height/2)-(650/2));
	fromReporteMovimientoMes = new Ext.FormPanel({
		applyTo: 'formReporteMovimientoMes',
		width:690,
		height: 350,
		title: "<H1 align='center'>Movimientos del Mes</H1>",
		frame:true,
		autoScroll:true,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',   
		items: [fieldset,fieldsetdos,fieldsettres,fieldsetcuatro]
		});	
		     
		fromReporteMovimientoMes.doLayout();
});	

	//-------------------------------------------------------------------------------------------------------------------------	
	
	function irCancelar(){
		limpiarFormulario(fromReporteMovimientoMes);
	}
	
	function irImprimir(){
		var valido=true;
		var mostrar = '0';
		if(Ext.getCmp('mostrar').checked){
			var mostrar = '1';
		}
		var orden = Ext.getCmp('ordenamiento').getValue();
		var agno = '2013';
		var mes = '01';
		if(Ext.getCmp('mes').getValue()!=''){
			mes = Ext.getCmp('mes').getValue();
		}
		periodo="01/"+mes+"/"+agno;
		var cuecondesde = Ext.getCmp('sc_cuenta_uno').getValue();
		var cueconhasta = Ext.getCmp('sc_cuenta_dos').getValue();
		if(valido){
			pagina="reportes/sigesp_scf_rpp_movimientos_mes.php?fecha="+periodo+"&cuentadesde="+cuecondesde;
			pagina=pagina+"&cuentahasta="+cueconhasta+"&tiporeporte="+"0"+"&orden="+orden+"&mostrar="+mostrar;
			window.open(pagina,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
			irCancelar();
		}
	}