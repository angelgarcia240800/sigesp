//INICIO DEL FORMULARIO AGREGAR PRESUPUESTO//
	function AgregarPresupuesto(contador)
	{
		
		//Creando el campo de cuenta spi
		var reCuentaSPI = Ext.data.Record.create([
			{name: 'spi_cuenta'}, //campo obligatorio                             
			{name: 'denominacion'}, //campo obligatorio
			{name: 'status'}
		]);
			
		//componente catalogo de cuenta spi
		comcampocatcuentaspi = new com.sigesp.vista.comCatalogoCuentaSPI({
			idComponente:'spi'+contador,
			anchofieldset: 900,
			validarCuenta:true,
			valorStatus: '',
			reCatalogo: reCuentaSPI,
			rutacontrolador:'../../controlador/spi/sigesp_ctr_spi_catcuentaspi.php',
			parametros: "ObjSon={'operacion': 'catalogo'",
			posicion:'position:absolute;left:5px;top:125px', 
			tittxt:'Cuenta ',
			idtxt:'cuenta_spi',
			campovalue:'spi_cuenta',
			anchoetiquetatext:100,
			anchotext:185,
			anchocoltext:0.34, 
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
		
		//Creacion del formulario de agregar presupuesto
		var frmAgregarPresupuesto = new Ext.FormPanel({
			width: 770,
			height: 230, 
			style: 'position:absolute;left:5px;top:0px',
			frame: true,
			autoScroll:false,
			items:[{
				xtype:"fieldset", 
				title:'Datos del Documento',
				border:true,
				width: 750,
				height: 210,
				cls: 'fondo',
				items:[{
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
							id:'agrdocing',	
							autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');"},
							width: 185,
							value:Ext.getCmp('comprobante').getValue(),
						}]
					}]
				},
				{
					style:'position:absolute;left:15px;top:45px',
					layout:"column",
					defaults:{border: false},
					items: [{
						layout:"form",
						border:false,
						labelWidth:100,
						items: [{
							xtype:'textfield',
							labelSeparator:'',
							fieldLabel:'Descripci&#243;n',
							autoCreate: {tag: 'input', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
							name:'desgasto',
							id:'catdesing',									
							width: 600,
							value:Ext.getCmp('descripcion').getValue(),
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
							fieldLabel:'Procedencia',
							name:'progasto',
							id:'catproing',										
							width: 185,
							readOnly:true,
							value:'SPIAUM'
						}]
					}]
				},
				{
					style:'position:absolute;left:15px;top:105px',
					layout:"column",
					defaults:{border: false},
					items: [{
						layout:"form",
						border:false,
						labelWidth:100,
						items: [{
							xtype:'textfield',
							labelSeparator:'',
							fieldLabel:'Operación',
							name:'operacion',
							id:'opecmp',										
							width: 185,
							readOnly:true,
							value:'AU'
						}]
					}]
				},comcampocatcuentaspi.fieldsetCatalogo,
				{
					style:'position:absolute;left:15px;top:170px',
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
							id:'catmoning',											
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
				},{
					xtype: 'hidden',
					id: 'sc_cuenta',
					binding:true,
					defaultvalue:''
				}]
			}]  
		});

		var ventanaAgregarPresupuesto = new Ext.Window({
			title: "<H1 align='center'>Entrada de Comprobante de Ingreso</H1>",
			width:780,
			height:290, 
			modal: true,
			closable:false,
			plain: false,
			frame:true,
			items:[frmAgregarPresupuesto],
			buttons: [{
				text:'Aceptar',  
				handler: function(){
					if(Ext.getCmp('agrdocing').getValue()=='' || Ext.getCmp('catdesing').getValue()=='' ||
					   Ext.getCmp('catmoning').getValue()=='' || Ext.getCmp('cuenta_spi').getValue()==''){
						Ext.Msg.show({
							title:'Mensaje',
							msg:'Debe completar todos los datos',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
					}
					else{
						var reDetIng = Ext.data.Record.create([
						   	{name: 'spi_cuenta'},
						   	{name: 'denominacion'},
						   	{name: 'procede'},
						   	{name: 'operacion'},
						   	{name: 'documento'},
						   	{name: 'monto'},
						   	{name: 'sc_cuenta'}
						]);
						var detgasInt = new reDetIng({
							'spi_cuenta':Ext.getCmp('cuenta_spi').getValue(),
							'documento':Ext.getCmp('agrdocing').getValue(),
							'descripcion':Ext.getCmp('catdesing').getValue(),
							'procede_doc':Ext.getCmp('catproing').getValue(),
							'operacion':Ext.getCmp('opecmp').getValue(),
							'monto':Ext.getCmp('catmoning').getValue(),
						});
						if(gridDetPresupuestario.getStore().getCount()==0){
							gridDetPresupuestario.store.insert(0,detgasInt);
						}
						else{
							var entro=false;
							gridDetPresupuestario.store.each(function (reDetIng){
								if(reDetIng.get('spi_cuenta')==Ext.getCmp('cuenta_spi').getValue()){
									Ext.Msg.show({
										 title:'Mensaje',
										 msg: 'El Detalle Presupuestario ya existe...',
										 buttons: Ext.Msg.OK,
										 icon: Ext.MessageBox.INFO
									 });
									entro=true;
								}
							})
							if(!entro){
								gridDetPresupuestario.store.insert(0,detgasInt);
							}
						}
						acumularTotalIngreso(gridDetPresupuestario,'totalpre');
						ventanaAgregarPresupuesto.close();
					}	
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
	//FIN DEL FORMULARIO AGREGAR PRESUPUESTO//