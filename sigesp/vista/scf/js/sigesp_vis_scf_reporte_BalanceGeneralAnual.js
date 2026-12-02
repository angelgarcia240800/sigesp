/**
 * 
 */
var fromReporteBalanceGeneralAnual = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//Datos de los años
	var ano = [[ '2000', '2000' ],
	           [ '2001', '2001' ],
	           [ '2002', '2002' ],
	           [ '2003', '2003' ],
	           [ '2004', '2004' ],
	           [ '2005', '2005' ], 
	           [ '2006', '2006' ],
	           [ '2007', '2007' ],
	           [ '2008', '2008' ],
	           [ '2009', '2009' ],
	           [ '2010', '2010' ],
	           [ '2011', '2011' ],
	           [ '2012', '2012' ],
	           [ '2013', '2013' ],
	           [ '2014', '2014' ],
	           [ '2015', '2015' ],
	           [ '2016', '2016' ],
	           [ '2017', '2017' ],
	           [ '2018', '2018' ],
	           [ '2019', '2019' ],
	           [ '2020', '2020' ],
	];
		
	var stAno = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : ano
	});

	//-------------------------------------------------------------------------------------------------------------------------	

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

	//--------------------------------------------------------------------------------------------

	fieldset = new Ext.form.FieldSet({
		width: 415,
		height: 60,
		title: 'Mes y Año',
		style: 'position:absolute;left:30px;top:20px',
		cls :'fondo',
		items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:45px;top:10px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 40,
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
								emptyText: 'DICIEMBRE',
								listWidth: 100,
								width: 100,
							}]
						}]
				},
				{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:230px;top:10px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 40,
						items: [{
								xtype: 'combo',
								fieldLabel: 'Año',
								labelSeparator :'',
								id: 'ano',
								store : stAno,
								editable : false,
								displayField : 'col',
								valueField : 'tipo',
								typeAhead : true,
								triggerAction : 'all',
								mode : 'local',
								emptyText:'2000',
								listWidth:100,
								width:100
							}]
						}]
				}]
	})

	//--------------------------------------------------------------------------------------------

	//Creacion del formulario
	var Xpos = ((screen.width/2)-(300));
	var Ypos = ((screen.height/2)-(300));
	fromReporteBalanceGeneralAnual = new Ext.FormPanel({
		applyTo: 'formReporteBalanceGeneralAnual',
		width:500,
		height: 150,
		title: "<H1 align='center'>Reporte Balance General Anual</H1>",
		frame:true,
		autoScroll:true,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',   
		items: [fieldset]
		});	
		     
		fromReporteBalanceGeneralAnual.doLayout();
});	

	//-------------------------------------------------------------------------------------------------------------------------	
	
	function irCancelar(){
		limpiarFormulario(fromReporteBalanceGeneralAnual);
	}
	
	function irImprimir(){
		
		var cmbagno = '2000';
		var cmbmes = '12';
		if(Ext.getCmp('mes').getValue()!=''){
			cmbmes = Ext.getCmp('mes').getValue();
		}
		if(Ext.getCmp('ano').getValue()!=''){
			cmbagno = Ext.getCmp('ano').getValue();
		}
		pagina="reportes/sigesp_scf_rpp_balance_general_anual.php?cmbmes="+cmbmes;
		pagina=pagina+"&cmbagno="+cmbagno+"&tiporeporte="+"0";
		window.open(pagina,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
		irCancelar();
	}
	