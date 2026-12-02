///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 18-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de comprobante de retencion 1x1000 entes publicos
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmRetenciones1x1000 = null;  //instancia del formulario de comprobante de retencion 1x1000 entes publicos
var Actualizar = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_retenciones_1x1000.php'; //ruta del controlador

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                            INICIO DEL FORMULARIO COMPROBANTE DE RETENCION 1x1000 ENTES PUBLICOS
//**********************************************************************************************************************************
	//creando store para la tipo fecha
	var fecha = [
				['ENERO','01'],
				['FEBRERO','02'], 
				['MARZO','03'],
				['ABRIL','04'],
				['MAYO','05'],
				['JUNIO','06'],
				['JULIO','07'],
				['AGOSTO','08'],
				['SEPTIEMBRE','09'],
				['OCTUBRE','10'],
				['NOVIEMBRE','11'],
				['DICIEMBRE','12'],
				]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stfecha = new Ext.data.SimpleStore({
	//fin creando store para el combo fecha
		fields : ['etiqueta','valor'],
		data : fecha
	});

	//creando objeto combo fecha
	var cmbfecha = new Ext.form.ComboBox({
		store : stfecha,
		fieldLabel : 'Mes',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		value: new Date().format('m'),
		id : 'fecha',
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmRetenciones1x1000 = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 750,
		height: 100,
		title: "<H1 align='center'>Reporte de Retenciones 1x1000 Entes P&#250;blicos</H1>",
		frame: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
		items: [{
				xtype:"fieldset", 
				style: 'position:absolute;left:12px;top:5px',
				border:true,
				width: 715,
				cls :'fondo',
				height: 55,
				items: [{
						style:'position:absolute;left:100px;top:15px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:50,
								items: [cmbfecha]
							}]
						},
						{				
						style:'position:absolute;left:420px;top:15px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:50,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Año',
										name:'año',
										id:'año',
										value: new Date().format('Y'),
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										disabled:true,
										allowBlank:true
									}]
								}]
						}]
	 			}]
	});	
	ValidacionSeguridad();
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
	function ValidacionSeguridad()
	{
		var arregloJson = "{'operacion':'validar_seguridad'}";
		validar= eval('(' + arregloJson + ')');
		ObjSon=Ext.util.JSON.encode(validar);
		parametros = 'ObjSon='+ObjSon;
		Ext.Ajax.request({
			url : ruta,
			params : parametros,
			method: 'POST',
			success: function ( resultado, request )
			{ 
				datos = resultado.responseText;
				switch(datos)
				{
					case '0': 
							Ext.Msg.show({
							title:'Mensaje',
							msg: 'Este Reporte esta configurado para ser generado en el Modulo Cuentas Por Pagar',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.WARNING,
							fn: function ()
							{	
								location.href='sigesp_vis_scb_inicio.html';
							}
						});
					break;
				}
			},
			failure: function ( result, request)
			{ 
				Ext.MessageBox.alert('Error','Ha ocurrido un error en la operaci&#243;n, por favor intente de nuevo'); 
			} 
		});
	}
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
function irImprimir(){
	 
	
	if(Ext.getCmp('orden').items.items[0].checked)
	{
		orden = Ext.getCmp('orden').items.items[0].inputValue;
	}
	else if (Ext.getCmp('orden').items.items[1].checked)
	{
		orden = Ext.getCmp('orden').items.items[1].inputValue;
	}
	else if(Ext.getCmp('orden').items.items[2].checked)	
	{
		orden = Ext.getCmp('orden').items.items[2].inputValue;
	}
	obtenerMensaje('procesar','','Buscando Datos');
	var JSONObject = {
		'operacion'    : 'buscarBeneReporte',
		'ced_benedesde' : Ext.getCmp('ced_benedesde').getValue(),
		'ced_benehasta' : Ext.getCmp('ced_benehasta').getValue(),
		'orden'         : orden
	}			
	var ObjSon = JSON.stringify(JSONObject);
	var parametros = 'ObjSon='+ObjSon; 
	Ext.Ajax.request({
		url : '../../controlador/rpc/sigesp_ctr_rpc_reporteBeneficiarios.php',
		params : parametros,
		method: 'POST',
		success: function ( resultado, request){
			Ext.Msg.hide();
			var datos = resultado.responseText;
			if (datos!=''){		    	
				abrirVentana(datos);
			}   
			else
			{
				Ext.MessageBox.alert('Mensaje', 'No existen datos para imprimir');  
			}
		}	
	});
}

