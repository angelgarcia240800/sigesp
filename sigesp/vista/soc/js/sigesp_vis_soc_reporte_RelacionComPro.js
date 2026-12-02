/**
 * 
 */
var fromReporteRelacionComPro = null; //varibale para almacenar la instacia de objeto de formulario
barraherramienta = true;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';

	//Datos del estatus de la compra
	var opcimp = [ [ 'PDF', 'P' ], 
	               [ 'EXCEL', 'E' ] ];
	
	var stOpcimp = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : opcimp
	});
	
    //-------------------------------------------------------------------------------------
	
	//Creando el campo de proveedor
	var Proveedor = Ext.data.Record.create([
		  {name: 'cod_pro'},                             
		  {name: 'nompro'},
		  {name: 'dirpro'},
		  {name: 'rifpro'}
	]);
	                                    	
	var dsProveedor =  new Ext.data.Store({
		 reader: new Ext.data.JsonReader({
		 root: 'raiz',             
		 id: "id"},Proveedor)
	});
	                                    						
	var colmodelcatproveedor = new Ext.grid.ColumnModel([
		 {header: "<H1 align='center'>Código</H1>", width: 20, sortable: true,   dataIndex: 'cod_pro'},
		 {header: "<H1 align='center'>Nombre</H1>", width: 40, sortable: true, dataIndex: 'nompro'},
		 {header: "<H1 align='center'>Dirección</H1>", width: 80, sortable: true, dataIndex: 'dirpro'},
		 {header: "<H1 align='center'>RIF</H1>", width: 30, sortable: true, dataIndex: 'rifpro'}
	]);
		
	//componente campocatalogo para el campo proveedor
	comcampocatproveedor = new com.sigesp.vista.comCampoCatalogo({
			titvencat: "<H1 align='center'>Cat&#225;logo de Proveedores</H1>",
			anchoformbus: 450,
			altoformbus:180, 
			anchogrid: 450,
			altogrid: 400,
			anchoven: 470,
			altoven: 470,
			anchofieldset: 850,
			datosgridcat: dsProveedor,
			colmodelocat: colmodelcatproveedor, 
			rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_cambioestatus.php',
			parametros: "ObjSon={'operacion': 'buscarProveedores'",
			arrfiltro:[{etiqueta:'Código',id:'codpr',valor:'codpro',longitud:'10'},
					   {etiqueta:'Nombre',id:'nompr',valor:'nom_pro'},
					   {etiqueta:'Dirección',id:'dirpr',valor:'dir_pro'},
					   {etiqueta:'RIF',id:'rifpr',valor:'rif_pro'}],
			posicion:'position:absolute;left:40px;top:15px', 
			tittxt:'Desde',
			idtxt:'codprodes',
			campovalue:'cod_pro',
			anchoetiquetatext:40,
			anchotext:120,
			anchocoltext:0.20, 
			idlabel:'nombp',
			labelvalue:'',
			anchocoletiqueta:0.50, 
			anchoetiqueta:0,
			tipbus:'P',
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'---',
			allowblank:true
	});
	
	comcampocatproveedorhasta = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Proveedores</H1>",
		anchoformbus: 450,
		altoformbus:180, 
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 500,
		anchofieldset: 850,
		datosgridcat: dsProveedor,
		colmodelocat: colmodelcatproveedor, 
		rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_cambioestatus.php',
		parametros: "ObjSon={'operacion': 'buscarProveedores'",
		arrfiltro:[{etiqueta:'Código',id:'codp',valor:'codpro'},
				   {etiqueta:'Nombre',id:'nomp',valor:'nom_pro'},
				   {etiqueta:'Dirección',id:'dirp',valor:'dir_pro'},
				   {etiqueta:'RIF',id:'rifp',valor:'rif_pro'}],
		posicion:'position:absolute;left:295px;top:15px', 
		tittxt:'Hasta',
		idtxt:'codprohas',
		campovalue:'cod_pro',
		anchoetiquetatext:40,
		anchotext:120,
		anchocoltext:0.20, 
		idlabel:'nombp',
		labelvalue:'',
		anchocoletiqueta:0.50, 
		anchoetiqueta:0,
		tipbus:'P',
		binding:'C',
		hiddenvalue:'',
		defaultvalue:'---',
		allowblank:true
	});
	
	//--------------------------------------------------------------------------------------------
	
	//creando datastore y columnmodel para especialidad
	var reEspecialidad = Ext.data.Record.create([
						{name: 'codesp'},
						{name: 'denesp'}
	]);
	
	var dsEspecialidad =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reEspecialidad)
	});
	
	function buscarEspecialidades(){
		
		var myJSONObject ={
			"operacion":"buscarEspecialidad" 
		};
			
		var ObjSon=Ext.util.JSON.encode(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: '../../controlador/rpc/sigesp_ctr_rpc_reporteProveedores.php',
			params: parametros,
			method: 'POST',
			success: function ( result, request ) { 
		            var datosEspecialidad = eval('(' + result.responseText + ')');
		            dsEspecialidad.loadData(datosEspecialidad);
			},
			failure: function ( result, request){ 
					Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}
		});		        
	}	
	buscarEspecialidades();
	
	//--------------------------------------------------------------------------------------------
	
	var	fromTipoImpresion = new Ext.FormPanel({
		width: 550,
		height: 60,
		title: '',
		style: 'position:absolute;left:60px;top:15px',
		autoScroll:false,
		items: [{
			xtype:"fieldset", 
    		title:'Tipo de Impresión',
    		style: 'position:absolute;left:0px;top:0px',
    		border:true,
    		width: 550,
    		cls :'fondo',
    		height: 60,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:140px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'combo',
						fieldLabel: 'Tipo',
						labelSeparator :'',
						id: 'tipoimp',
						store : stOpcimp,
						editable : false,
						displayField : 'col',
						valueField : 'tipo',
						typeAhead : true,
						triggerAction : 'all',
						mode : 'local',
						emptyText:'----Seleccione----',
						listWidth:150,
						width:150,
						changeCheck: function(){
							var textvalor = this.getValue();
							dsSolCot.filter('tiposolcot',textvalor,true);
							if(String(textvalor) !== String(this.startValue)){
								this.fireEvent('change', this, textvalor, this.startValue);
							} 
						}, 
						initEvents: function(){
							AgregarKeyPress(this);
						}
					}]
				}]
			}]  	
		}]
	})
	
	//--------------------------------------------------------------------------------------------

	var fromOrdCom = new Ext.FormPanel({
		width: 550,
		height: 60,
		title: '',
		style: 'position:absolute;left:60px;top:80px',
		autoScroll: false,
		items: [{
			xtype:"fieldset", 
    		title:'Proveedor',
    		style: 'position:absolute;left:0px;top:0px',
    		border:true,
    		width: 550,
    		cls :'fondo',
    		height: 60,
    		items:[			
    		       comcampocatproveedor.fieldsetCatalogo,
    		       comcampocatproveedorhasta.fieldsetCatalogo
    		       ]
		}]
	}) 
	
	//--------------------------------------------------------------------------------------------

	var fromFecha = new Ext.FormPanel({
		width: 550,
		height: 60,
		title: '',
		style: 'position:absolute;left:60px;top:190px',
		autoScroll: false,
		items: [{
			xtype:"fieldset", 
    		title:'Fecha',
    		style: 'position:absolute;left:0px;top:0px',
    		border:true,
    		width: 550,
    		cls :'fondo',
    		height: 60,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:45px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: "datefield",
						labelSeparator: '',
						fieldLabel: 'Desde',
						id: 'fecdes',
						allowBlank: true,
						width: 100,
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:300px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: "datefield",
						labelSeparator: '',
						fieldLabel: 'Hasta',
						id: 'fechas',
						width: 100,
						allowBlank: true,
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					}]
				}]
			}]
		}]
	})
	
	//--------------------------------------------------------------------------------------------
	
	var fromOrdenado = new Ext.FormPanel({
		width: 550,
		height: 60,
		title: '',
		style: 'position:absolute;left:60px;top:330px',
		autoScroll: false,
		items: [{
			xtype:"fieldset", 
    		title:'Ordenado por',
    		style: 'position:absolute;left:0px;top:0px',
    		border:true,
    		width: 550,
    		cls :'fondo',
    		height: 60,
    		items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:120px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth:50,
					items:[{
						xtype: "radiogroup",
						labelSeparator: '',
						fieldLabel: '',
						id: 'orden',
						columns: [100, 100],
						binding: true,
						items: [
						        {boxLabel: 'Código', name: 'ordenado', inputValue: 'C', checked: true},
						        {boxLabel: 'Nombre', name: 'ordenado', inputValue: 'N'}
						        ]
					}]
				}]
			}]
		}]
	})
	
	//--------------------------------------------------------------------------------------------

	//Creacion del formulario
	var Xpos = ((screen.width/2)-(375));
	var Ypos = ((screen.height/2)-(650/2));
	fromReporteRelacionComPro = new Ext.FormPanel({
		applyTo: 'formReporteRelacionComPro',
		width:690,
		height: 460,
		title: "<H1 align='center'>Relaci&#243;n de Compras a Proveedores</H1>",
		frame:true,
		autoScroll:false,
		style:  'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', //'position:absolute;margin-left:'+Xpos+'px;margin-top:25px;', 
		items: [fromTipoImpresion,fromOrdCom,fromFecha,fromOrdenado,{
			layout: "column",
			defaults: {border: false},
			style: 'position:absolute;left:220px;top:155px',
			items: [{
				layout: "form",
				border: false,
				labelWidth: 60,
				items: [{
					xtype: 'textfield',
					labelSeparator: '',
					fieldLabel: 'Monto Bs.',
					id: 'monto',
					width:150,
					autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
					listeners:{
						'blur':function(objeto){
							var numero = objeto.getValue();
							valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
							objeto.setValue(valor);
						},
						'focus':function(objeto){
							var numero = formatoNumericoEdicion(objeto.getValue());
							objeto.setValue(numero);
						}
					}
				}]
			}]
		},
		{
			layout: "column",
			defaults: {border: false},
			style: 'position:absolute;left:220px;top:270px',
			items: [{
				layout: "form",
				border: false,
				labelWidth: 180,
				items: [{
					xtype: 'checkbox',
					labelSeparator :'',
					fieldLabel: 'Compras Mayores a 2500 U.T.',
					id: 'commay',
					inputValue:1,
					allowBlank:true
				}]
			}]
		},
		{
			layout: "column",
			border: false,
			defaults: {border: false},
			style: 'position:absolute;left:60px;top:300px',
			items: [{
				layout: "form",
				border: false,
				labelWidth: 80,			
				items: [{
					xtype:"combo",
					store: dsEspecialidad,
					displayField:'denesp',
					valueField:'codesp',
					labelSeparator:":",
					id:"codesp",
					typeAhead: true,
					mode: 'local',
					triggerAction: 'all',
					fieldLabel:'Especialidad',
					listWidth:280,
					editable:false,
					width:280,
					binding:true,
					hiddenvalue:'',
					defaultvalue:''	
				}]
			}]
		}]
	});	
	fromReporteRelacionComPro.doLayout();
});	

	//-------------------------------------------------------------------------------------------------------------------------	

	function irCancelar(){
		limpiarFormulario(fromReporteRelacionComPro);
	}
	
	function irNuevo(){
		
	}
	
	function irGuardar(){
		
	}
	
	function irBuscar(){
		
	}
	
	function irEliminar(){
		
	}
	
	function irAnular(){
		
	}
	
	function irProcesar(){
		
	}
	
	function irImprimir(){
		var valido = true;
		
		if((Ext.getCmp('codprodes').getValue()) > (Ext.getCmp('codprohas').getValue())){
			valido = false;
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'El Rango de Busqueda por Código de Proveedor No es Correcto !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
			});
		}
		if((Ext.getCmp('fecdes').getValue()) > (Ext.getCmp('fechas').getValue())){
			valido = false;
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'El Rango de Busqueda por Fecha No es Correcto !!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
			});
		}
		if(valido){
			if(Ext.getCmp('orden').items.items[0].checked){
				var orden ="rpc_proveedor.cod_pro";
			}
			else{
				var orden = "rpc_proveedor.nompro";
			}
			if(Ext.getCmp('commay').checked==true){
				var unitri=1;
			}
			else{
				var unitri=0;
			}
			
			var JSONObject = {
				    'codprodes'   : Ext.getCmp('codprodes').getValue(),
			        'codprohas'   : Ext.getCmp('codprohas').getValue(),
			        'monto'       : Ext.getCmp('monto').getValue(),
			        'fecdes'      : Ext.getCmp('fecdes').getValue(),
			        'fechas'      : Ext.getCmp('fechas').getValue(),
			        'unitri'      : unitri,
			        'especialidad': Ext.getCmp('codesp').getValue(),
			        'orden'       : orden
			}
			var ObjSon = JSON.stringify(JSONObject);
			if(Ext.getCmp('tipoimp').getValue()=='E'){
				window.open("reporte/sigesp_soc_rpp_listado_orden_compra_proveedor_excel.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes"); 
			}
			else{
				window.open("reporte/sigesp_soc_rpp_listado_orden_compra_proveedor.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
			}
		}
	}
	
	function irDescargar(){
		
	}