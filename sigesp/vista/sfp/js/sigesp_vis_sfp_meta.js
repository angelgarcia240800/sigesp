var Actualizar = null;
var formmeta = null;
ruta ='../../controlador/sfp/sigesp_ctr_sfp_meta.php'; //ruta del controlador
salirAlterno = 'sigesp_vis_sfp_index_formulacion.php';

var Campos =new Array(
		['cod_var','novacio|'],
		['denominacion','novacio|'],
		['cod_uni','']
);

setSistemaVentana('SFP', 'sigesp_spe_metas.php');

Ext.onReady(function(){
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	function llenarCombo() {
		var myJSONObject ={
				"oper": 'combounidad'	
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
					dsUnidad.loadData(DatosNuevo);
				}
			}
		});
	}
	
	var reMeta = Ext.data.Record.create([
	    {name:'cod_uni'},
	    {name: 'denominacion'}
	]);

	var dsUnidad =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "cod_uni"},reMeta)
	});

	var cmbUnidadMedida = new Ext.form.ComboBox({
		store:dsUnidad,
		fieldLabel:'Unidad de Medida',
		displayField:'denominacion',
		valueField : 'cod_uni',
		name: 'coduni',
		id:'cod_uni',
		width:200,
		typeAhead: true,
		triggerAction:'all',
		forceselection:true,
		mode:'local'
	});
		

	//Creaci�n del formulario
	formmeta = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 700,
		height: 200,
		title: 'Metas',
		frame:true,
		labelWidth:150,
		style:'position:absolute;margin-left:'+((screen.width/2)-(700/2))+'px;margin-top:150px;',
		items: [{
					xtype: 'textfield',
					fieldLabel: 'C&#243;digo',
					name: 'cod_var',
					disabled:true,
					id: 'cod_var',
					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10'},
					width: 80
		        },{
		        	xtype: 'textarea',
		        	fieldLabel: 'Descripci&#243;n',
		        	name: 'descripcion',
		        	id: 'denominacion',
		        	width: 350
		        },cmbUnidadMedida]
	});
	llenarCombo();
});

function nuevaMeta(){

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
			limpiarFormulario(formmeta);
			var codigo = result.responseText;
			if (codigo != "") {
				Ext.getCmp('cod_var').setValue(codigo);
			}
			Actualizar = null;
		},
		failure: function ( result, request){ 
			Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});		

}
var banderaNuevo=true;
var nuevoPersonalizado = nuevaMeta;
var banderaGrabar=false;
var banderaEliminar=false;

function buscarMeta(){
	limpiarFormulario(formmeta);
	//creando datastore y columnmodel para el catalogo de agencias
	var reMeta = Ext.data.Record.create([
						{name: 'cod_var'},
						{name: 'denominacion'},
						{name: 'cod_uni'}
		]);
	
	var dsMeta =  new Ext.data.Store({
			reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reMeta)
		});
						
	var cmMeta = new Ext.grid.ColumnModel([
          				{header: "Codigo", width: 20, sortable: true,   dataIndex: 'cod_var'},
          				{header: "Nombre", width: 40, sortable: true, dataIndex: 'denominacion'}
        ]);
	//fin creando datastore y columnmodel para el catalogo de agencias
	
	comcatalogoagencia = new com.sigesp.vista.comCatalogo({
		titvencat: 'Catalogo de Metas',
		anchoformbus: 450,
		altoformbus:130,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		datosgridcat: dsMeta,
		colmodelocat: cmMeta,
		arrfiltro:[{etiqueta:'Codigo',id:'codvar',valor:'cod_var'},
				   {etiqueta:'Descripcion',id:'deno',valor:'denominacion'}],
		rutacontrolador:'../../controlador/sfp/sigesp_ctr_sfp_meta.php',
		parametros: 'ObjSon='+Ext.util.JSON.encode({'oper': 'catalogo'}),
		tipbus:'L',
		setdatastyle:'F',
		formulario:formmeta
	});
	
	comcatalogoagencia.mostrarVentana();
}
var banderaCatalogo = 'generica';
var buscarGenerica = buscarMeta;

function irProcesar(){
}