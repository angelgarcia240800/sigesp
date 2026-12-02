///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 21-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista validacion disponibilidad Financiera 
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmSeleccionFormatoCarOrd = null;  //instancia del formulario validacion disponibilidad financiera 
var Actualizar = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_conf_disponibilidad.php'; //ruta del controlador

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                            		INICIO DEL FORMULARIO VALIDACION DISPONIBILIDAD FINANCIERA
//**********************************************************************************************************************************	
	var tipo = 	[ 
				['NO VERIFICAR','N'], 
				['ADVERTIR Y PERMITIR','A'], 
				['BLOQUEAR','B']
				];	// arreglo que contiene los Documentos que se pueden controlar
	
	var sttipo = new Ext.data.SimpleStore({
		fields : [ 'etiqueta' , 'valor' ],
		data : tipo
	});
	
	var cmbtipo = new Ext.form.ComboBox({
		store:sttipo,
		fieldLabel:'Tipo',
		labelSeparator:'',
		editable:false,
		emptyText:'--- Seleccione ---',
		displayField:'etiqueta',
		valueField:'valor',
		id:'cmbtipo',
		width:150,
		typeAhead:true,
		triggerAction:'all',
		forceselection:true,
		binding:true,
		mode:'local',
		hiddenvalue:'',
		defaultvalue:''
	});
	//fin creando store para el combo tipo operacion
//----------------------------------------------------------------------------------------------------------------------------------
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmSeleccionFormatoCarOrd = new Ext.FormPanel({
	applyTo: 'formulario',
	width: 750,
	height: 90,
	title: "<H1 align='center'>Validaci&#243;n Disponibilidad Financiera</H1>",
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
					style:'position:absolute;left:255px;top:10px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:60,
							items: [cmbtipo]
						}]
					}]
	 		}]
	});		
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
function irGuardar(){
  	if(Ext.getCmp('cmbtipo').getValue()=='')
  	{
	  Ext.Msg.show({
		  title:'Mensaje',
		  msg:'Debe seleccionar un Tipo de Disponibilidad Financiera',
		  buttons: Ext.Msg.OK,
		  icon: Ext.MessageBox.INFO
		  });
	}
	else
	{
		var arregloJson = "{'operacion':'guardar_dispofinan','estvaldisfin':'"+Ext.getCmp('cmbtipo').getValue()+"'}";
		dispofinan= eval('(' + arregloJson + ')');
		ObjSon=Ext.util.JSON.encode(dispofinan);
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
							msg: 'Se ha guardado el Tipo de Disponibilidad Financiera con &#233;xito',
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
