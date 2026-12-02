///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 21-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista otras configuracion de carta orden 
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmConfiguracionCarOrd = null;  //instancia del formulario otras configuracion de carta orden 
var Actualizar = null;
var acum = '';
var acum2 = '';
var acum3 = '';
barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                            		INIACIO DEL FORMULARIO OTRAS CONFIGURACIONES DEL CHEQUE VOUCHER
//**********************************************************************************************************************************
//----------------------------------------------------------------------------------------------------------------------------------
	var campouno =  [ 
					['Banco','01'], 
					['Ciudad','02'],
					['Nombre de la Empresa','03'],
					['Fecha','04'],
					['Gerente del Banco','05'],
					['Nº de Carta Orden','06'],
					['Nº de Documento','07'],
					['Nº de Cuenta Movimiento','08'],
					['Nº de Cuenta Extendida Movimiento','09'],
					['Monto','10'],
					['Monto en Letras','11'],
					['Tipo de Cuenta','12'],
					['Banco Emisor','13'],
					['Nº de Cuenta Movimiento Emisor','14'],
					['Concepto de la Carta Orden','15'],
					['Nombre Proveedor / Beneficiario','16'],
					['Factura(s)','17'],
					['R.I.F.','18'],
					['Cédula Beneficiario','19']
					];	// arreglo que contiene los Documentos que se pueden controlar
	
	var stcampouno = new Ext.data.SimpleStore({
		fields : [ 'etiqueta' , 'valor' ],
		data : campouno
	});
	
	var cmbcampouno = new Ext.form.ComboBox({
		store:stcampouno,
		editable:false,
		labelSeparator:'',
		emptyText:'--- Seleccione ---',
		displayField:'etiqueta',
		valueField:'valor',
		id:'campo1',
		width:230,
		typeAhead:true,
		triggerAction:'all',
		forceselection:true,
		binding:true,
		mode:'local',
		hiddenvalue:'',
		defaultvalue:''
	});
	//fin creando store para el combo tipo operacion
//----------------------------------------------------------------------------------------------------------------------------------
	var campodos =  [ 
					['Banco','01'], 
					['Ciudad','02'],
					['Nombre de la Empresa','03'],
					['Fecha','04'],
					['Gerente del Banco','05'],
					['Nº de Carta Orden','06'],
					['Nº de Documento','07'],
					['Nº de Cuenta Movimiento','08'],
					['Nº de Cuenta Extendida Movimiento','09'],
					['Monto','10'],
					['Monto en Letras','11'],
					['Tipo de Cuenta','12'],
					['Banco Emisor','13'],
					['Nº de Cuenta Movimiento Emisor','14'],
					['Concepto de la Carta Orden','15'],
					['Nombre Proveedor / Beneficiario','16'],
					['Factura(s)','17'],
					['R.I.F.','18'],
					['Cédula Beneficiario','19']
					];	// arreglo que contiene los Documentos que se pueden controlar
	
	var stcampodos = new Ext.data.SimpleStore({
		fields : [ 'etiqueta' , 'valor' ],
		data : campodos
	});
	
	var cmbcampodos = new Ext.form.ComboBox({
		store:stcampodos,
		editable:false,
		labelSeparator:'',
		emptyText:'--- Seleccione ---',
		displayField:'etiqueta',
		valueField:'valor',
		id:'campo2',
		width:230,
		typeAhead:true,
		triggerAction:'all',
		forceselection:true,
		binding:true,
		mode:'local',
		hiddenvalue:'',
		defaultvalue:''
	});
	//fin creando store para el combo tipo operacion
