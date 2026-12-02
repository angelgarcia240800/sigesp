/**
 * @fecha de creación: 07-07-2009
 * @descripción: js correspondiente a la vista sigesp_vis_cfg_fuentefinanciamiento.php
 */
var Actualizar = null;
var formunidad = null;
ruta ='../../controlador/sfp/sigesp_ctr_sfp_unidadmedida.php'; //ruta del controlador
salirAlterno = 'sigesp_vis_sfp_index_formulacion.php';

var Campos =new Array(
		['cod_uni','novacio|'],
		['denominacion','novacio|'],
		['genero','']
);

setSistemaVentana('SFP', 'sigesp_sfp_unimedida.php');

Ext.onReady(function(){
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	formunidad = new Ext.FormPanel({
		title: 'Unidad de Medida',
		width: 700,
		height: 150,
		applyTo: 'formulario',
		frame:true,
		style:'position:absolute;margin-left:'+((screen.width/2)-(700/2))+'px;margin-top:50px;',
		items: [{
			xtype: 'textfield',
			fieldLabel: 'C&#243;digo',
			name: 'cod_uni',
			disabled:true,
			id: 'cod_uni',
			autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10'},
			width: 80
		},{
			xtype: 'textfield',
			fieldLabel: 'Denominaci&#243;n',
			name: 'denominacion',
			id: 'denominacion',
			width: 400
		},{
            xtype: 'checkbox',
            fieldLabel: 'Sensible a Genero',
            name: 'genero',
           	id: 'genero',
           	inputValue: 'S'
        }]
	});

});

function nuevaUnidad(){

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
			limpiarFormulario(formunidad);
			var codigo = result.responseText;
			if (codigo != "") {
				Ext.getCmp('cod_uni').setValue(codigo);
			}
			Actualizar = null;
		},
		failure: function ( result, request){ 
			Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});		

}
var banderaNuevo=true;
var nuevoPersonalizado = nuevaUnidad;
var banderaGrabar=false;
var banderaEliminar=false;

function buscarUnidad(){
	limpiarFormulario(formunidad);
	//creando datastore y columnmodel para el catalogo de unidades
	var reUnidad = Ext.data.Record.create([
						{name: 'cod_uni'},
						{name: 'denominacion'},
						{name: 'genero'}
		]);
	
	var dsUnidad =  new Ext.data.Store({
			reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reUnidad)
		});
						
	var cmUnidad = new Ext.grid.ColumnModel([
          				{header: "Codigo", width: 20, sortable: true,   dataIndex: 'cod_uni'},
          				{header: "Denominacion", width: 40, sortable: true, dataIndex: 'denominacion'}
        ]);
	//fin creando datastore y columnmodel para el catalogo de unidades
	
	comcatalogoagencia = new com.sigesp.vista.comCatalogo({
		titvencat: 'Catalogo de Unidades de Medida',
		anchoformbus: 450,
		altoformbus:130,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		datosgridcat: dsUnidad,
		colmodelocat: cmUnidad,
		arrfiltro:[{etiqueta:'Codigo',id:'coduni',valor:'cod_uni'},
				   {etiqueta:'Denominacion',id:'deno',valor:'denominacion'}],
		rutacontrolador:ruta,
		parametros: 'ObjSon='+Ext.util.JSON.encode({'oper': 'catalogo'}),
		tipbus:'L',
		setdatastyle:'F',
		formulario:formunidad
	});
	
	comcatalogoagencia.mostrarVentana();
}
var banderaCatalogo = 'generica';
var buscarGenerica = buscarUnidad;

function irProcesar(){
}