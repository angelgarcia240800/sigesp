/**
 * @fecha de creación: 07-07-2009
 * @descripción: js correspondiente a la vista sigesp_vis_cfg_fuentefinanciamiento.php
 */
var Actualizar = null;
var formtiponindicador = null;
ruta ='../../controlador/sfp/sigesp_ctr_sfp_tipoindicador.php'; //ruta del controlador
salirAlterno = 'sigesp_vis_sfp_index_formulacion.php';
var Campos =new Array(
		['cod_tipoind','novacio|'],
        ['denominacion','novacio|']
);

setSistemaVentana('SFP', 'sigesp_sfp_tipoindi.php');

Ext.onReady(function(){
	
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	Ext.QuickTips.init();
	formtiponindicador = new Ext.FormPanel({
		title: 'Tipo de Indicador',
		width: 700,
		height: 150,
		applyTo: 'formulario',
		frame:true,
		style:'position:absolute;margin-left:'+((screen.width/2)-(700/2))+'px;margin-top:50px;',
		items: [{
			xtype: 'textfield',
			fieldLabel: 'C&#243;digo',
			name: 'cod_tipoind',
			disabled:true,
			id: 'cod_tipoind',
			autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10'},
			width: 80
		},{
			xtype: 'textfield',
			fieldLabel: 'Denominaci&#243;n',
			name: 'denominacion',
			id: 'denominacion',
			width: 400
		}]
	});

});

function nuevoTipoIndicador(){

	var myJSONObject ={
			"oper":"buscarcodigo" 
	};

	ObjSon=Ext.util.JSON.encode(myJSONObject);
	parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: ruta,
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
			limpiarFormulario(formtiponindicador);
			var codigo = result.responseText;
			if (codigo != "") {
				Ext.getCmp('cod_tipoind').setValue(codigo);
			}
			Actualizar = null;
		},
		failure: function ( result, request){ 
			Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});		

}
var banderaNuevo=true;
var nuevoPersonalizado = nuevoTipoIndicador;
var banderaGrabar=false;
var banderaEliminar=false;

function buscarTipoIndicador(){
	limpiarFormulario(formtiponindicador);
	//creando datastore y columnmodel para el catalogo de agencias
	var reTipoIndicador = Ext.data.Record.create([
						{name: 'cod_tipoind'},
						{name: 'denominacion'}
		]);
	
	var dsTipoIndicador =  new Ext.data.Store({
			reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reTipoIndicador)
		});
						
	var cmTipoIndicador = new Ext.grid.ColumnModel([
          				{header: "Codigo", width: 20, sortable: true, dataIndex: 'cod_tipoind'},
          				{header: "Denominacion", width: 40, sortable: true, dataIndex: 'denominacion'}
        ]);
	//fin creando datastore y columnmodel para el catalogo de agencias
	
	comcatalogoagencia = new com.sigesp.vista.comCatalogo({
		titvencat: 'Catalogo Tipo de Indicadores',
		anchoformbus: 450,
		altoformbus:130,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		datosgridcat: dsTipoIndicador,
		colmodelocat: cmTipoIndicador,
		arrfiltro:[{etiqueta:'Codigo',id:'coduni',valor:'cod_tipoind'},
				   {etiqueta:'Descripcion',id:'deno',valor:'denominacion'}],
		rutacontrolador:ruta,
		parametros: 'ObjSon='+Ext.util.JSON.encode({'oper': 'catalogo'}),
		tipbus:'L',
		setdatastyle:'F',
		formulario:formtiponindicador
	});
	
	comcatalogoagencia.mostrarVentana();
}
var banderaCatalogo = 'generica';
var buscarGenerica = buscarTipoIndicador;

function irProcesar(){
}