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

	//componente catalogo de proveedores
	var reCatProveedor = Ext.data.Record.create([
	    {name: 'cod_pro'}, //campo obligatorio                             
	    {name: 'nompro'},  //campo obligatorio
	    {name: 'dirpro'},  //campo obligatorio
	    {name: 'rifpro'},   //campo obligatorio
	    {name: 'sc_cuenta'}//campo obligatorio
	]);
	
	//componente catalogo de beneficiarios
	var reCatBeneficiario = Ext.data.Record.create([
	    {name: 'ced_bene'}, //campo obligatorio                             
	    {name: 'nombene'},  //campo obligatorio
	    {name: 'apebene'},  //campo obligatorio
	    {name: 'dirbene'},  //campo obligatorio
	    {name: 'rifben'},   //campo obligatorio
	    {name: 'sc_cuenta'}//campo obligatorio
	]);
	
	//creacion de los botones para la busqueda de los proveedores-beneficiarios o todos	
	var botbusquedaDesde2 = new Ext.Button({
		id: 'botbusquedaDesde',
		iconCls: 'menubuscar',
		style:'position:absolute;left:230px;top:35px',
		listeners:{
            'click' : function(boton){
				if(Ext.getCmp('tipproben').items.items[0].checked){
					Ext.MessageBox.show({
						 title:'Mensaje',
						 msg: 'Debe indicar si es proveedor o beneficiario',
						 buttons: Ext.Msg.OK,
						 icon: Ext.MessageBox.INFO
			 		 });
				}
				else if(Ext.getCmp('tipproben').items.items[1].checked){
					var comcampocatproveedor = new com.sigesp.vista.comCatalogoProveedor({
						idComponente:'spiprouno'+acum,
						reCatalogo: reCatProveedor,
						rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_comcatproveedor.php',
						parametros: "ObjSon={'operacion': 'buscarProveedores'",
						soloCatalogo: true,
						arrSetCampo:[{campo:'codprodes',valor:'cod_pro'},
						             {campo:'codprohas',valor:'cod_pro'}],
						numFiltroNoVacio: 1
					});
					comcampocatproveedor.mostrarVentana();
				}
				else if(Ext.getCmp('tipproben').items.items[2].checked){
					var comcampocatbeneficiario = new com.sigesp.vista.comCatalogoBeneficiario({
						idComponente:'spibenuno'+acum,
						reCatalogo: reCatBeneficiario,
						rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_comcatbeneficiario.php',
						parametros: "ObjSon={'operacion': 'buscarBeneficiarios'",
						soloCatalogo: true,
						arrSetCampo:[{campo:'codprodes',valor:'ced_bene'},
						             {campo:'codprohas',valor:'ced_bene'}],
						numFiltroNoVacio: 1
					});
					comcampocatbeneficiario.mostrarVentana();
				}
				acum++;
           }
        }
	});	
	
	var botbusquedaHasta2 = new Ext.Button({
		id: 'botbusquedaHasta',
		iconCls: 'menubuscar',
		style:'position:absolute;left:485px;top:35px',
		listeners:{
            'click' : function(boton){
				if(Ext.getCmp('tipproben').items.items[0].checked){
					Ext.MessageBox.show({
						 title:'Mensaje',
						 msg: 'Debe indicar si es proveedor o beneficiario',
						 buttons: Ext.Msg.OK,
						 icon: Ext.MessageBox.INFO
			 		 });
				}
				else if(Ext.getCmp('tipproben').items.items[1].checked){
					var comcampocatproveedor = new com.sigesp.vista.comCatalogoProveedor({
						idComponente:'spiprouno'+acum,
						reCatalogo: reCatProveedor,
						rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_comcatproveedor.php',
						parametros: "ObjSon={'operacion': 'buscarProveedores'",
						soloCatalogo: true,
						arrSetCampo:[{campo:'codprohas',valor:'cod_pro'}],
						numFiltroNoVacio: 1
					});
					comcampocatproveedor.mostrarVentana();
				}
				else if(Ext.getCmp('tipproben').items.items[2].checked){
					var comcampocatbeneficiario = new com.sigesp.vista.comCatalogoBeneficiario({
						idComponente:'spibenuno'+acum,
						reCatalogo: reCatBeneficiario,
						rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_comcatbeneficiario.php',
						parametros: "ObjSon={'operacion': 'buscarBeneficiarios'",
						soloCatalogo: true,
						arrSetCampo:[{campo:'codprohas',valor:'ced_bene'}],
						numFiltroNoVacio: 1
					});
					comcampocatbeneficiario.mostrarVentana();
				}
				acum++;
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
		height: 270,
		title: "<H1 align='center'>Reporte de Cuentas por pagar</H1>",
		frame:true,
		autoScroll:true,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'position:absolute;margin-left:'+Xpos+'px;margin-top:25px;', 
		items: [{
			xtype:"fieldset", 
			title:'',
			style: 'position:absolute;left:5px;top:5px',
			border:true,
			width: 570,
			cls :'fondo',
			height: 75,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:120px;top:5px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items:[{		    				    	
						xtype: "radiogroup",
						labelSeparator:'',	
						columns: [80,100,100],
						id:'tipproben',
						items: [
					        {boxLabel: 'Todas', name: 'ordenbene',inputValue: 'T',checked:true},
					        {boxLabel: 'Proveedor', name: 'ordenbene', inputValue: 'P',	listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('codprodes').setValue('');
										Ext.getCmp('codprohas').setValue('');
									}
								}
							}},
					        {boxLabel: 'Beneficiario', name: 'ordenbene', inputValue: 'B',listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('codprodes').setValue('');
										Ext.getCmp('codprohas').setValue('');
									}
								}
							}}
						]
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:45px;top:35px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Desde',
						id: 'codprodes',
						width: 120,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusquedaDesde2,
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:300px;top:35px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Hasta',
						name: 'proveedesde',
						id: 'codprohas',
						width: 120,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusquedaHasta2]  
		},{
			xtype:"fieldset", 
			title:'Fecha de Registro',
			style: 'position:absolute;left:5px;top:85px',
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
			},{ 	layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:100px;top:150px',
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
					style: 'position:absolute;left:100px;top:200px',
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

	if (tipoimpresionn == '1') {
		imprimirreportepdf();
	} else{
		imprimirreporteexcel();
	};

}

