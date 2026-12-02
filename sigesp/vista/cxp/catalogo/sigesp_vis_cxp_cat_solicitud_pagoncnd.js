//INICIO DEL FORMULARIO pago//
	function AgregarCuentaspagos()
	{
//Creando el campo la grid
	var reVentana = Ext.data.Record.create([
    {name: 'nombre'},
    {name: 'numsol'},
    {name: 'fecope'},
    {name: 'monto'},
    {name: 'cod_pro'},
    {name: 'ced_bene'},
    {name: 'rif'},
    
  
		]);
	                                        	
	var dsVentana =  new Ext.data.Store({
           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	});
	                                						
	 var cmVentana = new Ext.grid.ColumnModel([
           new Ext.grid.CheckboxSelectionModel(),
           {header: "<H1 align='center'>Número de <br> Solicitud</H1>", width: 50, sortable: true, dataIndex: 'numsol'},
           {header: "<H1 align='center'>Proveedor / Beneficiario</H1>", width: 130, sortable: true, dataIndex: 'nombre'},
           {header: "<H1 align='center'>Fecha</H1>", width: 50, sortable: true, dataIndex: 'fecope'},
           {header: "<H1 align='center'>Monto</H1>", width: 50, sortable: true, dataIndex: 'monto'}
	]);
	//fin creando datastore y columnmodel para el catalogo la grid
	 
	 grid = new Ext.grid.GridPanel({
	 		width:650,
	 		height:250,
			frame:true,
			title: "<H1 align='center'>Notas de Debito/Credito</H1>",
			style: 'position:absolute;left:10px;top:160px',
			autoScroll:true,
			border:true,
			ds: dsVentana,
    		cm: cmVentana,
			sm: new Ext.grid.CheckboxSelectionModel(),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
//creando store para el combo destino
	var destino = [
	               ['Proveedor','P'],
	               ['Beneficiario','B'],
	               ['Ninguno','']
	               ]; 

	var stdestino = new Ext.data.SimpleStore({
		fields : [ 'etiqueta', 'valor' ],
		data : destino
	});
	//fin creando store para el combo destino 

	//creando objeto combo destino
	var cmbdestino = new Ext.form.ComboBox({
		store : stdestino,
		fieldLabel : 'Destino',
		labelSeparator : '',
		editable : false,
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'tipo_destino',
		width:130,
		typeAhead: true,
		emptyText:'Seleccione',
		triggerAction:'all',
		forceselection:true,
		mode:'local',
		listeners: {
			'select': function(valor){
				if(valor.getValue()=="P") {
					comcampocatproveedor.mostrarVentana();
				}
				else if(valor.getValue()=="B"){
					comcampocatbeneficiario.mostrarVentana();
				}
				else{
					Ext.getCmp('cod_pro').setValue('----------');
				}
					
			}
		}
	});
		
		//Creacion del formulario de agregar detalle pago
		var frmAgregarpago= new Ext.FormPanel({
			width: 700,
			height: 420, 
			style: 'position:absolute;left:5px;top:0px',
			frame: true,
			autoScroll:false,
			items:[{
				xtype:"fieldset", 
				title:'',
				border:true,
				width: 680,
				height: 160,
				cls: 'fondo',
				items:[    		{
    			layout:"column",
    			defaults: {border: false},
    			style: 'position:absolute;left:15px;top:10px',
    			border:false,
    			items:[{
    				layout:"form",
    				border:false,
    				labelWidth:150,
    				items:[{
    					xtype:"datefield",
    					labelSeparator :'',
    					fieldLabel:"Fecha de Emision Desde",
    					name:"fecregdocdes",
    					id: 'fecregdocdes',
    					allowBlank:true,
    					changeCheck: function(){
    						var textvalor = this.getValue();
    						dsVentana.filter('fecope',textvalor,true);
    						if(String(textvalor) !== String(this.startValue)){
    							this.fireEvent('change', this, textvalor, this.startValue);
    						} 
    					}, 
    					initEvents: function(){
    						AgregarKeyPress(this);
    					},
    					value: new Date().format('01/m/Y'),
    					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
    				},cmbdestino,
    				{
				
						xtype: 'textfield',
						fieldLabel: 'Nro Solicitud ',
						labelSeparator :'',
						id: 'numsolicitud',
						disabled:false,
						binding:true,
						hiddenvalue:'',
						allowBlank:true,
						width: 150  

					},{
				
						xtype: 'textfield',
						fieldLabel: 'Concepto ',
						labelSeparator :'',
						id: 'concepto',
						disabled:false,
						binding:true,
						hiddenvalue:'',
						allowBlank:true,
						width: 290  

					}

				]
    			}]
    		},
    		{
    			layout:"column",
    			defaults: {border: false},
    			style: 'position:absolute;left:280px;top:10px',
    			border:false,
    			items:[{
    				layout:"form",
    				border:false,
    				labelWidth:40,
    				items:[{
    					xtype:"datefield",
    					labelSeparator :'',
    					fieldLabel:"Hasta",
    					name:"fecregdochas",
    					id: 'fecregdochas',
    					allowBlank:true,
    					changeCheck: function(){
    						var textvalor = this.getValue();
    						dsVentana.filter('fecregdoc',textvalor,true);
    						if(String(textvalor) !== String(this.startValue)){
    							this.fireEvent('change', this, textvalor, this.startValue);
    						} 
    					}, 
    					initEvents: function(){
    						AgregarKeyPress(this);
    					},
    					value: obtenerFechaActual(),
    					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
    				},    				
					{
						xtype: 'textfield',
						fieldLabel: '',
						labelSeparator :'',
						id: 'codigo',
						disabled:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'----------',
						allowBlank:true,
						width: 110
					}]
    			}]
    		},{
			layout: "column",
			defaults: {border: false},
			style: 'position:absolute;left:430px;top:36px',
			items: [{
					layout: "form",
					border: false,
					labelWidth: 5,
					items: [{
						xtype: 'textfield',
						fieldLabel: '',
						labelSeparator :'',
						id: 'nombre',
						disabled:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'Ninguno',
						allowBlank:true,
						width: 220
					}]
				}]
		},{
			layout: "column",
			defaults: {border: false},
			style: 'position:absolute;left:300px;top:120px',
			items: [{
				layout: "form",
				border: false,
				labelWidth: 160,
				items: [{
						xtype: 'button',
						text: 'Buscar',
						id: 'btbuscar222',
						iconCls: 'menubuscar',
						listeners:{
						'click' : function(){
								Buscar();
				 				} 
					 	    }   
						}]
			}]
		},grid] // AQUI TERMINA la tercera columna
			}]  
		});

//componente catalogo de proveedores
	var reCatProveedor = Ext.data.Record.create([
	    {name: 'cod_pro'}, //campo obligatorio                             
	    {name: 'nompro'},  //campo obligatorio
	    {name: 'dirpro'},  //campo obligatorio
	    {name: 'rifpro'},   //campo obligatorio
	    {name: 'sc_cuenta'}//campo obligatorio
	]);

	var comcampocatproveedor = new com.sigesp.vista.comCatalogoProveedor({
		idComponente:'cxpprouno',
		reCatalogo: reCatProveedor,
		rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_comcatproveedor.php',
		parametros: "ObjSon={'operacion': 'buscarProveedores'",
		soloCatalogo: true,
		arrSetCampo:[{campo:'codigo',valor:'cod_pro'},
		             {campo:'nombre',valor:'nompro'}],
		numFiltroNoVacio: 1
	});

	//componente catalogo de beneficiarios
	var reCatBeneficiario = Ext.data.Record.create([
	    {name: 'ced_bene'}, //campo obligatorio                             
	    {name: 'nombene'},  //campo obligatorio
	    {name: 'apebene'},  //campo obligatorio
	    {name: 'dirbene'},  //campo obligatorio
	    {name: 'rifben'},   //campo obligatorio
	    {name: 'sc_cuenta'}//campo obligatorio
	]);

	var comcampocatbeneficiario = new com.sigesp.vista.comCatalogoBeneficiario({
		idComponente:'cxpbenuno',
		reCatalogo: reCatBeneficiario,
		rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_comcatbeneficiario.php',
		parametros: "ObjSon={'operacion': 'buscarBeneficiarios'",
		soloCatalogo: true,
		arrSetCampo:[{campo:'codigo',valor:'ced_bene'},
		             {campo:'nombre',valor:'nombene'}],
		numFiltroNoVacio: 1
	});

function Buscar()
	{
	if(Ext.getCmp('fecregdocdes').getValue().format('Y-m-d')<=Ext.getCmp('fecregdochas').getValue().format('Y-m-d')){
		obtenerMensaje('procesar','','Buscando Datos');
		//Buscar ordenes de compra
		var JSONObject = {
				'numsol'       : Ext.getCmp('numsolicitud').getValue(),
				'fecsoldes'    : Ext.getCmp('fecregdocdes').getValue(),
				'fecsolhas'    : Ext.getCmp('fecregdochas').getValue(),
				'tipo'         : Ext.getCmp('tipo_destino').getValue(),
				'codigodestino': Ext.getCmp('codigo').getValue(),
				'proben'       : 'asd',
				'tipooperacion': 'buscar_solicitud',
				'concepto'       : Ext.getCmp('concepto').getValue(),
				'catalogo'     : 'NDNC'
		}



		var ObjSon = JSON.stringify(JSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : '../../controlador/cxp/sigesp_ctr_cxp_ncnd.php',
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
							grid.store.removeAll();
						}
						else{
							grid.store.loadData(objCmp);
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

		var ventanaAgregarpago = new Ext.Window({
			title: "<H1 align='center'>Detalles pagos</H1>",
			width:710,
			height:490, 
			modal: true,
			closable:false,
			plain: false,
			frame:true,
			items:[frmAgregarpago],
			buttons: [{
				text:'Aceptar',  
				handler: function(){
				var registro = grid.getSelectionModel().getSelections();

					if(registro.length==1){
						Aceptar_Solicitud(registro[0]);
						grid.destroy();
						ventanaAgregarpago.destroy();
					}
					else{
						alert('Debe Seleccionar solo un registro..!!');
					}
					
				}
			},{
		   		text: 'Salir',
	   			handler:function(){
				ventanaAgregarpago.close();
	   		    }
	   		}]
		});
		ventanaAgregarpago.show();
	function Aceptar_Solicitud(registro)
	{
		Actualizar=true;
		
		if(registro.get('cod_pro')=='----------'){
			Ext.getCmp('cod_pro').setValue(registro.get('ced_bene'));
			Ext.getCmp('tipodestino').setValue('Beneficiaro');
		}
		else
		{
		Ext.getCmp('codigo1').setValue(registro.get('cod_pro'));
		Ext.getCmp('nomdestino').setValue(registro.get('nombre'));
		Ext.getCmp('tipodestino').setValue('Proveedor');
		Ext.getCmp('rif').setValue(registro.get('rif'));
		Ext.getCmp('numsol').setValue(registro.get('numsol'));
		}
		Actualizar=true;
		//buscar_recepciones(registro.get('numsol'));
	}
}
	//FIN DEL FORMULARIO pago//

	