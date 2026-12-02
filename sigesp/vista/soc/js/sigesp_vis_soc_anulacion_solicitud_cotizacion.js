///**
// * 
// */
var fromAnulacionSolCot = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;
var gridSolCot = null;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//Datos del combo tipo distribucion
	var tipo = [ [ 'BIENES', 'B' ], 
	             [ 'SERVICIOS', 'S' ] ];
	
	var stTipo = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : tipo
	});
	
	//-------------------------------------------------------------------------------------------------------------------------	

	//Creando el campo de solicitid de cotizacion
	var reVentana = Ext.data.Record.create([
          {name: 'numsolcot'}, 
          {name: 'obssol'},
		  {name: 'tipsolcot'},
		  {name: 'fecsol'},
		  {name: 'montotcot'}
	]);
	                                        	
	var dsVentana =  new Ext.data.Store({
           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	});
	                                						
	 var cmVentana = new Ext.grid.ColumnModel([
           new Ext.grid.CheckboxSelectionModel(),
           {header: "<H1 align='center'>Número</H1>", width: 40, sortable: true, align: 'center', dataIndex: 'numsolcot'},
           {header: "<H1 align='center'>Observación</H1>", width: 50, sortable: true, dataIndex: 'obssol'},
           {header: "<H1 align='center'>Tipo</H1>", width: 30, sortable: true, align: 'center', dataIndex: 'tipsolcot', renderer: mostrarBieSer},
           {header: "<H1 align='center'>Fecha</H1>", width: 30, sortable: true, align: 'center', dataIndex: 'fecsol'},
           {header: "<H1 align='center'>Monto</H1>", width: 50, sortable: true, align: 'right', dataIndex: 'montotcot'}
	]);
	//fin creando datastore y columnmodel para el catalogo de solicitud de cotizacion
	 
	 gridSolCot = new Ext.grid.GridPanel({
	 		width:650,
	 		height:250,
			frame:true,
			title: "<H1 align='center'>Cantidad de Registros</H1>",
			style: 'position:absolute;left:10px;top:180px',
			autoScroll:true,
			enableColumnHide: false,
			enableHdMenu: false,
			border:true,
			ds: dsVentana,
    		cm: cmVentana,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
	 
	//-------------------------------------------------------------------------------------------------------------------------		 
	
	//creando formulario principal 
	var Xpos = ((screen.width/2)-(375));
	var Ypos = ((screen.height/2)-(650/2));
	fromAnulacionSolCot = new Ext.FormPanel({
		title: "<H1 align='center'>Anulación de Solicitud de Cotización</H1>",
		applyTo: 'formAnulacionSolCot',
		width: 685,
		height: 500,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', //'position:absolute;margin-left:'+Xpos+'px;margin-top:45px;',
		frame: true,
		autoScroll:false,
		items: [{
			xtype:"fieldset", 
			title:'Datos de la Solicitud de Cotización',
			style: 'position:absolute;left:10px;top:5px',
			border:true,
			width: 650,
			cls :'fondo',
			height: 160,
			items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						style:'font-weight: bold; border:none;background:#f1f1f1',
						fieldLabel: 'Fecha',
						id: 'fecsol',
						width: 90,
						readOnly:true,
						value: obtenerFechaActual(),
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
					labelWidth:80,
					items:[{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Número',
						id: 'numsolcot',
						autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15',onkeypress: "return keyRestrict(event,'0123456789-');"},
						width: 150,
						formatonumerico:false,
						allowBlank:false,
						changeCheck: function(){
							var textvalor = this.getValue();
							dsVentana.filter('numsolcot',textvalor,true);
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
		 		 layout:"column",
			     defaults: {border: false},
			     style: 'position:absolute;left:15px;top:80px',
			     border:false,
			     items:[{
			    	 layout:"form",
					 border:false,
					 labelWidth:80,
					 items:[{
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
		    	layout:"column",
			    defaults: {border: false},
			    style: 'position:absolute;left:400px;top:50px',
			    border:false,
				items:[{
					layout:"form",
					border:false,
					labelWidth:50,
					items:[{
						xtype:"datefield",
						labelSeparator :'',
						fieldLabel:"Desde",
						name:"fechadesde",
						id: 'fecdes',
						value: new Date().format('01/m/Y'),
						allowBlank:true,
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
						changeCheck: function(){
							var textvalor = this.getValue();
							dsVentana.filter('fecdes',textvalor,true);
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
			   layout:"column",
			   defaults: {border: false},
			   style: 'position:absolute;left:400px;top:80px',
			   border:false,
			   items:[{
				   layout:"form",
				   border:false,
			   	   labelWidth:50,
				   items:[{
					   xtype:"datefield",
					   fieldLabel:"Hasta",
					   labelSeparator :'',
					   name:"fechahasta",
					   id: 'fechas',
					   value: new Date().format('d/m/Y'),
					   allowBlank:true,
					   autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
					   changeCheck: function(){
						   var textvalor = this.getValue();
						   dsVentana.filter('fechas',textvalor,true);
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
		},
		{
			layout:"column",
			defaults: {border: false},
			style: 'position:absolute;left:430px;top:130px',
			border:false,
			items:[{
				layout:"form",
				border:false,
				items:[{
					xtype: 'button',
					labelSeparator :'',
					fieldLabel: '',
					id: 'btbuscar',
					iconCls: 'menubuscar',
					text: 'Buscar Solicitudes de Cotización',
					iconCls: 'menubuscar',
					handler: function(){
					
						if(Ext.getCmp('fecdes').getValue()>Ext.getCmp('fechas').getValue()){
							Ext.MessageBox.show({
								title:'Advertencia',
								msg:'El rango de fechas no es valido!!!',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.WARNING
							});
						}
						else{
							obtenerMensaje('procesar','','Buscando Datos');
							
							var fechadesde = Ext.getCmp('fecdes').getValue();
							var fechahasta = Ext.getCmp('fechas').getValue();
							
							if(fechadesde!=''){
								fechadesde = Ext.getCmp('fecdes').getValue().format('d/m/Y');
							}
							if(fechahasta!=''){
								fechahasta = Ext.getCmp('fechas').getValue().format('d/m/Y');
							}
							
							//Buscar solicitudes de cotizacion (creancion del objeto json)
							var JSONObject = {
									'operacion'      : 'buscar_solcot',
				   					'numsolcot'      : Ext.getCmp('numsolcot').getValue(),
				   					'tipsolcot'      : Ext.getCmp('tipsolcot').getValue(),
				   					'codpro'         : "",
				   					'fecdes'         : fechadesde,
			   			    	    'fechas'         : fechahasta,
			   			    	    'origenCat'      : "Anulacion",
							}
							var ObjSon = JSON.stringify(JSONObject);
							var parametros = 'ObjSon='+ObjSon; 
							Ext.Ajax.request({
								url : '../../controlador/soc/sigesp_ctr_soc_solicitud_cotizacion.php',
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
												gridSolCot.store.loadData(objetoMovbco);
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
										gridSolCot.store.loadData(objetoMovbco);
									}
								}//fin de success	
							});//fin de ajax request
						}
					}
				}]
			}]
		},gridSolCot]
	});
	//fin creando formulario principal con parametros de busqueda y grid de modificaciones	
});

	//------------------------------------------------------------------------------------------//	 
	
	function irCancelar(){
		limpiarFormulario(fromAnulacionSolCot);
		gridSolCot.store.removeAll();
	}
	
	function irNuevo(){
		
	}
	
	function irProcesar(){
		var cadenajson = "{'operacion':'actualizar_estatus','codsis':'SOC','nomven':'sigesp_vis_soc_anulacion_solicitud_cotizacion.html','estcot':'"+'A'+"','arrSolCot':[";
		var detalles = gridSolCot.getSelectionModel().getSelections(); 
		var total = detalles.length; 
		if (total>0){
		obtenerMensaje('procesar','','Procesando Datos');
		for (var i = 0; i <= total - 1; i++) {
			if (i == 0) {
       			cadenajson = cadenajson + "{'numsolcot':'"+detalles[i].get('numsolcot')+"',"+ 			
       			"'tipsolcot' :'"+detalles[i].get('tipsolcot')+"'}";                
			}
			else {
				cadenajson = cadenajson + ",{'numsolcot':'"+detalles[i].get('numsolcot')+"',"+ 			
				"'tipsolcot' :'"+detalles[i].get('tipsolcot')+"'}";               
			}
			}
		   cadenajson = cadenajson +"]}";	
			var parametros = 'ObjSon='+cadenajson;
			Ext.Ajax.request({
				url : '../../controlador/soc/sigesp_ctr_soc_anulacion_solicitud_cotizacion.php',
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
				msg:'Debe seleccionar al menos un documento a procesar',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.INFO
			});
		}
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
	
	//Metodo para que muestre en la grid si es B-Bien sino S-Servicio
	function mostrarBieSer(valor)
	{
		if(valor=='B'){
			return 'Bien';
		}
		else
			return 'Servicio';
	}
	

	
