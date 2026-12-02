var Actualizar = null;
var formIndicador = null;
ruta ='../../controlador/sfp/sigesp_ctr_sfp_indicador.php'; //ruta del controlador


var Campos =new Array(
		['cod_ind','novacio|'],
		['denominacion','novacio|'],
		['tipo','']
);
salirAlterno = 'sigesp_vis_sfp_index_formulacion.php';
setSistemaVentana('SFP', 'sigesp_sfp_indicador.php');

Ext.onReady(function(){
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	function llenarCombo() {
		var myJSONObject ={
				"oper": 'combotipoindicador'	
		};	
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : ruta,
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var datos = resultado.responseText;  
				if(datos!=''){
					var DatosNuevo = eval('(' + datos + ')');
					dsTipo.loadData(DatosNuevo);
				}
			}
		});
	}
	
	var reTipo = Ext.data.Record.create([
	    {name:'cod_tipoind'},
	    {name: 'denominacion'}
	]);

	var dsTipo =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "cod_tipoind"},reTipo)
	});

	var cmbTipo = new Ext.form.ComboBox({
		store:dsTipo,
		fieldLabel:'Tipo',
		displayField:'denominacion',
		valueField : 'cod_tipoind',
		name: 'tipoind',
		id:'tipo',
		width:200,
		typeAhead: true,
		triggerAction:'all',
		forceselection:true,
		mode:'local'
	});
		

	//Creaci�n del formulario
	formIndicador = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 700,
		height: 200,
		title: 'Indicador',
		frame:true,
		labelWidth:150,
		style:'position:absolute;margin-left:'+((screen.width/2)-(700/2))+'px;margin-top:150px;',
		items: [{
					xtype: 'textfield',
					fieldLabel: 'C&#243;digo',
					name: 'codigo',
					disabled:true,
					id: 'cod_ind',
					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10'},
					width: 75
		        },{
		        	xtype: 'textarea',
		        	fieldLabel: 'Descripci&#243;n',
		        	name: 'descripcion',
		        	id: 'denominacion',
		        	width: 350
		        },cmbTipo]
	});
	
	llenarCombo();
});

function nuevoIndicador(){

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
			limpiarFormulario(formIndicador);
			var codigo = result.responseText;
			if (codigo != "") {
				Ext.getCmp('cod_ind').setValue(codigo);
			}
			Actualizar = null;
		},
		failure: function ( result, request){ 
			Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});		

}
var banderaNuevo=true;
var nuevoPersonalizado = nuevoIndicador;
var banderaGrabar=false;
var banderaEliminar=false;

function buscarMeta(){
	limpiarFormulario(formIndicador);
	//creando datastore y columnmodel para el catalogo de agencias
	var reIndicador = Ext.data.Record.create([
						{name: 'cod_ind'},
						{name: 'denominacion'},
						{name: 'tipo'}
		]);
	
	var dsIndicador =  new Ext.data.Store({
			reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reIndicador)
		});
						
	var cmIndicador = new Ext.grid.ColumnModel([
          				{header: "Codigo", width: 20, sortable: true,   dataIndex: 'cod_ind'},
          				{header: "Nombre", width: 40, sortable: true, dataIndex: 'denominacion'}
        ]);
	//fin creando datastore y columnmodel para el catalogo de agencias
	
	comcatalogoagencia = new com.sigesp.vista.comCatalogo({
		titvencat: 'Catalogo de Indicadores',
		anchoformbus: 450,
		altoformbus:130,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		datosgridcat: dsIndicador,
		colmodelocat: cmIndicador,
		arrfiltro:[{etiqueta:'Codigo',id:'codvar',valor:'cod_ind'},
				   {etiqueta:'Descripcion',id:'deno',valor:'denominacion'}],
		rutacontrolador:ruta,
		parametros: 'ObjSon='+Ext.util.JSON.encode({'oper': 'catalogo'}),
		tipbus:'L',
		setdatastyle:'F',
		formulario:formIndicador
	});
	
	comcatalogoagencia.mostrarVentana();
}
var banderaCatalogo = 'generica';
var buscarGenerica = buscarMeta;

function irProcesar(){
}