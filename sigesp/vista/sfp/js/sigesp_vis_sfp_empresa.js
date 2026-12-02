/**
 * 
 */
var formulario = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;
var Actualizar = null; 
var gridVentanaCatalogo = null;

Ext.onReady(function(){ 
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//Creando el Formulario Principal
	var Xpos = ((screen.width/2)-(380)); //430
	var Ypos = ((screen.height/2)-(310));
	formulario = new Ext.FormPanel({
		title: "<H1 align='center'>Definición de Empresa</H1>",
		applyTo: 'formulario',
		frame:true,
		autoScroll:true,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', // 'position:absolute;margin-left:'+Xpos+'px;margin-top:45px;',
		width: 750,
		height: 450,
		items: [{
			xtype:"tabpanel", //Inicio del Tabpanel
			activeTab:0,
			deferredRender:false,
			enableTabScroll:true,
			autoScroll:false,
			width:720,
			height: 415, //
		    border:false,
		    frame:true,
		    id:"tabordcomp",
		    items:[{
		    	title:"Datos B&#225;sicos", //Primera pestaña del tabpanel (Datos Basicos)
			    labelWidth:150,
				layout:"form",
				frame:true,
				height:380, 
				width:680,
				id:'tabdatbas',
				listeners:{
	 				'beforeshow': function(componente){
	 				}
            	},
			   	items: [{
			   		xtype:"fieldset", 
				    title:'Datos B&#225;sicos de la Empresa',
				    style: 'position:absolute;left:10px;top:5px',
				    border:true,
				    width: 650,
				    cls :'fondo',
				    height: 280,
				    items: [{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:15px;top:20px',
						items: [{
							layout: "form",
							border: false,
							labelWidth: 100,
							items: [{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Código',
								name: 'codigo',
								id: 'codemp',
								width: 150,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								allowBlank:false,
								autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '4'},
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
							labelWidth:100,
							items:[{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Denominación',
								name: 'nombre',
								id: 'nombre',
								width: 400,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								allowBlank:true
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
				    	labelWidth:100,
				    	items:[{
				    		xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'RIF',
							name: 'rif',
							id: 'rifemp',
							width: 150,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
	   						allowBlank:true,
							autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '12'},
	   						listeners:{
	   							'blur' : function(campo){
	   								var regExPattern = /^[JV]-\d{8}-\d$/
	   									if (!campo.getValue().match(regExPattern)){
	   										Ext.Msg.show({
	   											title:'Advertencia',
	   											msg: 'El formato del RIF es incorrecto, use [JGVE]-[99999999]-[9]',
	   											buttons: Ext.Msg.OK,
	   											icon: Ext.MessageBox.WARNING
	   										});
	   									}
	   								uf_verificar_rif(campo.getValue());
	   							}
	   						}
					  }]
					}]
				},
				{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:110px', 
					items: [{
						layout: "form",
						border: false,
						labelWidth: 100,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Forma Jurídica',
							id: 'forma_juri',
							width: 300, 
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true
						}]
					}]
				},
				{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:140px',
					border:false,
					items:[{
						layout: "form",
						border: false,
						labelWidth: 100,
						items:[{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Año de Inicio',
							id: 'ano_inicio',
							width: 50, 
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true,
							value: new Date().format('Y'),
							autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '4', onkeypress: "return keyRestrict(event,'0123456789');"}
						 }]
					 }]
				},
				{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:170px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						labelWidth:100,
						items:[{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Sector',
							id: 'sector',
							width: 300, 
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true,
						}]
					}]
				},
				{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:200px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						labelWidth:100,
						items:[{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Base Legal',
							id: 'base_legal',
							width: 300, 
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
			title:"Misión/Visión", //Primera pestaña del tabpanel (Datos Basicos)
		    labelWidth:150,
			layout:"form",
			frame:true,
			height:380, 
			width:680,
			id:'tabmisvis',
			listeners:{
 				'beforeshow': function(componente){
 				}
        	},
		   	items: [{
		   		xtype:"fieldset", 
			    title:'Misión/Visión',
			    style: 'position:absolute;left:10px;top:10px',
			    border:true,
			    width: 650,
			    cls :'fondo',
			    height: 200,
			    items: [{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:20px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 80,
						items: [{
							xtype: 'textarea',
							labelSeparator :'',
							fieldLabel: 'Misión',
							id: 'mision',
							width: 500,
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
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:80px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 80,
						items: [{
							xtype: 'textarea',
							labelSeparator :'',
							fieldLabel: 'Visión',
							id: 'vision',
							width: 500,
							height: 50,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true,
							autoCreate: {tag: 'textarea', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
						}]
					}]
				}]
		   	}]
		},
		{
			title: "Datos de Contacto", //Tercera pestaña del tabpanel (Ubicacion y Moneda)
			labelWidth: 150,
			layout: "form",
			frame: true,
			height: 380,
			width: 680,
			id: 'tabubigeomonext',
			listeners:{
 				'beforeshow': function(componente)
				 {
				 }
            },
			items: [{
				xtype:"fieldset", 
			    title:'Datos de Contacto',
			    style: 'position:absolute;left:10px;top:5px',
			    border:true,
			    width: 650,
			    cls :'fondo',
			    height: 230,
			    items: [{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:10px;top:20px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 100,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Estado',
							id: 'estemp',
							width: 250,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true,
							autoCreate: {tag: 'input', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ');"},
						}]
					}]
				},
				{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:10px;top:50px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 100,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Ciudad',
							id: 'ciuemp',
							width: 250,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true,
							autoCreate: {tag: 'input', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ');"},
						}]
					}]
				},
			    {
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:10px;top:80px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 100,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Dirección',
							id: 'diremp',
							width: 400,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true,
							autoCreate: {tag: 'input', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
						}]
					}]
				},
				{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:10px;top:110px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 100,
						items: [{
							xtype: 'textfield',
	   						labelSeparator :'',
	   						fieldLabel: 'Tel&#233;fono',
	   						name: 'Telefono',
	   						id: 'telemp',
	   						width: 150,
	   						binding:true,
	   						hiddenvalue:'',
	   						autoCreate: {tag: 'input', type: 'text', size: '50', autocomplete: 'off', maxlength: '50', onkeypress: "return keyRestrict(event,'0123456789-');"},
	   						defaultvalue:'',
	   						allowBlank:true
						}]
					}]
				},{
   					layout:"column",
   					border:false,
   					style: 'position:absolute;left:10px;top:140px',
   					items:[{													
   						layout:"form",
   						border:false,
   						labelWidth:100,
   						items:[{
   							xtype: 'textfield',
   							labelSeparator :'',
   							fieldLabel: 'Fax',
   							name: 'Fax',
   							id: 'faxemp',
   							width: 150,
   							binding:true,
   							hiddenvalue:'',
   							autoCreate: {tag: 'input', type: 'text', size: '30', autocomplete: 'off', maxlength: '30', onkeypress: "return keyRestrict(event,'0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
   							defaultvalue:'',
   							allowBlank:true
   						}]
   					}]
   				},{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:10px;top:170px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 100,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Sitio Web',
							id: 'website',
							width: 250,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true,
							autoCreate: {tag: 'input', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
						}]
					}]
				}]
			}]
		},{
			title: "Datos del Personal", //Tercera pestaña del tabpanel (Ubicacion y Moneda)
			labelWidth: 150,
			layout: "form",
			frame: true,
			height: 380,
			width: 680,
			id: 'tabdatospersonal',
			listeners:{
 				'beforeshow': function(componente)
				 {
				 }
            },
			items: [{
				height:300,
				layout:"accordion",
				style: 'position:absolute;left:15px;top:15px',
				width:650,
				frame:true,
				layoutConfig:{
					activeOnTop:false,
					animate:true,
					collapseFirst:true,
					fill:true,
					titleCollapse:true
				},
				items:[{
					title:"Presidente de la Institución",
					iconCls :'bmenuagregar',
					collapsed : true,
					items:[{
						xtype:"fieldset", 
					    title:'',
					    style: 'position:absolute;left:10px;top:10px',
					    border:true,
					    width: 550,
					    cls :'fondo',
					    height: 130,
					    items: [{
							layout:"column",
							defaults: {border: false},
							style: 'position:absolute;left:10px;top:20px',
							border:false,
							items:[{
								layout:"form",
								border:false,
								labelWidth:100,
								items:[{
									xtype: 'textfield',
									labelSeparator :'',
									fieldLabel: 'Nombre',
									name: 'nom_presi',
									id: 'nom_presi',
									width: 400,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true
							 }]
						}]
					},{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:10px;top:50px',
							items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
									xtype: 'textfield',
			   						labelSeparator :'',
			   						fieldLabel: 'Tel&#233;fono',
			   						name: 'tel_presi',
			   						id: 'tel_presi',
			   						width: 150,
			   						binding:true,
			   						hiddenvalue:'',
			   						autoCreate: {tag: 'input', type: 'text', size: '50', autocomplete: 'off', maxlength: '50', onkeypress: "return keyRestrict(event,'0123456789-');"},
			   						defaultvalue:'',
			   						allowBlank:true
								}]
							}]
						},
						{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:10px;top:80px',
							items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
									xtype: 'textfield',
									labelSeparator :'',
									fieldLabel: 'Correo Electrónico',
									id: 'email_presi',
									width: 250,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									autoCreate: {tag: 'input', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
								}]
							}]
						}]
					}]
				},{
					title:"Planificación y Presupuesto",
					iconCls :'bmenuagregar',
					collapsed : true,
					items:[{
						xtype:"fieldset", 
					    title:'',
					    style: 'position:absolute;left:10px;top:10px',
					    border:true,
					    width: 550,
					    cls :'fondo',
					    height: 130,
					    items: [{
							layout:"column",
							defaults: {border: false},
							style: 'position:absolute;left:10px;top:20px',
							border:false,
							items:[{
								layout:"form",
								border:false,
								labelWidth:100,
								items:[{
									xtype: 'textfield',
									labelSeparator :'',
									fieldLabel: 'Nombre',
									name: 'nom_dirplan',
									id: 'nom_dirplan',
									width: 400,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true
							 }]
						}]
					},{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:10px;top:50px',
							items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
									xtype: 'textfield',
			   						labelSeparator :'',
			   						fieldLabel: 'Tel&#233;fono',
			   						name: 'tel_dirplan',
			   						id: 'tel_dirplan',
			   						width: 150,
			   						binding:true,
			   						hiddenvalue:'',
			   						autoCreate: {tag: 'input', type: 'text', size: '50', autocomplete: 'off', maxlength: '50', onkeypress: "return keyRestrict(event,'0123456789-');"},
			   						defaultvalue:'',
			   						allowBlank:true
								}]
							}]
						},
						{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:10px;top:80px',
							items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
									xtype: 'textfield',
									labelSeparator :'',
									fieldLabel: 'Correo Electrónico',
									id: 'email_dirplan',
									width: 250,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									autoCreate: {tag: 'input', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
								}]
							}]
						}]
					}]
				},{
					title:"Administración y/o Finanzas",
					iconCls :'bmenuagregar',
					collapsed : true,
					items:[{
						xtype:"fieldset", 
					    title:'',
					    style: 'position:absolute;left:10px;top:10px',
					    border:true,
					    width: 550,
					    cls :'fondo',
					    height: 130,
					    items: [{
							layout:"column",
							defaults: {border: false},
							style: 'position:absolute;left:10px;top:20px',
							border:false,
							items:[{
								layout:"form",
								border:false,
								labelWidth:100,
								items:[{
									xtype: 'textfield',
									labelSeparator :'',
									fieldLabel: 'Nombre',
									name: 'nom_diradmin',
									id: 'nom_diradmin',
									width: 400,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true
							 }]
						}]
					},{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:10px;top:50px',
							items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
									xtype: 'textfield',
			   						labelSeparator :'',
			   						fieldLabel: 'Tel&#233;fono',
			   						name: 'tel_diradmin',
			   						id: 'tel_diradmin',
			   						width: 150,
			   						binding:true,
			   						hiddenvalue:'',
			   						autoCreate: {tag: 'input', type: 'text', size: '50', autocomplete: 'off', maxlength: '50', onkeypress: "return keyRestrict(event,'0123456789-');"},
			   						defaultvalue:'',
			   						allowBlank:true
								}]
							}]
						},
						{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:10px;top:80px',
							items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
									xtype: 'textfield',
									labelSeparator :'',
									fieldLabel: 'Correo Electrónico',
									id: 'email_diradmin',
									width: 250,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									autoCreate: {tag: 'input', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
								}]
							}]
						}]
					}]
				},{
					title:"Recursos Humanos y/o Personal",
					iconCls :'bmenuagregar',
					collapsed : true,
					items:[{
						xtype:"fieldset", 
					    title:'',
					    style: 'position:absolute;left:10px;top:10px',
					    border:true,
					    width: 550,
					    cls :'fondo',
					    height: 130,
					    items: [{
							layout:"column",
							defaults: {border: false},
							style: 'position:absolute;left:10px;top:20px',
							border:false,
							items:[{
								layout:"form",
								border:false,
								labelWidth:100,
								items:[{
									xtype: 'textfield',
									labelSeparator :'',
									fieldLabel: 'Nombre',
									name: 'nom_dirrh',
									id: 'nom_dirrh',
									width: 400,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true
							 }]
						}]
					},{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:10px;top:50px',
							items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
									xtype: 'textfield',
			   						labelSeparator :'',
			   						fieldLabel: 'Tel&#233;fono',
			   						name: 'tel_dirrh',
			   						id: 'tel_dirrh',
			   						width: 150,
			   						binding:true,
			   						hiddenvalue:'',
			   						autoCreate: {tag: 'input', type: 'text', size: '50', autocomplete: 'off', maxlength: '50', onkeypress: "return keyRestrict(event,'0123456789-');"},
			   						defaultvalue:'',
			   						allowBlank:true
								}]
							}]
						},
						{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:10px;top:80px',
							items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
									xtype: 'textfield',
									labelSeparator :'',
									fieldLabel: 'Correo Electrónico',
									id: 'email_dirrh',
									width: 250,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									autoCreate: {tag: 'input', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
								}]
							}]
						}]
					}]
				},{
					title:"Analistas Responsables del Presupuesto",
					iconCls :'bmenuagregar',
					collapsed : true,
					items:[{
						xtype:"fieldset", 
					    title:'',
					    style: 'position:absolute;left:10px;top:10px',
					    border:true,
					    width: 550,
					    cls :'fondo',
					    height: 130,
					    items: [{
							layout:"column",
							defaults: {border: false},
							style: 'position:absolute;left:10px;top:20px',
							border:false,
							items:[{
								layout:"form",
								border:false,
								labelWidth:100,
								items:[{
									xtype: 'textfield',
									labelSeparator :'',
									fieldLabel: 'Nombre',
									name: 'nom_respre',
									id: 'nom_respre',
									width: 400,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true
							 }]
						}]
					},{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:10px;top:50px',
							items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
									xtype: 'textfield',
			   						labelSeparator :'',
			   						fieldLabel: 'Tel&#233;fono',
			   						name: 'tel_respre',
			   						id: 'tel_respre',
			   						width: 150,
			   						binding:true,
			   						hiddenvalue:'',
			   						autoCreate: {tag: 'input', type: 'text', size: '50', autocomplete: 'off', maxlength: '50', onkeypress: "return keyRestrict(event,'0123456789-');"},
			   						defaultvalue:'',
			   						allowBlank:true
								}]
							}]
						},
						{
							layout: "column",
							defaults: {border: false},
							style: 'position:absolute;left:10px;top:80px',
							items: [{
								layout: "form",
								border: false,
								labelWidth: 100,
								items: [{
									xtype: 'textfield',
									labelSeparator :'',
									fieldLabel: 'Correo Electrónico',
									id: 'email_respre',
									width: 250,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									autoCreate: {tag: 'input', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
								}]
							}]
						}]
					}]
				}]
			}]
		},{
			title: "Política Presupuestaria", //Tercera pestaña del tabpanel (Ubicacion y Moneda)
			labelWidth: 150,
			layout: "form",
			frame: true,
			height: 380,
			width: 680,
			id: 'tabpoliticapres',
			listeners:{
 				'beforeshow': function(componente)
				 {
				 }
            },
			items: [{
				xtype:"fieldset", 
			    title:'Política Presupuestaria',
			    style: 'position:absolute;left:10px;top:10px',
			    border:true,
			    width: 650,
			    cls :'fondo',
			    height: 200,
			    items: [{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:20px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 100,
						items: [{
							xtype: 'textarea',
							labelSeparator :'',
							fieldLabel: 'Composición del Patrimonio',
							id: 'compat',
							width: 500,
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
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:80px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 100,
						items: [{
							xtype: 'textarea',
							labelSeparator :'',
							fieldLabel: 'Política Presupuestaria',
							id: 'politicapre',
							width: 500,
							height: 80,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true,
							autoCreate: {tag: 'textarea', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
						}]
					}]
				}]
			}]
		}]
	}]
});//fin del tabpanel	
});
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	function CatalogoEmpresa(){
		//Creando datastore y columnmodel para el catalogo de empresas
		var reVentana = Ext.data.Record.create([
		      {name: 'codemp'},
			  {name: 'nombre'},
			  {name: 'telemp'},
			  {name: 'faxemp'},
			  {name: 'email'},
			  {name: 'website'},
			  {name: 'rifemp'},
			  {name: 'nitemp'},
			  {name: 'estemp'},
			  {name: 'ciuemp'},
			  {name: 'zonpos'},
			  {name: 'forma_juri'},
			  {name: 'ano_inicio'},
			  {name: 'mision'},
			  {name: 'vision'},
			  {name: 'nom_presi'},
			  {name: 'tel_presi'},
			  {name: 'email_presi'},
			  {name: 'nom_dirplan'},
			  {name: 'tel_dirplan'},
			  {name: 'nom_diradmin'},
			  {name: 'tel_diradmin'},
			  {name: 'email_diradmin'},
			  {name: 'nom_dirrh'},
			  {name: 'tel_dirrh'},
			  {name: 'email_dirrh'},
			  {name: 'nom_respre'},
			  {name: 'tel_respre'},
			  {name: 'email_respre'},
			  {name: 'email_dirplan'},
			  {name: 'sector'},
			  {name: 'base_legal'},
			  {name: 'codemp_con'},
			  {name: 'consolidadora'},
			  {name: 'diremp'},
			  {name: 'compat'},
			  {name: 'politicapre'},
			  {name: 'ano_presupuesto'},
			  {name: 'emprin'},
			  {name: 'formpre'},
			  {name: 'formspi'},
		]);
		                                        	
		var dsVentana =  new Ext.data.Store({
		           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
		});
		                                						
		 var cmVentana = new Ext.grid.ColumnModel([
//		       new Ext.grid.CheckboxSelectionModel(),
		       {header: "<H1 align='center'>C&#243;digo</H1>", width: 50, sortable: true,   dataIndex: 'codemp'},
		       {header: "<H1 align='center'>Nombre</H1>", width: 100, sortable: true, dataIndex: 'nombre'}
		]);
		
		//Creando grid para el catalogo de empresas
		gridVentanaCatalogo = new Ext.grid.GridPanel({
			width:505,
	 		height:270,
			frame:true,
			title:"",
			style: 'position:absolute;left:25px;top:170px',
			autoScroll:true,
     		border:true,
     		ds: dsVentana,
       		cm: cmVentana,
//       		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true},
		});
		
		gridVentanaCatalogo.on({
			'rowdblclick': {
				fn: function(grid, numFila, evento){
					var registro = grid.getStore().getAt(numFila);
					setDataFrom(formulario,registro);
					Actualizar=true;
					gridVentanaCatalogo.destroy();
					ventana.destroy();
	 		    }
			}
		});
		
		//Creacion del formulario del catalogo empresas
		var formVentanaCatalogo = new Ext.FormPanel({
			width: 550,
			height: 450,
			frame:true,
			autoScroll:false,
			items: [{
				xtype:"fieldset", 
			    title:'Datos de la Empresa',
			    style: 'position:absolute;left:15px;top:10px',
				border:true,
				width: 500,
				cls: 'fondo',
				height: 140,
				items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:10px;top:20px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 100,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Código',
							name: 'codigo',
							id: 'codigo_emp',									
							width: 150,
							autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
							changeCheck: function(){
								var textvalor = this.getValue();
								dsVentana.filter('codemp',textvalor,true);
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
					style: 'position:absolute;left:10px;top:50px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 100,
						items: [{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Denominación',
							name: 'nombre',
							id: 'nombre_emp',
							width: 350,
							changeCheck: function(){
								var textvalor = this.getValue();
								dsVentana.filter('nombre',textvalor,true);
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
	       			layout:"column",
			   		defaults: {border: false},
			   		style: 'position:absolute;left:410px;top:90px', 
			   		border:false,
			   		items:[{
			   			layout:"form",
			   			border:false,
			   			items:[{
			   				xtype: 'button',
			   				fieldLabel: '',
			   				id: 'btagregar',
			   				text: 'Buscar',
			   				iconCls: 'menubuscar',
			   				handler: function(){
			   				
			   					obtenerMensaje('procesar','','Buscando Datos');
			   					
		   						//buscar bienes
				   				var JSONObject = {
				   					'oper'  : 'leerempresa'
				   				}
		   				
				   				var ObjSon = JSON.stringify(JSONObject);
				   				var parametros = 'ObjSon='+ObjSon; 
				   				Ext.Ajax.request({
				   					url : '../../controlador/sfp/sigesp_ctr_sfp_empresa.php' ,
				   					params : parametros,
				   					method: 'POST',
				   					success: function ( resultado, request){
				   						Ext.Msg.hide();
				   						var datos = resultado.responseText;
				   						var obj = eval('(' + datos + ')');
				   						if(obj!=''){
				   							if(obj!='0'){
				   								if(obj.raiz == null || obj.raiz ==''){
				   									Ext.MessageBox.show({
									 					title:'Advertencia',
									 					msg:'No existen datos para mostrar',
									 					buttons: Ext.Msg.OK,
									 					icon: Ext.MessageBox.WARNING
									 				});
												}
												else{
				   									gridVentanaCatalogo.store.loadData(obj);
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
		});
		//fin del formulario 
		
		//Creando la ventana del catalogo bienes
		var ventana = new Ext.Window({
			title: "<H1 align='center'>Cat&#225;logo de Empresas</H1>",
	        width:560,
	        height:520,
	        modal: false,
	        closable:false,
	        plain: false,
	        frame:true,
	        items:[formVentanaCatalogo,gridVentanaCatalogo],
			buttons: [{
				text:'Aceptar',  
				handler: function(){
					var registro = gridVentanaCatalogo.getSelectionModel().getSelected();
					setDataFrom(formulario,registro);
					Actualizar=true;
					ventana.destroy();
				}
			},{
		   		text: 'Salir',
	   			handler:function(){
	   				ventana.destroy();
	   		    }
	   		}]
		});
		ventana.show();
	}
	
	var banderaCatalogo = 'generica';
	var buscarGenerica = CatalogoEmpresa;
	
	function irCancelar(){
		formulario.findById('tabordcomp').activate('tabdatbas');
		limpiarFormulario(formulario);
		Actualizar=null;
	}
	
	var banderaNuevo=true;
	var nuevoPersonalizado = irCancelar;
	
	function irGuardar(){
		var cadjson = '';
		if(Actualizar == null) {
			cadjson = "{'oper':'incluir','evento':'INSERT','codsis':'SFP','nomven':'sigesp_vis_sfp_empresa.php',"+getJsonFormulario(formulario)+"}";
		} 
		else{
			cadjson = "{'oper':'actualizar','evento':'UPDATE','codsis':'SFP','nomven':'sigesp_vis_sfp_empresa.php',"+getJsonFormulario(formulario)+"}";
		} 
		try{
	    	var objjson = Ext.util.JSON.decode(cadjson);
	        if (typeof(objjson) == 'object') {
	        	var parametros = 'ObjSon=' + cadjson;
	            Ext.Ajax.request({
	            	url : '../../controlador/sfp/sigesp_ctr_sfp_empresa.php',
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
	
	var banderaGrabar 		= true;
	var grabarPersonalizado = irGuardar;
		
	function irEliminar(){
		
		function respuesta(btn){
			if(btn=='yes'){
				var cadjson = "{'oper':'eliminar','evento':'DELETE','codsis':'SFP','nomven':'sigesp_vis_sfp_empresa.php',"+getJsonFormulario(formulario)+"}";
				try {
					var objjson = Ext.util.JSON.decode(cadjson);
					if (typeof(objjson) == 'object') {
						var parametros = 'ObjSon=' + cadjson;
						Ext.Ajax.request({
			            	url : '../../controlador/sfp/sigesp_ctr_sfp_empresa.php',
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
					alert('error'+e);
				}
			}
		}	
		if(Actualizar){
			Ext.MessageBox.confirm('Confirmar', '&#191;Desea eliminar este registro&#63;', respuesta);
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
	
	var banderaEliminar		= true;
	var eliminarPersonalizado = irEliminar;

	function irProcesar(){
	}