/**
 * 
 */
var fromAceptacionServicios = null; //varibale para almacenar la instacia de objeto de formulario 
var gridOrdSer = null;
barraherramienta = true;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//Datos del combo operacion
	var reOperacion = [ [ 'Aceptación', 'A' ], 
	                    [ 'Reverso de Aceptación', 'R' ] ];
	
	var stOperacion = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : reOperacion
	});
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//Creando el campo de ordenes de servicio
	var reVentana = Ext.data.Record.create([
        {name: 'numordcom'}, 
        {name: 'nompro'},
        {name: 'fecordcom'},
        {name: 'obscom'}
	]);
					                                        	
	var dsVentana =  new Ext.data.Store({
	    reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	});
					                                						
	var cmVentana = new Ext.grid.ColumnModel([
	    new Ext.grid.CheckboxSelectionModel(),
	    {header: "<H1 align='center'>Orden de Servicio</H1>", width: 50, sortable: true, dataIndex: 'numordcom'},
	    {header: "<H1 align='center'>Proveedor</H1>", width: 70, sortable: true, dataIndex: 'nompro'},
	    {header: "<H1 align='center'>Fecha</H1>", width: 40, sortable: true, dataIndex: 'fecordcom'},
	    {header: "<H1 align='center'>Concepto</H1>", width: 70, sortable: true, dataIndex: 'obscom'}
	]);				
	//fin creando datastore y columnmodel para el catalogo de ordenes de servicio
					 
	gridOrdSer = new Ext.grid.GridPanel({
		width:650,
		height:280,
		title: "<H1 align='center'>Ordenes de Servicios</H1>",
		frame:true,
		style: 'position:absolute;left:10px;top:130px',
		autoScroll:true,
		enableColumnHide: false,
		border:true,
		ds: dsVentana,
		cm: cmVentana,
		sm:new Ext.grid.CheckboxSelectionModel(),
		stripeRows: true,
		viewConfig: {forceFit:true}
	});
		        
	//-------------------------------------------------------------------------------------------------------------------------		 
	
	//Creando formulario principal 
	var Xpos = ((screen.width/2)-(375));
	var Ypos = ((screen.height/2)-(650/2));
	fromAceptacionServicios = new Ext.FormPanel({
		title: "<H1 align='center'>Aceptación de Servicios</H1>",
		applyTo: 'formAceptacionServicios',
		width: 700,
		height: 460,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'position:absolute;margin-left:'+Xpos+'px;margin-top:45px;',
		frame: true,
		autoScroll:true,
		items: [{
			xtype:"fieldset", 
			title:'Datos de la Operación',
			style: 'position:absolute;left:10px;top:5px',
			border:true,
			width: 650,
			cls :'fondo',
			height: 105,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:20px;top:30px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					items: [{
						xtype: 'combo',
						fieldLabel: 'Operación',
						labelSeparator :'',
						id: 'tipope',
						store : stOperacion,
						editable : false,
						displayField : 'col',
						valueField : 'tipo',
						typeAhead : true,
						triggerAction : 'all',
						mode : 'local',
						emptyText:'----Seleccione----',
						listWidth:170,
						width:170
					}]
				}]
			},
			{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:450px;top:30px',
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
						id: 'fecaprord',
						readOnly:true,
						width: 90,
						value: obtenerFechaActual(),
					}]
				}]
			}]
		},   //fromDatos,
		{
			layout:"column",
			defaults: {border: false},
			style: 'position:absolute;left:480px;top:75px',
			border:false,
			items:[{
				layout:"form",
				border:false,
				items:[{
					xtype: 'button',
					labelSeparator :'',
					fieldLabel: '',
					id: 'btbuscar',
					text: 'Buscar Ordenes',
					iconCls: 'menubuscar',
					handler: function(){
					
						if(Ext.getCmp('tipope').getValue()!=''){
							obtenerMensaje('procesar','','Buscando Datos');
			   				
		                    //buscar servicios (creacion del objeto json)
		                    var JSONObject = {
			   					'operacion' : 'buscar_ordenes_compra',
			   					'tipope'    : Ext.getCmp('tipope').getValue(),
			   					'origenCat' : 'AceptacionServicio'
			   				}
						
			   				var ObjSon = JSON.stringify(JSONObject);
			   				var parametros = 'ObjSon='+ObjSon; 
			   				Ext.Ajax.request({
			   					url : '../../controlador/soc/sigesp_ctr_soc_registro_orden_compra.php',
			   					params : parametros,
			   					method: 'POST',
			   					success: function ( resultado, request){
			   						Ext.Msg.hide();
			   						var datos = resultado.responseText;
			   						var objetoMovbco = eval('(' + datos + ')');
			   						if(objetoMovbco!=''){
										if(objetoMovbco!='0'){
											if(objetoMovbco.raiz == null || objetoMovbco.raiz ==''){
												gridOrdSer.store.removeAll();
												Ext.MessageBox.show({
													title:'Advertencia',
													msg:'No existen datos para mostrar',
													buttons: Ext.Msg.OK,
													icon: Ext.MessageBox.WARNING
												});
											}
											else{
												gridOrdSer.store.loadData(objetoMovbco);
											}
										}
										else{
											Ext.MessageBox.show({
												title:'Advertencia',
												msg:'Ha ocurrido un error en la operaci&#243;n, por favor intente de nuevo',
												buttons: Ext.Msg.OK,
												icon: Ext.MessageBox.WARNING
											});
										}
									}
			   					}//fin de success	
			   				});//fin de ajax request
						}
						else{
							Ext.MessageBox.show({
				    			title:'Error',
								msg: 'Debe seleccionar el Tipo de Operacion (Aceptación-Reverso de Aceptación)',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.INFO
				    		});
						}
			        }
				}]
			}]
		},gridOrdSer]
	});
});//fin creando formulario principal con parametros de busqueda y grid de modificaciones

	//-------------------------------------------------------------------------------------------------------------------------		 

	function irCancelar(){
		limpiarFormulario(fromAceptacionServicios);
		gridOrdSer.store.removeAll();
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
		if(Ext.getCmp('tipope').getValue()=='A'){
			var newest = '7';
		}
		else{
			var newest = '2';
		}
		var cadenajson = "{'operacion':'actualizar_estatus','codsis':'SOC','nomven':'sigesp_vis_soc_aceptacion_servicios.html','estcom':'"+newest+"','arrOrdenCompra':[";
		var detalles = gridOrdSer.getSelectionModel().getSelections(); 
		var total = detalles.length; 
		if (total>0){
		obtenerMensaje('procesar','','Procesando Datos');
		for (var i = 0; i <= total - 1; i++) {
			if (i == 0) {
       			cadenajson = cadenajson + "{'numordcom':'"+detalles[i].get('numordcom')+"',"+ 			
       			"'cod_pro' :'"+detalles[i].get('cod_pro')+"','estcondat':'"+'S'+"'}";                
			}
			else {
				cadenajson = cadenajson + ",{'numordcom':'"+detalles[i].get('numordcom')+"',"+ 			
				"'cod_pro' :'"+detalles[i].get('cod_pro')+"','estcondat':'"+'S'+"'}";               
			}
			}
		   cadenajson = cadenajson +"]}";	
			var parametros = 'ObjSon='+cadenajson;
			Ext.Ajax.request({
				url : '../../controlador/soc/sigesp_ctr_soc_aceptacion_servicios.php',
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
	
	function irImprimir(){
		
	}
	
	function irDescargar(){
		
	}