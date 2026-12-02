var formServicio        = null;
var cmpcampocatarticulo = null;
var cmpcampoproductosnc = null;
var rutaConfProd = '../../controlador/sfp/sigesp_ctr_sfp_serviciounspsc.php'; //ruta del controlador

salirAlterno = 'sigesp_vis_sfp_index_formulacion.php';
setSistemaVentana('SFP', 'sigesp_sfp_indicador.php');

Ext.onReady(function(){
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	
	//creando datastore y columnmodel para el catalogo de servicios
	var reservicio = Ext.data.Record.create([
						{name: 'codser'},
						{name: 'denser'},
						{name: 'codigo'},
						{name: 'descripcion'}
				]);
	
	var dsservicio =  new Ext.data.Store({
					reader: new Ext.data.JsonReader({
							root: 'raiz',             
							id: "id"   
							},reservicio)
	  			});
						
	var cmservicio = new Ext.grid.ColumnModel([
          				{header: "Codigo", width: 20, sortable: true,   dataIndex: 'codser'},
          				{header: "Denominacion", width: 40, sortable: true, dataIndex: 'denser'}
				]);
	
	
	//componente campocatalogo para el campo servicio
	cmpcampocatarticulo = new com.sigesp.vista.comCampoCatalogo({
							titvencat: 'Catalogo de Servicios',
							anchoformbus: 450,
							altoformbus:130,
							anchogrid: 450,
							altogrid: 400,
							anchoven: 500,
							altoven: 500,
							datosgridcat: dsservicio,
							colmodelocat: cmservicio,
							rutacontrolador: rutaConfProd,
							parametros: "ObjSon={'operacion': 'catalogoServicio'",
							arrfiltro:[{etiqueta:'Codigo',id:'codseri',valor:'codser'},
									   {etiqueta:'Descripcion',id:'denseri',valor:'denser'}],
							posicion:'position:absolute;left:5px;top:0px',
							tittxt:'Servicio',
							idtxt:'codser',
							anchofieldset: 710,
							campovalue:'codser',
							anchoetiquetatext:100,
							anchotext:160,
							anchocoltext:0.40,
							idlabel:'denser',
							labelvalue:'denser',
							anchocoletiqueta:0.55,
							anchoetiqueta:350,
							tipbus:'P',
							binding:'C',
							hiddenvalue:'',
							defaultvalue:'',
							allowblank:false,
							datosadicionales: 1,
							camposoadicionales : [{tipo:'cadena',id:'codigo'},
							                      {tipo:'cadena',id:'descripcion'}]
	});
	//fin componente campocatalogo para el campo articulos
	
	//creando datastore y columnmodel para el catalogo de productosnc
	var reproductosnc = Ext.data.Record.create([
						{name: 'codigo'},
						{name: 'descripcion'}
				]);
	
	var dsproductosnc =  new Ext.data.Store({
					reader: new Ext.data.JsonReader({
							root: 'raiz',             
							id: "id"   
							},reproductosnc)
	  			});
						
	var cmproductosnc = new Ext.grid.ColumnModel([
          				{header: "Codigo", width: 20, sortable: true,   dataIndex: 'codigo'},
          				{header: "Denominacion", width: 40, sortable: true, dataIndex: 'descripcion'}
				]);
	//fin creando datastore y columnmodel para el catalogo de articulos
	
	//componente campocatalogo para el campo articulos
	cmpcampoproductosnc = new com.sigesp.vista.comCampoCatalogo({
							titvencat: 'Catalogo de Productos y Servicios Estandar de las Naciones Unidas',
							anchoformbus: 450,
							altoformbus:130,
							anchogrid: 450,
							altogrid: 400,
							anchoven: 500,
							altoven: 500,
							datosgridcat: dsproductosnc,
							colmodelocat: cmproductosnc,
							rutacontrolador: rutaConfProd,
							parametros: "ObjSon={'operacion': 'catalogoUNSPSC'",
							arrfiltro:[{etiqueta:'Codigo',id:'codigop',valor:'codigo'},
									   {etiqueta:'Descripcion',id:'descrip',valor:'descripcion'}],
							posicion:'position:absolute;left:5px;top:50px',
							anchofieldset: 710,
							tittxt:'Codigo UNSPSC',
							idtxt:'codigo',
							campovalue:'codigo',
							anchoetiquetatext:100,
							anchotext:100,
							anchocoltext:0.40,
							idlabel:'descripcion',
							labelvalue:'descripcion',
							anchocoletiqueta:0.55,
							anchoetiqueta:250,
							tipbus:'P',
							binding:'C',
							hiddenvalue:'',
							defaultvalue:'',
							allowblank:false
	});
	//fin componente campocatalogo para el campo articulos
		

	formServicio = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 750,
		height: 200,
		title: 'Configuracion Servicios - UNSPSC',
		frame:true,
		labelWidth:150,
		style:'position:absolute;margin-left:'+((screen.width/2)-(750/2))+'px;margin-top:100px;',
		items: [cmpcampocatarticulo.fieldsetCatalogo,
		        cmpcampoproductosnc.fieldsetCatalogo]
	});
});

function nuevoProducto(){
	limpiarFormulario(formServicio);
	gridreintegro.store.removeAll();
}

var banderaNuevo=true;
var nuevoPersonalizado = nuevoProducto;

function grabarConfServicio(){
	
	var cadjson = getItems(formServicio,'grabarConf','N',null,null);
	try {
		var objjson = Ext.util.JSON.decode(cadjson);
		if (typeof(objjson) == 'object') {
			var parametros = 'ObjSon=' + cadjson;
			Ext.Ajax.request({
				url: rutaConfProd,
				params: parametros,
				method: 'POST',
				success: function(resultad, request){
					var datos = resultad.responseText;
					if (datos == "1") {
						Ext.MessageBox.alert('Mensaje', 'Se registro exitosamente la configuraci&#243;n del servicio');
					}
					else {
						Ext.MessageBox.alert('Error', 'Ha ocurrido un error en la operaci&#243;n, por favor intente de nuevo');
					}
					limpiarFormulario(formServicio);
				},
				failure: function(result, request){
					Ext.MessageBox.alert('Error','No hay conexion, contacte al administrador del sistema');
				}
			});
		}
	}
	catch(e){
		//alert('error'+e);
	}
}
var banderaGrabar = true;
var grabarPersonalizado = grabarConfServicio;

function eliminarConfServicio(){
	
	var cadjson = getItems(formServicio,'eliminarConf','N',null,null);
	try {
		var objjson = Ext.util.JSON.decode(cadjson);
		if (typeof(objjson) == 'object') {
			var parametros = 'ObjSon=' + cadjson;
			Ext.Ajax.request({
				url: rutaConfProd,
				params: parametros,
				method: 'POST',
				success: function(resultad, request){
					var datos = resultad.responseText;
					if (datos == "1") {
						Ext.MessageBox.alert('Mensaje', 'Se elimino exitosamente la configuraci&#243;n del servicio');
					}
					else {
						Ext.MessageBox.alert('Error', 'Ha ocurrido un error en la operaci&#243;n, por favor intente de nuevo');
					}
					limpiarFormulario(formServicio);
				},
				failure: function(result, request){
					Ext.MessageBox.alert('Error','No hay conexion, contacte al administrador del sistema');
				}
			});
		}
	}
	catch(e){
		//alert('error'+e);
	}
}
var banderaEliminar = true;
var eliminarPersonalizado = eliminarConfServicio;

var banderaCatalogo = false;

function irProcesar(){
}