//----------------------------------------------------------------------------------------------------------------------------------
	var campotres = [ 
					['Banco','01'], 
					['Ciudad','02'],
					['Nombre de la Empresa','03'],
					['Fecha','04'],
					['Gerente del Banco','05'],
					['Nº de Carta Orden','06'],
					['Nº de Documento','07'],
					['Nº de Cuenta Movimiento','08'],
					['Nº de Cuenta Extendida Movimiento','09'],
					['Monto','10'],
					['Monto en Letras','11'],
					['Tipo de Cuenta','12'],
					['Banco Emisor','13'],
					['Nº de Cuenta Movimiento Emisor','14'],
					['Concepto de la Carta Orden','15'],
					['Nombre Proveedor / Beneficiario','16'],
					['Factura(s)','17'],
					['R.I.F.','18'],
					['Cédula Beneficiario','19']
					];	// arreglo que contiene los Documentos que se pueden controlar
	
	var stcampotres = new Ext.data.SimpleStore({
		fields : [ 'etiqueta' , 'valor' ],
		data : campotres
	});
	
	var cmbcampotres = new Ext.form.ComboBox({
		store:stcampodos,
		editable:false,
		labelSeparator:'',
		emptyText:'--- Seleccione ---',
		displayField:'etiqueta',
		valueField:'valor',
		id:'campo3',
		width:230,
		typeAhead:true,
		triggerAction:'all',
		forceselection:true,
		binding:true,
		mode:'local',
		hiddenvalue:'',
		defaultvalue:''
	});
	//fin creando store para el combo tipo operacion
