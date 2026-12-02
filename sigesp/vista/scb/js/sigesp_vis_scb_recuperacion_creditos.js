///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 18-11-2012
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de desprogramacion de pagos
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmCobranzaRC = null;  //instancia del formulario de desprogramacion de pagos
var gridCobranza=null;
var Actualizar = null;
barraherramienta = true;
Ext.onReady(function(){
	
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 		INICIO DEL FORMULARIO COBRANZA - RECUPERACION DE CREDITOS
//**********************************************************************************************************************************
	//Creando el campo de solicitudes a programar 
	var reCobranza = Ext.data.Record.create([
						{name: 'documento'}, 		//ID INCORRECTO
						{name: 'banco'},			//ID INCORRECTO
						{name: 'cuenta'},			//ID INCORRECTO
						{name: 'operacion'}			//ID INCORRECTO
						]);

	var dsCobranza =  new Ext.data.Store({
						reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reCobranza)
					});
    						
	var cmCobranza = new Ext.grid.ColumnModel([
						new Ext.grid.CheckboxSelectionModel(),
						{header: "<CENTER>Documento</CENTER>", width: 50, sortable: true, dataIndex: 'documento'},
						{header: "<CENTER>Banco</CENTER>", width: 60, sortable: true, dataIndex: 'banco'},
						{header: "<CENTER>Cuenta Bancaria</CENTER>", width: 80, sortable: true, dataIndex: 'cuenta'},
						{header: "<CENTER>Operaci&#243;n</CENTER>", width: 60, sortable: true, dataIndex: 'operacion'}

					]);

	//creando datastore y columnmodel para la grid de solicitudes a programar
	 gridCobranza = new Ext.grid.EditorGridPanel({
	 		width:900,
	 		height:250,
			frame:true,
			title:"<H1 align='center'>Cobranza</H1>",
			style: 'position:absolute;left:15px;top:70px',
			autoScroll:true,
     		border:true,
     		ds: dsCobranza,
       		cm: cmCobranza,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------	 
//********************************************************************************************************************************
//Creacion del formulario
	var Xpos = ((screen.width/2)-(475));
	frmCobranzaRC = new Ext.FormPanel({
	applyTo: 'formulario',
	width: 970,
	height: 410,
	title: "<H1 align='center'>Cobranza - Recuperaci&#243;n de Cr&#233;ditos</H1>",
	frame: true,
	autoScroll: true,
	style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
	items: [{
			xtype:"fieldset", 
			style: 'position:absolute;left:10px;top:10px',
			border:true,
			width: 935,
			cls :'fondo',
			height: 350,
			items:[{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:780px;top:20px',
					border:false,
					items:[{
							layout:"form",
							border:false,
							items:[{					
									xtype: 'button',
									labelSeparator :'',
									fieldLabel: '',
									id: 'btnCargarDoc',
									text: 'Cargar Documentos',
									width: 300,
									height: 300,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									iconCls: 'menubuscar',
									handler: function(){
										alert("Debe cargar los documentos en la grid");
										}
									}]
							}]
					},gridCobranza]
			}]
		});			
	irNuevo();
});
//-------------------------------------------------------------------------------------------------------------------------------        
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
function irCancelar(){
	limpiarFormulario(frmCobranzaRC);
	gridCobranza.store.removeAll();

}

function irNuevo(){
	limpiarFormulario(frmCobranzaRC);
	//Ext.getCmp('codope').setValue('NC');
}

function irBuscar(){
	
}

function irGuardar(){
	var cadjson = '';
	if(Actualizar == null) {
		cadjson = getItems(frmCobranzaRC,'incluir','N',null,null);
	} 
    else {
    	cadjson = getItems(frmCobranzaRC,'actualizar','N',null,null);
    }	
	try {
		var objjson = Ext.util.JSON.decode(cadjson);
		if (typeof(objjson) == 'object') {
			var parametros = 'ObjSon=' + cadjson;
			Ext.Ajax.request({ 
				url : '../../controlador/rpc/sigesp_ctr_rpc_beneficiario.php',
				params : parametros,
				method: 'POST',
				success: function ( result, request){
					var codigo = result.responseText;
					if(String.trim(codigo) == '1'){
						Ext.Msg.show({
							title:'Mensaje',
							msg: exitoguardar,
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						    });
						limpiarFormulario(frmCobranzaRC);
						Actualizar=null;
					}
					else
					{
						Ext.Msg.show({
							title:'Mensaje',
							msg: errorguardar,
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.ERROR
						 });
					}
				}	
			});
		}
	}	
	catch(e){
		//alert('Verifique los datos, esta insertando caracteres invalidos '+e);
	}	
}

function irEliminar(){
	
	function respuesta(btn){
		if(btn=='yes'){
			var cadjson = getItems(frmCobranzaRC,'eliminar','N',null,null);
			try {
				var objjson = Ext.util.JSON.decode(cadjson);
				if (typeof(objjson) == 'object') {
					var parametros = 'ObjSon=' + cadjson;
					Ext.Ajax.request({
						url : '../../controlador/rpc/sigesp_ctr_rpc_beneficiario.php',
						params : parametros,
						method: 'POST',
						success: function ( result, request){
							var codigo = result.responseText;
							if(String.trim(codigo) == '1'){
								Ext.Msg.show({
									title:'Mensaje',
									msg: 'Registro eliminado con &#233;xito',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.INFO
								    });
								limpiarFormulario(frmCobranzaRC);
								Actualizar=null;
							}
							else{
								Ext.Msg.show({
									title:'Mensaje',
									msg: 'Error al tratar de eliminar el registro <br>',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.ERROR
								    });
							}							
						}	
					});
				}
			}
			catch(e){
				alert('error'+e);
			}
		}
	}	
	if(Actualizar){
		  Ext.MessageBox.confirm('Confirmar', '&#191;Desea eliminar este registro&#63;', respuesta);
	}
	else{
		Ext.Msg.show({
				title:'Mensaje',
				msg: 'El registro debe estar guardado para poder eliminarlo, verifique por favor',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
		}); 
	}
}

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

