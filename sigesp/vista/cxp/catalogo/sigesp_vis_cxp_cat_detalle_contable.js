//INICIO DEL FORMULARIO CONTABLE//
	function AgregarCuentasContables(contador,grid)
	{
		
		//Creando el campo de cuenta contable
		var reCuentaContable = Ext.data.Record.create([
			{name: 'sc_cuenta'}, //campo obligatorio                             
			{name: 'denominacion'}, //campo obligatorio
			{name: 'status'}
		]);
			
		//componente catalogo de cuenta contable
		comcampocatcuentacontable = new com.sigesp.vista.comCatalogoCuentaContable({
			idComponente:'scf'+contador,
			anchofieldset: 900,
			validarCuenta:true,
			valorStatus: '',
			reCatalogo: reCuentaContable,
			rutacontrolador:'../../controlador/scg/sigesp_ctr_scg_comcatcuentacontable.php',
			parametros: "ObjSon={'operacion': 'buscarCuentaContables'",
			posicion:'position:absolute;left:5px;top:40px', 
			tittxt:'Cuenta Contable',
			idtxt:'cuenta_con',
			campovalue:'sc_cuenta',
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
		//fin componente catalogo de cuenta contable
		
		//creando store para la operacion
		var operacontable = [['Debe','D'],
		                     ['Haber','H']
	                  		]; // Arreglo que contiene los Documentos que se pueden controlar
		
		var stoperacontable = new Ext.data.SimpleStore({
			fields : ['etiqueta','valor'],
			data : operacontable
		});
		//fin creando store para el combo operacion
	
		//creando objeto combo operacion
		var cmboperacontable = new Ext.form.ComboBox({
			store : stoperacontable,
			fieldLabel : 'Operaci&#243;n',
			labelSeparator : '',
			editable : false,
			emptyText:'Debe',
			displayField : 'etiqueta',
			valueField : 'valor',
			id : 'codopecont', // falta colocar el campo id correctamente
			width : 150,
			typeAhead : true,
			triggerAction : 'all',
			forceselection : true,
			binding : true,
			mode : 'local'
		});
		
		//Creacion del formulario de agregar detalle contable
		var frmAgregarContable= new Ext.FormPanel({
			width: 700,
			height: 180, 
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
							fieldLabel:'Número de Documento',
							name:'numdoc',
							id:'numdoc',	
							autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');"},
							width: 185,
							value:Ext.getCmp('numrecdoc').getValue(),
						}]
					}]
				},comcampocatcuentacontable.fieldsetCatalogo,
				{
					style:'position:absolute;left:15px;top:85px',
					layout:"column",
					defaults:{border: false},
					items: [{
						layout:"form",
						border:false,
						labelWidth:100,
						items: [cmboperacontable]
					}]
				},
				{
					style:'position:absolute;left:15px;top:120px',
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
							name:'moncon',
							id:'monto',											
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
				}]
			}]  
		});

		var ventanaAgregarContable = new Ext.Window({
			title: "<H1 align='center'>Detalles Contables</H1>",
			width:710,
			height:250, 
			modal: true,
			closable:false,
			plain: false,
			frame:true,
			items:[frmAgregarContable],
			buttons: [{
				text:'Aceptar',  
				handler: function(){
					var aux = formatoNumericoMostrar(0,2,'.',',','','','-','');
					if(Ext.getCmp('numdoc').getValue()=='' || Ext.getCmp('cuenta_con').getValue()=='' ||
					   Ext.getCmp('monto').getValue()=='' || Ext.getCmp('monto').getValue()==aux){
						Ext.Msg.show({
							title:'Mensaje',
							msg:'Debe completar todos los datos, y el monto debe ser mayor a cero !!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
					}
					else{
						var operacion = 'D';
						if(Ext.getCmp('codopecont').getValue()!=''){
							operacion = Ext.getCmp('codopecont').getValue();
						}
						var reDetCon = Ext.data.Record.create([
						   	{name: 'numrecdoc'},
						    {name: 'sc_cuenta'},
						    {name: 'debhab'},
						    {name: 'procede_doc'},
						    {name: 'montoD'},
						    {name: 'montoH'}
						]);
						if(operacion=='D'){
							var detgasInt = new reDetCon({
								'numrecdoc':Ext.getCmp('numdoc').getValue(),
								'sc_cuenta':Ext.getCmp('cuenta_con').getValue(),
								'debhab':operacion,
								'montoD':Ext.getCmp('monto').getValue()
							});
						}
						else if(operacion=='H'){
							var detgasInt = new reDetCon({
								'numrecdoc':Ext.getCmp('numdoc').getValue(),
								'sc_cuenta':Ext.getCmp('cuenta_con').getValue(),
								'debhab':operacion,
								'montoH':Ext.getCmp('monto').getValue()
							});
						}
						if(grid.getStore().getCount()==0){
							grid.store.insert(0,detgasInt);
						}
						else{
							var entro=false;
							grid.store.each(function (reDetCon){
								if(reDetCon.get('sc_cuenta')==Ext.getCmp('cuenta_con').getValue()){
									Ext.Msg.show({
										 title:'Mensaje',
										 msg: 'El Detalle Contable ya existe...',
										 buttons: Ext.Msg.OK,
										 icon: Ext.MessageBox.INFO
									 });
									entro=true;
								}
							})
							if(!entro){
								grid.store.insert(0,detgasInt);
							}
						}
						AcumularTotalesContables();
						ventanaAgregarContable.close();
					}	
				}
			},{
		   		text: 'Salir',
	   			handler:function(){
				ventanaAgregarContable.close();
	   		    }
	   		}]
		});
		ventanaAgregarContable.show();
	}
	//FIN DEL FORMULARIO CONTABLE//