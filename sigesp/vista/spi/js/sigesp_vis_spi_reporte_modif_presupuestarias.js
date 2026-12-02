/**
 * 
 */
var fromReporteModPresupuestarias = null;
barraherramienta = true;
var fecha = new Date();

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//-------------------------------------------------------------------------------------

	//boton que llama al catalogo de comprobante
	var botbuscarComprobante = new Ext.Button({
		id: 'botbusquedaHasta',
		iconCls: 'menubuscar',
		style:'position:absolute;left:460px;top:15px',
		listeners:{
	        'click' : function(boton){
	        	ventanaCatalogoComprobante()
	       }
	    }
	});	
	
	//--------------------------------------------------------------------------------------------

	//formulario del estado de modificacion presupuestaria
	var	fromEdoModificacion = new Ext.form.FieldSet({
			title:'Estado de las Modificaciones Presupuestarias',
			style: 'position:absolute;left:10px;top:10px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 58,
			items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:150px;top:10px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 20,
							items: [{
									xtype: "radiogroup",
									fieldLabel: '',
									labelSeparator:"",	
									columns: [100,150],
									id:'rdEstado',
									binding:true,
									hiddenvalue:'',
									defaultvalue:0,
									allowBlank:true,
									items: [
									        {boxLabel: 'Aprobadas', name: 'tipo',inputValue: '1',checked:true},
									        {boxLabel: 'No Aprobadas', name: 'tipo', inputValue: '0'}
									        ]
								}]
							}]
					}]
	})

	//--------------------------------------------------------------------------------------------

	//formulario del tipo de modificacion presupuestaria
	var	fromModifPresupuestarias = new Ext.form.FieldSet({
			title:'',
			style: 'position:absolute;left:10px;top:160px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 47,
			items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:50px;top:10px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 100,
							items: [{
									xtype: 'checkbox',
									labelSeparator :'',
									boxLabel: 'Aumentos',
									id: 'chkAumento',
									inputValue:1,
									binding:true,
									checked : true,
									hiddenvalue:'',
									defaultvalue:'0',
									allowBlank:true,
									width: 200
								}]
							}]
					},
					{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:190px;top:10px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 0,
							items: [{
									xtype: 'checkbox',
									labelSeparator :'',
									boxLabel: 'Disminuciones',
									id: 'chkDisminucion',
									inputValue:1,
									binding:true,
									checked : true,
									hiddenvalue:'',
									defaultvalue:'0',
									allowBlank:true,
									width: 220
								}]
							}]
					}]
	})

	//--------------------------------------------------------------------------------------------

	//formulario de la fechas
	var	fromIntervaloFechas = new Ext.form.FieldSet({
			title:'Intervalo de Fechas',
			style: 'position:absolute;left:10px;top:220px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 58,
			items:[{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:80px;top:10px',
					border:false,
					items:[{
							layout:"form",
							border:false,
							labelWidth:50,
							items:[{
									xtype:"datefield",
									labelSeparator :'',
									fieldLabel:"Desde",
									name:'Desde',
									id:'dtFechaDesde',
									allowBlank:true,
									width:100,
									binding:true,
									defaultvalue:'1900-01-01',
									hiddenvalue:'',
									allowBlank:false,
									value: '01/01/'+fecha.getFullYear(),
									autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
								}]
							}]
					},
					{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:300px;top:10px',
					border:false,
					items:[{
							layout:"form",
							border:false,
							labelWidth:50,
							items:[{
									xtype:"datefield",
									labelSeparator :'',
									fieldLabel:"Hasta",
									name:'Hasta',
									id:'dtFechaHasta',
									allowBlank:true,
									width:100,
									binding:true,
									defaultvalue:'1900-01-01',
									hiddenvalue:'',
									allowBlank:false,
									value:  new Date().format('d-m-Y'),
									autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
								}]
							}]
					}]
	})

	//--------------------------------------------------------------------------------------------

	//formulario de los Comprobantes
	var	fromComprobante = new Ext.form.FieldSet({
			title:'Comprobante',
			style: 'position:absolute;left:10px;top:80px',
			border:true,
			width: 550,
			cls :'fondo',
			height: 63,
			items:[{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:10px;top:15px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 35,
							items: [{
									xtype: 'textfield',
									labelSeparator :'',
									fieldLabel: '',
									id: 'txtComprobante',
									disabled:true,
									width: 140,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
								}]
							}]
					},
					{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:165px;top:15px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 30,
							items: [{
									xtype: 'textfield',
									labelSeparator :'',
									fieldLabel: '',
									id: 'txtComprobanteProcedencia',
									disabled:true,
									width: 140,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
								}]
							}]
					},
					{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:320px;top:15px',
					items: [{
							layout: "form",
							border: false,
							labelWidth: 30,
							items: [{
									xtype: 'textfield',
									labelSeparator :'',
									fieldLabel: '',
									id: 'txtComprobanteFecha',
									disabled:true,
									width:100,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
								}]
							}]
					},botbuscarComprobante]
	})

	//------------------------------------------------------------------------------------------------------------

	//Creacion del formulario principal
	var Xpos = ((screen.width/2)-(340)); //375
	var Ypos = ((screen.height/2)-(600/2));
	fromReporteModPresupuestarias = new Ext.FormPanel({
		applyTo: 'formulario',
		width:600, //700
		height: 320,
		title: "<H1 align='center'>Modificaciones Presupuestarias</H1>",
		frame:true,
		autoScroll:true,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'position:absolute;margin-left:'+Xpos+'px;margin-top:25px;', 
		items: [fromEdoModificacion,
		        fromComprobante,
		        fromModifPresupuestarias,
		        fromIntervaloFechas
		        ]
	});	
	fromReporteModPresupuestarias.doLayout();
});	

