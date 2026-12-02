///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 21-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista seleccion formato carta orden
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmSeleccionFormatoCarOrd = null;  //instancia del formulario seleccion formato carta orden
var Actualizar = null;
var DatosFor = "";
var ComboFormato = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_select_cartaorden.php'; //ruta del controlador

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                            			INICIO DEL FORMULARIO SELECCION DE FORMATO CARTA ORDEN
//**********************************************************************************************************************************
	function llenarComboFormato()
	{
		var myJSONObject ={
				"operacion": 'catalogocomboformato'	
		};	
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : ruta,
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var datosm = resultado.responseText;  
				if(datosm!='')
				{
					var DatosFor = eval('(' + datosm + ')');
					dsFormato.loadData(DatosFor);
					//Ext.getCmp('cmbcodigo').setValue('CH');
				}
			}
		});
	}

	var reFormato = Ext.data.Record.create([
		{name:'codigo'},
		{name:'nombre'}
	]);
	
	var dsFormato =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "codigo"},reFormato)
	});
	
	var ComboFormato = new Ext.form.ComboBox({
		store:dsFormato,
		fieldLabel:'Formato de Impresi&#243;n de Carta Orden',
		labelSeparator:'',
		editable:false,
		emptyText:'--- Seleccione ---',
		displayField:'nombre',
		valueField:'codigo',
		id:'cmbcodigo',
		width:150,
		typeAhead:true,
		triggerAction:'all',
		forceselection:true,
		binding:true,
		mode:'local'
	});
	//fin creando store para el combo tipo operacion
//----------------------------------------------------------------------------------------------------------------------------------
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmSeleccionFormatoCarOrd = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 750,
		height: 90,
		title: "<H1 align='center'>Selecci&#243;n de Formato de Impresi&#243;n de Carta Orden</H1>",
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
						style:'position:absolute;left:160px;top:10px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:240,
								items: [ComboFormato]
							}]
						}]
	 		}]
	});	
	llenarComboFormato();
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
function irGuardar(){
  	if(Ext.getCmp('cmbcodigo').getValue()=='')
  	{
	  Ext.Msg.show({
		  title:'Mensaje',
		  msg:'Debe seleccionar un Formato de Impresi&#243;n de la Carta Orden',
		  buttons: Ext.Msg.OK,
		  icon: Ext.MessageBox.INFO
		  });
	}
	else
	{
		var arregloJson = "{'operacion':'guardar_cartaorden','codigo':'"+Ext.getCmp('cmbcodigo').getValue()+"'}";
		cartaorden= eval('(' + arregloJson + ')');
		ObjSon=Ext.util.JSON.encode(cartaorden);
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
							msg: 'Se ha guardado la Carta Orden con &#233;xito',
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
