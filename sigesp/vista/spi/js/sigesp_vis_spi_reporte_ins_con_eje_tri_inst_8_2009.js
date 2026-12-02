/**
 * 
 */
var fromReporteConEjeTriIngFueFin = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	
	//-------------------------------------------------------------------------------------

	//Datos para el tipo de Impresion
	var opcimp = [ [ 'PDF', 'P' ], 
	               [ 'EXCEL', 'E' ]];
	
	var stOpcimp = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : opcimp
	});
	
	//-------------------------------------------------------------------------------------	
	
	//Datos de los Trimestre
	var trimestres = [ [ 'Enero-Marzo', '0103' ],
			           [ 'Abril-Junio', '0406' ],
			           [ 'Julio-Septiembre', '0709' ],
			           [ 'Octubre-Diciembre', '1012' ]];
	
	var stTrimestres = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : trimestres
	});
	
	//--------------------------------------------------------------------------------------------	
	
	//formulario de los trimestre
	var	fromTrimestre = new Ext.form.FieldSet({
			title:'Seleccione Trimestre',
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
									fieldLabel: 'Trimestre',
									labelSeparator :'',
									id: 'trimestre',
									store : stTrimestres,
									editable : false,
									displayField : 'col',
									valueField : 'tipo',
									triggerAction : 'all',
									mode : 'local',
									emptyText:'Enero-Marzo',
									listWidth:150,
									width:150,
								}]
							}]
					}]
	})

	//--------------------------------------------------------------------------------------------
	
	//formulario del tipo de la impresion (pdf-excel)
	var	fromTipoImpresion = new Ext.form.FieldSet({
			title:'Tipo de Impresion',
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
	fromReporteConEjeTriIngFueFin = new Ext.FormPanel({
		applyTo: 'formulario',
		width:600, 
		height: 200,
		title: "<H1 align='center'>Consolidado de Ejecución Trimestral de Ingresos Financieros</H1>",
		frame:true,
		autoScroll:true,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', 
		items: [fromTrimestre,
		        fromTipoImpresion
		        ]
		});	     
		fromReporteConEjeTriIngFueFin.doLayout();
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
			var trimestre = '0103';
			if(Ext.getCmp('trimestre').getValue()!=''){
				trimestre = Ext.getCmp('trimestre').getValue();
			}
			var datos = "?trimestre="+trimestre;
			if(opcionimp=='P'){
				pagina="reportes/sigesp_spi_rpp_instructivo_consolidado_ejecucion_trimestral_inst_08_2009.php"+datos;
			}
			else if(opcionimp=='E'){
				pagina = "reportes/sigesp_spi_rpp_instructivo_consolidado_ejecucion_trimestral_inst_08_2009_excel.php"+datos;
			}
			window.open(pagina,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,resizable=yes,location=no");
		}
	}
