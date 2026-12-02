/**
 * @fecha de creaciÃƒÂ³n: 05-11-2012

 */
var plSolicitud = null;
var formVentanaCatalogo = null;
var gridConceptos = null;
var gridBienes = null;  
var gridServicios = null;
var gridCreditos = null;
var gridCuentasCreditos = null;
var gridCuentas = null;
var botCreAsiBie = null;
Actualizar=null;
barraherramienta  = true;

Ext.onReady(function(){
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	// -------------------------------------------------------------------------------------------------------------------------
	
	//Inicio de la funcion AcumularTotales
	function HabilitarDestino(Selecciondo){
		switch (Selecciondo) {
		case 'B':
			Ext.getCmp('tipo_destino').disable();
			break;
		case 'S':
			Ext.getCmp('tipo_destino').disable();
			break;
		case 'O':
			Ext.getCmp('tipo_destino').enable();
			break;
		//fin de la funcion
		}
	}
	
	//-----------------------------------------------------------------------------------------------
	
	//funcion para obtner el permiso del usuario
	function obtenerpermiso(){
		valor=!(tbadministrativo);
		Ext.getCmp('numsol').setDisabled(valor);
	}

	//-----------------------------------------------------------------------------------------------
	
	//funciones para validar si la cuenta no esta asociada al gasto
	function validarCuentaGasto(dato){
		if(dato){
			return false;
		}else{
		return true;
		}
	}
	function Celdas(dato2){
		if(dato2 !=0){
			return true;
		}else{
			return false;
		}
	}
	//fin de funciones para validar la cuenta asociada al gasto
	
	//-----------------------------------------------------------------------------------------------
	
	//creacion del boton crear asiento
	botCreAsiBie = new Ext.Button({
		id: 'botcreasibie',
		style:'position:absolute;left:10px;top:750px',
		text: "<H1 align='center'>Crear Asiento</H1>",
		listeners:{// Comienzo de boton
			'click' : function(){
					var aux = formatoNumericoMostrar(0,2,'.',',','','','-','');
					var valido = true;
					var valor = Ext.util.Format.substr(Ext.getCmp('codtipsol').getValue(),2,1);
					if(valor=='B'){	        	
						var stBienes = gridBienes.getStore(); //colocando en la variable el store de gridBienes										
						if (stBienes.getCount() == 0){
							Ext.Msg.show({
								title:'Mensaje',													
								msg: 'Debe Tener al menos un Bien y/o Material en la grid de Bienes',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.INFO
							});															
						} 
						//Si hay mas de un registro en la grid, muestra las grid de cuentas y cuentas creditos y los totales
						else{                                   // y si el precio y la cantidad del bien son mayores a cero.
							for(var i=0;i<stBienes.getCount();i++){
								var bien = stBienes.getAt(i);
								if(bien.get('subtotalart')==aux){
									Ext.Msg.show({
										title:'Mensaje',
										msg: 'El Precio y la Cantidad del Artículo '+bien.get('codart')+', deben ser mayor a cero',
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.ERROR
									});
									valido = false;
								}
								else if(bien.get('subtotalart')==undefined){
									Ext.Msg.show({
										title:'Mensaje',
										msg: 'Debe completar los campos Precio y Cantidad del Artículo '+bien.get('codart'),
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.ERROR
									});
									valido = false;
								}
								else if((bien.get('spg_cuenta')=="")||(bien.get('estructura')=="")||(bien.get('estsol')=="")){
									Ext.Msg.show({
										title:'Mensaje',
										msg: 'El bien '+bien.get('codart')+', debe tener una cuenta y estructura valida',
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.ERROR
									});
									valido=false;									
								}
							}
							if(valido){
								gridCuentasCreditos.store.removeAll();
								gridCuentas.store.removeAll();
								limpiarFormulario(formVentanaCatalogo);
								GridMostrarTablaCuentaCredito();
								var arrRegistro = gridBienes.getStore();
								var arrCuentas = gridCuentas.getStore();
								var reCuentas = Ext.data.Record.create([
								      {name: 'estructura'},
									  {name: 'spg_cuenta'},
									  {name: 'monto'},
							    ]);
								stBienes.each(function (registrogrid){
									var bienesInt = new reCuentas({
										'estructura':registrogrid.get('estructura'),
										'spg_cuenta':registrogrid.get('spg_cuenta'),
										'monto'     :registrogrid.get('subtotalart'),
										'codestpro1':registrogrid.get('codestpro1'),
										'codestpro2':registrogrid.get('codestpro2'),
										'codestpro3':registrogrid.get('codestpro3'),
										'codestpro4':registrogrid.get('codestpro4'),
										'codestpro5':registrogrid.get('codestpro5'),
										'estcla'    :registrogrid.get('estcla'),
										'codfuefin' :registrogrid.get('codfuefin')
									});
									 var arregloval = new Array();
									 arregloval[0]='codestpro1';
									 arregloval[1]='codestpro2';
									 arregloval[2]='codestpro3';
									 arregloval[3]='codestpro4';
									 arregloval[4]='codestpro5';
									 arregloval[5]='estcla';
									 arregloval[6]='codfuefin';
									 arregloval[7]='spg_cuenta';
									//valido que no existe en la grid de Cuentas para poder insertar
									if(validarExistenciaArrayGrid(bienesInt,gridCuentas,arregloval,arregloval)){
										gridCuentas.store.insert(0,bienesInt);	
									}
									else{ //sino agrupo
										var monto1 = 0.0;
										gridCuentas.store.each(function (registro){
											if(registro.get('spg_cuenta')==registrogrid.get('spg_cuenta')){
												var montouno = registro.get('monto');
												montouno = parseFloat(ue_formato_operaciones(montouno));
												var montodos = registrogrid.get('subtotalart');
												montodos = parseFloat(ue_formato_operaciones(montodos));
												var montototal = montouno + montodos;
												registro.set('monto',formatoNumericoMostrar(montototal,2,'.',',','','','-',''));
												monto1 = montodos + monto1;				
											}
										})
									} 
								})													 
								var reCuentas = Ext.data.Record.create([
								      {name: 'spg_cuenta'},
									  {name: 'credito'},
									  {name: 'moncar'},
									  {name: 'estructura'},
	                       		]);
								var stCargos = gridCreditos.getStore();
								//Recorro la grid de Creditos
								if(stCargos.getCount()>0){
									stCargos.each(function (registrogrid){
										var cuentaInt = new reCuentas({
											'estructura':registrogrid.get('estructura'),
											'spg_cuenta':registrogrid.get('spg_cuenta'),
											'credito'   :registrogrid.get('codcar'),
											'moncar'    :registrogrid.get('moncar'),
											'formula'   :registrogrid.get('formula'),
											'codestpro1':registrogrid.get('codestpro1'),
											'codestpro2':registrogrid.get('codestpro2'),
											'codestpro3':registrogrid.get('codestpro3'),
											'codestpro4':registrogrid.get('codestpro4'),
											'codestpro5':registrogrid.get('codestpro5'),
											'estcla'    :registrogrid.get('estcla'),
											'codfuefin' :registrogrid.get('codfuefin')
										});
										//Comparo si se repite este campo en la grid de CuentasCreditos para poder insertar
										 var arregloval = new Array();
										 arregloval[0]='codestpro1';
										 arregloval[1]='codestpro2';
										 arregloval[2]='codestpro3';
										 arregloval[3]='codestpro4';
										 arregloval[4]='codestpro5';
										 arregloval[5]='estcla';
										 arregloval[6]='codfuefin';
										 arregloval[7]='spg_cuenta';
										var mx = 0;
										if(validarExistenciaArrayGrid(cuentaInt,gridCuentasCreditos,arregloval,arregloval)){ 
											gridCuentasCreditos.store.insert(0,cuentaInt);	
										}
										else{  //sino agrupo
											gridCuentasCreditos.store.each(function (regCuen){
												var montodos = registrogrid.get('moncar');
												var montototal = 0;
												if(regCuen.get('credito')==registrogrid.get('codcar')){	
													var montouno = regCuen.get('moncar');
													montouno = parseFloat(ue_formato_operaciones(montouno));
													montodos = parseFloat(ue_formato_operaciones(montodos));
													montototal = montouno + montodos;															    					 
													regCuen.set('moncar',formatoNumericoMostrar(montototal,2,'.',',','','','-',''));																		
												}
											})   				
										}	 
									})
								}													 
							}// fin del if valido															 
						}//fin del else
					}// fin del if de bienes
					else if(valor=='O'){
		 				var stConceptos = gridConceptos.getStore(); //colocando en la variable el store de gridBienes						
		 				if(stConceptos.getCount() == 0){																								
		 					Ext.Msg.show({
		 						title:'Mensaje',																	
		 						msg: 'Debe Tener al menos un concepto en la grid de Concepto',
		 						buttons: Ext.Msg.OK,
		 						icon: Ext.MessageBox.INFO
		 					});																
		 				}										
		 				//Si hay mas de un registro en la grid, muestra las grid de cuentas y cuentas creditos y los totales
		 				else{                                   // y si el precio y la cantidad del bien son mayores a cero.																   
		 					for(var i=0;i<stConceptos.getCount();i++){
		 						var concepto = stConceptos.getAt(i);
		 						if(concepto.get('subtotcon')==aux){
		 							Ext.Msg.show({
		 								title:'Mensaje',
		 								msg: 'El Precio y la Cantidad del Concepto '+concepto.get('codconsep')+', deben ser mayor a cero',
		 								buttons: Ext.Msg.OK,
		 								icon: Ext.MessageBox.ERROR
		 							});
		 							valido = false;
		 						}
		 						else if(concepto.get('subtotcon')==undefined){
									Ext.Msg.show({
										title:'Mensaje',
										msg: 'Debe completar los campos Precio y Cantidad del Concepto '+concepto.get('codconsep'),
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.ERROR
									});
									valido = false;
								}
		 						else if((concepto.get('spg_cuenta')=="")||(concepto.get('estructura')=="")||(concepto.get('estsol')=="")){
		 							Ext.Msg.show({
		 								title:'Mensaje',
		 								msg: 'El Concepto '+concepto.get('codconsep')+', debe tener una cuenta y estructura valida',
		 								buttons: Ext.Msg.OK,
		 								icon: Ext.MessageBox.ERROR
		 							});
		 							valido=false;									
		 						}			
		 					}																 
		 					if(valido){
		 						gridCuentasCreditos.store.removeAll();
								gridCuentas.store.removeAll();
								limpiarFormulario(formVentanaCatalogo);
		 						GridMostrarTablaCuentaCredito();						 
		 						var cuenta = null;
		 						var monto = null;
		 						var arrRegistro = gridConceptos.getStore();
		 						var arrCuentas = gridCuentas.getStore();
		 						var reCuentas = Ext.data.Record.create([																		
		 						      {name: 'estructura'},
									  {name: 'spg_cuenta'},
									  {name: 'monto'},											
								]);
		 						stConceptos.each(function (registrogrid){  
		 							var bienesInt = new reCuentas({
		 								'estructura':registrogrid.get('estructura'),
		 								'spg_cuenta':registrogrid.get('spg_cuenta'),
		 								'monto'     :registrogrid.get('subtotcon'),
		 								'codestpro1':registrogrid.get('codestpro1'),
										'codestpro2':registrogrid.get('codestpro2'),
										'codestpro3':registrogrid.get('codestpro3'),
										'codestpro4':registrogrid.get('codestpro4'),
										'codestpro5':registrogrid.get('codestpro5'),
										'estcla'    :registrogrid.get('estcla'),
										'codfuefin' :registrogrid.get('codfuefin')
		 							});
									 var arregloval = new Array();
									 arregloval[0]='codestpro1';
									 arregloval[1]='codestpro2';
									 arregloval[2]='codestpro3';
									 arregloval[3]='codestpro4';
									 arregloval[4]='codestpro5';
									 arregloval[5]='estcla';
									 arregloval[6]='codfuefin';
									 arregloval[7]='spg_cuenta';
		 							//valido que no existe en la grid de Cuentas para poder insertar
		 							if(validarExistenciaArrayGrid(bienesInt,gridCuentas,arregloval,arregloval)){
		 								gridCuentas.store.insert(0,bienesInt);	
		 							}
		 							else{ //sino agrupo
		 								var monto1 = 0.0;
		 								gridCuentas.store.each(function (registro){
		 									if(registro.get('spg_cuenta')==registrogrid.get('spg_cuenta')){
		 										var montouno = registro.get('monto');
		 										montouno = parseFloat(ue_formato_operaciones(montouno));
		 										var montodos = registrogrid.get('subtotcon');
		 										montodos = parseFloat(ue_formato_operaciones(montodos));
		 										var montototal = montouno + montodos;
		 										registro.set('monto',formatoNumericoMostrar(montototal,2,'.',',','','','-',''));
		 										monto1 = montouno + monto1;
		 									}
		 								})
		 							}
		 						})							 
		 						var reCuentas = Ext.data.Record.create([
		 						       {name: 'spg_cuenta'},
								       {name: 'credito'},
								 	   {name: 'moncar'},
									   {name: 'estructura'},
	                       		]);
		 						var stCargos = gridCreditos.getStore();
		 						//Recorro la grid de Creditos
		 						if(stCargos.getCount()>0){
		 							stCargos.each(function (registrogrid){
			 							var cuentaInt = new reCuentas({
			 								'estructura':registrogrid.get('estructura'),
			 								'spg_cuenta':registrogrid.get('spg_cuenta'),
			 								'credito'   :registrogrid.get('codcar'),
			 								'moncar'    :registrogrid.get('moncar'),
			 								'formula'   :registrogrid.get('formula'),
			 								'codestpro1':registrogrid.get('codestpro1'),
			 								'codestpro2':registrogrid.get('codestpro2'),
			 								'codestpro3':registrogrid.get('codestpro3'),
			 								'codestpro4':registrogrid.get('codestpro4'),
			 								'codestpro5':registrogrid.get('codestpro5'),
			 								'estcla'    :registrogrid.get('estcla'),
											'codfuefin' :registrogrid.get('codfuefin')
			 							});
										 var arregloval = new Array();
										 arregloval[0]='codestpro1';
										 arregloval[1]='codestpro2';
										 arregloval[2]='codestpro3';
										 arregloval[3]='codestpro4';
										 arregloval[4]='codestpro5';
										 arregloval[5]='estcla';
										 arregloval[6]='codfuefin';
										 arregloval[7]='spg_cuenta';
			 							//Comparo si se repite este campo en la grid de CuentasCreditos para poder insertar
			 							if(validarExistenciaArrayGrid(cuentaInt,gridCuentasCreditos,arregloval,arregloval)){ 
			 								gridCuentasCreditos.store.insert(0,cuentaInt);	
			 							}
			 							else{  //sino agrupo
			 								gridCuentasCreditos.store.each(function (regCuen){
			 									var montodos = registrogrid.get('moncar');
			 									var montototal = 0;
			 									if(regCuen.get('credito')==registrogrid.get('codcar')){	
			 										var montouno = regCuen.get('moncar');
			 										montouno = parseFloat(ue_formato_operaciones(montouno));
			 										montodos = parseFloat(ue_formato_operaciones(montodos));
			 										montototal = montouno + montodos;
			 										regCuen.set('moncar',formatoNumericoMostrar(montototal,2,'.',',','','','-',''));
			 									}				    				
			 								})													    				
			 							}																    			 
			 						})
		 						}													
		 					}// fin del if valido																												
		 				}//fin del else
		        	}// fin del if de concepto
					else if(valor=='S'){
		        		var stServicios = gridServicios.getStore(); //colocando en la variable el store de gridBienes
		        		if (stServicios.getCount() == 0){
		        			Ext.Msg.show({
		        				title:'Mensaje',
								msg: 'Debe Tener al menos un Servicio en la grid de Servicios',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.INFO
		        			});
		        		}										
		        		//Si hay mas de un registro en la grid, muestra las grid de cuentas y cuentas creditos y los totales
		        		else{                                   // y si el precio y la cantidad del bien son mayores a cero.
		        			for(var i=0;i<stServicios.getCount();i++){
		        				var servicio = stServicios.getAt(i);
		        				if(servicio.get('subtotser')==aux){
		        					Ext.Msg.show({
		        						title:'Mensaje',
		        						msg: 'El Precio y la Cantidad del Servicio '+servicio.get('codser')+', deben ser mayor a cero',
		        						buttons: Ext.Msg.OK,
		        						icon: Ext.MessageBox.ERROR
		        					});
		        					valido = false;
		        				}
		        				else if(servicio.get('subtotser')==undefined){
									Ext.Msg.show({
										title:'Mensaje',
										msg: 'Debe completar los campos Precio y Cantidad del Servicio '+servicio.get('codser'),
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.ERROR
									});
									valido = false;
								}
		        				else if((servicio.get('spg_cuenta')=="")||(servicio.get('estructura')=="")||(servicio.get('estsol')=="")){	
		        					Ext.Msg.show({
		        						title:'Mensaje',
		        						msg: 'El Servicio '+servicio.get('codser')+', debe tener una cuenta y estructura valida',
		        						buttons: Ext.Msg.OK,
		        						icon: Ext.MessageBox.ERROR
		        					});
		        					valido=false;									
		        				}
		        			}	
							if(valido){
								gridCuentasCreditos.store.removeAll();
								gridCuentas.store.removeAll();
								limpiarFormulario(formVentanaCatalogo);
								GridMostrarTablaCuentaCredito();
								var cuenta = null;
								var monto = null;
								var arrRegistro = gridBienes.getStore();
								var arrCuentas = gridCuentas.getStore();
								var reCuentas = Ext.data.Record.create([
								    {name: 'estructura'},
									{name: 'spg_cuenta'},
									{name: 'monto'},											
								]);
								stServicios.each(function (registrogrid){
									var bienesInt = new reCuentas({
										'estructura':registrogrid.get('estructura'),
										'spg_cuenta':registrogrid.get('spg_cuenta'),
										'monto'     :registrogrid.get('subtotser'),
										'codestpro1':registrogrid.get('codestpro1'),
										'codestpro2':registrogrid.get('codestpro2'),
										'codestpro3':registrogrid.get('codestpro3'),
										'codestpro4':registrogrid.get('codestpro4'),
										'codestpro5':registrogrid.get('codestpro5'),
										'estcla'    :registrogrid.get('estcla'),
										'codfuefin' :registrogrid.get('codfuefin')
									});
									 var arregloval = new Array();
									 arregloval[0]='codestpro1';
									 arregloval[1]='codestpro2';
									 arregloval[2]='codestpro3';
									 arregloval[3]='codestpro4';
									 arregloval[4]='codestpro5';
									 arregloval[5]='estcla';
									 arregloval[6]='codfuefin';
									 arregloval[7]='spg_cuenta';
									//valido que no existe en la grid de Cuentas para poder insertar
									if(validarExistenciaArrayGrid(bienesInt,gridCuentas,arregloval,arregloval)){
										gridCuentas.store.insert(0,bienesInt);	
									}
									else{ //sino agrupo
										var monto1 = 0.0;
										gridCuentas.store.each(function (registro){
											if(registro.get('spg_cuenta')==registrogrid.get('spg_cuenta')){
												var montouno = registro.get('monto');
												montouno = parseFloat(ue_formato_operaciones(montouno));
												var montodos = registrogrid.get('subtotser');
												montodos = parseFloat(ue_formato_operaciones(montodos));
												var montototal = montouno + montodos;
												registro.set('monto',formatoNumericoMostrar(montototal,2,'.',',','','','-',''));
												monto1 = montodos + monto1;
												var  arrCuentas =gridCuentas.getStore();
												for(var i =0; i< arrCuentas.getCount();i++){
													monto1 = arrCuentas.getAt(i).get('monto') + monto1;
						    					}
											}
										})
									}
								})						 
								var reCuentas = Ext.data.Record.create([
									    {name: 'spg_cuenta'},
										{name: 'credito'},
										{name: 'moncar'},
										{name: 'estructura'},
                       			]);
								var stCargos = gridCreditos.getStore();
								//Recorro la grid de Creditos
								if(stCargos.getCount()>0){
									stCargos.each(function (registrogrid){
										var cuentaInt = new reCuentas({
											'estructura':registrogrid.get('estructura'),
											'spg_cuenta':registrogrid.get('spg_cuenta'),
											'credito'   :registrogrid.get('codcar'),
											'moncar'    :registrogrid.get('moncar'),
											'formula'   :registrogrid.get('formula'),
											'codestpro1':registrogrid.get('codestpro1'),
											'codestpro2':registrogrid.get('codestpro2'),
											'codestpro3':registrogrid.get('codestpro3'),
											'codestpro4':registrogrid.get('codestpro4'),
											'codestpro5':registrogrid.get('codestpro5'),
											'estcla'    :registrogrid.get('estcla'),
											'codfuefin' :registrogrid.get('codfuefin'),
										});
										 var arregloval = new Array();
										 arregloval[0]='codestpro1';
										 arregloval[1]='codestpro2';
										 arregloval[2]='codestpro3';
										 arregloval[3]='codestpro4';
										 arregloval[4]='codestpro5';
										 arregloval[5]='estcla';
										 arregloval[6]='codfuefin';
										 arregloval[7]='spg_cuenta';
										//Comparo si se repite este campo en la grid de CuentasCreditos para poder insertar
										if(validarExistenciaArrayGrid(cuentaInt,gridCuentasCreditos,arregloval,arregloval)){ 
											gridCuentasCreditos.store.insert(0,cuentaInt);	
										}
										else{//sino agrupo
											gridCuentasCreditos.store.each(function (regCuen){
												var montodos = registrogrid.get('moncar');
												var montototal = 0;
												if(regCuen.get('credito')==registrogrid.get('codcar')){	
													var montouno = regCuen.get('moncar');
													montouno = parseFloat(ue_formato_operaciones(montouno));
													montodos = parseFloat(ue_formato_operaciones(montodos));
													montototal = montouno + montodos;
													regCuen.set('moncar',formatoNumericoMostrar(montototal,2,'.',',','','','-',''));
												}							    				
											})
										}   			 
									})
								}
							}// fin del if valido																		
		        		}//fin del else
		        	 }// fin del if de servicio
					AcumularTotales();	
				}/*Fin del metodo click*/
			}/*Fin del Listener Boton*/ 
		});
	
	//-------------------------------------------------------------------------------------------------------------------------------
	
	//Combo Unidad de la grid de bienes
	var arregloModalidad = [ ['Mayor','M'],
                           ['Detal','D'] ]; 
	// Arreglo que contiene los Documentos que se pueden controlar

    var dsModalidad = new Ext.data.SimpleStore({
             fields: ['den', 'cod'],
             data : arregloModalidad // Se asocian los documentos disponibles
    });
	                                        
    var cmbModalidad = new Ext.form.ComboBox({  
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
	         defaultvalue:'D', 
	         triggerAction: 'all'
	});
	
   	//------------------------------------------------------------------------------------------------------
	
	//funcion para calcular los cargos de un servicio
	function calcularCargoser(registro,subtotal){
		var cargototal = 0;
		var stCargos = gridCreditos.getStore();
		stCargos.each(function (registrogrid){
			var cargo = 0;
			if (registrogrid.get('codigo') == registro.get('codser')){
				var formula = registrogrid.get('formula');
				formula	    = formula.replace("$LD_MONTO",subtotal);
				cargo		= eval(formula);
				cargototal	= cargototal + cargo;
				registrogrid.set('basimp',formatoNumericoMostrar(subtotal,2,'.',',','','','-',''));
				registrogrid.set('moncar',formatoNumericoMostrar(cargo,2,'.',',','','','-',''));
				registrogrid.set('totcar',formatoNumericoMostrar(subtotal+cargo,2,'.',',','','','-',''));
			}
		});
		return cargototal;
	}
	
   	//------------------------------------------------------------------------------------------------------

	//funcion para calcular los cargos de un bien
	function calcularCargo(registro,subtotal){
		var cargototal = 0;
		var stCargos = gridCreditos.getStore();
		stCargos.each(function (registrogrid){
 			var cargo = 0;
			if(registrogrid.get('codigo') == registro.get('codart')){
				var formula = registrogrid.get('formula');
				formula	    = formula.replace("$LD_MONTO",subtotal);
		        cargo		= eval(formula);
				cargototal	= cargototal + cargo;
				registrogrid.set('basimp',formatoNumericoMostrar(subtotal,2,'.',',','','','-',''));
				registrogrid.set('moncar',formatoNumericoMostrar(cargo,2,'.',',','','','-',''));
				registrogrid.set('totcar',formatoNumericoMostrar(subtotal+cargo,2,'.',',','','','-',''));
			}
 		});
		return cargototal;
	}
	
   	//------------------------------------------------------------------------------------------------------
	
	//Funcion para calcular cargos de los conceptos
	function calcularCargoCon(registro,subtotal){
		var cargototal = 0;
		var stCargos = gridCreditos.getStore();
		stCargos.each(function (registrogrid){
			var cargo = 0;
			if (registrogrid.get('codigo') == registro.get('codconsep')){
				var formula = registrogrid.get('formula');
				formula	    = formula.replace("$LD_MONTO",subtotal);
				cargo		= eval(formula);
				cargototal	= cargototal + cargo;
				registrogrid.set('basimp',formatoNumericoMostrar(subtotal,2,'.',',','','','-',''));
				registrogrid.set('moncar',formatoNumericoMostrar(cargo,2,'.',',','','','-',''));
				registrogrid.set('totcar',formatoNumericoMostrar(subtotal+cargo,2,'.',',','','','-',''));
			}
		});
		return cargototal;
	}
	
   	//------------------------------------------------------------------------------------------------------
	
	//creando datastore y columnmodel para la grid de bienes
    var reBienes = Ext.data.Record.create([
		    {name: 'codart'}, 
		    {name: 'denart'},
		    {name: 'canart'},
		    {name: 'codunimed'},
		    {name: 'modalidad'},
		    {name: 'unidad'},
		    {name: 'subtotalart'},
		    {name: 'carart'},
		    {name: 'totart'},
		    {name: 'spg_cuenta'},
		    {name: 'preart'},
		    {name: 'formula'},
		    {name: 'estructura'},
		    {name: 'existecuenta'},
		    {name: 'codestpro1'},
		    {name: 'codestpro2'},
		    {name: 'codestpro3'},
		    {name: 'codestpro4'},
		    {name: 'codestpro5'},
		    {name: 'estcla'},
		    {name: 'codfuefin'},
	]);
    var dsBienes =  new Ext.data.Store({
    	reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBienes)
    });
    
    var cmBienes = new Ext.grid.ColumnModel([
		new Ext.grid.CheckboxSelectionModel(),
        {header: "<H1 align='center'>Código</H1>",align: 'center', /*maxlength: 15,width: 70,*/  sortable: true, dataIndex: 'codart'},
        {header: "<H1 align='center'>Denominación</H1>",align: 'center', align: 'center',width: 100, sortable: true, dataIndex: 'denart'},
        {header: "<H1 align='center'>Cantidad</H1>", 
         width: 40, 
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
//												'onkeypress':function(objeto){
//													var numero = objeto.getValue();
//													valor = formatoNumericoEdicion(objeto.getValue());
//													objeto.setValue(valor);
//												},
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
		{header: "<H1 align='center'>Modalidad</H1>", width: 50, align: 'center', sortable: true, dataIndex: 'modalidad',editor:cmbModalidad, renderer: MostrarModalidad},
		{header: "<H1 align='center'>U/M</H1>", width: 40, align: 'center', sortable: true, dataIndex: 'denunimed'},
		{header: "<H1 align='center'>Precio/Unid</H1>",align: 'right', width: 60, sortable: true, dataIndex: 'preart',
		 editor: new Ext.form.TextField({allowBlank: false,
	 			                         autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
	 			                         listeners:{
												'blur':function(objeto){
													var numero = objeto.getValue();
													valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
													objeto.setValue(valor);
												},
//												'onkeypress':function(objeto){
//													var numero = objeto.getValue();
//													valor = formatoNumericoEdicion(objeto.getValue());
//													objeto.setValue(valor);
//												},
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
		{header: "<H1 align='center'>Sub-Total</H1>",align: 'right', width: 60, sortable: true, dataIndex: 'subtotalart'},
		{header: "<H1 align='center'>Cargos</H1>",align: 'right', width: 60, sortable: true, dataIndex: 'carart'},
		{header: "<H1 align='center'>Total</H1>", align: 'right',width: 60, sortable: true, dataIndex: 'totart'}
    ]);
    
    gridBienes = new Ext.grid.EditorGridPanel({
 		width:950,
 		height:150,
		frame:true,
		title:"<H1 align='center'>Detalles de Bienes</H1>",
		style: 'position:absolute;left:10px;top:430px',
		autoScroll:true,
		enableColumnHide: false,
		enableHdMenu: false,
 		border:true,
 		ds: dsBienes,
   		cm: cmBienes,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
   		stripeRows: true,
  		viewConfig: {forceFit:true},
  		tbar:[{
  			text:'Agregar Detalle  Bienes',
  			tooltip:'Agregar cuenta presupuestaria',
  			iconCls:'agregar',
  			handler: function(){
  				unidad=Ext.getCmp('coduniadm').getValue();
  				if(unidad==''){
  					Ext.Msg.show({
  						title:'Advertencia',
  						msg: 'Debe seleccionar una Unidad Ejecutora',
  						buttons: Ext.Msg.OK,
  						icon: Ext.MessageBox.WARNING
					});  					
  				}
  				else{
  					CatalogoBienes(); // Esta implementado en la carpeta catalogo
  				}
  			}
  		}, '-',
  		{								        
  			text:'Eliminar fila',
  			tooltip:'Eliminar',
  			iconCls:'remover',
  			id:'remover',
  			handler: function(){
  				arrBienes = gridBienes.getSelectionModel().getSelections();
  				arregloCargos = gridCreditos.getStore();
  				if(arrBienes.length>0){
  					for(var i = arrBienes.length - 1; i >= 0; i--){
  						var bien = arrBienes[i];
  						var codart = bien.get('codart');
  						for(var j=arregloCargos.getCount()-1; j>=0; j--){
  							if(arregloCargos.getAt(j).get('codigo')==codart){
  								gridCreditos.getStore().remove(arregloCargos.getAt(j));
  							}
  						}
  						arregloCargos = gridCreditos.getStore();
  						gridBienes.getStore().remove(arrBienes[i]);
  					}
  				}
  				else{
  					Ext.Msg.show({
  						title:'Mensaje',
  						msg: 'Debe seleccionar un Bien para procesar la información!',
  						buttons: Ext.Msg.OK,
  						icon: Ext.MessageBox.INFO
  					});
  				}
  				gridCuentasCreditos.store.removeAll();
	        	gridCuentas.store.removeAll();
	        	gridCuentas.hide();
	        	gridCuentasCreditos.hide();
	        	limpiarFormulario(formVentanaCatalogo);
	        	formVentanaCatalogo.hide();
  			}
  		},'-',  
  		{
  			text:'Cambiar',
  			tooltip:'Cambiar cuenta presupuestaria',
  			iconCls:'agregar',
  			id:'btagrecuen',
  			handler: function(){
  				//validarCuentaGasto();
  				arregloBie = gridBienes.getSelectionModel().getSelections();
  				if(arregloBie.length>0){
  					if(arregloBie.length==1){
  						if(arregloBie[0].get('estapro')=='1'){
  							Ext.Msg.show({
  								title:'Mensaje',
  								msg: 'La solicitud esta aprobada no la puede modificar!!!',
  								buttons: Ext.Msg.OK,
  								icon: Ext.MessageBox.INFO
  							});
  						}
  						else if(validarCuentaGasto(Celdas(arregloBie[0].get('existecuenta')))){
  							Ext.Msg.show({
  								title:'Mensaje',
  								msg: 'No puede realizar la Modificación Presuestaria  ya que la cuenta de Gasto no esta asociada en la Unidad Ejecutora seleccionada.',
  								buttons: Ext.Msg.OK,
  								icon: Ext.MessageBox.INFO
  							});								        				
  						}
  					    else{
  					    	mostrarcatcuepre('Articulo',arregloBie[0].get('codart'),arregloBie[0].get('denart'),arregloBie[0].get('estructura'),arregloBie[0].get('spg_cuenta'),arregloBie[0]);
  					    }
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
    
   	//------------------------------------------------------------------------------------------------------
    
	function MostrarModalidad(valor){
		if(valor=='D'){
			return 'Detal';
		}
		else if(valor=='M'){
			return 'Mayor';
		}
	}
    
   	//------------------------------------------------------------------------------------------------------

    //creando datastore y columnmodel para la grid de servicios
    var reServicios = Ext.data.Record.create([
        {name: 'codser'}, 
	    {name: 'denser'},
	    {name: 'preser'},
	    {name: 'canser'},
	    {name: 'subtotser'},
	    {name: 'carser'},
	    {name: 'totser'},
	    {name: 'spg_cuenta'},
	    {name: 'existecuenta'},
	    {name: 'estructura'},
	    {name: 'codestpro1'},
	    {name: 'codestpro2'},
	    {name: 'codestpro3'},
	    {name: 'codestpro4'},
	    {name: 'codestpro5'},
	    {name: 'estcla'},
	    {name: 'codfuefin'},
    ]);
    var dsServicios =  new Ext.data.Store({
    	reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reServicios)
    });
    var cmServicios = new Ext.grid.ColumnModel([
        new Ext.grid.CheckboxSelectionModel(),
        {header: "<H1 align='center'>Código</H1>",align: 'center', /*width: 80,*/ sortable: true, dataIndex: 'codser'},
        {header: "<H1 align='center'>Denominación</H1>",align: 'center', width: 100, sortable: true, dataIndex: 'denser'},
        {header: "<H1 align='center'>Cantidad</H1>", align: 'center', width: 50, sortable: true, dataIndex: 'canser',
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
        {header: "<H1 align='center'>Precio</H1>",align: 'right', width: 50, sortable: true, dataIndex: 'preser',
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
        {header: "<H1 align='center'>Sub-Total</H1>",align: 'right', width: 50, sortable: true, dataIndex: 'subtotser'},
        {header: "<H1 align='center'>Cargos</H1>",align: 'right', width: 50, sortable: true, dataIndex: 'carser'},
        {header: "<H1 align='center'>Total</H1>",align: 'right', width: 50, sortable: true, dataIndex: 'totser'}
    ]);
    gridServicios = new Ext.grid.EditorGridPanel({
    	width:950,
    	height:150,
    	frame:true,
    	title:"<H1 align='center'>Detalles de Servicios</H1>",
    	style: 'position:absolute;left:10px;top:430px',
    	autoScroll:true,
    	enableColumnHide: false,
		enableHdMenu: false,
    	border:true,
    	ds: dsServicios,
    	cm: cmServicios,
    	sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    	stripeRows: true,
    	viewConfig: {forceFit:true},
    	tbar:[{
    		text:'Agregar Detalle Servicio',
    		iconCls:'agregar',
    		handler: function(){
    			unidadejec=Ext.getCmp('coduniadm').getValue();
    			if(unidadejec==''){
    				Ext.Msg.show({
    					title:'Advertencia',
    					msg: 'Debe seleccionar una Unidad Ejecutora',
    					buttons: Ext.Msg.OK,
    					icon: Ext.MessageBox.WARNING
    				});  					
    			}
    			else{
    				CatalogoServicios();
    			}
    		}
    	}, '-', 
    	{
    		text:'Eliminar fila',
    		tooltip:'Eliminar',
    		iconCls:'remover',
    		id:'remover',
    		handler: function(){
    			arrServicios = gridServicios.getSelectionModel().getSelections();
    			arregloCargos = gridCreditos.getStore();
    			if(arrServicios.length>0){
    				for(var i = arrServicios.length - 1; i >= 0; i--){
    					var servicio = arrServicios[i];
    					var codser = servicio.get('codser');
    					for(var j=arregloCargos.getCount()-1; j>=0; j--){
    						if(arregloCargos.getAt(j).get('codigo')==codser){
    							gridCreditos.getStore().remove(arregloCargos.getAt(j));
    						}
    					}
    					arregloCargos = gridCreditos.getStore();
    					gridServicios.getStore().remove(arrServicios[i]);
    				}
    			}
    			else{
    				Ext.Msg.show({
    					title:'Mensaje',
    					msg: 'Debe seleccionar un Servicio para procesar la información!',
    					buttons: Ext.Msg.OK,
    					icon: Ext.MessageBox.INFO
    				});
    			}
    			gridCuentasCreditos.store.removeAll();
	        	gridCuentas.store.removeAll();
	        	gridCuentas.hide();
	        	gridCuentasCreditos.hide();
	        	limpiarFormulario(formVentanaCatalogo);
	        	formVentanaCatalogo.hide();
    		}
    	},'-',  
    	{
    		text:'Cambiar',
    		tooltip:'Cambiar cuenta presupuestaria',
    		iconCls:'agregar',
    		id:'btagrecuen',
    		handler: function(){
    			arregloServicios = gridServicios.getSelectionModel().getSelections();
    			if(arregloServicios.length>0){
    				if(arregloServicios.length==1){
    					if(arregloServicios[0].get('estapro')=='1'){
    						Ext.Msg.show({
    							title:'Mensaje',
    							msg: 'La solicitud esta aprobada no la puede modificar!!!',
    							buttons: Ext.Msg.OK,
    							icon: Ext.MessageBox.INFO
    						});
    					}
    					else if(validarCuentaGasto(Celdas(arregloServicios[0].get('existecuenta')))){
    						Ext.Msg.show({
    							title:'Mensaje',
    							msg: 'No puede realizar la Modificación Presuestaria  ya que la cuenta de Gasto no esta asociada en la Unidad Ejecutora seleccionada.',
    							buttons: Ext.Msg.OK,
    							icon: Ext.MessageBox.INFO
    						});
    					}
    					else{
    						mostrarcatcuepre('Servicio',arregloServicios[0].get('codser'),arregloServicios[0].get('denser'),arregloServicios[0].get('estructura'),arregloServicios[0].get('spg_cuenta'),arregloServicios[0]);
    					}
    				}
    			}
    			else{
    				Ext.Msg.show({
    					title:'Mensaje',
    					msg: 'Debe seleccionar un Servicio para poder agregar las cuentas!',
    					buttons: Ext.Msg.OK,
    					icon: Ext.MessageBox.INFO
    				});
    			}
    		}
    	}]
    });
    
   	//------------------------------------------------------------------------------------------------------
    
    //creando datastore y columnmodel para la grid de concepto
    var reConceptos = Ext.data.Record.create([
          {name: 'codconsep'}, 
          {name: 'denconsep'},
          {name: 'spg_cuenta'},
          {name: 'cancon'},
          {name: 'monconsepe'},
          {name: 'monco'},
          {name: 'orden'},
          {name: 'subtotcon'},
          {name: 'carcon'},
          {name: 'totcon'},
          {name: 'estapro'},
          {name: 'existecuenta'},
          {name: 'estructura'},
          {name: 'codestpro1'},
          {name: 'codestpro2'},
          {name: 'codestpro3'},
          {name: 'codestpro4'},
          {name: 'codestpro5'},
          {name: 'estcla'},
          {name: 'codfuefin'},
     ]);							
    var dsConceptos =  new Ext.data.Store({
    	reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reConceptos)
    });
    var cmConceptos = new Ext.grid.ColumnModel([
          new Ext.grid.CheckboxSelectionModel(),
          {header: "<H1 align='center'>Código</H1>", align: 'center',/*width: 80,*/ sortable: true, dataIndex: 'codconsep'},
          {header: "<H1 align='center'>Denominación</H1>",align: 'center', width: 100, sortable: true, dataIndex: 'denconsep'},
          {header: "<H1 align='center'>Cantidad</H1>",align: 'center', width: 50, sortable: true,/*renderer:formatoMontoGrid,*/ dataIndex: 'cancon',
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
          {header: "<H1 align='center'>Precio</H1>",align: 'right', width: 50, sortable: true,/*renderer:formatoMontoGrid,*/ dataIndex: 'monconsepe',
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
          {header: "<H1 align='center'>Sub-Total</H1>",align: 'right', width: 50, sortable: true, dataIndex: 'subtotcon'},
          {header: "<H1 align='center'>Cargos</H1>",align: 'right', width: 50, sortable: true, dataIndex: 'carcon'},
          {header: "<H1 align='center'>Total</H1>",align: 'right', width: 50, sortable: true, dataIndex: 'totcon'},
    ]);
    
    gridConceptos = new Ext.grid.EditorGridPanel({
 		width:950,
 		height:150,
		frame:true,
		title:"<H1 align='center'>Detalles de Conceptos</H1>",
		style: 'position:absolute;left:10px;top:430px',
		autoScroll:true,
		enableColumnHide: false,
		enableHdMenu: false,
 		border:true,
 		ds: dsConceptos,
   		cm: cmConceptos,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
   		stripeRows: true,
  		viewConfig: {forceFit:true},
  		tbar:[{
  			text:'Agregar Detalle Concepto',							       
  			iconCls:'agregar',
  			handler: function(){	
  				tipodestino=Ext.getCmp('nombre').getValue();
  				unidad=Ext.getCmp('coduniadm').getValue();
  				if(unidad==''){
  					Ext.Msg.show({
  						title:'Advertencia',
  						msg: 'Debe seleccionar una Unidad Ejecutora',
  						buttons: Ext.Msg.OK,
  						icon: Ext.MessageBox.WARNING
  					});  					
	      		}
  				else if(tipodestino==''){
  					Ext.Msg.show({
  						title:'Advertencia',
  						msg: 'Debido al tipo de documento, debe indicar el Proveedor/Beneficiario',
  						buttons: Ext.Msg.OK,
  						icon: Ext.MessageBox.WARNING
					});  					
  				}
  				else{
	      			CatalogoConceptos(); //catalogo de conceptos
  				}
      		}
  		}, '-', 
  		{
  			text:'Eliminar fila',
  			tooltip:'Eliminar',
  			iconCls:'remover',
  			id:'remover',
  			handler: function(){
  				arrConceptos = gridConceptos.getSelectionModel().getSelections();
  				arregloCargos = gridCreditos.getStore();
  				if(arrConceptos.length>0){
  					for(var i = arrConceptos.length - 1; i >= 0; i--){
  						var concepto = arrConceptos[i];
  						var codconsep = concepto.get('codconsep');
  						for(var j=arregloCargos.getCount()-1; j>=0; j--){
  							if(arregloCargos.getAt(j).get('codigo')==codconsep){
  								gridCreditos.getStore().remove(arregloCargos.getAt(j));
  							}
  						}
  						arregloCargos = gridCreditos.getStore();
  						gridConceptos.getStore().remove(arrConceptos[i]);
  					}	
  				}
  				else{
  					Ext.Msg.show({
  						title:'Mensaje',
  						msg: 'Debe seleccionar un Concepto para procesar la información!',
  						buttons: Ext.Msg.OK,
  						icon: Ext.MessageBox.INFO
  					});
  				}
  				gridCuentasCreditos.store.removeAll();
	        	gridCuentas.store.removeAll();
	        	gridCuentas.hide();
	        	gridCuentasCreditos.hide();
	        	limpiarFormulario(formVentanaCatalogo);
	        	formVentanaCatalogo.hide();
  			}
  		},'-',
  		{
  			text:'Cambiar',
  			tooltip:'Cambiar cuenta presupuestaria',
  			iconCls:'agregar',
  			id:'btagrecuen',
  			handler: function(){
  				arregloConceptos = gridConceptos.getSelectionModel().getSelections();
  				if(arregloConceptos.length>0){
  					if(arregloConceptos[0].get('estapro')=='1'){
  						Ext.Msg.show({
  							title:'Mensaje',
  							msg: 'La solicitud esta aprobada no la puede modificar!!!',
  							buttons: Ext.Msg.OK,
  							icon: Ext.MessageBox.INFO
  						});
  					}
  					else if(validarCuentaGasto(Celdas(arregloConceptos[0].get('existecuenta')))){
  						Ext.Msg.show({
  							title:'Mensaje',
  							msg: 'No puede realizar la Modificación Presuestaria  ya que la cuenta de Gasto no esta asociada en la Unidad Ejecutora seleccionada.',
  							buttons: Ext.Msg.OK,
  							icon: Ext.MessageBox.INFO
  						});									        				}
  					else{
  						mostrarcatcuepre('Concepto',arregloConceptos[0].get('codconsep'),arregloConceptos[0].get('denconsep'),arregloConceptos[0].get('estructura'),arregloConceptos[0].get('spg_cuenta'),arregloConceptos[0]);
  					}
  				}
  				else{
  					Ext.Msg.show({
  						title:'Mensaje',
  						msg: 'Debe seleccionar un Concepto para poder cambiar las cuentas',
  						buttons: Ext.Msg.OK,
  						icon: Ext.MessageBox.INFO
  					});
  				}
  			}
  		}]
    });
    
  //-----------------------------------------------------------------------------------------------

	gridServicios.on('afteredit', function(Obj){
		var registro = Obj.record;				
		var cantidad = registro.get('canser');
		var precio   = registro.get('preser');
		
		if(cantidad!=''){
			cantidad = parseFloat(ue_formato_operaciones(cantidad));
		}
		if(precio!=''){
			precio = parseFloat(ue_formato_operaciones(precio));
		}
		var subtotal = cantidad * precio;
		
		if(subtotal!=0){
			var totalcargo = calcularCargoser(registro,subtotal);// haciendo el llamad a la funcion que esta mas arriba
			registro.set('subtotser',formatoNumericoMostrar(subtotal,2,'.',',','','','-',''));
			registro.set('carser',formatoNumericoMostrar(totalcargo,2,'.',',','','','-',''));
			registro.set('totser',formatoNumericoMostrar(subtotal+totalcargo,2,'.',',','','','-',''));
		}
        gridCuentasCreditos.store.removeAll();
    	gridCuentas.store.removeAll();
    	gridCuentas.hide();
    	gridCuentasCreditos.hide();
	});

	//-----------------------------------------------------------------------------------------------

	gridBienes.on('afteredit', function(Obj) {
		var registro  = Obj.record;				
		var cantidad  = registro.get('canart');
		var precio    = registro.get('preart');
		
		if(cantidad!=''){
			cantidad = parseFloat(ue_formato_operaciones(cantidad));
		}
		if(precio!=''){
			precio = parseFloat(ue_formato_operaciones(precio));
		}
		var subtotal = cantidad*precio;
		
		if(subtotal!=0){
			var totalcargo = calcularCargo(registro,subtotal);// haciendo el llamad a la funcion que esta mas arriba
			registro.set('subtotalart',formatoNumericoMostrar(subtotal,2,'.',',','','','-',''));
			registro.set('carart',formatoNumericoMostrar(totalcargo,2,'.',',','','','-',''));
			registro.set('totart',formatoNumericoMostrar(subtotal+totalcargo,2,'.',',','','','-',''));
		}
		
		gridCuentasCreditos.store.removeAll();
    	gridCuentas.store.removeAll();
    	gridCuentas.hide();
    	gridCuentasCreditos.hide();
	});
	
	//-----------------------------------------------------------------------------------------------

	gridConceptos.on('afteredit', function(Obj) {
		var registro      = Obj.record;
		var cantidad      = registro.get('cancon');
		var precio        = registro.get('monconsepe');
		
		if(cantidad!=''){
			cantidad = parseFloat(ue_formato_operaciones(cantidad));
		}
		if(precio!=''){
			precio = parseFloat(ue_formato_operaciones(precio));
		}
		var subtotal = cantidad * precio;
		
		if(subtotal!=0){
			var totalcargo = calcularCargoCon(registro,subtotal);// haciendo el llamad a la funcion que esta mas arriba
			registro.set('subtotcon',formatoNumericoMostrar(subtotal,2,'.',',','','','-',''));	
			registro.set('carcon',formatoNumericoMostrar(totalcargo,2,'.',',','','','-',''));
			registro.set('totcon',formatoNumericoMostrar(subtotal+totalcargo,2,'.',',','','','-',''));
		}
        gridCuentasCreditos.store.removeAll();
    	gridCuentas.store.removeAll();
    	gridCuentas.hide();
    	gridCuentasCreditos.hide();
	});
    	
   	//------------------------------------------------------------------------------------------------------
    
    var reCreditos = Ext.data.Record.create([
        {name: 'codcar'},
 		{name: 'dencar'},
 		{name: 'codigo'},
 		{name: 'moncar'},
 		{name: 'basimp'},
 		{name: 'totcar'},
 		{name: 'formula'},
 		{name: 'spg_cuenta'},
 		{name: 'estructura'},
 		{name: 'codestpro1'},
        {name: 'codestpro2'},
        {name: 'codestpro3'},
        {name: 'codestpro4'},
        {name: 'codestpro5'},
        {name: 'estcla'},
        {name: 'codfuefin'}
     ]);
     var dsCreditos =  new Ext.data.Store({
         reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reCreditos)
     });
     var cmCreditos = new Ext.grid.ColumnModel([
       	new Ext.grid.CheckboxSelectionModel(),
          {header: "<H1 align='center'>Bien o Material</H1>",align: 'center',/* width: 80,*/ sortable: true, dataIndex: 'codigo'},
          {header: "<H1 align='center'>Código</H1>",align: 'center', width: 40, sortable: true, dataIndex: 'codcar'},          
          {header: "<H1 align='center'>Denominación</H1>",align: 'center', width: 100, sortable: true, dataIndex: 'dencar'},          
          {header: "<H1 align='center'>Base Imponible</H1>",align: 'right', width: 60, sortable: true, dataIndex: 'basimp'},          
          {header: "<H1 align='center'>Monto del Cargo</H1>",align: 'right', width: 60, sortable: true, dataIndex: 'moncar'},          
          {header: "<H1 align='center'>Sub-total</H1>",align: 'right', width: 60, sortable: true, dataIndex: 'totcar'}
          ]);
             	// creando datastore y columnmodel para la grid de creiditos
     gridCreditos = new Ext.grid.EditorGridPanel({
  		width:950,
  		height:150,
 		frame:true,
 		title:"<H1 align='center'>Créditos</H1>",
 		style: 'position:absolute;left:10px;top:590px',
 		autoScroll:true,
 		enableColumnHide: false,
		enableHdMenu: false,
  		border:true,
  		ds: dsCreditos,
    	cm: cmCreditos,
 		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    	stripeRows: true,
   		viewConfig: {forceFit:true},
   		tbar:[{
            text:'Cambiar',
            tooltip:'Cambiar cuenta presupuestaria',
            iconCls:'agregar',
            id:'btagrecuen',
            handler: function(){
   				arregloCarg = gridCreditos.getSelectionModel().getSelections();
   				if(arregloCarg.length>0){
   					if(arregloCarg.length==1){
   						if(arregloCarg[0].get('estapro')=='1'){
   							Ext.Msg.show({
   								title:'Mensaje',
   								msg: 'La solicitud esta aprobada no la puede modificar!!!',
   								buttons: Ext.Msg.OK,
   								icon: Ext.MessageBox.INFO
							});
        				}
        				else{
        					mostrarcatcuepre('Cargo',arregloCarg[0].get('codcar'),arregloCarg[0].get('dencar'),arregloCarg[0].get('estructura'),arregloCarg[0].get('spg_cuenta'),arregloCarg[0],2);
        				}
   					}
   				}
   				else {
        			Ext.Msg.show({
						title:'Mensaje',
						msg: 'Debe seleccionar un Cargo para poder cambiar las cuentas',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
        		}
   			}
   		}]
    });
	
	//------------------------------------------------------------------------------------------------------

	//Funcion que impia las grid al momento de cambiar de tipo de solictud
	function LimpiarGrid(){
		gridCuentas.store.removeAll();
		gridCuentas.hide();
		gridCuentasCreditos.store.removeAll();
		gridCuentasCreditos.hide();
		gridBienes.store.removeAll();
		gridBienes.hide();
		gridServicios.store.removeAll();
		gridServicios.hide();
		gridConceptos.store.removeAll();
		gridConceptos.hide();
		gridCreditos.store.removeAll();
		formVentanaCatalogo.hide();
	}
	
   	//------------------------------------------------------------------------------------------------------

	//Funcion que muestra las grid de Cuentas y CuentasCreditos al momento de crear asiento
	function GridMostrarTablaCuentaCredito(){
			plSolicitud.add(gridCuentas);
			plSolicitud.add(gridCuentasCreditos);
			gridCuentas.show();
			gridCuentasCreditos.show();
			plSolicitud.add(formVentanaCatalogo);
			plSolicitud.doLayout();
			formVentanaCatalogo.show();
	}
	
   	//------------------------------------------------------------------------------------------------------

	//Funcion que acumula los totales de la grid
	function AcumularTotales(){
		limpiarFormulario(formVentanaCatalogo);
		var montoSubtotal = 0;
		var montoOtroCreditos = 0;
		gridCuentas.store.each(function (registro){
			var aux = registro.get('monto');
			aux = parseFloat(ue_formato_operaciones(aux));
			montoSubtotal = aux + montoSubtotal;
		})
		Ext.getCmp('monbasinm').setValue(formatoNumericoMostrar(montoSubtotal,2,'.',',','','','-',''));
		
		if(gridCuentasCreditos.getStore().getCount()>0){
			gridCuentasCreditos.store.each(function (registroCredito){
				var auxCredito = registroCredito.get('moncar');
				auxCredito = parseFloat(ue_formato_operaciones(auxCredito));
				montoOtroCreditos = auxCredito + montoOtroCreditos;
			})
		}
	   	Ext.getCmp('montotcar').setValue(formatoNumericoMostrar(montoOtroCreditos,2,'.',',','','','-',''));
		
		var TotalGeneral = 	montoSubtotal + montoOtroCreditos;
		Ext.getCmp('monto').setValue(formatoNumericoMostrar(TotalGeneral,2,'.',',','','','-',''));
	}
	//Fin de la funcion AcumularTotales
	
   	//------------------------------------------------------------------------------------------------------
	
    // Creando el formulario que contiene los totales de la solicitud (subtotal-credito-total)
	formVentanaCatalogo= new Ext.FormPanel({
		width: 300,
		height: 130,
		title: '',
		style: 'position:absolute;left:640px;top:1100px',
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
						name: 'subtotal',
						id: 'monbasinm',
						width: 150,
						binding:true,
						disabled:true,
						hiddenvalue:'',
						defaultvalue:'',
						allowBlank:true,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},{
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
						fieldLabel: 'Otros créditos',
						name: 'creditos',
						id: 'montotcar',
						disabled:true,
						width: 150,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						allowBlank:true,
						style:'font-weight: bold',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},
			{
				layout: "column",
				align:'center',
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:85px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 100,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',							
						fieldLabel: 'Total General',
						name: 'total',
						id: 'monto',
						width: 150,
						binding:true,
						hiddenvalue:'',
						disabled:true,
						defaultvalue:'',
						allowBlank:true,
						style:'font-weight: bold',
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
		}]
		}]		
  	});								 		
		
   	//------------------------------------------------------------------------------------------------------

	//Funcion para el catalogo de cuentas presupuestarias
	function mostrarcatcuepre(nombre,codigo,denominacion,estpro,cuenta,arreglo,a){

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
		        {name: 'codfuefin'},
		        {name: 'estcla'},
	    ]);
						    	                	
	    var dsVentana =  new Ext.data.Store({
	    		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	    });
						    	        						
	    var cmVentana = new Ext.grid.ColumnModel([
//	    	new Ext.grid.CheckboxSelectionModel(),
	        {header: "<H1 align='center'>Estructura Presupuestaria</H1>", width: 60, align: 'center', sortable: true, dataIndex: 'estructura'},
	        {header: "<H1 align='center'>Cuenta</H1>", width: 30, align: 'center', sortable: true, dataIndex: 'spg_cuenta'},          
	        {header: "<H1 align='center'>Denominación</H1>", width: 60, sortable: true, dataIndex: 'denominacion'},          
	        {header: "<H1 align='center'>Disponible</H1>", width: 40, align: 'right', sortable: true, dataIndex: 'disponible'}          
	    ]);
						    	       
	     gridVentanaCueSpg = new Ext.grid.GridPanel({
	 		width:610,
	 		height:200,
			frame:true,
			style: 'position:absolute;left:20px;top:225px',
			autoScroll:true,
	 		border:true,
	 		ds: dsVentana,
	   		cm: cmVentana,
//			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
	   		stripeRows: true,
	  		viewConfig: {forceFit:true}
	     }); 
	     
	     gridVentanaCueSpg.on({
	 		'rowdblclick': {
	 			fn: function(grid, numFila, evento){
	 				var registro = grid.getStore().getAt(numFila);
	 				Aceptar(registro);
	     		}
	     	}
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
				width: 610,
				cls:'fondo',
				height: 80,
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
							style:'font-weight: bold',
							text: nombre,
							id: 'artser',
							width: 100
		 				}]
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
						style:'font-weight: bold',
						text: codigo,
						id: 'codigo',
						width: 100
	 				}]
	 			}]
	 		},
	 		{
	 			layout: "column",
	 			defaults: {border: false},
	 			style: 'position:absolute;left:25px;top:50px',
	 			items: [{
	 				layout: "form",
	 				border: false,
	 				labelWidth: 100,
	 				items: [{	
	 					xtype: 'label',
						style:'font-weight: bold',
						text: denominacion,
						id: 'denominacion',
						labelWidth: 100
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
						style:'font-weight:bold', //White
						text: 'Estructura ProgramÃ¡tica:',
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
						style:'font-weight: bold',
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
						style:'font-weight:bold', //border:none;
						text: 'Cuenta:',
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
						style:'font-weight: bold',
						text: cuenta,
						id: 'cuenta',
						width: 100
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
				width: 610,
				cls:'fondo',
				height: 115,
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
						labelWidth: 150,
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
		   				
		   					var valor = Ext.util.Format.substr(Ext.getCmp('codtipsol').getValue(),2,1);
		   					obtenerMensaje('procesar','','Buscando Datos');
			   				var JSONObject = {
								'operacion'  : 'catalogo_cuentas',
								'tipo'       : valor,
								'spg_cuenta' : Ext.getCmp('cuenpre').getValue(),   
			   				    'codestpro1' : Ext.getCmp('codestpro1').getValue(),
			   				    'codestpro2' : Ext.getCmp('codestpro2').getValue(),
			   				    'codestpro3' : Ext.getCmp('codestpro3').getValue(),
			   				    'codestpro4' : Ext.getCmp('codestpro4').getValue(),
			   				    'codestpro5' : Ext.getCmp('codestpro5').getValue(),
			   				    'codfuefin'  : Ext.getCmp('codfuefin').getValue(),
			   				    'estcla'     : Ext.getCmp('estcla').getValue()
							}
			   				
			   				var ObjSon = JSON.stringify(JSONObject);
			   				var parametros = 'ObjSon='+ObjSon; 
			   				Ext.Ajax.request({
			   					url : '../../controlador/sep/sigesp_ctr_sep_solicitud.php',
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
	   	})
	
	    var ventanaEstructura = new Ext.Window({
	    	width:650,
	    	height:500,
	    	title:"<H1 align='center'>Cat&#225;logo de Cuentas Presupuestarias</H1>",
	    	modal: false,
	    	closable:false,
	    	plain: false,
	    	frame:true,
	    	items:[fromDatos,formVentanaCatalogo,gridVentanaCueSpg],
	    	buttons:[{
	    		text:'Aceptar',  
	    		handler: function(){
	    			var registro = gridVentanaCueSpg.getSelectionModel().getSelected(); 
	    			Aceptar(registro);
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
	    function Aceptar(registro){
	    	arreglo.set('estructura',registro.get('estructura'));
			arreglo.set('codestpro1',registro.get('codestpro1'));
			arreglo.set('codestpro2',registro.get('codestpro2'));
			arreglo.set('codestpro3',registro.get('codestpro3'));
			arreglo.set('codestpro4',registro.get('codestpro4'));
			arreglo.set('codestpro5',registro.get('codestpro5'));
			arreglo.set('estcla',registro.get('estcla'));
			if(registro.get('spg_cuenta')!=arreglo.get('spg_cuenta')){
				arreglo.set('spg_cuenta',registro.get('spg_cuenta'));
			}
			ventanaEstructura.destroy();
		    gridCuentasCreditos.store.removeAll();
			gridCuentas.store.removeAll();
			Ext.getCmp('monbasinm').setValue('');
			Ext.getCmp('montotcar').setValue('');
			Ext.getCmp('monto').setValue('');
			limpiarFormulario(formVentanaCatalogo);
			formVentanaCatalogo.hide();
	    }
	}
	
	//------------------------------------------------------------------------------------------------------
	
	// Creando la grid de Cuentas a otros Creditos
	var reCuentasCreditos = Ext.data.Record.create([
        {name: 'estructura'},
 		{name: 'spg_cuenta'},
 		{name: 'moncar'},
        {name: 'credito'},
        {name: 'codestpro1'},
	    {name: 'codestpro2'},
	    {name: 'codestpro3'},
	    {name: 'codestpro4'},
	    {name: 'codestpro5'},
	    {name: 'estcla'},
	    {name: 'codfuefin'}
     ]);
                     	
     var dsCuentasCreditos=  new Ext.data.Store({
         reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reCuentasCreditos)
     });
             						
     var cmCuentasCreditos = new Ext.grid.ColumnModel([
//       	new Ext.grid.CheckboxSelectionModel(),
          {header: "<H1 align='center'>Crédito</H1>",align: 'center', width: 60, sortable: true, dataIndex: 'credito'},
          {header: "<H1 align='center'>Estructura Presupuestaria</H1>",align: 'center', width: 60, sortable: true, dataIndex: 'estructura'},
          {header: "<H1 align='center'>Cuenta</H1> ",align: 'center', width: 60, sortable: true, dataIndex: 'spg_cuenta'},          
          {header: "<H1 align='center'>Monto</H1>", align: 'right',width: 60, sortable: true, dataIndex: 'moncar'}          
     ]);
             	
     //creando  la grid de cuentas creditos
     gridCuentasCreditos = new Ext.grid.GridPanel({
  		width:950,
  		height:150,
 		frame:true,
 		title:"<H1 align='center'>Cuentas Otros Créditos</H1>",
 		style: 'position:absolute;left:10px;top:940px',
 		autoScroll:true,
 		enableColumnHide: false,
		enableHdMenu: false,
  		border:true,
  		ds: dsCuentasCreditos,
    	cm: cmCuentasCreditos,
// 		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    	stripeRows: true,
   		viewConfig: {forceFit:true}
     });

     //-----------------------------------------------------------------------------------------------------------
     
    // Creando la grid de Cuentas
	var reCuentas = Ext.data.Record.create([
        {name: 'estructura'},
 		{name: 'cuenta'},
 		{name: 'monto'},
 		{name: 'codestpro1'},
	    {name: 'codestpro2'},
	    {name: 'codestpro3'},
	    {name: 'codestpro4'},
	    {name: 'codestpro5'},
	    {name: 'estcla'},
	    {name: 'codfuefin'}
     ]);                    	
     var dsCuentas=  new Ext.data.Store({
         reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reCuentas)
     });             						
     var cmCuentas = new Ext.grid.ColumnModel([
//       	new Ext.grid.CheckboxSelectionModel(),
          {header: "<H1 align='center'>Estructura Programatica</H1>",align: 'center', width: 60, sortable: true, dataIndex: 'estructura'},
          {header: "<H1 align='center'>Cuenta</H1> ",align: 'center', width: 60, sortable: true, dataIndex: 'spg_cuenta'},          
          {header: "<H1 align='center'>Monto</H1>",align: 'right', width: 60, sortable: true, dataIndex: 'monto'}                  
     ]);   
     
     // creando datastore y columnmodel para la grid de creditos
     gridCuentas = new Ext.grid.GridPanel({
  		width:950,
  		height:150,
 		frame:true,
 		title:"<H1 align='center'>Cuentas</H1>",
 		style: 'position:absolute;left:10px;top:780px',
 		autoScroll:true,
  		border:true,
  		enableColumnHide: false,
		enableHdMenu: false,
  		ds: dsCuentas,
    	cm: cmCuentas,
// 		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    	stripeRows: true,
   		viewConfig: {forceFit:true}
     });
     
    //-----------------------------------------------------------------------------------------------
    
    // Creando el boton de copia de solicitud
	var botCopiaSolicitudes = new Ext.Button({
		id: 'botCopiaSolicitudes',
		text: 'Copiar Solicitud',
		style:'position:absolute;left:440px;top:385px', //380
		listeners:{
            'click' : function(boton){
				copiaSolicitudes()
           	}
        }
	});

	//-------------------------------------------------------------------------------------------------------------------------
	
	//Creando el campo de fuente de financiamiento
	var fuente_financ = Ext.data.Record.create([
		{name: 'codfuefin'},
		{name: 'denfuefin'}
	]);
	var dsfuentefin =  new Ext.data.Store({
	    reader: new Ext.data.JsonReader({
	    root: 'raiz',             
	    id: "id"},fuente_financ)
	});					
	var colmodelcaFuenteFinanc = new Ext.grid.ColumnModel([
		{header: "<H1 align='center'>Código</H1>", width: 20, sortable: true,   dataIndex: 'codfuefin'},
		{header: "<H1 align='center'>Denominación</H1>", width: 40, sortable: true, dataIndex: 'denfuefin'}
	]);	
	//componente campocatalogo para el campo fuente de financiamiento
	comcampocatFuenteFinanc = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Fuente de Financiamiento</H1>",
		anchoformbus: 450,
		altoformbus:120,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		anchofieldset: 850,
		datosgridcat: dsfuentefin,
		colmodelocat: colmodelcaFuenteFinanc, 
		rutacontrolador:'../../controlador/sep/sigesp_ctr_sep_solicitud.php',
		parametros: "ObjSon={'operacion': 'buscarFuenteFinanciamiento'",
		arrfiltro:[{etiqueta:'Código',id:'codff',valor:'codfuefin'},
				   {etiqueta:'Denominación',id:'denff',valor:'denfuefin'}],
		posicion:'position:absolute;left:85px;top:130px',
		tittxt:'Fuente de Financiamiento',
		idtxt:'codfuefin',
		campovalue:'codfuefin',
		anchoetiquetatext:140,
		anchotext:150,
		anchocoltext:0.36,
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
		fnValidarMostrar: validarUnidadesEjecutoras,
		msjValidarMostrar: 'Debe seleccionar la Unidad Ejecutora'
	});
	// fin componente para el campo fuente de financiamiento 
	
	//-------------------------------------------------------------------------------------------------------------------------
	
	//Creando datastore y columnmodel para tipo de solicitud
	var reTipoSolicitud = Ext.data.Record.create([
	    {name: 'codtipsol'},
		{name: 'modsep'},
		{name: 'descripcion'}
	]);
	var dsTipoSolicitud =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reTipoSolicitud)
	});
	function buscarTipoSolicitud(){		
		var myJSONObject ={
			"operacion":"buscarTipoSolicitud"
		};	
		var ObjSon=Ext.util.JSON.encode(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: '../../controlador/sep/sigesp_ctr_sep_solicitud.php',
			params: parametros,
			method: 'POST',
			success: function ( result, request ) { 
				var datosTipoSolicitud = eval('(' + result.responseText + ')');
				dsTipoSolicitud.loadData(datosTipoSolicitud); 
			},
			failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}
		});	
	}
	buscarTipoSolicitud(); 
	
	//-------------------------------------------------------------------------------------------------------------------------

	//Creando Simpledatastore y columnmodel para el tipo de destino
    var arregloDestino = [
         ['-','-- Seleccione --'],
         ['P','PROVEEDOR'],
         ['B','BENEFICIARIO']
    ];// Arreglo que contiene los Documentos que se pueden controlar

	var dsDestino = new Ext.data.SimpleStore({
	   fields: ['codigo', 'denominacion'],
	   data : arregloDestino // Se asocian los documentos disponibles
	});
	
	//-------------------------------------------------------------------------------------------------------------------------

	//Funcion que valida la unidad ejecutora (si la grid de bienes o servicios o conceptos estan llenas 
	//no se podra modificar la unidad ejecutora)
	function validarSEP(){
		var unidadOk = true;
		if(gridBienes.getStore().getCount()>0 || gridServicios.getStore().getCount()>0 || gridConceptos.getStore().getCount()>0){
			unidadOk = false;
		}
		return unidadOk;
	}

	//-------------------------------------------------------------------------------------------------------------------------

	//Creando el campocatalogoAGRUPADO de Unidad ejecutora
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
  	    {header: "<H1 align='center'>Unidad</H1>", width: 20, sortable: true,   dataIndex: 'coddenunidad'},
  	    {header: "<H1 align='center'>Estructura</H1>", width: 30, sortable: true, dataIndex: 'estructura'},
  	    {header: "<H1 align='center'>Denominación</H1>", width: 50, sortable: true, dataIndex: 'denestpro'},
  	    {header: "<H1 align='center'>Tipo</H1>", width: 50, sortable: true, dataIndex: 'denestpro'}
  	]); 		
  	comcampocatunieje = new com.sigesp.vista.comCampoCatalogoAgrupado({
		titvencat: "<H1 align='center'>Cat&#225;logo de Unidades Ejecutoras</H1>", 
		anchoformbus: 530,
		altoformbus:190,
		anchogrid: 530,
		altogrid: 450,
		anchoven: 550,
		altoven: 520,
		anchofieldset: 850,
		datosgridcat: dsUnidadEjecutora,
		colmodelocat: cmUnidadEjecutora, 
		rutacontrolador:'../../controlador/sep/sigesp_ctr_sep_solicitud.php',
		parametros: "ObjSon={'operacion': 'buscarUnidadEjecutora', 'origen':'1'",
		arrfiltro:[{etiqueta:'Código',id:'cod_uni',valor:'coduniadm',longitud:'10',ancho:100},
		   {etiqueta:'Denominación',id:'den_uni',valor:'denuniadm',longitud:'100'},
		   {etiqueta:'Código Estructura',id:'cod_est',valor:'estructura',longitud:'100'},
		   {etiqueta:'Denominación Estructura',id:'den_est',valor:'denestpro',longitud:'100'}],
		posicion:'position:absolute;left:85px;top:100px', //15
		ancholabelform:150,
		tittxt:'Unidad Ejecutora',
		idtxt:'coduniadm',
		campovalue:'coduniadm',
		anchoetiquetatext:140,
		anchotext:150,
		anchocoltext:0.36,
		idlabel:'dunieje',
		labelvalue:'denuniadm',
		anchocoletiqueta:0.50,
		anchoetiqueta:350,
		tipbus:'P',
		binding:'C',
		labelSeparator :'',
		hiddenvalue:'',
		defaultvalue:'---',
		allowblank:false,
		labelitem:'Estructuras Presupuestarias',
		datosocultos:1,
		camposocultos:['estructura','codestpro1','codestpro2','codestpro3','codestpro4','codestpro5','estcla'],
		validarMostrar:1,
		fnValidarMostrar: validarSEP,
		msjValidarMostrar: 'No puede modificarse la Unidad Ejecutora!!!'
  	});
  	
	//-------------------------------------------------------------------------------------------------------------------------

  	//Funcion para validar la fuente de financiamiento
  	function validarUnidadesEjecutoras(){
		var unidadOk = true;	
		if(Ext.getCmp('coduniadm').getValue()==''){
			unidadOk = false;
		}
		return unidadOk;
	}
  	
	//-------------------------------------------------------------------------------------------------------------------------

  	//Creacion del formulario principal
	var Xpos = ((screen.width/2)-(500));
	var Ypos = ((screen.height/2)-(650/2));
	plSolicitud = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 990,
		height: 520,
		title: "<H1 align='center'>Registro de Solicitud de Ejecución Presupuestaria</H1>",
		frame:true,
		autoScroll:true,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'margin-left:'+Xpos+'px;margin-top:0px;',
		items: [{
			xtype:"fieldset", 
			title:'Datos Básicos',
			style: 'position:absolute;left:80px;top:0px',
			border:true,
			width: 800,
			cls :'fondo',
			height:420,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 200,
					items: [{
						xtype: 'hidden',
						labelSeparator :'',
						style:'font-weight: bold; border:none;background:#f1f1f1',
						fieldLabel: 'estructura',
						id: 'estructura',
						width: 150,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						allowBlank:true,
						value:'-'
					}]
				}]
			},{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:20px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 140,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						style:'font-weight: bold; border:none;background:#f1f1f1',
						fieldLabel: 'Estatus',
						id: 'estsollabel',
						width: 100,
						value: 'REGISTRO'
					},{
						xtype: 'hidden',
						id: 'estsol',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						allowBlank:true,
						value:'R'
					}]
				}]
			}]
		},botCopiaSolicitudes,
		{
			layout: "column",
			defaults: {border: false},
			style: 'position:absolute;left:600px;top:20px',
			items: [{
				layout: "form",
				border: false,
				labelWidth: 50,
				items: [{
					xtype:"datefield",
					fieldLabel:"Fecha",
					name:"Fecha",
					labelSeparator :'',
					id:"fecregsol",
					width:100,
					binding:true,
					defaultvalue:'1900-01-01',
					hiddenvalue:'',
					allowBlank:false,
					value: new Date().format('Y-m-d'),
					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
				}]
			}]
		},
		{
			layout: "column",
			defaults: {border: false},
			style: 'position:absolute;left:95px;top:50px', //25
			items: [{
				layout: "form",
				border: false,
				labelWidth: 140,
				items: [{
					xtype: 'textfield',
					labelSeparator :'',
					fieldLabel: 'Solicitud',
					id: 'numsol',
					width: 200,
					binding:true,
					formatonumerico:false,
					hiddenvalue:'',
					defaultvalue:'',
					allowblank:false,
					autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
				}]
			}]
		},
		{
			layout: "column",
			defaults: {border: false},
			style: 'position:absolute;left:550px;top:80px', //480
			items: [{
				layout: "form",
				border: false,
				labelWidth: 20,
				items:[{		    				    	
					xtype: "radiogroup",
					fieldLabel: '',
					labelSeparator:"",
					binding:true,
					disabled:true,
					hiddenvalue:'',
					defaultvalue:'-',
					allowBlank:true,
					columns: [180,70],
					id:'tipsepbie',
					items: [
						   {boxLabel: 'Materiales y/o Suministros', name: 'check',inputValue: '0'},
						   {boxLabel: 'Activos', name: 'check', inputValue: '1'}	    								
					]
				}]
			}]
		},comcampocatunieje.fieldsetCatalogo,
		{
			xtype: 'hidden',
			id: 'estapro',
			binding:true,
			defaultvalue:'',
			allowBlank:false,
			value: '0'
		},
		{
			xtype: 'hidden',
			id: 'monto',
			binding:true,
			defaultvalue:'',
			allowBlank:false,
			value: ''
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
		},{
			xtype: 'hidden',
			id: 'cod_pro',
			binding:true,
			allowBlank:true,
			defaultvalue:'----------'
		},{
			xtype: 'hidden',
			id: 'ced_bene',
			binding:true,
			allowBlank:true,
			defaultvalue:'----------'
		},{
			xtype: 'hidden',
			id: 'codsis',
			binding:true,
			defaultvalue:'-------------------------'
		},{
			xtype: 'hidden',
			id: 'seccion',
			binding:true,
			defaultvalue:'-------------------------'
		},{
			xtype: 'hidden',
			id: 'entry',
			binding:true,
			defaultvalue:'-------------------------'
		},{
			xtype: 'hidden',
			id: 'type',
			binding:true,
			defaultvalue:'-------------------------'
		},{
			xtype: 'hidden',
			id: 'value',
			binding:true,
			defaultvalue:'-------------------------'
		},{
			xtype: 'hidden',
			id: 'formato',
			binding:true,
			defaultvalue:'sigesp_sep_rfs_solicitudes.php'
		},comcampocatFuenteFinanc.fieldsetCatalogo,
		{	
			layout: "column",
			border: false,
			defaults: {border: false},
			style: 'position:absolute;left:95px;top:170px', //25
			items: [{
				layout: "form",
				border: false,
				labelWidth: 140,			
				items: [{
					xtype:"combo",
					labelSeparator :'',
					store: dsDestino,			      
					displayField:'denominacion',
					valueField:'codigo',
					id:"tipo_destino",
					disabled: true,
					typeAhead: true,
					mode: 'local',
					triggerAction: 'all',
					selectOnFocus:true,
					fieldLabel:'Destino',
					listWidth:250,
					editable:false,
					width:110,
					binding:true,
					hiddenvalue:'',
					defaultvalue:'-',
					allowBlank:true,
					listeners:{'select':destinoSeleccionado}
				}]
			}]
		},
		{
			layout: "column",
			defaults: {border: false},
			style: 'position:absolute;left:360px;top:170px', //290
			items: [{
				layout: "form",
				border: false,
				labelWidth:5 ,
				items: [{
					xtype: 'textfield',
					labelSeparator :'',
					fieldLabel: '',
					id: 'nombre',
					width: 350,
					disabled:true,
					binding:true,
					formatonumerico:false,
					hiddenvalue:'',
					defaultvalue:''
				}]
			}]
		},
		{
			layout: "column",
			defaults: {border: false},
			style: 'position:absolute;left:95px;top:200px', //25
			items: [{
				layout: "form",
				border: false,
				labelWidth: 140,
				items: [{
					xtype: 'textarea',
					labelSeparator :'',
					fieldLabel: 'Concepto',
					name: 'direccion',
					id: 'consol',
					width: 500,
					height:50,
					binding:true,
					hiddenvalue:'',
					defaultvalue:'',
					allowBlank:true ,
					autoCreate: {tag: 'textarea', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
				}]
			}]
		},
		{
			layout: "column",
			defaults: {border: false},
			style: 'position:absolute;left:95px;top:260px', //25
			items: [{
				layout: "form",
				border: false,
				labelWidth: 140,
				items: [{
					xtype: 'textfield',
					labelSeparator :'',
					fieldLabel: 'Beneficiario alterno emisión de cheques',
					name: 'nombre',
					id: 'nombenalt',
					width: 350,
					disabled:true,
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
			style: 'position:absolute;left:95px;top:295px', //25
			items: [{
				layout: "form",
				border: false,
				labelWidth: 140,
				items: [{
					xtype: 'textfield',
					labelSeparator :'',
					fieldLabel: 'Documento Origen',
					id: 'numdocori',
					width: 350,
					binding:true,
					hiddenvalue:'',
					defaultvalue:'',
					allowBlank:true,
					autoCreate: {tag: 'input', type: 'text', size: '100', maxlength: '15', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
					
				}]
			}]
		},
		{
			layout: "column",
			defaults: {border: false},
			style: 'position:absolute;left:95px;top:325px', //25
			items: [{
				layout: "form",
				border: false,
				labelWidth: 140,
				items: [{
					xtype: 'textarea',
					labelSeparator :'',
					fieldLabel: 'Concepto Anulación',
					id: 'conanusep',
					width: 500,
					height:50,
					readOnly:true,
					binding:true,
					hiddenvalue:'',
					defaultvalue:'',
					allowBlank:true,
				}]
			}]
		},	
		{
			layout: "column",
			border: false,
			defaults: {border: false},
			style: 'position:absolute;left:95px;top:80px',
			items: [{
				layout: "form",
				border: false,
				labelWidth: 140,			
				items: [{
					xtype:"combo",
					labelSeparator :'',
					store: dsTipoSolicitud,		    			        
					displayField:'descripcion',
					valueField:'codtipsol',
					id:"codtipsol",
					typeAhead: true,
					mode: 'local',
					triggerAction: 'all',
					selectOnFocus:true,
					fieldLabel:'Tipo',
					listWidth:300,
					editable:false,
					width:300,
					binding:true,
					hiddenvalue:'',
					defaultvalue:'',
					listeners: {// de aqui se desprenden 3 partes
						'select': function(){
							Ext.getCmp('nombenalt').setValue("");
							Ext.getCmp('nombenalt').setDisabled(true);
							var valor = Ext.util.Format.substr(Ext.getCmp('codtipsol').getValue(),2,1);
							var estope = Ext.util.Format.substr(Ext.getCmp('codtipsol').getValue(),3,1);
							var estayueco = Ext.util.Format.substr(Ext.getCmp('codtipsol').getValue(),4,1);
							if(estope=='O' && estayueco=='A'){
								Ext.getCmp('nombenalt').setDisabled(false);
							}
					        //Parte 1, si selecciona Bienes
							HabilitarDestino(valor);								
							plSolicitud.add(botCreAsiBie);
							botCreAsiBie.show();
							if(valor=='B'){
								if(typeof(gridBienes) == 'object' && gridBienes != null){
									LimpiarGrid();
									plSolicitud.add(gridBienes);
									plSolicitud.add(gridCreditos);
									gridBienes.show();
									gridCreditos.show();
									Ext.getCmp('tipsepbie').enable();
								}
							}
							if(valor=='S'){
								if (typeof(gridConceptos) == 'object' && gridConceptos != null){
									LimpiarGrid();
									plSolicitud.add(gridServicios);
									plSolicitud.add(gridCreditos);
									gridServicios.show();
									gridCreditos.show();
									Ext.getCmp('tipsepbie').disable();
								}
							}
							if(valor=='O'){
								if (typeof(gridServicios) == 'object' && gridServicios != null){
									LimpiarGrid();
									plSolicitud.add(gridConceptos);
									plSolicitud.add(gridCreditos);
									gridConceptos.show();
									gridCreditos.show();
									Ext.getCmp('tipsepbie').disable();
								}
							}
							plSolicitud.doLayout();
						 }//fin del selec del combo
					  }//fin del listener del combo
					}]
				}]
	    	}]  
		});	
	buscarCodigo();// Llama a la funcion buscarCodigo que busca el codigo de la solicitud al cargar la pantalla
	Ext.getCmp('numsol').on('focus',obtenerpermiso);		
});

function destinoSeleccionado(){ //Depende de la seleccion si proveedor o beneficiario, abre su catalogo.
	
	valor1=Ext.getCmp('tipo_destino').getValue();	
	if(valor1=='P'){
		var reVenPro = Ext.data.Record.create([
            {name: 'cod_pro'}, 
            {name: 'nompro'},
            {name: 'dirpro'}
        ]);
        var dsVenPro =  new Ext.data.Store({
          	reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVenPro)
        });
       	var cmVenPro = new Ext.grid.ColumnModel([
//          	new Ext.grid.CheckboxSelectionModel(),
             {header: "<H1 align='center'>Código</H1>", width: 40, sortable: true, dataIndex: 'cod_pro'},
             {header: "<H1 align='center'>Nombre</H1>", width: 100, sortable: true, dataIndex: 'nompro'}
        ]);
        //creando datastore y columnmodel para la grid de proveedor
        gridVentanaProveedor = new Ext.grid.GridPanel({
         	width:550,
          	height:200,
          	frame:true,
          	title:"<H1 align='center'>Cantidad de Registros</H1>",
          	style: 'position:absolute;left:0px;top:150px',
          	autoScroll:true,
            border:true,
            ds: dsVenPro,
            cm: cmVenPro,
//          	sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
            stripeRows: true,
            viewConfig: {forceFit:true}
        });
        
        gridVentanaProveedor.on({
    		'rowdblclick': {
    			fn: function(grid, numFila, evento){
    		    	var registro = grid.getStore().getAt(numFila);
    		    	Ext.getCmp('nombre').setValue(registro.get('nompro'));	
					Ext.getCmp('cod_pro').setValue(registro.get('cod_pro'));
					gridVentanaProveedor.destroy();
					ventanaEstructura.destroy();
    		    }
    		}
    	});
        
	    var	formVentanaCatalogo= new Ext.FormPanel({
 			width: 590,
 			height: 380,
 			title: '',
 			style: 'position:absolute;left:5px;top:10px',
 			frame: true,
 			autoScroll:false,
 			items: [{
				xtype:"fieldset", 
			    title:'Datos del Proveedor',
			    style: 'position:absolute;left:20px;top:10px',
				border:true,
				cls: 'fondo',
			    height:140,
			    width:550,
				items:[{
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
							fieldLabel: 'Código',
							name: 'codigo',
							id: 'codpro',								
							width: 150,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"},
							changeCheck: function(){
								var valor = this.getValue();
								dsVenPro.filter('cod_pro',valor,true,false);
								if(String(valor) != String(this.startValue)){
									this.fireEvent('change', this, valor, this.startValue);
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
                	style: 'position:absolute;left:15px;top:50px',
                	items: [{
                		layout: "form",
						border: false,
						labelWidth: 80,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Nombre',
							name: 'nombre',
							id: 'nompro',
							width: 300,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							changeCheck: function(){
								var valor = this.getValue();
								dsVenPro.filter('nompro',valor,true,false);
								if(String(valor) != String(this.startValue)){
									this.fireEvent('change', this, valor, this.startValue);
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
					style: 'position:absolute;left:15px;top:80px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 80,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Dirección',
							id: 'dirpro',
							width: 300,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							changeCheck: function(){
								var valor = this.getValue();
								dsVenPro.filter('dirpro',valor,true,false);
								if(String(valor) != String(this.startValue)){
									this.fireEvent('change', this, valor, this.startValue);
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
 		   			style: 'position:absolute;left:460px;top:100px', 
 		   			border:false,
 		   			items:[{
 		   				layout:"form",
 		   				border:false,
 		   				items:[{
 		   					xtype: 'button',
 		   					fieldLabel: '',
 		   					text: 'Buscar',
 		   					id: 'btagregar',
 		   					iconCls: 'menubuscar',
 		   					handler: function(){
 		   					
 		   						if((Ext.getCmp('codpro').getValue() == '') && (Ext.getCmp('nompro').getValue() == '') 
								&& (Ext.getCmp('dirpro').getValue() == '')){
									Ext.Msg.show({
										title:'Mensaje',
										msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.INFO
									});
								}
 		   						else{
	 		   						obtenerMensaje('procesar','','Buscando Datos');
				 		   			var JSONObject = { 
		 		   							'operacion' : 'catalogo',
		 		   							'codi_pro'  : Ext.getCmp('codpro').getValue(),
		 		   							'nombpro'   : Ext.getCmp('nompro').getValue(),
		 		   							'direcpro'  : Ext.getCmp('dirpro').getValue()
		 		   					}
				 		   			var ObjSon = JSON.stringify(JSONObject);
		 		   					var parametros = 'ObjSon='+ObjSon; 
		 		   					Ext.Ajax.request({
		 		   						url : '../../controlador/rpc/sigesp_ctr_rpc_proveedor.php',
			 		   					params : parametros,
		 		   						method: 'POST',
		 		   						success: function ( resultado, request){
				 		   					Ext.Msg.hide();
		 		   							var datos = resultado.responseText;
		 		   							var objetoProveedores = eval('(' + datos + ')');
		 		   							if(objetoProveedores!=''){
		 		   								if(objetoProveedores!='0'){
		 		   									if(objetoProveedores.raiz == null || objetoProveedores.raiz ==''){
					   									Ext.MessageBox.show({
										 					title:'Advertencia',
										 					msg:'No existen datos para mostrar',
										 					buttons: Ext.Msg.OK,
										 					icon: Ext.MessageBox.WARNING
										 				});
		 		   									}
													else{
														gridVentanaProveedor.store.loadData(objetoProveedores);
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
		 		   						}
		 		   					});
 		   						}
 		   					}
 		   				}]
 		   			}]
    			},gridVentanaProveedor] 
 			 }] 		
 	  	});
	    var ventanaEstructura = new Ext.Window({
			width:600,
			height:450,
		    border:false,
			modal: true,
			closable:false,
			frame:true,
			title:"<H1 align='center'>Cat&#225;logo de Proveedores</H1>",
			items:[formVentanaCatalogo],
			buttons:[{
				text:'Aceptar',  
				handler: function(){
					var registro = gridVentanaProveedor.getSelectionModel().getSelected();	        	
					if(registro!= undefined){		
						Ext.getCmp('nombre').setValue(registro.get('nompro'));	
						Ext.getCmp('cod_pro').setValue(registro.get('cod_pro'));
						gridVentanaProveedor.destroy();
						ventanaEstructura.destroy();	        									
					}
					else {
						Ext.MessageBox.show({
							title:'Mensaje',
							msg:'Debe seleccionar al menos un registro a procesar',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
					}
				}
			},{
				text: 'Salir',
				handler: function(){
				ventanaEstructura.destroy();
			}
			}] 	
	    });
	    ventanaEstructura.show();	
	}
    else if(valor1=='B'){				  
    	var reVenBen = Ext.data.Record.create([
              {name: 'ced_bene'}, 
              {name: 'nombene'},
              {name: 'apebene'}

        ]);
        var dsVenBen =  new Ext.data.Store({
        	reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVenBen)
        });
        var cmVenBen = new Ext.grid.ColumnModel([
//             new Ext.grid.CheckboxSelectionModel(),
             {header: "<H1 align='center'>Código</H1>", width: 40, sortable: true, dataIndex: 'ced_bene'},
             {header: "<H1 align='center'>Nombre</H1>", width: 100, sortable: true, dataIndex: 'nombene'}          
        ]);
        //creando datastore y columnmodel para la grid de Beneficiario
        gridVentanaBeneficiario = new Ext.grid.GridPanel({
        	width:550,
        	height:200,
        	frame:true,
        	title:"<H1 align='center'>Cantidad de Registros</H1>",
        	style: 'position:absolute;left:0px;top:150px',
        	autoScroll:true,
        	border:true,
        	ds: dsVenBen,
        	cm: cmVenBen,
//        	sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
        	stripeRows: true,
        	viewConfig: {forceFit:true}
      	});
        
        gridVentanaBeneficiario.on({
    		'rowdblclick': {
    			fn: function(grid, numFila, evento){
    		    	var registro = grid.getStore().getAt(numFila);
    		    	Ext.getCmp('nombre').setValue(registro.get('nombene'));
    				Ext.getCmp('ced_bene').setValue(registro.get('ced_bene'))
    				gridVentanaBeneficiario.destroy();
    				ventanaEstructura.destroy();	
    		    }
    		}
    	});
        
        var	formVentanaCatalogo1= new Ext.FormPanel({
        	width: 590,
        	height: 380,
        	title: '',
        	style: 'position:absolute;left:5px;top:10px',
        	frame: true,
        	autoScroll:false,
        	items: [{
        		xtype:"fieldset", 
        		title:'Datos del Beneficiario',
        		style: 'position:absolute;left:20px;top:10px',
        		border:true,
        		cls: 'fondo',
        		height:140,
        		width:550,
        		items:[{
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
        					fieldLabel: 'Cédula',
        					id: 'cedbene',								
        					width: 150,
        					binding:true,
        					hiddenvalue:'',
        					defaultvalue:'',
        					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"},
        					changeCheck: function(){
								var valor = this.getValue();
								dsVenBen.filter('ced_bene',valor,true,false);
								if(String(valor) != String(this.startValue)){
									this.fireEvent('change', this, valor, this.startValue);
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
        			style: 'position:absolute;left:15px;top:50px',
        			items: [{
        				layout: "form",
        				border: false,
        				labelWidth: 80,
        				items: [{
        					xtype: 'textfield',
        					labelSeparator :'',
        					fieldLabel: 'Nombre',
        					id: 'nombenei',
        					width: 300,
        					binding:true,
        					hiddenvalue:'',
        					defaultvalue:'',
        					changeCheck: function(){
								var valor = this.getValue();
								dsVenBen.filter('nombene',valor,true,false);
								if(String(valor) != String(this.startValue)){
									this.fireEvent('change', this, valor, this.startValue);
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
        			style: 'position:absolute;left:15px;top:80px',
        			items: [{
        				layout: "form",
        				border: false,
        				labelWidth: 80,
        				items: [{
        					xtype: 'textfield',
        					labelSeparator :'',
        					fieldLabel: 'Apellido',
        					id: 'apebene',
        					width: 300,
        					binding:true,
        					hiddenvalue:'',
        					defaultvalue:'',
        					changeCheck: function(){
								var valor = this.getValue();
								dsVenBen.filter('apebene',valor,true,false);
								if(String(valor) != String(this.startValue)){
									this.fireEvent('change', this, valor, this.startValue);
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
 		   			style: 'position:absolute;left:460px;top:100px', 
 		   			border:false,
 		   			items:[{
 		   				layout:"form",
 		   				border:false,
 		   				items:[{
 		   					xtype: 'button',
 		   					fieldLabel: '',
 		   					text: 'Buscar',
 		   					id: 'btagregar',
 		   					iconCls: 'menubuscar',
 		   					handler: function(){
		 		   				
 		   						if((Ext.getCmp('cedbene').getValue() == '') && (Ext.getCmp('nombenei').getValue() == '') 
								&& (Ext.getCmp('apebene').getValue() == '')){
									Ext.Msg.show({
										title:'Mensaje',
										msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.INFO
									});
								}
 		   						else{
	 		   						obtenerMensaje('procesar','','Buscando Datos');
				 		   			var JSONObject = { 
		 		   							'operacion' : 'catalogo_beneficiario',
		 		   							'mced_bene' : Ext.getCmp('cedbene').getValue(),
		 		   							'mnombene'  : Ext.getCmp('nombenei').getValue(),
		 		   							'mapebene'  : Ext.getCmp('apebene').getValue()
		 		   					}
				 		   			var ObjSon = JSON.stringify(JSONObject);
		 		   					var parametros = 'ObjSon='+ObjSon; 
		 		   					Ext.Ajax.request({
		 		   						url : '../../controlador/rpc/sigesp_ctr_rpc_beneficiario.php',
			 		   					params : parametros,
		 		   						method: 'POST',
		 		   						success: function ( resultado, request){
				 		   					Ext.Msg.hide();
		 		   							var datos = resultado.responseText;
		 		   							var objetoBeneficiarios = eval('(' + datos + ')');
		 		   							if(objetoBeneficiarios!=''){
		 		   								if(objetoBeneficiarios!='0'){
		 		   									if(objetoBeneficiarios.raiz == null || objetoBeneficiarios.raiz ==''){
					   									Ext.MessageBox.show({
										 					title:'Advertencia',
										 					msg:'No existen datos para mostrar',
										 					buttons: Ext.Msg.OK,
										 					icon: Ext.MessageBox.WARNING
										 				});
		 		   									}
													else{
														gridVentanaBeneficiario.store.loadData(objetoBeneficiarios);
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
		 		   						}
		 		   					});
 		   						}
 		   					}
 		   				}]
 		   			}]
    			},gridVentanaBeneficiario] 
        	}] 		
        });
        var ventanaEstructura = new Ext.Window({
        	width:600,
        	height:450,
        	//layout:'fit',
        	border:false,
        	modal: true,
        	closable:false,
        	frame:true,
        	title:"<H1 align='center'>Cat&#225;logo de Beneficiarios</H1>",
        	items:[formVentanaCatalogo1],
        	buttons:[{
        		text:'Aceptar',  
        		handler: function(){
        			var registro = gridVentanaBeneficiario.getSelectionModel().getSelected();	        	
        			if(registro!= undefined){		
        				Ext.getCmp('nombre').setValue(registro.get('nombene'));
        				Ext.getCmp('ced_bene').setValue(registro.get('ced_bene'))
        				gridVentanaBeneficiario.destroy();
        				ventanaEstructura.destroy();	        									
        			}
        			else {
        				Ext.MessageBox.show({
        					title:'Mensaje',
        					msg:'Debe seleccionar al menos un registro a procesar',
        					buttons: Ext.Msg.OK,
        					icon: Ext.MessageBox.INFO
        				});
        			}
        		}
        	},{
        		text: 'Salir',
        		handler: function(){
        			ventanaEstructura.destroy();
        		}
        	}] 	
        });
        ventanaEstructura.show();
	 }
}

function irCancelar(){
	limpiarFormulario(plSolicitud);
	Ext.getCmp('tipo_destino').disable();
	gridCuentasCreditos.store.removeAll();
	gridCuentas.store.removeAll();
	gridBienes.store.removeAll();
	gridConceptos.store.removeAll();
	gridServicios.store.removeAll();
	gridCreditos.store.removeAll();
	gridCuentas.hide();
	gridCuentasCreditos.hide();
	limpiarFormulario(formVentanaCatalogo);
	formVentanaCatalogo.hide();
	gridBienes.hide();
	gridServicios.hide();
	gridConceptos.hide();
	gridCreditos.hide();
	botCreAsiBie.hide();
	Ext.getCmp('tipsepbie').disable();
}

function irNuevo(){
	limpiarFormulario(plSolicitud);
	Ext.getCmp('tipo_destino').disable();
	gridBienes.store.removeAll();
	gridConceptos.store.removeAll();
	gridServicios.store.removeAll();
	gridCreditos.store.removeAll();
	gridCuentasCreditos.store.removeAll();
	gridCuentas.store.removeAll();
	gridCuentas.hide();
	gridCuentasCreditos.hide();
	limpiarFormulario(formVentanaCatalogo);
	formVentanaCatalogo.hide();
	gridBienes.hide();
	gridServicios.hide();
	gridConceptos.hide();
	gridCreditos.hide();
	botCreAsiBie.hide();
	Ext.getCmp('tipsepbie').disable();
	var myJSONObject ={
			"operacion":"buscarcodigo" 
	};
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: '../../controlador/sep/sigesp_ctr_sep_solicitud.php',
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
			var codigo = result.responseText;
			if (codigo != "") {
				Ext.getCmp('numsol').setValue(codigo);
			}
		},
		failure: function ( result, request){ 
			Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});
}

function irBuscar(){
	CatalogoBusquedaSEP('CONSULTAR','','',false);
}

function copiaSolicitudes(){
	var unidadejec=Ext.getCmp('coduniadm').getValue();
	var codtipsol= Ext.util.Format.substr(Ext.getCmp('codtipsol').getValue(),0,2);
	if(unidadejec==''){
		Ext.Msg.show({
			title:'Advertencia',
			msg: 'Debe seleccionar una Unidad Ejecutora',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.WARNING
		});  					
	}
	else{
		CatalogoBusquedaSEP('COPIAR',unidadejec,codtipsol,false);
	}
}

function pasarDatosGridBienes(grid,registro){
	var registroespexgrid = Ext.data.Record.create([
		{name: 'codart'},     
		{name: 'denart'},
		{name: 'denunimed'}
	]);		
	codbienes = new registroespexgrid
	({
		'codart':'',
		'denart':'',
		'denunimed':''
	});
	grid.store.insert(0,codbienes);
	codbienes.set('codart',registro.get('codart'));
	codbienes.set('denart',registro.get('denart'));
	codbienes.set('denunimed',registro.get('denunimed'));
}
function pasarDatosGridConceptos(grid,registro){
	var registroespexgrid = Ext.data.Record.create([
		{name: 'codconsep'},     
		{name: 'denconsep'}
	]);
	codConceptos = new registroespexgrid
	({
		'codconsep':'',
		'denconsep':''
	});
	grid.store.insert(0,codConceptos);
	codConceptos.set('codconsep',registro.get('codconsep'));
	codConceptos.set('denconsep',registro.get('denconsep'));
}
function pasarDatosGridServicios(grid,registro){
	var registroespexgrid = Ext.data.Record.create([
		{name: 'codser'},     
		{name: 'denser'}
	]);
		
	codServicios = new registroespexgrid
	({
		'codser':'',
		'denser':''
	});
	grid.store.insert(0,codServicios);
	codConceptos.set('codser',registro.get('codser'));
	codConceptos.set('denser',registro.get('denser'));
}
function irGuardar(){
	var cadjson = '';
	var valido = true;
	var aux = formatoNumericoMostrar(0,2,'.',',','','','-','');
	var valor = Ext.util.Format.substr(Ext.getCmp('codtipsol').getValue(),2,1);
	
	if(Ext.getCmp('numdocori').getValue()!=''){
		obtenerMensaje('procesar','','Buscando Datos');
		var JSONObject = { 
				'operacion' : 'validarOrigen',
				'codtipsol' : Ext.getCmp('codtipsol').getValue(),
				'destino'   : Ext.getCmp('tipo_destino').getValue(),
				'codpro'    : Ext.getCmp('cod_pro').getValue(),  
				'numdocori' : Ext.getCmp('numdocori').getValue()
		}			
		var ObjSon = JSON.stringify(JSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : '../../controlador/sep/sigesp_ctr_sep_solicitud.php',
			params : parametros,
			method: 'POST',
			success: function ( resultado, request){
				Ext.Msg.hide();
				var existe = resultado.responseText;
				if(existe==1){
					Ext.Msg.show({
						title:'Mensaje',
						msg: 'El Documento que Originó esta solicitud ya existe!!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.ERROR
					});
					valido = false;
				}
			}	
		});
	}
	
	obtenerMensaje('procesar','','Buscando Datos');
	var myJSONObject = {
			"operacion":"validarFecha" 
	};
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url : '../../controlador/sep/sigesp_ctr_sep_solicitud.php',
		params : parametros,
		method: 'POST',
		success: function ( result, request){ 
			var fecha = result.responseText;
			if(Ext.getCmp('fecregsol').getValue().format('Y-m-d')<fecha && Actualizar==null){
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'La fecha de la solicitud no puede ser Menor, a la última solicitud registrada!!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.WARNING
				});
			}
			else{
			
				if(Actualizar == null){
					cadjson = "{'operacion':'incluir','codsis':'SEP','nomven':'sigesp_vis_sep_solicitud.html','modsep':'"+valor+"',"+getJsonFormulario(plSolicitud);
				} 
			    else{
			    	if(Ext.getCmp('estapro').getValue()=='1'){
						Ext.Msg.show({
							title:'Mensaje',
							msg: 'La Solicitud ya ha sido procesada, No puede ser Modificada!!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.ERROR
						});
						valido = false;
					}
					else{
						cadjson = "{'operacion':'actualizar','codsis':'SEP','nomven':'sigesp_vis_sep_solicitud.html','modsep':'"+valor+"',"+getJsonFormulario(plSolicitud);
					}
			    }
			    var numsol  = trim(Ext.getCmp('numsol').getValue());
			    var numDetalle = 0;
			    cadjson += ",'detalleSep':[";
			    
				if(valor=='B'){
				stBie = gridBienes.getStore();
					if(stBie.getCount()==0){
						Ext.Msg.show({
				        	title:'Advertencia',
				            msg: 'Debe Seleccionar al menos un Bien!!!',
				            buttons: Ext.Msg.OK,
				            icon: Ext.MessageBox.WARNING
						});
						valido = false;
					}
					else{
						stBie.each(function (reBien){
							if(reBien.get('canart')==aux || reBien.get('preart')==undefined){
				    			Ext.Msg.show({
				    	        	title:'Advertencia',
				    	            msg: 'La cantidad y el precio del articulo '+reBien.get('codart')+' deben ser mayor a cero!!!',
				    	            buttons: Ext.Msg.OK,
				    	            icon: Ext.MessageBox.WARNING
				    			});
				    			valido = false;
				    		}
						})
						
						stBie.each(function (reBien){
					    	if(numDetalle==0){
					    		cadjson +="{'numsol':'"+numsol+"','codart':'"+trim(reBien.get('codart'))+"','canart':'"+reBien.get('canart')+"'," +
					    						"'monpre':'"+reBien.get('preart')+"','monart':'"+reBien.get('totart')+"'," +
					    						"'spg_cuenta':'"+reBien.get('spg_cuenta')+"','codestpro1':'"+reBien.get('codestpro1')+"'," +
					                      		"'codestpro2':'"+reBien.get('codestpro2')+"','codestpro3':'"+reBien.get('codestpro3')+"'," +
					                      		"'codestpro4':'"+reBien.get('codestpro4')+"','codestpro5':'"+reBien.get('codestpro5')+"'," +
					                      		"'estcla':'"+reBien.get('estcla')+"','codfuefin':'"+reBien.get('codfuefin')+"'"; 
					        }
					        else{
								cadjson +=",{'numsol':'"+numsol+"','codart':'"+trim(reBien.get('codart'))+"','canart':'"+reBien.get('canart')+"'," +
					    						"'monpre':'"+reBien.get('preart')+"','monart':'"+reBien.get('totart')+"'," +
					    						"'spg_cuenta':'"+reBien.get('spg_cuenta')+"','codestpro1':'"+reBien.get('codestpro1')+"'," +
					                      		"'codestpro2':'"+reBien.get('codestpro2')+"','codestpro3':'"+reBien.get('codestpro3')+"'," +
					                      		"'codestpro4':'"+reBien.get('codestpro4')+"','codestpro5':'"+reBien.get('codestpro5')+"'," +
					                      		"'estcla':'"+reBien.get('estcla')+"','codfuefin':'"+reBien.get('codfuefin')+"'";
					        }
					   
					    	if(reBien.get('modalidad')==undefined){
					    		cadjson += ",'unidad':'"+'D'+"'";
					    	}
					    	else{
					    		cadjson += ",'unidad':'"+reBien.get('modalidad')+"'";
					    	}
					    	cadjson += "}";
					        numDetalle++;
						});
					}
				}
				if(valor=='S'){
					stSer = gridServicios.getStore();
					if(stSer.getCount()==0){
						Ext.Msg.show({
				        	title:'Advertencia',
				            msg: 'Debe Seleccionar al menos un Servicio!!!',
				            buttons: Ext.Msg.OK,
				            icon: Ext.MessageBox.WARNING
						});
						valido = false;
					}
					else{
						stSer.each(function (reServicio){
							if(reServicio.get('canser')==aux || reServicio.get('preser')==undefined){
				    			Ext.Msg.show({
				    	        	title:'Advertencia',
				    	            msg: 'La cantidad y el precio del servicio '+reServicio.get('codser')+' deben ser mayor a cero!!!',
				    	            buttons: Ext.Msg.OK,
				    	            icon: Ext.MessageBox.WARNING
				    			});
				    			valido = false;
				    		}
						})
						stSer.each(function (reServicio){
							if(numDetalle==0){
								cadjson +="{'numsol':'"+numsol+"','codser':'"+trim(reServicio.get('codser'))+"'," +
												"'canser':'"+reServicio.get('canser')+"','monpre':'"+reServicio.get('preser')+"'," +
												"'monser':'"+reServicio.get('totser')+"','spg_cuenta':'"+reServicio.get('spg_cuenta')+"'," +
												"'codestpro1':'"+reServicio.get('codestpro1')+"','codestpro2':'"+reServicio.get('codestpro2')+"'," +
												"'codestpro3':'"+reServicio.get('codestpro3')+"','codestpro4':'"+reServicio.get('codestpro4')+"'," +
												"'codestpro5':'"+reServicio.get('codestpro5')+"','estcla':'"+reServicio.get('estcla')+"'," +
												"'codfuefin':'"+reServicio.get('codfuefin')+"'}";
					        }
					        else{
					            cadjson +=",{'numsol':'"+numsol+"','codser':'"+trim(reServicio.get('codser'))+"'," +
												"'canser':'"+reServicio.get('canser')+"','monpre':'"+reServicio.get('preser')+"'," +
												"'monser':'"+reServicio.get('totser')+"','spg_cuenta':'"+reServicio.get('spg_cuenta')+"'," +
												"'codestpro1':'"+reServicio.get('codestpro1')+"','codestpro2':'"+reServicio.get('codestpro2')+"'," +
												"'codestpro3':'"+reServicio.get('codestpro3')+"','codestpro4':'"+reServicio.get('codestpro4')+"'," +
												"'codestpro5':'"+reServicio.get('codestpro5')+"','estcla':'"+reServicio.get('estcla')+"'," +
												"'codfuefin':'"+reServicio.get('codfuefin')+"'}";
					        }
					        numDetalle++;
					    });
					}
				}
				if(valor=='O'){
					stCon = gridConceptos.getStore();
					if(stCon.getCount()==0){
						Ext.Msg.show({
				        	title:'Advertencia',
				            msg: 'Debe Seleccionar al menos un Concepto!!!',
				            buttons: Ext.Msg.OK,
				            icon: Ext.MessageBox.WARNING
						});
						valido = false;
					}
					else{
						stCon.each(function (reConcepto){
							if(reConcepto.get('cancon')==aux || reConcepto.get('monconsepe')==undefined){
				    			Ext.Msg.show({
				    	        	title:'Advertencia',
				    	            msg: 'La cantidad y el precio del concepto '+reConcepto.get('codconsep')+' deben ser mayor a cero!!!',
				    	            buttons: Ext.Msg.OK,
				    	            icon: Ext.MessageBox.WARNING
				    			});
				    			valido = false;
				    		}
						})
						stCon.each(function (reConcepto){
							if(numDetalle==0){
								cadjson +="{'numsol':'"+numsol+"','codconsep':'"+trim(reConcepto.get('codconsep'))+"'," +
												"'cancon':'"+reConcepto.get('cancon')+"','monpre':'"+reConcepto.get('monconsepe')+"'," +
												"'moncon':'"+reConcepto.get('totcon')+"','spg_cuenta':'"+reConcepto.get('spg_cuenta')+"'," +
												"'codestpro1':'"+reConcepto.get('codestpro1')+"','codestpro2':'"+reConcepto.get('codestpro2')+"'," +
												"'codestpro3':'"+reConcepto.get('codestpro3')+"','codestpro4':'"+reConcepto.get('codestpro4')+"'," +
												"'codestpro5':'"+reConcepto.get('codestpro5')+"','estcla':'"+reConcepto.get('estcla')+"'," +
												"'codfuefin':'"+reConcepto.get('codfuefin')+"'}";
					        }
					        else{
					            cadjson +=",{'numsol':'"+numsol+"','codconsep':'"+trim(reConcepto.get('codconsep'))+"'," +
												"'cancon':'"+reConcepto.get('cancon')+"','monpre':'"+reConcepto.get('monconsepe')+"'," +
												"'moncon':'"+reConcepto.get('totcon')+"','spg_cuenta':'"+reConcepto.get('spg_cuenta')+"'," +
												"'codestpro1':'"+reConcepto.get('codestpro1')+"','codestpro2':'"+reConcepto.get('codestpro2')+"'," +
												"'codestpro3':'"+reConcepto.get('codestpro3')+"','codestpro4':'"+reConcepto.get('codestpro4')+"'," +
												"'codestpro5':'"+reConcepto.get('codestpro5')+"','estcla':'"+reConcepto.get('estcla')+"'," +
												"'codfuefin':'"+reConcepto.get('codfuefin')+"'}";
					        }
					        numDetalle++;
					    });
					}
				}
				cadjson += "],'DetalleCargo':[";
				stCreditos = gridCreditos.getStore();
				if(stCreditos.getCount()>0){
					var numDet = 0;
					stCreditos.each(function (reCre){
						if(numDet==0){
							cadjson +="{'numsol':'"+numsol+"','codcar':'"+reCre.get('codcar')+"','monbasimp':'"+reCre.get('basimp')+"'," +
											"'monimp':'"+reCre.get('moncar')+"','monto':'"+reCre.get('totcar')+"'," +
											"'spg_cuenta':'"+reCre.get('spg_cuenta')+"','formula':'"+reCre.get('formula')+"'," +
											"'codestpro1':'"+reCre.get('codestpro1')+"','codestpro2':'"+reCre.get('codestpro2')+"'," +
											"'codestpro3':'"+reCre.get('codestpro3')+"','codestpro4':'"+reCre.get('codestpro4')+"'," +
											"'codestpro5':'"+reCre.get('codestpro5')+"','estcla':'"+reCre.get('estcla')+"'," +
											"'codfuefin':'"+reCre.get('codfuefin')+"'";
				        }
				        else{
				            cadjson +=",{'numsol':'"+numsol+"','codart':'"+reCre.get('codigo')+"'," +
											"'codcar':'"+reCre.get('codcar')+"','monbasimp':'"+reCre.get('basimp')+"'," +
											"'monimp':'"+reCre.get('moncar')+"','monto':'"+reCre.get('totcar')+"'," +
											"'spg_cuenta':'"+reCre.get('spg_cuenta')+"','formula':'"+reCre.get('formula')+"'," +
											"'codestpro1':'"+reCre.get('codestpro1')+"','codestpro2':'"+reCre.get('codestpro2')+"'," +
											"'codestpro3':'"+reCre.get('codestpro3')+"','codestpro4':'"+reCre.get('codestpro4')+"'," +
											"'codestpro5':'"+reCre.get('codestpro5')+"','estcla':'"+reCre.get('estcla')+"'," +
											"'codfuefin':'"+reCre.get('codfuefin')+"'";
				        }
						if(valor=='B'){
							cadjson += ",'codart':'"+reCre.get('codigo')+"'";
						}
						else if(valor=='S'){
							cadjson += ",'codser':'"+reCre.get('codigo')+"'";
						}
						else if(valor=='O'){
							cadjson += ",'codconsep':'"+reCre.get('codigo')+"'";
						}
						cadjson += "}";
						numDet++;
					});
				}
				cadjson += "],'DetalleCuenta':[";
				stCuenta = gridCuentas.getStore();
				if(stCuenta.getCount()>0){
					var numDetCue = 0;
					stCuenta.each(function (reCue){
						if(numDetCue==0){
							cadjson +="{'numsol':'"+numsol+"','monto':'"+reCue.get('monto')+"'," +
											"'spg_cuenta':'"+trim(reCue.get('spg_cuenta'))+"'," +
											"'codestpro1':'"+reCue.get('codestpro1')+"','codestpro2':'"+reCue.get('codestpro2')+"'," +
											"'codestpro3':'"+reCue.get('codestpro3')+"','codestpro4':'"+reCue.get('codestpro4')+"'," +
											"'codestpro5':'"+reCue.get('codestpro5')+"','estcla':'"+reCue.get('estcla')+"'," +
											"'codfuefin':'"+trim(reCue.get('codfuefin'))+"'}";
				        }
				        else{
				            cadjson +=",{'numsol':'"+numsol+"','monto':'"+reCue.get('monto')+"'," +
											"'spg_cuenta':'"+trim(reCue.get('spg_cuenta'))+"'," +
											"'codestpro1':'"+reCue.get('codestpro1')+"','codestpro2':'"+reCue.get('codestpro2')+"'," +
											"'codestpro3':'"+reCue.get('codestpro3')+"','codestpro4':'"+reCue.get('codestpro4')+"'," +
											"'codestpro5':'"+reCue.get('codestpro5')+"','estcla':'"+reCue.get('estcla')+"'," +
											"'codfuefin':'"+trim(reCue.get('codfuefin'))+"'}";
				        }
						numDetCue++;
					});
				}
				else{
					Ext.Msg.show({
			        	title:'Mensaje',
			            msg: 'Antes de guardar debe Crear Asiento!!!',
			            buttons: Ext.Msg.OK,
			            icon: Ext.MessageBox.INFO
			        });
					valido = false;
				}
				cadjson += "],'DetalleCuentaCargos':[";
				stCuentaCargos = gridCuentasCreditos.getStore();
				if(stCuentaCargos.getCount()>0){
					var subtotal = Ext.getCmp('monbasinm').getValue();
					var codpro = '----------';
					var cedbene = '----------';
					if(Ext.getCmp('tipo_destino').getValue()=='P'){
						codpro = Ext.getCmp('cod_pro').getValue();
					}
					if(Ext.getCmp('tipo_destino').getValue()=='B'){
						cedbene = Ext.getCmp('ced_bene').getValue();
					}
					var numDetCueCar = 0;
					stCuentaCargos.each(function (reCueCar){
						if(numDetCueCar==0){
							cadjson +="{'numsol':'"+numsol+"','codcar':'"+reCueCar.get('credito')+"'," +
											"'spg_cuenta':'"+reCueCar.get('spg_cuenta')+"','monobjret':'"+subtotal+"'," +
											"'monret':'"+reCueCar.get('moncar')+"','monto':'"+reCueCar.get('moncar')+"'," +
											"'cod_pro':'"+codpro+"','ced_bene':'"+cedbene+"','formula':'"+reCueCar.get('formula')+"'," +
											"'codestpro1':'"+reCueCar.get('codestpro1')+"','codestpro2':'"+reCueCar.get('codestpro2')+"'," +
											"'codestpro3':'"+reCueCar.get('codestpro3')+"','codestpro4':'"+reCueCar.get('codestpro4')+"'," +
											"'codestpro5':'"+reCueCar.get('codestpro5')+"','estcla':'"+reCueCar.get('estcla')+"'," +
											"'codfuefin':'"+reCueCar.get('codfuefin')+"'}";
				        }
				        else{
				            cadjson +=",{'numsol':'"+numsol+"','codcar':'"+reCueCar.get('credito')+"'," +
											"'spg_cuenta':'"+reCueCar.get('spg_cuenta')+"','monobjret':'"+subtotal+"'," +
											"'monret':'"+reCueCar.get('moncar')+"','monto':'"+reCueCar.get('moncar')+"'," +
											"'cod_pro':'"+codpro+"','ced_bene':'"+cedbene+"','formula':'"+reCueCar.get('formula')+"'," +
											"'codestpro1':'"+reCueCar.get('codestpro1')+"','codestpro2':'"+reCueCar.get('codestpro2')+"'," +
											"'codestpro3':'"+reCueCar.get('codestpro3')+"','codestpro4':'"+reCueCar.get('codestpro4')+"'," +
											"'codestpro5':'"+reCueCar.get('codestpro5')+"','estcla':'"+reCueCar.get('estcla')+"'," +
											"'codfuefin':'"+reCueCar.get('codfuefin')+"'}";
				        }
						numDetCueCar++;
					});
				}
				cadjson += "]}";
				if(valido){
					try{
				    	var objjson = Ext.util.JSON.decode(cadjson);
				        if (typeof(objjson) == 'object') {
				        	var parametros = 'ObjSon=' + cadjson;
				            Ext.Ajax.request({
				            	url : '../../controlador/sep/sigesp_ctr_sep_solicitud.php',
				                params : parametros,
				                method: 'POST',
				                success: function ( result, request){
				            		if(Actualizar==null){
				            			var datos = result.responseText;
					            		var Registros = datos.split("|");
					            		switch(Registros[1]){
					            			case '1':
					            				if(Registros[2]=='R'){
					            					Ext.Msg.show({
							                        	title:'Mensaje',
							                            msg: 'Registro guardado con &#233;xito, con estatus REGISTRADA, ya que no existe disponibilidad presupuestaria',
							                            buttons: Ext.Msg.OK,
							                            icon: Ext.MessageBox.INFO
							                        });
					            				}
					            				else{
					            					Ext.Msg.show({
							                        	title:'Mensaje',
							                            msg: exitoguardar,
							                            buttons: Ext.Msg.OK,
							                            icon: Ext.MessageBox.INFO
							                        });
					            				}
						                    	irCancelar();
						                        Actualizar=null;
					            				break;
					            			case '-1':
					            				if(Registros[3]=='R'){
					            					Ext.Msg.show({
							                        	title:'Mensaje',
							                            msg: 'Registro guardado con &#233;xito, con el codigo '+Registros[2]+' y con estatus REGISTRADA, ya que no existe disponibilidad presupuestaria',
							                            buttons: Ext.Msg.OK,
							                            icon: Ext.MessageBox.INFO
							                        });
					            				}
					            				else{
					            					Ext.Msg.show({
														title:'Mensaje',
														msg: 'Registro guardado con &#233;xito, con el codigo '+Registros[2],
														buttons: Ext.Msg.OK,
														icon: Ext.MessageBox.INFO
													});
					            				}
					            				irCancelar();
						                        Actualizar=null;
					            				break;
					            			case '0':
					            				Ext.Msg.show({
						                        	title:'Mensaje',
						                            msg: 'Ocurrio un error al guardar el registro',
						                            buttons: Ext.Msg.OK,
						                            icon: Ext.MessageBox.ERROR
						                        });
					            				break;
					            		}
				            		}
				            		else{
				            			var datos = result.responseText;
					            		var Registros = datos.split("|");
					            		switch(Registros[1])
										{
					            			case '1':
					            				if(Registros[2]=='R'){
					            					Ext.Msg.show({
							                        	title:'Mensaje',
							                            msg: 'Registro guardado con &#233;xito, con estatus REGISTRADA, ya que no existe disponibilidad presupuestaria',
							                            buttons: Ext.Msg.OK,
							                            icon: Ext.MessageBox.INFO
							                        });
					            				}
					            				else{
					            					Ext.Msg.show({
							                        	title:'Mensaje',
							                            msg: exitoguardar,
							                            buttons: Ext.Msg.OK,
							                            icon: Ext.MessageBox.INFO
							                        });
					            				}
						                    	irCancelar();
						                        Actualizar=null;
					            				break;
					            			case '0':
					            				Ext.Msg.show({
						                        	title:'Mensaje',
						                            msg: 'Ocurrio un error al guardar el registro',
						                            buttons: Ext.Msg.OK,
						                            icon: Ext.MessageBox.ERROR
						                        });
					            				break;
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
		},
		failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});
}
function irImprimir(){
	var numsol=  Ext.getCmp('numsol').getValue();
	var myJSONObject = {
			"operacion"   : "buscarFormato",
			'codsis'	  : 'SEP',
			'seccion'     : 'REPORTE',
			'entry'       : 'FORMATO_SEP',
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
				Ext.getCmp('formato').setValue(formato);
				var formato =  Ext.getCmp('formato').getValue();
				var JSONObject = {
						'numsol'      : numsol,
						'estsol'      : Ext.getCmp('estsol').getValue(),   
						'codtipsol'   : Ext.getCmp('codtipsol').getValue(),
						'coduniadm'   : Ext.getCmp('coduniadm').getValue(),
						'codfuefin'   : Ext.getCmp('codfuefin').getValue(),
						'tipsepbie'   : Ext.getCmp('tipsepbie').getValue(),
						'tipo_destino': Ext.getCmp('tipo_destino').getValue(),
						'consol'      : Ext.getCmp('consol').getValue(),
						'nombenalt'   : Ext.getCmp('nombenalt').getValue(),
						'numdocori'   : Ext.getCmp('numdocori').getValue(),
						'conanusep'   : Ext.getCmp('conanusep').getValue(),	
				}
				var ObjSon = JSON.stringify(JSONObject);    
				window.open("reportes/"+formato+"?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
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
function buscarCodigo(){
	var myJSONObject = {
			"operacion":"buscarcodigo" 
		};
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: '../../controlador/sep/sigesp_ctr_sep_solicitud.php',
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
	            var codigo = result.responseText;
				if (codigo != "") {
					limpiarFormulario(plSolicitud);					
					Ext.getCmp('numsol').setValue(codigo);
				}
		},
		failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});		
}

function irEliminar(){
	var valor = Ext.util.Format.substr(Ext.getCmp('codtipsol').getValue(),2,1);
	function respuesta(btn){
		if(btn=='yes'){
			var cadjson = '';
			var valido = true;
			var aux = formatoNumericoMostrar(0,2,'.',',','','','-','');
			
			var cadjson = "{'operacion':'eliminar','modsep':'"+valor+"',"+getJsonFormulario(plSolicitud);
		    
		    var numsol  = Ext.getCmp('numsol').getValue();
		    var numDetalle = 0;
		    cadjson += ",'detalleSep':[";
		    
			if(valor=='B'){
			stBie = gridBienes.getStore();
				if(stBie.getCount()==0){
					Ext.Msg.show({
			        	title:'Advertencia',
			            msg: 'Debe Seleccionar al menos un Bien!!!',
			            buttons: Ext.Msg.OK,
			            icon: Ext.MessageBox.WARNING
					});
					valido = false;
				}
				else{
					stBie.each(function (reBien){
						if(reBien.get('canart')==aux || reBien.get('preart')==undefined){
			    			Ext.Msg.show({
			    	        	title:'Advertencia',
			    	            msg: 'La cantidad y el precio del articulo '+reBien.get('codart')+' deben ser mayor a cero!!!',
			    	            buttons: Ext.Msg.OK,
			    	            icon: Ext.MessageBox.WARNING
			    			});
			    			valido = false;
			    		}
					})
					stBie.each(function (reBien){
				    	if(numDetalle==0){
				    		cadjson +="{'numsol':'"+numsol+"','codart':'"+trim(reBien.get('codart'))+"'," +
				    						"'unidad':'"+reBien.get('modalidad')+"','canart':'"+formatoNumericoMostrar(reBien.get('canart'),2,'.',',','','','-','')+"'," +
				    						"'monpre':'"+formatoNumericoMostrar(reBien.get('preart'),2,'.',',','','','-','')+"'," +
				    						"'monart':'"+reBien.get('totart')+"'," +
				    						"'spg_cuenta':'"+reBien.get('spg_cuenta')+"','codestpro1':'"+reBien.get('codestpro1')+"'," +
				                      		"'codestpro2':'"+reBien.get('codestpro2')+"','codestpro3':'"+reBien.get('codestpro3')+"'," +
				                      		"'codestpro4':'"+reBien.get('codestpro4')+"','codestpro5':'"+reBien.get('codestpro5')+"'," +
				                      		"'estcla':'"+reBien.get('estcla')+"','codfuefin':'"+reBien.get('codfuefin')+"'}"; 
				        }
				        else{
							cadjson +=",{'numsol':'"+numsol+"','codart':'"+trim(reBien.get('codart'))+"'," +
				    						"'unidad':'"+reBien.get('modalidad')+"','canart':'"+formatoNumericoMostrar(reBien.get('canart'),2,'.',',','','','-','')+"'," +
				    						"'monpre':'"+formatoNumericoMostrar(reBien.get('preart'),2,'.',',','','','-','')+"'," +
				    						"'monart':'"+reBien.get('totart')+"'," +
				    						"'spg_cuenta':'"+reBien.get('spg_cuenta')+"','codestpro1':'"+reBien.get('codestpro1')+"'," +
				                      		"'codestpro2':'"+reBien.get('codestpro2')+"','codestpro3':'"+reBien.get('codestpro3')+"'," +
				                      		"'codestpro4':'"+reBien.get('codestpro4')+"','codestpro5':'"+reBien.get('codestpro5')+"'," +
				                      		"'estcla':'"+reBien.get('estcla')+"','codfuefin':'"+reBien.get('codfuefin')+"'}";
				        }
				        numDetalle++;
					});
				}
			}
			if(valor=='S'){
				stSer = gridServicios.getStore();
				if(stSer.getCount()==0){
					Ext.Msg.show({
			        	title:'Advertencia',
			            msg: 'Debe Seleccionar al menos un Servicio!!!',
			            buttons: Ext.Msg.OK,
			            icon: Ext.MessageBox.WARNING
					});
					valido = false;
				}
				else{
					stSer.each(function (reServicio){
						if(reServicio.get('canser')==aux || reServicio.get('preser')==undefined){
			    			Ext.Msg.show({
			    	        	title:'Advertencia',
			    	            msg: 'La cantidad y el precio del servicio '+reServicio.get('codser')+' deben ser mayor a cero!!!',
			    	            buttons: Ext.Msg.OK,
			    	            icon: Ext.MessageBox.WARNING
			    			});
			    			valido = false;
			    		}
					})
					stSer.each(function (reServicio){
						precio = parseFloat(ue_formato_operaciones(reServicio.get('preser')));
						if(numDetalle==0){
							cadjson +="{'numsol':'"+numsol+"','codser':'"+trim(reServicio.get('codser'))+"'," +
											"'canser':'"+formatoNumericoMostrar(reServicio.get('canser'),2,'.',',','','','-','')+"'," +
											"'monpre':'"+formatoNumericoMostrar(reServicio.get('preser'),2,'.',',','','','-','')+"'," +
											"'monser':'"+reServicio.get('totser')+"','spg_cuenta':'"+reServicio.get('spg_cuenta')+"'," +
											"'codestpro1':'"+reServicio.get('codestpro1')+"','codestpro2':'"+reServicio.get('codestpro2')+"'," +
											"'codestpro3':'"+reServicio.get('codestpro3')+"','codestpro4':'"+reServicio.get('codestpro4')+"'," +
											"'codestpro5':'"+reServicio.get('codestpro5')+"','estcla':'"+reServicio.get('estcla')+"'," +
											"'codfuefin':'"+reServicio.get('codfuefin')+"'}";
				        }
				        else{
				            cadjson +=",{'numsol':'"+numsol+"','codser':'"+trim(reServicio.get('codser'))+"'," +
											"'canser':'"+formatoNumericoMostrar(reServicio.get('canser'),2,'.',',','','','-','')+"'," +
											"'monpre':'"+formatoNumericoMostrar(reServicio.get('preser'),2,'.',',','','','-','')+"'," +
											"'monser':'"+reServicio.get('totser')+"','spg_cuenta':'"+reServicio.get('spg_cuenta')+"'," +
											"'codestpro1':'"+reServicio.get('codestpro1')+"','codestpro2':'"+reServicio.get('codestpro2')+"'," +
											"'codestpro3':'"+reServicio.get('codestpro3')+"','codestpro4':'"+reServicio.get('codestpro4')+"'," +
											"'codestpro5':'"+reServicio.get('codestpro5')+"','estcla':'"+reServicio.get('estcla')+"'," +
											"'codfuefin':'"+reServicio.get('codfuefin')+"'}";
				        }
				        numDetalle++;
				    });
				}
			}
			if(valor=='O'){
				stCon = gridConceptos.getStore();
				if(stCon.getCount()==0){
					Ext.Msg.show({
			        	title:'Advertencia',
			            msg: 'Debe Seleccionar al menos un Concepto!!!',
			            buttons: Ext.Msg.OK,
			            icon: Ext.MessageBox.WARNING
					});
					valido = false;
				}
				else{
					stCon.each(function (reConcepto){
						if(reConcepto.get('cancon')==aux || reConcepto.get('monconsepe')==undefined){
			    			Ext.Msg.show({
			    	        	title:'Advertencia',
			    	            msg: 'La cantidad y el precio del concepto '+reConcepto.get('codconsep')+' deben ser mayor a cero!!!',
			    	            buttons: Ext.Msg.OK,
			    	            icon: Ext.MessageBox.WARNING
			    			});
			    			valido = false;
			    		}
					})
					stCon.each(function (reConcepto){
						if(numDetalle==0){
							cadjson +="{'numsol':'"+numsol+"','codconsep':'"+trim(reConcepto.get('codconsep'))+"'," +
											"'cancon':'"+formatoNumericoMostrar(reConcepto.get('cancon'),2,'.',',','','','-','')+"'," +
											"'monpre':'"+formatoNumericoMostrar(reConcepto.get('monconsepe'),2,'.',',','','','-','')+"'," +
											"'moncon':'"+reConcepto.get('totcon')+"','spg_cuenta':'"+reConcepto.get('spg_cuenta')+"'," +
											"'codestpro1':'"+reConcepto.get('codestpro1')+"','codestpro2':'"+reConcepto.get('codestpro2')+"'," +
											"'codestpro3':'"+reConcepto.get('codestpro3')+"','codestpro4':'"+reConcepto.get('codestpro4')+"'," +
											"'codestpro5':'"+reConcepto.get('codestpro5')+"','estcla':'"+reConcepto.get('estcla')+"'," +
											"'codfuefin':'"+reConcepto.get('codfuefin')+"'}";
				        }
				        else{
				            cadjson +=",{'numsol':'"+numsol+"','codconsep':'"+trim(reConcepto.get('codconsep'))+"'," +
											"'cancon':'"+formatoNumericoMostrar(reConcepto.get('cancon'),2,'.',',','','','-','')+"'," +
											"'monpre':'"+formatoNumericoMostrar(reConcepto.get('monconsepe'),2,'.',',','','','-','')+"'," +
											"'moncon':'"+reConcepto.get('totcon')+"','spg_cuenta':'"+reConcepto.get('spg_cuenta')+"'," +
											"'codestpro1':'"+reConcepto.get('codestpro1')+"','codestpro2':'"+reConcepto.get('codestpro2')+"'," +
											"'codestpro3':'"+reConcepto.get('codestpro3')+"','codestpro4':'"+reConcepto.get('codestpro4')+"'," +
											"'codestpro5':'"+reConcepto.get('codestpro5')+"','estcla':'"+reConcepto.get('estcla')+"'," +
											"'codfuefin':'"+reConcepto.get('codfuefin')+"'}";
				        }
				        numDetalle++;
				    });
				}
			}
			cadjson += "],'DetalleCargo':[";
			stCreditos = gridCreditos.getStore();
			if(stCreditos.getCount()>0){
				var numDet = 0;
				stCreditos.each(function (reCre){
					if(numDet==0){
						cadjson +="{'numsol':'"+numsol+"','codcar':'"+reCre.get('codcar')+"','monbasimp':'"+reCre.get('basimp')+"'," +
										"'monimp':'"+reCre.get('moncar')+"','monto':'"+reCre.get('totcar')+"'," +
										"'spg_cuenta':'"+reCre.get('spg_cuenta')+"','formula':'"+reCre.get('formula')+"'," +
										"'codestpro1':'"+reCre.get('codestpro1')+"','codestpro2':'"+reCre.get('codestpro2')+"'," +
										"'codestpro3':'"+reCre.get('codestpro3')+"','codestpro4':'"+reCre.get('codestpro4')+"'," +
										"'codestpro5':'"+reCre.get('codestpro5')+"','estcla':'"+reCre.get('estcla')+"'," +
										"'codfuefin':'"+reCre.get('codfuefin')+"'";
			        }
			        else{
			            cadjson +=",{'numsol':'"+numsol+"','codart':'"+reCre.get('codigo')+"'," +
										"'codcar':'"+reCre.get('codcar')+"','monbasimp':'"+reCre.get('basimp')+"'," +
										"'monimp':'"+reCre.get('moncar')+"','monto':'"+reCre.get('totcar')+"'," +
										"'spg_cuenta':'"+reCre.get('spg_cuenta')+"','formula':'"+reCre.get('formula')+"'," +
										"'codestpro1':'"+reCre.get('codestpro1')+"','codestpro2':'"+reCre.get('codestpro2')+"'," +
										"'codestpro3':'"+reCre.get('codestpro3')+"','codestpro4':'"+reCre.get('codestpro4')+"'," +
										"'codestpro5':'"+reCre.get('codestpro5')+"','estcla':'"+reCre.get('estcla')+"'," +
										"'codfuefin':'"+reCre.get('codfuefin')+"'";
			        }
					if(valor=='B'){
						cadjson += ",'codart':'"+reCre.get('codigo')+"'";
					}
					else if(valor=='S'){
						cadjson += ",'codser':'"+reCre.get('codigo')+"'";
					}
					else if(valor=='O'){
						cadjson += ",'codconsep':'"+reCre.get('codigo')+"'";
					}
					cadjson += "}";
					numDet++;
				});
			}
			cadjson += "],'DetalleCuenta':[";
			stCuenta = gridCuentas.getStore();
			if(stCuenta.getCount()>0){
				var numDetCue = 0;
				stCuenta.each(function (reCue){
					if(numDetCue==0){
						cadjson +="{'numsol':'"+numsol+"','monto':'"+reCue.get('monto')+"'," +
										"'spg_cuenta':'"+reCue.get('spg_cuenta')+"'," +
										"'codestpro1':'"+reCue.get('codestpro1')+"','codestpro2':'"+reCue.get('codestpro2')+"'," +
										"'codestpro3':'"+reCue.get('codestpro3')+"','codestpro4':'"+reCue.get('codestpro4')+"'," +
										"'codestpro5':'"+reCue.get('codestpro5')+"','estcla':'"+reCue.get('estcla')+"'," +
										"'codfuefin':'"+reCue.get('codfuefin')+"'}";
			        }
			        else{
			            cadjson +=",{'numsol':'"+numsol+"','monto':'"+reCue.get('monto')+"'," +
										"'spg_cuenta':'"+reCue.get('spg_cuenta')+"'," +
										"'codestpro1':'"+reCue.get('codestpro1')+"','codestpro2':'"+reCue.get('codestpro2')+"'," +
										"'codestpro3':'"+reCue.get('codestpro3')+"','codestpro4':'"+reCue.get('codestpro4')+"'," +
										"'codestpro5':'"+reCue.get('codestpro5')+"','estcla':'"+reCue.get('estcla')+"'," +
										"'codfuefin':'"+reCue.get('codfuefin')+"'}";
			        }
					numDetCue++;
				});
			}
			else{
				Ext.Msg.show({
		        	title:'Mensaje',
		            msg: 'Antes de guardar debe Crear Asiento!!!',
		            buttons: Ext.Msg.OK,
		            icon: Ext.MessageBox.INFO
		        });
				valido = false;
			}
			cadjson += "],'DetalleCuentaCargos':[";
			stCuentaCargos = gridCuentasCreditos.getStore();
			if(stCuentaCargos.getCount()>0){
				var subtotal = Ext.getCmp('monbasinm').getValue();
				var codpro = '----------';
				var cedbene = '----------';
				if(Ext.getCmp('tipo_destino').getValue()=='P'){
					var codpro = Ext.getCmp('cod_pro').getValue();
				}
				if(Ext.getCmp('tipo_destino').getValue()=='B'){
					var cedbene = Ext.getCmp('ced_bene').getValue();
				}
				var numDetCueCar = 0;
				stCuentaCargos.each(function (reCueCar){
					if(numDetCueCar==0){
						cadjson +="{'numsol':'"+numsol+"','codcar':'"+reCueCar.get('credito')+"'," +
										"'spg_cuenta':'"+reCueCar.get('spg_cuenta')+"','monobjret':'"+subtotal+"'," +
										"'monret':'"+reCueCar.get('moncar')+"','monto':'"+reCueCar.get('moncar')+"'," +
										"'cod_pro':'"+codpro+"','ced_bene':'"+cedbene+"','formula':'"+reCueCar.get('formula')+"'," +
										"'codestpro1':'"+reCueCar.get('codestpro1')+"','codestpro2':'"+reCueCar.get('codestpro2')+"'," +
										"'codestpro3':'"+reCueCar.get('codestpro3')+"','codestpro4':'"+reCueCar.get('codestpro4')+"'," +
										"'codestpro5':'"+reCueCar.get('codestpro5')+"','estcla':'"+reCueCar.get('estcla')+"'," +
										"'codfuefin':'"+reCueCar.get('codfuefin')+"'}";
			        }
			        else{
			            cadjson +=",{'numsol':'"+numsol+"','codcar':'"+reCueCar.get('credito')+"'," +
										"'spg_cuenta':'"+reCueCar.get('spg_cuenta')+"','monobjret':'"+subtotal+"'," +
										"'monret':'"+reCueCar.get('moncar')+"','monto':'"+reCueCar.get('moncar')+"'," +
										"'cod_pro':'"+codpro+"','ced_bene':'"+cedbene+"','formula':'"+reCueCar.get('formula')+"'," +
										"'codestpro1':'"+reCueCar.get('codestpro1')+"','codestpro2':'"+reCueCar.get('codestpro2')+"'," +
										"'codestpro3':'"+reCueCar.get('codestpro3')+"','codestpro4':'"+reCueCar.get('codestpro4')+"'," +
										"'codestpro5':'"+reCueCar.get('codestpro5')+"','estcla':'"+reCueCar.get('estcla')+"'," +
										"'codfuefin':'"+reCueCar.get('codfuefin')+"'}";
			        }
					numDetCueCar++;
				});
			}
			cadjson += "]}";
			if(valido){
				try{
			    	var objjson = Ext.util.JSON.decode(cadjson);
			        if (typeof(objjson) == 'object') {
			        	var parametros = 'ObjSon=' + cadjson;
			            Ext.Ajax.request({
			            	url : '../../controlador/sep/sigesp_ctr_sep_solicitud.php',
			                params : parametros,
			                method: 'POST',
			                success: function ( result, request){
			                	var codigo = result.responseText;
			                    if(String.trim(codigo) == '1'){
			                    	Ext.Msg.show({
			                        	title:'Mensaje',
			                            msg: exitoeliminar,
			                            buttons: Ext.Msg.OK,
			                            icon: Ext.MessageBox.INFO
			                        });
			                    	irCancelar();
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
		if(Ext.getCmp('estapro').getValue()=='1'){
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'La Solicitud ya ha sido procesada, No puede ser Eliminada!!!',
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
					url : '../../controlador/sep/sigesp_ctr_sep_solicitud.php',
					params : parametros,
					method: 'POST',
					success: function ( result, request) { 
						var codigo = result.responseText;
						if(trim(codigo)==trim(Ext.getCmp('numsol').getValue())){
							Ext.MessageBox.confirm('Confirmar', '&#191;Desea eliminar este registro&#63;', respuesta);
						}
						else{
							Ext.Msg.show({
								title:'Mensaje',
								msg: 'La Solicitud No puede ser Eliminada, No es el último archivo registrado!!!',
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