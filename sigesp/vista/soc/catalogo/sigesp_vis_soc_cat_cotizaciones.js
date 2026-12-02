
function CatalogoCotizaciones(codProceso,campo){
		
	//Datos del combo tipo distribucion (bien-servicio)
	var reTipo = [ [ 'BIENES', 'B' ], 
	             [ 'SERVICIOS', 'S' ] ];
	
	var stTipo = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : reTipo
	});
	
	//-------------------------------------------------------------------------------------------------------------------------		 

	function buscarFormula(registro,codigo,tipo){
		obtenerMensaje('procesar','','Buscando Datos');
		 var JSONObject = {
				'operacion' : 'cargar_formula_credito',
				'codigo'    : codigo,
				'tipo'      : tipo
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
				if(datos != ""){
					registro.set('formula',datos[0].formula);
					registro.set('porcar',datos[0].porcar);
				}
		    },
			failure: function ( result, request){ 
			    Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}//fin del success
		 });//fin del ajax reques
	}
	
	//-------------------------------------------------------------------------------------------------------------------------		 

	function buscarBieSerAnaCot(numcot,tipo,codpro,numsolcot){
		var reArt = Ext.data.Record.create([
			{name: 'codart'}, 
			{name: 'denart'},
			{name: 'unidad'},
			{name: 'denunimed'}
			
		]);
		var reSer = Ext.data.Record.create([
			{name: 'codser'}, 
			{name: 'denser'}
		]);
		obtenerMensaje('procesar','','Buscando Datos');
		var JSONObject = {
			'operacion' : 'cargarBienesServicios',
			'numcot'    : numcot,
			'tipcot'    : tipo,
			'codpro'    : codpro
			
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
					if(tipo=='B'){
						if(typeof(gridBienes) == 'object' && gridBienes != null){
							fromAnalisisCotizacion.add(gridBienes);
							gridBienes.show();
							fromAnalisisCotizacion.doLayout();
						}
						for(var j = 0; j < datos.length; j++){
							var bienesInt = new reArt({
								'codart'   :'',
								'denart'   :'',
								'unidad'   :'',
								'denunimed':'',
								'observacion':''
							});
							bienesInt.set('codigo',datos[j].codart);
							bienesInt.set('denominacion',datos[j].denart);
							bienesInt.set('modalidad',datos[j].unidad);
							bienesInt.set('denunimed',datos[j].denunimed);
							bienesInt.set('tipo',tipo);
							bienesInt.set('numsolcot',numsolcot);
							gridBienes.store.insert(0,bienesInt);
						}
					}
					else{
						if(typeof(gridServicios) == 'object' && gridServicios != null){
							fromAnalisisCotizacion.add(gridServicios);
							gridServicios.show();
							fromAnalisisCotizacion.doLayout();
						}
						for(var j = 0; j < datos.length; j++){
							var serviciosInt = new reSer({
								'codser'   :'',
								'denser'   :'',
								'observacion':''
							});
							serviciosInt.set('codigo',datos[j].codser);
							serviciosInt.set('denominacion',datos[j].denser);
							serviciosInt.set('tipo',tipo);
							serviciosInt.set('numsolcot',numsolcot);
							gridServicios.store.insert(0,serviciosInt);
						}
					}
				}
			},
			failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}//fin del success
		});//fin del ajax request
	}
	
	//-------------------------------------------------------------------------------------------------------------------------		 
	 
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
	                                    						
	var colmodelcatProveedor = new Ext.grid.ColumnModel([
		 {header: "<H1 align='center'>Código</H1>", width: 20, sortable: true, dataIndex: 'cod_pro'},
		 {header: "<H1 align='center'>Nombre</H1>", width: 40, sortable: true, dataIndex: 'nompro'},
		 {header: "<H1 align='center'>Dirección</H1>", width: 80, sortable: true, dataIndex: 'dirpro'},
		 {header: "<H1 align='center'>RIF</H1>", width: 30, sortable: true, dataIndex: 'rifpro'}
	]);
	
	//componente campocatalogo para el campo Proveedores
	comcampocatProveedor = new com.sigesp.vista.comCampoCatalogo({
			titvencat: "<H1 align='center'>Cat&#225;logo de Proveedores</H1>",
			anchoformbus: 450,
			altoformbus:180, 
			anchogrid: 450,
			altogrid: 400,
			anchoven: 470,
			altoven: 490,
			anchofieldset: 850,
			datosgridcat: dsProveedor,
			colmodelocat: colmodelcatProveedor, 
			rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_cambioestatus.php',
			parametros: "ObjSon={'operacion': 'buscarProveedores'",
			arrfiltro:[{etiqueta:'Código',id:'cp',valor:'cod_pro',longitud:'10',ancho:120},
					   {etiqueta:'Nombre',id:'np',valor:'nompro',ancho:250},
					   {etiqueta:'Dirección',id:'dp',valor:'dirpro',ancho:250},
					   {etiqueta:'RIF',id:'rp',valor:'rifpro',ancho:120}],
			posicion:'position:absolute;left:10px;top:70px',
			tittxt:'Proveedor',
			idtxt:'codip',
			campovalue:'cod_pro',
			anchoetiquetatext:130, 
			anchotext:150,
			anchocoltext:0.35,
			idlabel:'nomprov',
			labelvalue:'nompro',
			anchocoletiqueta:0.50,
			anchoetiqueta:190, 
			tipbus:'P',
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'---',
			allowblank:true
	});
	//fin componente para el campo Proveedor
	
	//-------------------------------------------------------------------------------------
	
	//Creando el campo de cotizacion
	var reVentana = Ext.data.Record.create([
          {name: 'numsolcot'}, 
          {name: 'numcot'},
          {name: 'cod_pro'},
		  {name: 'feccot'},
          {name: 'poriva'},
          {name: 'monsubtot'},
          {name: 'monimpcot'},
          {name: 'montotcot'},
          {name: 'montotcot'},
          {name: 'obscot'},
          {name: 'tipcot'},
          {name: 'garanacot'},
          {name: 'forpagcom'},
          {name: 'diavalofe'},
          {name: 'diaentcom'},
          {name: 'nompro'},
          {name: 'estasitec'},
          {name: 'estesp'}
	]);
	                                        	
	var dsVentana =  new Ext.data.Store({
           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	});
	                                						
	 var cmVentana = new Ext.grid.ColumnModel([
           new Ext.grid.CheckboxSelectionModel(),
           {header: "<H1 align='center'>Nro. Solicitud</H1>", width: 50, sortable: true, dataIndex: 'numsolcot'},
           {header: "<H1 align='center'>Nro. Cotización</H1>", width: 50, sortable: true, dataIndex: 'numcot'},
           {header: "<H1 align='center'>Proveedor</H1>", width: 50, sortable: true, dataIndex: 'nompro'},
           {header: "<H1 align='center'>Fecha</H1>", width: 30, sortable: true, dataIndex: 'feccot'},
           {header: "<H1 align='center'>I.V.A</H1>", width: 30, sortable: true, dataIndex: 'poriva'},
		   {header: "<H1 align='center'>Monto Total</H1>", width: 40, sortable: true, dataIndex: 'montotcot'}
	]);
	//fin creando datastore y columnmodel para el catalogo de cotizacion
	 
	 gridVentanaCatalogoCotizacion = new Ext.grid.GridPanel({
	 		width:550,
	 		height:230,
			frame:true,
			style: 'position:absolute;left:0px;top:190px',
			autoScroll:true,
			border:true,
			ds: dsVentana,
    		cm: cmVentana,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:campo}),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
	 
	//-------------------------------------------------------------------------------------------------------------------------		 

	//Creacion del formulario del catalogo de cotizacion
	 
	var formVentanaCatalogoCotizacion = new Ext.FormPanel({
		width: 600,
		height: 450,
		style: 'position:absolute;left:5px;top:10px',
		frame: true,
		autoScroll:false,
		items: [{
			xtype:"fieldset", 
			title:'Datos de la Cotización',
			style: 'position:absolute;left:15px;top:10px',
			border:true,
			cls: 'fondo',
			width: 550,
			height: 180,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 135,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Nro. Solicitud Cotización',
						name: 'nro_solicitud',
						id: 'numesolcot',									
						width: 150,
						changeCheck: function(){
							var textvalor = this.getValue();
							dsVentana.filter('numsolcot',textvalor,true);
							if(String(textvalor) !== String(this.startValue)){
								this.fireEvent('change', this, textvalor, this.startValue);
							} 
						}, 
						initEvents: function(){
							AgregarKeyPress(this);
						},
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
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
					labelWidth: 135,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Nro. Cotización',
						name: 'nro_cotizacion',
						id: 'numecot',									
						width: 150,
						changeCheck: function(){
							var textvalor = this.getValue();
							dsVentana.filter('numcot',textvalor,true);
							if(String(textvalor) !== String(this.startValue)){
								this.fireEvent('change', this, textvalor, this.startValue);
							} 
						}, 
						initEvents: function(){
							AgregarKeyPress(this);
						},
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},comcampocatProveedor.fieldsetCatalogo,
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:110px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 135,
					items: [{
						xtype: 'combo',
						fieldLabel: 'Tipo',
						labelSeparator :'',
						id: 'tipbieser',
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
							dsVentana.filter('tipbieser',textvalor,true);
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
				style: 'position:absolute;left:340px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype:"datefield",
						labelSeparator :'',
						fieldLabel:"Desde",
						id: 'feccotdesde',
						readOnly: true,
						vtype: 'daterange',
						value: new Date().format('01/m/Y'),
						allowBlank:true,
						changeCheck: function(){
							var textvalor = this.getValue();
							dsVentana.filter('feccot',textvalor,true);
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
				style: 'position:absolute;left:340px;top:50px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype:"datefield",
						fieldLabel:"Hasta",
						labelSeparator :'',
						id: 'feccothasta',
						vtype: 'daterange',
						readOnly: true,
						allowBlank:true,
						value: new Date().format('d/m/Y'),
						changeCheck: function(){
							var textvalor = this.getValue();
							dsVentana.filter('feccot',textvalor,true);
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
			},gridVentanaCatalogoCotizacion,
			{
		   		layout:"column",
		   		defaults: {border: false},
		   		style: 'position:absolute;left:450px;top:145px',
		   		border:false,
		   		items:[{
		   			layout:"form",
		   			border:false,
		   			items:[{
		   				xtype: 'button',
		   				labelSeparator :'',
		   				fieldLabel: '',
		   				id: 'btbuscar',
		   				text: 'Buscar',
		   				width: 300,
		   				height: 300,
		   				iconCls: 'menubuscar',
		   				handler: function(){
		   			
		   				if((Ext.getCmp('feccotdesde').getValue()) > (Ext.getCmp('feccothasta').getValue())){
		   					valido = false;
		   					Ext.MessageBox.show({
			 					title:'Advertencia',
			 					msg:'El rango de fechas no es valido!!!',
			 					buttons: Ext.Msg.OK,
			 					icon: Ext.MessageBox.WARNING
			 				});
		   				}
		   				else{
		   					obtenerMensaje('procesar','','Buscando Datos');
		   					
		   					//Buscar cotizaciones
			   				var JSONObject = {
			   					'operacion'   : 'buscar_cotizaciones',
			   					'numsolcot'   : Ext.getCmp('numesolcot').getValue(),
			   					'numcot'      : Ext.getCmp('numecot').getValue(),
			   					'codpro'      : Ext.getCmp('codip').getValue(),
			   					'tipbieser'   : Ext.getCmp('tipbieser').getValue(),
			   					'fecdes'      : Ext.getCmp('feccotdesde').getValue().format('d/m/Y'),
			   					'fechas'      : Ext.getCmp('feccothasta').getValue().format('d/m/Y')
			   				}
						
			   				var ObjSon = JSON.stringify(JSONObject);
			   				var parametros = 'ObjSon='+ObjSon; 
			   				Ext.Ajax.request({
			   					url : '../../controlador/soc/sigesp_ctr_soc_registro_cotizacion.php',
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
			   									gridVentanaCatalogoCotizacion.store.loadData(objSolcot);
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
		   			}
		   			}]
		   		}]
			}]  
		}]   
	});
	
	//fin del formulario 

	//-------------------------------------------------------------------------------------------------------------------------		 

	var ventanaCotizacion = new Ext.Window({
		title: "<H1 align='center'>Cat&#225;logo de Cotizaciones</H1>",
		width:600,
		height:520,
		modal: true,
		closable:false,
		plain: false,
		frame:true,
		items:[formVentanaCatalogoCotizacion],
		buttons: [{
			text:'Aceptar',  
				handler: function(){
					if(codProceso=='RC'){
						limpiarFormulario(fromRegistroCotizacion);
						limpiarFormulario(fromTotales);
						fromTotales.hide();
						gridBienes.store.removeAll();
						gridBienes.hide();
						gridServicios.store.removeAll();
						gridServicios.hide();
						var registro = gridVentanaCatalogoCotizacion.getSelectionModel().getSelected();
						setDataFrom(fromRegistroCotizacion,registro);
						//estatus de la cotizacion
						if(registro.get('estcot')=='1'){
							Ext.getCmp('estcotlabel').setValue('PROCESADA');
						}
						if(registro.get('estcot')=='0'){
							Ext.getCmp('estcotlabel').setValue('REGISTRADA');
						}
						if(registro.get('estcot')=='2'){
							Ext.getCmp('estcotlabel').setValue('ANULADA');
						}
						Actualizar = true;
						Ext.getCmp('nompro').setText(registro.get('nompro'));
						Ext.getCmp('monsubtot').setValue(registro.get('monsubtot'));
						Ext.getCmp('monimpcot').setValue(registro.get('monimpcot'));
						Ext.getCmp('montotcot').setValue(registro.get('montotcot'));
						var reArt = Ext.data.Record.create([
    						{name: 'codart'}, 
    						{name: 'denart'},
    						{name: 'canart'},
    						{name: 'preuniart'},
    						{name: 'moniva'},
    						{name: 'monsubart'},
    						{name: 'montotart'},
    						{name: 'nivcalart'}
    						
    					]);
    					var reSer = Ext.data.Record.create([
    						{name: 'codser'}, 
    						{name: 'denser'},
    						{name: 'canser'},
    						{name: 'monuniser'},
    						{name: 'moniva'},
    						{name: 'monsubser'},
    						{name: 'montotser'},
    						{name: 'nivcalser'}
    					]);
						obtenerMensaje('procesar','','Buscando Datos');
						var JSONObject = {
							'operacion' : 'cargarBienesServicios',
							'numcot'    : registro.get('numcot'),
							'tipcot'    : registro.get('tipcot'),
							'codpro'    : registro.get('cod_pro')
							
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
							  		if (objDatos != ""){
  	    								if(registro.get('tipcot')=='B'){
  	    									fromRegistroCotizacion.add(gridBienes);
  	    									fromRegistroCotizacion.add(fromTotales);
  	    									gridBienes.show();
  	    									fromTotales.show();
  	    									fromRegistroCotizacion.doLayout();
  	    									for(var j = 0; j < datos.length; j++){
  	    										var bienesInt = new reArt({
	      	    									'codart'     :datos[j].codart,
	      	    									'denart'     :datos[j].denart,
	      	    									'canart'     :datos[j].canart,
	      	    									'unidad'     :datos[j].unidad,
	      	    									'preuniart'  :datos[j].preuniart,
	      	    									'moniva'     :datos[j].moniva,
	      	    									'monsubart'  :datos[j].monsubart,
	      	    									'montotart'  :datos[j].montotart,
	      	    									'nivcalart'  :datos[j].nivcalart,
  	    										});
		      	    							buscarFormula(bienesInt,datos[j].codart,'B');
		      	    							gridBienes.store.insert(0,bienesInt);
  	    									}
  	    								}
  	    								else{
  	    									fromRegistroCotizacion.add(gridServicios);
  	    									fromRegistroCotizacion.add(fromTotales);
  	    									fromTotales.show();
  	    									gridServicios.show();
  	    									fromRegistroCotizacion.doLayout();
      	    								for(var j = 0; j < datos.length; j++){
	      	    								var serviciosInt = new reSer({
	      	    									'codser'   :datos[j].codser,
	      	    									'denser'   :datos[j].denser,
	      	    									'canser'   :datos[j].canser,
	      	    									'monuniser':datos[j].monuniser,
	      	    									'moniva'   :datos[j].moniva,
	      	    									'monsubser':datos[j].monsubser,
	      	    									'montotser':datos[j].montotser,
	      	    									'nivcalser':datos[j].nivcalser
	      	    								});
		      	    							buscarFormula(serviciosInt,datos[j].codser,'S');
		      	    							gridServicios.store.insert(0,serviciosInt);
	      	    							}
  	    								}
  	    							}
						  	  	},
	      	    				failure: function ( result, request){ 
      	    						Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
						  	  	}//fin del success
							});//fin del ajax request
					}
					else if(codProceso=='AC'){
							var arrRegistro = gridVentanaCatalogoCotizacion.getSelectionModel().getSelections();
							var reMovCot = Ext.data.Record.create([
	      						{name: 'numsolcot'}, 
	      						{name: 'numcot'},
	      						{name: 'tipcot'},
	      						{name: 'cod_pro'},
	      						{name: 'feccot'},
	      						{name: 'poriva'},
	      						{name: 'monsubtot'},
	      						{name: 'monimpcot'},
	      						{name: 'montotcot'},
	      						{name: 'nompro'},
	      						{name: 'obscot'},
	      			            {name: 'forpagcom'},
	      			            {name: 'diaentcom'},
	      			            {name: 'tipcot'}
	      					]);
	      		        	
	      					for(var int = 0; int < arrRegistro.length; int++) {
	      	    				var cotizacion = arrRegistro[int];
	      	    				Ext.getCmp('tipsolcot').setValue(cotizacion.get('tipcot'));
	      	    				Ext.getCmp('numsolcot').setValue(cotizacion.get('numsolcot'));
	      	    				var cotizacionInt = new reMovCot({
      								'numsolcot':cotizacion.get('numsolcot'),
      								'numcot'   :cotizacion.get('numcot'),
      								'feccot'   :cotizacion.get('feccot'),
      								'poriva'   :cotizacion.get('poriva'),
      								'montotcot':cotizacion.get('montotcot'),
      								'cod_pro'  :cotizacion.get('cod_pro'),
      								'nompro'   :cotizacion.get('nompro'),
      								'tipcot'   :cotizacion.get('tipcot'),
      								'obscot'   :cotizacion.get('obscot'),
      								'forpagcom':cotizacion.get('forpagcom'),
      								'diaentcom':cotizacion.get('diaentcom'),
      								'monsubtot':cotizacion.get('monsubtot'),
      								'monimpcot':cotizacion.get('monimpcot')
      							});
      							if(gridCotizacion.getStore().getCount()==0){
      								buscarBieSerAnaCot(cotizacion.get('numcot'),cotizacion.get('tipcot'),cotizacion.get('cod_pro'),cotizacion.get('numsolcot'));
      								gridCotizacion.store.insert(0,cotizacionInt);
      							}
	      	    				else{
	      	    					if(validarExistenciaRegistroGrid(cotizacion,gridCotizacion,'numcot','numcot',true)){
	      	    						if(validarExistenciaRegistroGrid(cotizacion,gridCotizacion,'numsolcot','numsolcot',false)){
	      	    							Ext.Msg.show({
	      	    	    						title:'Mensaje',
	      	    	    						msg: 'Por favor seleccione cotizaciones que pertenezcan a la misma solicitud!!!',
	      	    	    						buttons: Ext.Msg.OK,
	      	    	    						icon: Ext.MessageBox.INFO
	      	    	    					});
	      	    						}
	      	    						else{
			      							gridCotizacion.store.insert(0,cotizacionInt);
	      	    						}
	      	    					}
	      	    				}
	      	    			}
						}
					gridVentanaCatalogoCotizacion.destroy();
					ventanaCotizacion.destroy();
				}
			},
			{
			text: 'Salir',
				handler:function(){
					limpiarFormulario(formVentanaCatalogoCotizacion);
					ventanaCotizacion.close();
				}
	 		}
		]
	});
	
	ventanaCotizacion.show();
}	

