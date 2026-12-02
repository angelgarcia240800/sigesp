/**
 * 
 */
var formularioListados = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;
var acum=0;
var codpro='';
var arreglo='';
var rutacontroladorreporte = null;
Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//-------------------------------------------------------------------------------------------------------------------------	
		//Datos del combo mes
	var tipoimpresion = [ [ 'PDF', '1' ], 
	            [ 'Excel', '0'],
	    						 ];
	
	var sttipoimpresion = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : tipoimpresion
	});

	//fin creando store para el combo mes
	//Buscar datos para el tipo de documento
	function llenarComboTipoDocumento()
	{
		var myJSONObject ={
				"operacion": 'buscar_tipodocumento'
		};	
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : '../../controlador/cxp/sigesp_ctr_cxp_recepcioncontable.php',
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var datosm = resultado.responseText;
				if(datosm!='')
				{
					var Datos = eval('(' + datosm + ')');
					dsTipoDocumento.loadData(Datos);
				}
			}//fin del success
		});//fin del ajax request
	}
	
	//Creacion del combo tipo documento
	var reTipoDocumento = Ext.data.Record.create([
	    {name:'codtipdoc'},
	    {name:'dentipdoc'}
	]);

	dsTipoDocumento =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "codtipdoc"},reTipoDocumento)
	});

	var ComboTipoDocumento = new Ext.form.ComboBox({
		store:dsTipoDocumento,
		labelSeparator :'',
		fieldLabel:'',
		displayField:'dentipdoc',
		valueField : 'codtipdoc',
		name: 'tipdoc',
		id:'codtipdoc',
		width:250,
		listWidth: 250,
		binding:true,
		hiddenvalue:'',
		defaultvalue:'---',
		allowBlank:true,
		typeAhead: true,
		triggerAction:'all',
		forceselection:true,
		emptyText:'----Seleccione----',
		mode:'local',
		listeners: {
			'select': function(){
				var valor = Ext.util.Format.substr(this.getValue(),5,1);
				if(valor=='P' || valor=='N' || valor=='S'){
					//LimpiarGrid();
					fromRecepcionDocumento.add(gridDetPresupuestario);
					fromRecepcionDocumento.add(gridDetContables);
					fromRecepcionDocumento.add(botCerrarAsi);
					fromRecepcionDocumento.add(fromTotalDebHab);
					fromRecepcionDocumento.add(fromTotales);
					gridDetPresCompAmort.hide();
					gridDetPresupuestario.show();
					gridDetContables.show();
					botCerrarAsi.show();
					fromTotalDebHab.show();
					fromTotales.show();
					fromRecepcionDocumento.doLayout();
				}
				else if(valor=='C'){
					//LimpiarGrid();
					fromRecepcionDocumento.add(gridDetPresCompAmort);
					fromRecepcionDocumento.add(gridDetContables);
					fromRecepcionDocumento.add(botCerrarAsi);
					fromRecepcionDocumento.add(fromTotalDebHab);
					fromRecepcionDocumento.add(fromTotales);
					gridDetPresupuestario.hide();
					gridDetPresCompAmort.show();
					gridDetContables.show();
					botCerrarAsi.show();
					fromTotalDebHab.show();
					fromTotales.show();
					fromRecepcionDocumento.doLayout();
				}
			}
		}
	});
	//Fin del combo tipo documento
	
	//-------------------------------------------------------------------------------------------------------------------------	

//componente catalogo de cuentas contables
	var reCuentaContable = Ext.data.Record.create([
        {name: 'sc_cuenta'}, //campo obligatorio                             
        {name: 'denominacion'}, //campo obligatorio
        {name: 'status'}, //campo obligatorio
    ]);
    var reCuentaContable2 = Ext.data.Record.create([
        {name: 'sc_cuenta'}, //campo obligatorio                             
        {name: 'denominacion'}, //campo obligatorio
        {name: 'status'}, //campo obligatorio
    ]);


	var comcampocatcuentacontable1 = new com.sigesp.vista.comCatalogoCuentaContable({
		idComponente:'scg1',
		reCatalogo: reCuentaContable,
		rutacontrolador:'../../controlador/scg/sigesp_ctr_scg_comcatcuentacontable.php',
		parametros: "ObjSon={'operacion': 'buscarCuentaContables'",
		soloCatalogo: true,
		valorStatus: '',
		arrSetCampo:[{campo:'ctasscgdes',valor:'sc_cuenta'}]
	});

	var comcampocatcuentacontable2 = new com.sigesp.vista.comCatalogoCuentaContable({
		idComponente:'scg2',
		reCatalogo: reCuentaContable2,
		rutacontrolador:'../../controlador/scg/sigesp_ctr_scg_comcatcuentacontable.php',
		parametros: "ObjSon={'operacion': 'buscarCuentaContables'",
		soloCatalogo: true,
		valorStatus: '',
		arrSetCampo:[{campo:'ctasscghas',valor:'sc_cuenta'}]
	});
