/**
 * 
 */
var formularioListados = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;
var acum=0;
var codpro='';
var arreglo='';
Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//-------------------------------------------------------------------------------------------------------------------------	
	//Datos del combo mes
	var mes = [ [ 'Enero', 'Ene' ], 
	            [ 'Febrero', 'Feb'],
	            [ 'Marzo', 'Mar'],
	            [ 'Abril', 'Abr'],
	            [ 'Mayo', 'May'],
	            [ 'Junio', 'Jun'],
	            [ 'Julio', 'Jul'],
	            [ 'Agosto', 'Agos'],
	            [ 'Septiembre', 'Sep'],
	            [ 'Octubre', 'Oct'],
	            [ 'Noviembre', 'Nov'],
	            [ 'Diciembre', 'Dic'], ];
	
	var stmes = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : mes
	});

	var anno = [ [ '2000'], 
	            [ '2001'],
	            [ '2002'],
	            [ '2003'],
	            [ '2004'],
	            [ '2005'],
	            [ '2006'],
	            [ '2007'],
	            [ '2008'],
	            [ '2009'],
	            [ '2010'],
	            [ '2011'],
	            [ '2011'],
	            [ '2012'],
	            [ '2013'],
	            [ '2014'],
	            [ '2015'],
	            [ '2016'],
	            [ '2017'],
	            [ '2018'],
	            [ '2019'],
	            [ '2020'], ];
	
	var stanno = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : anno
	});
	
	//--------------------------------------------------------------------------------------------
	
	//Creacion del formulario
	var Xpos = ((screen.width/2)-(650/2)); //375
	var Ypos = ((screen.height/2)-(650/2));
	formularioListados = new Ext.FormPanel({
		applyTo: 'formulario',
		width:600, //700
		height: 170,
		title: "<H1 align='center'>Declaracion de Salarios y Otras Remuneraciones</H1>",
		frame:true,
		autoScroll:true,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'position:absolute;margin-left:'+Xpos+'px;margin-top:25px;', 
		items: [{
			xtype:"fieldset", 
			title:'',
			style: 'position:absolute;left:5px;top:5px',
			border:true,
			width: 570,
			cls :'fondo',
			height: 95,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:45px;top:35px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
	    				xtype: 'combo',
						fieldLabel: 'Desde',
						labelSeparator :'',
						id: 'periodomes',
						store : stmes,
						editable : false,
						displayField : 'col',
						valueField : 'tipo',
						typeAhead : true,
						triggerAction : 'all',
						mode : 'local',
						emptyText:'Seleccione',
						listWidth:150,
						width:97

    					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:300px;top:35px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
	    				xtype: 'combo',
						fieldLabel: 'Hasta',
						labelSeparator :'',
						id: 'periodomes2',
						store : stmes,
						editable : false,
						displayField : 'col',
						valueField : 'tipo',
						typeAhead : true,
						triggerAction : 'all',
						mode : 'local',
						emptyText:'Seleccione',
						listWidth:150,
						width:97
    					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:165px;top:65px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
	    				xtype: 'combo',
						fieldLabel: 'A&ntilde;o',
						labelSeparator :'',
						id: 'periodoanno',
						store : stanno,
						editable : false,
						displayField : 'col',
						valueField : 'tipo',
						typeAhead : true,
						triggerAction : 'all',
						mode : 'local',
						emptyText:'Seleccione',
						listWidth:150,
						width:97
    					}]
				}]
			}]  
		}]
	});	

	});	

	//-------------------------------------------------------------------------------------------------------------------------	
	
function irImprimir(){


}


	
	
	
	function irCancelar()
	{}
	function irNuevo()
	{}
	function irGuardar()
	{}
	function irBuscar()
	{}
	function irEliminar()
	{}
	function irAnular()
	{}
	function irProcesar()
	{}




