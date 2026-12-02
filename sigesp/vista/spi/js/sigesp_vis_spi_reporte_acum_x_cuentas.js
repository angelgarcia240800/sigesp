/**
 * 
 */
var fromReporteAcumxCuentas = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;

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
	               [ 'EXCEL', 'E' ],
	               [ 'GRÁFICOS', 'G' ]];
	
	var stOpcimp = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : opcimp
	});
	
	//-------------------------------------------------------------------------------------
	
	//Datos del nivel de cuentas
	var nivelcuentas = [ [ '1', '1' ], 
	                     [ '2', '2' ],
			             [ '3', '3' ],
			             [ '4', '4' ],
			             [ '5', '5' ],
			             [ '6', '6' ],
			             [ '7', '7' ]];
	
	var stNivelcuentas = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : nivelcuentas
	});
	
	//-------------------------------------------------------------------------------------	
	
	//Datos de los meses
	var meses = [ [ 'Enero', '01' ], 
	              [ 'Febrero', '02' ],
			      [ 'Marzo', '03' ],
			      [ 'Abril', '04' ],
			      [ 'Mayo', '05' ],
			      [ 'Junio', '06' ],
			      [ 'Julio', '07' ],
			      [ 'Agosto', '08' ],
			      [ 'Septiembre', '09' ],
			      [ 'Octubre', '10' ],
			      [ 'Noviembre', '11' ],
			      [ 'Diciembre', '12' ]];
	
	var stMeses = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : meses
	});
	
	//--------------------------------------------------------------------------------------------
	
	//formulario de las cuentas
	var	fromCuentas = new Ext.form.FieldSet({
			title:'Intervalo de Cuentas',
			style: 'position:absolute;left:10px;top:10px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 58,
			items:[comcampocatcuentaspidesde.fieldsetCatalogo,
			       comcampocatcuentaspihasta.fieldsetCatalogo]
	})
	
	//--------------------------------------------------------------------------------------------
	
	//formulario del nivel y sub-nivel de las cuentas
	var	fromNivelCuentas = new Ext.form.FieldSet({
			title:'Nivel de Cuentas',
			style: 'position:absolute;left:10px;top:80px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 58,
			items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:40px;top:10px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 50,
							items: [{
									xtype: 'combo',
									fieldLabel: 'Nivel',
									labelSeparator :'',
									id: 'nivelCtas',
									store : stNivelcuentas,
									editable : false,
									displayField : 'col',
									valueField : 'tipo',
									triggerAction : 'all',
									mode : 'local',
									emptyText:'----Seleccione----',
									listWidth:150,
									width:150,
								}]
							}]
					},
					{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:285px;top:10px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 100,
							items: [{
									xtype: 'checkbox',
									labelSeparator :'',
									fieldLabel: 'Sub-Niveles',
									id: 'subniveles',
									inputValue:1,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'0',
									allowBlank:true
								}]
							}]
					}]
	})
	
	//--------------------------------------------------------------------------------------------	
	
	//formulario de los meses
	var	fromMeses = new Ext.form.FieldSet({
			title:'Mes',
			style: 'position:absolute;left:10px;top:150px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 58,
			items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:40px;top:10px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 50,
							items: [{
									xtype: 'combo',
									fieldLabel: 'Hasta',
									labelSeparator :'',
									id: 'meses',
									store : stMeses,
									editable : false,
									displayField : 'col',
									valueField : 'tipo',
									triggerAction : 'all',
									mode : 'local',
									emptyText:'Enero',
									listWidth:150,
									width:150,
								}]
							}]
				}]
	})

	//--------------------------------------------------------------------------------------------	
	
	//formulario del tipo de grafico
	var	fromTipoGrafico = new Ext.form.FieldSet({ 
			title:'Gráficos',
			style: 'position:absolute;left:10px;top:290px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 58,
			items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:40px;top:10px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 50,
							items: [{
									xtype: "radiogroup",
									fieldLabel: '',
									labelSeparator:"",	
									columns: [100,100],
									id:'graficoReporte',
									binding:true,
									hiddenvalue:'',
									defaultvalue:0,
									allowBlank:true,
									items: [
									        {boxLabel: 'Torta', name: 'tipo_grafico',inputValue: '1',checked:true},
									        {boxLabel: 'Barras', name: 'tipo_grafico', inputValue: '0'}
									        ]
								}]
							}]
					}]
	})

	//--------------------------------------------------------------------------------------------
	
	//formulario del tipo de Impresion
	var	fromTipoImpresion = new Ext.form.FieldSet({
			title:'Tipo de Impresion',
			style: 'position:absolute;left:10px;top:220px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 58,
			items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:40px;top:10px',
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
									listeners: {
										'select': function(){	
											if(this.getValue()=='G'){
												fromTipoGrafico.show();
												//DESBLOQUEAR
											}
											else{
												fromTipoGrafico.hide();//BLOQUEAR
											}
										}
									}
								}]
							}]
					}]
	})
	
	//--------------------------------------------------------------------------------------------
	
	//Creacion del formulario principal
	var Xpos = ((screen.width/2)-(340)); //375
	var Ypos = ((screen.height/2)-(600/2));
	fromReporteAcumxCuentas = new Ext.FormPanel({
		applyTo: 'formulario',
		width:600, //700
		height: 350,
		title: "<H1 align='center'>Acumulado por Cuentas</H1>",
		frame:true,
		autoScroll:true,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', 
		items: [fromCuentas,
		        fromNivelCuentas,
		        fromMeses,
		        fromTipoImpresion,
		        fromTipoGrafico
		        ]
		});	
		fromTipoGrafico.hide();     
		fromReporteAcumxCuentas.doLayout();
	});	

	//-------------------------------------------------------------------------------------------------------------------------	

	//funcion que imprime los reportes
	function irImprimir()
	{
		var opcionimp = 'P';
		var valido = true;
		var cuentades = Ext.getCmp('cuenta_spides').getValue();
		var cuentahas = Ext.getCmp('cuenta_spihas').getValue();
		if(Ext.getCmp('tipoimp').getValue()!=''){
			opcionimp=Ext.getCmp('tipoimp').getValue();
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
		if(valido){
			var nivel = Ext.getCmp('nivelCtas').getValue();
			if(nivel==""){
				nivel='s1';
			}
			var subniveles = '0';
			if(Ext.getCmp('subniveles').checked){ //Estatus Emitida
				subniveles = '1';
			}
			var meshas = '01';
			if(Ext.getCmp('meses').getValue()!=''){
				meshas = Ext.getCmp('meses').getValue();
			}
			var datos = "?cmbnivel="+nivel+"&cmbmeshas="+meshas
				       +"&tiporeporte="+"0"+"&checksubniv="+subniveles+"&cuentadesde="+cuentades+"&cuentahasta="+cuentahas
			if(opcionimp=='P'){
				pagina="reportes/sigesp_spi_rpp_acum_x_cuenta.php"+datos;
			}
			else if(opcionimp=='E'){
				pagina="reportes/sigesp_spi_rpp_acum_x_cuenta_excel.php"+datos;
			}
			else if(opcionimp=='G'){
				if (Ext.getCmp('graficoReporte').items.items[0].checked){
					pagina = "reportes/sigesp_spi_rpp_acum_x_cuenta_gtorta.php"+datos;
				}
				if(Ext.getCmp('graficoReporte').items.items[1].checked){
					pagina = "reportes/sigesp_spi_rpp_acum_x_cuenta_gbarra.php"+datos;
				}
			}
			window.open(pagina,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,resizable=yes,location=no");
		}
	}
