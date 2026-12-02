/**
 * 
 */
var fromReporteMayorAnalitico = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;
var fecha = new Date();

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	

	//-------------------------------------------------------------------------------------

	//Creando el campo de cuenta spi
	var reCuentaSPI = Ext.data.Record.create([
		{name: 'spi_cuenta'}, //campo obligatorio                             
		{name: 'denominacion'}, //campo obligatorio
		{name: 'status'}
	]);
		
	//componente catalogo de cuenta spi
	comcampocatcuentaspidesde = new com.sigesp.vista.comCatalogoCuentaSPI({
		idComponente:'spides',
		anchofieldset: 900,
		validarCuenta:true,
		valorStatus: '',
		reCatalogo: reCuentaSPI,
		rutacontrolador:'../../controlador/spi/sigesp_ctr_spi_catcuentaspi.php',
		parametros: "ObjSon={'operacion': 'catalogo'",
		posicion:'position:absolute;left:25px;top:0px', 
		tittxt:'Cuenta ',
		idtxt:'cuenta_spides',
		campovalue:'spi_cuenta',
		anchoetiquetatext:50,
		anchotext:120,
		anchocoltext:0.20, 
		idlabel:'deno_cuentades',
		labelvalue:'',
		anchocoletiqueta:0.35, 
		anchoetiqueta:0,
		binding:'C',
		hiddenvalue:'',
		defaultvalue:'---',
		allowblank:false,
		numFiltroNoVacio: 1
	});
	
	//componente catalogo de cuenta spi
	comcampocatcuentaspihasta = new com.sigesp.vista.comCatalogoCuentaSPI({
		idComponente:'spihas',
		anchofieldset: 900,
		validarCuenta:true,
		valorStatus: '',
		reCatalogo: reCuentaSPI,
		rutacontrolador:'../../controlador/spi/sigesp_ctr_spi_catcuentaspi.php',
		parametros: "ObjSon={'operacion': 'catalogo'",
		posicion:'position:absolute;left:270px;top:0px', 
		tittxt:'Cuenta ',
		idtxt:'cuenta_spihas',
		campovalue:'spi_cuenta',
		anchoetiquetatext:50,
		anchotext:120,
		anchocoltext:0.20, 
		idlabel:'deno_cuentahas',
		labelvalue:'',
		anchocoletiqueta:0.35, 
		anchoetiqueta:0,
		binding:'C',
		hiddenvalue:'',
		defaultvalue:'---',
		allowblank:false,
		numFiltroNoVacio: 1
	});
	
	//-------------------------------------------------------------------------------------

	//Datos para el tipo de Impresion
	var opcimp = [ [ 'PDF', 'P' ], 
	               [ 'EXCEL', 'E' ]];
	
	var stOpcimp = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : opcimp
	});
	
	//--------------------------------------------------------------------------------------------
	
	//formulario de las cuentas
	var	fromCuentas = new Ext.form.FieldSet({
			title:'Intervalo de Cuentas',
			style: 'position:absolute;left:10px;top:10px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 63,
			items:[comcampocatcuentaspidesde.fieldsetCatalogo,
			       comcampocatcuentaspihasta.fieldsetCatalogo]
	})
	
	//--------------------------------------------------------------------------------------------	
	
	//formulario del intervalo de fechas
	var	fromFechas = new Ext.form.FieldSet({
			title:'Intervalo de Fechas',
			style: 'position:absolute;left:10px;top:85px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 58,
			items:[{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:40px;top:10px',
					border:false,
					items:[{
							layout:"form",
							border:false,
							labelWidth:50,
							items:[{
									xtype:"datefield",
									labelSeparator :'',
									fieldLabel:"Desde",
									name:'Desde',
									id:'dtFechaDesde',
									allowBlank:true,
									width:100,
									binding:true,
									defaultvalue:'1900-01-01',
									hiddenvalue:'',
									allowBlank:false,
									value: '01/01/'+fecha.getFullYear(),
									autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
								}]
							}]
					},
					{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:290px;top:10px',
					border:false,
					items:[{
							layout:"form",
							border:false,
							labelWidth:50,
							items:[{
									xtype:"datefield",
									labelSeparator :'',
									fieldLabel:"Hasta",
									name:'Hasta',
									id:'dtFechaHasta',
									allowBlank:true,
									width:100,
									binding:true,
									defaultvalue:'1900-01-01',
									hiddenvalue:'',
									allowBlank:false,
									value:  new Date().format('d-m-Y'),
									autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
								}]
							}]
					}]
	})

	//--------------------------------------------------------------------------------------------	
	
	//formulario del ordenamiento
	var	fromOrdenado = new Ext.form.FieldSet({
			title:'Ordenado por',
			style: 'position:absolute;left:10px;top:220px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 58,
			items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:100px;top:10px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 50,
							items: [{
									xtype: "radiogroup",
									fieldLabel: '',
									labelSeparator:"",	
									columns: [150,200],
									id:'graficoReporte',
									binding:true,
									hiddenvalue:'',
									defaultvalue:0,
									allowBlank:true,
									items: [
									        {boxLabel: 'Fecha', name: 'tipo_grafico',inputValue: 'F',checked:true},
									        {boxLabel: 'Nro. Documento', name: 'tipo_grafico', inputValue: 'D'}
									        ]
								}]
							}]
					}]
	})

	//--------------------------------------------------------------------------------------------
	
	//formulario del tipo de Impresion
	var	fromTipoImpresion = new Ext.form.FieldSet({
			title:'Tipo de Impresion',
			style: 'position:absolute;left:10px;top:155px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 58,
			items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:00px;top:10px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 50,
							items: [{
									xtype: 'combo',
									fieldLabel: '',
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
								}]
							}]
					}]
	})
	
	//--------------------------------------------------------------------------------------------
	
	//Creacion del formulario principal
	var Xpos = ((screen.width/2)-(340)); //375
	var Ypos = ((screen.height/2)-(600/2));
	fromReporteMayorAnalitico = new Ext.FormPanel({
		applyTo: 'formulario',
		width:600, //700
		height: 350,
		title: "<H1 align='center'>Mayor Analítico</H1>",
		frame:true,
		autoScroll:true,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', 
		items: [fromCuentas,
		        fromFechas,
		        fromTipoImpresion,
		        fromOrdenado
		        ]
		});	    
		fromReporteMayorAnalitico.doLayout();
	});	

	//-------------------------------------------------------------------------------------------------------------------------	

	//funcion que imprime los reportes
	function irImprimir()
	{
		var opcionimp = 'P';
		var valido = true;
		var ordenado = 'F';
		var cuentades = Ext.getCmp('cuenta_spides').getValue();
		var cuentahas = Ext.getCmp('cuenta_spihas').getValue();
		var fechades = Ext.getCmp('dtFechaDesde').getValue().format('Y-m-d');
		var fechahas = Ext.getCmp('dtFechaHasta').getValue().format('Y-m-d');
		
		if(Ext.getCmp('tipoimp').getValue()!=''){
			opcionimp=Ext.getCmp('tipoimp').getValue();
		}
		if(Ext.getCmp('graficoReporte').items.items[1].checked){
			ordenado = 'D';
		}
		if(cuentades=='' && cuentahas!='' || cuentades!='' && cuentahas==''){
			Ext.Msg.show({
				title:'Mensaje',
				msg:'El intervalo de Cuentas no es correcto!!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.INFO
			});
			valido = false;
		}
		if(cuentades>cuentahas){
			Ext.Msg.show({
				title:'Mensaje',
				msg:'El intervalo de Cuentas no es correcto!!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.INFO
			});
			valido = false;
		}
		if(fechades>fechahas){
			Ext.Msg.show({
				title:'Mensaje',
				msg:'El intervalo de Fechas no es correcto!!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.INFO
			});
			valido = false;
		}
		if(valido){
			var datos = "?txtfecdes="+fechades+"&rborden="+ordenado+"&txtfechas="+fechahas+"&tiporeporte="+"0"
			           +"&txtcuentades="+cuentades+"&txtcuentahas="+cuentahas
			if(opcionimp=='P'){
				pagina="reportes/sigesp_spi_rpp_mayor_analitico.php"+datos;
			}
			else if(opcionimp=='E'){
				pagina="reportes/sigesp_spi_rpp_mayor_analitico_excel.php"+datos;
			}
			window.open(pagina,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,resizable=yes,location=no");
		}
	}