//--------------------------------------------------------------------------------------------

//funcion que muestra el catalogo de los comprobantes
function ventanaCatalogoComprobante()
{	
	//Datos del tipo de procedencia
	var opcproc = [[ 'Aumento', 'SPIAUM' ], 
	               [ 'Disminucion', 'SPIDIS' ]];

	var stOpcProc = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : opcproc
	});

	//--------------------------------------------------------------------------------------------

	//Creando datastore y columnmodel para el catalogo de comprobante
	var reVentana = Ext.data.Record.create([
	          {name: 'comprobante'}, 
	          {name: 'descripcion'},
	          {name: 'procede'},
	          {name: 'fecha'}
	]);
		                                        	
	var dsVentana =  new Ext.data.Store({
	         reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	});
		                                						
	var cmVentana = new Ext.grid.ColumnModel([ 
		     {header: "<H1 align='center'>Comprobante</H1>", width: 30, sortable: true, dataIndex: 'comprobante'},
		     {header: "<H1 align='center'>Descripción</H1>", width: 85, sortable: true, dataIndex: 'descripcion'},
		     {header: "<H1 align='center'>Procede</H1>", width: 20, sortable: true, dataIndex: 'procede'},
		     {header: "<H1 align='center'>Fecha</H1>", width: 20, sortable: true, dataIndex: 'fecha'},
    ]);
		 
	//Creando grid para el catalogo de comprobante
	var gridVentanaCatalogoComprobante = new Ext.grid.GridPanel({
		width:650,
		height:250,
		frame:true,
		style: 'position:absolute;left:0px;top:130px',
		autoScroll:true,
		border:true,
		ds: dsVentana,
		cm: cmVentana,
		stripeRows: true,
		viewConfig: {forceFit:true}
	});
	
	gridVentanaCatalogoComprobante.on({
		'rowdblclick': {
			fn: function(grid, numFila, evento){
				var registro = grid.getStore().getAt(numFila);
				aceptar(registro);
				gridVentanaCatalogoComprobante.destroy();
				ventanaEstructura.destroy();
 		    }
		}
	});
		
	//--------------------------------------------------------------------------------------------

	//formulario  del catalogo de comprobantes
	var	formVentanaCatalogo = new Ext.FormPanel({
		width: 690,
		height: 410,
		style: 'position:absolute;left:5px;top:10px',
		frame: true,
		autoScroll:false,
		items: [{
				xtype:"fieldset", 
				title:'Datos del Comprobante',
				style: 'position:absolute;left:15px;top:10px',
				border:true,
				cls: 'fondo',
				width: 650,
				height: 120,
				items:[{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:20px;top:20px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 90,
								items: [{
										xtype: 'textfield',
										labelSeparator :'',
										fieldLabel: 'Comprobante',
										id: 'txtcmp',									
										width: 150,
										autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15'},
										changeCheck: function(){
											var textvalor = this.getValue();
											dsVentana.filter('txtcodigo',textvalor,true);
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
						style: 'position:absolute;left:20px;top:50px',
						items: [{
								layout: "form",
								border: false,
								labelWidth: 90,
								items: [{
										xtype: 'combo',
										fieldLabel: 'Procedencia',
										labelSeparator :'',
										id: 'cmbprocede',
										editable : false,
										displayField : 'col',
										valueField : 'tipo',
										typeAhead : true,
										triggerAction : 'all',
										width: 150,
										mode : 'local',
										emptyText:'Aumento',
										store : stOpcProc,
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
						layout:"column",
						defaults: {border: false},
						style: 'position:absolute;left:400px;top:20px',
						border:false,
						items:[{
								layout:"form",
								border:false,
								labelWidth:60,
								items:[{
										xtype:"datefield",
										labelSeparator :'',
										fieldLabel:"Desde",
										name:'Desde',
										id:'dtFechaInicial',
										allowBlank:true,
										width:100,
										binding:true,
										defaultvalue:'1900-01-01',
										hiddenvalue:'',
										allowBlank:false,
										value: '01/01/'+fecha.getFullYear(),
										autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
									}]
								}]
						},
						{
						layout:"column",
						defaults: {border: false},
						style: 'position:absolute;left:400px;top:50px',
						border:false,
						items:[{
								layout:"form",
								border:false,
								labelWidth:60,
								items:[{
										xtype:"datefield",
										labelSeparator :'',
										fieldLabel:"Hasta",
										name:'Hsta',
										id:'dtFechaFinal',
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
						},gridVentanaCatalogoComprobante,
						{
						layout:"column",
						defaults: {border: false},
						style: 'position:absolute;left:525px;top:80px', 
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
											if(Ext.getCmp('dtFechaInicial').getValue()>Ext.getCmp('dtFechaFinal').getValue()){
							    				Ext.MessageBox.show({
								 					title:'Advertencia',
								 					msg:'El rango de fechas no es valido!!!',
								 					buttons: Ext.Msg.OK,
								 					icon: Ext.MessageBox.WARNING
								 				});
							    			}
											else{
												procede = 'SPIAUM';
												if(Ext.getCmp('cmbprocede').getValue()!=''){
													procede = Ext.getCmp('cmbprocede').getValue();
												}
												operacion = 'A';
												if(Ext.getCmp('rdEstado').items.items[1].checked){
													operacion = 'NA';
												}
												obtenerMensaje('procesar','','Buscando Datos');
							   					
						   						//Buscar comprobante
								   				var JSONObject = {
													'operacion'     : 'buscarRepComprobantes',
													'comprobante'   : Ext.getCmp('txtcmp').getValue(),
													'procede'		: procede,
													'fecdesde'		: Ext.getCmp('dtFechaInicial').getValue().format('d/m/Y'),
													'fechasta'		: Ext.getCmp('dtFechaFinal').getValue().format('d/m/Y'),
													'operacion_a_na': operacion
								   				}
								   				
								   				var ObjSon = JSON.stringify(JSONObject);
								   				var parametros = 'ObjSon='+ObjSon; 
								   				Ext.Ajax.request({
								   					url : '../../controlador/spi/sigesp_ctr_spi_apertura.php',
								   					params : parametros,
								   					method: 'POST',
								   					success: function ( resultado, request){
								   						Ext.Msg.hide();
								   						var datos = resultado.responseText;
								   						var objModPre = eval('(' + datos + ')');
								   						if(objModPre!=''){
								   							if(objModPre!='0'){
								   								if(objModPre.raiz == null || objModPre.raiz ==''){
								   									Ext.MessageBox.show({
													 					title:'Advertencia',
													 					msg:'No existen datos para mostrar',
													 					buttons: Ext.Msg.OK,
													 					icon: Ext.MessageBox.WARNING
													 				});
																}
																else{
								   									gridVentanaCatalogoComprobante.store.loadData(objModPre);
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
										}
									}]
								}]
							}]
						}]
					});
	
    var ventanaEstructura = new Ext.Window({
    	width:700, 
        height:480,
    	border:false,
    	modal: true,
    	closable:false,
    	frame:true,
    	title:"<H1 align='center'>Cat&#225;logo de Comprobantes</H1>",
    	items:[formVentanaCatalogo],
    	buttons:[{
       			text:'Aceptar',  
       	        handler: function(){
    				var registro = gridVentanaCatalogoComprobante.getSelectionModel().getSelected();	
    				aceptar(registro);
    				gridVentanaCatalogoComprobante.destroy();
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
    
	//--------------------------------------------------------------------------------------------

	 function aceptar(registro){
	  	if(registro!= undefined){
	  		Ext.getCmp('txtComprobante').setValue(registro.get('comprobante'));
			Ext.getCmp('txtComprobanteProcedencia').setValue(registro.get('procede'));
			Ext.getCmp('txtComprobanteFecha').setValue(registro.get('fecha'));
		}
		else{
			Ext.MessageBox.show({
				title:'Mensaje',
				msg:'Debe seleccionar al menos un registro a procesar',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.INFO
			});
		}
	}
}

//-------------------------------------------------------------------------------------------------------------------------	

//funcion que imprime los reportes
function irImprimir()
{
	var ckbaum = 0;
	var ckbdis = 0;
	var cmp = Ext.getCmp('txtComprobante').getValue();
	var cmpFecha = Ext.getCmp('txtComprobanteFecha').getValue();
	var cmpProcedencia = Ext.getCmp('txtComprobanteProcedencia').getValue();
	var fechaReporteDesde = Ext.getCmp('dtFechaDesde').getValue().format('d/m/Y');
	var fechaReporteHasta = Ext.getCmp('dtFechaHasta').getValue().format('d/m/Y');
	var valido = true;

	if(Ext.getCmp('chkAumento').checked){
		ckbaum=1;
	}
	if(Ext.getCmp('chkDisminucion').checked){
		ckbdis=1;
	}
	if(fechaReporteDesde > fechaReporteHasta){
		alert('El Intervalo de Fechas No es Correcto !!!');
	}
	if(valido){
		var pagina = '';
		var datos = "?ckbaum="+ckbaum+"&txtcomprobante="+cmp+"&txtfecha="+cmpFecha+"&txtprocede="+cmpProcedencia
		           +"&ckbdis="+ckbdis+"&txtfecdes="+fechaReporteDesde+"&txtfechas="+fechaReporteHasta+"&tiporeporte="+"0";
		if (Ext.getCmp('rdEstado').items.items[0].checked){
			pagina = "reportes/sigesp_spi_rpp_modificaciones_presupuestaria_aprobadas.php"+datos;
		}
		else if (Ext.getCmp('rdEstado').items.items[1].checked){
			pagina = "reportes/sigesp_spi_rpp_modificaciones_presupuestaria_no_aprobadas.php"+datos;
		}
		window.open(pagina,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,resizable=yes,location=no");
	}
}