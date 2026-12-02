/**
 * 
 */
var fromAnalisisCotizacion = null; //varibale para almacenar la instacia de objeto de formulario 
var gridBienes = null;
var gridServicios = null;
var gridCotizacion = null;
var Actualizar = null;
barraherramienta = true;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//Combo Unidad de la grid de bienes
	var reModalidad = [ ['Mayor','M'],
                        ['Detal','D'] ]; 
	// Arreglo que contiene los Documentos que se pueden controlar

    var dsModalidad = new Ext.data.SimpleStore({
             fields: ['den', 'cod'],
             data : reModalidad // Se asocian los documentos disponibles
    });
	                                        
    var cmbUnidad = new Ext.form.ComboBox({  
	    	 store: dsModalidad,
	    	 fieldLabel:'',
	    	 displayField:'den',
	    	 valueField:'cod',
	         name:'modalidad',
	         id:'modalidad',
	         forceSelection: true,
	         typeAhead: true,
	         mode: 'local',
	         binding:true,
	         triggerAction: 'all'
	});
    
    //-----------------------------------------------------------------------------------------------
	
	//funcion para obtner el permiso del usuario
	function obtenerpermiso(){
		valor=!(tbadministrativo);
		Ext.getCmp('numanacot').setDisabled(valor);
	}
    
	//-------------------------------------------------------------------------------------------------------------------------	

	// Buscar numero de analisis de cotizacion
	function buscarNumAnaCot(){
		var myJSONObject = {
			"operacion":"buscarNumero" 
		};
				
		var ObjSon=Ext.util.JSON.encode(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: '../../controlador/soc/sigesp_ctr_soc_analisis_cotizacion.php',
			params: parametros,
			method: 'POST',
			success: function ( result, request ) { 
		            var numero = result.responseText;
					if (numero != "") {
						limpiarFormulario(fromAnalisisCotizacion);
						Ext.getCmp('numanacot').setValue(numero);
					}
			},
			failure: function ( result, request){ 
					Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}//fin de success
		});//fin de ajax request	
	}
	
	//-------------------------------------------------------------------------------------------------------------------------	
		
	//Creando el campo de cotizacion
	var reVentana = Ext.data.Record.create([
          {name: 'numsolcot'}, 
          {name: 'numcot'},
          {name: 'cod_pro'},
          {name: 'nompro'},
		  {name: 'feccot'},
          {name: 'poriva'},
          {name: 'monsubtot'},
		  {name: 'monimpcot'},
          {name: 'montotcot'},
          {name: 'obscot'},
          {name: 'forpagcom'},
          {name: 'diaentcom'},
          {name: 'tipcot'}
	]);
	                                        	
	var dsVentana =  new Ext.data.Store({
           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	});
	                                						
	 var cmVentana = new Ext.grid.ColumnModel([
	       new Ext.grid.CheckboxSelectionModel(),
           {header: "<H1 align='center'>Nro. Solicitud</H1>", width: 50, align: 'center', sortable: true, dataIndex: 'numsolcot'},
           {header: "<H1 align='center'>Nro. Cotización</H1>", width: 50, align: 'center', sortable: true, dataIndex: 'numcot'},
           {header: "<H1 align='center'>Proveedor</H1>", width: 80, align: 'center', sortable: true, dataIndex: 'nompro'},
           {header: "<H1 align='center'>Fecha</H1>", width: 40, align: 'center', sortable: true, dataIndex: 'feccot'},
           {header: "<H1 align='center'>Monto Total</H1>", width: 60, align: 'center', sortable: true, dataIndex: 'montotcot'},
           {header: "<H1 align='center'>I.V.A</H1>", width: 40, align: 'center', sortable: true, dataIndex: 'poriva'}
	]);
	//fin creando datastore y columnmodel para el catalogo de cotizacion
	 
	 gridCotizacion = new Ext.grid.GridPanel({
	 		width:760,
	 		height:200,
			frame:true,
			style: 'position:absolute;left:80px;top:215px',
			autoScroll:true,
			border:true,
			ds: dsVentana,
    		cm: cmVentana,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    		stripeRows: true,
    		viewConfig: {forceFit:true},
    		tbar:[{
                text:'Agregar Cotizaciones',
                tooltip:'agregar',
                iconCls:'agregar',
                id:'btagregar',
               	handler: function(){
    				CatalogoCotizaciones('AC',false);
    			}
    		},
    		{
                text:'Ver Detalle',
                tooltip:'Ver',
                iconCls:'agregar',
                id:'btverdet',
               	handler: function(){
    				arreglo =  gridCotizacion.getSelectionModel().getSelections();
    				if(arreglo==0){
    					Ext.Msg.show({
    						title:'Mensaje',
    						msg: 'Debe seleccionar una cotizacion, para poder procesar la información!!!',
    						buttons: Ext.Msg.OK,
    						icon: Ext.MessageBox.INFO
    					});
    				}
    				else{
    					//Creando el campo de detalle
    					var reVentana = Ext.data.Record.create([
    				          {name: 'codigo'},
	                          {name: 'denominacion'},
    						  {name: 'cantidad'},
    						  {name: 'precio'},
    		                  {name: 'subtotal'},
    				          {name: 'moniva'},
    				          {name: 'montotal'}
    					]);
    					                                        	
    					var dsVentana =  new Ext.data.Store({
    				           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
    					});
    					                                						
    					var cmVentana = new Ext.grid.ColumnModel([
    				           {header: "<H1 align='center'>Código</H1>", width: 100, sortable: true, dataIndex: 'codigo'},
    				           {header: "<H1 align='center'>Denominación</H1>", width: 100, sortable: true, dataIndex: 'denominacion'},
    				           {header: "<H1 align='center'>Cantidad</H1>", width: 100, sortable: true, align: 'center', dataIndex: 'cantidad'},
    				           {header: "<H1 align='center'>Precio Unit.</H1>", width: 100, sortable: true, align: 'center', dataIndex: 'precio'},
	           				   {header: "<H1 align='center'>Subtotal</H1>", width: 100, sortable: true, align: 'center', dataIndex: 'subtotal'},    		
    				           {header: "<H1 align='center'>Cargos</H1>", width: 100, sortable: true, align: 'center', dataIndex: 'moniva'},
    						   {header: "<H1 align='center'>Total</H1>", width: 100, sortable: true, align: 'center', dataIndex: 'montotal'}
    					]);
    					//fin creando datastore y columnmodel para el catalogo de detalle
    					 
    					var gridVenCatDetalle= new Ext.grid.GridPanel({
    					 		width:700,
    					 		height:250,
    							frame:false,
    							style: 'position:absolute;left:15px;top:160px',
    							autoScroll:true,
    							enableColumnHide: false,
    							enableHdMenu: false,
    							border:true,
    							ds: dsVentana,
    				    		cm: cmVentana,
    							sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    				    		stripeRows: true,
    				    		viewConfig: {forceFit:true}
    					});
    					
			    		var fromDatos = new Ext.FormPanel({
			    	 		width: 610,
			    	 		height: 200,
			    	 		title: '',
			    	 		style: 'position:absolute;left:20px;top:10px',
			    	 		frame: false,
			    	 		autoScroll:false,
			    	 		items: [{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:50px;top:5px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 100,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style:'font-weight: bold; border:none;background:#f1f1f1',
			    						text: 'Nro. Cotización:',
			    						id: 'nrocot',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:150px;top:5px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 200,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style:'',
			    						text: arreglo[0].get('numcot'),
			    						id: 'codigo',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},
			    	 		{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:50px;top:30px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 100,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style:'font-weight: bold; border:none;background:#f1f1f1',
			    						text: 'Proveedor:',
			    						id: 'prov',
			    						labelWidth: 100
			    	 				}]
			    	 			}]
			    	 		},
			    	 		{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:150px;top:30px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 200,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style:'', 
			    						text: arreglo[0].get('nompro'),
			    						id: 'nompro',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:50px;top:55px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 100,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style:'font-weight: bold; border:none;background:#f1f1f1',
			    						text: 'Observación:',
			    						id: 'obs',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:150px;top:55px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 200,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style: '', 
			    						text: arreglo[0].get('obscot'),
			    						id: 'obscot',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:50px;top:75px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 100,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style:'font-weight: bold; border:none;background:#f1f1f1',
			    						text: 'Forma de Pago:',
			    						id: 'forpag',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:150px;top:75px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 200,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style: '', 
			    						text: arreglo[0].get('forpagcom'),
			    						id: 'forpagcom',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:50px;top:95px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 100,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style:'font-weight: bold; border:none;background:#f1f1f1',
			    						text: 'Iva:',
			    						id: 'iva',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:150px;top:95px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 200,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style: '', 
			    						text: arreglo[0].get('poriva'),
			    						id: 'poriva',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:500px;top:5px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 50,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style:'font-weight: bold; border:none;background:#f1f1f1',
			    						text: 'Fecha:',
			    						id: 'fecha',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:550px;top:5px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 100,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style: '', 
			    						text: arreglo[0].get('feccot'),
			    						id: 'feccot',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:500px;top:30px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 50,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style:'font-weight: bold; border:none;background:#f1f1f1',
			    						text: 'Plazo:',
			    						id: 'plazo',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:550px;top:30px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 100,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style: '', 
			    						text: arreglo[0].get('diaentcom')+' días',
			    						id: 'diaentcom',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
    							layout: "column",
    							defaults: {border: false},
    							style: 'position:absolute;left:130px;top:120px',
    							items: [{
    								layout: "form",
    								border: false,
    								labelWidth: 150,
    								items: [{
    									xtype: 'textfield',
    									labelSeparator :'',
    									style:'font-weight: bold; border:none;background:#f1f1f1',
    									fieldLabel: '',
    									id: 'titulo',
    									width: 500,
    									value: ''
    								}]
    							}]
    						}]  		
			    	   	})
			    		
			    		var fromTotales = new Ext.FormPanel({
			    	 		width: 300,
			    	 		height: 130,
			    	 		title: '',
			    	 		style: 'position:absolute;left:460px;top:430px',
			    	 		frame: false,
			    	 		autoScroll:false,
			    	 		items: [{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:5px;top:5px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 100,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style:'font-weight: bold; border:none;background:#f1f1f1',
			    						text: 'Subtotal:',
			    						id: 'subto',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:105px;top:5px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 200,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style:'',
			    						text: arreglo[0].get('monsubtot'),
			    						id: 'monsubtot',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:5px;top:30px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 100,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style:'font-weight: bold; border:none;background:#f1f1f1',
			    						text: 'Cargos:',
			    						id: 'cargos',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:105px;top:30px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 200,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style:'',
			    						text: arreglo[0].get('monimpcot'),
			    						id: 'monimpcot',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:5px;top:55px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 100,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style:'font-weight: bold; border:none;background:#f1f1f1',
			    						text: 'Total Cotización:',
			    						id: 'totcot',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		},{
			    	 			layout: "column",
			    	 			defaults: {border: false},
			    	 			style: 'position:absolute;left:105px;top:55px',
			    	 			items: [{
			    	 				layout: "form",
			    	 				border: false,
			    	 				labelWidth: 200,
			    	 				items: [{	
			    	 					xtype: 'label',
			    						style:'',
			    						text: arreglo[0].get('montotcot'),
			    						id: 'montotcot',
			    						width: 100
			    	 				}]
			    	 			}]
			    	 		}]  		
			    	   	})
    		
    					//Creacion del formulario del catalogo de detalle
    					var formVentanaCatalogo = new Ext.FormPanel({
    						width: 750,
    						height: 540,
    						style: 'position:absolute;left:5px;top:10px',
    						frame: true,
    						autoScroll:false,
    						items: [fromDatos,gridVenCatDetalle,fromTotales]   
    					});
    					//fin del formulario
    					
			    		var reArt = Ext.data.Record.create([
                			{name: 'codart'}, 
                			{name: 'denart'},
                			{name: 'canart'},
                			{name: 'preuniart'},
                			{name: 'moniva'},
                			{name: 'montotart'}
                			
                		]);
			    		var reSer = Ext.data.Record.create([
                			{name: 'codser'}, 
                			{name: 'denser'},
                			{name: 'canser'},
                			{name: 'monuniser'},
                			{name: 'moniva'},
                			{name: 'montotser'}
                		]);
			    		//obtenerMensaje('procesar','','Buscando Datos');
			    		var JSONObject = {
			    				'operacion' : 'cargarBienesServicios',
			    				'numcot'    : arreglo[0].get('numcot'),
			    				'tipcot'    : arreglo[0].get('tipcot'),
			    				'codpro'    : arreglo[0].get('cod_pro')
			    				
			    		}			
			    		var ObjSon = JSON.stringify(JSONObject);
			    		var parametros = 'ObjSon='+ObjSon; 
			    		Ext.Ajax.request({
			    			url : '../../controlador/soc/sigesp_ctr_soc_registro_cotizacion.php',
			    			params : parametros,
			    			method: 'POST',
			    			success: function ( resultado, request){
			    				Ext.Msg.hide();
			    				var resultado = resultado.responseText;
			    				var objDatos = eval('(' + resultado + ')');
			    				var datos = objDatos.raiz;
			    				if(objDatos != ""){
			    					if(arreglo[0].get('tipcot')=='B'){
			    						Ext.getCmp('titulo').setValue('Detalle de Bienes');
			    						for(var j = 0; j < datos.length; j++){
			    							cantidad = parseFloat(ue_formato_operaciones(datos[j].canart));
			    							var bienesInt = new reArt({
			    								'codart'     :'',
			    								'denart'     :'',
			    								'canart'     :'',
			    								'preuniart'  :'',
			    								'moniva'     :'',
			    								'montotart'  :''
			    							});
			    							bienesInt.set('codigo',datos[j].codart);
			    							bienesInt.set('denominacion',datos[j].denart);
			    							bienesInt.set('cantidad',cantidad);
			    							bienesInt.set('precio',datos[j].preuniart);
			    							bienesInt.set('subtotal',datos[j].monsubart);
			    							bienesInt.set('moniva',datos[j].moniva);
			    							bienesInt.set('montotal',datos[j].montotart);
			    							gridVenCatDetalle.store.insert(0,bienesInt);
			    						}
			    					}
			    					else{
			    						for(var j = 0; j < datos.length; j++){
			    							Ext.getCmp('titulo').setValue('Detalle de Servicios');
			    							cantidad = parseFloat(ue_formato_operaciones(datos[j].canser));
			    							var serviciosInt = new reSer({
			    								'codser'     :'',
			    								'denser'     :'',
									    		'canser'     :'',
												'monuniser'  :'',
												'moniva'     :'',
												'montotser'  :''
			    							});
			    							serviciosInt.set('codigo',datos[j].codser);
			    							serviciosInt.set('denominacion',datos[j].denser);
			    							serviciosInt.set('cantidad',cantidad);
											serviciosInt.set('precio',datos[j].monuniser);
											serviciosInt.set('subtotal',datos[j].monsubser);
											serviciosInt.set('moniva',datos[j].moniva);
											serviciosInt.set('montotal',datos[j].montotser);
			    							gridVenCatDetalle.store.insert(0,serviciosInt);
			    						}
			    					}
			    				}
			    			},
			    			failure: function ( result, request){ 
			    				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			    			}//fin del success
			    		});//fin del ajax request
    			
    					var ventanaProporBie = new Ext.Window({
    						title: "",
    				        width:750,
    				        height:590, 
    				        modal: true,
    				        closable:true,
    				        plain: false,
    				        frame:true,
    				        items:[formVentanaCatalogo]
    					});
    			
    					ventanaProporBie.show();
    				}	
      			}
      		},{
	            text:'Eliminar',
	            tooltip:'Eliminar',
	            iconCls:'remover',
	            id:'btelibie',
				handler: function(){
	      			arreglo =  gridCotizacion.getSelectionModel().getSelections();
					if(arreglo==0){
						Ext.Msg.show({
    						title:'Mensaje',
    						msg: 'Debe seleccionar la Cotizacion que desea Eliminar!!!',
    						buttons: Ext.Msg.OK,
    						icon: Ext.MessageBox.INFO
    					});
					}
					else{
						if(gridCotizacion.getStore().getCount()==1){
							if(Ext.getCmp('tipsolcot').getValue()=='B'){
								arrBieSer = gridBienes.getStore();
								for(var j=arrBieSer.getCount()-1; j>=0; j--){
				  					gridBienes.getStore().remove(arrBieSer.getAt(j));
				  				}
								gridBienes.hide();
							}
							else{
								arrBieSer = gridServicios.getStore();
								for(var j=arrBieSer.getCount()-1; j>=0; j--){
				  					gridServicios.getStore().remove(arrBieSer.getAt(j));
				  				}
								gridServicios.hide();
							}
						}
						gridCotizacion.getStore().remove(arreglo[0]);
					}
				}
	        }]
	});
	 
	//-------------------------------------------------------------------------------------------------------------------------		 
		
	//Creando el campo de bienes
	var reBienes = Ext.data.Record.create([
          {name: 'codigo'}, 
          {name: 'denominacion'},
          {name: 'cod_pro'},
		  {name: 'cantidad'},
          {name: 'precio'},
	      {name: 'moniva'},
          {name: 'montotal'},
          {name: 'observacion'},
          {name: 'tipo'},
          {name: 'numsolcot'},
          {name: 'numcot'},
          {name: 'nompro'},
          {name: 'modalidad'},
          {name: 'denunimed'}
	]);
	                                        	
	var dsBienes =  new Ext.data.Store({
           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBienes)
	});
	                                						
	 var cmBienes = new Ext.grid.ColumnModel([
	       new Ext.grid.CheckboxSelectionModel(),
           {header: "<H1 align='center'>Código</H1>", width: 80, sortable: true, align: 'center', dataIndex: 'codigo'},
           {header: "<H1 align='center'>Descripción</H1>", width: 80, sortable: true, dataIndex: 'denominacion'},
           {header: "<H1 align='center'>Proveedor</H1>", width: 60, sortable: true, dataIndex: 'nompro'},
           {header: "<H1 align='center'>Cantidad</H1>", width: 40, sortable: true, align: 'center', dataIndex: 'cantidad'},
           {header: "<H1 align='center'>Precio/Unid</H1>", width: 50, sortable: true, align: 'center', dataIndex: 'precio'},
           {header: "<H1 align='center'>Modalidad</H1>", 
        	width: 50, 
        	sortable: true, 
        	align: 'center', 
        	dataIndex: 'modalidad', /*editor: cmbUnidad,*/ 
        	renderer: MostrarModalidad},
           {header: "<H1 align='center'>U/M</H1>", width: 40, sortable: true, align: 'center', dataIndex: 'denunimed'},
           {header: "<H1 align='center'>I.V.A</H1>", width: 60, sortable: true, align: 'center', dataIndex: 'moniva'},
	       {header: "<H1 align='center'>Monto Total</H1>", width: 60, sortable: true, align: 'center', dataIndex: 'montotal'},
	       {header: "<H1 align='center'>Observación</H1>", 
	    	width: 60, 
	    	sortable: true, 
	    	dataIndex: 'observacion',
	    	editor: new Ext.form.TextField({allowBlank: false, autoCreate: {tag: 'textarea', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},})}
	]);
	//fin creando datastore y columnmodel para el catalogo de bienes
	 
	gridBienes = new Ext.grid.EditorGridPanel({
	 		width:890,
	 		height:200,
			frame:true,
			title:"<H1 align='center'>Detalle de Bienes</H1>",
			style: 'position:absolute;left:15px;top:460px',
			autoScroll:true,
			border:true,
			ds: dsBienes,
    		cm: cmBienes,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    		stripeRows: true,
    		viewConfig: {forceFit:true},
    		tbar:[{
                text:'Agregar Proveedor por c/u',
                tooltip:'Agregar',
                iconCls:'agregar',
               	handler: function(){
    				arreglo =  gridBienes.getSelectionModel().getSelections();
    				if(arreglo==0){
    					Ext.Msg.show({
    						title:'Mensaje',
    						msg: 'Debe seleccionar un registro, para poder procesar la información!!!',
    						buttons: Ext.Msg.OK,
    						icon: Ext.MessageBox.INFO
    					});
    				}
    				else{
    					//Creando el campo de proveedores por bienes
    					var reVentana = Ext.data.Record.create([
    				          {name: 'cod_pro'}, 
    				          {name: 'nompro'},
    				          {name: 'numcot'},
    						  {name: 'cantidad'},
    						  {name: 'precio'},
    				          {name: 'moniva'},
    				          {name: 'montotal'},
    				          {name: 'calidad'},
    				          {name: 'tipo'},
    				          {name: 'codigo'}
    					]);
    					                                        	
    					var dsVentana =  new Ext.data.Store({
    				           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
    					});
    					                                						
    					var cmVentana = new Ext.grid.ColumnModel([
    				           new Ext.grid.CheckboxSelectionModel(),
    				           {header: "<H1 align='center'>Cod. Proveedor</H1>", width: 50, sortable: true, dataIndex: 'cod_pro'},
    				           {header: "<H1 align='center'>Nombre</H1>", width: 50, sortable: true, dataIndex: 'nompro'},
    				           {header: "<H1 align='center'>Cotización</H1>", width: 50, sortable: true, dataIndex: 'numcot'},
    				           {header: "<H1 align='center'>Cantidad</H1>", width: 30, sortable: true, align: 'center', dataIndex: 'cantidad'},
    				           {header: "<H1 align='center'>Precio Unit.</H1>", width: 50, sortable: true, align: 'center', dataIndex: 'precio'},
    				           {header: "<H1 align='center'>I.V.A</H1>", width: 30, sortable: true, align: 'center', dataIndex: 'moniva'},
    						   {header: "<H1 align='center'>Monto Total</H1>", width: 40, sortable: true, align: 'center', dataIndex: 'montotal'},
    						   {header: "<H1 align='center'>Calificación</H1>", width: 40, sortable: true, dataIndex: 'calidad', renderer: MostrarCalidad}
    					]);
    					//fin creando datastore y columnmodel para el catalogo de proveedores por bienes
    					 
    					var gridVenCatPro = new Ext.grid.GridPanel({
    					 		width:700,
    					 		height:250,
    							frame:true,
    							title:"<H1 align='center'>Catálogo de Proveedores por Bienes</H1>",
    							style: 'position:absolute;left:10px;top:40px',
    							autoScroll:true,
    							enableColumnHide: false,
    							enableHdMenu: false,
    							border:true,
    							ds: dsVentana,
    				    		cm: cmVentana,
    							sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    				    		stripeRows: true,
    				    		viewConfig: {forceFit:true}
    					});
    					
    					//Creacion del formulario del catalogo de proveedores por bienes
    					var formVentanaCatalogo = new Ext.FormPanel({
    						width: 750,
    						height: 330,
    						style: 'position:absolute;left:5px;top:10px',
    						frame: true,
    						autoScroll:false,
    						items: [{
    							layout: "column",
    							defaults: {border: false},
    							style: 'position:absolute;left:100px;top:10px',
    							items: [{
    								layout: "form",
    								border: false,
    								labelWidth: 150,
    								items: [{
    									xtype: 'textfield',
    									labelSeparator :'',
    									style:'font-weight: bold; border:none;background:#f1f1f1',
    									fieldLabel: '',
    									id: 'titulo',
    									width: 500,
    									value: ''
    								}]
    							}]
    						},gridVenCatPro]   
    					});
    					//fin del formulario
    					
						var rePro = Ext.data.Record.create([
						          {name: 'cod_pro'}, 
						          {name: 'nompro'},
						          {name: 'numcot'},
						          {name: 'cantidad'},
						          {name: 'precio'},
						          {name: 'moniva'},
						          {name: 'montotal'},
						          {name: 'calidad'},
						          {name: 'codigo'}
			          	]);
						obtenerMensaje('procesar','','Buscando Datos');
    					var JSONObject = {
    						'operacion' : 'cargarProveedores',
    						'numsolcot' : arreglo[0].get('numsolcot'),
    						'tipo'      : 'B',
    						'codigo'    : arreglo[0].get('codigo')
    						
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
		   						var objSolcot = eval('(' + datos + ')');
		   						if(objSolcot!=''){
		   							if(objSolcot!='0'){
		   								if(objSolcot.raiz == null || objSolcot.raiz ==''){
		   									Ext.MessageBox.show({
							 					title:'Advertencia',
							 					msg:'No existen datos para mostrar',
							 					buttons: Ext.Msg.OK,
							 					icon: Ext.MessageBox.WARNING
							 				});
										}
										else{
											var datos = objSolcot.raiz;
											for(var j=0;j<datos.length;j++){
												var proInt = new rePro({
	      	    									'cod_pro'    :'',
	      	    									'nompro'     :'',
	      	    									'numcot'     :'',
	      	    									'cantidad'   :'0,00',
	      	    									'precio'     :'0,00',
	      	    									'moniva'     :'0,00',
	      	    									'montotal'   :'0,00',
	      	    									'calidad'    :'',
	      	    									'codigo'     :''
  	    										});
												proInt.set('cod_pro',datos[j].cod_pro);
		      	    							proInt.set('nompro',datos[j].nompro);
		      	    							proInt.set('numcot',datos[j].numcot);
		      	    							proInt.set('cantidad',datos[j].cantidad);
		      	    							proInt.set('precio',datos[j].precio);
		      	    							proInt.set('moniva',datos[j].moniva);
		      	    							proInt.set('montotal',datos[j].montotal);
		      	    							proInt.set('calidad',datos[j].calidad);
		      	    							proInt.set('codigo',datos[j].codigo);
		      	    							if(!validarExistenciaRegistroGrid(proInt,gridCotizacion,'numcot','numcot',false)){
		      	    								gridVenCatPro.store.insert(0,proInt);
		      	    							}
											}
										}
		   							}
		   							else{
		   								Ext.MessageBox.show({
							 				title:'Advertencia',
							 				msg:'Debe configurar en Empresa los digitos de las cuentas de gastos',
							 				buttons: Ext.Msg.OK,
							 				icon: Ext.MessageBox.WARNING
							 			});
		   							}
		   						}
		   					},
      	    				failure: function (result, request){ 
  	    						Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
					  	  	}//fin del success
		   				});//fin del ajax request
    			
    					var ventanaProporBie = new Ext.Window({
    						title: "",
    				        width:750,
    				        height:400, 
    				        modal: true,
    				        closable:false,
    				        plain: false,
    				        frame:true,
    				        items:[formVentanaCatalogo],
    				        buttons: [{
    				        	text:'Aceptar',  
    				        		handler: function(){
    				        			var arrRegistro = gridVenCatPro.getSelectionModel().getSelections();
    				        			for(var int=0;int<arrRegistro.length;int++){
    				        				var bienes = arrRegistro[int];
    					    				var codigo = bienes.get('codigo');
    					    				arreglo[0].set('cod_pro',bienes.get('cod_pro'));
				    						arreglo[0].set('nompro',bienes.get('nompro'));
				    						arreglo[0].set('numcot',bienes.get('numcot'));
				    						arreglo[0].set('cantidad',bienes.get('cantidad'));
				    						arreglo[0].set('precio',bienes.get('precio'));
				    						arreglo[0].set('moniva',bienes.get('moniva'));
				    						arreglo[0].set('montotal',bienes.get('montotal'));
    									}
    				        			ventanaProporBie.close();
    				        		}
    				        	},
    				        	{
    				        	text: 'Salir',
    				        		handler:function(){
    				        			ventanaProporBie.close();
    				        		}
    				        	}
    				        ]
    					});
    					ventanaProporBie.show();
	    				}	
	      			}
	      		},{
	                text:'Agregar Proveedor y Observación a Todos',
	                tooltip:'Agregar',
	                iconCls:'agregar',
	                handler: function(){
	    				//Creando el campo de proveedores 
    					var reVentana = Ext.data.Record.create([
    				          {name: 'codpro'}, 
    				          {name: 'nompro'},
    				          {name: 'numcot'},
    				          {name: 'numsolcot'}
    					]);
    					                                        	
    					var dsVentana =  new Ext.data.Store({
    				           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
    					});
    					                                						
    					var cmVentana = new Ext.grid.ColumnModel([
    				           new Ext.grid.CheckboxSelectionModel(),
    				           {header: "<H1 align='center'>Código</H1>", width: 40, sortable: true, dataIndex: 'codpro'},
    				           {header: "<H1 align='center'>Nombre</H1>", width: 80, sortable: true, dataIndex: 'nompro'}
    					]);
    					//fin creando datastore y columnmodel para el catalogo de proveedores
    					 
    					var gridCatPro = new Ext.grid.GridPanel({
    					 		width:560,
    					 		height:200,
    							frame:true,
    							title:"<H1 align='center'>Proveedores</H1>",
    							style: 'position:absolute;left:10px;top:10px',
    							autoScroll:true,
    							enableColumnHide: false,
    							enableHdMenu: false,
    							border:true,
    							ds: dsVentana,
    				    		cm: cmVentana,
    							sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    				    		stripeRows: true,
    				    		viewConfig: {forceFit:true}
    					});
    					
    					var rePro = Ext.data.Record.create([
  						       {name: 'codpro'}, 
  						       {name: 'nompro'},
  						       {name: 'numcot'},
  						       {name: 'numsolcot'}
  			          	]);
    					gridCotizacion.store.each(function (reCot){
    						var codpro    = reCot.get('cod_pro');
    						var nompro    = reCot.get('nompro');
    						var numcot    = reCot.get('numcot');
    						var numsolcot = reCot.get('numsolcot');
    						var proInt = new rePro({
    							'codpro'   :'',
    							'nompro'   :'',
    							'numcot'   :'',
    							'numsolcot':''
							});
    						proInt.set('codpro',codpro);
  							proInt.set('nompro',nompro);
  							proInt.set('numcot',numcot);
  							proInt.set('numsolcot',numsolcot);
  							gridCatPro.store.insert(0,proInt);
    					});
    					
	    				//Creacion del formulario del catalogo de proveedores 
	    				var formVentanaCatalogo = new Ext.FormPanel({
	    					width: 590,
	    					height: 330,
	    					style: 'position:absolute;left:5px;top:10px',
	    					frame: true,
	    					autoScroll:false,
	    					items: [gridCatPro,{
					    		layout:"column",
					    		defaults: {border: false},
					    		style: 'position:absolute;left:15px;top:220px',
					    		border:false,
					    		items:[{
					    			layout:"form",
					    			border:false,
					    			labelWidth:100,
					    			items:[{
					    				xtype: 'textarea',
					    				labelSeparator :'',
					    				fieldLabel: 'Observación',
					    				id: 'observacion',
					    				width: 450,
					    				binding:true,
					    				hiddenvalue:'',
					    				defaultvalue:'',
					    				autoCreate: {tag: 'textarea', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
					    			}]
					    		}]
					    	}]   
	    				});
	    				//fin del formulario
	    			
	    				var ventanaProveedor = new Ext.Window({
	    					title: "",
	    				    width:600,
	    				    height:400, 
	    				    modal: true,
	    				    closable:false,
	    				    plain: false,
	    				    frame:true,
	    				    items:[formVentanaCatalogo],
	    				    buttons: [{
	    				        text:'Aceptar',  
	    				        handler: function(){
	    				    		registro = gridCatPro.getSelectionModel().getSelections();
	    				    		if(registro==0){
	    				    			Ext.MessageBox.show({
							 				title:'Advertencia',
							 				msg:'Debe seleccionar un proveedor, para procesar la informacion!!!',
							 				buttons: Ext.Msg.OK,
							 				icon: Ext.MessageBox.INFO
							 			});
	    				    		}
	    				    		else{
	    				    			gridBienes.store.each(function (bienes){
	    				    				if(Ext.getCmp('observacion').getValue()!=''){
	    				    					bienes.set('observacion',Ext.getCmp('observacion').getValue());
    			  							}
	    				    				obtenerMensaje('procesar','','Buscando Datos');
	    				    				var JSONObject = {
	    				    					'operacion' : 'cargarProveedores',
		    			      					'numsolcot' : registro[0].get('numsolcot'), //debo incluir el numsolcot
		    			      					'tipo'      : 'B',
		    			      					'codigo'    : bienes.get('codigo')
		    			      						
	    				    				}
	    				    				var ObjSon = JSON.stringify(JSONObject);
	    				    				var parametros = 'ObjSon='+ObjSon; 
	    				    				Ext.Ajax.request({
	    				    					url : '../../controlador/soc/sigesp_ctr_soc_analisis_cotizacion.php',
	    				    					params : parametros,
	    				    					method: 'POST',
	    				    					success: function ( resultado, request){
	    				    						Ext.Msg.hide();
	    				    						var resultado = resultado.responseText;
	    				    						var objcot = eval('(' + resultado + ')');
	    				    						var datos = objcot.raiz;
	    				    						if(objcot!=""){
	    				    							if(objcot!='0'){
	    				    								if(objcot.raiz == null || objcot.raiz ==''){
	    				    									Ext.MessageBox.show({
	    				    										title:'Advertencia',
	    				    										msg:'No existen datos para mostrar',
	    				    										buttons: Ext.Msg.OK,
	    				    										icon: Ext.MessageBox.WARNING
	    				    									});
	    				    								}
	    				    								else{
	    				    									for(var j=0;j<datos.length;j++){
	    				    										if(registro[0].get('codpro')==datos[j].cod_pro){
	    				    											if(bienes.get('codigo')==datos[j].codigo){
	    				    												bienes.set('cod_pro',datos[j].cod_pro);
	    				    												bienes.set('nompro',datos[j].nompro);
	    				    												bienes.set('numcot',registro[0].get('numcot'));
	    				    												bienes.set('cantidad',datos[j].cantidad);
	    				    												bienes.set('precio',datos[j].precio);
	    				    												bienes.set('moniva',datos[j].moniva);
	    				    												bienes.set('montotal',datos[j].montotal);
	    				    												bienes.set('calidad',datos[j].calidad);
	    				    											}
	    				    										}
	    				    									}
	    				    								}
	    				    							}
	    				    							else{
	    				    								Ext.MessageBox.show({
	    				    									title:'Advertencia',
	    				    									msg:'Debe configurar en Empresa los digitos de las cuentas de gastos',
	    				    									buttons: Ext.Msg.OK,
	    				    									icon: Ext.MessageBox.WARNING
	    				    								});
	    				    							}
	    				    						}
	    				    					},
	    				    					failure: function ( result, request){ 
	    				    						Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
	    				    					}//fin del success	
	    				    				});//fin del ajax request
	    				    			});
	    				    			ventanaProveedor.close();
	    				    		}
	    				    	}
	    				    },
	    				    {
	    				        text: 'Salir',
	    				        handler:function(){
	    				    	ventanaProveedor.close();
	    				        }
	    				    }]
	    				});
	    				ventanaProveedor.show();
		      		}
	      		}]
		});
	 
	 //-------------------------------------------------------------------------------------------------------------------------		 
	
	//Creando el campo de bienes
	var reServicios = Ext.data.Record.create([
          {name: 'codigo'}, 
          {name: 'denominacion'},
          {name: 'cod_pro'},
		  {name: 'cantidad'},
          {name: 'precio'},
	      {name: 'moniva'},
          {name: 'montotal'},
          {name: 'observacion'},
          {name: 'tipo'},
          {name: 'numsolcot'},
          {name: 'numcot'},
          {name: 'nompro'}
	]);
	                                        	
	var dsServicios =  new Ext.data.Store({
           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reServicios)
	});
	                                						
	 var cmServicios = new Ext.grid.ColumnModel([
	       new Ext.grid.CheckboxSelectionModel(),
           {header: "<H1 align='center'>Código</H1>", width: 60, sortable: true, align: 'center', dataIndex: 'codigo'},
           {header: "<H1 align='center'>Descripción</H1>", width: 70, sortable: true, dataIndex: 'denominacion'},
           {header: "<H1 align='center'>Proveedor</H1>", width: 70, sortable: true, dataIndex: 'nompro'},
           {header: "<H1 align='center'>Cantidad</H1>", width: 40, sortable: true, align: 'center', dataIndex: 'cantidad'},
           {header: "<H1 align='center'>Precio/Unid</H1>", width: 50, sortable: true, align: 'center', dataIndex: 'precio'},
           {header: "<H1 align='center'>I.V.A</H1>", width: 40, sortable: true, align: 'center', dataIndex: 'moniva'},
	       {header: "<H1 align='center'>Monto Total</H1>", width: 60, sortable: true, align: 'center', dataIndex: 'montotal'},
	       {header: "<H1 align='center'>Observación</H1>", 
	    	width: 60, 
	    	sortable: true, 
	    	dataIndex: 'observacion',
	    	editor: new Ext.form.TextField({allowBlank: false, autoCreate: {tag: 'textarea', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},})}
	]);
	//fin creando datastore y columnmodel para el catalogo de bienes
	 
	gridServicios = new Ext.grid.EditorGridPanel({
	 		width:870,
	 		height:200,
			frame:true,
			title:"<H1 align='center'>Detalle de Servicios</H1>",
			style: 'position:absolute;left:30px;top:460px',
			autoScroll:true,
			border:true,
			ds: dsServicios,
    		cm: cmServicios,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    		stripeRows: true,
    		viewConfig: {forceFit:true},
    		tbar:[{
                text:'Agregar Proveedor por c/u',
                tooltip:'Agregar',
                iconCls:'agregar',
               	handler: function(){
    				arreglo =  gridServicios.getSelectionModel().getSelections();
    				if(arreglo==0){
    					Ext.Msg.show({
    						title:'Mensaje',
    						msg: 'Debe seleccionar un registro, para poder procesar la información!!!',
    						buttons: Ext.Msg.OK,
    						icon: Ext.MessageBox.INFO
    					});
    				}
    				else{
    					//Creando el campo de proveedores por bienes
    					var reVentana = Ext.data.Record.create([
    				          {name: 'cod_pro'}, 
    				          {name: 'nompro'},
    				          {name: 'numcot'},
    						  {name: 'cantidad'},
    						  {name: 'precio'},
    				          {name: 'moniva'},
    				          {name: 'montotal'},
    				          {name: 'calidad'},
    				          {name: 'tipo'},
    				          {name: 'codigo'}
    					]);
    					                                        	
    					var dsVentana =  new Ext.data.Store({
    				           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
    					});
    					                                						
    					var cmVentana = new Ext.grid.ColumnModel([
    				           new Ext.grid.CheckboxSelectionModel(),
    				           {header: "<H1 align='center'>Cod. Proveedor</H1>", width: 50, sortable: true, dataIndex: 'cod_pro'},
    				           {header: "<H1 align='center'>Nombre</H1>", width: 50, sortable: true, dataIndex: 'nompro'},
    				           {header: "<H1 align='center'>Cotización</H1>", width: 50, sortable: true, dataIndex: 'numcot'},
    				           {header: "<H1 align='center'>Cantidad</H1>", width: 30, sortable: true, align: 'center', dataIndex: 'cantidad'},
    				           {header: "<H1 align='center'>Precio Unit.</H1>", width: 50, sortable: true, align: 'center', dataIndex: 'precio'},
    				           {header: "<H1 align='center'>I.V.A</H1>", width: 30, sortable: true, align: 'center', dataIndex: 'moniva'},
    						   {header: "<H1 align='center'>Monto Total</H1>", width: 40, sortable: true, align: 'center', dataIndex: 'montotal'},
    						   {header: "<H1 align='center'>Calificación</H1>", width: 40, sortable: true, dataIndex: 'calidad', renderer: MostrarCalidad}
    					]);
    					//fin creando datastore y columnmodel para el catalogo de proveedores por bienes
    					 
    					var gridVenCatPro = new Ext.grid.GridPanel({
    					 		width:700,
    					 		height:250,
    							frame:true,
    							style: 'position:absolute;left:10px;top:40px',
    							autoScroll:true,
    							enableColumnHide: false,
    							enableHdMenu: false,
    							border:true,
    							ds: dsVentana,
    				    		cm: cmVentana,
    							sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    				    		stripeRows: true,
    				    		viewConfig: {forceFit:true}
    					});
    					
    					//Creacion del formulario del catalogo de proveedores por bienes
    					var formVentanaCatalogo = new Ext.FormPanel({
    						width: 750,
    						height: 330,
    						style: 'position:absolute;left:5px;top:10px',
    						frame: true,
    						autoScroll:false,
    						items: [{
    							layout: "column",
    							defaults: {border: false},
    							style: 'position:absolute;left:100px;top:10px',
    							items: [{
    								layout: "form",
    								border: false,
    								labelWidth: 150,
    								items: [{
    									xtype: 'textfield',
    									labelSeparator :'',
    									style:'font-weight: bold; border:none;background:#f1f1f1',
    									fieldLabel: '',
    									id: 'titulo',
    									width: 500,
    									value: ''
    								}]
    							}]
    						},gridVenCatPro]   
    					});
    					//fin del formulario
    					
						var rePro = Ext.data.Record.create([
						          {name: 'cod_pro'}, 
						          {name: 'nompro'},
						          {name: 'numcot'},
						          {name: 'cantidad'},
						          {name: 'precio'},
						          {name: 'moniva'},
						          {name: 'montotal'},
						          {name: 'calidad'},
						          {name: 'codigo'}
			          	]);
						obtenerMensaje('procesar','','Buscando Datos');
    					var JSONObject = {
    						'operacion' : 'cargarProveedores',
    						'numsolcot' : arreglo[0].get('numsolcot'),
    						'tipo'      : arreglo[0].get('tipo'),
    						'codigo'    : arreglo[0].get('codigo')
    						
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
		   						var objSolcot = eval('(' + datos + ')');
		   						if(objSolcot!=''){
		   							if(objSolcot!='0'){
		   								if(objSolcot.raiz == null || objSolcot.raiz ==''){
		   									Ext.MessageBox.show({
							 					title:'Advertencia',
							 					msg:'No existen datos para mostrar',
							 					buttons: Ext.Msg.OK,
							 					icon: Ext.MessageBox.WARNING
							 				});
										}
										else{
											if(arreglo[0].get('tipo')=='B'){
												Ext.getCmp('titulo').setValue("Catálogo de Proveedores por Bienes");
											}
											else{
												Ext.getCmp('titulo').setValue("Catálogo de Proveedores por Servicios");
											}
											var datos = objSolcot.raiz;
											for(var j=0;j<datos.length;j++){
												var proInt = new rePro({
	      	    									'cod_pro'    :'',
	      	    									'nompro'     :'',
	      	    									'numcot'     :'',
	      	    									'cantidad'   :'0,00',
	      	    									'precio'     :'0,00',
	      	    									'moniva'     :'0,00',
	      	    									'montotal'   :'0,00',
	      	    									'calidad'    :'',
	      	    									'codigo'     :''
  	    										});
												proInt.set('cod_pro',datos[j].cod_pro);
		      	    							proInt.set('nompro',datos[j].nompro);
		      	    							proInt.set('numcot',datos[j].numcot);
		      	    							proInt.set('cantidad',datos[j].cantidad);
		      	    							proInt.set('precio',datos[j].precio);
		      	    							proInt.set('moniva',datos[j].moniva);
		      	    							proInt.set('montotal',datos[j].montotal);
		      	    							proInt.set('calidad',datos[j].calidad);
		      	    							proInt.set('tipo',arreglo[0].get('tipo'));
		      	    							proInt.set('codigo',datos[j].codigo);
		      	    							if(!validarExistenciaRegistroGrid(proInt,gridCotizacion,'numcot','numcot',false)){
		      	    								gridVenCatPro.store.insert(0,proInt);
		      	    							}
											}
										}
		   							}
		   							else{
		   								Ext.MessageBox.show({
							 				title:'Advertencia',
							 				msg:'Debe configurar en Empresa los digitos de las cuentas de gastos',
							 				buttons: Ext.Msg.OK,
							 				icon: Ext.MessageBox.WARNING
							 			});
		   							}
		   						}
		   					}//fin del success	
		   				});//fin del ajax request
    			
    					var ventanaProporBie = new Ext.Window({
    						title: "",
    				        width:750,
    				        height:400, 
    				        modal: true,
    				        closable:false,
    				        plain: false,
    				        frame:true,
    				        items:[formVentanaCatalogo],
    				        buttons: [{
    				        	text:'Aceptar',  
    				        		handler: function(){
    				        			var arrRegistro = gridVenCatPro.getSelectionModel().getSelections();
    				        			for(var int=0;int<arrRegistro.length;int++){
    				        				var bienes = arrRegistro[int];
    					    				var codigo = bienes.get('codigo');
    					    				arreglo[0].set('cod_pro',bienes.get('cod_pro'));
				    						arreglo[0].set('nompro',bienes.get('nompro'));
				    						arreglo[0].set('numcot',bienes.get('numcot'));
				    						arreglo[0].set('cantidad',bienes.get('cantidad'));
				    						arreglo[0].set('precio',bienes.get('precio'));
				    						arreglo[0].set('moniva',bienes.get('moniva'));
				    						arreglo[0].set('montotal',bienes.get('montotal'));
    									}
    				        			ventanaProporBie.close();
    				        		}
    				        	},
    				        	{
    				        	text: 'Salir',
    				        		handler:function(){
    				        			ventanaProporBie.close();
    				        		}
    				        	}
    				        ]
    					});
    			
    					ventanaProporBie.show();
    				}	
      			}
      		},{
                text:'Agregar Proveedor y Observación a Todos',
                tooltip:'Agregar',
                iconCls:'agregar',
                handler: function(){
    				//Creando el campo de proveedores 
					var reVentana = Ext.data.Record.create([
				          {name: 'codpro'}, 
				          {name: 'nompro'},
				          {name: 'numcot'},
				          {name: 'numsolcot'}
					]);
					                                        	
					var dsVentana =  new Ext.data.Store({
				           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
					});
					                                						
					var cmVentana = new Ext.grid.ColumnModel([
				           new Ext.grid.CheckboxSelectionModel(),
				           {header: "<H1 align='center'>Código</H1>", width: 40, sortable: true, dataIndex: 'codpro'},
				           {header: "<H1 align='center'>Nombre</H1>", width: 80, sortable: true, dataIndex: 'nompro'}
					]);
					//fin creando datastore y columnmodel para el catalogo de proveedores
					 
					var gridCatPro = new Ext.grid.GridPanel({
					 		width:560,
					 		height:200,
							frame:true,
							title:"<H1 align='center'>Proveedores</H1>",
							style: 'position:absolute;left:10px;top:10px',
							autoScroll:true,
							enableColumnHide: false,
							enableHdMenu: false,
							border:true,
							ds: dsVentana,
				    		cm: cmVentana,
							sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
				    		stripeRows: true,
				    		viewConfig: {forceFit:true}
					});
					
					var rePro = Ext.data.Record.create([
						       {name: 'codpro'}, 
						       {name: 'nompro'},
						       {name: 'numcot'},
						       {name: 'numsolcot'}
			          	]);
					gridCotizacion.store.each(function (reCot){
						var codpro    = reCot.get('cod_pro');
						var nompro    = reCot.get('nompro');
						var numcot    = reCot.get('numcot');
						var numsolcot = reCot.get('numsolcot');
						var proInt = new rePro({
							'codpro'   :'',
							'nompro'   :'',
							'numcot'   :'',
							'numsolcot':''
						});
						proInt.set('codpro',codpro);
						proInt.set('nompro',nompro);
						proInt.set('numcot',numcot);
						proInt.set('numsolcot',numsolcot);
						gridCatPro.store.insert(0,proInt);
					});
					
    				//Creacion del formulario del catalogo de proveedores 
    				var formVentanaCatalogo = new Ext.FormPanel({
    					width: 590,
    					height: 330,
    					style: 'position:absolute;left:5px;top:10px',
    					frame: true,
    					autoScroll:false,
    					items: [gridCatPro,{
				    		layout:"column",
				    		defaults: {border: false},
				    		style: 'position:absolute;left:15px;top:220px',
				    		border:false,
				    		items:[{
				    			layout:"form",
				    			border:false,
				    			labelWidth:100,
				    			items:[{
				    				xtype: 'textarea',
				    				labelSeparator :'',
				    				fieldLabel: 'Observación',
				    				id: 'observacion',
				    				width: 450,
				    				binding:true,
				    				hiddenvalue:'',
				    				defaultvalue:'',
				    				autoCreate: {tag: 'textarea', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
				    			}]
				    		}]
				    	}]   
    				});
    				//fin del formulario
    			
    				var ventanaProveedor = new Ext.Window({
    					title: "",
    				    width:600,
    				    height:400, 
    				    modal: true,
    				    closable:false,
    				    plain: false,
    				    frame:true,
    				    items:[formVentanaCatalogo],
    				    buttons: [{
    				        text:'Aceptar',  
    				        handler: function(){
    				    		registro = gridCatPro.getSelectionModel().getSelections();
    				    		if(registro==0){
    				    			Ext.MessageBox.show({
						 				title:'Advertencia',
						 				msg:'Debe seleccionar un proveedor, para procesar la informacion!!!',
						 				buttons: Ext.Msg.OK,
						 				icon: Ext.MessageBox.INFO
						 			});
    				    		}
    				    		else{
    				    			gridServicios.store.each(function (servicio){
    				    				if(Ext.getCmp('observacion').getValue()!=''){
    				    					servicio.set('observacion',Ext.getCmp('observacion').getValue());
			  							}
    				    				obtenerMensaje('procesar','','Buscando Datos');
    				    				var JSONObject = {
    				    					'operacion' : 'cargarProveedores',
	    			      					'numsolcot' : registro[0].get('numsolcot'), //debo incluir el numsolcot
	    			      					'tipo'      : 'S',
	    			      					'codigo'    : servicio.get('codigo')
	    			      						
    				    				}
    				    				var ObjSon = JSON.stringify(JSONObject);
    				    				var parametros = 'ObjSon='+ObjSon; 
    				    				Ext.Ajax.request({
    				    					url : '../../controlador/soc/sigesp_ctr_soc_analisis_cotizacion.php',
    				    					params : parametros,
    				    					method: 'POST',
    				    					success: function ( resultado, request){
    				    						Ext.Msg.hide();
    				    						var resultado = resultado.responseText;
    				    						var objcot = eval('(' + resultado + ')');
    				    						var datos = objcot.raiz;
    				    						if(objcot!=""){
    				    							if(objcot!='0'){
    				    								if(objcot.raiz == null || objcot.raiz ==''){
    				    									Ext.MessageBox.show({
    				    										title:'Advertencia',
    				    										msg:'No existen datos para mostrar',
    				    										buttons: Ext.Msg.OK,
    				    										icon: Ext.MessageBox.WARNING
    				    									});
    				    								}
    				    								else{
    				    									for(var j=0;j<datos.length;j++){
    				    										if(registro[0].get('codpro')==datos[j].cod_pro){
    				    											if(servicio.get('codigo')==datos[j].codigo){
    				    												servicio.set('cod_pro',datos[j].cod_pro);
    				    												servicio.set('nompro',datos[j].nompro);
    				    												servicio.set('numcot',registro[0].get('numcot'));
    				    												servicio.set('cantidad',datos[j].cantidad);
    				    												servicio.set('precio',datos[j].precio);
    				    												servicio.set('moniva',datos[j].moniva);
    				    												servicio.set('montotal',datos[j].montotal);
    				    												servicio.set('calidad',datos[j].calidad);
    				    											}
    				    										}
    				    									}
    				    								}
    				    							}
    				    							else{
    				    								Ext.MessageBox.show({
    				    									title:'Advertencia',
    				    									msg:'Debe configurar en Empresa los digitos de las cuentas de gastos',
    				    									buttons: Ext.Msg.OK,
    				    									icon: Ext.MessageBox.WARNING
    				    								});
    				    							}
    				    						}
    				    					},
    				    					failure: function ( result, request){ 
    				    						Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
    				    					}//fin del success	
    				    				});//fin del ajax request
    				    			});
    				    			ventanaProveedor.close();
    				    		}
    				    	}
    				    },
    				    {
    				        text: 'Salir',
    				        handler:function(){
    				    	ventanaProveedor.close();
    				        }
    				    }]
    				});
    				ventanaProveedor.show();
	      		}
      		}]
	});
	 
	//-------------------------------------------------------------------------------------------------------------------------		 
	 
	//Creando formulario principal 
	var Xpos = ((screen.width/2)-(475));
	var Ypos = ((screen.height/2)-(650/2));
	fromAnalisisCotizacion = new Ext.FormPanel({
		title: "<H1 align='center'>Análisis de Cotizaciones</H1>",
		applyTo: 'formAnalisisCotizacion',
		width: 950,
		height: 510,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'position:absolute;margin-left:'+Xpos+'px;margin-top:45px;',
		frame: true,
		autoScroll:true,
		items: [{
			xtype:"fieldset", 
		    title:'Datos del Análisis',
		    style: 'position:absolute;left:120px;top:5px',
		    border:true,
		    width: 680,
		    cls :'fondo',
		    height: 200,
		    items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 100,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						style:'font-weight: bold; border:none;background:#f1f1f1',
						fieldLabel: 'Estatus',
						id: 'estanacotlabel',
						width: 150,
						value: 'REGISTRO'
					},{
						xtype: 'hidden',
						id: 'estana',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						allowBlank:false,
						value:'0'
					}]
				}]
		   },
		   {
			   layout:"column",
			   defaults: {border: false},
			   style: 'position:absolute;left:15px;top:35px',
			   border:false,
			   items:[{
				   layout:"form",
				   border:false,
				   labelWidth:100,
				   idlabel: 'label',
				   items:[{
					   xtype: 'textfield',
					   labelSeparator :'',
					   fieldLabel: 'Número',
					   id: 'numanacot',
					   width: 150,
					   formatonumerico: false,
					   binding:true,
					   hiddenvalue:'',
					   defaultvalue:'',
					   allowBlank:false
				   }]
		  	   }]
		   },
		   {
			   layout:"column",
			   defaults: {border: false},
			   style: 'position:absolute;left:450px;top:35px', 
			   border:false,
			   items:[{
				   layout:"form",
				   border:false,
				   labelWidth:50,
				   items:[{
					   xtype:"datefield",
					   labelSeparator :'',
				       fieldLabel:"Fecha",
					   name:"fecha",
					   id: 'fecanacot',
					   allowBlank:true,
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
			   layout:"column",
			   defaults: {border: false},
			   style: 'position:absolute;left:15px;top:65px',
			   border:false,
			   items:[{
				   layout:"form",
				   border:false,
				   labelWidth:100,
				   items:[{
					   xtype: 'textarea',
					   labelSeparator :'',
					   fieldLabel: 'Observación',
					   id: 'obsana',
					   width: 500,
					   height: 50,
					   binding:true,
					   hiddenvalue:'',
					   defaultvalue:'',
					   allowBlank:true,
					   autoCreate: {tag: 'textarea', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
				   }]
			   }]
		   },
		   {
			   layout:"column",
			   defaults: {border: false},
			   style: 'position:absolute;left:15px;top:125px',
			   border:false,
			   items:[{
				   layout:"form",
				   border:false,
				   labelWidth:100,
				   items:[{
					   xtype: 'textarea',
					   labelSeparator :'',
					   fieldLabel: 'Recomendación',
					   id: 'recanacot',
					   width: 500,
					   height: 50,
					   binding:true,
					   hiddenvalue:'',
					   defaultvalue:'',
					   allowBlank:true,
					   autoCreate: {tag: 'textarea', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
				   }]
			   }]
		   }]
	},gridCotizacion,
	   {
		   layout:"column",
		   defaults: {border: false},
		   style: 'position:absolute;left:90px;top:425px',
		   border:false,
		   items:[{
			   layout:"form",
			   border:false,
			   items:[{
				   xtype: 'button',
				   fieldLabel: '',
				   text: "<H1 align='center'>Análisis de Precios</H1>",
				   handler: function(){
			   			if(gridCotizacion.getStore().getCount()==0){
			   				Ext.Msg.show({
				   				title:'Mensaje',
				   				msg: 'Seleccione al menos una cotización para el análisis!!',
				   				buttons: Ext.Msg.OK,
				   				icon: Ext.MessageBox.INFO
				   			});
			   			}
			   			else{
			   				CatalagoAnalsisPrecios();
			   			}	
			   	   }
			   }]
		   }]
	   },
	   {
		   layout:"column",
		   defaults: {border: false},
		   style: 'position:absolute;left:230px;top:425px',
		   border:false,
		   items:[{
			   layout:"form",
			   border:false,
			   items:[{
				   xtype: 'button',
				   fieldLabel: '',
				   text: "<H1 align='center'>Análisis Cualitativo Proveedores</H1>",
				   handler: function(){
				   		if(gridCotizacion.getStore().getCount() == 0){
				   			Ext.Msg.show({
				   				title:'Mensaje',
				   				msg: 'Seleccione al menos una cotización para el análisis!!',
				   				buttons: Ext.Msg.OK,
				   				icon: Ext.MessageBox.INFO
				   			});
				   		}
				   		else{
				   			var arreprov = Ext.data.Record.create([
				   			      {name: 'cod_pro'},
				   			      {name: 'nompro'}
				   			])
				   			var arreglo = new Ext.data.ArrayReader({
				   				id:0
				   			},arreprov);
				   			var NumDetalle = 0;
				   			cadjson = "{'operacion':'buscar_niv_clasificacion','arrProveedor':[";
				   			gridCotizacion.store.each(function (reCot){
				   				if(NumDetalle==0){
					    			cadjson +="{'codpro':'"+reCot.get('cod_pro')+"'}";
					    		}
					            else{
									cadjson +=",{'codpro':'"+reCot.get('cod_pro')+"'}";
					            }
				   				NumDetalle++;
				   			});
				   			cadjson += "]}";
				   			var objjson = Ext.util.JSON.decode(cadjson);
				   			var parametros = 'ObjSon=' + cadjson;
				   			Ext.Ajax.request({
				   				url : '../../controlador/soc/sigesp_ctr_soc_analisis_cotizacion.php',
				   				params : parametros,
				   				method: 'POST',
				   				success: function ( resultad, request ){ 
				   					Ext.Msg.hide();
				   					var resultado = resultad.responseText;
				   					var objDatos = eval('(' + resultado + ')');
				   					var datos = objDatos.raiz;
				   					if(datos != ""){
				   						if(datos.length>1){
				   							var aux=datos[0].codclas;
				   							for(var i=1; i<datos.length; i++){
				   								if(aux==datos[i].codclas){
				   									CatalagoAnaCuaProv(datos);
				   								}
				   							}
				   						}
				   						else{
				   							Ext.Msg.show({
				   								title:'Mensaje',
				   								msg: 'Los proveedores de las cotizaciones seleccionadas no tienen parámetros de clasificación en común!!',
				   								buttons: Ext.Msg.OK,
				   								icon: Ext.MessageBox.INFO
				   							});
				   						}
				   					}
				   					else{
						   				Ext.Msg.show({
			   								title:'Mensaje',
			   								msg: 'Los proveedores de las cotizaciones seleccionadas no tienen parámetros de clasificación en común!!',
			   								buttons: Ext.Msg.OK,
			   								icon: Ext.MessageBox.INFO
			   							});
						   			}
				   				},
				   				failure: function ( result, request){ 
				   					Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
				   				}//fin del success
				   			});//fin del ajax request
				   		}
				   }
			   }]
		   }]
	   },
	   {
		   layout:"column",
		   defaults: {border: false},
		   style: 'position:absolute;left:450px;top:425px',
		   border:false,
		   items:[{
			   layout:"form",
			   border:false,
			   items:[{
				   xtype: 'button',
				   fieldLabel: '',
				   text: "<H1 align='center'>Análisis Cualitativo Items</H1>",
				   handler: function(){
				   		if (gridCotizacion.getStore().getCount() == 0){
				   			Ext.Msg.show({
				   				title:'Mensaje',
				   				msg: 'Seleccione al menos una cotización para el análisis!!',
				   				buttons: Ext.Msg.OK,
				   				icon: Ext.MessageBox.INFO
				   			});
				   		}
				   		else{
				   			CatalagoAnaCuaItems();
				   		}
				   }
			   }]
		   }]
	   },
	   {
		   layout:"column",
		   defaults: {border: false},
		   style: 'position:absolute;left:630px;top:425px',
		   border:false,
		   items:[{
			   layout:"form",
			   border:false,
			   items:[{
				   xtype: 'button',
				   fieldLabel: '',
				   text: "<H1 align='center'>Análisis Cualitativo Cotizaciones</H1>",
				   handler: function(){
				   		var stCotizacion = gridCotizacion.getStore();
				   		if (stCotizacion.getCount() == 0){
				   			Ext.Msg.show({
				   				title:'Mensaje',
				   				msg: 'Seleccione al menos una cotización para el análisis..!!',
				   				buttons: Ext.Msg.OK,
				   				icon: Ext.MessageBox.INFO
				   			});
				   		}
				   		else{
				   			CatalagoAnaCuaCot();
				   		}
				   }
			   }]
		   }]
	   },{
			xtype: 'hidden',
			id: 'tipsolcot',
			binding:true,
			defaultvalue:'',
			allowBlank:true
		},{
			xtype: 'hidden',
			id: 'numsolcot',
			binding:true,
			defaultvalue:'',
			allowBlank:true
		},{
			xtype: 'hidden',
			id: 'formato',
			binding:true,
			defaultvalue:'sigesp_soc_rfs_analisis_cotizacion.php'
		}]
	});
	
	buscarNumAnaCot();
	Ext.getCmp('numanacot').on('focus',obtenerpermiso);
	
}); //fin creando formulario principal con parametros de busqueda y grid de modificaciones

	//-------------------------------------------------------------------------------------------------------------------------		 

	function irBuscar( ){
		CatalogoAnaCot(); 
	}
	
	function irNuevo(){
		limpiarFormulario(fromAnalisisCotizacion);
		gridBienes.store.removeAll();
		gridServicios.store.removeAll();
     	gridCotizacion.store.removeAll();
     	gridBienes.hide();
		gridServicios.hide();
     // Buscar numero de analisis de cotizacion
		var myJSONObject = {
				"operacion":"buscarNumero" 
			};
				
		var ObjSon=Ext.util.JSON.encode(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: '../../controlador/soc/sigesp_ctr_soc_analisis_cotizacion.php',
			params: parametros,
			method: 'POST',
			success: function ( result, request ) { 
		            var numero = result.responseText;
					if (numero != "") {
						limpiarFormulario(fromAnalisisCotizacion);
						Ext.getCmp('numanacot').setValue(numero);
					}
			},
			failure: function ( result, request){ 
					Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}//fin de success
		});//fin de ajax request	
	}
	
	function irCancelar(){
		limpiarFormulario(fromAnalisisCotizacion);
		gridBienes.store.removeAll();
		gridServicios.store.removeAll();
	    gridCotizacion.store.removeAll();
	    gridBienes.hide();
		gridServicios.hide();
	}
	
	function irGuardar(){
		var cadjson = '';
	    var valido = true;
	    var numanacot = Ext.getCmp('numanacot').getValue();
	    
	    obtenerMensaje('procesar','','Buscando Datos');
		var myJSONObject = {
				"operacion":"validarFecha" 
		};
		var ObjSon=Ext.util.JSON.encode(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url : '../../controlador/soc/sigesp_ctr_soc_analisis_cotizacion.php',
			params : parametros,
			method: 'POST',
			success: function ( result, request){ 
				var fecha = result.responseText;
				if(Ext.getCmp('fecanacot').getValue().format('Y-m-d')<fecha && Actualizar==null){
					Ext.Msg.show({
						title:'Mensaje',
						msg: 'La fecha del analisis de cotización no puede ser Menor, al último análisis registrado!!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.WARNING
					});
				}
				else{
					if(Actualizar == null){
			        	cadjson = "{'operacion':'incluir',"+getJsonFormulario(fromAnalisisCotizacion);
			        } 
			        else{
			        	if(Ext.getCmp('estana').getValue()=='1'){
			            	Ext.Msg.show({
			        			title:'Mensaje',
			        			msg: 'El análisis de cotización ya ha sido procesado, No puede ser modificado!!!',
			        			buttons: Ext.Msg.OK,
			        			icon: Ext.MessageBox.ERROR
			        		});
			            	valido = false;
			            }
			        	else{
			        		cadjson = "{'operacion':'actualizar',"+getJsonFormulario(fromAnalisisCotizacion);
			        	}
			        }
			        
			    	if(gridCotizacion.getStore().getCount() == 0){
			        	Ext.Msg.show({
			            	title:'Advertencia',
			                msg: 'Debe seleccionar al menos una Cotizacion',
			                buttons: Ext.Msg.OK,
			                icon: Ext.MessageBox.WARNING
			    		});
			    		return false;
			        }
			        else{
			        	if(Ext.getCmp('tipsolcot').getValue()=='B'){
			        		var valido = true;
			        		gridBienes.store.each(function (reBienes){
			        			if(reBienes.get('nompro')==undefined || reBienes.get('nompro')==''){
			        				Ext.Msg.show({
					            		title:'Advertencia',
					                	msg: 'Debe seleccionar al menos un proveedor por detalle!!',
					                	buttons: Ext.Msg.OK,
					                	icon: Ext.MessageBox.WARNING
					    			});
			        				valido = false;
			        			}
			        		});
			        		if(valido){
			        			var numDetBie = 0;
			        			cadjson += ",'detalleBienes':[ "; //falta una coma
			        			gridBienes.store.each(function (reBien){
			        				var observacion = "--";
			        				if(numDetBie==0){
			        					if(reBien.get('observacion')!=undefined){
			        						observacion = reBien.get('observacion');
			            				}
						    			cadjson += "{'numanacot':'"+numanacot+"','codart':'"+trim(reBien.get('codigo'))+"'," +
						    				"'numcot':'"+reBien.get('numcot')+"','cod_pro':'"+reBien.get('cod_pro')+"'," +
						    				"'obsanacot':'"+observacion+"','estsel':'0','ordpro':'1'}";
						    		}
						            else{
						            	if(reBien.get('observacion')!=undefined){
						            		observacion = reBien.get('observacion');
				        				}
										cadjson +=",{'numanacot':'"+numanacot+"','codart':'"+trim(reBien.get('codigo'))+"'," +
						    				"'numcot':'"+reBien.get('numcot')+"','cod_pro':'"+reBien.get('cod_pro')+"'," +
						    				"'obsanacot':'"+observacion+"','estsel':'0','ordpro':'1'}";
						            }
			        				numDetBie++;
								});
			        		}
			        	}
			        	else{
			        		var valido = true;
			        		gridServicios.store.each(function (reServ){
			        			if(reServ.get('nompro')==undefined || reServ.get('nompro')==''){
			        				Ext.Msg.show({
					            		title:'Advertencia',
					                	msg: 'Debe seleccionar al menos un proveedor por detalle!!',
					                	buttons: Ext.Msg.OK,
					                	icon: Ext.MessageBox.WARNING
					    			});
			        				valido = false;
			        			}
			        		});
			        		if(valido){
			        			var numDetSer = 0;
			        			cadjson += ",'detalleServicios':[";
			        			gridServicios.store.each(function (reServicio){
			        				if(numDetSer==0){
						    			cadjson +="{'numanacot':'"+numanacot+"','codser':'"+trim(reServicio.get('codigo'))+"'," +
						    				"'numcot':'"+reServicio.get('numcot')+"','cod_pro':'"+reServicio.get('cod_pro')+"'," +
						    				"'estsel':'0','ordpro':'1','obsanacot':'"+reServicio.get('observacion')+"'}";
						    		}
						            else{
										cadjson +=",{'numanacot':'"+numanacot+"','codser':'"+trim(reServicio.get('codigo'))+"'," +
						    				"'numcot':'"+reServicio.get('numcot')+"','cod_pro':'"+reServicio.get('cod_pro')+"'," +
						    				"'estsel':'0','ordpro':'1','obsanacot':'"+reServicio.get('observacion')+"'}";
						            }
			        				numDetSer++;
								});
			        		}
			        	}
			        	cadjson += "],'detallesCotxAna':[";
			        	var numDetalle = 0;
			        	stCotizacion = gridCotizacion.getStore(); 
			        	stCotizacion.each(function (reCot){
				    		if(numDetalle==0){
				    			cadjson += "{'cod_pro':'"+reCot.get('cod_pro')+"','numcot':'"+reCot.get('numcot')+"'," +
				    							"'numanacot':'"+numanacot+"'}";
				    		}
				            else{
								cadjson += ",{'cod_pro':'"+reCot.get('cod_pro')+"','numcot':'"+reCot.get('numcot')+"'," +
				    							"'numanacot':'"+numanacot+"'}";
				            }
				            numDetalle++;
						});
						
			        	cadjson += " ]}";
			        	if(valido){
			        		try{
			      				var objjson = Ext.util.JSON.decode(cadjson);
			      				if(typeof(objjson) == 'object'){
			      					var parametros = 'ObjSon=' + cadjson;
			                        Ext.Ajax.request({
			                        	url : '../../controlador/soc/sigesp_ctr_soc_analisis_cotizacion.php',
			                            params : parametros,
			                            method: 'POST',
			                            success: function ( result, request){
				                        	if(Actualizar==null){
						            			var datos = result.responseText;
							            		var Registros = datos.split("|");
							            		switch(Registros[1]){
							            			case '1':
							            				Ext.Msg.show({
								                        	title:'Mensaje',
								                            msg: exitoguardar,
								                            buttons: Ext.Msg.OK,
								                            icon: Ext.MessageBox.INFO
								                        });
							            				irCancelar();
							            				irNuevo();
								                        Actualizar=null;
							            				break;
							            			case '-1':
							            				Ext.Msg.show({
															title:'Mensaje',
															msg: 'Registro guardado con &#233;xito, con el codigo '+Registros[2],
															buttons: Ext.Msg.OK,
															icon: Ext.MessageBox.INFO
														});
							            				irCancelar();
							            				irNuevo();
								                        Actualizar=null;
							            				break;
							            			case '0':
							            				Ext.Msg.show({
								                        	title:'Mensaje',
								                            msg: errorguardar,
								                            buttons: Ext.Msg.OK,
								                            icon: Ext.MessageBox.ERROR
								                        });
							            				break;
							            		 }
						            		}
						            		else{
						            			var codigo = result.responseText;
							                    if(String.trim(codigo) == '1'){
							                    	Ext.Msg.show({
							                        	title:'Mensaje',
							                            msg: exitoguardar,
							                            buttons: Ext.Msg.OK,
							                            icon: Ext.MessageBox.INFO
							                        });
							                    	irCancelar();
							                    	irNuevo();
							                        Actualizar=null;
							                    }
							                    else{
							                    	Ext.Msg.show({
							                        	title:'Mensaje',
							                            msg: errorguardar,
							                            buttons: Ext.Msg.OK,
							                            icon: Ext.MessageBox.ERROR
							                        });
							                    }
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
				}
			}
		})
	}
	
	function irImprimir(){
		var reporte='';
		if(Actualizar){
			var myJSONObject = {
					"operacion" : "select_config",
					"sistema"   : "SOC",
					"seccion"   : "REPORTE",
					"variable"  : "ANALISIS_COTIZACION",
					"valor"     : "sigesp_soc_rfs_analisis_cotizacion.php",
					"tipo"      : "C"
			};
			var ObjSon=Ext.util.JSON.encode(myJSONObject);
			var parametros ='ObjSon='+ObjSon;
			Ext.Ajax.request({
				url: '../../controlador/soc/sigesp_ctr_soc_analisis_cotizacion.php',
				params: parametros,
				method: 'POST',
				success: function ( result, request ) { 
						var config = result.responseText;
						if (config != '')
						{
							Ext.getCmp('formato').setValue(config);
							var reporte = Ext.getCmp('formato').getValue();
							var JSONObject = {
									'numanacot' 	: Ext.getCmp('numanacot').getValue(),
							        'fecha'     	: Ext.getCmp('fecanacot').getValue().format('Y-m-d'),
								    'tipsolcot'     : Ext.getCmp('tipsolcot').getValue(),
								    'observacion'   : Ext.getCmp('obsana').getValue(),
								    'recomendacion' : Ext.getCmp('recanacot').getValue(),
							}
							var ObjSon = JSON.stringify(JSONObject); 
							window.open("reporte/"+reporte+"?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
						}
				},
				failure: function ( result, request){ 
						Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
				}
			});
		}
		else{
			alert("Debe existir un documento a imprimir !!!");
		}
	}

	function irEliminar(){
		
		function respuesta(btn){
			if(btn=='yes'){
				var cadjson = '';
			    var valido = true;
		        cadjson = "{'operacion':'eliminar',"+getJsonFormulario(fromAnalisisCotizacion);
		        
		    	var numanacot = Ext.getCmp('numanacot').getValue();
		        var stCotizacion = gridCotizacion.getStore();
		        
		        if(stCotizacion.getCount() == 0){
		        	Ext.Msg.show({
		            	title:'Advertencia',
		                msg: 'Debe seleccionar al menos una Cotizacion',
		                buttons: Ext.Msg.OK,
		                icon: Ext.MessageBox.WARNING
		    		});
		    		return false;
		        }
		        else{
		        	if(Ext.getCmp('tipsolcot').getValue()=='B'){
		        		cadjson += ",'detalleBienes':[";
		        		var valido = true;
		        		var numDetalle = 0;
		        		gridBienes.store.each(function (reBien){
		        			if(reBien.get('nompro')==undefined || reBien.get('nompro')==''){
		        				Ext.Msg.show({
				            		title:'Advertencia',
				                	msg: 'Debe seleccionar al menos un proveedor por detalle!!',
				                	buttons: Ext.Msg.OK,
				                	icon: Ext.MessageBox.WARNING
				    			});
		        				valido = false;
		        			}
		        		});
		        		if(valido){
		        			gridBienes.store.each(function (reBien){
		        				if(reBien.get('observacion')==undefined){
		        					var observacion = '--';
		        				}
		        				else{
		        					var observacion = reBien.get('observacion');
		        				}
					    		if(numDetalle==0){
					    			cadjson +="{'numanacot':'"+numanacot+"','codart':'"+trim(reBien.get('codigo'))+"'," +
					    				"'numcot':'"+reBien.get('numcot')+"','cod_pro':'"+reBien.get('cod_pro')+"'," +
					    				"'estsel':'0','ordpro':'1','obsanacot':'"+observacion+"'}";
					    		}
					            else{
									cadjson +=",{'numanacot':'"+numanacot+"','codart':'"+trim(reBien.get('codigo'))+"'," +
					    				"'numcot':'"+reBien.get('numcot')+"','cod_pro':'"+reBien.get('cod_pro')+"'," +
					    				"'estsel':'0','ordpro':'1','obsanacot':'"+observacion+"'}";
					            }
					            numDetalle++;
							});
		        		}
		        	}
		        	else{
		        		cadjson += ",'detalleServicios':[";
		        		var valido = true;
		        		var numDetalle = 0;
		        		gridServicios.store.each(function (reServicio){
		        			if(reServicio.get('nompro')==undefined || reServicio.get('nompro')==''){
		        				Ext.Msg.show({
				            		title:'Advertencia',
				                	msg: 'Debe seleccionar al menos un proveedor por detalle!!',
				                	buttons: Ext.Msg.OK,
				                	icon: Ext.MessageBox.WARNING
				    			});
		        				valido = false;
		        			}
		        		});
		        		if(valido){
		        			gridServicios.store.each(function (reServicios){
		        				if(reServicios.get('observacion')==undefined){
		        					var observacion = '--';
		        				}
		        				else{
		        					var observacion = reServicios.get('observacion');
		        				}
					    		if(numDetalle==0){
					    			cadjson +="{'numanacot':'"+numanacot+"','codser':'"+trim(reServicios.get('codigo'))+"'," +
					    				"'numcot':'"+reServicios.get('numcot')+"','cod_pro':'"+reServicios.get('cod_pro')+"'," +
					    				"'estsel':'0','ordpro':'1','obsanacot':'"+observacion+"'}";
					    		}
					            else{
									cadjson +=",{'numanacot':'"+numanacot+"','codser':'"+trim(reServicios.get('codigo'))+"'," +
					    				"'numcot':'"+reServicios.get('numcot')+"','cod_pro':'"+reServicios.get('cod_pro')+"'," +
					    				"'estsel':'0','ordpro':'1','obsanacot':'"+observacion+"'}";
					            }
					            numDetalle++;
							});
		        		}
		        	}
		        	
		        	cadjson += "],'detallesCotxAna':[";
		        	var numDetalle = 0;
		        	gridCotizacion.store.each(function (reCot){
			    		if(numDetalle==0){
			    			cadjson +="{'cod_pro':'"+reCot.get('cod_pro')+"','numcot':'"+reCot.get('numcot')+"'," +
			    				"'numanacot':'"+numanacot+"'}";
			    		}
			            else{
							cadjson +=",{'cod_pro':'"+reCot.get('cod_pro')+"','numcot':'"+reCot.get('numcot')+"'," +
			    				"'numanacot':'"+numanacot+"'}";
			            }
			            numDetalle++;
					});
					
					cadjson += "]}";
		  			try{
		  				var objjson = Ext.util.JSON.decode(cadjson);
		  				if(typeof(objjson) == 'object' && valido == true){
		  					var parametros = 'ObjSon=' + cadjson;
		                    Ext.Ajax.request({
		                    	url : '../../controlador/soc/sigesp_ctr_soc_analisis_cotizacion.php',
		                        params : parametros,
		                        method: 'POST',
		                        success: function ( result, request){
		                        	var codigo = result.responseText;
		                            if(String.trim(codigo) == '1'){
		                            	Ext.Msg.show({
		                                	title:'Mensaje',
		                					msg: 'Elimino el Registro exitosamente!!',
		                                    buttons: Ext.Msg.OK,
		                                    icon: Ext.MessageBox.INFO
		                                });
		                            	irCancelar();
		                            	irNuevo();
		                                Actualizar=null;
		                            }
		                            else {
		                            	Ext.Msg.show({
		                                	title:'Mensaje',
		                                    msg: errorguardar,
		                                    buttons: Ext.Msg.OK,
		                                    icon: Ext.MessageBox.ERROR
		                                });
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
		}	
		if(Actualizar){
			  if(Ext.getCmp('estana').getValue=='1'){
				  Ext.Msg.show({
					  title:'Mensaje',
					  msg: 'El Análisis de Cotización ya ha sido procesado, No puede ser modificado!!!',
					  buttons: Ext.Msg.OK,
					  icon: Ext.MessageBox.ERROR
				}); 
			  }
			  else{
				  if(tbadministrativo){
					   Ext.MessageBox.confirm('Confirmar', '&#191;Desea eliminar este registro&#63;', respuesta);
				  }
				  else{
					  var myJSONObject = {
								"operacion":"buscarUltimoNumero" 
					  };
					  var ObjSon=Ext.util.JSON.encode(myJSONObject);
					  var parametros ='ObjSon='+ObjSon;
					  Ext.Ajax.request({
						  url : '../../controlador/soc/sigesp_ctr_soc_analisis_cotizacion.php',
						  params : parametros,
						  method: 'POST',
						  success: function ( result, request) { 
								var codigo = result.responseText;
								if(trim(codigo)==trim(Ext.getCmp('numanacot').getValue())){
									Ext.MessageBox.confirm('Confirmar', '&#191;Desea eliminar este registro&#63;', respuesta);
								}
								else{
									Ext.Msg.show({
										title:'Mensaje',
										msg: 'El análisis de cotización no puede ser Eliminado, no es el último archivo registrado!!!',
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.ERROR
									});
								}
							},
							failure: function ( result, request){ 
								Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
							}
					  });
				  }  
			  }
		}
		else{
			Ext.Msg.show({
					title:'Mensaje',
					msg: 'El registro debe estar guardado para poder eliminarlo, verifique por favor',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
			}); 
		}

	}
	
	function irAnular(){	
	}
	
	function irProcesar(){	
	}

	function irDescargar(){	
	}
	
	function MostrarCalidad(valor){
		if(valor=='E'){
			return 'Excelente';
		}
		if(valor=='B'){
			return 'Bueno';
		}
		if(valor=='R'){
			return 'Regular';
		}
		if(valor=='M'){
			return 'Malo';
		}
		else{
			return 'Muy Malo';
		}
	}
	
	function CatalagoAnalsisPrecios(){
		var headers = [];   
		var int = 0; 
		gridCotizacion.store.each(function(data){ 
			if(int==0){
				if(Ext.getCmp('tipsolcot').getValue()=='B'){
					headers.push({header:"<H1 align='center'>Bienes</H1>",width:50,align:'center',dataIndex:'denominacion',sortable:true});
				}
				else{
					headers.push({header:"<H1 align='center'>Servicios</H1>",width:50,align:'center',dataIndex:'denominacion',sortable:true});
				}
			}
			headers.push({header:"<H1 align='center'>"+data.get('nompro')+"</H1>",width:60,align:'center',dataIndex:'monto'+data.get('numcot'),sortable:true}); 
			int++;
		});
		var reVentana = Ext.data.Record.create([
   		    {name: 'denominacion'},
   		    {name: 'monto'}
   	    ]);
		var dsVentana =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
		});
		var gridVenCatDetalle = new Ext.grid.GridPanel({
		 		width:700,
		 		height:200,
				frame:false,
				style: 'position:absolute;left:10px;top:15px', 
				autoScroll:true,
				enableColumnHide: false,
				enableHdMenu: false,
				border:true,
				ds: dsVentana,
	    		cm: new Ext.grid.ColumnModel(headers),
				sm: new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
	    		stripeRows: true,
	    		viewConfig: {forceFit:true}
		});
		
//		Creacion del formulario del catalogo de detalle
		var formVentanaCatalogo = new Ext.FormPanel({
			width: 730,
			height: 245,
			style: 'position:absolute;left:10px;top:10px',
			frame: true,
			autoScroll:false,
			items: [gridVenCatDetalle]   
		});
		//fin del formulario

		var reMontos = Ext.data.Record.create([
			{name: 'denominacion'}, 
			{name: 'monto'}
		]);
		gridCotizacion.store.each(function (reCot){
			var numcot = reCot.get('numcot');
			var tipcot = reCot.get('tipcot');
			var codpro = reCot.get('cod_pro');
			obtenerMensaje('procesar','','Buscando Datos');
			var JSONObject = {
					'operacion' : 'buscar_analisis_precios',
					'numcot'    : numcot,
					'tipcot'    : tipcot,
					'codpro'    : codpro
					
			}	
			var ObjSon = JSON.stringify(JSONObject);
			var parametros = 'ObjSon='+ObjSon; 
			Ext.Ajax.request({
				url : '../../controlador/soc/sigesp_ctr_soc_analisis_cotizacion.php',
				params : parametros,
				method: 'POST',
				success: function ( resultado, request){
					Ext.Msg.hide();
					var resultado = resultado.responseText;
					var objDatos = eval('(' + resultado + ')');
					var datos = objDatos.raiz;
					if(objDatos != ""){
						for(var j=0; j< datos.length; j++){
							var montosInt = new reMontos({
			  					'denominacion':'',
			  					'monto'       :''
			  				});
							montosInt.set('denominacion',datos[j].denominacion);
							montosInt.set('monto'+reCot.get('numcot'),datos[j].monto);
							if(validarExistenciaRegistroGrid(montosInt,gridVenCatDetalle,'denominacion','denominacion',false)){
								gridVenCatDetalle.store.insert(0,montosInt);
			  				}
							else{
								gridVenCatDetalle.store.each(function (reDet){
									if(datos[j].denominacion==reDet.get('denominacion')){
										reDet.set('monto'+reCot.get('numcot'),datos[j].monto);
									}
								})
							}
			  			}
					}
				},
				failure: function ( result, request){ 
					Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
				}//fin del success
			});//fin del ajax request
		});

		var ventanaCatalogo = new Ext.Window({
			title: "<H1 align='center'>Análisis de Precios</H1>",
	        width:750,
	        height:290, 
	        modal: true,
	        closable:true,
	        plain: false,
	        frame:true,
	        items:[formVentanaCatalogo]
		});

		ventanaCatalogo.show();
	}
	
	function CatalagoAnaCuaProv(data){
		
		var headers = [];   
		var int = 0; 
		gridCotizacion.store.each(function(data){ 
			if(int==0){
				headers.push({header:"<H1 align='center'>Calificador</H1>",width:50,align:'center',dataIndex:'calificador',sortable:true});
			}
			headers.push({header:"<H1 align='center'>"+data.get('nompro')+"</H1>",width:60,align:'center',dataIndex:'cali'+data.get('cod_pro'),sortable:true,renderer:MostrarCalificador});  
			int++;
		});
		var reVentana = Ext.data.Record.create([
   		    {name: 'calificador'},
   		    {name: 'cod_pro'}
   		]);
		var dsVentana =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
		});
		var gridVenCatDetalle = new Ext.grid.GridPanel({
		 		width:700,
		 		height:200,
				frame:false,
				style: 'position:absolute;left:10px;top:15px',
				autoScroll:true,
				enableColumnHide: false,
				enableHdMenu: false,
				border:true,
				ds: dsVentana,
	    		cm: new Ext.grid.ColumnModel(headers),
				sm: new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
	    		stripeRows: true,
	    		viewConfig: {forceFit:true}
		});
		
//		Creacion del formulario del catalogo de detalle
		var formVentanaCatalogo = new Ext.FormPanel({
			width: 730,
			height: 245,
			style: 'position:absolute;left:10px;top:10px',
			frame: true,
			autoScroll:false,
			items: [gridVenCatDetalle]   
		});
		//fin del formulario
		
		var reCalxPro = Ext.data.Record.create([
		    {name: 'cod_pro'},
		    {name: 'nivstatus'},
		    {name: 'calificador'}
		]);
		
		var NumDetalle = 0;
		cadjson = "{'operacion':'buscar_niv_clasificacion','arrProveedor':[";
		gridCotizacion.store.each(function (reCot){
			if(NumDetalle==0){
				cadjson +="{'codpro':'"+reCot.get('cod_pro')+"'}";
			}
			else{
				cadjson +=",{'codpro':'"+reCot.get('cod_pro')+"'}";
			}
			NumDetalle++;
		});
		cadjson += "]}";
		var objjson = Ext.util.JSON.decode(cadjson);
		var parametros = 'ObjSon=' + cadjson;
		Ext.Ajax.request({
			url : '../../controlador/soc/sigesp_ctr_soc_analisis_cotizacion.php',
			params : parametros,
			method: 'POST',
			success: function ( resultad, request ){ 
				Ext.Msg.hide();
				var resultado = resultad.responseText;
				var objDatos = eval('(' + resultado + ')');
				var regcalxpro = objDatos.raiz;
				if(regcalxpro != ""){
					for(var i=0; i<regcalxpro.length; i++){
						var calproInt = new reCalxPro({
							'cod_pro'  :'',
							'nivstatus':'',
							'calificador'  :''
						});
						calproInt.set('calificador',regcalxpro[i].calificador);
						calproInt.set('cod_pro',regcalxpro[i].cod_pro);
						calproInt.set('cali'+regcalxpro[i].cod_pro,regcalxpro[i].nivstatus);
						if(validarExistenciaRegistroGrid(calproInt,gridVenCatDetalle,'calificador','calificador',false)){
							gridVenCatDetalle.store.insert(0,calproInt);
						}
						else{
							gridVenCatDetalle.store.each(function (reDet){
								if(regcalxpro[i].calificador==reDet.get('calificador')){
									reDet.set('cali'+regcalxpro[i].cod_pro,regcalxpro[i].nivstatus);
								}
							})
						}
						
					}
				}
			},
			failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}//fin del success
		});//fin del ajax request
		
		var ventanaCatalogo = new Ext.Window({
			title: "",
			title: "<H1 align='center'>Análisis Cualitativo Proveedores</H1>",
	        width:750,
	        height:290, 
	        modal: true,
	        closable:true,
	        plain: false,
	        frame:true,
	        items:[formVentanaCatalogo]
		});

		ventanaCatalogo.show();
		
		function MostrarCalificador(valor){
			if(valor=='0'){
				return 'Ninguno';
			}
			if(valor=='1'){
				return 'Bueno';
			}
			if(valor=='2'){
				return 'Regular';
			}
			if(valor==undefined){
				return '--';
			}
			else{
				return 'Malo';
			}
		}
	}
	
	function CatalagoAnaCuaItems(){
		var headers = [];   
		var int = 0; 
		gridCotizacion.store.each(function(data){ 
			if(int==0){
				if(Ext.getCmp('tipsolcot').getValue()=='B'){
					headers.push({header:"<H1 align='center'>Bienes</H1>",width:50,align:'center',dataIndex:'denominacion',sortable:true});
				}
				else{
					headers.push({header:"<H1 align='center'>Servicios</H1>",width:50,align:'center',dataIndex:'denominacion',sortable:true});
				}
			}
			headers.push({header:"<H1 align='center'>"+data.get('nompro')+"</H1>",width:60,align:'center',dataIndex:'calificacion'+data.get('numcot'),sortable:true,renderer:MostrarCalidad}); 
			int++;
		});
		var reVentana = Ext.data.Record.create([
   		    {name: 'denominacion'},
   		    {name: 'calificacion'}
   	    ]);
		var dsVentana =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
		});
		var gridVenCatDetalle = new Ext.grid.GridPanel({
		 		width:700,
		 		height:200,
				frame:false,
				style: 'position:absolute;left:10px;top:15px',
				autoScroll:true,
				enableColumnHide: false,
				enableHdMenu: false,
				border:true,
				ds: dsVentana,
	    		cm: new Ext.grid.ColumnModel(headers),
				sm: new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
	    		stripeRows: true,
	    		viewConfig: {forceFit:true}
		});
		
//		Creacion del formulario del catalogo de detalle
		var formVentanaCatalogo = new Ext.FormPanel({
			width: 730,
			height: 245,
			style: 'position:absolute;left:10px;top:10px',
			frame: true,
			autoScroll:false,
			items: [gridVenCatDetalle]   
		});
		//fin del formulario

		var reMontos = Ext.data.Record.create([
			{name: 'denominacion'}, 
			{name: 'calificacion'}
		]);
		gridCotizacion.store.each(function (reCot){
			var numcot = reCot.get('numcot');
			var tipcot = reCot.get('tipcot');
			var codpro = reCot.get('cod_pro');
			obtenerMensaje('procesar','','Buscando Datos');
			var JSONObject = {
					'operacion' : 'buscar_analisis_cualitativo_items',
					'numcot'    : numcot,
					'tipcot'    : tipcot,
					'codpro'    : codpro
					
			}	
			var ObjSon = JSON.stringify(JSONObject);
			var parametros = 'ObjSon='+ObjSon; 
			Ext.Ajax.request({
				url : '../../controlador/soc/sigesp_ctr_soc_analisis_cotizacion.php',
				params : parametros,
				method: 'POST',
				success: function ( resultado, request){
					Ext.Msg.hide();
					var resultado = resultado.responseText;
					var objDatos = eval('(' + resultado + ')');
					var datos = objDatos.raiz;
					if(objDatos != ""){
						for(var j=0; j< datos.length; j++){
							var montosInt = new reMontos({
			  					'denominacion':'',
			  					'calificacion':''
			  				});
							montosInt.set('denominacion',datos[j].denominacion);
							montosInt.set('calificacion'+reCot.get('numcot'),datos[j].calificacion);
							if(validarExistenciaRegistroGrid(montosInt,gridVenCatDetalle,'denominacion','denominacion',false)){
								gridVenCatDetalle.store.insert(0,montosInt);
			  				}
							else{
								gridVenCatDetalle.store.each(function (reDet){
									if(datos[j].denominacion==reDet.get('denominacion')){
										reDet.set('calificacion'+reCot.get('numcot'),datos[j].calificacion);
									}
								})
							}
			  			}
					}
				},
				failure: function ( result, request){ 
					Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
				}//fin del success
			});//fin del ajax request
		});
		
		function MostrarCalidad(valor){
			if(valor=='E'){
				return 'Excelente';
			}
			if(valor=='B'){
				return 'Bueno';
			}
			if(valor=='R'){
				return 'Regular';
			}
			if(valor=='M'){
				return 'Malo';
			}
			else{
				return 'Muy Malo';
			}
		}

		var ventanaCatalogo = new Ext.Window({
			title: "<H1 align='center'>Análisis Cualitativo por Ítems</H1>",
	        width:750,
	        height:290, 
	        modal: true,
	        closable:true,
	        plain: false,
	        frame:true,
	        items:[formVentanaCatalogo]
		});

		ventanaCatalogo.show();
	}
	
	function CatalagoAnaCuaCot(){
		var headers = [];   
		var int = 0; 
		gridCotizacion.store.each(function(data){ 
			if(int==0){
				headers.push({header:"<H1 align='center'>Datos de la Cotización</H1>",width:60,align:'center',dataIndex:'denominacion',sortable:true});
			}
			headers.push({header:"<H1 align='center'>"+data.get('nompro')+"</H1>",width:50,align:'center',dataIndex:'den'+data.get('numcot'),sortable:true}); 
			int++;
		});
		var reVentana = Ext.data.Record.create([
   		    {name: 'denominacion'}
   	    ]);
		var dsVentana =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
		});
		var gridVenCatDetalle = new Ext.grid.GridPanel({
		 		width:700,
		 		height:200,
				frame:false,
				style: 'position:absolute;left:10px;top:15px',
				autoScroll:true,
				enableColumnHide: false,
				enableHdMenu: false,
				border:true,
				ds: dsVentana,
	    		cm: new Ext.grid.ColumnModel(headers),
				sm: new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
	    		stripeRows: true,
	    		viewConfig: {forceFit:true}
		});
		
//		Creacion del formulario del catalogo de detalle
		var formVentanaCatalogo = new Ext.FormPanel({
			width: 730,
			height: 245,
			style: 'position:absolute;left:10px;top:10px',
			frame: true,
			autoScroll:false,
			items: [gridVenCatDetalle]   
		});
		//fin del formulario
		
		var reDen = Ext.data.Record.create([
			{name: 'denominacion'}
		]);
		for(var int=0;int<6;int++){
			var denInt = new reDen({
				'denominacion':''
			});
			if(int==0){
				denInt.set('denominacion','Validez de la Oferta');
				gridVenCatDetalle.store.insert(int,denInt);
			}
			if(int==1){
				denInt.set('denominacion','Plazo de Entrega');
				gridVenCatDetalle.store.insert(int,denInt);
			}
			if(int==2){
				denInt.set('denominacion','Forma de Pago');
				gridVenCatDetalle.store.insert(int,denInt);
			}
			if(int==3){
				denInt.set('denominacion','Garantías');
				gridVenCatDetalle.store.insert(int,denInt);
			}
			if(int==4){
				denInt.set('denominacion','Cumple con Específicaciones');
				gridVenCatDetalle.store.insert(int,denInt);
			}
			if(int==5){
				denInt.set('denominacion','Asistencia Técnica');
				gridVenCatDetalle.store.insert(int,denInt);
			}
		}
		
		var reDatos = Ext.data.Record.create([
			{name: 'numcot'},
			{name: 'diavalofe'},
			{name: 'diaentcom'},
			{name: 'forpagcom'},
			{name: 'garanacot'},
			{name: 'estesp'},
			{name: 'estasitec'}
		]);
		gridCotizacion.store.each(function (reCot){
			var numcot = reCot.get('numcot');
			var codpro = reCot.get('cod_pro');
			obtenerMensaje('procesar','','Buscando Datos');
			var JSONObject = {
					'operacion' : 'buscar_analisis_cualitativo_cot',
					'numcot'    : numcot,
					'codpro'    : codpro
					
			}	
			var ObjSon = JSON.stringify(JSONObject);
			var parametros = 'ObjSon='+ObjSon; 
			Ext.Ajax.request({
				url : '../../controlador/soc/sigesp_ctr_soc_analisis_cotizacion.php',
				params : parametros,
				method: 'POST',
				success: function ( resultado, request){
					Ext.Msg.hide();
					var resultado = resultado.responseText;
					var objDatos = eval('(' + resultado + ')');
					var datos = objDatos.raiz;
					if(objDatos != ""){
						for(var j=0; j< datos.length; j++){
							var datosInt = new reDatos({
								'numcot':'',
								'diavalofe':'',
								'diaentcom':'',
								'forpagcom':'',
								'garanacot':'',
								'estesp':'',
								'estasitec':''
			  				});
							gridVenCatDetalle.store.each(function (reDet){
								if(reDet.get('denominacion')=='Validez de la Oferta'){
									reDet.set('den'+datos[j].numcot,datos[j].diavalofe);
								}
								if(reDet.get('denominacion')=='Plazo de Entrega'){
									reDet.set('den'+datos[j].numcot,datos[j].diaentcom);
								}
								if(reDet.get('denominacion')=='Forma de Pago'){
									reDet.set('den'+datos[j].numcot,datos[j].forpagcom);
								}
								if(reDet.get('denominacion')=='Garantías'){
									reDet.set('den'+datos[j].numcot,datos[j].garanacot);
								}
								if(reDet.get('denominacion')=='Cumple con Específicaciones'){
									reDet.set('den'+datos[j].numcot,datos[j].estesp);
								}
								if(reDet.get('denominacion')=='Asistencia Técnica'){
									reDet.set('den'+datos[j].numcot,datos[j].estasitec);
								}
							})
			  			}
					}
				},
				failure: function ( result, request){ 
					Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
				}//fin del success
			});//fin del ajax request
		});
		
		var ventanaCatalogo = new Ext.Window({
			title: "<H1 align='center'>Análisis Cualitativo por Cotización</H1>",
	        width:750,
	        height:290, 
	        modal: true,
	        closable:true,
	        plain: false,
	        frame:true,
	        items:[formVentanaCatalogo]
		});

		ventanaCatalogo.show();
	}
	
	function MostrarModalidad(valor){
		if(valor=='D'){
			return 'Detal';
		}
		else if(valor=='M'){
			return 'Mayor';
		}
	}
	



       		