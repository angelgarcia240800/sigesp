//INICIO DEL FORMULARIO DEDUCCIONES//
	function AgregarCuentasDeducciones()
	{
		//Creando datastore y columnmodel para el catalogo de deducciones
		var reDeducciones = Ext.data.Record.create([
		          {name: 'codded'}, 
		          {name: 'dended'},
		          {name: 'monobjret'},
		          {name: 'monret'},
		          {name: 'formula'},
		          {name: 'sc_cuenta'},
		          {name: 'porded'}
		]);
		                                        	
		var dsVentana =  new Ext.data.Store({
		           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDeducciones)
		});
		                                						
		 var cmVentana = new Ext.grid.ColumnModel([
		           new Ext.grid.CheckboxSelectionModel(),
		           {header: "<H1 align='center'>Código</H1>", width: 40, sortable: true, dataIndex: 'codded'},
		           {header: "<H1 align='center'>Denominación</H1>", width: 90, sortable: true, dataIndex: 'dended'},
		           {header: "<H1 align='center'>Monto Objeto Retención</H1>", width: 50, sortable: true, dataIndex: 'monobjret'},
		           {header: "<H1 align='center'>Monto Retención</H1>", width: 50, sortable: true, dataIndex: 'monret'}
		]);
		
		//Creando grid para el catalogo de deducciones
		var gridVentanaCatalogoDeducciones = new Ext.grid.GridPanel({
			width:680,
	 		height:240,
			frame:true,
			style: 'position:absolute;left:5px;top:10px',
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
		
		//--------------------------------------------------------------------------------
	    
	    //Boton procesar
		botProcesar = new Ext.Button({
			id: 'botprocesar',
			style:'position:absolute;left:450px;top:265px',
//		    text: "<H1 align='center'>Procesar</H1>",
		    iconCls:'agregar',
			listeners:{
				'click' : function(){}
			}
		});
		
		//--------------------------------------------------------------------------------
	    
	    //Boton cancelar
		botCancelar = new Ext.Button({
			id: 'botcancelar',
			style:'position:absolute;left:540px;top:265px',
//		    text: "<H1 align='center'>Cancelar</H1>",
		    iconCls:'eliminar',
			listeners:{
				'click' : function(){
					ventanaAgregarDeducciones.close();
				}	
			}
		});
		
		//--------------------------------------------------------------------------------
		
		function buscarDeducciones(){
			
			obtenerMensaje('procesar','','Buscando Datos');
			
			//buscar cargos
			var JSONObject = {
				'operacion'  : 'buscarDeducciones'
			}
		
			var ObjSon = JSON.stringify(JSONObject);
			var parametros = 'ObjSon='+ObjSon; 
			Ext.Ajax.request({
				url : '../../controlador/cxp/sigesp_ctr_cxp_recepcioncontable.php',
				params : parametros,
				method: 'POST',
				success: function ( resultado, request){
					Ext.Msg.hide();
					var datos = resultado.responseText;
					var objCargos = eval('(' + datos + ')');
					if(objCargos!=''){
						if(objCargos!='0'){
							if(objCargos.raiz == null || objCargos.raiz ==''){
								Ext.MessageBox.show({
									title:'Advertencia',
									msg:'No existen datos para mostrar',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.WARNING
								});
							}
							else{
								gridVentanaCatalogoDeducciones.store.loadData(objCargos);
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
		}
		
		//--------------------------------------------------------------------------------

		//Creacion del formulario de agregar Deducciones
		var frmAgregarDeducciones= new Ext.FormPanel({
			width: 700,
			height: 310, 
			style: 'position:absolute;left:5px;top:0px',
			frame: true,
			autoScroll:false,
			items:[gridVentanaCatalogoDeducciones,botProcesar,botCancelar]  
		});

		//--------------------------------------------------------------------------------

		var ventanaAgregarDeducciones = new Ext.Window({
			title: "<H1 align='center'>Deducciones</H1>",
			width:710,
			height:340, 
			modal: true,
			closable:false,
			plain: false,
			frame:true,
			items:[frmAgregarDeducciones]
		});
		buscarCargos();
		ventanaAgregarDeducciones.show();
	}
	//FIN DEL FORMULARIO DEDUCCIONES//