//fin componente catalogo de cuentas contables	

//creacion de los botones para la busqueda de cuentas contables

// CReacion de los botones de busqueda de solicitud de pago
	var botbusquedaDesdesolpago = new Ext.Button({
		id: 'botbusquedaDesdesolpago',
		iconCls: 'menubuscar',
		style:'position:absolute;left:230px;top:15px',
		listeners:{
            'click' : function(boton){
					comcampocatcuentacontable1.mostrarVentana();
           }
        }
	});

	var botbusquedaHastasolpago = new Ext.Button({
		id: 'botbusquedaHastasolpago',
		iconCls: 'menubuscar',
		style:'position:absolute;left:485px;top:15px',
		listeners:{
            'click' : function(boton){

		comcampocatcuentacontable2.mostrarVentana();
				
           }
        }
	});	


	
	//--------------------------------------------------------------------------------------------
	
	//Creacion del formulario
	var Xpos = ((screen.width/2)-(650/2)); //375
	var Ypos = ((screen.height/2)-(650/2));
	formularioListados = new Ext.FormPanel({
		applyTo: 'formulario',
		width:595, //700
		height: 400,
		title: "<H1 align='center'>Relación de Cuentas por Pagar</H1>",
		frame:true,
		autoScroll:true,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'position:absolute;margin-left:'+Xpos+'px;margin-top:25px;', 
		items: [{
			xtype:"fieldset", 
			title:'Fecha de Emision',
			style: 'position:absolute;left:5px;top:5px',
			border:true,
			width: 570,
			cls :'fondo',
			height: 65,
			items:[{
				layout: "form",
				border: false,
				labelWidth: 50,
				columnWidth: 0.5,
				style:'position:absolute;left:45px;top:10px',
				items: [{
					xtype:"datefield",
					fieldLabel:"Desde",
					name:"Fecregistrornc",
					labelSeparator:"",
					width:120,
					defaultvalue:'1900-01-01',
					id:"fegregdes",
					value: '01-'+new Date().format('m-Y'),
					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
				}]
			},
			{
				layout: "form",
				border: false,
				labelWidth: 50,
				columnWidth: 0.5,
				style:'position:absolute;left:300px;top:10px',
				items: [{
					xtype:"datefield",
					fieldLabel:"Hasta",
					name:"Fecregist",
					width:120,
					labelSeparator:"",
					defaultvalue:'1900-01-01',
					id:"fegreghas",
					value: new Date().format('d-m-Y'),
					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
				}]
			}]  
			},{
			xtype:"fieldset", 
			title:'Cuentas Contables',
			style: 'position:absolute;left:5px;top:80px',
			border:true,
			width: 570,
			cls :'fondo',
			height: 65,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:45px;top:15px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Desde',
						id: 'ctasscgdes',
						width: 120,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusquedaDesdesolpago,
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:300px;top:15px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Hasta',
						id: 'ctasscghas',
						width: 120,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusquedaHastasolpago]
		},{ 	layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:100px;top:150px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 165,
						items: [{
										
									xtype:'checkbox',
									fieldLabel:'Excluir Proveedores/Beneficiarios con saldo cero',
									labelStyle: 'width:450px',
									name:'movimiento',
									checked:true,
									labelSeparator:"",
									id:'chexcluir'	
									
						 	   }]
						 	}]
			},{ 	layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:100px;top:200px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 165,
						items: [{
										
									xtype:'checkbox',
									fieldLabel:'Imprimir Formato de Clasificacion del Concepto',
									labelStyle: 'width:450px',
									name:'movimiento',
									checked:true,
									labelSeparator:"",
									id:'chformatoconcepto'	
									
						 	   }]
						 	}]
			},{ 	layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:100px;top:250px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 165,
						items: [{
										
									xtype:'checkbox',
									fieldLabel:'Imprimir solo Proveedores/Beneficiarios con movimientos en el intervalo',
									labelStyle: 'width:450px',
									name:'movimiento',
									checked:true,
									labelSeparator:"",
									id:'chmov'	
									
						 	   }]
						 	}]
			},{ 	layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:100px;top:300px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 120,
						items: [{
				    				xtype: 'combo',
									fieldLabel: 'Formato del Reporte',
									labelSeparator :'',
									id: 'cmbtipoimpresion',
									store : sttipoimpresion,
									editable : false,
									displayField : 'col',
									valueField : 'tipo',
									typeAhead : true,
									triggerAction : 'all',
									mode : 'local',
									emptyText:'Seleccione',
									listWidth:150,
									width:97
    								}]
						 	}]
			}		
			]
	});	
	llenarComboTipoDocumento();
	formularioListados.doLayout();
	});	

	//-------------------------------------------------------------------------------------------------------------------------	
	
