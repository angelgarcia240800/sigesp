//INICIO DEL FORMULARIO PRESUPUESTARIO//
	function AgregarCuentasPresupuestarias(contador,grid)
	{
		var fieldSetEstructura = new com.sigesp.vista.comFieldSetEstructuraPresupuesto({
			titform: 'Estructura Presupuestaria',
			style:'position:absolute;left:15px;top:15px',
			mostrarDenominacion:true,
			idtxt:'1'
		});
		//agregarListenersEstructura(fieldSetEstructura);
		
		function retornarValor(){
			if(Ext.getCmp('numniv').getValue()=='3'){
				return 190;
			}
			else{
				return 250;
			}
		}
		
		//Creando el campo de cuenta presupuestaria
		var reCuentaSPG = Ext.data.Record.create([
			{name: 'spg_cuenta'}, //campo obligatorio                             
			{name: 'denominacion'}, //campo obligatorio
			{name: 'status'}
		]);
			
		//componente catalogo de cuenta contable
		comcampocatcuentaspg = new com.sigesp.vista.comCatalogoCuentaSPG({
			idComponente:'spg'+contador,
			anchofieldset: 900,
			validarCuenta:true,
			valorStatus: '',
			reCatalogo: reCuentaSPG,
			rutacontrolador:'../../controlador/spg/sigesp_ctr_spg_comfsestructurafuentecuenta.php',
			parametros: "ObjSon={'operacion': 'cuenta'",
			posicion:'position:absolute;left:5px;top:40px', 
			tittxt:'Cuenta ',
			idtxt:'cuenta_pre',
			campovalue:'spg_cuenta',
			anchoetiquetatext:100,
			anchotext:150,
			anchocoltext:0.30, 
			idlabel:'deno_cuenta',
			labelvalue:'denominacion',
			anchocoletiqueta:0.35, 
			anchoetiqueta:300,
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'---',
			allowblank:false,
			numFiltroNoVacio: 1
		});
		//fin componente catalogo de cuenta presupuestaria
//		
//		//creando store para la operacion
//		var operacontable = [['Debe','D'],
//		                     ['Haber','H']
//	                  		]; // Arreglo que contiene los Documentos que se pueden controlar
//		
//		var stoperacontable = new Ext.data.SimpleStore({
//			fields : ['etiqueta','valor'],
//			data : operacontable
//		});
//		//fin creando store para el combo operacion
//	
//		//creando objeto combo operacion
//		var cmboperacontable = new Ext.form.ComboBox({
//			store : stoperacontable,
//			fieldLabel : 'Operaci&#243;n',
//			labelSeparator : '',
//			editable : false,
//			emptyText:'Debe',
//			displayField : 'etiqueta',
//			valueField : 'valor',
//			id : 'codopecont', // falta colocar el campo id correctamente
//			width : 150,
//			typeAhead : true,
//			triggerAction : 'all',
//			forceselection : true,
//			binding : true,
//			mode : 'local'
//		});
		
		//Creacion del formulario de agregar presupuesto
		var frmAgregarPresupuesto = new Ext.FormPanel({
			width: 865,
			height: 415, //500
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:false,
			items:[
			       fieldSetEstructura.fieldSetEstPre,
			       {
			    	   xtype:"fieldset", 
			    	   title:'',
			    	   style: 'position:absolute;left:0px;top:'+retornarValor()+'px',
			    	   border:true,
			    	   width: 850,
			    	   height: 115,
			    	   cls: 'fondo',
			    	   items:[comcampocatcuentaspg.fieldsetCatalogo,/*{
			    		   style:'position:absolute;left:15px;top:45px',
			    		   layout:"column",
			    		   border:false,
			    		   items: [{
			    			   layout:"form",
			    			   border:false,
			    			   labelWidth:100,
			    			   items: [{
			    				   xtype:"textfield",
			    				   labelSeparator:'',
			    				   fieldLabel:'Cuenta',
			    				   name:'ctapresup',
			    				   id:'ctapresup',
			    				   width:185,
			    				   autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '25', onkeypress: "return keyRestrict(event,'0123456789');"}
			    			   }]
			    		   }]
			    	   },
			    	   {
			    		   style:'position:absolute;left:315px;top:45px',
			    		   layout:"column",
			    		   border:false,
			    		   items: [{
			    			   layout:"form",
			    			   border:false,
			    			   items: [{
			    				   xtype:"button",
			    				   id:'btnBuscarCP',
			    				   iconCls:'menubuscar',
			    				   handler: function(){
			    				   	  var arrEstructura = fieldSetEstructura.obtenerArrayEstructura();
			    				   	  var arrCodigos = fieldSetEstructura.obtenerArrayEstructuraFormato();
			    				   	  if(arrCodigos[0]=='' || arrCodigos[1]=='' || arrCodigos[2]==''){
			    				   		 Ext.Msg.show({
			    				   			 title:'Mensaje',
			    				   			 msg:'Debe completar la programatica',
			    				   			 buttons: Ext.Msg.OK,
			    				   			 icon: Ext.MessageBox.INFO
			    				   		 }); 
			    				   	  }
									  else{
										  if(arrCodigos[3]=='0000000000000000000000000' && arrCodigos[4]=='0000000000000000000000000'){
//											  CatalogoCtaPresupuestaria(arrEstructura,arrCodigos,'','');
										  }
										  else{
											  if(arrCodigos[3]=='' || arrCodigos[4]==''){
												  Ext.Msg.show({
													  title:'Mensaje',
													  msg:'Debe completar la programatica',
													  buttons: Ext.Msg.OK,
													  icon: Ext.MessageBox.INFO
												  }); 
						    				  }
											  else{
//												  CatalogoCtaPresupuestaria(arrEstructura,arrCodigos,arrCodigos[3],arrCodigos[4]);
											  }
										  }
									  }
								   }
			    			   }]
			    		   }]
			    	   },*/
			    	   {
			    		   style:'position:absolute;left:15px;top:15px',
			    		   layout:"column",
			    		   defaults:{border: false},
			    		   items: [{
			    			   layout:"form",
			    			   border:false,
			    			   labelWidth:100,
			    			   items: [{
			    				   xtype:'textfield',
			    				   labelSeparator:'',
			    				   fieldLabel:'Documento',
			    				   name:'docgasto',
			    				   id:'agrdocgasto',											
			    				   width: 185,
			    				   readOnly:true,
			    				   value:Ext.getCmp('numrecdoc').getValue(),
			    				}]
			    		   }]
			    	   },
			    	   {
			    		   style:'position:absolute;left:15px;top:75px',
			    		   layout:"column",
			    		   defaults:{border: false},
			    		   items: [{
			    			   layout:"form",
			    			   border:false,
			    			   labelWidth:100,
			    			   items: [{
			    				   xtype:'textfield',
			    				   labelSeparator:'',
			    				   fieldLabel:'Monto',
			    				   name:'mongasto',
			    				   id:'catmongasto',		//ID INCORRECTO									
			    				   width: 185,
			    				   autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789.');"},
			    				   listeners:{
										'blur':function(objeto)
										{
											var numero = objeto.getValue();
											valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
											objeto.setValue(valor);
										  
										},
										'focus':function(objeto)
										{
											var numero = formatoNumericoEdicion(objeto.getValue());
											objeto.setValue(numero);
										}
									}
			    			   }]
			    		   }]
			    	   },
			    	   {
			    		   style:'position:absolute;left:315px;top:75px',
			    		   layout:"column",
			    		   border:false,
			    		   items: [{
			    			   layout:"form",
			    			   border:false,
			    			   items: [{
			    				   xtype:"button",
			    				   id:'btnaceptar',
			    				   iconCls:'bmenuaceptar',
			    				   handler: function(){}
			    			   }]
			    		   }]
			    	   },
			    	   {
			    		   style:'position:absolute;left:350px;top:75px',
			    		   layout:"column",
			    		   border:false,
			    		   items: [{
			    			   layout:"form",
			    			   border:false,
			    			   items: [{
			    				   xtype:"button",
			    				   id:'btnaceptar',
			    				   iconCls:'menueliminar',
			    				   listeners: {
			    				   'click': function ()
			    				   {
			    				   	ventanaAgregarPresupuesto.close();
			    				   }
			    			   }
			    			   }]
			    		   }]
			    	   },	
			    	   ]
			       }]  
		  	});

		var ventanaAgregarPresupuesto = new Ext.Window({
			title: "<H1 align='center'>Detalles Presupuestarios</H1>",
			width:880,
			height:445, //515 
			modal: true,
			closable:false,
			plain: false,
			frame:true,
			items:[frmAgregarPresupuesto],
			buttons: [{
				text:'Aceptar',  
				handler: function(){
//					if(Ext.getCmp('numdoc').getValue()=='' || Ext.getCmp('cuenta_con').getValue()=='' ||
//					   Ext.getCmp('monto').getValue()=='' || Ext.getCmp('monto').getValue()=='0,00'){
//						Ext.Msg.show({
//							title:'Mensaje',
//							msg:'Debe completar todos los datos, y el monto debe ser mayor a cero !!!',
//							buttons: Ext.Msg.OK,
//							icon: Ext.MessageBox.INFO
//						});
//					}
//					else{
//						var operacion = 'D';
//						var montoD = 0;
//						var montoH = 0;
//						if(Ext.getCmp('totdeb').getValue()!=''){
//							montoD = parseFloat(ue_formato_operaciones(Ext.getCmp('totdeb').getValue()));
//						}
//						if(Ext.getCmp('tothab').getValue()==''){
//							montoH = parseFloat(ue_formato_operaciones(Ext.getCmp('tothab').getValue()));
//						}
//						if(Ext.getCmp('codopecont').getValue()!=''){
//							operacion = Ext.getCmp('codopecont').getValue();
//						}
//						var reDetCon = Ext.data.Record.create([
//						   	{name: 'numrecdoc'},
//						    {name: 'sc_cuenta'},
//						    {name: 'debhab'},
//						    {name: 'procede_doc'},
//						    {name: 'montoD'},
//						    {name: 'montoH'}
//						]);
//						if(operacion=='D'){
//							var detgasInt = new reDetCon({
//								'numrecdoc':Ext.getCmp('numdoc').getValue(),
//								'sc_cuenta':Ext.getCmp('cuenta_con').getValue(),
//								'debhab':operacion,
//								'montoD':Ext.getCmp('monto').getValue()
//							});
//							monauxuno = parseFloat(ue_formato_operaciones(Ext.getCmp('monto').getValue()));
//							montoD += monauxuno;
//						}
//						else if(operacion=='H'){
//							var detgasInt = new reDetCon({
//								'numrecdoc':Ext.getCmp('numdoc').getValue(),
//								'sc_cuenta':Ext.getCmp('cuenta_con').getValue(),
//								'debhab':operacion,
//								'montoH':Ext.getCmp('monto').getValue()
//							});
//							monauxdos = parseFloat(ue_formato_operaciones(Ext.getCmp('monto').getValue()));
//							montoH += monauxdos;
//						}
//						if(grid.getStore().getCount()==0){
//							grid.store.insert(0,detgasInt);
//						}
//						else{
//							var entro=false;
//							grid.store.each(function (reDetCon){
//								if(reDetCon.get('sc_cuenta')==Ext.getCmp('cuenta_con').getValue()){
//									Ext.Msg.show({
//										 title:'Mensaje',
//										 msg: 'El Detalle Contable ya existe...',
//										 buttons: Ext.Msg.OK,
//										 icon: Ext.MessageBox.INFO
//									 });
//									entro=true;
//								}
//							})
//							if(!entro){
//								grid.store.insert(0,detgasInt);
//							}
//						}
//						Ext.getCmp('totdeb').setValue(formatoNumericoMostrar(montoD,2,'.',',','','','-',''));
//						Ext.getCmp('tothab').setValue(formatoNumericoMostrar(montoH,2,'.',',','','','-',''));
//						ventanaAgregarPresupuesto.close();
//					}	
				}
			},{
		   		text: 'Salir',
	   			handler:function(){
					ventanaAgregarPresupuesto.close();
	   		    }
	   		}]
		});
		ventanaAgregarPresupuesto.show();
	}
	//FIN DEL FORMULARIO PRESUPUESTARIAS//