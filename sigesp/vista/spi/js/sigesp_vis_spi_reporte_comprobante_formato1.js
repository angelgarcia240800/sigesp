/**
 * 
 */
var fromReporteComprobante = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;
var fecha = new Date();

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
		
	
	//-------------------------------------------------------------------------------------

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
		arrSetCampo:[{campo:'txtComprobanteDesde',valor:'comprobante'},
		             {campo:'txtComprobanteHasta',valor:'comprobante'}],
		numFiltroNoVacio: 1
	});
	
	var comcampocatcmp = new com.sigesp.vista.comCatalogoComprobante({
		idComponente:'cmpdos',
		reCatalogo: reCatComprobante,
		valorStatus:'',
		rutacontrolador:'../../controlador/scg/sigesp_ctr_scg_comcatcomprobante.php',
		parametros: "ObjSon={'operacion': 'buscarComprobantes'",
		validarCuenta: true,
		soloCatalogo: true,
		arrSetCampo:[{campo:'txtComprobanteHasta',valor:'comprobante'}],
		numFiltroNoVacio: 1
	});
	
	//Botones para la busqueda del intervalo de comprobante
	var botbusDesCmp = new Ext.Button({
		id: 'botbusquedaDesde',
		iconCls: 'menubuscar',
		style:'position:absolute;left:215px;top:15px',
		listeners:{
            'click' : function(boton){
				comcampocatcomprobante.mostrarVentana();
           }
        }
	});	

	var botbusHasCmp = new Ext.Button({
		id: 'botbusquedaHasta',
		iconCls: 'menubuscar',
		style:'position:absolute;left:485px;top:15px',
		listeners:{
            'click' : function(boton){
				comcampocatcmp.mostrarVentana();
           }
        }
	});	
	
	//--------------------------------------------------------------------------------------------

	var comcampocatprocededesde = new com.sigesp.vista.comCatalogoComprobante({
		idComponente:'prouno',
		reCatalogo: reCatComprobante,
		valorStatus:'',
		rutacontrolador:'../../controlador/scg/sigesp_ctr_scg_comcatcomprobante.php',
		parametros: "ObjSon={'operacion': 'buscarComprobantes'",
		validarCuenta: false,
		soloCatalogo: true,
		arrSetCampo:[{campo:'txtProcedeDesde',valor:'procede'},
		             {campo:'txtProcedeHasta',valor:'procede'}],
		numFiltroNoVacio: 1
	});
	
	var comcampocatprocedehasta = new com.sigesp.vista.comCatalogoComprobante({
		idComponente:'prodos',
		reCatalogo: reCatComprobante,
		valorStatus:'',
		rutacontrolador:'../../controlador/scg/sigesp_ctr_scg_comcatcomprobante.php',
		parametros: "ObjSon={'operacion': 'buscarComprobantes'",
		validarCuenta: false,
		soloCatalogo: true,
		arrSetCampo:[{campo:'txtProcedeHasta',valor:'procede'}],
		numFiltroNoVacio: 1
	});
	
	//Botones para la busqueda de procede
	var botbusDesPro = new Ext.Button({
		id: 'botbusquedaProDesde',
		iconCls: 'menubuscar',
		style:'position:absolute;left:215px;top:10px',
		listeners:{
            'click' : function(boton){
				comcampocatprocededesde.mostrarVentana();
           }
        }
	});	
	
	var botbusHasPro = new Ext.Button({
		id: 'botbusquedaProHasta',
		iconCls: 'menubuscar',
		style:'position:absolute;left:465px;top:10px',
		listeners:{
            'click' : function(boton){
            	comcampocatprocedehasta.mostrarVentana();
           }
        }
	});	
	
	//--------------------------------------------------------------------------------------------
	
	//formulario de los comprobantes
	var	fromComprobantes = new Ext.form.FieldSet({
			title:'Intervalo de Comprobante',
			style: 'position:absolute;left:10px;top:10px',
			border:true,
			width: 550,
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
									id: 'txtComprobanteDesde',
									width: 140,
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
				style: 'position:absolute;left:300px;top:15px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 30,
						items: [{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Hasta',
								id: 'txtComprobanteHasta',
								width: 140,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
							}]
						}]
    			},botbusHasCmp]
	})
	
	//--------------------------------------------------------------------------------------------	

	//formulario de las procedencia
	var fromIntervaloProcede = new Ext.form.FieldSet({
    		title:'Intervalo de Procede',
    		style: 'position:absolute;left:10px;top:230px',
    		border:true,
    		width: 550,
    		cls :'fondo',
    		height: 60,
    		items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:25px;top:10px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 35,
							items: [{
									xtype: 'textfield',
									labelSeparator :'',
									fieldLabel: 'Desde',
									id: 'txtProcedeDesde',
									width: 140,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
								}]
							}]
    			},botbusDesPro,
    			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:280px;top:10px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 30,
						items: [{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Hasta',
								id: 'txtProcedeHasta',
								width: 140,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
							}]
						}]
    			},botbusHasPro]
  	})
	
	//--------------------------------------------------------------------------------------------	
	
	//formulalrio de  la fechas 
	var	fromFechas = new Ext.form.FieldSet({
			title:'Intervalo de Fechas',
			style: 'position:absolute;left:10px;top:90px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 58,
			items:[{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:30px;top:10px',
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
				style: 'position:absolute;left:300px;top:10px',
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
			style: 'position:absolute;left:10px;top:160px',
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
	
	//Creacion del formulario principal
	var Xpos = ((screen.width/2)-(340)); //375
	var Ypos = ((screen.height/2)-(600/2));
	fromReporteComprobante = new Ext.FormPanel({
		applyTo: 'formulario',
		width:600, //700
		height: 380,
		title: "<H1 align='center'>Listado de Comprobante</H1>",
		frame:true,
		autoScroll:true,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', 
		items: [fromComprobantes,
		        fromFechas,
		        fromOrdenado,
		        fromIntervaloProcede,
		        {
				xtype: 'hidden',
				id: 'formato',
				binding:true,
				defaultvalue:'',
				value: ''
				}] 
		});	    
		fromReporteComprobante.doLayout();
		buscarFormato();
	});	

	//-------------------------------------------------------------------------------------------------------------------------	

	//funcion que busca el formato del reporte que corresponde
	function buscarFormato()
	{
		var myJSONObject =
		{
			'operacion': 'buscarFormato',
			'sistema'  : 'SPI',
			'seccion'  : 'REPORTE',
			'variable' : 'COMPROBANTE_FORMATO1',
			'valor'	   : 'sigesp_spi_rpp_comprobante_formato1.php',
			'tipo'	   : 'C'
		};	
		var ObjSon=Ext.util.JSON.encode(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: '../../controlador/spg/sigesp_ctr_spg_mod_comprobante.php',
			params: parametros,
			method: 'POST',
			success: function (result, request)
			{ 
				formato = result.responseText;	
				Ext.getCmp('formato').setValue(formato);
			},
			failure: function (result, request){ 
				Ext.MessageBox.alert('Error', 'error al accesar al sistema.'); 
			}
		});
	}
	
	//funcion que imprime los reportes
	function irImprimir()
	{
		var valido = true;
		var ordenado = 'F';
		var formato = Ext.getCmp('formato').getValue();
		var cmpdes = Ext.getCmp('txtComprobanteDesde').getValue();
		var cmphas = Ext.getCmp('txtComprobanteHasta').getValue();
		var procdes = Ext.getCmp('txtProcedeDesde').getValue();
		var prochas = Ext.getCmp('txtProcedeHasta').getValue();
		var fechades = Ext.getCmp('dtFechaDesde').getValue().format('Y-m-d');
		var fechahas = Ext.getCmp('dtFechaHasta').getValue().format('Y-m-d');
		
		if(Ext.getCmp('graficoReporte').items.items[1].checked){
			ordenado = 'D';
		}
		if(cmpdes=='' && cmphas!='' || cmpdes!='' && cmphas==''){
			Ext.Msg.show({
				title:'Mensaje',
				msg:'El intervalo de Comprobante no es correcto!!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.INFO
			});
			valido = false;
		}
		if(procdes=='' && prochas!='' || procdes!='' && prochas==''){
			Ext.Msg.show({
				title:'Mensaje',
				msg:'El intervalo de Procedencia no es correcto!!!',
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
			pagina="reportes/"+formato+"?txtcompdes="+cmpdes+"&txtcomphas="+cmphas+"&txtprocdes="+procdes
			      +"&txtprochas="+prochas+"&txtfecdes="+fechades+"&rborden="+ordenado+"&txtfechas="+fechahas
			      +"&tiporeporte="+"0";
			window.open(pagina,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,resizable=yes,location=no");
		}
	}