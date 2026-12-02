/**
 * 
 */
var fromReporteMayorAnalitico = null; //varibale para almacenar la instacia de objeto de formulario 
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

	//Datos del ordenamiento del documento a imprimir
	var tipo = [ ['Comprobante', '0'], 
	             ['Fecha', '1'],
	             ['Cuenta', '2'] ];
	
	var stTipo = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : tipo 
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
		style:'position:absolute;left:190px;top:15px',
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
		style:'position:absolute;left:550px;top:15px',
		listeners:{
            'click' : function(boton){
				comcampocatcuentacontable.mostrarVentana();
           }
        }
	});	

	//--------------------------------------------------------------------------------------------
	
	
		fieldsetCueCon = new Ext.form.FieldSet({
    		title:'Cuentas Contables',
    		style: 'position:absolute;left:10px;top:10px',
    		border:true,
    		width: 660,
    		cls :'fondo',
    		height: 65,
    		items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:25px;top:15px',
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
					style: 'position:absolute;left:390px;top:15px',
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
		
	});

	//--------------------------------------------------------------------------------------------
		fieldsetFecCueCon = new Ext.form.FieldSet({ 
    		title:'Período',
    		style: 'position:absolute;left:10px;top:85px',
    		border:true,
    		width: 660,
    		cls :'fondo',
    		height: 70,
    		items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:25px;top:20px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 35,
							items: [{
									xtype: "datefield",
									labelSeparator: '',
									fieldLabel: 'Desde',
									id: 'feccuecondes',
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
					style: 'position:absolute;left:390px;top:20px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 35,
							items: [{
									xtype: "datefield",
									labelSeparator: '',
									fieldLabel: 'Hasta',
									id: 'feccueconhas',
									width: 120,
									value: new Date().format('d/m/Y'),
									autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
								}]
							}]
					}]

	});

	//--------------------------------------------------------------------------------------------
		fieldsetfromTipo = new Ext.form.FieldSet({
			title:'',
			style: 'position:absolute;left:10px;top:170px',
			border:true,
			width: 660,
			cls :'fondo',
			height: 60,
			items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:25px;top:20px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 45,
							items: [{
									xtype: 'combo',
									labelSeparator: '',
									fieldLabel: 'Ordenar',
									id: 'tipsolcot',
									store: stTipo,
									editable: false,
									displayField: 'col',
									valueField: 'tipo',
									typeAhead: true,
									triggerAction: 'all',
									mode: 'local',
									emptyText: 'Comprobante',
									listWidth: 120,
									width: 120,
									changeCheck: function(){
										var textvalor = this.getValue();
										dsCueCon.filter('tipsolcot',textvalor,true);
									 		if(String(textvalor) !== String(this.startValue)){
									 			this.fireEvent('change', this, textvalor, this.startValue);
									 		} 
									}, 
									initEvents: function(){
									 	AgregarKeyPress(this);
									}
								}]
							}]
					},
					{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:390px;top:20px',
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

	});

	//--------------------------------------------------------------------------------------------

	//Creacion del formulario
	var Xpos = ((screen.width/2)-(375));
	var Ypos = ((screen.height/2)-(650/2));
	fromReporteMayorAnalitico = new Ext.FormPanel({
		applyTo: 'formReporteMayorAnalitico',
		width:690,
		height: 300,
		title: "<H1 align='center'>Reporte Mayor Analítico</H1>",
		frame:true,
		autoScroll:true,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',   
		items: [fieldsetCueCon,
		        fieldsetFecCueCon,
		        fieldsetfromTipo
		        ]
		});	
		     
		fromReporteMayorAnalitico.doLayout();
});	

	//-------------------------------------------------------------------------------------------------------------------------	
	
	function irCancelar(){
		limpiarFormulario(fromReporteMayorAnalitico);
	}
	
	function irImprimir(){
		var valido=true;
		var tiporeporte='P';
		if(Ext.getCmp('tipoimp').getValue()!=''){
			tiporeporte = Ext.getCmp('tipoimp').getValue();
		}
		var fecdes = Ext.getCmp('feccuecondes').getValue().format('Y-m-d');
		var fechas = Ext.getCmp('feccueconhas').getValue().format('Y-m-d');
		if(fecdes>fechas){
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'El rango del período, no es válido!!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.INFO
		    });
			valido=false;
		}
		var orden = '0';
		if(Ext.getCmp('tipsolcot').getValue()!=''){
			orden = Ext.getCmp('tipsolcot').getValue();
		}
		var cuecondesde = Ext.getCmp('sc_cuenta_uno').getValue();
		var cueconhasta = Ext.getCmp('sc_cuenta_dos').getValue();
		if(valido){
			if(tiporeporte=='E'){
				pagina="reportes/sigesp_scf_rpp_mayor_analitico_excel.php?fecdes="+fecdes+"&fechas="+fechas+"&orden="+orden;
				pagina=pagina+"&cuentadesde="+cuecondesde+"&cuentahasta="+cueconhasta+"&tiporeporte="+"1";
				window.open(pagina,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
			}
			else{
				pagina="reportes/sigesp_scf_rpp_mayor_analitico.php?fecdes="+fecdes+"&fechas="+fechas+"&orden="+orden;
				pagina=pagina+"&cuentadesde="+cuecondesde+"&cuentahasta="+cueconhasta+"&tiporeporte="+"1";
				window.open(pagina,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");	
			}
			irCancelar();
		}
	}
