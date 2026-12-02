///**
// * 
// */
var fromAnulacionAnaCot = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;
var gridAnaCot = null;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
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
		 {header: "<H1 align='center'>Código</H1>", width: 40, sortable: true, align: 'ceneter',  dataIndex: 'cod_pro'},
		 {header: "<H1 align='center'>Nombre</H1>", width: 40, sortable: true, dataIndex: 'nompro'},
		 {header: "<H1 align='center'>Dirección</H1>", width: 80, sortable: true, dataIndex: 'dirpro'},
		 {header: "<H1 align='center'>RIF</H1>", width: 40, sortable: true, align: 'ceneter', dataIndex: 'rifpro'}
	]);
		
	//componente campocatalogo para el campo proveedor
	comcampocatproveedor = new com.sigesp.vista.comCampoCatalogo({
			titvencat: "<H1 align='center'>Catálogo de Proveedores</H1>",
			anchoformbus: 480,
			altoformbus:180, 
			anchogrid: 480,
			altogrid: 410,
			anchoven: 500,
			altoven: 500,
			anchofieldset: 850,
			datosgridcat: dsProveedor,
			colmodelocat: colmodelcatproveedor, 
			rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_cambioestatus.php',
			parametros: "ObjSon={'operacion': 'buscarProveedores'",
			arrfiltro:[{etiqueta:'Código',id:'codpro',valor:'cod_pro'},
					   {etiqueta:'Nombre',id:'nompro',valor:'nompro'},
					   {etiqueta:'Dirección',id:'dirpro',valor:'dirpro'},
					   {etiqueta:'RIF',id:'rifpro',valor:'rifprov'}],
			posicion:'position:absolute;left:5px;top:70px', 
			tittxt:'Proveedor',
			idtxt:'cod_pro',
			campovalue:'cod_pro',
			anchoetiquetatext:100, 
			anchotext:150,
			anchocoltext:0.32, 
			idlabel:'nom_pro',
			labelvalue:'nompro',
			anchocoletiqueta:0.50, 
			anchoetiqueta:300,
			tipbus:'P',
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'---',
			allowblank:true
	});
	//fin componente para el campo proveedor/
	
	//-------------------------------------------------------------------------------------------------------------------------	

	//Creando el campo de solicitid de cotizacion
	var reVentana = Ext.data.Record.create([
          {name: 'numanacot'},
          {name: 'nompro'},
          {name: 'obsana'},
		  {name: 'estcondat'},
		  {name: 'fecanacot'}
	]);
	                                        	
	var dsVentana =  new Ext.data.Store({
           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	});
	                                						
	 var cmVentana = new Ext.grid.ColumnModel([
           new Ext.grid.CheckboxSelectionModel(),
           {header: "<H1 align='center'>Número</H1>", width: 50, sortable: true, dataIndex: 'numanacot'},
           {header: "<H1 align='center'>Proveedor</H1>", width: 50, sortable: true, dataIndex: 'nompro'},
           {header: "<H1 align='center'>Observación</H1>", width: 30, sortable: true, dataIndex: 'obsana'},
           {header: "<H1 align='center'>Tipo</H1>", width: 30, sortable: true, dataIndex: 'estcondat', renderer: mostrarBieSer},
           {header: "<H1 align='center'>Fecha</H1>", width: 30, sortable: true, dataIndex: 'fecanacot'}
	]);
	//fin creando datastore y columnmodel para el catalogo de solicitud de cotizacion
	 
	 gridAnaCot = new Ext.grid.GridPanel({
	 		width:650,
	 		height:250,
			frame:true,
			title: "<H1 align='center'>Cantidad de Registros</H1>",
			style: 'position:absolute;left:10px;top:190px',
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
	
	//creando formulario principal 
	var Xpos = ((screen.width/2)-(375));
	var Ypos = ((screen.height/2)-(650/2));
	fromAnulacionAnaCot = new Ext.FormPanel({
		title: "<H1 align='center'>Anulación de Análisis de Cotización</H1>",
		applyTo: 'formAnulacionAnaCot',
		width: 685,
		height: 500,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', //'position:absolute;margin-left:'+Xpos+'px;margin-top:45px;',
		frame: true,
		autoScroll:false,
		items: [{
			xtype:"fieldset", 
			title:'Datos del Análisis de Cotización',
			style: 'position:absolute;left:10px;top:5px',
			border:true,
			width: 650,
			cls :'fondo',
			height: 170,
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
						style:'font-weight: bold; border:none;background:#f1f1f1',
						fieldLabel: 'Fecha',
						id: 'fecsol',
						readOnly:true,
						width: 90,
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
					labelWidth:100,
					items:[{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Número',
						id: 'numanacot',
						autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15',onkeypress: "return keyRestrict(event,'0123456789-');"},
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
		    },comcampocatproveedor.fieldsetCatalogo,
			{
		    	layout:"column",
			    defaults: {border: false},
			    style: 'position:absolute;left:380px;top:20px',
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
						allowBlank:true,
						value: new Date().format('01/m/Y'),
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
			   style: 'position:absolute;left:380px;top:50px',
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
					   allowBlank:true,
					   value: new Date().format('d/m/Y'),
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
		},  //fromDatos,
		        {
					layout:"column",
			  		defaults: {border: false},
			  		style: 'position:absolute;left:450px;top:130px',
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
			  				text: 'Buscar Análisis de Cotizaciones',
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
									
									//Buscar analisis de cotizaciones (creancion del objeto json)
					   				var JSONObject = {
					   						'operacion' : 'buscar_anacot',
						   					'numsolcot' : "", 
						   					'numanacot' : Ext.getCmp('numanacot').getValue(),
						   					'tipsolcot' : "",
						   					'fecdes'    : fechadesde,
						   					'fechas'    : fechahasta,
						   					'origenCat' : 'Anulacion',
						   					'tipope'    : "",
						   					'codpro'    : Ext.getCmp('codpro').getValue()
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
														gridAnaCot.store.loadData(objetoMovbco);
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
			  			}]
			  		}]
			  	},gridAnaCot]
		});
	//fin creando formulario principal con parametros de busqueda y grid de modificaciones	
	});

	//------------------------------------------------------------------------------------------//	 
	
	function irCancelar(){
		limpiarFormulario(fromAnulacionAnaCot);
		gridAnaCot.store.removeAll();
	}
	
	function irNuevo(){
		
	}
	
	function irProcesar(){
		var cadenajson = "{'operacion':'actualizar_estatus','codsis':'SOC','nomven':'sigesp_vis_soc_anulacion_analisis_cotizacion.html','estana':'"+'2'+"','arrAnaCot':[";
		var detalles = gridAnaCot.getSelectionModel().getSelections(); 
		var total = detalles.length; 
		if (total>0){
		obtenerMensaje('procesar','','Procesando Datos');
		for (var i = 0; i <= total - 1; i++) {
			if (i == 0) {
       			cadenajson = cadenajson + "{'numanacot':'"+detalles[i].get('numanacot')+"',"+ 			
       			"'cod_pro' :'"+detalles[i].get('cod_pro')+"'}";                
			}
			else {
				cadenajson = cadenajson + ",{'numanacot':'"+detalles[i].get('numanacot')+"',"+ 			
				"'cod_pro' :'"+detalles[i].get('cod_pro')+"'}";               
			}
			}
		   cadenajson = cadenajson +"]}";	
			var parametros = 'ObjSon='+cadenajson;
			Ext.Ajax.request({
				url : '../../controlador/soc/sigesp_ctr_soc_anulacion_analisis_cotizacion.php',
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
	

	