function irCancelar () 
{}
function irNuevo () 
{}
	
function irGuardar () 
{}	
function irBuscar () 
{}
function irEliminar () 
{}
function irAnular () 
{}
function irProcesar () 
{}
	
function irImprimir(){
	var tipoimpresionn = Ext.getCmp('cmbtipoimpresion').getValue();
	if (tipoimpresionn==null) {tipoimpresionn=1};
	if (tipoimpresionn == '1') {
		imprimirreportepdf();
	} else{
		imprimirreporteexcel();
	};

}

function imprimirreportepdf()
{

	var tipoformato;

	if (Ext.getCmp('chformatoconcepto').checked) {
		tipoformato = 'CXP_RESUMIDO_CLA';
	}else
	{
		tipoformato = 'CXP_RESUMIDO';
	} 
	
	fecregdes=Ext.getCmp('fegregdes').getValue().format('Y/m/d');
	fecreghas=Ext.getCmp('fegreghas').getValue().format('Y/m/d');
	registrada=0;
	if (Ext.getCmp('chmov').checked){
		intervalo='1';
	}else
	{
		intervalo='0';
	}
	if (Ext.getCmp('chexcluir').checked){
		excluir='1';
	}else
	{
		excluir='0';
	}
 
 var myJSONObject = {
   "operacion"   : "buscarFormato",
   'codsis'   	 : 'CXP',
   'seccion'     : 'REPORTE',
   'entry'       : tipoformato,
  }; 
 var ObjSon=Ext.util.JSON.encode(myJSONObject);
 var parametros ='ObjSon='+ObjSon;
 Ext.Ajax.request({
  url: '../../controlador/sep/sigesp_ctr_sep_solicitud.php',
  params: parametros,
  method: 'POST',
  success: function (result, request) { 
   var formato = result.responseText; 
   if(formato != "") {    

    var JSONObject = 
    {
    	


			'ctasscgdes' : ctasscgdes,
			'ctasscghas' : ctasscghas,
			'fecregdes'    : fecregdes,
			'fecreghas'    : fecreghas,
			'intervalo'    : intervalo,
			'excluir'	   : excluir,
			'tiporeporte'  : '0'
    }
    var ObjSon = JSON.stringify(JSONObject);    
    window.open("reportes/"+formato+"?ObjSon="+ObjSon,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
   }
   else if (formato ==""){ // no esta validando porque tiene un formato por defecto
    Ext.Msg.show({
     title:'Debe existir un Documento para Imprimir',
     buttons: Ext.Msg.OK,
     icon: Ext.MessageBox.ERROR
    });
   }
  },
  failure: function (result, request){ 
   Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
  }
 }); 
}

function imprimirreporteexcel ()
{
	var formato;
	fecregdes=Ext.getCmp('fegregdes').getValue().format('Y/m/d');
	fecreghas=Ext.getCmp('fegreghas').getValue().format('Y/m/d');
	registrada=0;
	if (Ext.getCmp('chmov').checked){
		intervalo='1';
	}else
	{
		intervalo='0';
	}
	if (Ext.getCmp('chformatoconcepto').checked) {
		formato = 'sigesp_cxp_rpp_cxpresumido_excelclasificacion.php';
	}else
	{
		formato = 'sigesp_cxp_rpp_cxpresumido_excel.php';
	}
		if (Ext.getCmp('chexcluir').checked){
		excluir='1';
	}else
	{
		excluir='0';
	}
	var JSONObject = 
    {
			'ctasscgdes' : ctasscgdes,
			'ctasscghas' : ctasscghas,
			'fecregdes'    : fecregdes,
			'fecreghas'    : fecreghas,
			'intervalo'    : intervalo,
			'excluir'	   : excluir,
			'tiporeporte'  : '0'
    }
	var ObjSon = JSON.stringify(JSONObject);    
    window.open("reportes/"+formato+"?ObjSon="+ObjSon,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
 
}
