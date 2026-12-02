/**
 * 
 */
var fromRegistroOrdenCompra = null; //varibale para almacenar la instacia de objeto de formulario 
var fromTotales =  null;
barraherramienta = true;
var gridAnalisisCotizacion = null;
var gridBienes = null;
var gridServicios = null;
var gridCreditos = null;
var gridCuentas = null;
var botCreAsi = null;
var gridCuentasCreditos = null;
var Actualizar = null; 
var CmbPar = null;
var CmbMun = null;
var CmbEst = null;
var dsParroquia = null;
var dsMunicipio = null;
var dsEstado = null;
var dsMoneda = null;

Ext.onReady(function(){ 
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
		Ext.getCmp('numordcom').setDisabled(valor);
	}
    
    //------------------------------------------------------------------------------------------------------

	//Funcion que impia las grid al momento de cambiar de tipo de solictud
	function LimpiarGrid(){
		gridCuentasCreditos.store.removeAll();
		gridCuentas.store.removeAll();
		gridBienes.store.removeAll();
		gridServicios.store.removeAll();
		gridCreditos.store.removeAll();
		gridBienes.hide();
		gridServicios.hide();
		gridCreditos.hide();
		gridCuentasCreditos.hide();
		gridCuentas.hide();
		limpiarFormulario(fromTotales);
		fromTotales.hide();
		botCreAsi.hide();
	}
    
    //--------------------------------------------------------------------------------
    
    //Boton crear asiento
	botCreAsi = new Ext.Button({
		id: 'botcreasi',
		style:'position:absolute;left:15px;top:1060px',
	    text: "<H1 align='center'>Crear Asiento</H1>",
		listeners:{
			'click' : function(){
				var aux = formatoNumericoMostrar(0,2,'.',',','','','-','');
				if(Ext.getCmp('estapro').getValue()==1){
					Ext.Msg.show({
						title:'Mensaje',
						msg: 'La orden de compra ha sido aprobada, no puede ser modificada!!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
				    });
				}
				else{
					if(Ext.getCmp('estcondat').getValue()=='B'){ //Si el tipo es Bienes
						arrBieSer = gridBienes.getStore();
						var valido = true;
						if (arrBieSer.getCount() == 0){ //Si esta vacia la grid da un mensaje de error
							Ext.Msg.show({
								title:'Mensaje',
								msg: 'Debe tener al menos un Bien y/o Material cargado!!!',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.INFO
						    });
						}
						else if(arrBieSer.getCount()>0){ //sino
							    //recorro la grid
								for(var i=0;i<arrBieSer.getCount();i++){
									var bien = arrBieSer.getAt(i);
									//si la cantidad o el precio de algun articulo es igual a cero da un mensaje de error
									if(bien.get('monsubart')==aux){ 
										Ext.Msg.show({
											title:'Mensaje',
											msg: 'El Precio y la Cantidad del Articulo '+bien.get('codart')+', deben ser mayor a cero',
											buttons: Ext.Msg.OK,
											icon: Ext.MessageBox.INFO
										});
										valido = false;
									}
									else if(bien.get('monsubart')==undefined){ 
										Ext.Msg.show({
											title:'Mensaje',
											msg: 'Debe completar los campos Precio y Cantidad del Artículo '+bien.get('codart'),
											buttons: Ext.Msg.OK,
											icon: Ext.MessageBox.INFO
										});
										valido = false;
									}
								}
								if(valido){ //si es valido es porque ya no hay errores para crear el asiento
									var reMovCuentas = Ext.data.Record.create([
	                   					{name: 'estructura'}, 
	                   					{name: 'spg_cuenta'},
	                   					{name: 'monto'},
	                   					{name: 'codfuefin'},
	                   					{name: 'codestpro1'},
	      						        {name: 'codestpro2'},
	      						        {name: 'codestpro3'},
	      						        {name: 'codestpro4'},
	      						        {name: 'codestpro5'},
	      						        {name: 'estcla'}
	                   				]);
									var reMovCreditos = Ext.data.Record.create([
	                   					{name: 'estructura'}, 
	                   					{name: 'spg_cuenta'},
	                   					{name: 'monto'},
	                   					{name: 'credito'},
	                   					{name: 'codestpro1'},
	      						        {name: 'codestpro2'},
	      						        {name: 'codestpro3'},
	      						        {name: 'codestpro4'},
	      						        {name: 'codestpro5'},
	      						        {name: 'estcla'},
	      						        {name: 'formula'},
	      						        {name: 'numsol'}
	                   				]);
									var inserto = true;
									gridCuentasCreditos.store.removeAll();
									gridCuentas.store.removeAll();
								    //Recorro la grid de Bienes
									arrBieSer.each(function (reBienes){
						    			var cuenta = reBienes.get('cuenta');
						    			var estructura = reBienes.get('estructura');
						    			var monto = reBienes.get('monsubart');
						    			monto = parseFloat(ue_formato_operaciones(monto));
						    			var cuentaInt = new reMovCuentas({
					    					'estructura':'',
					    					'spg_cuenta':'',
					    					'monto'     :'0,00',
					    					'codfuefin' :'',
					    					'codestpro1':'',
		    								'codestpro2':'',
		    								'codestpro3':'',
		    								'codestpro4':'',
		    								'codestpro5':'',
		    								'estcla'    :''
					    				});
						    			cuentaInt.set('spg_cuenta',cuenta);
						    			cuentaInt.set('monto',formatoNumericoMostrar(monto,2,'.',',','','','-',''));
						    			cuentaInt.set('estructura',estructura);
						    			cuentaInt.set('codfuefin',reBienes.get('codfuefin'));
						    			cuentaInt.set('codestpro1',reBienes.get('codestpro1'));
						    			cuentaInt.set('codestpro2',reBienes.get('codestpro2'));
						    			cuentaInt.set('codestpro3',reBienes.get('codestpro3'));
						    			cuentaInt.set('codestpro4',reBienes.get('codestpro4'));
						    			cuentaInt.set('codestpro5',reBienes.get('codestpro5'));
						    			cuentaInt.set('estcla',reBienes.get('estcla'));
						    			if(inserto){ //inserto la primera vez
								    		gridCuentas.store.insert(0,cuentaInt);
								    		inserto = false;
								    	}
						    			else{ //mas de una vez
						    				var valido = true;
						    				gridCuentas.store.each(function (registro){
						    					//si iguales estas opciones agrupa y acumula los subtotales
						    					if(registro.get('spg_cuenta')==cuenta && registro.get('estructura')==estructura){
							    					var montouno = registro.get('monto');
							    					montouno = parseFloat(ue_formato_operaciones(montouno));
							    					registro.set('monto',formatoNumericoMostrar(montouno+monto,2,'.',',','','','-',''));
							    					valido = false;
							    			    }
						    				})
						    				if(valido){ //si es valido quiere decir que no entro a la comparacion del if y debe insertar
						    					gridCuentas.store.insert(0,cuentaInt);
						    				}
						    			}
									})
									inserto = true;
									//Recorro la grid de Creditos
						    		gridCreditos.store.each(function (registrogrid){
						    			var cuentacre = registrogrid.get('spg_cuenta');
						    			var estructura = registrogrid.get('estructura');
						    			var credito = registrogrid.get('codcar');
						    			var codfuefin  = registrogrid.get('codfuefin');
						    			var montocre = registrogrid.get('moncar');
						    			var formula = registrogrid.get('formula');
						    			montocre = parseFloat(ue_formato_operaciones(montocre));
								    	var cuecreInt = new reMovCreditos({
							    			'estructura':'',
							    			'spg_cuenta':'',
							    			'credito'   :'',
							    			'monto'     :'0,00',
							    			'codestpro1':'',
		    								'codestpro2':'',
		    								'codestpro3':'',
		    								'codestpro4':'',
		    								'codestpro5':'',
		    								'estcla'    :'',
		    								'formula'   :'',
		    								'numsol'    :''
							    		});
								    	cuecreInt.set('spg_cuenta',cuentacre);
								    	cuecreInt.set('monto', formatoNumericoMostrar(montocre,2,'.',',','','','-',''));
								    	cuecreInt.set('codcar', credito);
								    	cuecreInt.set('estructura', estructura);
								    	cuecreInt.set('codfuefin',codfuefin);
								    	cuecreInt.set('formula',formula);
								    	cuecreInt.set('codestpro1',registrogrid.get('codestpro1'));
								    	cuecreInt.set('codestpro2',registrogrid.get('codestpro2'));
								    	cuecreInt.set('codestpro3',registrogrid.get('codestpro3'));
								    	cuecreInt.set('codestpro4',registrogrid.get('codestpro4'));
								    	cuecreInt.set('codestpro5',registrogrid.get('codestpro5'));
								    	cuecreInt.set('estcla',registrogrid.get('estcla'));
								    	cuecreInt.set('numsol',registrogrid.get('numsol'));
								    	if(inserto){ //inserto la primera vez
								    		gridCuentasCreditos.store.insert(0,cuecreInt);
								    		inserto = false;
								    	}
					    				else{ //mas de una vez
					    					var valido = true;
					    					gridCuentasCreditos.store.each(function (regCuen){
						    					//si son iguales estas opciones agrupa y acumula los montos de los cargos
										    	if(regCuen.get('spg_cuenta')==cuentacre && regCuen.get('codcar')==credito && regCuen.get('estructura')==estructura){// 
										    		var montouno = regCuen.get('monto');
										    		montouno = parseFloat(ue_formato_operaciones(montouno));
										        	regCuen.set('monto',formatoNumericoMostrar(montouno+montocre,2,'.',',','','','-',''));
										        	valido = false;
										    	}
							    			})
							    			if(valido){ //si es valido quiere decir que no entro a la comparacion del if y debe insertar
							    				gridCuentasCreditos.store.insert(0,cuecreInt);
							    			}
					    				}
						    		}) 
									fromRegistroOrdenCompra.add(gridCuentas);
									fromRegistroOrdenCompra.add(gridCuentasCreditos);
									fromRegistroOrdenCompra.add(fromTotales);
									gridCuentas.show();
									gridCuentasCreditos.show();
									fromTotales.show();
									fromRegistroOrdenCompra.doLayout();	
								}
							}
	                    }
						else if(Ext.getCmp('estcondat').getValue()=='S'){ //Si el tipo es servicio
							arrBieSer = gridServicios.getStore();
							var valido = true;
					    	if(arrBieSer.getCount() == 0){ //Si esta vacia la grid da un mensaje de error
						    	 Ext.Msg.show({
						    		 title:'Mensaje',
						    		 msg: 'Debe Tener al menos un Servicio cargado en la Grid de Detalle!!!',
						    		 buttons: Ext.Msg.OK,
						    		 icon: Ext.MessageBox.INFO
							     }); 
						     }
						     else{ //sino
						    	 for(var i=0;i<arrBieSer.getCount();i++){ //recorro la grid
										var ser = arrBieSer.getAt(i);
										//si la cantidad o el precio de algun servicio es igual a cero da un mensaje de error
										if(ser.get('monsubser')==aux){ 
											Ext.Msg.show({
												title:'Mensaje',
												msg: 'El Precio y La Cantidad del Servicio '+ser.get('codser')+', deben ser mayor a cero',
												buttons: Ext.Msg.OK,
												icon: Ext.MessageBox.INFO
											});
											valido = false;
										}
										else if(ser.get('monsubser')==undefined){ 
											Ext.Msg.show({
												title:'Mensaje',
												msg: 'Debe completar los campos Precio y Cantidad del Servicio '+ser.get('codser'),
												buttons: Ext.Msg.OK,
												icon: Ext.MessageBox.INFO
											});
											valido = false;
										}
									}
						    	 if(valido){ //si es valido es porque ya no hay errores para crear el asiento
									 var reMovCuentas = Ext.data.Record.create([
	                   					{name: 'estructura'}, 
	                   					{name: 'spg_cuenta'},
	                   					{name: 'monto'},
	                   					{name: 'codfuefin'},
	                   					{name: 'codestpro1'},
	      						        {name: 'codestpro2'},
	      						        {name: 'codestpro3'},
	      						        {name: 'codestpro4'},
	      						        {name: 'codestpro5'},
	      						        {name: 'estcla'}
	                   				 ]);
									 var reMovCreditos = Ext.data.Record.create([
	                   					{name: 'estructura'}, 
	                   					{name: 'spg_cuenta'},
	                   					{name: 'monto'},
	                   					{name: 'credito'},
	                   					{name: 'codestpro1'},
	      						        {name: 'codestpro2'},
	      						        {name: 'codestpro3'},
	      						        {name: 'codestpro4'},
	      						        {name: 'codestpro5'},
	      						        {name: 'estcla'},
	      						        {name: 'formula'},
	      						        {name: 'numsol'}
	                   				 ]);
									 var inserto = true;
									 gridCuentasCreditos.store.removeAll();
									 gridCuentas.store.removeAll();
									 //Recorro la grid de servicio
									 arrBieSer.each(function (reServicios){
							    		var cuenta = reServicios.get('cuenta');
							    		var estructura = reServicios.get('estructura');
							    		var monto = reServicios.get('monsubser');
							    		monto = parseFloat(ue_formato_operaciones(monto));
					    				var cuentaInt = new reMovCuentas({
					    					'spg_cuenta':'',
					    					'estructura':'',
					    					'monto'     :'0,00',
					    					'codfuefin' :'',
					    					'codestpro1':'',
		    								'codestpro2':'',
		    								'codestpro3':'',
		    								'codestpro4':'',
		    								'codestpro5':'',
		    								'estcla'    :''
					    				});
							    		cuentaInt.set('spg_cuenta',cuenta);
							    		cuentaInt.set('monto',formatoNumericoMostrar(monto,2,'.',',','','','-',''));
							    		cuentaInt.set('estructura',estructura);
							    		cuentaInt.set('codfuefin',reServicios.get('codfuefin'));
						    			cuentaInt.set('codestpro1',reServicios.get('codestpro1'));
						    			cuentaInt.set('codestpro2',reServicios.get('codestpro2'));
						    			cuentaInt.set('codestpro3',reServicios.get('codestpro3'));
						    			cuentaInt.set('codestpro4',reServicios.get('codestpro4'));
						    			cuentaInt.set('codestpro5',reServicios.get('codestpro5'));
						    			cuentaInt.set('estcla',reServicios.get('estcla'));
							    		if(inserto){ //inserto la primera vez
						    				 gridCuentas.store.insert(0,cuentaInt);
						    				 inserto = false;
						    			}
						    			else{ //mas de una vez
						    				var entro = true;
						    				gridCuentas.store.each(function(registro){
						    					//si son iguales estas opciones agrupa y acumula los subtotales
						    					if(registro.get('spg_cuenta')==cuenta && registro.get('estructura')==estructura){
							    					var montouno = registro.get('monto');
							    					montouno = parseFloat(ue_formato_operaciones(montouno));
							    					registro.set('monto',formatoNumericoMostrar(montouno+monto,2,'.',',','','','-',''));
							    					entro = false;
							    				}
						    				})
						    				if(entro){ //si es valido quiere decir que no entro a la comparacion del if y debe insertar
						    					gridCuentas.store.insert(0,cuentaInt);
						    				}
						    			}
									 })
									 inserto = true;
									 //Recorro la grid de Creditos
							    	 gridCreditos.store.each(function (registrogrid){
				    					 var cuentacre = registrogrid.get('spg_cuenta');
				    				 	 var credito = registrogrid.get('codcar');
				    					 var estructura = registrogrid.get('estructura');
				    					 var codfuefin  = registrogrid.get('codfuefin');
				    					 var montocre = registrogrid.get('moncar');
				    				 	 montocre = parseFloat(ue_formato_operaciones(montocre));
						    			 var cuecreInt = new reMovCreditos({
					    				 	 'estructura':'',
					    				 	 'spg_cuenta':'',
					    					 'credito'   :'',
					    					 'monto'     :'0,00',
					    					 'codestpro1' :'',
	  	    								 'codestpro2' :'',
	  	    								 'codestpro3' :'',
	  	    								 'codestpro4' :'',
	  	    								 'codestpro5' :'',
	  	    								 'estcla'     :'',
	  	    								 'formula'    :'',
	  	    								 'codfuefin'  :'',
	  	    								 'numsol'     :''
					    				 });
						    			 cuecreInt.set('spg_cuenta',cuentacre);
						    			 cuecreInt.set('monto', formatoNumericoMostrar(montocre,2,'.',',','','','-',''));
						    			 cuecreInt.set('codcar', credito);
						    			 cuecreInt.set('estructura', estructura);
						    			 cuecreInt.set('codfuefin', codfuefin);
						    			 cuecreInt.set('formula',registrogrid.get('formula'));
						    			 cuecreInt.set('codestpro1',registrogrid.get('codestpro1'));
									     cuecreInt.set('codestpro2',registrogrid.get('codestpro2'));
									     cuecreInt.set('codestpro3',registrogrid.get('codestpro3'));
									     cuecreInt.set('codestpro4',registrogrid.get('codestpro4'));
									     cuecreInt.set('codestpro5',registrogrid.get('codestpro5'));
									     cuecreInt.set('estcla',registrogrid.get('estcla'));
									     cuecreInt.set('codfuefin',codfuefin);
									     cuecreInt.set('numsol',registrogrid.get('numsol'));
						    			 if(inserto){ //inserto la primera vez
						    				 gridCuentasCreditos.store.insert(0,cuecreInt);
						    				 inserto = false;
						    			 }
						    			 else{ //mas de una vez
						    				 var entro= true;
						    				 gridCuentasCreditos.store.each(function (regCuen){
						    					//si son iguales estas opciones agrupo y acumulo los montos de los cargos
							    				 if(regCuen.get('spg_cuenta')==cuentacre && regCuen.get('codcar')==credito && regCuen.get('estructura')==estructura){ 
							    					 var montouno = regCuen.get('monto');
							    					 montouno = parseFloat(ue_formato_operaciones(montouno));
							    					 regCuen.set('monto',formatoNumericoMostrar(montouno+montocre,2,'.',',','','','-',''));
							    					 entro = false;
							    				 }
						    				 })
						    				 if(entro){ //si es valido quiere decir que no entro a la comparacion del if y debe insertar
						    					 gridCuentasCreditos.store.insert(0,cuecreInt);
						    				 }
						    			 }
						    		  })
							    	  fromRegistroOrdenCompra.add(gridCuentas);
							    	  fromRegistroOrdenCompra.add(gridCuentasCreditos);
									  fromRegistroOrdenCompra.add(fromTotales);
									  gridCuentas.show();
									  gridCuentasCreditos.show();
									  fromTotales.show();
									  fromRegistroOrdenCompra.doLayout(); 
						    	  }
						      }  
	                     }
					AcumularTotales();
				}
       		}
       }
	});
    
    //--------------------------------------------------------------------------------
	
    //Creando el campo de creditos
	var reCreditos = Ext.data.Record.create([
	      {name: 'codigo'},
          {name: 'codcar'}, 
          {name: 'dencar'},
          {name: 'basimp'},
		  {name: 'moncar'},
		  {name: 'totcar'},
		  {name: 'spg_cuenta'},
		  {name: 'formula'},
		  {name: 'existecuenta'},
		  {name: 'estructura'},
		  {name: 'codfuefin'},
		  {name: 'codestpro1'},
	      {name: 'codestpro2'},
	      {name: 'codestpro3'},
	      {name: 'codestpro4'},
	      {name: 'codestpro5'},
	      {name: 'estcla'},
	      {name: 'numsol'}
	]);
                                        	
	var dsCreditos =  new Ext.data.Store({
           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reCreditos)
	});
                                										
	var cmCreditos = new Ext.grid.ColumnModel([
        new Ext.grid.CheckboxSelectionModel(),
		{header: "<H1 align='center'>Bien o Material</H1>", width: 60, sortable: true, dataIndex: 'codigo', align: 'center'},
        {header: "<H1 align='center'>Código</H1>", width: 50, sortable: true, dataIndex: 'codcar', align: 'center',},
        {header: "<H1 align='center'>Denominación</H1>", width: 50, sortable: true, dataIndex: 'dencar'},
		{header: "<H1 align='center'>Base Imponible</H1>", width: 50, sortable: true, dataIndex: 'basimp', align: 'right'},
        {header: "<H1 align='center'>Monto Otros Créditos</H1>", width: 50, sortable: true, dataIndex: 'moncar', align: 'right'},
   		{header: "<H1 align='center'>Sub-Total</H1>", width: 30, sortable: true, dataIndex: 'totcar', align: 'right'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de creditos
	
	//Creando grid para los detalles de creditos
	gridCreditos = new Ext.grid.GridPanel({
	 		width:880,
	 		height:200,
			frame:true,
			title:"<H1 align='center'>Otros Créditos</H1>",
			style: 'position:absolute;left:15px;top:850px',
			autoScroll:true,
     		border:true,
     		ds: dsCreditos,
       		cm: cmCreditos,
       		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true},
      		tbar:[{
    	         text:'Agregar Cuenta Presupuestaria',
    	         tooltip:'Agregar cuenta presupuestaria',
    	         iconCls:'agregar',
    	         id:'btagrecuen',
    	         handler: function(){
    	    	 	arregloCre = gridCreditos.getSelectionModel().getSelections();
    	        	if(arregloCre.length>0){
    	        		if(arregloCre.length==1){
    	        			var i = arregloCre.length-1;
    	        			if(arregloCre[i].get('existecuenta')=='0'){
      							Ext.Msg.show({
      								title:'Mensaje',
      								msg: 'No puede realizar la Modificación Presuestaria  ya que la cuenta de Gasto no esta asociada en la Unidad Ejecutora seleccionada.',
      								buttons: Ext.Msg.OK,
      								icon: Ext.MessageBox.INFO
      							});								        				
      						}
    	        			else{
    	        				if(Ext.getCmp('estapro').getValue()=='0'){
    		        				mostrarcatcuepre('Cargo',arregloCre[0].get('codcar'),arregloCre[0].get('dencar'),arregloCre[0].get('estructura'),arregloCre[0].get('spg_cuenta'),arregloCre[0],'');
    		        			}
    	        				else{
    		        				Ext.Msg.show({
    									title:'Mensaje',
    									msg: 'La orden de compra esta aprobada, no puede ser modificada!!!',
    									buttons: Ext.Msg.OK,
    									icon: Ext.MessageBox.INFO
    								});
    		        			}
    	        			}
    	        		}
    	        		else{
    	        			Ext.Msg.show({
    							title:'Mensaje',
    							msg: 'Debe seleccionar solo un Cargo para modificar la cuenta!!!',
    							buttons: Ext.Msg.OK,
    							icon: Ext.MessageBox.INFO
    						});
    	        		}
    	        	}
    	        	else{
    	        		Ext.Msg.show({
    						title:'Mensaje',
    						msg: 'Debe seleccionar un Cargo para poder agregar la cuenta!!!',
    						buttons: Ext.Msg.OK,
    						icon: Ext.MessageBox.INFO
    					});
    	        	}
    			}
    	     }]
	});
    
    //--------------------------------------------------------------------------------
    
	//Creando el campo de bienes
	var reBienes = Ext.data.Record.create([
          {name: 'codart'}, 
          {name: 'denart'},
          {name: 'canart'},
	  	  {name: 'preuniart'},
	  	  {name: 'monsubart'},
	      {name: 'monimp'},
	  	  {name: 'montotart'},
	  	  {name: 'coduniadm'},
	  	  {name: 'codestpro1'},
		  {name: 'codestpro2'},
		  {name: 'codestpro3'},
		  {name: 'codestpro4'},
		  {name: 'codestpro5'},
		  {name: 'estcla'},
		  {name: 'codfuefin'},
	  	  {name: 'estructura'},
	  	  {name: 'unidad'},
	  	  {name: 'cuenta'},
	  	  {name: 'numsol'},
	  	  {name: 'estapro'},
	  	  {name: 'existecuenta'}
	]);
                                        	
	var dsBienes =  new Ext.data.Store({
		  reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBienes)
	});
                                										
	var cmBienes = new Ext.grid.ColumnModel([
		  new Ext.grid.CheckboxSelectionModel(),
		  {header: "<H1 align='center'>Código</H1>", width: 50, sortable: true, dataIndex: 'codart', align: 'center'},
		  {header: "<H1 align='center'>Denominación</H1>", width: 80, sortable: true, dataIndex: 'denart'},
		  {header: "<H1 align='center'>Cantidad</H1>", 
		   width: 30, 
		   sortable: true, 
		   dataIndex: 'canart',
		   align: 'center',
		   editor: new Ext.form.TextField({allowBlank: false,
               							     autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
               							     listeners:{
               									'blur':function(objeto){
               										var numero = objeto.getValue();
               										valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
               										objeto.setValue(valor);
               									},
               									'specialKey':function(objeto){
               										var numero = objeto.getValue();
               										valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
               										objeto.setValue(valor);
               									},
               									'focus':function(objeto){
               										var numero = formatoNumericoEdicion(objeto.getValue());
               										objeto.setValue(numero);
               									}
               							    }})},
          {header: "<H1 align='center'>Unidad</H1>", 
   	       width: 30, 
   	       sortable: true, 
           dataIndex: 'modalidad',
           align: 'center',
   	       editor: cmbUnidad, renderer: MostrarModalidad},
   	      {header: "<H1 align='center'>Precio/Unid</H1>", 
   	       width: 40, 
	   	   sortable: true, 
	   	   dataIndex: 'preuniart',
	   	   align: 'right',
		   editor: new Ext.form.TextField({allowBlank: false,
	            autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
	            listeners:{
					'blur':function(objeto){
						var numero = objeto.getValue();
						valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
						objeto.setValue(valor);
					},
					'specialKey':function(objeto){
						var numero = objeto.getValue();
						valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
						objeto.setValue(valor);
					},
					'focus':function(objeto){
						var numero = formatoNumericoEdicion(objeto.getValue());
						objeto.setValue(numero);
					}
			    }})},
   	      {header: "<H1 align='center'>Sub-total</H1>", type: 'float', width: 40, sortable: true, dataIndex: 'monsubart', align: 'right'},
   	      {header: "<H1 align='center'>Créditos</H1>", type: 'float', width: 40, sortable: true, dataIndex: 'monimp', align: 'right'},
   	      {header: "<H1 align='center'>Total</H1>", type: 'float', width: 40, sortable: true, dataIndex: 'montotart', align: 'right'},
		  {header: "", width: 10, sortable: true, hidden: true, dataIndex: 'unidad', renderer: MostrarUnidad},
   	]);
	//fin creando datastore y columnmodel para la grid de bienes
	
	//creando grid para los detalles de bienes
	gridBienes = new Ext.grid.EditorGridPanel({
 		width:880,
 		height:200,
		frame:true,
		title:"<H1 align='center'>Detalle de Bienes</H1>",
		style: 'position:absolute;left:15px;top:640px',
		autoScroll:true,
 		border:true,
 		ds: dsBienes,
   	    cm: cmBienes,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
	   	stripeRows: true,
	  	viewConfig: {forceFit:true},
	  	tbar:[{
            text:'Agregar Detalle Bienes',
            tooltip:'Agregar bienes y/o materiales',
            iconCls:'agregar',
            id: 'btagrebie',
            handler: function(){
	  			var valido = true;
      			if(Ext.getCmp('cod_pro').getValue()==''){
					Ext.Msg.show({
						title:'Mensaje',
						msg: 'Debe seleccionar un Proveedor!!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
					valido = false;
				}
      			if(Ext.getCmp('coduniadm').getValue()==''){
      				Ext.Msg.show({
						title:'Mensaje',
						msg: 'Debe seleccionar una Unidad Ejecutora!!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
      				valido = false;
      			}
      			if(Ext.getCmp('estapro').getValue()=='1'){
      				Ext.Msg.show({
						title:'Mensaje',
						msg: 'La orden de compra esta aprobada, no puede ser modificada!!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
      				valido = false;
      			}
      			if(Ext.getCmp('entro').getValue()==1){
      				Ext.Msg.show({
						title:'Mensaje',
						msg: 'No puede agregar más detalles!!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
      				valido = false;
      			}
      			if(valido){
      				CatalogoBienes('OC');
      			}	
			 }
  		},
  		{
	        text:'Eliminar',
	        tooltip:'Eliminar',
	        iconCls:'remover',
	        id:'remover',
	        handler: function(){
  				arregloBie = gridBienes.getSelectionModel().getSelections();
  				arregloCar = gridCreditos.getStore();
  				if(arregloBie.length>0){
		  			for(var i = arregloBie.length - 1; i >= 0; i--){
		  				var bien = arregloBie[i];
		  				var codigo = bien.get('codart');
		  				var estapro = bien.get('estapro');
		  				if(estapro=='0'){
		  					for(var j=arregloCar.getCount()-1; j>=0; j--){
			  					if(arregloCar.getAt(j).get('codigo')==codigo){
			  						gridCreditos.getStore().remove(arregloCar.getAt(j));
			  					}
			  				}
			  				if(arregloBie[i].get('numsol')!=undefined){
			  					Ext.getCmp('entro').setValue('0');
			  				}
			  				arregloCar = gridCreditos.getStore();
			  				gridBienes.getStore().remove(arregloBie[i]);
			  				gridCuentasCreditos.store.removeAll();
							gridCuentas.store.removeAll();
							gridCuentasCreditos.hide();
							gridCuentas.hide();
							limpiarFormulario(fromTotales);
							fromTotales.hide();
		  				}
		  				else{
		  					Ext.Msg.show({
								title:'Mensaje',
								msg: 'La orden de compra esta aprobada, no puede ser modificada!!!',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.INFO
							});
		  				}
		  			}
	  			}
  				else{
  					Ext.Msg.show({
						title:'Mensaje',
						msg: 'Debe seleccionar el o los registros a Eliminar!!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
  				}
			}
	     },
	     {
	         text:'Agregar Cuenta Presupuestaria',
	         tooltip:'Agregar cuenta presupuestaria',
	         iconCls:'agregar',
	         id:'btagrecuen',
	         handler: function(){
	    	 	arregloBie = gridBienes.getSelectionModel().getSelections();
	        	if(arregloBie.length>0){
	        		if(arregloBie.length==1){
	        			var i = arregloBie.length-1;
	        			if(arregloBie[i].get('existecuenta')=='0'){
  							Ext.Msg.show({
  								title:'Mensaje',
  								msg: 'No puede realizar la Modificación Presuestaria  ya que la cuenta de Gasto no esta asociada en la Unidad Ejecutora seleccionada.',
  								buttons: Ext.Msg.OK,
  								icon: Ext.MessageBox.INFO
  							});								        				
  						}
	        			else{
	        				if(arregloBie[i].get('estapro')=='0'){
		        				mostrarcatcuepre('Artículo',arregloBie[0].get('codart'),arregloBie[0].get('denart'),arregloBie[0].get('estructura'),arregloBie[0].get('cuenta'),arregloBie[0],'Detalle');
		        			}
	        				else{
		        				Ext.Msg.show({
									title:'Mensaje',
									msg: 'La orden de compra esta aprobada, no puede ser modificada!!!',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.INFO
								});
		        			}
	        			}
	        		}
	        		else{
	        			Ext.Msg.show({
							title:'Mensaje',
							msg: 'Debe seleccionar solo un Bien para modificar la cuenta!!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
	        		}
	        	}
	        	else{
	        		Ext.Msg.show({
						title:'Mensaje',
						msg: 'Debe seleccionar un Bien para poder agregar las cuentas!!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
	        	}
			}
	     }]
	 });
	
	//-------------------------------------------------------------------------------------
	
	//Metodo que realiza cambios despues de editar la gridBienes
	gridBienes.on('afteredit', function(Obj){
         var registro = Obj.record;
         var cantidad = registro.get('canart');
         var precio   = registro.get('preuniart');
         
         if(cantidad!=''){
  			cantidad = parseFloat(ue_formato_operaciones(cantidad));
  		 }
  		 if(precio!=''){
  			precio = parseFloat(ue_formato_operaciones(precio));
  		 }
  		 var subtotal = cantidad * precio;
         if(subtotal!=0){
        	var monimp = calcularCargo(registro,subtotal,'B');
        	if (monimp != null){
           		var montotal = subtotal + monimp;
            }
            else{
            	 var montotal = subtotal; 
            }
        	registro.set('monsubart',formatoNumericoMostrar(subtotal,2,'.',',','','','-',''));
            registro.set('montotart',formatoNumericoMostrar(montotal,2,'.',',','','','-',''));
            registro.set('monimp',formatoNumericoMostrar(monimp,2,'.',',','','','-',''));
         }
      	 
         Ext.getCmp('monsubtot').setValue('');
		 Ext.getCmp('monimp').setValue('');
		 Ext.getCmp('montot').setValue('');
		 gridCuentas.store.removeAll();
		 gridCuentasCreditos.store.removeAll();
	});
	
	//-------------------------------------------------------------------------------------
	
	//creando datastore y columnmodel para la grid de servicios
	var reServicios = Ext.data.Record.create([
	    {name: 'codser'}, 
        {name: 'denser'},
		{name: 'canser'},
	    {name: 'monuniser'},
		{name: 'monsubser'},
		{name: 'moniva'},
		{name: 'montotser'},
		{name: 'numsol'},
		{name: 'cuenta'},
		{name: 'coduniadm'},
		{name: 'codestpro1'},
		{name: 'codestpro2'},
		{name: 'codestpro3'},
		{name: 'codestpro4'},
		{name: 'codestpro5'},
		{name: 'estcla'},
		{name: 'codfuefin'},
		{name: 'estructura'},
		{name: 'estapro'},
		{name: 'existecuenta'}
	]);

	var dsServicios =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reServicios)
	});
					
	var cmServicios = new Ext.grid.ColumnModel([
		new Ext.grid.CheckboxSelectionModel(),
        {header: "<H1 align='center'>Código</H1>", width: 60, sortable: true, dataIndex: 'codser', align: 'center'},
		{header: "<H1 align='center'>Denominación</H1>", width: 80, sortable: true, dataIndex: 'denser'},
		{header: "<H1 align='center'>Cantidad</H1>", 
		 width: 30,
		 sortable: true, 
		 dataIndex: 'canser',
		 align: 'center',
		 editor: new Ext.form.TextField({allowBlank: false,
              							 autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
              							 listeners:{
              								'blur':function(objeto){
              									var numero = objeto.getValue();
              									valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
              									objeto.setValue(valor);
              								},
              								'specialKey':function(objeto){
              									var numero = objeto.getValue();
              									valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
              									objeto.setValue(valor);
              								},
              								'focus':function(objeto){
              									var numero = formatoNumericoEdicion(objeto.getValue());
              									objeto.setValue(numero);
              								}
              						    }})},
	   	{header: "<H1 align='center'>Precio/Unid</H1>", 
	   	 width: 40,
		 sortable: true,
	  	 dataIndex: 'monuniser',
	  	 align: 'right',
	  	 editor: new Ext.form.TextField({allowBlank: false,
	  		 							 autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
	  		 							 listeners:{
	  		 								'blur':function(objeto){
	  		 									var numero = objeto.getValue();
	  		 									valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
	  		 									objeto.setValue(valor);
	  		 								},
	  		 								'specialKey':function(objeto){
	  		 									var numero = objeto.getValue();
	  		 									valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
	  		 									objeto.setValue(valor);
	  		 								},
	  		 								'focus':function(objeto){
	  		 									var numero = formatoNumericoEdicion(objeto.getValue());
	  		 									objeto.setValue(numero);
	  		 								}
	  		 						    }})},
	    {header: "<H1 align='center'>Sub-total</H1>", type: 'float', width: 40, sortable: true, dataIndex: 'monsubser', align: 'right'},
	   	{header: "<H1 align='center'>Créditos</H1>", type: 'float', width: 40, sortable: true, dataIndex: 'moniva', align: 'right'},
	   	{header: "<H1 align='center'>Total</H1>", type: 'float', width: 40, sortable: true, dataIndex: 'montotser', align: 'right'}
	]);
	//creando datastore y columnmodel para la grid de servicios
	
	//creando grid para los detalles de servicios
	gridServicios = new Ext.grid.EditorGridPanel({
	 		width:880,
	 		height:200,
			frame:true,
			title:"<H1 align='center'>Detalle de Servicios</H1>",
			style: 'position:absolute;left:15px;top:640px',
			autoScroll:true,
     		border:true,
     		ds: dsServicios,
       		cm: cmServicios,
			sm:new Ext.grid.CheckboxSelectionModel(),
       		stripeRows: true,
      		viewConfig: {forceFit:true},
			tbar:[{
				text:'Agregar Detalle Servicio',
				id: 'botagregar',
				tooltip:'Agregar servicios',
				iconCls:'agregar',
				handler: function(){
					var valido=true;
					if(Ext.getCmp('cod_pro').getValue()==''){
					    Ext.Msg.show({
							title:'Mensaje',
							msg: 'Debe seleccionar un Proveedor!!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
					    valido=false;
					}
					if(Ext.getCmp('coduniadm').getValue()==''){
	  				    Ext.Msg.show({
							title:'Mensaje',
							msg: 'Debe seleccionar una Unidad Ejecutora!!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
	  				    });
	  				    valido=false;
		  			}
					if(Ext.getCmp('estapro').getValue()=='1'){
	      				Ext.Msg.show({
							title:'Mensaje',
							msg: 'La orden de compra esta aprobada, no puede ser modificada!!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
	      				valido = false;
	      			}
					if(Ext.getCmp('entro').getValue()==1){
	      				Ext.Msg.show({
							title:'Mensaje',
							msg: 'No puede agregar más detalles!!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
	      				valido = false;
	      			}
					if(valido){
						CatalogoServicios('OC'); 	
					}
			  }
			},
			{
	            text:'Eliminar',
	            tooltip:'Eliminar',
	            iconCls:'remover',
	            id:'remover',
	            handler: function(){
					arregloSer = gridServicios.getSelectionModel().getSelections();
  					arregloCar = gridCreditos.getStore();
  					if(arregloSer.length>0){
		  				for(var i = arregloSer.length - 1; i >= 0; i--){
		  					var bien = arregloSer[i];
		  					var codigo = bien.get('codser');
		  					var estapro = bien.get('estapro');
		  					if(estapro=='0'){
		  						for(var j=arregloCar.getCount()-1; j>=0; j--){
			  						if(arregloCar.getAt(j).get('codigo')==codigo){
			  							gridCreditos.getStore().remove(arregloCar.getAt(j));
			  						}
			  					}
			  					if(arregloSer[i].get('numsol')!=undefined){
			  						Ext.getCmp('entro').setValue('0');
			  					}
			  					arregloCar = gridCreditos.getStore();
			  					gridServicios.getStore().remove(arregloSer[i]);
			  					gridCuentasCreditos.store.removeAll();
			  					gridCuentas.store.removeAll();
			  					gridCuentasCreditos.hide();
			  					gridCuentas.hide();
			  					limpiarFormulario(fromTotales);
			  					fromTotales.hide();
		  					}
		  					else{
		  						Ext.Msg.show({
									title:'Mensaje',
									msg: 'La orden de compra esta aprobada, no puede ser modificada!!!',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.INFO
								});
		  					}
		  				}
	  				}
				}
	       },
	       {
	            text:'Agregar Cuenta Presupuestaria',
	            tooltip:'Agregar cuenta presupuestaria',
	            iconCls:'agregar',
	            id:'btagrecuen',
	            handler: function(){
	        		arregloSer = gridServicios.getSelectionModel().getSelections();
	        		if(arregloSer.length>0){
	        			if(arregloSer.length==1){
	        				var i = arregloSer.length-1;
	        				if(arregloSer[i].get('existecuenta')=='0'){
	  							Ext.Msg.show({
	  								title:'Mensaje',
	  								msg: 'No puede realizar la Modificación Presuestaria  ya que la cuenta de Gasto no esta asociada en la Unidad Ejecutora seleccionada.',
	  								buttons: Ext.Msg.OK,
	  								icon: Ext.MessageBox.INFO
	  							});								        				
	  						}
	        				else{
	        					if(arregloSer[i].get('estapro')=='0'){
		        					mostrarcatcuepre('Servicio',arregloSer[0].get('codser'),arregloSer[0].get('denser'),arregloSer[0].get('estructura'),arregloSer[0].get('cuenta'),arregloSer[0],'Detalle');
		        				}
		        				else{
		        					Ext.Msg.show({
										title:'Mensaje',
										msg: 'La solicitud esta aprobada no la puede modificar!!!',
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.INFO
									});
		        				}
	        				}
	        			}
	        			else{
	        				Ext.Msg.show({
								title:'Mensaje',
								msg: 'Debe seleccionar solo un Servicio para poder agregar la cuenta!!!',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.INFO
							});
	        			}
	        		}
	        		else{
	        			Ext.Msg.show({
							title:'Mensaje',
							msg: 'Debe seleccionar un Servicio para poder agregar las cuentas!!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
	        		}
				}
	        }]
	});
	
	//-------------------------------------------------------------------------------------
	
	//Metodo que realiza cambios despues de editar la gridServicios
	gridServicios.on('afteredit', function(Obj) {
         var registro      = Obj.record;
         var cantidad      = registro.get('canser');
         var precio        = registro.get('monuniser');
         
         if(cantidad!=''){
  			cantidad = parseFloat(ue_formato_operaciones(cantidad));
  		 }
  		 if(precio!=''){
  			precio = parseFloat(ue_formato_operaciones(precio));
  		 }
  		 var subtotal = cantidad * precio;
         if(subtotal!=0){
        	var monimp = calcularCargo(registro,subtotal,'S');
        	if(monimp!=''){
        		var montotser = subtotal + monimp;
            }
            else{
            	var montotser = subtotal;
            }
        	registro.set('monsubser',formatoNumericoMostrar(subtotal,2,'.',',','','','-',''));	
            registro.set('moniva',formatoNumericoMostrar(monimp,2,'.',',','','','-',''));
            registro.set('montotser',formatoNumericoMostrar(montotser,2,'.',',','','','-',''));
 		}
        
        Ext.getCmp('monsubtot').setValue('');
        Ext.getCmp('monimp').setValue('');
        Ext.getCmp('montot').setValue('');
        gridCuentas.store.removeAll();
        gridCuentasCreditos.store.removeAll();
	});
    
    //-------------------------------------------------------------------------------------
	
	//Datos del estatus de la compra
	var estatu = [ [ 'COMPROMETIDA(PROCESADA)', '1' ], 
	             [ 'EMITIDA', '2' ] ];
	
	var stEstatu = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : estatu
	});
	
    //-------------------------------------------------------------------------------------
	
	//funcion que acumula los montos(subtotal-monto del cargo-total) de las grid
	function AcumularTotales(){
		var montocue = 0;
		var montocuecre = 0;
		gridCuentas.store.each(function (regCue){
			var monaux = regCue.get('monto');
			monaux = parseFloat(ue_formato_operaciones(monaux));
			montocue += monaux;
	    })
	    gridCuentasCreditos.store.each(function (regCueCre){
			var aux = regCueCre.get('monto');
			aux = parseFloat(ue_formato_operaciones(aux));
			montocuecre += aux;
	    })
	    Ext.getCmp('monsubtot').setValue(formatoNumericoMostrar(montocue,2,'.',',','','','-',''));
		Ext.getCmp('monimp').setValue(formatoNumericoMostrar(montocuecre,2,'.',',','','','-',''));
		Ext.getCmp('montot').setValue(formatoNumericoMostrar(montocue+montocuecre,2,'.',',','','','-',''));
	}
	
	//-------------------------------------------------------------------------------------
	
	//funcion para buscar las cuentas asociadas a otra
	function mostrarcatcuepre(nombre,codigo,denominacion,estpro,cuenta,arreglo,viene){
		var reVentana = Ext.data.Record.create([
			    {name: 'spg_cuenta'},
			    {name: 'estructura'},
		        {name: 'denominacion'},							    
		        {name: 'disponible'},
		        {name: 'codestpro1'},
		        {name: 'codestpro2'},
		        {name: 'codestpro3'},
		        {name: 'codestpro4'},
		        {name: 'codestpro5'},
		        {name: 'estcla'},
	    ]);
						    	                	
	    var dsVentana =  new Ext.data.Store({
	    		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	    });
						    	        						
	    var cmVentana = new Ext.grid.ColumnModel([
	    	new Ext.grid.CheckboxSelectionModel(),
	        {header: "<H1 align='center'>Estructura Presupuestaria</H1>", width: 60, align: 'center', sortable: true, dataIndex: 'estructura'},
	        {header: "<H1 align='center'>Cuenta</H1>", width: 30, align: 'center', sortable: true, dataIndex: 'spg_cuenta'},          
	        {header: "<H1 align='center'>Denominación</H1>", width: 70, sortable: true, dataIndex: 'denominacion'},          
	        {header: "<H1 align='center'>Disponible</H1>", width: 40, align: 'right', sortable: true, dataIndex: 'disponible'}          

	    ]);
						    	       
	     gridVentanaCueSpg = new Ext.grid.EditorGridPanel({
	 		width:610,
	 		height:200,
			frame:true,
			style: 'position:absolute;left:20px;top:225px',
			autoScroll:true,
			nableColumnHide: false,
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
	 		height: 80,
	 		title: '',
	 		style: 'position:absolute;left:20px;top:10px',
	 		frame: true,
	 		autoScroll:false,
	 		items: [{
	 			xtype:"fieldset", 
			    title:'',
			    style: 'position:absolute;left:0px;top:0px',
				border:true,
				cls: 'fondo',
			    height:80,
			    width:610,
			    items: [{
		 			layout: "column",
		 			defaults: {border: false},
		 			style: 'position:absolute;left:40px;top:5px',
		 			items: [{
		 				layout: "form",
		 				border: false,
		 				labelWidth: 200,
		 				items: [{	
		 					xtype: 'label',
							style:'font-weight: bold;', 
							text: nombre,
							id: 'artser',
							width: 100
		 				}]
		 			}]
		 		},{
		 			layout: "column",
		 			defaults: {border: false},
		 			style: 'position:absolute;left:35px;top:30px',
		 			items: [{
		 				layout: "form",
		 				border: false,
		 				labelWidth: 200,
		 				items: [{	
		 					xtype: 'label',
							style:'font-weight: bold;', 
							text: codigo,
							id: 'codigo',
							width: 100
		 				}]
		 			}]
		 		},
		 		{
		 			layout: "column",
		 			defaults: {border: false},
		 			style: 'position:absolute;left:215px;top:5px',
		 			items: [{
		 				layout: "form",
		 				border: false,
		 				labelWidth: 200,
		 				items: [{	
		 					xtype: 'label',
							style:'font-weight:bold;',
							text: 'Estructura Programatica',
							id: 'estprolabel',
							width: 100
		 				}]
		 			}]
		 		},{
		 			layout: "column",
		 			defaults: {border: false},
		 			style: 'position:absolute;left:235px;top:30px',
		 			items: [{
		 				layout: "form",
		 				border: false,
		 				labelWidth: 200,
		 				items: [{	
		 					xtype: 'label',
							style:'font-weight: bold;',
							text: estpro,
							id: 'estpro',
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
		 				labelWidth: 200,
		 				items: [{	
		 					xtype: 'label',
							style:'font-weight:bold;',
							text: 'Cuenta',
							id: 'cuentalabel',
							width: 100
		 				}]
		 			}]
		 		},{
		 			layout: "column",
		 			defaults: {border: false},
		 			style: 'position:absolute;left:490px;top:30px',
		 			items: [{
		 				layout: "form",
		 				border: false,
		 				labelWidth: 200,
		 				items: [{	
		 					xtype: 'label',
							style:'font-weight: bold;',
							text: cuenta,
							id: 'cuenta',
							width: 100
		 				}]
		 			}]
		 		}]
	 		}]
	   	})
	     
	    var formVentanaCatalogo = new Ext.FormPanel({
	 		width: 610,
	 		height: 115,
	 		title: '',
	 		style: 'position:absolute;left:20px;top:100px',
	 		frame: true,
	 		autoScroll:false,
	 		items: [{
	 			xtype:"fieldset", 
			    title:'Datos de la Cuenta',
			    style: 'position:absolute;left:0px;top:0px',
				border:true,
				cls: 'fondo',
			    height:115,
			    width:610,
			    items: [{
		 			layout: "column",
		 			defaults: {border: false},
		 			style: 'position:absolute;left:15px;top:15px',
		 			items: [{
		 				layout: "form",
		 				border: false,
		 				labelWidth: 130,
		 				items: [{
		 					xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Cuenta Presupuestaria',
							id: 'cuenpre',   									
							width: 200,
							disabled:true,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							value: cuenta,
							changeCheck: function(){
								var v = this.getValue();
								act_data_store_tipoBienes('cuenpre',v);
								if(String(v) !== String(this.startValue)){
									this.fireEvent('change', this, v, this.startValue);
								} 
							},							 
							initEvents : function(){
								AgregarKeyPress(this);
							}							
		 				}]
		 			}]
		 		},
		 		{
		 			layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:45px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 130,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Denominación',
							id: 'denart',
							width: 400,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							changeCheck: function(){
								var v = this.getValue();
								act_data_store_denTipoBienes('denart',v);
								if(String(v) !== String(this.startValue)){
									this.fireEvent('change', this, v, this.startValue);
								} 
							},							 
							initEvents : function(){
								AgregarKeyPress(this);
							}
						}]
		 			}]
		 		},
		 		{
			   		layout:"column",
			   		defaults: {border: false},
			   		style: 'position:absolute;left:450px;top:75px',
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
			   				
				   				obtenerMensaje('procesar','','Buscando Datos');
				   				
								//Buscar solicitudes de ejecucion presupuestaria (sep)
				   				var JSONObject = {
									'operacion'  : 'catalogo_cuentas_spg',
									'tipo'       : Ext.getCmp('estcondat').getValue(),
									'spg_cuenta' : Ext.getCmp('cuenpre').getValue(),   
				   				    'codestpro1' : Ext.getCmp('codestpro1').getValue(),
				   				    'codestpro2' : Ext.getCmp('codestpro2').getValue(),
				   				    'codestpro3' : Ext.getCmp('codestpro3').getValue(),
				   				    'codestpro4' : Ext.getCmp('codestpro4').getValue(),
				   				    'codestpro5' : Ext.getCmp('codestpro5').getValue(),
				   				    'estcla'     : Ext.getCmp('estcla').getValue(),
				   				    'codfuefin'  : Ext.getCmp('codfuefin').getValue()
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
				   						var objSolEjePre = eval('(' + datos + ')');
				   						if(objSolEjePre!=''){
				   							if(objSolEjePre!='0'){
				   								if(objSolEjePre.raiz == null || objSolEjePre.raiz ==''){
				   									Ext.MessageBox.show({
									 					title:'Advertencia',
									 					msg:'No existen datos para mostrar',
									 					buttons: Ext.Msg.OK,
									 					icon: Ext.MessageBox.WARNING
									 				});
												}
												else{
													gridVentanaCueSpg.store.loadData(objSolEjePre);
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
			   			}]
			   		}]
				}]
	 		}]
	   	})
	
	var ventanaEstructura = new Ext.Window({
		width:650,
		height:500,
		title:"<H1 align='center'>Catálogo de Cuentas Presupuestarias</H1>",
		modal: false,
        closable:false,
        plain: false,
        frame:true,
		items:[fromDatos,formVentanaCatalogo,gridVentanaCueSpg],
		buttons:[{
			text:'Aceptar',  
			handler: function(){
				gridCuentasCreditos.store.removeAll();
				gridCuentas.store.removeAll();
				gridCuentasCreditos.hide();
				gridCuentas.hide();
				limpiarFormulario(fromTotales);
				fromTotales.hide();
				var registro = gridVentanaCueSpg.getSelectionModel().getSelections();
				arreglo.set('estructura',registro[0].get('estructura'));
				arreglo.set('codestpro1',registro[0].get('codestpro1'));
				arreglo.set('codestpro2',registro[0].get('codestpro2'));
				arreglo.set('codestpro3',registro[0].get('codestpro3'));
				arreglo.set('codestpro4',registro[0].get('codestpro4'));
				arreglo.set('codestpro5',registro[0].get('codestpro5'));
				arreglo.set('estcla',registro[0].get('estcla'));
				if(registro[0].get('spg_cuenta')!=cuenta){
					if(trim(viene)=='Detalle'){
						arreglo.set('cuenta',registro[0].get('spg_cuenta'));
					}
					else{
						arreglo.set('spg_cuenta',registro[0].get('spg_cuenta'));
					}
				}
				ventanaEstructura.destroy();
			}
		},
		{
			text: 'Salir',
			handler: function(){
				ventanaEstructura.destroy();
			}
		}] 	
	});
	ventanaEstructura.show();
	}

	//-------------------------------------------------------------------------------------
	
	//Funcion para calcular los cargos e insertar en la grid de Creditos los totales
	function calcularCargo(registro,subtotal,tipo){
		var totalcargos = 0;
		var auxuno = null;
		var auxdos = null;
        var stCargos = gridCreditos.getStore();
        stCargos.each(function (registrogrid){
           var cargo = 0;
           if(tipo=='B'){
        	   var auxuno = registrogrid.get('codigo');
        	   var auxdos = registro.get('codart');
           }
           if(tipo=='S'){
        	   var auxuno = registrogrid.get('codigo');
        	   var auxdos = registro.get('codser');
           }
           if(auxuno == auxdos){
        	   var formula = registrogrid.get('formula');
	           formula     = formula.replace("$LD_MONTO",subtotal);
	           cargo       = eval(formula);
	           totalcargos = totalcargos + cargo;
	           registrogrid.set('basimp',formatoNumericoMostrar(subtotal,2,'.',',','','','-',''));
	           registrogrid.set('moncar',formatoNumericoMostrar(totalcargos,2,'.',',','','','-',''));
	           registrogrid.set('totcar',formatoNumericoMostrar(subtotal+cargo,2,'.',',','','','-',''));
           }
        })
        return totalcargos;
	} 
    
	//--------------------------------------------------------------------------------
	
	// Buscar numero de orden de compra
	function buscarNumOrdCom($estcondat){
		var myJSONObject = {
				"operacion":"buscarNumOrdCom",
				'estcondat':$estcondat
			};
				
		var ObjSon=Ext.util.JSON.encode(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: '../../controlador/soc/sigesp_ctr_soc_registro_orden_compra.php',
			params: parametros,
			method: 'POST',
			success: function ( result, request ) { 
		            var numero = result.responseText;
					if (numero != "") {
//						limpiarFormulario(fromRegistroOrdenCompra);
						Ext.getCmp('numordcom').setValue(numero);
					}
			},
			failure: function ( result, request){ 
					Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}//fin del success
		});//fin del ajax request		
	}
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
    //Creando el campo de cuentas
	var reCuentas = Ext.data.Record.create([
	    {name: 'estructura'},
 		{name: 'spg_cuenta'},
 		{name: 'monto'},
        {name: 'codfuefin'},
        {name: 'codestpro1'},
        {name: 'codestpro2'},
        {name: 'codestpro3'},
        {name: 'codestpro4'},
        {name: 'codestpro5'},
        {name: 'estcla'}
	]);
	                                        	
	var dsCuentas =  new Ext.data.Store({
           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reCuentas)
	});
	                                										
	var cmCuentas = new Ext.grid.ColumnModel([
		{header: "<H1 align='center'>Estructura Presupuestaria</H1>", width: 60, sortable: true, dataIndex: 'estructura', align: 'center'},
		{header: "<H1 align='center'>Cuenta</H1>", width: 50, sortable: true, dataIndex: 'spg_cuenta', align: 'center'},
		{header: "<H1 align='center'>Fuente de Financiamiento</H1>", width: 60, sortable: true, dataIndex: 'codfuefin', align: 'center'},
		{header: "<H1 align='center'>Monto</H1>", width: 50, sortable: true, dataIndex: 'monto', align: 'right'}	
	]);
	//fin creando datastore y columnmodel para el catalogo de cuentas
	
	//creando grid para los detalles de cuentas
	gridCuentas = new Ext.grid.GridPanel({
	 		width:880,
	 		height:200,
			frame:true,
			title:"<H1 align='center'>Cuentas</H1>",
			style: 'position:absolute;left:15px;top:1090px',
			autoScroll:true,
     		border:true,
     		ds: dsCuentas,
     		cm: cmCuentas,
			stripeRows: true,
			viewConfig: {forceFit:true}
	});
	
	//--------------------------------------------------------------------------------
    
	//Creando el campo de cuentas otros creditos
	var reCuentasCreditos = Ext.data.Record.create([
		{name: 'estructura'},
 		{name: 'spg_cuenta'},
 		{name: 'monto'},
        {name: 'codcar'},
        {name: 'codfuefin'},
        {name: 'codestpro1'},
        {name: 'codestpro2'},
        {name: 'codestpro3'},
        {name: 'codestpro4'},
        {name: 'codestpro5'},
        {name: 'estcla'},
        {name: 'numsol'},
        {name: 'formula'}
	]);
	                                        	
	var dsCuentasCreditos =  new Ext.data.Store({
           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reCuentasCreditos)
	});
	                                										
	var cmCuentasCreditos = new Ext.grid.ColumnModel([
		{header: "<H1 align='center'>Crédito</H1>", width: 30, sortable: true, dataIndex: 'codcar', align: 'center'},
		{header: "<H1 align='center'>Estructura Presupuestaria</H1>", width: 60, sortable: true, dataIndex: 'estructura', align: 'center'},
		{header: "<H1 align='center'>Cuenta</H1>", width: 50, sortable: true, dataIndex: 'spg_cuenta', align: 'center'},
		{header: "<H1 align='center'>Fuente de Financiamiento</H1>", width: 60, sortable: true, dataIndex: 'codfuefin', align: 'center'},
		{header: "<H1 align='center'>Monto</H1>", width: 50, sortable: true, dataIndex: 'monto', align: 'right'}
	]);	
	//fin creando datastore y columnmodel para el catalogo de cuentas otros creditos
	
	//creando grid para los detalles de cuentas otros creditos
	gridCuentasCreditos = new Ext.grid.GridPanel({
	 		width:880,
	 		height:200,
			frame:true,
			title:"<H1 align='center'>Cuentas Otros Créditos</H1>",
			style: 'position:absolute;left:15px;top:1300px',
			autoScroll:true,
     		border:true,
     		ds: dsCuentasCreditos,
     		cm: cmCuentasCreditos,
			stripeRows: true,
			viewConfig: {forceFit:true}
	});
	
	//-------------------------------------------------------------------------------------
		
	//Datos del combo tipo distribucion (Bienes-Servicios)
	var reTipo = [ [ 'BIENES', 'B' ], 
	             [ 'SERVICIOS', 'S' ] ];
	
	var stTipo = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : reTipo
	});
	
	//-------------------------------------------------------------------------------------------------------------------------	
		
	//Datos del combo forma de pago
	var reForpag = [ [ 'CONTADO', 'Contado' ], 
	             [ 'CREDITO', 'Credito' ],
	             [ 'CHEQUE', 'Cheque' ],
				 [ 'CARTA DE CREDITO', 'Carta de Credito' ],
				 [ 'ABONO EN CUENTA', 'Abono en Cuenta' ],
				 [ '50% AL APROBAR 50% A LA ENTREGA ', '50% al aprobar 50% a la entrega' ],
				 [ 'OTROS', 'otros' ]];
	
	var stForpag = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : reForpag
	});
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//Buscar datos para el combo moneda
	function llenarComboMoneda(par,rec)
	{
		var codpai = rec.get('codpai');
		var myJSONObject ={
				"operacion": 'buscar_tipomoneda',
				"codpai":codpai 
		};	
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : '../../controlador/soc/sigesp_ctr_soc_registro_orden_compra.php',
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var datosm = resultado.responseText;
				if(datosm!='')
				{
					var DatosMon = eval('(' + datosm + ')');
					dsMoneda.loadData(DatosMon);
				}
			}//fin del success
		});//fin del ajax request
	}
	
	//Creacion del combo moneda
	var reMoneda = Ext.data.Record.create([
	    {name:'codmon'},
	    {name:'denmon'}
	]);

	dsMoneda =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "codmon"},reMoneda)
	});

	var ComboMoneda = new Ext.form.ComboBox({
		store:dsMoneda,
		labelSeparator :'',
		fieldLabel:'Moneda',
		displayField:'denmon',
		valueField : 'codmon',
		name: 'moneda',
		id:'codmon',
		width:150,
		listWidth: 150,
		binding:true,
		hiddenvalue:'',
		defaultvalue:'---',
		allowBlank:true,
		typeAhead: true,
		triggerAction:'all',
		forceselection:true,
		emptyText:'----Seleccione----',
		mode:'local'
	});
	//Fin del combo moneda
	
	//-------------------------------------------------------------------------------------------------------------------------		 
	
	//Creando el campo de proveedor
	var reProveedor = Ext.data.Record.create([
		{name: 'cod_pro'}, //campo obligatorio                             
		{name: 'nompro'}, //campo obligatorio
		{name: 'dirpro'}, //campo obligatorio
		{name: 'rifpro'}, //campo obligatorio
		{name: 'tipconpro'} //campo adicional
	]);
		
	//componente catalogo de proveedores
	comcampocatproveedor = new com.sigesp.vista.comCatalogoProveedor({
		idComponente:'soc',
		anchofieldset: 850,
		reCatalogo: reProveedor,
		rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_comcatproveedor.php',
		parametros: "ObjSon={'operacion': 'buscarProveedores'",
		datosadicionales: 1,
		camposoadicionales : [{tipo:'cadena',id:'rifpro'}],
		posicion:'position:absolute;left:5px;top:100px', 
		tittxt:'Proveedor',
		idtxt:'cod_pro',
		campovalue:'cod_pro',
		anchoetiquetatext:150,
		anchotext:150,
		anchocoltext:0.38, 
		idlabel:'nompro',
		labelvalue:'nompro',
		anchocoletiqueta:0.55, 
		anchoetiqueta:500,
		binding:'C',
		hiddenvalue:'',
		defaultvalue:'---',
		allowblank:false,
		datosocultos:1,
		camposocultos:['tipconpro'],
		validarMostrar:1,
		fnValidarMostrar: validarTipoDistribucion,
		msjValidarMostrar: 'Debe seleccionar el tipo de órden de compra (Bienes - Servicios)',
		numFiltroNoVacio: 2
	});
	//fin componente catalogo de proveedores

	//-------------------------------------------------------------------------------------------------------------------------	
	
	//Funcion para validar si la grid de la sep tiene datos
	function validarSEP(){
		var unidadOk = true;
		if(Ext.getCmp('entro').getValue()>0 || gridBienes.getStore().getCount()>0 
				|| gridServicios.getStore().getCount()>0){
			unidadOk = false;
		}
		return unidadOk;
	}
		
	//-------------------------------------------------------------------------------------------------------------------------	

	//Creando el campo de unidad ejecutora
	var reUnidadEjecutora = Ext.data.Record.create([
		  {name: 'coddenunidad'},
		  {name: 'estructura'},
		  {name: 'denestpro'},
		  {name: 'coduniadm'},
		  {name: 'denuniadm'},
		  {name: 'codestpro1'},
		  {name: 'codestpro2'},
		  {name: 'codestpro3'},
		  {name: 'codestpro4'},
		  {name: 'codestpro5'},
		  {name: 'estcla'}
	]);
	                                    	
	var dsUnidadEjecutora =  new Ext.data.GroupingStore({
		 reader: new Ext.data.JsonReader({
		 root: 'raiz',             
		 id: "id"},reUnidadEjecutora),
		 sortInfo:{field: 'coduniadm', direction: "ASC"}, 
		 groupField:'coddenunidad' 
	});
	                                    						
	var cmUnidadEjecutora = new Ext.grid.ColumnModel([
		 {header: "<H1>Unidad</H1>", width: 20, sortable: true,   dataIndex: 'coddenunidad'},
		 {header: "<H1 align='center'>Estructura</H1>", width: 30, sortable: true, dataIndex: 'estructura'},
		 {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 50, sortable: true, dataIndex: 'denestpro'}
	]);
		
	//componente campocatalogoAGRUPADO para el campo unidad ejecutora
	comcampocatunieje = new com.sigesp.vista.comCampoCatalogoAgrupado({
			titvencat: "<H1 align='center'>Catálogo de Unidades Ejecutoras</H1>", 
			anchoformbus: 530,
			altoformbus:200,
			anchogrid: 530,
			altogrid: 450,
			anchoven: 550,
			altoven: 520,
//			tamano: 470,
			anchofieldset: 850,
			datosgridcat: dsUnidadEjecutora,
			colmodelocat: cmUnidadEjecutora, 
			rutacontrolador:'../../controlador/sep/sigesp_ctr_sep_solicitud.php',
			parametros: "ObjSon={'operacion': 'buscarUnidadEjecutora', 'origen':'1'",
			arrfiltro:[{etiqueta:'Código',id:'cod_uni',valor:'coduniadm',longitud:'10'},
					   {etiqueta:'Denominación',id:'den_uni',valor:'denuniadm'},
					   {etiqueta:'Código Estructura',id:'cod_estruc',valor:'estructuras'},
					   {etiqueta:'Denominación Estructura',id:'den_est',valor:'denestpro'}],
			posicion:'position:absolute;left:5px;top:190px', 
			ancholabelform:150, 
			tittxt:'Unidad Ejecutora',
			idtxt:'coduniadm',
			campovalue:'coduniadm',
			anchoetiquetatext:150,
			anchotext:150, 
			anchocoltext:0.38, 
			idlabel:'denuniadm',
			labelvalue:'denuniadm',
			anchocoletiqueta:0.50,
			anchoetiqueta:350,
			tipbus:'P', 
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'----------',
			allowblank:false, 
			labelitem:'Estructuras Presupuestarias', 
			datosocultos:1,
			camposocultos:['estructura','codestpro1','codestpro2','codestpro3','codestpro4','codestpro5','estcla'],
			validarMostrar:1,
			fnValidarMostrar: validarSEP,
			msjValidarMostrar: 'No puede modificarse la Unidad Ejecutora!!!'
	});
	//fin componente para el campo unidad ejecutora/
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//Funcion para validar si la unidad ejecutora fue seleccionada
	function validarUnidadEjecutora(){
		var unidadOk = true;
		
		if((Ext.getCmp('coduniadm').getValue()=='')){
			unidadOk = false;
		}
		return unidadOk;
	}
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//Funcion para validar si tipo de distribucion fue seleccionada
	function validarTipoDistribucion(){
		var unidadOk = true;
		
		if(Ext.getCmp('estcondat').getValue()==''){
			unidadOk = false;
		}
		return unidadOk;
	}
	
	//-------------------------------------------------------------------------------------------------------------------------
	
	//Creando el campo de fuente de financiamiento
	var reFuenteFinan = Ext.data.Record.create([
		  {name: 'codfuefin'},
		  {name: 'denfuefin'}
	]);
	                                    	
	var dsFuenteFinan =  new Ext.data.Store({
		 reader: new Ext.data.JsonReader({
		 root: 'raiz',             
		 id: "id"},reFuenteFinan)
	});
	                                    						
	var colmodelcatfuentefinan = new Ext.grid.ColumnModel([
		 {header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'codfuefin'},
		 {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'denfuefin'}
	]);
		
	//componente campocatalogo para el campo fuente de financiamiento
	comcampocatfuentefinan = new com.sigesp.vista.comCampoCatalogo({
			titvencat: "<H1 align='center'>Catálogo de Fuente de Financiamiento</H1>",
			anchoformbus: 450,
			altoformbus:100,
			anchogrid: 450,
			altogrid: 380,
			anchoven: 500,
			altoven: 400,
			anchofieldset: 850,
			datosgridcat: dsFuenteFinan,
			colmodelocat: colmodelcatfuentefinan, 
			rutacontrolador:'../../controlador/sep/sigesp_ctr_sep_solicitud.php',
			parametros: "ObjSon={'operacion': 'buscarFuenteFinanciamiento'",
			arrfiltro:[{etiqueta:'Código',id:'codff',valor:'codfuefin',longitud:'2'},
					   {etiqueta:'Denominación',id:'denff',valor:'denfuefin'}],
			posicion:'position:absolute;left:5px;top:220px', 
			tittxt:'Fuente de Financiamiento',
			idtxt:'codfuefin',
			campovalue:'codfuefin',
			anchoetiquetatext:150,
			anchotext:150,
			anchocoltext:0.38,
			idlabel:'dfuefin',
			labelvalue:'denfuefin',
			anchocoletiqueta:0.50,
			anchoetiqueta:350,
			tipbus:'LF', 
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'--',
			allowblank:true,
			arrtxtfiltro:['codestpro1','codestpro2','codestpro3','codestpro4','codestpro5','estcla'], //esta
			validarMostrar:1,
			fnValidarMostrar: validarUnidadEjecutora,
			msjValidarMostrar: 'Debe seleccionar la Estructura Academica!!!'
	});
	//fin componente para el campo fuente de financiamiento/
	
	//-------------------------------------------------------------------------------------------------------------------------	

	//Creando el campo de modalidad clausulas
	var reModCla = Ext.data.Record.create([
		  {name: 'codtipmod'},
		  {name: 'denmodcla'}
	]);
	                                    	
	var dsModCla =  new Ext.data.Store({
		 reader: new Ext.data.JsonReader({
		 root: 'raiz',             
		 id: "id"},reModCla)
	});
	                                    						
	var colmodelcatModCla = new Ext.grid.ColumnModel([
		 {header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true, dataIndex: 'codtipmod'},
		 {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'denmodcla'}
	]);
	
	//componente campocatalogo para el campo modalidad clausulas
	comcampocatModCla = new com.sigesp.vista.comCampoCatalogo({
			titvencat: "<H1 align='center'>Catálogo de Modalidad de Clausulas</H1>",
			anchoformbus: 450,
			altoformbus:130,
			anchogrid: 450,
			altogrid: 380,
			anchoven: 500,
			altoven: 400,
			anchofieldset: 850,
			datosgridcat: dsModCla,
			colmodelocat: colmodelcatModCla, 
			rutacontrolador:'../../controlador/soc/sigesp_ctr_soc_registro_orden_compra.php',
			parametros: "ObjSon={'operacion': 'buscarModalidadClausulas'",
			arrfiltro:[{etiqueta:'Código',id:'ctm',valor:'codtipmod'},
					   {etiqueta:'Denominación',id:'dc',valor:'denmodcla'}],
			posicion:'position:absolute;left:5px;top:310px',
			tittxt:'Modalidad de la Clausula',
			idtxt:'codtipmod',
			campovalue:'codtipmod',
			anchoetiquetatext:150,
			anchotext:150,
			anchocoltext:0.38,
			idlabel:'denc',
			labelvalue:'denmodcla',
			anchocoletiqueta:0.50,
			anchoetiqueta:350,
			tipbus:'P',
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'--',
			allowblank:true,
			validarMostrar:1,
			fnValidarMostrar: validarUnidadEjecutora,
			msjValidarMostrar: 'Debe seleccionar la Estructura Academica!!!'
	});
	//fin componente para el campo modalidad clausulas
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//Datos del combo condicion
	var reCondicion = [ [ 'CIF', 'CIF' ], 
			          [ 'FAS', 'FAS' ],
			          [ 'FOB', 'FOB' ],
					  [ 'OTROS', 'OTROS' ]];
	
	var stCondicion = new Ext.data.SimpleStore({
			fields : [ 'col', 'tipo' ],
			data : reCondicion
	});
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//Creacion de los combos relacionados con pais-estado-municipio-parroquia
	//Creacion del combo pais
	var rePais = Ext.data.Record.create([
        {name:'codpai'},
        {name:'despai'}
    ]);

	var dsPais =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "codpai"},rePais) //'raiz'
	});

	var CmbPais = new Ext.form.ComboBox({
		store: dsPais,
		labelSeparator :'',
		fieldLabel:'Pa&#237;s',
		displayField:'despai',
		valueField:'codpai',
		name: 'pais',
		id:'codpai',
		width:150,
		listWidth: 150, 
		typeAhead: true,
		binding:true,
		allowBlank:true,
		defaultvalue:'---',
		selectOnFocus:true,
		emptyText:'----Seleccione----',
		mode:'local',
		triggerAction:'all',
		listeners: {
			'change': function(combo, nuevovalor,antiguovalor){
				if(nuevovalor != antiguovalor){
					if(String.trim(Ext.getCmp('codest').getValue()) != ""){
						Ext.getCmp('codest').setValue('');
						Ext.getCmp('codmun').setValue('');
						Ext.getCmp('codest').setValue('');
						Ext.getCmp('codpar').setValue('');
						Ext.getCmp('codest').valor=0;
						Ext.getCmp('codmun').valor=0;
						Ext.getCmp('codpar').valor=0;
						codest="";
						codmun="";
						codpar="";
					}
				}
			}
		}
	});//Fin de combo pais
	
	//Funcion que busca la data para el combo pais
	function llenarComboPais(){
		var myJSONObject ={
				"operacion": 'catalogocombopais'
		};	
		var	ObjSon=JSON.stringify(myJSONObject);
		var	parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : '../../controlador/soc/sigesp_ctr_soc_registro_orden_compra.php',
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var datospais = resultado.responseText;
				if(datospais!='')
				{
					var DatosPais = eval('(' + datospais + ')');
					dsPais.loadData(DatosPais);
				}
			}//fin de success
		});//fin de ajax request
	}
		
	//--------------------------------------------------------------------------------
	
	//Creacion del combo estado
	var reEstado = Ext.data.Record.create([
          {name: 'codpai'},
          {name: 'codest'},
          {name: 'desest'}
     ]);

	dsEstado =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "codest"},reEstado)		 //id		
	});
	
	CmbEst = new Ext.form.ComboBox({
		store: dsEstado,
		labelSeparator :'',
		fieldLabel:'Estado',
		displayField:'desest',
		valueField:'codest',
		name: 'estado',
		width:150,
		listWidth: 150, 
		id:'codest',
		typeAhead: true,
		binding:true,
		defaultvalue:'---',
		emptyText:'----Seleccione----',
		allowBlank:true,
		selectOnFocus:true,
		mode:'local',
		triggerAction:'all',
		valor:'',
		listeners: {
			'change': function(combo, nuevovalor,antiguovalor){
				if(nuevovalor != antiguovalor){
					if(String.trim(Ext.getCmp('codmun').getValue()) != ""){
						Ext.getCmp('codmun').setValue('');
						Ext.getCmp('codpar').setValue('');
						Ext.getCmp('codmun').valor=0;
						Ext.getCmp('codpar').valor=0;
						codmun="";
						codpar="";
					}
				}
			}
	   	}
	});
	//Fin combo estado

	//Funcion que agrega los datos al combo estado segun el pais seleccionado
    function agregar_combo_estado(par,rec)
	{
		var codpai = rec.get('codpai');
		var myJSONObject ={
				"operacion": 'catalogocomboestado',
				"codpai":codpai
		};	
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : '../../controlador/soc/sigesp_ctr_soc_registro_orden_compra.php',
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var datosest = resultado.responseText;
				if(datosest!='')
				{
					var DatosEst = eval('(' + datosest + ')');
				}
				dsEstado.loadData(DatosEst);
			}//fin del success
		});//fin del ajax request	
	}

	//--------------------------------------------------------------------------------

	//Creacion de combo municipio
	var reMunicipio = Ext.data.Record.create([
           {name: 'codpai'},
           {name: 'codest'},
           {name: 'codmun'},
           {name: 'denmun'}
     ]);

	dsMunicipio =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "codmun"},reMunicipio)
	});

	CmbMun = new Ext.form.ComboBox({
		store:dsMunicipio,
		labelSeparator :'',
		fieldLabel:'Municipio',
		displayField:'denmun',
		valueField:'codmun',
		name: 'municipio',
		width:150,
		listWidth: 150, 
		id:'codmun',
		typeAhead: true,
		mode:'local',
		selectOnFocus:true,
		binding:true,
		defaultvalue:'---',
		emptyText:'----Seleccione----',
		allowBlank:true,
		triggerAction:'all',
		valor:'',
		listeners: {
			'change': function(combo, nuevovalor,antiguovalor){
				if(nuevovalor != antiguovalor){
					if(String.trim(Ext.getCmp('codpar').getValue()) != ""){
						Ext.getCmp('codpar').setValue('');
						Ext.getCmp('codpar').valor=0;
						codpar="";
					}
				}
			}
	   	}
	});
	//Fin de combo municipio

	//Funcion que agrega los datos al combo municipio segun el estado seleccionado
	function agregar_combo_municipio(par,rec)
	{
		var codpai = rec.get('codpai');
		var codest = rec.get('codest');
		var myJSONObject ={
				"operacion": 'catalogocombomuni',
				"codpai":codpai,
				"codest":codest
		};	
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : '../../controlador/soc/sigesp_ctr_soc_registro_orden_compra.php',
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var datosmun = resultado.responseText;
				if(datosmun!='')
				{
					var DatosMun = eval('(' + datosmun + ')');
				}
				dsMunicipio.loadData(DatosMun);
			}//fin del success
		});//fin del ajax request	
	}
	//--------------------------------------------------------------------------------
	
	//Creacion de combo parroquia
	var reParroquia = Ext.data.Record.create([
         {name: 'codpai'},
         {name: 'codest'},
         {name: 'codmun'},
         {name: 'codpar'},
         {name: 'denpar'}
    ]);

	dsParroquia =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "codpar"},reParroquia)
	});

	CmbPar = new Ext.form.ComboBox({
		store: dsParroquia,
		labelSeparator :'',
		fieldLabel:'Parroquia',
		displayField:'denpar',
		valueField:'codpar',
		width:150,
		id:'codpar',
		listWidth: 150,
		typeAhead: true,
		selectOnFocus:true,
		binding:true,
		defaultvalue:'---',
		allowBlank:true,
		emptyText:'----Seleccione----',
		mode:'local',
		triggerAction:'all',
	});
	//Fin de combo parroquia
	
	//Funcion que agrega los datos al combo parroquia segun el municipio seleccionado
	function agregar_combo_parroquia(par,rec)
	{
		var codpai = rec.get('codpai');
		var codest = rec.get('codest');
		var codmun = rec.get('codmun');
		var myJSONObject ={
				"operacion": 'catalogocomboparroquia',
				"codpai":codpai,
				"codest":codest,
				"codmun":codmun
		};	
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : '../../controlador/soc/sigesp_ctr_soc_registro_orden_compra.php',
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var datospar = resultado.responseText;
				if(datospar!='')
				{
					var DatosPar = eval('(' + datospar + ')');
				}
				dsParroquia.loadData(DatosPar);
			}//fin del success
		});//fin del ajax request	
	}
		
	//-------------------------------------------------------------------------------------------------------------------------
	
	//Creacion del formulario de los totales
	fromTotales = new Ext.FormPanel({
		width: 300,
		height: 140,
		title: '',
		style: 'position:absolute;left:590px;top:1510px', //515
		frame: true,
		autoScroll:false,
		items: [{
			xtype:"fieldset", 
			title:'Totales',
			style: 'position:absolute;left:0px;top:0px',
			border:true,
			width: 285,
			cls :'fondo',
			height: 125,
			items: [{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:25px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 100,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						style:'font-weight: bold',
						fieldLabel: 'Subtotal',
						styleText: 'align:right',
						id: 'monsubtot',
						width: 150,
						disabled : true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'0',
						formatonumerico:true,
						autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:55px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 100,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						style:'font-weight: bold',
						fieldLabel: 'Créditos',
						id: 'monimp',
						width: 150,
						disabled : true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'0',
						formatonumerico:true,
						hiddenvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
						allowBlank:true
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:85px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 100,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						style:'font-weight: bold',
						fieldLabel: 'Total Compra',
						id: 'montot',
						width: 150,
						disabled : true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'0',
						formatonumerico:true,
						hiddenvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
						allowBlank:true
					}]
				}]
			}]
		}]  		
  	})//fin de creacion del formulario de los totales
	
	//-------------------------------------------------------------------------------------------------------------------------	

	
	//Creando el Formulario Principal
	var Xpos = ((screen.width/2)-(480)); //430
	var Ypos = ((screen.height/2)-(325));
	fromRegistroOrdenCompra = new Ext.FormPanel({
		title: "<H1 align='center'>Registro de Orden de Compra</H1>",
		applyTo: 'formRegistroOrdenCompra',
		frame:true,
		autoScroll:true,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', // 'position:absolute;margin-left:'+Xpos+'px;margin-top:45px;',
		width: 950,
		height: 750,
		items: [{
			xtype:"tabpanel", //Inicio del Tabpanel
			activeTab:0,
			deferredRender:false,
			enableTabScroll:true,
			autoScroll:false,
			width:935,
			height: 680, 
		    border:false,
		    frame:true,
		    id:"tabordcomp",
		    items:[{
		    	title:"Datos B&#225;sicos", //Primera pestaña del tabpanel (Datos Basicos)
			    labelWidth:150,
				layout:"form",
				frame:true,
				height:800, 
				width:1050,
				id:'tabdatbas',
				listeners:{
	 				'beforeshow': function(componente){
				    	if(Ext.getCmp('estcondat').getValue()!=''){
				    		if(Ext.getCmp('estcondat').getValue()=='B'){
				    			gridBienes.show();
				    		}
				    		else{
				    			gridServicios.show();
				    		}
				    		gridCreditos.show();
			    			gridCuentasCreditos.show();
							gridCuentas.show();
							Ext.getCmp('botcreasi').show();
							fromTotales.show();
							return true;	
				    	}
	 				}
            	},
			   	items: [{
			   		xtype:"fieldset", 
				    title:'Datos B&#225;sicos de la Orden de Compra',
				    style: 'position:absolute;left:10px;top:5px',
				    border:true,
				    width: 880,
				    cls :'fondo',
				    height: 580,
				    items: [{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:20px',
						items: [{
							layout: "form",
							border: false,
							labelWidth: 150,
							items: [{
								xtype: 'textfield',
								labelSeparator :'',
								style:'font-weight: bold; border:none;background:#f1f1f1',
								fieldLabel: 'Estatus',
								id: 'estcotlabel',
								width: 300,
								value: 'REGISTRO'
							},{
								xtype: 'hidden',
								id: 'estcom',
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								allowBlank:true,
								value:'0'
							}]
						}]
					},
					{
						layout:"column",
					    defaults: {border: false},
					    style: 'position:absolute;left:580px;top:20px',
					    border:false,
					    items:[{
					    	layout:"form",
							border:false,
							labelWidth:50,
							items:[{
								xtype:"datefield",
								labelSeparator :'',
								fieldLabel:"Fecha",
								name:'Fecha',
								id:'fecordcom',
								allowBlank:true,
								width:100,
								binding:true,
								defaultvalue:'1900-01-01',
								hiddenvalue:'',
								allowBlank:false,
								value: new Date().format('d-m-Y'),
								autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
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
							labelWidth:150,
							items:[{
								xtype: 'combo',
								fieldLabel: 'Tipo',
								labelSeparator :'',
								id: 'estcondat',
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
						        binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								listeners: {
									'select': function(){	
										buscarNumOrdCom(this.getValue());
										if(this.getValue()=='B'){
											Ext.getCmp('tipbieordcom').enable();
											if(typeof(gridBienes) == 'object' && gridBienes != null &&
											   typeof(gridCreditos) == 'object' && gridCreditos != null){
												LimpiarGrid();
												fromRegistroOrdenCompra.add(gridBienes);
												fromRegistroOrdenCompra.add(gridCreditos);
												fromRegistroOrdenCompra.add(botCreAsi);
												gridBienes.show();
												gridCreditos.show();
												botCreAsi.show();
												fromRegistroOrdenCompra.doLayout();
											}
										}
										else{
											Ext.getCmp('tipbieordcom').disable();
									
											if(typeof(gridServicios) == 'object' && gridServicios != null &&
								    		   typeof(gridCreditos) == 'object' && gridCreditos != null){
									    		LimpiarGrid();
									    		fromRegistroOrdenCompra.add(gridServicios);
									    		fromRegistroOrdenCompra.add(gridCreditos);
									    		fromRegistroOrdenCompra.add(botCreAsi);
												gridServicios.show();
												gridCreditos.show();
												botCreAsi.show();
												fromRegistroOrdenCompra.doLayout();
											}
										}
									}
							   }
						 }]
					}]
				},
				{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:320px;top:50px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						labelWidth:50,
						items:[{
							xtype: "radiogroup",
							fieldLabel: "",
							labelSeparator:"",
							binding:true,
							hiddenvalue:'',
							defaultvalue:'-',	
							columns: [180,100],
							disabled: true,
							allowblank:true,
							id:'tipbieordcom',
							items: [
							        {boxLabel: 'Materiales y/o Suministros', name: 'tipo',inputValue: 'M'},
							        {boxLabel: 'Activos', name: 'tipo', inputValue: 'A'}
							]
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
				    	labelWidth:150,
				    	items:[{
				    		xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Número de Orden',
							name: 'Numero',
							id: 'numordcom',
							width: 150,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:false
					  }]
					}]
				},comcampocatproveedor.fieldsetCatalogo,
				{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:140px', 
					items: [{
						layout: "form",
						border: false,
						labelWidth: 150,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'RIF',
							id: 'rifpro',
							width: 150 
						}]
					}]
				},
				{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:300px;top:170px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						items:[{
							xtype: 'button',
							fieldLabel: '',
							text: "<H1 align='center'>Solicitud de Ejecución Presupuestaria</H1>",
							handler: function(){
								if(Ext.getCmp('estcondat').getValue()==''){
								    Ext.Msg.show({
										title:'Mensaje',
										msg: 'Debe seleccionar el tipo de órden de compra (Bienes-Servicios)',
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.INFO
								    });
								}
								else if(Ext.getCmp('cod_pro').getValue()==''){
									    Ext.Msg.show({
											title:'Mensaje',
											msg: 'Debe seleccionar un Proveedor!!!',
											buttons: Ext.Msg.OK,
											icon: Ext.MessageBox.INFO
									    });
								}
								else if(Ext.getCmp('coduniadm').getValue()!='' && Ext.getCmp('entro').getValue()==0){
										Ext.Msg.show({
											title:'Mensaje',
											msg: 'Si desea procesar Solícitudes de Ejecución Presupuestaria, No indique Unidad Ejecutora ya que estas vienen definidas desde las mismas',
											buttons: Ext.Msg.OK,
											icon: Ext.MessageBox.INFO
									    });
								}
								else{
									CatalogoSolEjePre('OC',Ext.getCmp('estcondat').getValue(),"");
								}
							}
						}]
					}]
				},comcampocatunieje.fieldsetCatalogo,
				  comcampocatfuentefinan.fieldsetCatalogo,
				{
					layout:"form",
					border:false,
					labelWidth:150,
					style: 'position:absolute;left:15px;top:260px', 
					items:[{
						xtype: "radiogroup",
						labelSeparator :'',
						fieldLabel: "Lugar de la Compra",
						columns: [100, 100],
						id:'estlugcom',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'0',
						allowBlank:true,
						items: [
								{boxLabel: "Nacional", name: "rbscbgenchq", inputValue: 0 },
								{boxLabel: "Extranjero", name: "rbscbgenchq", inputValue: 1}
							   ]
					 }]
				},
				{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:450px;top:260px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						labelWidth:110,
						items:[{
							xtype: 'combo',
							fieldLabel: 'Condición',
							labelSeparator :'',
							id: 'concom',
							store : stCondicion,
							editable : false,
							displayField : 'col',
							valueField : 'tipo',
							typeAhead : true,
							triggerAction : 'all',
							mode : 'local',
					        emptyText:'----Seleccione----',
					   	    listWidth:150,
					        width:150,
					        binding:true,
							hiddenvalue:'',
							defaultvalue:'OTROS',
							allowBlank:true
						}]
					}]
				},
				{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:290px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						labelWidth:150,
						items:[{
							xtype: 'combo',
							fieldLabel: 'Forma de Pago',
							labelSeparator :'',
							id: 'forpagcom',
							store : stForpag,
							editable : false,
							displayField : 'col',
							valueField : 'tipo',
							typeAhead : true,
							triggerAction : 'all',
							mode : 'local',
					        emptyText:'----Seleccione----',
					   	    listWidth:250,
					        width:250,
					        binding:true,
							hiddenvalue:'',
							defaultvalue:'CONTADO',
							allowBlank:true
						}]
					}]
				},
				{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:450px;top:290px', 
					items: [{
						layout: "form",
						border: false,
						labelWidth: 110,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Anticipo de Pago',
							id: 'monant',
							width: 150,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'0',
							allowBlank:true,
							formatonumerico:true,
							autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
							listeners:{
								'blur':function(objeto){
										var numero = objeto.getValue();
											valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
											objeto.setValue(valor);
										
								},
								'focus':function(objeto){
										var numero = formatoNumericoEdicion(objeto.getValue());
											objeto.setValue(numero);
										
								}
							}
						}]
					}]
				},comcampocatModCla.fieldsetCatalogo,
				{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:350px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						labelWidth:150,
						items:[{
							xtype: 'textarea',
							labelSeparator :'',
							fieldLabel: 'Concepto',
							id: 'obscom',
							width: 650,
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
					style: 'position:absolute;left:15px;top:410px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						labelWidth:150,
						items:[{
							xtype: 'textarea',
							labelSeparator :'',
							fieldLabel: 'Unidades Asociadas',
							id: 'uniejeaso',
							width: 650,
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
					style: 'position:absolute;left:15px;top:470px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						labelWidth:150,
						items:[{
							xtype: 'textarea',
							labelSeparator :'',
							fieldLabel: 'Observación',
							id: 'obsordcom',
							width: 650,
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
					style: 'position:absolute;left:15px;top:530px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						labelWidth:150,
						items:[{
							xtype: 'textarea',
							labelSeparator :'',
							fieldLabel: 'Concepto de Anulación',
							id: 'conanusoc',
							width: 650,
							height: 50,
							readOnly:true,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true
						}]
					}]
				}]
			}]
		},
		{
			title:"Condición Entrega - Seguro", //Segunda pestaña del tabpanel (Condicion de la entrega y Seguro)
		    labelWidth:150,
			layout:"form",
			frame:true,
			height:100,
			width:1900,
			id:'tabconentseg',
			listeners:{
	 			'beforeshow': function(componente)
				 {
					gridBienes.hide();
					gridServicios.hide();
					gridCreditos.hide();
					Ext.getCmp('botcreasi').hide();
					gridCuentasCreditos.hide();
					gridCuentas.hide();
					fromTotales.hide();
					return true;
				 }
            },
			items: [{
				xtype:"fieldset", 
			    title:'Condiciones de la Entrega',
			    style: 'position:absolute;left:10px;top:5px',
			    border:true,
			    width: 880,
			    cls :'fondo',
			    height: 190,
			    items: [{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:20px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 150,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Dependencia',
							id: 'lugentnomdep',
							width: 150,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true,
							autoCreate: {tag: 'input', type: 'text', size: '100', maxlength: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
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
						labelWidth: 150,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Dirección',
							id: 'lugentdir',
							width: 400,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true,
							autoCreate: {tag: 'input', type: 'text', size: '100', maxlength: '254', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
						}]
					}]
				},
				{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:80px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 150,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Plazo en días',
							id: 'diaplacom',
							width: 150,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'0',
							allowBlank:true,
							formatonumerico:true,
							autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"}
						}]
					}]
				},
				{
					layout:"form",
					border:false,
					labelWidth:150,
					style: 'margin-top:100px;margin-left:5px',
					items:[{
						xtype:"datefield",
						labelSeparator :'',
						fieldLabel:"Período de entrega Desde",
						id: 'fechentdesde',
						allowBlank:true,
						width:100,
						binding:true,
						defaultvalue:'1900-01-01',
						hiddenvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					},
					{
						
						xtype:"datefield",
						labelSeparator :'',
						fieldLabel:"Hasta",
						id: 'fechenthasta',
						allowBlank:true,
						binding:true,
						width:100,
						defaultvalue:'1900-01-01',
						hiddenvalue:'',
						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					}]
				}]
			},
			{
				xtype:"fieldset", 
			    title:'Seguro',
			    style: 'position:absolute;left:10px;top:215px',
			    border:true,
			    width: 880,
			    cls :'fondo',
			    height: 110,
			    items: [{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:20px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 150,
						items: [{
							xtype: 'checkbox',
							labelSeparator :'',
							fieldLabel: 'Seguro',
							id: 'estsegcom',
							inputValue:1,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'0',
							allowBlank:true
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
						labelWidth: 150,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Porcentaje',
							id: 'porsegcom',
							width: 150,
							autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
							listeners: {
								'blur': function(){
									var formatonumero = formatoNumericoMostrar(this.getValue(),2,'.',',','','','-','');
									this.setValue(formatonumero);
								}
							},
							binding:true,
							hiddenvalue:'',
							defaultvalue:'0',
							allowBlank:true
						}]
					}]
				},
				{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:80px', 
					items: [{
						layout: "form",
						border: false,
						labelWidth: 150,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Monto',
							id: 'monsegcom',
							width: 150,
							autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
							listeners: {
								'blur': function(){
									var formatonumero = formatoNumericoMostrar(this.getValue(),2,'.',',','','','-','');
									this.setValue(formatonumero);
								}
							},
							binding:true,
							hiddenvalue:'',
							defaultvalue:'0',
							allowBlank:true
						}]
					}]								
				}]
			}]
		},
		{
			title: "Ubicación Geografica - Moneda Extranjera", //Tercera pestaña del tabpanel (Ubicacion y Moneda)
			labelWidth: 150,
			layout: "form",
			frame: true,
			height: 600,
			width: 1900,
			id: 'tabubigeomonext',
			listeners:{
 				'beforeshow': function(componente)
				 {
					if(Ext.getCmp('estcondat').getValue() == "" || Ext.getCmp('cod_pro').getValue() == ""){
						Ext.Msg.alert('Mensaje','Debe seleccionar el tipo de Orden de Compra (Bienes/Servicio) y el proveedor..!!');
						Ext.getCmp('tabordcomp').activate('tabdatbas');
						return false;
					}
					else{
						gridBienes.hide();
						gridServicios.hide();
		    			gridCreditos.hide();
		    			Ext.getCmp('botcreasi').hide();
						gridCuentasCreditos.hide();
						gridCuentas.hide();
						fromTotales.hide();
						return true;
					}
				 }
            },
			items: [{
				xtype:"fieldset", 
			    title:'Ubicación Geografica',
			    style: 'position:absolute;left:70px;top:15px',
			    border:true,
			    width: 360,
			    cls :'fondo',
			    height: 150,
			    items: [{
					layout: "form",
					border: false,
					labelWidth: 80,
					style: 'margin-top:20px;margin-left:15px',
					items: [CmbPais,
					        CmbEst,
					        CmbMun,
					        CmbPar
					        ]
			    	}]
				},
				{
					xtype:"fieldset", 
				    title:'Modena Extranjera',
				    style: 'position:absolute;left:470px;top:15px',
				    border:true,
				    width: 360,
				    cls :'fondo',
				    height: 150,
				    items: [{
						layout:"form",
						border:false,
						labelWidth:100,
						style: 'margin-top:20px;margin-left:15px',
						items:[ComboMoneda,
						{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Tasa de Cambio',
							id: 'tascamordcom',
							width: 170,
							formatonumerico:true,
							autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
							listeners: {
								'blur': function(){
									var formatonumero = formatoNumericoMostrar(this.getValue(),2,'.',',','','','-','');
									this.setValue(formatonumero);
								}
							},
							binding:true,
							hiddenvalue:'',
							defaultvalue:'0',
							allowBlank:true
						},
						{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Monto en Dívisas',
							id: 'montotdiv',
							formatonumerico:true,
							autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
							width: 170,
							listeners: {
								'blur': function(){
									var formatonumero = formatoNumericoMostrar(this.getValue(),2,'.',',','','','-','');
									this.setValue(formatonumero);
								}
							},
							binding:true,
							hiddenvalue:'',
							defaultvalue:'0',
							allowBlank:true
						}]
				    }]
				},
				{
					xtype: 'hidden',
					id: 'tipconpro',
					binding:true,
					defaultvalue:'----------'
				},
				{
					xtype: 'hidden',
					id: 'estructura',
					binding:true,
					defaultvalue:'-------------------------'
				},
				{
					xtype: 'hidden',
					id: 'fecultord',
					binding:true,
					defaultvalue:'-------------------------'
				},
				{
					xtype: 'hidden',
					id: 'entro',
					binding:true,
					defaultvalue:'',
					value: '0'
				},
				{
					xtype: 'hidden',
					id: 'estapro',
					binding:true,
					defaultvalue:'',
					value: '0'
				},
				{
					xtype: 'hidden',
					id: 'codestpro1',
					binding:true,
					defaultvalue:'-------------------------'
				},{
					xtype: 'hidden',
					id: 'codestpro2',
					binding:true,
					defaultvalue:'-------------------------'
				},{
					xtype: 'hidden',
					id: 'codestpro3',
					binding:true,
					defaultvalue:'-------------------------'
				},{
					xtype: 'hidden',
					id: 'codestpro4',
					binding:true,
					defaultvalue:'-------------------------'
				},{
					xtype: 'hidden',
					id: 'codestpro5',
					binding:true,
					defaultvalue:'-------------------------'
				},{
					xtype: 'hidden',
					id: 'estcla',
					binding:true,
					defaultvalue:'-'
				}]
			}]
		}]
	});//fin del tabpanel
		
