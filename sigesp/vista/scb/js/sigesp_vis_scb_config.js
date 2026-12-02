///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 21-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista formato nº orden de pago
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmFormatoNumOrdPag = null;  //instancia del formulario de formato nº orden de pago
var Actualizar = null;
var DatosFor = "";
var ruta ='../../controlador/scb/sigesp_ctr_scb_conf.php'; //ruta del controlador

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                            			INICIO DEL FORMULARIO FORMATO Nº ORDEN DE PAGO
//**********************************************************************************************************************************
	function cargarFormato()
	{
		var myJSONObject ={
				"operacion": 'buscar_formato'	
		};
		var ObjSon=JSON.stringify(myJSONObject);
		//var ObjSon=Ext.util.JSON.encode(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : ruta,
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var numero = resultado.responseText;  
				if(numero!='')
				{
					limpiarFormulario(frmFormatoNumOrdPag);
					Ext.getCmp('numerordpag').setValue(numero);
				}
			}
		});
	}
	
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmFormatoNumOrdPag = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 750,
		height: 90,
		title: "<H1 align='center'>Configuraci&#243;n de Bancos</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
		items: [{
				xtype:"fieldset", 
		    	style: 'position:absolute;left:10px;top:5px',
		    	border:true,
		    	width: 720,
		    	cls :'fondo',
		    	height: 45,
				items: [{
						style:'position:absolute;left:190px;top:10px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:180,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Formato N&#176; Orden de Pago',
										name:'numerordpag',
										id:'numerordpag',		//ID INCORRECTO
										width:150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
									}]
							}]
						}]
	 			}]
	});
	cargarFormato();
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
function irGuardar(){
  	if(Ext.getCmp('numerordpag').getValue()=='')
  	{
	  Ext.Msg.show({
		  title:'Mensaje',
		  msg:'Debe tipear un Formato Nº Orden de Pago',
		  buttons: Ext.Msg.OK,
		  icon: Ext.MessageBox.INFO
	  });
	}
	else
	{
		var arregloJson = "{'operacion':'guardar_numordpag','numordpag':'"+Ext.getCmp('numerordpag').getValue()+"'}";
		fornumordpag= eval('(' + arregloJson + ')');
		ObjSon=Ext.util.JSON.encode(fornumordpag);
		parametros = 'ObjSon='+ObjSon;
		Ext.Ajax.request({
			url : ruta,
			params : parametros,
			method: 'POST',
			success: function ( resultado, request ){ 
				datos = resultado.responseText;
				switch(datos)
				{
					case '0': 
							Ext.Msg.show({
								title:'Mensaje',
								msg: 'Ha ocurrido un error, vuelva a intentar',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.ERROR
							});
							break;
					case '1': 
							Ext.Msg.show({
								title:'Mensaje',
								msg: 'Se ha guardado el Formato Nº Orden de Pago con &#233;xito',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.INFO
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
}
