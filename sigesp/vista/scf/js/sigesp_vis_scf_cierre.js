/**
 * 
 */
var fromCierreEjercicio = null; //varibale para almacenar la instacia de objeto de formulario 
var gridDetContables = null;
var Actualizar = null;
var frmTotalContable = null;
barraherramienta    = true;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//-----------------------------------------------------------------------------------------------
	
	//Registro para el combo de los meses del año
	var reMeses = [ ['Enero','01'],
                    ['Febrero','02'],
                    ['Marzo','03'],
                    ['Abril','04'],
                    ['Mayo','05'],
                    ['Junio','06'],
                    ['Julio','07'],
                    ['Agosto','08'],
                    ['Septiembre','09'],
                    ['Octubre','10'],
                    ['Noviembre','11'],
                    ['Diciembre','12']]; 
	// Arreglo que contiene los Documentos que se pueden controlar

    var dsMeses = new Ext.data.SimpleStore({
    	fields: ['den', 'cod'],
    	data : reMeses // Se asocian los documentos disponibles
    });
	                                        
    var cmbMeses = new Ext.form.ComboBox({  
    	store: dsMeses,
    	fieldLabel : 'Seleccione Mes ',
    	labelSeparator : '',
    	displayField:'den',
    	valueField:'cod',
    	disabled:true,
    	name:'meses',
    	id:'mes',
    	allowBlank:true,
		binding:true,
		defaultvalue:'--',
		hiddenvalue:'',
    	emptyText:'---Seleccione---',
    	forceSelection: true,
    	typeAhead: true,
    	mode: 'local',
    	binding:true,
    	triggerAction: 'all'
	});
	
	//-----------------------------------------------------------------------------------------------

	//creando datastore y columnmodel para la grid de los detalles contables
	var reDetContables = Ext.data.Record.create([
	    {name: 'codban'},
		{name: 'ctaban'},
		{name: 'canart'},
	    {name: 'sc_cuenta'},
	    {name: 'denominacion'},
	    {name: 'status'},
	    {name: 'procede_doc'},
	    {name: 'documento'},
	    {name: 'descripcion'},
	    {name: 'monto'},
	    {name: 'debhab'}
	]);
	
	var dsDetContables =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetContables)
	});
						
	var cmDetContables = new Ext.grid.ColumnModel([
        {header: "<CENTER>Cuenta</CENTER>", width: 60, align: 'center', sortable: true, dataIndex: 'sc_cuenta'},
        {header: "<CENTER>Descripción</CENTER>", width: 80, sortable: true, dataIndex: 'descripcion'},
        {header: "<CENTER>Procede</CENTER>", width: 30, sortable: true, dataIndex: 'procede_doc', align: 'center'},
		{header: "<CENTER>Documento</CENTER>", width: 40, sortable: true, dataIndex: 'documento', align: 'center'},
		{header: "<CENTER>Operación</CENTER>", type: 'float', width: 40, align: 'center', sortable: true, dataIndex: 'debhab', renderer: MostrarOperacion},
		{header: "<CENTER>Monto</CENTER>", type: 'float', width: 40, align: 'right', sortable: true, dataIndex: 'monto'},
		
	]);
	//fin del datastore y columnmodel para la grid de bienes
	
	//creando grid para los detalles de bienes
	gridDetContables = new Ext.grid.GridPanel({
 		width:800,
 		height:200,
		frame:true,
		title:"<H1 align='center'>Detalles Contables</H1>",
		style: 'position:absolute;left:10px;top:210px',
		autoScroll:true,
 		border:true,
 		ds: dsDetContables,
   		cm: cmDetContables,
   		stripeRows: true,
  		viewConfig: {forceFit:true},
	});
	
	//-------------------------------------------------------------------------------------------------------------------------	

	//Creando el formulario de totales
	fieldset = new Ext.form.FieldSet({
		width: 280,
		height: 120,
		title: 'Totales',
		style: 'position:absolute;left:500px;top:415px',
		cls :'fondo',
		items: [{
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						laberWidth: 100,
						items: [{
								xtype:"textfield",
								fieldLabel: 'Total Debe',
								labelSeparator:'',
								readOnly:true,
								id:'totaldeb',
								width:150
							}]
						}]
				},
				{
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						laberWidth: 100,
						items: [{												
								xtype:"textfield",
								fieldLabel: 'Total Haber',
								readOnly:true,
								labelSeparator:'',
								id:'totalhab',
								width:150
							}]
						}]
				},
				{
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						laberWidth: 100,
						items: [{
								xtype:"textfield",
								fieldLabel: 'Diferencia',
								readOnly:true,
								labelSeparator:'',
								id:'diferencia',
								width:150
							}]

						}]
				}]
	});
	//fin creando formulario de totales
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//Creando formulario principal 
	var Xpos = ((screen.width/2)-(430));
	var Ypos = ((screen.height/2)-(650/2));
	fromCierreEjercicio = new Ext.FormPanel({
		title: "<H1 align='center'>Cierre de Ejercicio</H1>",
		applyTo: 'formCierreEjercicio',
		width: 840,
		height: 550,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', 
		frame: true,
		autoScroll:true,
		items: [fieldset,
		        {
				xtype:"fieldset", 
			    title:'Datos del Comprobante',
			    style: 'position:absolute;left:10px;top:5px',
			    border:true,
			    width: 800,
			    cls :'fondo',
			    height: 195,
			    items: [{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:20px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
										xtype: 'textfield',
										labelSeparator :'',
										fieldLabel: 'Procedencia',
										id: 'procede',
										value: 'SCGCIE',
										readOnly: true,
										allowBlank:false,
										width:100,
										binding:true,
										defaultvalue:'',
										hiddenvalue:'',
									}]
								}]
			    		},
			    		{
				    	layout:"column",
					    defaults: {border: false},
					    style: 'position:absolute;left:550px;top:20px',
					    border:false,
						items:[{
								layout:"form",
								border:false,
								labelWidth:50,
								items:[{
										xtype:'textfield',
										labelSeparator :'',
										fieldLabel:"Fecha",
										name:'Fecha',
										id:'fecha',
										readOnly:true,
										allowBlank:false,
										width:100,
										binding:true,
										defaultvalue:'1900-01-01',
										hiddenvalue:'',
										value: new Date().format('31-12-Y')
									}]
								}]
			    		},
			    		{
				    	layout:"column",
					    defaults: {border: false},
					    style: 'position:absolute;left:15px;top:50px',
					    border:false,
					    items:[{
						    	layout:"form",
							    border:false,
								labelWidth:100,
								items:[{
										xtype: 'textfield',
										labelSeparator :'',
										fieldLabel: 'Comprobante',
										readOnly:true,
										id: 'comprobante',
										width: 150,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
									}]
					    		}]
			    		},
			    		{
				    	  layout:"column",
				    	  defaults: {border: false},
				    	  style: 'position:absolute;left:15px;top:80px',
				    	  border:false,
				    	  items:[{
					    		  layout:"form",
					    		  border:false,
					    		  labelWidth:100,
					    		  items:[{
						    			  xtype: 'textarea',
						    			  labelSeparator :'',
						    			  fieldLabel: 'Descripci&#243;n',
						    			  id: 'descripcion',
						    			  readOnly:true,
						    			  width: 600,
						    			  row: 2,
						    			  binding:true,
						    			  hiddenvalue:'',
						    			  defaultvalue:'',
						    			  allowBlank:true,
						    		  }]
				    	  		}]
			    		},
			    		{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:150px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
										xtype: "radiogroup",
										labelSeparator:'',
										binding:true,
										hiddenvalue:'',
										defaultvalue:'A',	
										columns: [110,110],
										id:"tipo_cierre",
										items: [
									        {boxLabel: 'Cierre Anual', name: 'tipo', inputValue: 'A', checked:true, listeners:{	
												'check': function (checkbox, checked){
													if(checked){
														Ext.getCmp('mes').reset();
														Ext.getCmp('mes').disable();
														Ext.getCmp('fecha').setValue(new Date().format('31-12-Y'));
													}
												}
									        }},
									        {boxLabel: 'Cierre Mensual', name: 'tipo', inputValue: 'M',	listeners:{	
												'check': function (checkbox, checked){
													if(checked){
														Ext.getCmp('mes').enable();
														Ext.getCmp('fecha').setValue(new Date().format('d-m-Y'));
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
						style: 'position:absolute;left:355px;top:152px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [cmbMeses]
							}]
			    		},
			    		{
						xtype: 'hidden',
						id: 'ctaban',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'-------------------------'
			    		},
			    		{
						xtype: 'hidden',
						id: 'codban',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'---'
			    		},
			    		{
						xtype: 'hidden',
						id: 'tipo_destino',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'-'
			    		},
						{
						xtype: 'hidden',
						id: 'cod_pro',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'----------'
						},
						{
						xtype: 'hidden',
						id: 'ced_bene',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'----------'
						}]
		},gridDetContables]
	});	
}); //fin creando formulario principal con parametros de busqueda y grid de modificaciones
	
	//-------------------------------------------------------------------------------------------------------------------------		 

	//Funcion que limpia la pantalla para generar un nuevo comprobante contable
	function irNuevo(){
		limpiarFormulario(fromCierreEjercicio);
		gridDetContables.store.removeAll();
	}
	
	//-------------------------------------------------------------------------------------------------------------------------		 

	//Funcion que busca los comprobantes de cierre creados
	function irBuscar(){
		CatalogoComprobante();
	}
	
	//-------------------------------------------------------------------------------------------------------------------------		 

	//Funcion que procesa el cierre de ejercicio (anual/mensual)
	function irProcesar()
	{
		var procesando = '';
		if(Ext.getCmp('tipo_cierre').items.items[0].checked){
			procesando = 'PROCESANDO CIERRE DE EJERCICIO ANUAL';
		}
		else{
			procesando = 'PROCESANDO CIERRE DE EJERCICIO MENSUAL';
		}
		var valido=true;
		if(valido){
			obtenerMensaje('procesar','',procesando);
			var cadjson = "{'operacion':'procesar','codsis':'"+sistema+"','nomven':'"+vista+"',"+getJsonFormulario(fromCierreEjercicio);
			cadjson += "}";
			try{
				var objjson = Ext.util.JSON.decode(cadjson);
				if(typeof(objjson) == 'object'){
					var parametros = 'ObjSon=' + cadjson;
					Ext.Ajax.request({
						url : '../../controlador/scf/sigesp_ctr_scf_cierre.php',
						params : parametros,
						method: 'POST',
						success: function ( result, request){
		 				datos = result.responseText;
							Ext.Msg.hide();
							var datajson = eval('(' + datos + ')');
							if(datajson.raiz.valido==true)
							{
								Delay(500);
								Ext.MessageBox.show({
									title:'Mensaje',
									msg:datajson.raiz.mensaje,
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.INFO
								});
								irNuevo();
							}
							else
							{
								Ext.MessageBox.alert('Error', datajson.raiz.mensaje);
							}
				    	}
					});
				}
			}	
			catch(e){
				alert('Verifique los datos, esta insertando caracteres invalidos '+e);
			}
		}
	}
	
	//-------------------------------------------------------------------------------------------------------------------------		 

	//Funcion que elimina el comprobante contable
	function irEliminar()
	{
		var aux = formatoNumericoMostrar(0,2,'.',',','','','-','');
		function respuesta(btn){
			if(btn=='yes'){
				obtenerMensaje('procesar','','Procesando Información');
				var cadjson = "{'operacion':'eliminar','codsis':'"+sistema+"','nomven':'"+vista+"',"+getJsonFormulario(fromCierreEjercicio);
				cadjson += "}";
	        	try{
	        		var objjson = Ext.util.JSON.decode(cadjson);
	        		if(typeof(objjson) == 'object'){
	        			var parametros = 'ObjSon=' + cadjson;
	        			Ext.Ajax.request({
	        				url : '../../controlador/scf/sigesp_ctr_scf_cierre.php',
	        				params : parametros,
	        				method: 'POST',
	        				success: function ( result, request){
		        				datos = result.responseText;
								Ext.Msg.hide();
								var datajson = eval('(' + datos + ')');
								if(datajson.raiz.valido==true)
								{
									Delay(500);
									Ext.MessageBox.show({
										title:'Mensaje',
										msg:datajson.raiz.mensaje,
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.INFO
									});
									irNuevo();
								}
								else
								{
									Ext.MessageBox.alert('Error', datajson.raiz.mensaje);
								}
	        		    	}
	        			});
	        		}
	        	}	
	        	catch(e){
	        		alert('Verifique los datos, esta insertando caracteres invalidos '+e);
	        	}
			}
		}	
		if(Actualizar){
			Ext.MessageBox.confirm('Confirmar', '&#191;Desea eliminar este registro&#63;', respuesta); 
		}
		else{
			Ext.Msg.show({
					title:'Mensaje',
					msg: 'El cierre debe estar ejecutado para poder eliminarlo, verifique por favor',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
			}); 
		}
	}
	
	//-------------------------------------------------------------------------------------------------------------------------		 

	//Funcion que retorna la descripcion de la operacion del comprobante
	function MostrarOperacion(valor){
		if(valor=='D'){
			return 'Debe';
		}
		else if(valor=='H'){
			return 'Haber';
		}
	}
	
	//----------------------------------------------------------------------------------------------------------------------------------
	
	//Funcion que completa el comprbante con ceros para alcanzar la longitud maxima
	function CatalogoComprobante()
	{
		//componente catalogo de proveedores
		var reCatProv = Ext.data.Record.create([
			{name: 'cod_pro'}, //campo obligatorio                             
			{name: 'nompro'},  //campo obligatorio
			{name: 'dirpro'},  //campo obligatorio
			{name: 'rifpro'}   //campo obligatorio
		]);

		var comcampocatprov = new com.sigesp.vista.comCatalogoProveedor({
			idComponente:'scgdos',
			reCatalogo: reCatProv,
			rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_comcatproveedor.php',
			parametros: "ObjSon={'operacion': 'buscarProveedores'",
			soloCatalogo: true,
			arrSetCampo:[{campo:'catcodpro',valor:'cod_pro'},
					     {campo:'catnom_pro',valor:'nompro'}],
			numFiltroNoVacio: 1
		});
		
		//componente catalogo de beneficiarios
		var reCatBene = Ext.data.Record.create([
			{name: 'ced_bene'}, //campo obligatorio                             
			{name: 'nombene'},  //campo obligatorio
			{name: 'apebene'},  //campo obligatorio
			{name: 'dirbene'}   //campo obligatorio
		]);

		var comcampocatbene = new com.sigesp.vista.comCatalogoBeneficiario({
			idComponente:'scgdos',
			reCatalogo: reCatBene,
			rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_comcatbeneficiario.php',
			parametros: "ObjSon={'operacion': 'buscarBeneficiarios'",
			soloCatalogo: true,
			arrSetCampo:[{campo:'catcodpro',valor:'ced_bene'},
					     {campo:'catnom_pro',valor:'nombene'}],
			numFiltroNoVacio: 1
		});
		
		//creando store para el combo destino
		var destinoProBen = [
		    ['Proveedor','P'],
			['Beneficiario','B']
		]; 

		var stdestinoProBen = new Ext.data.SimpleStore({
			fields : [ 'etiqueta', 'valor' ],
			data : destinoProBen
		});
		//fin creando store para el combo destino 

		//creando objeto combo destino
		var cmbdestinoProBen = new Ext.form.ComboBox({
			store : stdestinoProBen,
			fieldLabel : 'Tipo ',
			labelSeparator : '',
			editable : false,
			displayField : 'etiqueta',
			valueField : 'valor',
			id : 'combodestino',
			binding:true,
			hiddenvalue:'',
			defaultvalue:'-',
			allowBlank:false,
			width:130,
			typeAhead: true,
			emptyText:'Seleccione',
			triggerAction:'all',
			forceselection:true,
			binding:true,
			mode:'local',
			listeners: {
				'select': function(valor){
					if(valor.getValue()=="P") {
						comcampocatprov.mostrarVentana();
					}
					else{
						comcampocatbene.mostrarVentana();
					}
				}
			}
		});
		
		//creando datastore y columnmodel para la grid de los comprobantes contables
		var reComprobante = Ext.data.Record.create([
		    {name: 'comprobante'},
			{name: 'procede'},
			{name: 'descripcion'},
		    {name: 'fecha'},
		    {name: 'codban'},
		    {name: 'ctaban'},
		    {name: 'tipo_destino'},
		    {name: 'cod_pro'},
		    {name: 'ced_bene'},
		    {name: 'monto'}
		    
		]);
		
		var dsComprobante =  new Ext.data.Store({
			reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reComprobante)
		});
							
		var cmComprobante = new Ext.grid.ColumnModel([
	        {header: "<CENTER>Comprobante</CENTER>", width: 60, align: 'center', sortable: true, dataIndex: 'comprobante'},
	        {header: "<CENTER>Descripción</CENTER>", width: 60, sortable: true, dataIndex: 'descripcion'},
	        {header: "<CENTER>Procede</CENTER>", width: 30, sortable: true, dataIndex: 'procede', align: 'center'},
			{header: "<CENTER>Fecha</CENTER>", width: 30, sortable: true, dataIndex: 'fecha', align: 'center'},
			{header: "<CENTER>Proveedor</CENTER>", type: 'float', width: 40, align: 'center', sortable: true, dataIndex: 'cod_pro'},
			{header: "<CENTER>Beneficiario</CENTER>", type: 'float', width: 40, align: 'right', sortable: true, dataIndex: 'ced_bene'},
			{header: "<CENTER>Monto</CENTER>", type: 'float', width: 40, align: 'right', sortable: true, dataIndex: 'monto'},
		]);
		//fin del datastore y columnmodel para la grid de bienes
		
		//creando grid para los detalles de bienes
		gridComprobante = new Ext.grid.GridPanel({
	 		width:780,
	 		height:250,
			frame:true,
			title:"",
			style: 'position:absolute;left:15px;top:170px',
			autoScroll:true,
	 		border:true,
	 		ds: dsComprobante,
	   		cm: cmComprobante,
	   		stripeRows: true,
	  		viewConfig: {forceFit:true}
		});
		
		//Metodo que realiza cambios despues de editar la grid de los comprobantes
		gridComprobante.on({
			'rowdblclick': {
				fn: function(grid, numFila, evento){
					var registro = grid.getStore().getAt(numFila);
					aceptar(registro);
	 		    }
			}
		});
		
		var	formVentanaCatalogo = new Ext.FormPanel({
			width: 830,
			height: 480,
			style: 'position:absolute;left:5px;top:10px',
			frame: true,
			autoScroll:false,
			items: [{
					xtype:"fieldset", 
					title:'Datos del Comprobante Contable',
					style: 'position:absolute;left:15px;top:10px',
					border:true,
					cls: 'fondo',
					width: 780,
					height: 150,
					items:[{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:15px;top:20px',
							items: [{
									layout: "form",
									border: false,
									labelWidth: 100,
									items: [{
											xtype: 'textfield',
											labelSeparator :'',
											fieldLabel: 'Comprobante',
											id: 'numcomprobante',									
											width: 170,
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15'},
											changeCheck: function(){
												var textvalor = this.getValue();
												dsComprobante.filter('comprobante',textvalor,true);
												if(String(textvalor) !== String(this.startValue)){
													this.fireEvent('change', this, textvalor, this.startValue);
												} 
											}, 
											initEvents: function(){
												AgregarKeyPress(this);
											}
										}]
									}]
							},
							{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:15px;top:80px',
							items: [{
									layout: "form",
									border: true,
									labelWidth: 100,
									items: [cmbdestinoProBen]
									},
									{
									layout: "form",
									border: false,
									labelWidth: 10,
									items: [{
											xtype: 'textfield',
											fieldLabel: '',
											labelSeparator :'',
											id: 'catcodpro',
											disabled:true,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'----------',
											allowBlank:true,
											width: 130
										}]
									},
									{
									layout: "form",
									border: false,
									labelWidth: 10,
									items: [{
											xtype: 'textfield',
											fieldLabel: '',
											labelSeparator :'',
											id: 'catnom_pro',
											disabled:true,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'Ninguno',
											allowBlank:true,
											width: 310
										}]
									}]
							},
				{
		    	layout:"column",
			    defaults: {border: false},
			    style: 'position:absolute;left:520px;top:20px',
			    border:false,
				items:[{
						layout:"form",
						border:false,
						labelWidth:100,
						items:[{
								xtype:"datefield",
								labelSeparator :'',
								fieldLabel:"Fecha Desde",
								name:'Fecha',
								id:'fecdesde',
								allowBlank:false,
								width:100,
								binding:true,
								defaultvalue:'1900-01-01',
								hiddenvalue:'',
								value: new Date().format('01-m-Y'),
								autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
								}]
						}]
			    },
				{
		    	layout:"column",
			    defaults: {border: false},
			    style: 'position:absolute;left:520px;top:50px',
			    border:false,
				items:[{
						layout:"form",
						border:false,
						labelWidth:100,
						items:[{
								xtype:"datefield",
								labelSeparator :'',
								fieldLabel:"Hasta",
								name:'Fecha',
								id:'fechasta',
								allowBlank:false,
								width:100,
								binding:true,
								defaultvalue:'1900-01-01',
								hiddenvalue:'',
								value: new Date().format('d-m-Y'),
								autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
							}]
						}]
			    },
			    {
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:50px',
				items: [{
						layout: "form",
						border: false,
						labelWidth: 100,
						items: [{
								xtype: 'textfield',
								fieldLabel: 'Procedencia',
								labelSeparator :'',
								id: 'procedencia',
								width: 170,
								readOnly:true,
								value:'SCGCIE'
							}]
					}]
				},gridComprobante,
				{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:670px;top:115px', 
				border:false,
				items:[{
						layout:"form",
						border:false,
						items:[{
								xtype: 'button',
								fieldLabel: '',
								id: 'btagregar',
								text: 'Buscar',
								iconCls: 'menubuscar',
								handler: function(){
									if(Ext.getCmp('fecdesde').getValue().format('Y-m-d')<=Ext.getCmp('fechasta').getValue().format('Y-m-d')){
										obtenerMensaje('procesar','','Buscando Datos');
					   					
				   						//Buscar ordenes de compra
						   				var JSONObject = {
						   					'operacion'   : 'buscarComprobantesContables',
						   					'comprobante' : Ext.getCmp('numcomprobante').getValue(),
						   					'procede'     : Ext.getCmp('procedencia').getValue(),
						   					'tipo'        : Ext.getCmp('combodestino').getValue(),
						   					'provben'     : Ext.getCmp('catcodpro').getValue(),
						   					'fecdesde'    : Ext.getCmp('fecdesde').getValue().format('Y-m-d'),
						   					'fechasta'    : Ext.getCmp('fechasta').getValue().format('Y-m-d'),
						   				}
						   				
						   				var ObjSon = JSON.stringify(JSONObject);
						   				var parametros = 'ObjSon='+ObjSon; 
						   				Ext.Ajax.request({
						   					url : '../../controlador/scf/sigesp_ctr_scf_comprobante_contable.php',
						   					params : parametros,
						   					method: 'POST',
						   					success: function ( resultado, request){
						   						Ext.Msg.hide();
						   						var datos = resultado.responseText;
						   						var objCmp = eval('(' + datos + ')');
						   						if(objCmp!=''){
						   							if(objCmp!='0'){
						   								if(objCmp.raiz == null || objCmp.raiz ==''){
						   									Ext.MessageBox.show({
											 					title:'Advertencia',
											 					msg:'No existen datos para mostrar',
											 					buttons: Ext.Msg.OK,
											 					icon: Ext.MessageBox.WARNING
											 				});
															gridComprobante.store.removeAll();
														}
														else{
						   									gridComprobante.store.loadData(objCmp);
														}
						   							}
						   							else{
						   								Ext.MessageBox.show({
											 				title:'Advertencia',
											 				msg:'',
											 				buttons: Ext.Msg.OK,
											 				icon: Ext.MessageBox.WARNING
											 			});
						   							}
						   						}
						   					}//fin del success	
						   				});//fin del ajax request
									}
									else{
										Ext.MessageBox.show({
							 				title:'Mensaje',
							 				msg:'El rango de fechas no es correcto !!!',
							 				buttons: Ext.Msg.OK,
							 				icon: Ext.MessageBox.WARNING
							 			});
									}
								}
							}]
					}]
				},
				{
				layout:"column",
				defaults:{border: false},
				style:'position:absolute;left:600px;top:420px', 
				border:false,
				items:[{
						buttons: [{
								text:'Aceptar',  
								handler: function()
								{
									var registro = gridComprobante.getSelectionModel().getSelected();	
								    aceptar(registro);
								}
								},
								{
								text: 'Salir',
								handler: function()
								{
									ventanaEstructura.destroy();
								}
								}]
						}]
				}]
			}]
		});
		
		formVentanaCatalogo.add(gridComprobante);
		
	    var ventanaEstructura = new Ext.Window({
	    	width:850, 
	        height:520,
	        closable:true,
	    	border:false,
	    	modal: true,
	    	frame:true,
	    	title:"<H1 align='center'>Cat&#225;logo de Comprobantes Contables</H1>",
	    	items:[formVentanaCatalogo], 
	    });
	    
	    ventanaEstructura.show();
	    
	    //function que setea los datos en el formulario principal
	    function aceptar(registro)
	    {
	    	setDataFrom(fromCierreEjercicio,registro);
	    	Actualizar=true;
	    	var valor=Ext.util.Format.substr(registro.get('comprobante'),9,2);
	    	if(valor!='E-'){
	    		var radio = Ext.getCmp('tipo_cierre');
	    		radio.items.items[0].setValue(false);
	    		radio.items.items[1].setValue(true);
	    		Ext.getCmp('mes').enable();
	    		Ext.getCmp('mes').setValue(valor);
	    	}
	    	else{
	    		var radio = Ext.getCmp('tipo_cierre');
	    		radio.items.items[0].setValue(true);
	    		radio.items.items[1].setValue(false);
	    	}
	    	Ext.getCmp('totaldeb').setValue(registro.get('monto'));
			Ext.getCmp('totalhab').setValue(registro.get('monto'));
			Ext.getCmp('diferencia').setValue(formatoNumericoMostrar(0,2,'.',',','','','-',''));
			obtenerMensaje('procesar','','Buscando Datos');
			//Buscar los detalles contables
			var JSONObject = {
				'operacion'   : 'buscarDetallesContables',
				'comprobante' : registro.get('comprobante'),
				'procede'     : registro.get('procede'),
				'fecha'       : registro.get('fecha'),
				'codban'      : registro.get('codban'),
				'ctaban'      : registro.get('ctaban')
			}
			
			var ObjSon = JSON.stringify(JSONObject);
			var parametros = 'ObjSon='+ObjSon; 
			Ext.Ajax.request({
				url : '../../controlador/scf/sigesp_ctr_scf_comprobante_contable.php',
				params : parametros,
				method: 'POST',
				success: function ( resultado, request){
					Ext.Msg.hide();
					var datos = resultado.responseText;
					var objCmp = eval('(' + datos + ')');
					if(objCmp!=''){
						if(objCmp!='0'){
							if(objCmp.raiz == null || objCmp.raiz ==''){
								Ext.MessageBox.show({
				 					title:'Advertencia',
				 					msg:'No existen datos para mostrar',
				 					buttons: Ext.Msg.OK,
				 					icon: Ext.MessageBox.WARNING
								});
								gridDetContables.store.removeAll();
							}
							else{
								gridDetContables.store.loadData(objCmp);
							}
						}
						else{
							Ext.MessageBox.show({
				 				title:'Advertencia',
				 				msg:'',
				 				buttons: Ext.Msg.OK,
				 				icon: Ext.MessageBox.WARNING
							});
						}
					}
				}//fin del success	
			});//fin del ajax request
			gridComprobante.destroy();
			ventanaEstructura.destroy();
	    }
	}
	
	
	
