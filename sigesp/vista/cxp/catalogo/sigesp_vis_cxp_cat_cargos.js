//INICIO DEL FORMULARIO CARGOS//
	function AgregarCuentasCargos()
	{
		//Creando datastore y columnmodel para el catalogo de cargos
		var reCargos = Ext.data.Record.create([
		          {name: 'codcar'}, 
		          {name: 'dencar'},
		          {name: 'monbasimp'},
		          {name: 'monimp'}, 
		          {name: 'monaju'},
		          {name: 'codestpro'},
		          {name: 'spg_cuenta'},
		          {name: 'formula'},
		          {name: 'sc_cuenta'},
		          {name: 'estcla'},
		          {name: 'porcar'}
		]);
		                                        	
		var dsVentana =  new Ext.data.Store({
		           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reCargos)
		});
		                                						
		 var cmVentana = new Ext.grid.ColumnModel([
		           new Ext.grid.CheckboxSelectionModel(),
		           {header: "<H1 align='center'>Código</H1>", width: 40, sortable: true, dataIndex: 'codcar'},
		           {header: "<H1 align='center'>Denominación</H1>", width: 90, sortable: true, dataIndex: 'dencar'},
		           {header: "<H1 align='center'>Base Imponible</H1>", width: 50, sortable: true, dataIndex: 'monbasimp'},
		           {header: "<H1 align='center'>Monto Impuesto</H1>", width: 50, sortable: true, dataIndex: 'monimp'},
		           {header: "<H1 align='center'>Monto Ajuste</H1>", width: 50, sortable: true, dataIndex: 'monaju'},
		]);
		
		//Creando grid para el catalogo de cargos
		var gridVentanaCatalogoCargos = new Ext.grid.GridPanel({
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
		
		gridVentanaCatalogoCargos.on({
			'rowclick': {
				fn: function(grid, numFila, evento){
					var registro = gridVentanaCatalogoCargos.getStore().getAt(numFila);
					var basimp = registro.get('monbasimp');
					var montosub = Ext.getCmp('subtotal').getValue();
					var montoimp = registro.get('monimp');
					var aux = formatoNumericoMostrar(0,2,'.',',','','','-','');
					if(montoimp==aux){
						if(basimp<=montosub){
							var formula = registro.get('formula');
							while(formula.indexOf("$LD_MONTO")!=-1)
							{ 
								basimp = parseFloat(ue_formato_operaciones(basimp));
								formula = formula.replace("$LD_MONTO",basimp);
							} 	
							while(formula.indexOf("ROUND")!=-1)
							{ 
								formula = formula.replace("ROUND","redondear");
							} 
							formula=formula.replace("IIF","ue_iif");
							cargo=eval(formula);
							registro.set('monimp',formatoNumericoMostrar(cargo,2,'.',',','','','-',''));
						}
						else{
							alert("La Base Imponible no puede ser mayor que el monto de la Recepción de Documentos");
						}
					}
					else{
						registro.set('monimp',formatoNumericoMostrar(0,2,'.',',','','','-',''));
					}
				}
			}
		});
		
		//--------------------------------------------------------------------------------
	    
	    //Boton ajuste
		botAjuste = new Ext.Button({
			id: 'botajustar',
			style:'position:absolute;left:380px;top:265px',
		    text: "<H1 align='center'>Ajustar</H1>",
//		    iconCls:'actualizar',
			listeners:{
				'click' : function()
				{
					arreglo = gridVentanaCatalogoCargos.getSelectionModel().getSelections();
					if(arreglo.length >0){
						for(var i = arreglo.length - 1; i >= 0; i--){
							
						}
					}
				}
			}
		});
		
		//--------------------------------------------------------------------------------
	    
	    //Boton procesar
		botProcesar = new Ext.Button({
			id: 'botprocesar',
			style:'position:absolute;left:450px;top:265px',
		    text: "<H1 align='center'>Procesar</H1>",
//		    iconCls:'agregar',
			listeners:{
				'click' : function(){
					var montocargo = 0;
					//Creando datastore y columnmodel para el detalle presupuestario
					var reDetPresupuestario = Ext.data.Record.create([
						{name: 'spg_cuenta'},
						{name: 'ctaban'},
						{name: 'codban'},
						{name: 'sc_cuenta'},
						{name: 'status'},
						{name: 'codestpro1'},
						{name: 'codestpro2'},
						{name: 'codestpro3'},
						{name: 'codestpro4'},
						{name: 'codestpro5'},
						{name: 'estcla'},
						{name: 'operacion'},
						{name: 'procede_doc'},
						{name: 'documento'},
						{name: 'descripcion'},
						{name: 'monto'},
						{name: 'codestpro'},
						{name: 'codfuefin'}
					]);
					arreglo = gridVentanaCatalogoCargos.getSelectionModel().getSelections();
					for(var i = arreglo.length - 1; i >= 0; i--){
						monto = arreglo[i].get('monimp');
						monto = parseFloat(ue_formato_operaciones(monto));
						montocargo += monto;
					}
					Ext.getCmp('otrocre').setValue(formatoNumericoMostrar(montocargo,2,'.',',','','','-',''));
					ventanaAgregarCargos.close();
				}
			}
		});
		
		//--------------------------------------------------------------------------------
	    
	    //Boton cancelar
		botCancelar = new Ext.Button({
			id: 'botcancelar',
			style:'position:absolute;left:540px;top:265px',
		    text: "<H1 align='center'>Cancelar</H1>",
//		    iconCls:'eliminar',
			listeners:{
				'click' : function(){
					ventanaAgregarCargos.close();
				}	
			}
		});
		
		//--------------------------------------------------------------------------------
		
		function buscarCargos(){
			
			obtenerMensaje('procesar','','Buscando Datos');
			
			//buscar cargos
			var JSONObject = {
				'operacion'  : 'buscarCargos',
				'montosub'   : Ext.getCmp('subtotal').getValue()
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
								gridVentanaCatalogoCargos.store.loadData(objCargos);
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

		//Creacion del formulario de agregar Cargos
		var frmAgregarCargos= new Ext.FormPanel({
			width: 700,
			height: 310, 
			style: 'position:absolute;left:5px;top:0px',
			frame: true,
			autoScroll:false,
			items:[gridVentanaCatalogoCargos,botAjuste,botProcesar,botCancelar]  
		});

		//--------------------------------------------------------------------------------

		var ventanaAgregarCargos = new Ext.Window({
			title: "<H1 align='center'>Otros Créditos</H1>",
			width:710,
			height:340, 
			modal: true,
			closable:false,
			plain: false,
			frame:true,
			items:[frmAgregarCargos]
		});
		buscarCargos();
		ventanaAgregarCargos.show();
	}
	//FIN DEL FORMULARIO CONTABLE//