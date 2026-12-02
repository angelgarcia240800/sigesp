/**
 * 
 */
var formularioListados = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;
var acum=0;
var codpro='';
var arreglo='';
Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//-------------------------------------------------------------------------------------------------------------------------	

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
	var botbusquedanrorecepcion = new Ext.Button({
		id: 'botbusquedanrorecepcion',
		iconCls: 'menubuscar',
		style:'position:absolute;left:230px;top:15px',
		listeners:{
            'click' : function(boton){
            	//Buscarrecepcionesdocumento();
						CatalogoRecepcion(0,null,'0','Reporte Ubicacion','Ubicacion-Recepcion','1','1','1');
           }
        }
	});
	
// CReacion de los botones de busqueda de solicitud de pago
	var botbusquedaDesdesolpago = new Ext.Button({
		id: 'botbusquedaDesdesolpago',
		iconCls: 'menubuscar',
		style:'position:absolute;left:230px;top:15px',
		listeners:{
            'click' : function(boton){
					CatalogoSolicitudPago('0','reprelacionndncdes');
           }
        }
	});

	var botbusquedaHastasolpago = new Ext.Button({
		id: 'botbusquedaHastasolpago',
		iconCls: 'menubuscar',
		style:'position:absolute;left:485px;top:15px',
		listeners:{
            'click' : function(boton){

					CatalogoSolicitudPago('0','reprelacionndnchas');
				
           }
        }
	});	
	
	//--------------------------------------------------------------------------------------------
	
	//Creacion del formulario
	var Xpos = ((screen.width/2)-(650/2)); //375
	var Ypos = ((screen.height/2)-(650/2));
	formularioListados = new Ext.FormPanel({
		applyTo: 'formulario',
		width:600, //700
		height: 190,
		title: "<H1 align='center'>Reporte de Ubicacion de Solicitudes de Pago</H1>",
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
		},		{
			xtype:"fieldset", 
			title:'Solicitudes de Pago',
			style: 'position:absolute;left:5px;top:85px',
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
						id: 'solpagodes',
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
						id: 'solpagohas',
						width: 120,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusquedaHastasolpago]
		}	]
	});	

	});	

	//-------------------------------------------------------------------------------------------------------------------------	
	
function irImprimir(){
	var tipproben='';
	if (Ext.getCmp('tipproben').items.items[01].checked){
		tipproben='P';
	}
	if(Ext.getCmp('tipproben').items.items[2].checked){
		tipproben='B';
	}
	codprobendes=Ext.getCmp('codprodes').getValue();
	codprobenhas=Ext.getCmp('codprohas').getValue();
	numsoldes = Ext.getCmp('solpagodes').getValue();
	numsolhas = Ext.getCmp('solpagohas').getValue();

 
 var myJSONObject = {
   "operacion"   : "buscarFormato",
   'codsis'   	 : 'CXP',
   'seccion'     : 'REPORTE',
   'entry'       : 'UBIC_SOLPAG',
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
			'numsoldes'	   : numsoldes,
			'numsolhas'	   : numsolhas,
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



	
	
	function irCancelar()
	{}
	function irNuevo()
	{}
	function irGuardar()
	{}
	function irBuscar()
	{}
	function irEliminar()
	{}
	function irAnular()
	{}
	function irProcesar()
	{}




