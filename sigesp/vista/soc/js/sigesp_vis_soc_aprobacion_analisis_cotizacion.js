/**
 * 
 */
var fromAprobacionAnalisisCotizacion = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;
var gridAnalisisCotizacion = null;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//Data del combo operacion
	var reOperacion = [ [ 'Aprobación', 'A' ], 
	                  [ 'Reverso de Aprobación', 'R' ] ];
	
	var stOperacion = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : reOperacion
	});
	
	//-------------------------------------------------------------------------------------------------------------------------	

	//Data del combo tipo distribucion (Bien-Servicio)
	var tipo = [ [ 'BIENES', 'B' ], 
	             [ 'SERVICIOS', 'S' ] ];
	
	var stTipo = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : tipo
	});

	//-------------------------------------------------------------------------------------------------------------------------	

	//Creando el campo de analisis de cotizacion
	var reVentana = Ext.data.Record.create([
        {name: 'numanacot'}, 
        {name: 'obsana'},
        {name: 'fecanacot'},
	    {name: 'tipsolcot'}
  	]);
  	                                        	
  	var dsVentana =  new Ext.data.Store({
         reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
  	});
  	                                						
  	 var cmVentana = new Ext.grid.ColumnModel([
         new Ext.grid.CheckboxSelectionModel(),
         {header: "<H1 align='center'>Número</H1>", width: 40, sortable: true, align: 'center', dataIndex: 'numanacot'},
         {header: "<H1 align='center'>Observación</H1>", width: 60, sortable: true, dataIndex: 'obsana'},
         {header: "<H1 align='center'>Fecha</H1>", width: 30, sortable: true, align: 'center', dataIndex: 'fecanacot', renderer: Ext.util.Format.dateRenderer('d/m/Y')},
         {header: "<H1 align='center'>Tipo</H1>", width: 30, sortable: true, align: 'center', dataIndex: 'tipsolcot', renderer: mostrarBieSer}
  	]);
	//fin creando datastore y columnmodel para el catalogo de analisis de cotizacion
	 
	 gridAnalisisCotizacion = new Ext.grid.GridPanel({
	 		width:600,
	 		height:200,
			frame:true,
			title: "<H1 align='center'>Cantidad de Registros</H1>",
			style: 'position:absolute;left:15px;top:235px',
			autoScroll:true,
			enableColumnHide: false,
			enableHdMenu: false,
			border:true,
			ds: dsVentana,
    		cm: cmVentana,
			sm:new Ext.grid.CheckboxSelectionModel(),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
	 
	 //-------------------------------------------------------------------------------------------------------------------------		 
	
	//Creando formulario principal 
	var Xpos = ((screen.width/2)-(330)); 
	var Ypos = ((screen.height/2)-(650/2));
	fromAprobacionAnalisisCotizacion = new Ext.FormPanel({
		title: "<H1 align='center'>Aprobación de Análisis de Cotizaciones</H1>",
		applyTo: 'formAprobacionAnalisisCotizacion',
		width: 635,
		height: 500,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', //'position:absolute;margin-left:'+Xpos+'px;margin-top:45px;',
		frame: true,
		autoScroll:true,
		items: [{//fromDatos,fromDatAnaCot,
			xtype:"fieldset", 
			title:'Datos de la Operación',
			style: 'position:absolute;left:10px;top:5px',
			border:true,
			width: 600,
			cls :'fondo',
			height: 65,
			items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'combo',
						fieldLabel: 'Operación',
						labelSeparator :'',
						id: 'tipo',
						store : stOperacion,
						editable : false,
						displayField : 'col',
						valueField : 'tipo',
						typeAhead : true,
						triggerAction : 'all',
						mode : 'local',
						emptyText:'----Seleccione----',
						listWidth:160,
						width:160
					}]
				}]
			},
			{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:420px;top:20px',
				border:false,
				items:[{
					layout:"form",
					border:false,
					labelWidth:50,
					items:[{
						xtype: 'textfield',
						labelSeparator :'',
						style:'font-weight: bold; border:none;background:#f1f1f1',
						fieldLabel: 'Fecha',
						readOnly:true,
						width: 90,
						id: 'fecapro',
						value: obtenerFechaActual(),
					}]
				}]
			}]
		},{
			xtype:"fieldset", 
			title:'Datos del Análisis de Cotización',
			style: 'position:absolute;left:10px;top:80px',
			border:true,
			width: 600,
			cls :'fondo',
			height: 140,
			items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:30px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Número',
						id: 'numanacot',
						autoCreate: {tag: 'input', type: 'text', size: '50', autocomplete: 'off', maxlength: '50', onkeypress: "return keyRestrict(event,'0123456789-');"},
						width: 150,
						formatonumerico:false,
						allowBlank:false,
						changeCheck: function(){
							var textvalor = this.getValue();
							dsVentana.filter('numanacot',textvalor,true);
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
				style: 'position:absolute;left:15px;top:60px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'combo',
						fieldLabel: 'Tipo',
						labelSeparator :'',
						id: 'tipsolcot',
						store : stTipo,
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
							dsVentana.filter('tipsolcot',textvalor,true);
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
				style: 'position:absolute;left:330px;top:30px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 100,
					items: [{
						xtype:"datefield",
						labelSeparator :'',
						fieldLabel:"Fecha Inicio",
						name:"fechadesde",
						id: 'fechadesde',
						allowBlank:true,
						changeCheck: function(){
							var textvalor = this.getValue();
							dsVentana.filter('fechadesde',textvalor,true);
							if(String(textvalor) !== String(this.startValue)){
								this.fireEvent('change', this, textvalor, this.startValue);
							} 
						}, 
						initEvents: function(){
							AgregarKeyPress(this);
						},
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}	
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:330px;top:60px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 100,
					items: [{
						xtype:"datefield",
						fieldLabel:"Fecha Fin",
						labelSeparator :'',
						name:"fechahasta",
						id: 'fechahasta',
						allowBlank:true,
						changeCheck: function(){
							var textvalor = this.getValue();
							dsVentana.filter('fechahasta',textvalor,true);
							if(String(textvalor) !== String(this.startValue)){
								this.fireEvent('change', this, textvalor, this.startValue);
							} 
						}, 
						initEvents: function(){
							AgregarKeyPress(this);
						},
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}	
					}]
				}]
			}]
		}
		,{
			layout:"column",
			defaults: {border: false},
			style: 'position:absolute;left:400px;top:185px',
			border:false,
			items:[{
				layout:"form",
				border:false,
				items:[{
					xtype: 'button',
					labelSeparator :'',
					fieldLabel: '',
					id: 'btbuscar',
					text: 'Buscar Análisis de Cotizaciones',
					width: 300,
					height: 300,
					iconCls: 'menubuscar',
					handler: function(){
						
						if(Ext.getCmp('tipo').getValue()!=''){
							if(Ext.getCmp('fechadesde').getValue()>Ext.getCmp('fechahasta').getValue()){
								Ext.MessageBox.show({
									title:'Advertencia',
									msg:'El rango de fechas no es valido!!!',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.WARNING
								});
							}
							else{
								obtenerMensaje('procesar','','Buscando Datos');
								
								var fechadesde = Ext.getCmp('fechadesde').getValue();
								var fechahasta = Ext.getCmp('fechahasta').getValue();
								
								if(fechadesde!=''){
									fechadesde = Ext.getCmp('fechadesde').getValue().format('d/m/Y');
								}
								if(fechahasta!=''){
									fechahasta = Ext.getCmp('fechahasta').getValue().format('d/m/Y');
								}
								
								//buscar los analisis de cotizacion (creacion del objeto json)
								var JSONObject = {
										'operacion': 'buscar_anacot',
					   					'numsolcot': "",
					   					'numanacot': Ext.getCmp('numanacot').getValue(),
					   					'tipsolcot': Ext.getCmp('tipsolcot').getValue(),
					   					'fecdes'   : fechadesde,
					   					'fechas'   : fechahasta,
					   					'origenCat': 'Aprobacion',
					   					'tipope'   : Ext.getCmp('tipo').getValue(),
					   					'codpro'   : "",
								}
								
								var ObjSon = JSON.stringify(JSONObject);
								var parametros = 'ObjSon='+ObjSon; 
								Ext.Ajax.request({
									url : '../../controlador/soc/sigesp_ctr_soc_analisis_cotizacion.php',
									params : parametros,
									method: 'POST',
									success: function ( resultado, request){
										Ext.Msg.hide();
										var datos = resultado.responseText;
										var objetoMovbco = eval('(' + datos + ')');
										if(objetoMovbco!=''){
											if(objetoMovbco!='0'){
												if(objetoMovbco.raiz == null || objetoMovbco.raiz ==''){
													Ext.MessageBox.show({
														title:'Advertencia',
														msg:'No existen datos para mostrar',
														buttons: Ext.Msg.OK,
														icon: Ext.MessageBox.WARNING
													});
												}
												else{
													gridAnalisisCotizacion.store.loadData(objetoMovbco);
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
									}//fin de success	
								});//fin de ajax request
							}
						}
						else{
							Ext.MessageBox.show({
								title:'Error',
								msg: 'Debe seleccionar el Tipo de Operacion (Aprobación-Reverso Aprobación)',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.INFO
							});
						}
					}
				}]
			}]
		},gridAnalisisCotizacion]
	});
	//fin creando formulario principal con parametros de busqueda y grid de modificaciones
	
	});

	//-------------------------------------------------------------------------------------------------------------------------		 

	function irCancelar(){
		limpiarFormulario(fromAprobacionAnalisisCotizacion);
		gridAnalisisCotizacion.store.removeAll();
	}

	function irNuevo(){
		
	}
	
	function irProcesar(){
		var fecha = new Date().format('d-m-Y');
		var cadenajson = "{'operacion':'actualizar_estatus','codsis':'SOC','nomven':'sigesp_vis_soc_aprobacion_analisis_cotizacion.html','tipope':'"+Ext.getCmp('tipo').getValue()+"'," +
								"'fecha':'"+fecha+"','arrAnaCot':[";
		var detalles = gridAnalisisCotizacion.getSelectionModel().getSelections(); 
		var total = detalles.length; 
		if (total>0){
			obtenerMensaje('procesar','','Procesando Datos');
			for(var i=0; i<=total-1; i++) {
				if(i==0){
	       			cadenajson = cadenajson + "{'numanacot':'"+detalles[i].get('numanacot')+"',"+ 			
	       			"'fecanacot' :'"+detalles[i].get('fecanacot')+"'}";                
				}
				else {
					cadenajson = cadenajson + ",{'numanacot':'"+detalles[i].get('numanacot')+"',"+ 			
	       			"'fecanacot' :'"+detalles[i].get('fecanacot')+"'}";               
				}
			}
			cadenajson = cadenajson +"]}";	
			var parametros = 'ObjSon='+cadenajson;
			Ext.Ajax.request({
				url : '../../controlador/soc/sigesp_ctr_soc_aprobacion_analisis_cotizacion.php',
				params : parametros,
				method: 'POST',
				success: function ( resultad, request ){ 
				    var respuesta = resultad.responseText;
				    if(respuesta=="1"){
						Ext.MessageBox.show({
				    		title:'Mensaje',
							msg: 'El proceso se ejecuto satisfactoriamente',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
				    	});
						irCancelar();
					}
					else{
						Ext.MessageBox.show({
				    		title:'Error',
							msg: 'Ha ocurrido un error en la operaci&#243;n, por favor intente de nuevo',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
				    	});
					}
				},
				failure: function ( result, request){ 
					Ext.MessageBox.alert('Error','Ha ocurrido un error en la operaci&#243;n, por favor intente de nuevo'); 
				} 
			});	
		}
		else{
			Ext.MessageBox.show({
				title:'Mensaje',
				msg:'Debe seleccionar al menos un documento, para procesar la informacion!!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.INFO
			});
		}
	}
	
	//Funcion que retorna Bien si es B ó Servicio si es S para ser mostrado en la gridVentanaCatalogoOrdCom
	function mostrarBieSer(valor)
	{
		if(valor=='B'){
			return 'Bien';
		}
		else
			return 'Servicio';
	}
	
	function irBuscar(){
		
	}
	
	function irEliminar(){
		
	}
	
	function irAnular(){
		
	}
	
	function irGuardar(){
		
	}
	
	function irImprimir(){
		
	}
	
	function irDescargar(){
		
	}
