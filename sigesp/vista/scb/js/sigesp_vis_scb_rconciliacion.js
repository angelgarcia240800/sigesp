///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 17-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de reporte conciliacion bancaria
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmDesprogPago = null;  //instancia del formulario de conciliacion bancaria
var gridConciliacion=null;
var Actualizar = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_rconciliacion.php'; //ruta del controlador

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 			INICIO DEL FORMULARIO CONCILIACION BANCARIA
//**********************************************************************************************************************************
	//Creando el campo de solicitudes a programar 
	var reConciliacion = Ext.data.Record.create([
						{name: 'codban'}, 
						{name: 'nomban'},
						{name: 'ctaban'},
						{name: 'mesano'}, 
						{name: 'salseglib'},
						{name: 'salsegbco'}
						]);

	var dsConciliacion =  new Ext.data.Store({
						reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reConciliacion)
					});
    						
	var cmConciliacion = new Ext.grid.ColumnModel([
						new Ext.grid.CheckboxSelectionModel(),
						{header: "<CENTER>C&#243;digo</CENTER>", align: 'center', width: 35, sortable: true, dataIndex: 'codban'},
						{header: "<CENTER>Banco</CENTER>", align: 'center', width: 80, sortable: true, dataIndex: 'nomban'},
						{header: "<CENTER>Cuenta</CENTER>", align: 'center', width: 80, sortable: true, dataIndex: 'ctaban'},
						{header: "<CENTER>Mes / Año</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'mesano'},
						{header: "<CENTER>Saldo Libro</CENTER>", align: 'right', width: 50, sortable: true, dataIndex: 'salseglib'},
						{header: "<CENTER>Saldo Banco</CENTER>", align: 'right', width: 50, sortable: true, dataIndex: 'salsegbco'},

					]);

	//creando datastore y columnmodel para la grid de solicitudes a programar
	 gridConciliacion = new Ext.grid.EditorGridPanel({
	 		width:885,
	 		height:380,
			frame:true,
			title:"<H1 align='center'>Conciliaci&#243;n</H1>",
			style: 'position:absolute;left:15px;top:15px',
			autoScroll:true,
     		border:true,
     		ds: dsConciliacion,
       		cm: cmConciliacion,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true, dataIndex:'check'}),
       		stripeRows: true,
      		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------	 
//**********************************************************************************************************************************
//Creacion del formulario
	var Xpos = ((screen.width/2)-(475));
	frmDesprogPago = new Ext.FormPanel({
	applyTo: 'formulario',
	width: 950,
	height: 460,
	title: "<H1 align='center'>Conciliaci&#243;n Bancaria</H1>",
	frame: true,
	autoScroll: true,
	style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
	items: [{
				xtype:"fieldset", 
		    	style: 'position:absolute;left:10px;top:5px',
		    	border:true,
		    	width: 918,
		    	cls :'fondo',
		    	height: 410,
				items: [gridConciliacion]
	 		}]
	});
	buscarConciliaciones();
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
	function buscarConciliaciones()
	{
		var JSONObject = {
				'operacion' : 'buscar_conciliaciones',
			}
		var ObjSon = JSON.stringify(JSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : ruta,
			params : parametros,
			method: 'POST',
			success: function ( resultado, request){
				Ext.Msg.hide();
				var datos = resultado.responseText;
				var objetoConciliaciones = eval('(' + datos + ')');
				if(objetoConciliaciones!=''){
					gridConciliacion.getStore().loadData(objetoConciliaciones);
				}
			}	
		});
	}
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
function irImprimir()
{
	var arrConciliaciones = gridConciliacion.getSelectionModel().getSelections(); 
	var total = arrConciliaciones.length;
	
	if(total > 0)
	{
		for (i=0; i < total; i++)
		{
			codban2 = arrConciliaciones[i].get('codban');
			nomban2 = arrConciliaciones[i].get('nomban');
			ctaban2 = arrConciliaciones[i].get('ctaban');
			mesano2 = arrConciliaciones[i].get('mesano');
			salseglib2 = arrConciliaciones[i].get('salseglib');
			salsegbco2 = arrConciliaciones[i].get('salsegbco');
		}
	}
	else
	{
		Ext.Msg.show({
		  title:'Mensaje',
		  msg:'Debe seleccionar al menos un registro',
		  buttons: Ext.Msg.OK,
		  icon: Ext.MessageBox.INFO
		  });
	}
			
	var JSONObject = 
	{
	  'codban' : codban2,
	  'nomban' : nomban2,
	  'ctaban' : ctaban2,
	  'mesano' : mesano2,
	  'salseglib' : salseglib2,
	  'salsegbco' : salsegbco2
	}
	var ObjSon = JSON.stringify(JSONObject);
	window.open("reportes/sigesp_scb_rpp_conciliacion_pdf.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
}
