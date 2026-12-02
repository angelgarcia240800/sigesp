/**
 * 
 */
var fromReporteComprobantes = null; //varibale para almacenar la instacia de objeto de formulario 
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
	
	//componente catalogo de procedencias
	var reCatprocede = Ext.data.Record.create([                           
        {name: 'procede'}, //campo obligatorio
        {name: 'desproc'}, //campo obligatorio
	]);

	var comcampocatprocede = new com.sigesp.vista.comCatalogoProcedencia({
		idComponente:'procedeuno',
		reCatalogo: reCatprocede,
		rutacontrolador:'../../controlador/scg/sigesp_ctr_scg_comprobante_contable.php',
		parametros: "ObjSon={'operacion': 'buscarProcedencia'",
		validarCuenta: false,
		soloCatalogo: true,
		arrSetCampo:[{campo:'procede_uno',valor:'procede'},
		             {campo:'procede_dos',valor:'procede'}],
		tipbus:'L'
	});
	
	//Creacion de los botones desde y hasta de la procedencia
	var botbusDesProcede = new Ext.Button({
		id: 'botbusquedaDesdeProcede',
		iconCls: 'menubuscar',
		style:'position:absolute;left:210px;top:10px',
		listeners:{
            'click' : function(boton){
				comcampocatprocede.mostrarVentana();
           }
        }
	});	
	
	//componente catalogo de procedencias
	var reCatprocedencia = Ext.data.Record.create([
		{name: 'procede'}, //campo obligatorio
		{name: 'desproc'}, //campo obligatorio
	]);

	var comcampocatprocedencia = new com.sigesp.vista.comCatalogoProcedencia({
		idComponente:'procededos',
		reCatalogo: reCatprocedencia,
		valorStatus:'',
		rutacontrolador:'../../controlador/scg/sigesp_ctr_scg_comprobante_contable.php',
		parametros: "ObjSon={'operacion': 'buscarProcedencia'",
		validarCuenta: true,
		soloCatalogo: true,
		arrSetCampo:[{campo:'procede_dos',valor:'procede'}],
		tipbus:'L'
	});
	
	var botbusHasProcede = new Ext.Button({
		id: 'botbusquedaHastaProcede',
		iconCls: 'menubuscar',
		style:'position:absolute;left:600px;top:10px',
		listeners:{
            'click' : function(boton){
				comcampocatprocedencia.mostrarVentana();
           }
        }
	});	
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//componente catalogo de comprobantes
	var reCatComprobante = Ext.data.Record.create([
		{name: 'comprobante'}, //campo obligatorio                             
        {name: 'procede'}, //campo obligatorio
        {name: 'descripcion'}, //campo obligatorio
        {name: 'fecha'}, //campo obligatorio
        {name: 'cod_pro'}, //campo obligatorio
        {name: 'ced_bene'}, //campo obligatorio
        {name: 'monto'}, //campo obligatorio
	]);

	var comcampocatcomprobante = new com.sigesp.vista.comCatalogoComprobante({
		idComponente:'cmpuno',
		reCatalogo: reCatComprobante,
		valorStatus:'',
		rutacontrolador:'../../controlador/scg/sigesp_ctr_scg_comcatcomprobante.php',
		parametros: "ObjSon={'operacion': 'buscarComprobantes'",
		validarCuenta: false,
		soloCatalogo: true,
		arrSetCampo:[{campo:'comprobante_uno',valor:'comprobante'},
		             {campo:'comprobante_dos',valor:'comprobante'}],
		numFiltroNoVacio: 1
	});
	
	//Creacion de los botones desde y hasta de comprobante
	var botbusDesCmp = new Ext.Button({
		id: 'botbusquedaDesdeCmp',
		iconCls: 'menubuscar',
		style:'position:absolute;left:210px;top:10px',
		listeners:{
            'click' : function(boton){
				comcampocatcomprobante.mostrarVentana();
           }
        }
	});	
	
	//componente catalogo de proveedores
	var reCatCmp = Ext.data.Record.create([
		{name: 'comprobante'}, //campo obligatorio                             
        {name: 'procede'}, //campo obligatorio
        {name: 'descripcion'}, //campo obligatorio
        {name: 'fecha'}, //campo obligatorio
        {name: 'cod_pro'}, //campo obligatorio
        {name: 'ced_bene'}, //campo obligatorio
        {name: 'monto'}, //campo obligatorio
	]);

	var comcampocatcmp = new com.sigesp.vista.comCatalogoComprobante({
		idComponente:'cmpdos',
		reCatalogo: reCatCmp,
		valorStatus:'',
		rutacontrolador:'../../controlador/scg/sigesp_ctr_scg_comcatcomprobante.php',
		parametros: "ObjSon={'operacion': 'buscarComprobantes'",
		validarCuenta: true,
		soloCatalogo: true,
		arrSetCampo:[{campo:'comprobante_dos',valor:'comprobante'}],
		numFiltroNoVacio: 1
	});
	
	var botbusHasCmp = new Ext.Button({
		id: 'botbusquedaHastaCmp',
		iconCls: 'menubuscar',
		style:'position:absolute;left:600px;top:10px',
		listeners:{
            'click' : function(boton){
				comcampocatcmp.mostrarVentana();
           }
        }
	});	

	//--------------------------------------------------------------------------------------------
	
	fieldset = new Ext.form.FieldSet({
		width: 655,
		height: 60,
		title: 'Rango de Comprobantes',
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
								id: 'comprobante_uno',
								width: 120,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
							}]
						}]
				},botbusDesCmp,
				{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:440px;top:10px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 30,
						items: [{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Hasta',
								id: 'comprobante_dos',
								width: 120,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
							}]
						}]
				},botbusHasCmp]
	})
	
	//--------------------------------------------------------------------------------------------

	fieldsetdos = new Ext.form.FieldSet({
		width: 655,
		height: 60,
		title: 'Rango de Procedencias',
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
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Desde',
								id: 'procede_uno',
								width: 120,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
							}]
						}]
				},botbusDesProcede,
				{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:440px;top:10px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 30,
						items: [{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Hasta',
								id: 'procede_dos',
								width: 120,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
							}]
						}]
				},botbusHasProcede]
	})

	//--------------------------------------------------------------------------------------------

	fieldsettres = new Ext.form.FieldSet({
		width: 655,
		height: 60,
		title: 'Rango de Fechas',
		style: 'position:absolute;left:15px;top:155px',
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
								xtype: "datefield",
								labelSeparator: '',
								fieldLabel: 'Desde',
								id: 'fechades',
								allowBlank: true,
								width: 120,
								value: new Date().format('01/m/Y'),
								autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
							}]
						}]
				},
				{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:440px;top:10px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 35,
						items: [{
								xtype: "datefield",
								labelSeparator: '',
								fieldLabel: 'Hasta',
								id: 'fechahas',
								width: 120,
								value: new Date().format('d/m/Y'),
								autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
							}]
						}]
				}]
	})
	
	//--------------------------------------------------------------------------------------------

	fieldsetcuatro = new Ext.form.FieldSet({
		width: 655,
		height: 60,
		title: 'Ordenado por',
		style: 'position:absolute;left:15px;top:225px',
		cls :'fondo',
		items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:0px;top:10px',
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
								columns: [200,200,200],
								id:"ordenamiento",
								items: [
								        {boxLabel: 'Procede-Comprobante-Fecha', name: 'tipo', inputValue: '0', checked:true},
								        {boxLabel: 'Comprobante-Fecha-Procede', name: 'tipo', inputValue: '1'},
								        {boxLabel: 'Fecha-Procede-Comprobante', name: 'tipo', inputValue: '2'}
								]
							}]
						}]
				}]
	})
	
	//--------------------------------------------------------------------------------------------

	fieldsetcinco = new Ext.form.FieldSet({
		width: 655,
		height: 60,
		title: '',
		style: 'position:absolute;left:15px;top:300px',
		cls :'fondo',
		items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:200px;top:15px',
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
	var Ypos = ((screen.height/2)-(650/2));
	fromReporteComprobantes = new Ext.FormPanel({
		applyTo: 'formReporteComprobantes',
		width:690,
		height: 430,
		title: "<H1 align='center'>Reporte de Comprobantes</H1>",
		frame:true,
		autoScroll:true,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',   
		items: [fieldset,fieldsetdos,fieldsettres,fieldsetcuatro,fieldsetcinco]
		});	
		     
		fromReporteComprobantes.doLayout();
});	

	//-------------------------------------------------------------------------------------------------------------------------	
	
	function irCancelar(){
		limpiarFormulario(fromReporteComprobantes);
	}
	
	function irImprimir()
	{
		var valido=true;
		var tiporeporte='P';
		var comprobantedesde = Ext.getCmp('comprobante_uno').getValue();
		var comprobantehasta = Ext.getCmp('comprobante_dos').getValue();
		var procededesde = Ext.getCmp('procede_uno').getValue();
		var procedehasta = Ext.getCmp('procede_dos').getValue();
		var fecdes = Ext.getCmp('fechades').getValue().format('Y-m-d');
		var fechas = Ext.getCmp('fechahas').getValue().format('Y-m-d');
		var orden = Ext.getCmp('ordenamiento').getValue();
		if(Ext.getCmp('tipoimp').getValue()!=''){
			tiporeporte = Ext.getCmp('tipoimp').getValue();
		}
		if(fecdes>fechas){
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'El rango del período, no es válido!!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.INFO
		    });
			valido=false;
		}
		if(valido){
			if(tiporeporte=='E'){
				pagina="reportes/sigesp_scf_rpp_comprobantes_excel.php?fecdes="+fecdes+"&fechas="+fechas+"&orden="+orden;
				pagina=pagina+"&comprobantedesde="+comprobantedesde+"&comprobantehasta="+comprobantehasta;
				pagina=pagina+"&procededesde="+procededesde+"&procedehasta="+procedehasta+"&tiporeporte="+"1";
				window.open(pagina,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
			}
			else{
				pagina="reportes/sigesp_scf_rpp_comprobantes.php?fecdes="+fecdes+"&fechas="+fechas+"&orden="+orden;
				pagina=pagina+"&comprobantedesde="+comprobantedesde+"&comprobantehasta="+comprobantehasta;
				pagina=pagina+"&procededesde="+procededesde+"&procedehasta="+procedehasta+"&tiporeporte="+"1";
				window.open(pagina,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");	
			}
			irCancelar();
		}
	}