function imprimirreportepdf()
{
	var tipproben='';
	if (Ext.getCmp('tipproben').items.items[01].checked){
		tipproben='P';
	}
	if(Ext.getCmp('tipproben').items.items[2].checked){
		tipproben='B';
	}
	codprobendes=Ext.getCmp('codprodes').getValue();
	codprobenhas=Ext.getCmp('codprohas').getValue();
	fecregdes=Ext.getCmp('fegregdes').getValue().format('Y/m/d');
	fecreghas=Ext.getCmp('fegreghas').getValue().format('Y/m/d');
	registrada=0;
	if (Ext.getCmp('chmov').checked){
		intervalo='1';
	}else
	{
		intervalo='0';
	}
 
 var myJSONObject = {
   "operacion"   : "buscarFormato",
   'codsis'   	 : 'CXP',
   'seccion'     : 'REPORTE',
   'entry'       : 'CUENTAS_POR_PAGAR',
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
			'tipproben'    : tipproben,
			'codprobendes' : codprobendes,
			'codprobenhas' : codprobenhas,
			'fecregdes'    : fecregdes,
			'fecreghas'    : fecreghas,
			'intervalo'    : intervalo,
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
		var tipproben='';
	if (Ext.getCmp('tipproben').items.items[01].checked){
		tipproben='P';
	}
	if(Ext.getCmp('tipproben').items.items[2].checked){
		tipproben='B';
	}
	codprobendes=Ext.getCmp('codprodes').getValue();
	codprobenhas=Ext.getCmp('codprohas').getValue();
	fecregdes=Ext.getCmp('fegregdes').getValue().format('Y/m/d');
	fecreghas=Ext.getCmp('fegreghas').getValue().format('Y/m/d');
	registrada=0;
	if (Ext.getCmp('chmov').checked){
		intervalo='1';
	}else
	{
		intervalo='0';
	}
	var formato = 'sigesp_cxp_rpp_solicitudes_excel.php'; 
	var JSONObject = 
    {
			'tipproben'    : tipproben,
			'codprobendes' : codprobendes,
			'codprobenhas' : codprobenhas,
			'fecregdes'    : fecregdes,
			'fecreghas'    : fecreghas,
			'intervalo'    : intervalo,
			'tiporeporte'  : '0'
    }
	var ObjSon = JSON.stringify(JSONObject);    
    window.open("reportes/"+formato+"?ObjSon="+ObjSon,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
 
}