//	buscarNumOrdCom();
	Ext.getCmp('numordcom').on('focus',obtenerpermiso);
	llenarComboPais();
	CmbPais.addListener('select',llenarComboMoneda);
	CmbPais.addListener('select',agregar_combo_estado);
	CmbEst.addListener('select',agregar_combo_municipio);
	CmbMun.addListener('select',agregar_combo_parroquia);
	CmbPar.addListener('select',function(combo,record,index){CmbPar.valor = codpar=record.get('codpar')});
		
	});
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	function irBuscar( ){
		CatalogoOrdCom('OC',Ext.getCmp('estcondat').getValue());
	}
	
	function irNuevo(){
		irCancelar();
	}
	
	function irCancelar(){
		limpiarFormulario(fromRegistroOrdenCompra);
		gridCuentasCreditos.store.removeAll();
		gridCuentas.store.removeAll();
		gridBienes.store.removeAll();
		gridServicios.store.removeAll();
		gridCreditos.store.removeAll();
		gridBienes.hide();
		gridServicios.hide();
		gridCreditos.hide();
		gridCuentasCreditos.hide();
		gridCuentas.hide();
		limpiarFormulario(fromTotales);
		fromTotales.hide();
		botCreAsi.hide();
		Ext.getCmp('codpai').setValue('---');
		Ext.getCmp('codest').setValue('---');
		Ext.getCmp('codmun').setValue('---');
		Ext.getCmp('codest').setValue('---');
		Ext.getCmp('codpar').setValue('---');
		Ext.getCmp('tabordcomp').activate('tabdatbas');
	}
	
	function irGuardar(){
		var cadjson = '';
		var valido = true;
		var tbadm='0';
		if(tbadministrativo){
			tbadm='1';
		}
		if(Ext.getCmp('fechentdesde').getValue()!=''){
			if(Ext.getCmp('fechentdesde').getValue().format('d/m/Y')<Ext.getCmp('fecordcom').getValue()){
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'El Período de Entrega desde debe ser mayor o igual a la Fecha de Emisión de la Orden de Compra !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.INFO
				});
				valido = false;
			}
		}
		if(Ext.getCmp('fechenthasta').getValue()!=''){
			if(Ext.getCmp('fechenthasta').getValue().format('d/m/Y')<Ext.getCmp('fecordcom').getValue()){
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'El Período de Entrega hasta debe ser mayor o igual a la Fecha de Emisión de la Orden de Compra !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.INFO
				});
				valido = false;
			}
		}
		if((Ext.getCmp('fechentdesde').getValue()!='' && Ext.getCmp('fechenthasta').getValue()=='') || (Ext.getCmp('fechentdesde').getValue()=='' && Ext.getCmp('fechenthasta').getValue()!='')){
			if(Ext.getCmp('fechenthasta').getValue().format('d/m/Y')<Ext.getCmp('fecordcom').getValue()){
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'Debe completar el rango de fecha para el Período de Entrega !!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.INFO
				});
				valido = false;
			}
		}
		if(Ext.getCmp('fechentdesde').getValue()!='' && Ext.getCmp('fechenthasta').getValue()!=''){
			if(Ext.getCmp('fechenthasta').getValue().format('d/m/Y')<Ext.getCmp('fechentdesde').getValue().format('d/m/Y')){
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'El Período de Entrega hasta debe ser mayor o igual a la Fecha del Período de Entrega desde!!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.INFO
				});
				valido = false;
			}
		}
		if(valido){
			if(Actualizar == null) {
				cadjson = "{'operacion':'guardar','evento':'INSERT','codsis':'SOC','nomven':'sigesp_vis_soc_registro_orden_compra.html','permisoAdm':'"+tbadm+"',"+getJsonFormulario(fromRegistroOrdenCompra);
			} 
			else{
				if(Ext.getCmp('estapro').getValue()=='1'){
	            	Ext.Msg.show({
	        			title:'Mensaje',
	        			msg: 'La Orden de Compra ha sido aprobada, No puede ser modificada!!!',
	        			buttons: Ext.Msg.OK,
	        			icon: Ext.MessageBox.ERROR
	        		});
	            	valido = false;
	            }  
				else{
					cadjson = "{'operacion':'guardar','evento':'UPDATE','codsis':'SOC','nomven':'sigesp_vis_soc_registro_orden_compra.html','permisoAdm':'"+tbadm+"',"+getJsonFormulario(fromRegistroOrdenCompra);
				}
			}

		    var numordcom  = Ext.getCmp('numordcom').getValue();
		    var coduniadm  = Ext.getCmp('coduniadm').getValue();
		    var codestpro1 = Ext.getCmp('codestpro1').getValue();
		    var codestpro2 = Ext.getCmp('codestpro2').getValue();
		    var codestpro3 = Ext.getCmp('codestpro3').getValue();
		    var codestpro4 = Ext.getCmp('codestpro4').getValue();
		    var codestpro5 = Ext.getCmp('codestpro5').getValue();
		    var estcla     = Ext.getCmp('estcla').getValue();
		    var estcondat  = Ext.getCmp('estcondat').getValue();
		    var estordcom  = Ext.getCmp('estcom').getValue();
		    var codfuefin  = Ext.getCmp('codfuefin').getValue();
		    var numDetalle = 0;
		    cadjson += ",'detalleSep':[";		    
		    var stCuentas = gridCuentas.getStore();

		    if(stCuentas.getCount()==0){
		    	Ext.Msg.show({
		        	title:'Advertencia',
		            msg: 'Antes de Guardar debe primero Crear/Actualizar el asiento Presupuestario!!!',
		            buttons: Ext.Msg.OK,
		            icon: Ext.MessageBox.WARNING
				});
				return false;
		    }
		    else{
		    	if(Ext.getCmp('entro').getValue()==1){
		    		if(Ext.getCmp('estcondat').getValue()=='B'){
		    			var detalle = gridBienes.getStore();
		    		}
		    		else{
		    			var detalle = gridServicios.getStore();
		    		}
		    		var nuevo = detalle.getAt(0).get('numsol');
		    		cadjson += "{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','numsol':'"+nuevo+"'," +
		    					"'estordcom':'"+estordcom+"','coduniadm':'"+detalle.getAt(0).get('coduniadm')+"'," +
		    					"'codestpro1':'"+detalle.getAt(0).get('codestpro1')+"','codestpro2':'"+detalle.getAt(0).get('codestpro2')+"'," +
		    					"'codestpro3':'"+detalle.getAt(0).get('codestpro3')+"','codestpro4':'"+detalle.getAt(0).get('codestpro4')+"'," +
		    					"'codestpro5':'"+detalle.getAt(0).get('codestpro5')+"','estcla':'"+detalle.getAt(0).get('estcla')+"'," +
		    					"'codfuefin':'"+detalle.getAt(0).get('codfuefin')+"'}";
		    		for(var i=1; i<detalle.getCount(); i++){
		    			if(nuevo!=detalle.getAt(i).get('numsol')){
		    				nuevo = detalle.getAt(i).get('numsol');
		    				cadjson += ",{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','numsol':'"+nuevo+"'," +
				    					 "'estordcom':'"+estordcom+"','coduniadm':'"+detalle.getAt(i).get('coduniadm')+"'," +
				    					 "'codestpro1':'"+detalle.getAt(i).get('codestpro1')+"','codestpro2':'"+detalle.getAt(i).get('codestpro2')+"'," +
				    					 "'codestpro3':'"+detalle.getAt(i).get('codestpro3')+"','codestpro4':'"+detalle.getAt(i).get('codestpro4')+"'," +
				    					 "'codestpro5':'"+detalle.getAt(i).get('codestpro5')+"','estcla':'"+detalle.getAt(i).get('estcla')+"'," +
				    					 "'codfuefin':'"+detalle.getAt(i).get('codfuefin')+"'}";
		    			}
		    		}
		    	}
		    	cadjson += "],'detallesOrdenCompra':[";
		    	if(estcondat=='B'){
		    		stBieSer = gridBienes.getStore();
				   	stBieSer.each(function (reBien){
				   		codigo = reBien.get('codart');
				   		numsol = reBien.get('numsol');
				    	if(numDetalle==0){
				    		cadjson +="{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','codart':'"+trim(reBien.get('codart'))+"'," +
				    				   "'unidad':'"+reBien.get('modalidad')+"','canart':'"+reBien.get('canart')+"','preuniart':'"+reBien.get('preuniart')+"'," +
				    				   "'monsubart':'"+reBien.get('monsubart')+"','montotart':'"+reBien.get('montotart')+"'," +
				    				   "'numsol':'"+numsol+"','coduniadm':'"+reBien.get('coduniadm')+"','codestpro1':'"+reBien.get('codestpro1')+"'," +
				    				   "'codestpro2':'"+reBien.get('codestpro2')+"','codestpro3':'"+reBien.get('codestpro3')+"'," +
				    				   "'codestpro4':'"+reBien.get('codestpro4')+"','codestpro5':'"+reBien.get('codestpro5')+"'," +
				    				   "'estcla':'"+reBien.get('estcla')+"','codfuefin':'"+reBien.get('codfuefin')+"'}"; 
				        }
				        else{
							cadjson +=",{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','codart':'"+trim(reBien.get('codart'))+"'," +
				    					"'unidad':'"+reBien.get('modalidad')+"','canart':'"+reBien.get('canart')+"','preuniart':'"+reBien.get('preuniart')+"'," +
				    					"'monsubart':'"+reBien.get('monsubart')+"','montotart':'"+reBien.get('montotart')+"'," +
				    					"'numsol':'"+numsol+"','coduniadm':'"+reBien.get('coduniadm')+"','codestpro1':'"+reBien.get('codestpro1')+"'," +
				    					"'codestpro2':'"+reBien.get('codestpro2')+"','codestpro3':'"+reBien.get('codestpro3')+"'," +
				    					"'codestpro4':'"+reBien.get('codestpro4')+"','codestpro5':'"+reBien.get('codestpro5')+"'," +
				    					"'estcla':'"+reBien.get('estcla')+"','codfuefin':'"+reBien.get('codfuefin')+"'}";
				        }
				        numDetalle++;
					});	
				}
				else{
					stBieSer = gridServicios.getStore();
					stBieSer.each(function (reServicio){
						var codigo = reServicio.get('codser');
						var numsol = reServicio.get('numsol');
						if(numDetalle==0){
							cadjson +="{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','codser':'"+trim(reServicio.get('codser'))+"'," +
									   "'canser':'"+reServicio.get('canser')+"','monuniser':'"+reServicio.get('monuniser')+"'," +
									   "'monsubser':'"+reServicio.get('monsubser')+"','montotser':'"+reServicio.get('montotser')+"'," +
									   "'numsol':'"+reServicio.get('numsol')+"','coduniadm':'"+reServicio.get('coduniadm')+"'," +
									   "'codestpro1':'"+reServicio.get('codestpro1')+"','codestpro2':'"+reServicio.get('codestpro2')+"'," +
									   "'codestpro3':'"+reServicio.get('codestpro3')+"','codestpro4':'"+reServicio.get('codestpro4')+"'," +
									   "'codestpro5':'"+reServicio.get('codestpro5')+"','estcla':'"+reServicio.get('estcla')+"'," +
									   "'codfuefin':'"+reServicio.get('codfuefin')+"'}";
				        }
				        else{
				            cadjson +=",{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','codser':'"+trim(reServicio.get('codser'))+"'," +
										"'canser':'"+reServicio.get('canser')+"','monuniser':'"+reServicio.get('monuniser')+"'," +
										"'monsubser':'"+reServicio.get('monsubser')+"','montotser':'"+reServicio.get('montotser')+"'," +
										"'numsol':'"+reServicio.get('numsol')+"','coduniadm':'"+reServicio.get('coduniadm')+"'," +
										"'codestpro1':'"+reServicio.get('codestpro1')+"','codestpro2':'"+reServicio.get('codestpro2')+"'," +
										"'codestpro3':'"+reServicio.get('codestpro3')+"','codestpro4':'"+reServicio.get('codestpro4')+"'," +
										"'codestpro5':'"+reServicio.get('codestpro5')+"','estcla':'"+reServicio.get('estcla')+"'," +
										"'codfuefin':'"+reServicio.get('codfuefin')+"'}";
				        }
				        numDetalle++;
				    });
				}
		    	cadjson += "],'detallesCargos':[";
			   	stCargos = gridCreditos.getStore();
			   	if(stCargos.getCount()!=0){
			   		var numCargos = 0;
			   		stCargos.each(function (reCargos){
			   			if(numCargos==0){
				    		cadjson +="{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','numsol':'"+reCargos.get('numsol')+"'," +
				    				   "'codcar':'"+reCargos.get('codcar')+"','monbasimp':'"+reCargos.get('basimp')+"'," +
				    				   "'monimp':'"+reCargos.get('moncar')+"','monto':'"+reCargos.get('totcar')+"'," +
				    				   "'codestpro1':'"+reCargos.get('codestpro1')+"','codestpro2':'"+reCargos.get('codestpro2')+"'," +
				    				   "'codestpro3':'"+reCargos.get('codestpro3')+"','codestpro4':'"+reCargos.get('codestpro4')+"'," +
				    				   "'codestpro5':'"+reCargos.get('codestpro5')+"','estcla':'"+reCargos.get('estcla')+"'," +
				    				   "'codfuefin':'"+reCargos.get('codfuefin')+"','formula':'"+reCargos.get('formula')+"'"; 
				        }
				        else{
							cadjson +=",{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','numsol':'"+reCargos.get('numsol')+"'," +
							            "'codcar':'"+reCargos.get('codcar')+"','monbasimp':'"+reCargos.get('basimp')+"'," +
							            "'monimp':'"+reCargos.get('moncar')+"','monto':'"+reCargos.get('totcar')+"'," +
							            "'codestpro1':'"+reCargos.get('codestpro1')+"','codestpro2':'"+reCargos.get('codestpro2')+"'," +
							            "'codestpro3':'"+reCargos.get('codestpro3')+"','codestpro4':'"+reCargos.get('codestpro4')+"'," +
							            "'codestpro5':'"+reCargos.get('codestpro5')+"','estcla':'"+reCargos.get('estcla')+"'," +
							            "'codfuefin':'"+reCargos.get('codfuefin')+"','formula':'"+reCargos.get('formula')+"'";
				        }
			   			if(estcondat=='B'){
			   				cadjson += ",'codart':'"+trim(reCargos.get('codigo'))+"'}";
			   			}
			   			else{
			   				cadjson += ",'codser':'"+trim(reCargos.get('codigo'))+"'}";
			   			}
			   			numCargos++;
			   		});
			   	}
	    		cadjson += "],'detallesCuentasGastos':[";
	    		var stCuentas = gridCuentas.getStore();
		    	var numDetCue = 0;
		    	if(stCargos.getCount()!=0){
			    	stCuentas.each(function (reCuentas){
			    		if(numDetCue==0){
		        			cadjson += "{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','spg_cuenta':'"+reCuentas.get('spg_cuenta')+"'," +
		        						"'monto':'"+reCuentas.get('monto')+"','codfuefin':'"+reCuentas.get('codfuefin')+"'," +
		        						"'codestpro1':'"+reCuentas.get('codestpro1')+"','codestpro2':'"+reCuentas.get('codestpro2')+"'," +
		        						"'codestpro3':'"+reCuentas.get('codestpro3')+"','codestpro4':'"+reCuentas.get('codestpro4')+"'," +
		        						"'codestpro5':'"+reCuentas.get('codestpro5')+"','estcla':'"+reCuentas.get('estcla')+"'}";
		        		}
		        		else{
		        			cadjson += ",{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','spg_cuenta':'"+reCuentas.get('spg_cuenta')+"'," +
		        				         "'monto':'"+reCuentas.get('monto')+"','codfuefin':'"+reCuentas.get('codfuefin')+"'," +
		        				         "'codestpro1':'"+reCuentas.get('codestpro1')+"','codestpro2':'"+reCuentas.get('codestpro2')+"'," +
		        				         "'codestpro3':'"+reCuentas.get('codestpro3')+"','codestpro4':'"+reCuentas.get('codestpro4')+"'," +
		        				         "'codestpro5':'"+reCuentas.get('codestpro5')+"','estcla':'"+reCuentas.get('estcla')+"'}";
		        		}
		        		numDetCue++;
			    	});
		    	}
		    	cadjson += "],'detallesSolicitudCargos':[";
		    	var stCueCre = gridCuentasCreditos.getStore();
		    	var numDetCueCre = 0;
		    	if(stCueCre.getCount()!=0){
		    		stCueCre.each(function (reCueCre){
			    		if(numDetCueCre==0){
		        			cadjson += "{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','codcar':'"+reCueCre.get('codcar')+"'," +
										"'spg_cuenta':'"+reCueCre.get('spg_cuenta')+"','codfuefin':'"+reCueCre.get('codfuefin')+"'," +
										"'formula':'"+reCueCre.get('formula')+"','monto':'"+reCueCre.get('monto')+"'," +
										"'codestpro1':'"+reCueCre.get('codestpro1')+"','numsol':'"+reCueCre.get('numsol')+"'," +
										"'codestpro2':'"+reCueCre.get('codestpro2')+"','codestpro3':'"+reCueCre.get('codestpro3')+"'," +
										"'codestpro4':'"+reCueCre.get('codestpro4')+"','codestpro5':'"+reCueCre.get('codestpro5')+"'," +
										"'estcla':'"+reCueCre.get('estcla')+"'}";
		        		}
		        		else{
		        			cadjson += ",{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','codcar':'"+reCueCre.get('codcar')+"'," +
		        						 "'spg_cuenta':'"+reCueCre.get('spg_cuenta')+"','codfuefin':'"+reCueCre.get('codfuefin')+"'," +
		        						 "'formula':'"+reCueCre.get('formula')+"','monto':'"+reCueCre.get('monto')+"'," +
		        						 "'codestpro1':'"+reCueCre.get('codestpro1')+"','numsol':'"+reCueCre.get('numsol')+"'," +
		        						 "'codestpro2':'"+reCueCre.get('codestpro2')+"','codestpro3':'"+reCueCre.get('codestpro3')+"'," +
		        						 "'codestpro4':'"+reCueCre.get('codestpro4')+"','codestpro5':'"+reCueCre.get('codestpro5')+"'," +
		        						 "'estcla':'"+reCueCre.get('estcla')+"'}";
		        		}
		        		numDetCueCre++;
			    	});
		    	}
		    	cadjson += "]}";
		    }
		   
			try{
		    	var objjson = Ext.util.JSON.decode(cadjson);
		        if (typeof(objjson) == 'object') {
		        	var parametros = 'ObjSon=' + cadjson;
		            Ext.Ajax.request({
		            	url : '../../controlador/soc/sigesp_ctr_soc_registro_orden_compra.php',
		                params : parametros,
		                method: 'POST',
		                success: function ( result, request){
			            	datos = result.responseText;
							Ext.Msg.hide();
							var datajson = eval('(' + datos + ')');
							if(datajson.raiz.valido==true)
							{	
								Ext.MessageBox.alert('Mensaje', datajson.raiz.mensaje);
								irCancelar();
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
	
	function irEliminar(){
		
		function respuesta(btn){
			if(btn=='yes'){
				var tbadm='0';
				if(tbadministrativo){
					tbadm='1';
				}
				var cadjson = "{'operacion':'eliminar','codsis':'SOC','nomven':'sigesp_vis_soc_registro_orden_compra.html','permisoAdm':'"+tbadm+"',"+getJsonFormulario(fromRegistroOrdenCompra);
				var numordcom  = Ext.getCmp('numordcom').getValue();
			    var coduniadm  = Ext.getCmp('coduniadm').getValue();
			    var codestpro1 = Ext.getCmp('codestpro1').getValue();
			    var codestpro2 = Ext.getCmp('codestpro2').getValue();
			    var codestpro3 = Ext.getCmp('codestpro3').getValue();
			    var codestpro4 = Ext.getCmp('codestpro4').getValue();
			    var codestpro5 = Ext.getCmp('codestpro5').getValue();
			    var estcla     = Ext.getCmp('estcla').getValue();
			    var estcondat  = Ext.getCmp('estcondat').getValue();
			    var estordcom  = Ext.getCmp('estcom').getValue();
			    var codfuefin  = Ext.getCmp('codfuefin').getValue();
			    var numDetalle = 0;
			    cadjson += ",'detalleSep':[";		    
			    var stCuentas = gridCuentas.getStore();
    
		    	if(Ext.getCmp('entro').getValue()==1){
		    		if(Ext.getCmp('estcondat').getValue()=='B'){
		    			var detalle = gridBienes.getStore();
		    		}
		    		else{
		    			var detalle = gridServicios.getStore();
		    		}
		    		var nuevo = detalle.getAt(0).get('numsol');
		    		cadjson += "{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','numsol':'"+nuevo+"'," +
		    						"'estordcom':'"+estordcom+"','coduniadm':'"+detalle.getAt(0).get('coduniadm')+"'," +
		    						"'codestpro1':'"+detalle.getAt(0).get('codestpro1')+"','codestpro2':'"+detalle.getAt(0).get('codestpro2')+"'," +
		    						"'codestpro3':'"+detalle.getAt(0).get('codestpro3')+"','codestpro4':'"+detalle.getAt(0).get('codestpro4')+"'," +
		    						"'codestpro5':'"+detalle.getAt(0).get('codestpro5')+"','estcla':'"+detalle.getAt(0).get('estcla')+"'," +
		    						"'codfuefin':'"+detalle.getAt(0).get('codfuefin')+"'}";
		    		for(var i=1; i<detalle.getCount(); i++){
		    			if(nuevo!=detalle.getAt(i).get('numsol')){
		    				nuevo = detalle.getAt(i).get('numsol');
		    				cadjson += ",{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','numsol':'"+nuevo+"'," +
				    						"'estordcom':'"+estordcom+"','coduniadm':'"+detalle.getAt(i).get('coduniadm')+"'," +
				    						"'codestpro1':'"+detalle.getAt(i).get('codestpro1')+"','codestpro2':'"+detalle.getAt(i).get('codestpro2')+"'," +
				    						"'codestpro3':'"+detalle.getAt(i).get('codestpro3')+"','codestpro4':'"+detalle.getAt(i).get('codestpro4')+"'," +
				    						"'codestpro5':'"+detalle.getAt(i).get('codestpro5')+"','estcla':'"+detalle.getAt(i).get('estcla')+"'," +
				    						"'codfuefin':'"+detalle.getAt(i).get('codfuefin')+"'}";
		    			}
		    		}
		    	}
		    	cadjson += "],'detallesOrdenCompra':[";
		    	if(estcondat=='B'){
		    		stBieSer = gridBienes.getStore();
				   	stBieSer.each(function (reBien){
				   		codigo = reBien.get('codart');
				   		numsol = reBien.get('numsol');
				    	if(numDetalle==0){
				    		cadjson +="{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','codart':'"+trim(reBien.get('codart'))+"'," +
				    						"'unidad':'"+reBien.get('modalidad')+"','canart':'"+reBien.get('canart')+"','preuniart':'"+reBien.get('preuniart')+"'," +
				    						"'monsubart':'"+reBien.get('monsubart')+"','montotart':'"+reBien.get('montotart')+"'," +
				    						"'numsol':'"+numsol+"','coduniadm':'"+reBien.get('coduniadm')+"','codestpro1':'"+reBien.get('codestpro1')+"'," +
				                      		"'codestpro2':'"+reBien.get('codestpro2')+"','codestpro3':'"+reBien.get('codestpro3')+"'," +
				                      		"'codestpro4':'"+reBien.get('codestpro4')+"','codestpro5':'"+reBien.get('codestpro5')+"'," +
				                      		"'estcla':'"+reBien.get('estcla')+"','codfuefin':'"+reBien.get('codfuefin')+"'}"; 
				        }
				        else{
							cadjson +=",{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','codart':'"+trim(reBien.get('codart'))+"'," +
				    						"'unidad':'"+reBien.get('modalidad')+"','canart':'"+reBien.get('canart')+"','preuniart':'"+reBien.get('preuniart')+"'," +
				    						"'monsubart':'"+reBien.get('monsubart')+"','montotart':'"+reBien.get('montotart')+"'," +
				    						"'numsol':'"+numsol+"','coduniadm':'"+reBien.get('coduniadm')+"','codestpro1':'"+reBien.get('codestpro1')+"'," +
				                      		"'codestpro2':'"+reBien.get('codestpro2')+"','codestpro3':'"+reBien.get('codestpro3')+"'," +
				                      		"'codestpro4':'"+reBien.get('codestpro4')+"','codestpro5':'"+reBien.get('codestpro5')+"'," +
				                      		"'estcla':'"+reBien.get('estcla')+"','codfuefin':'"+reBien.get('codfuefin')+"'}";
				        }
				        numDetalle++;
					});
				}
				else{
					stBieSer = gridServicios.getStore();
					stBieSer.each(function (reServicio){
						var codigo = reServicio.get('codser');
						var numsol = reServicio.get('numsol');
						if(numDetalle==0){
							cadjson +="{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','codser':'"+trim(reServicio.get('codser'))+"'," +
											"'canser':'"+reServicio.get('canser')+"','monuniser':'"+reServicio.get('monuniser')+"'," +
											"'monsubser':'"+reServicio.get('monsubser')+"','montotser':'"+reServicio.get('montotser')+"'," +
											"'numsol':'"+reServicio.get('numsol')+"','coduniadm':'"+reServicio.get('coduniadm')+"'," +
											"'codestpro1':'"+reServicio.get('codestpro1')+"','codestpro2':'"+reServicio.get('codestpro2')+"'," +
											"'codestpro3':'"+reServicio.get('codestpro3')+"','codestpro4':'"+reServicio.get('codestpro4')+"'," +
											"'codestpro5':'"+reServicio.get('codestpro5')+"','estcla':'"+reServicio.get('estcla')+"'," +
											"'codfuefin':'"+reServicio.get('codfuefin')+"'}";
				        }
				        else{
				            cadjson +=",{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','codser':'"+trim(reServicio.get('codser'))+"'," +
											"'canser':'"+reServicio.get('canser')+"','monuniser':'"+reServicio.get('monuniser')+"'," +
											"'monsubser':'"+reServicio.get('monsubser')+"','montotser':'"+reServicio.get('montotser')+"'," +
											"'numsol':'"+reServicio.get('numsol')+"','coduniadm':'"+reServicio.get('coduniadm')+"'," +
											"'codestpro1':'"+reServicio.get('codestpro1')+"','codestpro2':'"+reServicio.get('codestpro2')+"'," +
											"'codestpro3':'"+reServicio.get('codestpro3')+"','codestpro4':'"+reServicio.get('codestpro4')+"'," +
											"'codestpro5':'"+reServicio.get('codestpro5')+"','estcla':'"+reServicio.get('estcla')+"'," +
											"'codfuefin':'"+reServicio.get('codfuefin')+"'}";
				        }
				        numDetalle++;
				    });
				}
		    	cadjson += "],'detallesCargos':[";
			   	stCargos = gridCreditos.getStore();
			   	if(stCargos.getCount()!=0){
			   		var numCargos = 0;
			   		stCargos.each(function (reCargos){
			   			if(numCargos==0){
				    		cadjson +="{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','numsol':'"+reCargos.get('numsol')+"'," +
				    						"'codcar':'"+reCargos.get('codcar')+"','monbasimp':'"+reCargos.get('basimp')+"'," +
				    						"'monimp':'"+reCargos.get('moncar')+"','monto':'"+reCargos.get('totcar')+"'," +
				    						"'codestpro1':'"+reCargos.get('codestpro1')+"','codestpro2':'"+reCargos.get('codestpro2')+"'," +
				    						"'codestpro3':'"+reCargos.get('codestpro3')+"','codestpro4':'"+reCargos.get('codestpro4')+"'," +
				    						"'codestpro5':'"+reCargos.get('codestpro5')+"','estcla':'"+reCargos.get('estcla')+"'," +
				    						"'codfuefin':'"+reCargos.get('codfuefin')+"','formula':'"+reCargos.get('formula')+"'"; 
				        }
				        else{
							cadjson +=",{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','numsol':'"+reCargos.get('numsol')+"'," +
											"'codcar':'"+reCargos.get('codcar')+"','monbasimp':'"+reCargos.get('basimp')+"'," +
				    						"'monimp':'"+reCargos.get('moncar')+"','monto':'"+reCargos.get('totcar')+"'," +
				    						"'codestpro1':'"+reCargos.get('codestpro1')+"','codestpro2':'"+reCargos.get('codestpro2')+"'," +
				    						"'codestpro3':'"+reCargos.get('codestpro3')+"','codestpro4':'"+reCargos.get('codestpro4')+"'," +
				    						"'codestpro5':'"+reCargos.get('codestpro5')+"','estcla':'"+reCargos.get('estcla')+"'," +
				    						"'codfuefin':'"+reCargos.get('codfuefin')+"','formula':'"+reCargos.get('formula')+"'";
				        }
			   			if(estcondat=='B'){
			   				cadjson += ",'codart':'"+trim(reCargos.get('codigo'))+"'}";
			   			}
			   			else{
			   				cadjson += ",'codser':'"+trim(reCargos.get('codigo'))+"'}";
			   			}
			   			numCargos++;
			   		});
			   	}
	    		cadjson += "],'detallesCuentasGastos':[";
	    		var stCuentas = gridCuentas.getStore();
		    	var numDetCue = 0;
		    	stCuentas.each(function (reCuentas){
		    		if(numDetCue==0){
	        			cadjson += "{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','spg_cuenta':'"+reCuentas.get('spg_cuenta')+"'," +
	        							"'monto':'"+reCuentas.get('monto')+"','codfuefin':'"+reCuentas.get('codfuefin')+"'," +
	        							"'codestpro1':'"+reCuentas.get('codestpro1')+"','codestpro2':'"+reCuentas.get('codestpro2')+"'," +
	        							"'codestpro3':'"+reCuentas.get('codestpro3')+"','codestpro4':'"+reCuentas.get('codestpro4')+"'," +
	        							"'codestpro5':'"+reCuentas.get('codestpro5')+"','estcla':'"+reCuentas.get('estcla')+"'}";
	        		}
	        		else{
	        			cadjson += ",{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','spg_cuenta':'"+reCuentas.get('spg_cuenta')+"'," +
	        							"'monto':'"+reCuentas.get('monto')+"','codfuefin':'"+reCuentas.get('codfuefin')+"'," +
	        							"'codestpro1':'"+reCuentas.get('codestpro1')+"','codestpro2':'"+reCuentas.get('codestpro2')+"'," +
	        							"'codestpro3':'"+reCuentas.get('codestpro3')+"','codestpro4':'"+reCuentas.get('codestpro4')+"'," +
	        							"'codestpro5':'"+reCuentas.get('codestpro5')+"','estcla':'"+reCuentas.get('estcla')+"'}";
	        		}
	        		numDetCue++;
		    	});
		    	cadjson += "],'detallesSolicitudCargos':[";
		    	var stCueCre = gridCuentasCreditos.getStore();
		    	var numDetCueCre = 0;
		    	if(stCueCre.getCount()==0){
		    		cadjson += "]}";
		    	}
		    	else{
		    		stCueCre.each(function (reCueCre){
			    		if(numDetCueCre==0){
			    			cadjson += "{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','codcar':'"+reCueCre.get('codcar')+"'," +
											"'spg_cuenta':'"+reCueCre.get('spg_cuenta')+"','codfuefin':'"+reCueCre.get('codfuefin')+"'," +
											"'formula':'"+reCueCre.get('formula')+"','monto':'"+reCueCre.get('monto')+"'," +
											"'codestpro1':'"+reCueCre.get('codestpro1')+"','numsol':'"+reCueCre.get('numsol')+"'," +
											"'codestpro2':'"+reCueCre.get('codestpro2')+"','codestpro3':'"+reCueCre.get('codestpro3')+"'," +
											"'codestpro4':'"+reCueCre.get('codestpro4')+"','codestpro5':'"+reCueCre.get('codestpro5')+"'," +
											"'estcla':'"+reCueCre.get('estcla')+"'}";
		        		}
		        		else{
		        			cadjson += ",{'numordcom':'"+numordcom+"','estcondat':'"+estcondat+"','codcar':'"+reCueCre.get('codcar')+"'," +
											"'spg_cuenta':'"+reCueCre.get('spg_cuenta')+"','codfuefin':'"+reCueCre.get('codfuefin')+"'," +
											"'formula':'"+reCueCre.get('formula')+"','monto':'"+reCueCre.get('monto')+"'," +
											"'codestpro1':'"+reCueCre.get('codestpro1')+"','numsol':'"+reCueCre.get('numsol')+"'," +
											"'codestpro2':'"+reCueCre.get('codestpro2')+"','codestpro3':'"+reCueCre.get('codestpro3')+"'," +
											"'codestpro4':'"+reCueCre.get('codestpro4')+"','codestpro5':'"+reCueCre.get('codestpro5')+"'," +
											"'estcla':'"+reCueCre.get('estcla')+"'}";
		        		}
		        		numDetCueCre++;
			    	});
		    		cadjson += "]}";
		    	}
				try {
					var objjson = Ext.util.JSON.decode(cadjson);
					if (typeof(objjson) == 'object') {
						var parametros = 'ObjSon=' + cadjson;
						Ext.Ajax.request({
							url : '../../controlador/soc/sigesp_ctr_soc_registro_orden_compra.php',
							params : parametros,
							method: 'POST',
							success: function ( result, request){
								datos = result.responseText;
								Ext.Msg.hide();
								var datajson = eval('(' + datos + ')');
								if(datajson.raiz.valido==true)
								{	
									Ext.MessageBox.alert('Mensaje', datajson.raiz.mensaje);
									irCancelar();
								}
								else
								{
									Ext.MessageBox.alert('Error', datajson.raiz.mensaje);
								}							
							}//fin del success	
						});//fin del ajax request
					}
				}
				catch(e){
					alert('error'+e);
				}
			}
		}	
		if(Actualizar){
			if(Ext.getCmp('estapro').getValue()=='1'){
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'La Orden de Compra ha sido aprobada, No puede ser eliminada!!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
			else{
//				if(tbadministrativo){
					Ext.MessageBox.confirm('Confirmar', '&#191;Desea eliminar este registro&#63;', respuesta);
//				}
//				else{
//					var myJSONObject = {
//							"operacion":"buscarUltimoNumero",
//							'tipo'     :Ext.getCmp('estcondat').getValue()
//					};
//					var ObjSon=Ext.util.JSON.encode(myJSONObject);
//					var parametros ='ObjSon='+ObjSon;
//					Ext.Ajax.request({
//						url : '../../controlador/soc/sigesp_ctr_soc_registro_orden_compra.php',
//						params : parametros,
//						method: 'POST',
//						success: function ( result, request) { 
//							var codigo = result.responseText;
//							if(trim(codigo)==trim(Ext.getCmp('numordcom').getValue())){
//								Ext.MessageBox.confirm('Confirmar', '&#191;Desea eliminar este registro&#63;', respuesta);
//							}
//							else{
//								Ext.Msg.show({
//									title:'Mensaje',
//									msg: 'La Orden de Compra no puede ser Eliminada, no es el último archivo registrado!!!',
//									buttons: Ext.Msg.OK,
//									icon: Ext.MessageBox.ERROR
//								});
//							}
//						},
//						failure: function ( result, request){ 
//								Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
//						}
//					});
//				}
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
	
	function MostrarModalidad(valor){
		if(valor=='D'){
			return 'Detal';
		}
		else if(valor=='M'){
			return 'Mayor';
		}
	}
	
	function MostrarUnidad(valor){
		if(valor=='D'){
			return formatoNumericoMostrar(1,2,'.',',','','','-','');
		}
		else if(valor=='M'){
			return formatoNumericoMostrar(12,2,'.',',','','','-','');
		}
		else
			return valor;
	}

function irImprimir(){
	var myJSONObject = {
			"operacion"   : "buscarFormato",
			'codsis'	  : 'SOC',
			'seccion'     : 'REPORTE',
			'entry'       : 'FORMATO_SOC',
		};	
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: '../../controlador/sep/sigesp_ctr_sep_solicitud.php',
		params: parametros,
		method: 'POST',
		success: function (result, request) { 
			var formato = result.responseText;	
			if(formato != "") {    
				var numordcom  = Ext.getCmp('numordcom').getValue();
				var tipord  = Ext.getCmp('estcondat').getValue();
				var JSONObject = 
				{
						'numordcom'      : numordcom,
						'tipord'      : tipord
				}
				var ObjSon = JSON.stringify(JSONObject);    
				window.open("reporte/"+formato+"?ObjSon="+ObjSon,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
			}
			else if (formato ==""){ // no esta validando porque tiene un formato por defecto
				Ext.Msg.show({
					title:'Debe existir un Documento para Imprimir',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
		},
		failure: function (result, request){ 
			Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});	
}