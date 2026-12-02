/**
 * 
 */
var fromReporteEjePreMenIng = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	
	//-------------------------------------------------------------------------------------

	//Datos para el tipo de Impresion
	var opcimp = [ [ 'PDF', 'P' ], 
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
	
	//formulario del nivel de cuentas
	var	fromNivelCuentas = new Ext.form.FieldSet({
			title:'Nivel de Cuentas',
			style: 'position:absolute;left:10px;top:10px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 58,
			items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:150px;top:10px',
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
					}]
	})
	
	//--------------------------------------------------------------------------------------------	
	
	//formulario de los meses
	var	fromMeses = new Ext.form.FieldSet({
			title:'Mes',
			style: 'position:absolute;left:10px;top:80px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 58,
			items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:150px;top:10px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 50,
							items: [{
									xtype: 'combo',
									fieldLabel: 'Mes',
									labelSeparator :'',
									id: 'AcumuladoHasta',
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
			style: 'position:absolute;left:10px;top:210px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 58,
			items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:150px;top:10px',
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
	
	//formulario del tipo de impresion
	var	fromTipoImpresion = new Ext.form.FieldSet({
			title:'Tipo de Impresion',
			style: 'position:absolute;left:10px;top:150px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 58,
			items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:150px;top:10px',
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
	fromReporteEjePreMenIng = new Ext.FormPanel({
		applyTo: 'formulario',
		width:600, //700
		height: 300,
		title: "<H1 align='center'>Ejecución Presupuestaria Mensual de Ingreso</H1>",
		frame:true,
		autoScroll:true,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', 
		items: [fromNivelCuentas,
		        fromMeses,
		        fromTipoImpresion,
		        fromTipoGrafico
		        ]
		});	
		fromTipoGrafico.hide();     
		fromReporteEjePreMenIng.doLayout();
	});	

	//-------------------------------------------------------------------------------------------------------------------------	

	//funcion que imprime los reportes
	function irImprimir()
	{
		var opcionimp = 'P';
		var pagina = '';
		var valido = true;
		if(Ext.getCmp('tipoimp').getValue()!=''){
			opcionimp=Ext.getCmp('tipoimp').getValue();
		}
		if(valido){
			var nivel = Ext.getCmp('nivelCtas').getValue();
			if(nivel==""){
				nivel='s1';
			}
			var mes = '01';
			if(Ext.getCmp('AcumuladoHasta').getValue()!=''){
				mes = Ext.getCmp('AcumuladoHasta').getValue();
			}
			var datos = "?cmbnivel="+nivel+"&cmbmesdes="+mes;
			if(opcionimp=='P'){
				pagina="reportes/sigesp_spi_rpp_ejecucion_financiera_mensual.php"+datos;
			}
			else if(opcionimp=='G'){
				if (Ext.getCmp('graficoReporte').items.items[0].checked){
					pagina = "reportes/sigesp_spi_rpp_ejecucion_financiera_mensual_torta.php"+datos;
				}
				if(Ext.getCmp('graficoReporte').items.items[1].checked){
					pagina = "reportes/sigesp_spi_rpp_ejecucion_financiera_mensual_barra.php"+datos;
				}
			}
			window.open(pagina,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,resizable=yes,location=no");
		}
	}