//----------------------------------------------------------------------------------------------------------------------------------
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmConfiguracionCarOrd = new Ext.FormPanel({
	applyTo: 'formulario',
	width: 750,
	height: 510,
	title: "<H1 align='center'>Configuraci&#243;n de Formato de Impresi&#243;n de Carta Orden</H1>",
	frame: true,
	autoScroll: true,
	style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
	items: [{
			xtype:"fieldset", 
	    	style: 'position:absolute;left:10px;top:5px',
	    	border:true,
	    	width: 700,
	    	cls :'fondo',
	    	height: 140,
			items: [{
					style:'position:absolute;left:25px;top:15px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:125,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'C&#243;digo',
									name:'codigo',
									id:'codigo',
									width:150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									disabled:true,
									autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
								}]
							}]
					},
					{
					style:'position:absolute;left:25px;top:45px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:125,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'Nombre',
									name:'nombre',
									id:'nombre',
									width:150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
								}]
						}]
					},
					{
					style:'position:absolute;left:25px;top:75px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:125,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'Plantilla RTF',
									name:'planrtf',
									id:'planrtf',
									width:350,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:false,
									disabled:true,
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
									}]
							}]
					},
					{
					style:'position:absolute;left:25px;top:105px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:125,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'Actualizar Plantilla RTF',
									name:'actplanrtf',
									id:'actplanrtf',
									width:350,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:false,
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
								}]
							}]
					},
					{
					style:'position:absolute;left:520px;top:105px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 text:'Examinar',
									 id:'btnExaminar',		//ID INCORRECTO
									 iconCls:'menubuscar',
									 handler: function(){ 	
										Ext.Msg.show({
											title:'Mensaje',
											msg:'Debe permitir poder cargar cualquier archivo de la pc ',
											buttons: Ext.Msg.OK,
											icon: Ext.MessageBox.INFO
											});
										}
									}]
							}]
					}]
			},
			{
			xtype:"fieldset", 
			title:'',
			style:'position:absolute;left:10px;top:165px',
			border:true,
			width:700,
			cls :'fondo',
			height:377,
			items: [{
					style:'position:absolute;left:15px;top:30px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:5,
							items: [cmbcampouno]
						}]
					},
					{
					style:'position:absolute;left:280px;top:30px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 id:'btnBuscarCuno',		//ID INCORRECTO
									 iconCls:'menuitem',
									 handler: function(){
										if(Ext.getCmp('campo1').getValue()=='01')
										{	
											acum = ("@"+'banco'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='02')
										{	
											acum = ("@"+'ciudad'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='03')
										{	
											acum = ("@"+'empresa'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='04')
										{	
											acum = ("@"+'fecha'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='05')
										{	
											acum = ("@"+'gerente'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='06')
										{	
											acum = ("@"+'cartaorden'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='07')
										{	
											acum = ("@"+'documento'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='08')
										{	
											acum = ("@"+'cuentabancaria'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='09')
										{	
											acum = ("@"+'cuentabancariaextendida'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='10')
										{	
											acum = ("@"+'monto'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='11')
										{	
											acum = ("@"+'montoletras'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='12')
										{	
											acum = ("@"+'tipocuenta'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='13')
										{	
											acum = ("@"+'bancoemisor'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='14')
										{	
											acum = ("@"+'cuentabancariaemisor'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='15')
										{	
											acum = ("@"+'conceptocarta'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='16')
										{	
											acum = ("@"+'nombre'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='17')
										{	
											acum = ("@"+'factura'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='18')
										{	
											acum = ("@"+'rif'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
										if(Ext.getCmp('campo1').getValue()=='19')
										{	
											acum = ("@"+'cibene'+"@"+acum);
											Ext.getCmp('camponumuno').setValue(acum);
										}
									}
								}]
							}]
					},
					{
					style:'position:absolute;left:280px;top:60px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 id:'btnNegrita',		//ID INCORRECTO
									 iconCls:'btnnegrita',
									 handler: function(){ 
										Ext.getCmp('camponumuno').setValue("<b>"+acum+"</b>");				
									}
								}]
						}]
					},
					{
					style:'position:absolute;left:280px;top:90px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 id:'btnSubrayado',		//ID INCORRECTO
									 iconCls:'btnsubrayado',
									 handler: function(){
										Ext.getCmp('camponumuno').setValue("<u>"+acum+"</u>");				
									}
								}]
							}]
					},
					{
					style:'position:absolute;left:320px;top:20px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:5,
							items: [{
									xtype:"textarea",
									labelSeparator:'',
									name:'camponumuno',
									id:'camponumuno',
									width:350,
									height:100,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:false
								}]
							}]
					},
					{
					style:'position:absolute;left:15px;top:150px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:5,
							items: [cmbcampodos]
						}]
					},
					{
					style:'position:absolute;left:280px;top:150px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 id:'btnBuscarCdos',		//ID INCORRECTO
									 iconCls:'menuitem',
									 handler: function(){
										if(Ext.getCmp('campo2').getValue()=='01')
										{	
											acum2 = ("@"+'banco'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='02')
										{	
											acum2 = ("@"+'ciudad'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='03')
										{	
											acum2 = ("@"+'empresa'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='04')
										{	
											acum2 = ("@"+'fecha'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='05')
										{	
											acum2 = ("@"+'gerente'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='06')
										{	
											acum2 = ("@"+'cartaorden'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='07')
										{	
											acum2 = ("@"+'documento'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='08')
										{	
											acum2 = ("@"+'cuentabancaria'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='09')
										{	
											acum2 = ("@"+'cuentabancariaextendida'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='10')
										{	
											acum2 = ("@"+'monto'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='11')
										{	
											acum2 = ("@"+'montoletras'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='12')
										{	
											acum2 = ("@"+'tipocuenta'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='13')
										{	
											acum2 = ("@"+'bancoemisor'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='14')
										{	
											acum2 = ("@"+'cuentabancariaemisor'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='15')
										{	
											acum2 = ("@"+'conceptocarta'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='16')
										{	
											acum2 = ("@"+'nombre'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='17')
										{	
											acum2 = ("@"+'factura'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='18')
										{	
											acum2 = ("@"+'rif'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
										if(Ext.getCmp('campo2').getValue()=='19')
										{	
											acum2 = ("@"+'cibene'+"@"+acum2);
											Ext.getCmp('camponumdos').setValue(acum2);
										}
									}
								}]
							}]
					},
					{
					style:'position:absolute;left:280px;top:180px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 id:'btnNegritados',		//ID INCORRECTO
									 iconCls:'btnnegrita',
									 handler: function(){
										Ext.getCmp('camponumdos').setValue("<b>"+acum2+"</b>");				
									}
								}]
							}]
					},
					{
					style:'position:absolute;left:280px;top:210px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 id:'btnSubrayadodos',		//ID INCORRECTO
									 iconCls:'btnsubrayado',
									 handler: function(){
										Ext.getCmp('camponumdos').setValue("<u>"+acum2+"</u>");				
									}
								}]
							}]
					},
					{
					style:'position:absolute;left:320px;top:140px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:5,
							items: [{
									xtype:"textarea",
									labelSeparator:'',
									name:'camponumdos',
									id:'camponumdos',
									width:350,
									height:100,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:false
								}]
							}]
					},
					{
					style:'position:absolute;left:15px;top:270px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:5,
							items: [cmbcampotres]
						}]
					},
					{
					style:'position:absolute;left:280px;top:270px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 id:'btnBuscarCtres',		//ID INCORRECTO
									 iconCls:'menuitem',
									 handler: function(){
											if(Ext.getCmp('campo3').getValue()=='01')
											{	
												acum3 = ("@"+'banco'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='02')
											{	
												acum3 = ("@"+'ciudad'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='03')
											{	
												acum3 = ("@"+'empresa'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='04')
											{	
												acum3 = ("@"+'fecha'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='05')
											{	
												acum3 = ("@"+'gerente'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='06')
											{	
												acum3 = ("@"+'cartaorden'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='07')
											{	
												acum3 = ("@"+'documento'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='08')
											{	
												acum3 = ("@"+'cuentabancaria'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='09')
											{	
												acum3 = ("@"+'cuentabancariaextendida'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='10')
											{	
												acum3 = ("@"+'monto'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='11')
											{	
												acum3 = ("@"+'montoletras'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='12')
											{	
												acum3 = ("@"+'tipocuenta'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='13')
											{	
												acum3 = ("@"+'bancoemisor'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='14')
											{	
												acum3 = ("@"+'cuentabancariaemisor'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='15')
											{	
												acum3 = ("@"+'conceptocarta'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='16')
											{	
												acum3 = ("@"+'nombre'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='17')
											{	
												acum3 = ("@"+'factura'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='18')
											{	
												acum3 = ("@"+'rif'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
											if(Ext.getCmp('campo3').getValue()=='19')
											{	
												acum3 = ("@"+'cibene'+"@"+acum3);
												Ext.getCmp('camponumtres').setValue(acum3);
											}
										}
									}]
							}]
					},
					{
					style:'position:absolute;left:280px;top:300px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 id:'btnNegritatres',		//ID INCORRECTO
									 iconCls:'btnnegrita',
									 handler: function(){
										Ext.getCmp('camponumtres').setValue("<b>"+acum3+"</b>");				
										}
									}]
							}]
					},
					{
					style:'position:absolute;left:280px;top:330px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 id:'btnSubrayadotres',		//ID INCORRECTO
									 iconCls:'btnsubrayado',
									 handler: function(){
										Ext.getCmp('camponumtres').setValue("<u>"+acum3+"</u>");				
									}
								}]
						}]
					},
					{
					style:'position:absolute;left:320px;top:260px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:5,
							items: [{
									xtype:"textarea",
									labelSeparator:'',
									name:'camponumtres',
									id:'camponumtres',
									width:350,
									height:100,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:false
								}]
							}]
					}]
	 		}]
	
	});		
	irNuevo();
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
function irCancelar(){
	limpiarFormulario(frmConfiguracionCarOrd);
}

function irNuevo(){
	limpiarFormulario(frmConfiguracionCarOrd);
	//Ext.getCmp('codope').setValue('NC');
}

function irBuscar(){
	//creando datastore y columnmodel para el catalogo de agencias
	var registro_parametro = Ext.data.Record.create([
						{name: 'ced_bene'},
						{name: 'nombene'},
						{name: 'apebene'},
						{name: 'dirbene'},
						{name: 'sc_cuenta'},
						{name: 'rifben'},
						{name: 'telbene'},
						{name: 'celbene'},
						{name: 'email'},
						{name: 'codpai'},
						{name: 'codest'},
						{name: 'codmun'},
						{name: 'codpar'},
						{name: 'codbansig'},
						{name: 'codban'},
						{name: 'ctaban'},
						{name: 'fecregben'},
						{name: 'nacben'},
						{name: 'numpasben'},	
						{name: 'codtipcta'},
						{name: 'tipconben'},
						{name: 'codtipcta'}						
		]);	
	var dsparametro =  new Ext.data.Store({
			reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},registro_parametro)
		});						
	var colmodelcatparametro = new Ext.grid.ColumnModel([
          				{header: "Cedula", width: 30, sortable: true,   dataIndex: 'ced_bene'},
          				{header: "Nombre", width: 50, sortable: true, dataIndex: 'nombene'},
          				{header: "Apellido", width: 50, sortable: true, dataIndex: 'apebene'},
          				{header: "Direccion", width: 50, sortable: true, dataIndex: 'dirbene'}          				
        ]);
	//fin creando datastore y columnmodel para el catalogo de agencias	
	comcatparametrocla = new com.sigesp.vista.comCatalogo({
		titvencat: 'Catalogo de Beneficiarios',
		anchoformbus: 450,
		altoformbus:100,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		datosgridcat: dsparametro,
		colmodelocat: colmodelcatparametro,
		arrfiltro:[{etiqueta:'Cedula',id:'coage',valor:'ced_bene'}],
		rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_beneficiario.php',
		parametros: 'ObjSon='+Ext.util.JSON.encode({'operacion': 'catalogo_beneficiario'}),
		tipbus:'L',
		setdatastyle:'F',
		autoScroll:false,
		formulario:frmConfiguracionCarOrd,
	    onAceptar:true,
	    fnOnAceptar:deshabilitarCedula
	});
	
	function deshabilitarCedula(){
		Ext.getCmp('ced_bene').disable();
	}
	comcatparametrocla.mostrarVentana();  
}

function irGuardar(){
	var cadjson = '';
	if(Actualizar == null) {
		cadjson = getItems(frmConfiguracionCarOrd,'incluir','N',null,null);
	} 
    else {
    	cadjson = getItems(frmConfiguracionCarOrd,'actualizar','N',null,null);
    }	
	try {
		var objjson = Ext.util.JSON.decode(cadjson);
		if (typeof(objjson) == 'object') {
			var parametros = 'ObjSon=' + cadjson;
			Ext.Ajax.request({ 
				url : '../../controlador/rpc/sigesp_ctr_rpc_beneficiario.php',
				params : parametros,
				method: 'POST',
				success: function ( result, request){
					var codigo = result.responseText;
					if(String.trim(codigo) == '1'){
						Ext.Msg.show({
							title:'Mensaje',
							msg: exitoguardar,
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						    });
						limpiarFormulario(frmConfiguracionCarOrd);
						Actualizar=null;
					}
					else
					{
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
			//alert('Verifique los datos, esta insertando caracteres invalidos '+e);
	}	
}

function irEliminar(){
	function respuesta(btn){
		if(btn=='yes'){
			var cadjson = getItems(frmConfiguracionCarOrd,'eliminar','N',null,null);
			try {
				var objjson = Ext.util.JSON.decode(cadjson);
				if (typeof(objjson) == 'object') {
					var parametros = 'ObjSon=' + cadjson;
					Ext.Ajax.request({
						url : '../../controlador/rpc/sigesp_ctr_rpc_beneficiario.php',
						params : parametros,
						method: 'POST',
						success: function ( result, request){
							var codigo = result.responseText;
							if(String.trim(codigo) == '1'){
								Ext.Msg.show({
									title:'Mensaje',
									msg: 'Registro eliminado con &#233;xito',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.INFO
								    });
								limpiarFormulario(frmConfiguracionCarOrd);
								Actualizar=null;
							}
							else{
								Ext.Msg.show({
									title:'Mensaje',
									msg: 'Error al tratar de eliminar el registro <br>',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.ERROR
								    });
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

function irImprimir(){
	if(Ext.getCmp('orden').items.items[0].checked)
	{
		orden = Ext.getCmp('orden').items.items[0].inputValue;
	}
	else if (Ext.getCmp('orden').items.items[1].checked)
	{
		orden = Ext.getCmp('orden').items.items[1].inputValue;
	}
	else if(Ext.getCmp('orden').items.items[2].checked)	
	{
		orden = Ext.getCmp('orden').items.items[2].inputValue;
	}
	obtenerMensaje('procesar','','Buscando Datos');
	var JSONObject = {
		'operacion'    : 'buscarBeneReporte',
		'ced_benedesde' : Ext.getCmp('ced_benedesde').getValue(),
		'ced_benehasta' : Ext.getCmp('ced_benehasta').getValue(),
		'orden'         : orden
	}			
	var ObjSon = JSON.stringify(JSONObject);
	var parametros = 'ObjSon='+ObjSon; 
	Ext.Ajax.request({
		url : '../../controlador/rpc/sigesp_ctr_rpc_reporteBeneficiarios.php',
		params : parametros,
		method: 'POST',
		success: function ( resultado, request){
			Ext.Msg.hide();
			var datos = resultado.responseText;
		    if (datos!=''){		    	
		    	abrirVentana(datos);
		     }   
		     else
		     {
		    	  Ext.MessageBox.alert('Mensaje', 'No existen datos para imprimir');  
		     }
		}	
	});
}


