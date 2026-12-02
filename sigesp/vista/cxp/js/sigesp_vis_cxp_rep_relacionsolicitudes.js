/**
 * 
 */
var formularioListados = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;
var acum=0;
var codpro='';
var arreglo='';
var rutacontroladorreporte = null;
Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
// CReacion de los botones de busqueda de solicitud de pago
	var botbusquedaDesdesolpago = new Ext.Button({
		id: 'botbusquedaDesdesolpago',
		iconCls: 'menubuscar',
		style:'position:absolute;left:230px;top:15px',
		listeners:{
            'click' : function(boton){
					CatalogoSolicitudPago('0','reprelacionndncdes');
           }
        }
	});

	var botbusquedaHastasolpago = new Ext.Button({
		id: 'botbusquedaHastasolpago',
		iconCls: 'menubuscar',
		style:'position:absolute;left:485px;top:15px',
		listeners:{
            'click' : function(boton){

					CatalogoSolicitudPago('0','reprelacionndnchas');
				
           }
        }
	});	
	
	//--------------------------------------------------------------------------------------------
	
	//Creacion del formulario
	var Xpos = ((screen.width/2)-(650/2)); //375
	var Ypos = ((screen.height/2)-(650/2));
	formularioListados = new Ext.FormPanel({
		applyTo: 'formulario',
		width:595, //700
		height: 120,
		title: "<H1 align='center'>Relación Consecutiva de Solicitudes de Ordenes de Pago</H1>",
		frame:true,
		autoScroll:true,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'position:absolute;margin-left:'+Xpos+'px;margin-top:25px;', 
		items: [
		{
			xtype:"fieldset", 
			title:'Solicitudes de Pago',
			style: 'position:absolute;left:5px;top:5px',
			border:true,
			width: 570,
			cls :'fondo',
			height: 65,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:45px;top:15px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Desde',
						id: 'solpagodes',
						width: 120,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusquedaDesdesolpago,
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:300px;top:15px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Hasta',
						id: 'solpagohas',
						width: 120,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusquedaHastasolpago]
		}
			   ]
	});	

	});	

	//-------------------------------------------------------------------------------------------------------------------------	
	
function irCancelar () 
{}
function irNuevo () 
{}
	
function irGuardar () 
{}	
function irBuscar () 
{}
function irEliminar () 
{}
function irAnular () 
{}
function irProcesar () 
{}
	
function irImprimir(){

		numsolde = Ext.getCmp('solpagodes').getValue();
		numsolhas = Ext.getCmp('solpagohas').getValue();

		var JSONObject = 
		{

			'numsolde'	   : numsolde,
			'numsolhas'	   : numsolhas,
			'tiporeporte'  : '0'
 		}
		var ObjSon = JSON.stringify(JSONObject);   
		window.open("reportes/sigesp_cxp_rpp_relacionsolicitudes.php?ObjSon="+ObjSon,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");	
	

}




