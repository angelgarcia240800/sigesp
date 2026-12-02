/**
 * 
 */
var formularioregistroncnd = null //varibale para almacenar la instacia de objeto de formularioregistroncnd 
barraherramienta = true;
var grid = null;
var ordedepago = null;
var acum = 0;
var Actualizar=null;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//-------------------------------------------------------------------------------------------------------------------------	

	//Creando el campo de detalle presupuestario
	var reVentana = Ext.data.Record.create([
          {name: 'numdc'}, 
          {name: 'numrecdoc'},
          {name: 'numdoccom'},
          {name: 'nombre'},
		  {name: 'estcla'},
		  {name: 'monto'},
		  {name: 'spg_cuenta'},
		  {name: 'denominacion'},
		  {name: 'codfuefin'},
		  {name: 'codprog'},
	]);
	
	var dsVentana =  new Ext.data.Store({
          reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	});
	                                						
	 var cmVentana = new Ext.grid.ColumnModel([
           new Ext.grid.CheckboxSelectionModel(),
           {header: "<H1 align='center'>Compromiso</H1>", width: 50, sortable: true, dataIndex: 'numdoccom', align: 'center'},
           {header: "<H1 align='center'>Codigo <br>Programatico</H1>", width: 40, sortable: true, dataIndex: 'codprog'},
           {header: "<H1 align='center'>Estatus</H1>", width: 50, sortable: true, dataIndex: 'estcla', renderer: MostrarEstatus, align: 'center'},
           {header: "<H1 align='center'>Codigo <br> Estadistico</H1>", width: 70, sortable: true, dataIndex: 'spg_cuenta', align: 'center'},
           {header: "<H1 align='center'>Monto</H1>", width: 50, sortable: true, dataIndex: 'monto', align: 'right'},
           {header: "<H1 align='center'>Decominacion</H1>", width: 50, sortable: true, dataIndex: 'denominacion'},
           {header: "<H1 align='center'>Fuente de <br> Financiamiento</H1>", width: 50, sortable: true, dataIndex: 'codfuefin', align: 'center'}
	]);
	//fin creando datastore y columnmodel para el catalogo de detalle presupuestario
	 
	 griddetallepresupuestario = new Ext.grid.GridPanel({
	 		width:820,
	 		height:150,
			frame:true,
			title: "<H1 align='center'>Detalle Presupuestario</H1>",
			style: 'position:absolute;left:5px;top:300px',
			autoScroll:true,
			preventScrollbars: true,
			border:true,
			ds: dsVentana,
    		cm: cmVentana,
			sm: new Ext.grid.CheckboxSelectionModel(),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});

	//-------------------------------------------------------------------------------------------------------------------------	

	//Creando el campo de detalle contable
	var reVentana = Ext.data.Record.create([
          {name: 'numrecdoc'}, 
          {name: 'sc_cuenta'},
          {name: 'numdoccom'},
          {name: 'debecontable'},
		  {name: 'habercontable'},
		  {name: 'dentipdoc'},
		  {name: 'denominacion'},
		  {name: 'monto'}
	]);
	                                        	
	var dsventanadetallecontable =  new Ext.data.Store({
          reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	});
	                                						
	 var cmVentanadetallecontable = new Ext.grid.ColumnModel([
           new Ext.grid.CheckboxSelectionModel(),
           {header: "<H1 align='center'm>Compromiso</H1>", width: 50, sortable: true, dataIndex: 'numdoccom', align: 'center'},
           {header: "<H1 align='center'>Cuenta <br>Contable</H1>", width: 50, sortable: true, dataIndex: 'sc_cuenta', align: 'center'},
           {header: "<H1 align='center'>Monto <br> Debe</H1>", width: 60, sortable: true, dataIndex: 'debecontable', align: 'right'/*, renderer: MostrarValor*/},
           {header: "<H1 align='center'>Monto <br> Haber</H1>", width: 60, sortable: true, dataIndex: 'habercontable', align: 'right'/*, renderer: MostrarValor*/},
           {header: "<H1 align='center'>Denominacion</H1>", width: 100, sortable: true, dataIndex: 'denominacion'}
     ]);
	//fin creando datastore y columnmodel para el catalogo de detalle contable
	 
	 griddetallecontable = new Ext.grid.GridPanel({
	 		width:820,
	 		height:150,
			frame:true,
			title: "<H1 align='center'>Detalle contable</H1>",
			style: 'position:absolute;left:5px;top:450px',
			autoScroll:true,
			preventScrollbars: true,
			border:true,
			ds: dsventanadetallecontable,
    		cm: cmVentanadetallecontable,
			sm: new Ext.grid.CheckboxSelectionModel(),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});

	//-------------------------------------------------------------------------------------------------------------------------	

	//Creando el campo de detalle presupuestario de la nota     
	var reVentanapresupuestarionota = Ext.data.Record.create([
          {name: 'numdc'}, 
          {name: 'numrecdoc'},
          {name: 'nombre'},
		  {name: 'estapr'},
		  {name: 'monto'}
	]);

	var dsventanadetallepresupuestarionota =  new Ext.data.Store({
           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentanapresupuestarionota)
	});
	 
    var cmVentanadetallepresupuestarionota = new Ext.grid.ColumnModel([
           new Ext.grid.CheckboxSelectionModel(),
           {header: "<H1 align='center'>Codigo <br> Estadistico</H1>", width: 70, sortable: true, dataIndex: 'nombre'},
           {header: "<H1 align='center'>Codigo <br>Programatico</H1>", width: 40, sortable: true, dataIndex: 'numrecdoc'},
           {header: "<H1 align='center'>Estatus</H1>", width: 50, sortable: true, dataIndex: 'estaprord'},
           {header: "<H1 align='center'>Decominacion</H1>", width: 50, sortable: true, dataIndex: 'monto'},
           {header: "<H1 align='center'>Fuente de <br> Financiamiento</H1>", width: 50, sortable: true, dataIndex: 'monto'},
           {header: "<H1 align='center'>Monto</H1>", width: 50, sortable: true, dataIndex: 'monto'}
    ]);
	//fin creando datastore y columnmodel para el catalogo de detalle presupuestario nota
	 
	 griddetallepresupuestarionota = new Ext.grid.GridPanel({
	 		width:820,
	 		height:150,
			frame:true,
			title: "<H1 align='center'>Detalle Presupuestario de la Nota</H1>",
			style: 'position:absolute;left:5px;top:720px',
			autoScroll:true,
			preventScrollbars: true,
			border:true,
			ds: dsventanadetallepresupuestarionota,
    		cm: cmVentanadetallepresupuestarionota,
			sm: new Ext.grid.CheckboxSelectionModel(),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
	
	//-------------------------------------------------------------------------------------------------------------------------	
	 
	//Creando el campo de detalle contablenota
	var reVentanacontablenota = Ext.data.Record.create([
          {name: 'numdc'}, 
          {name: 'numrecdoc'},
          {name: 'nombre'},
		  {name: 'estapr'},
		  {name: 'monto'}   
	]);
	                                        	
	var dsventanadetallecontablenota =  new Ext.data.Store({
           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentanacontablenota)
	});
	                                						
	var cmVentanadetallecontablenota = new Ext.grid.ColumnModel([
           new Ext.grid.CheckboxSelectionModel(),
           {header: "<H1 align='center'>Cuenta </H1>", width: 40, sortable: true, dataIndex: 'numrecdoc'},
           {header: "<H1 align='center'>Denominacion</H1>", width: 50, sortable: true, dataIndex: 'monto'},
           {header: "<H1 align='center'>Monto <br> Debe</H1>", width: 50, sortable: true, dataIndex: 'estaprord'},
           {header: "<H1 align='center'>Monto <br> Haber</H1>", width: 70, sortable: true, dataIndex: 'nombre'}
    ]);
	//fin creando datastore y columnmodel para el catalogo de detalle contablenota
	 
	griddetallecontablenota = new Ext.grid.GridPanel({
	 		width:820,
	 		height:150,
			frame:true,
			title: "<H1 align='center'>Detalle contable de la Nota</H1>",
			style: 'position:absolute;left:5px;top:880px',
			autoScroll:true,
			preventScrollbars: true,
			border:true,
			ds: dsventanadetallecontablenota,
    		cm: cmVentanadetallecontablenota,
			sm: new Ext.grid.CheckboxSelectionModel(),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
 	//componente campocatalogo para el campo fuente de financiamiento

	//-------------------------------------------------------------------------------------------------------------------------		 
	
	//creando formularioregistroncnd principal 
	var Xpos = ((screen.width/2)-(425)); 
	var Ypos = ((screen.height/2)-(650/2));
	formularioregistroncnd = new Ext.FormPanel({
		title: "<H1 align='center'>Registro Nota de Debito / Credito</H1>",
		applyTo: 'formulario',
		width: 860,
		height: 450,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', // 'position:absolute;margin-left:'+Xpos+'px;margin-top:45px;',
		frame: true,
		autoScroll:true,
		items: [{   
			xtype:"fieldset", 
    		title:'Registro Nota de Debito / Credito',
    		style: 'position:absolute;left:5px;top:5px',
    		border:true,
    		width: 820,
    		cls : 'fondo',
    		height: 290,
    		items:[{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:10px;top:10px',
				border:false,
				items:[{
					layout:"form",
					border:false,
					labelWidth:90, //130
					items:[{
						xtype: 'textfield',
						labelSeparator :'',
						style:'font-weight: bold; border:none;background:#f1f1f1',
						fieldLabel: 'Estatus',
						id: 'estretlabel',
						width: 130,
						value: 'REGISTRO'
					},{
						xtype: 'hidden',
						id: 'estnotadc',
						binding:true,
						hiddenvalue:'',
						defaultvalue:'',
						allowBlank:true,
						value:'R'
					},{	
       					xtype: 'textfield',
       					fieldLabel: 'Nro nota',
       					labelSeparator :'',
       					id: 'numdc',
       					width: 150,
       					autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');"},
					},{
						xtype: 'textfield',
						fieldLabel: 'Orden de pago',
						labelSeparator :'',
						id: 'numsol',
						width: 150,
						disabled: true,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');"},
						changeCheck: function(){
							var textvalor = this.getValue();
							dsVentana.filter('numsol',textvalor,true);
							if(String(textvalor) !== String(this.startValue)){
								this.fireEvent('change', this, textvalor, this.startValue);
							} 
						}, 
						initEvents: function(){
							AgregarKeyPress(this);
						},
					},{			
						xtype: 'textfield',
						fieldLabel: 'Destino ',
						labelSeparator :'',
						id: 'tipodestino',
						disabled:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'----------',
						allowBlank:true
					},{	
						xtype: 'textfield',
						fieldLabel: 'Codigo ',
						labelSeparator :'',
						id: 'codigo',
						disabled:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'----------',
						allowBlank:true  
					},
					{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Recepción Nro.',
						id: 'numrecdoc',
						inputValue:1,
						allowBlank:true
					},
					{
						xtype: 'textfield',
						fieldLabel: 'Tipo documento ',
						labelSeparator :'',
						id: 'codtipdoc',
						disabled:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'----------',
						allowBlank:true  
					},
					{
						xtype: 'textarea',
						labelSeparator :'',
						fieldLabel: 'Descripcion Nota',
						id: 'descrpcion',
						inputValue:1,
						width: 650,
						height: 50,
						preventScrollbars: true,
						allowBlank:true
					}, //Primera columna termina aqui
					{
						layout:"column",
						defaults: {border: false},
						style: 'position:absolute;left:250px;top:50px',
						border:false,
						items:[{
							layout:"form",
							border:true,
							labelWidth:50, //130
							items:[{
								xtype: 'button',
								fieldLabel: '',
								id: 'btbuscar',
								iconCls: 'menubuscar',
								listeners:{
									'click' : function(){
										CatalogoSolicitudPago(acum,'NotaDebitoCredito');
										acum++;
//										AgregarCuentaspagos();
									} 
								}   
							}]
						}]
					}, //AQUI la tercera
					{
						xtype: 'hidden',
						id: 'estapr',
						binding:true,
						value:'0'
					},
					{
						layout:"column",
						defaults: {border: false},
						style: 'position:absolute;left:230px;top:102px',
						border:false,
						items:[{
							xtype: 'textfield',
							fieldLabel: '',
							disabled:true,
							labelSeparator :'',
							id: 'nomdestino',
							inputValue:1,
							width:300
						}]
				},//aqui la cuarta
				{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:230px;top:128px',
					border:false,
					items:[{
						layout:"form",
						border:true,
						labelWidth:50, //130
						items:[{
							xtype: 'button',
							fieldLabel: '',
							id: 'btagregar',
							iconCls: 'menubuscar',
							listeners:{
								'click' : function(){
									ordedepago = Ext.getCmp('numsol').getValue();
									tipodestino = Ext.getCmp('tipodestino').getValue();
									codigodeldestino = Ext.getCmp('codigo').getValue();
									if (ordedepago != ''){
										Agregarrecepcionesdocumento(ordedepago,tipodestino,codigodeldestino);
					 				}
									else{
										Ext.MessageBox.show({
											title:'Advertencia',
											msg:'Debe seleccionar una orden de pago',
											buttons: Ext.Msg.OK,
											icon: Ext.MessageBox.WARNING
										});
					 				}
					 			} 
						 	 }   
						}]
					}]
				},
				{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:510px;top:5px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						labelWidth:80, //130
						items:[{
							xtype:"datefield",
							labelSeparator :'',
							fieldLabel:"Fecha",
							name:"fecha",
							id: 'fecha',
							allowBlank:true,
							value: obtenerFechaActual(),
							autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
						},
						{
							xtype: 'textfield',
							fieldLabel: 'Nro. Control ',
							labelSeparator :'',
							id: 'nrocontrol',
							disabled:false,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'----------',
							allowBlank:true,
							width: 97
						}]
					}]
				}, //aqui la quinta
				{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:550px;top:102px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						labelWidth:40, //130
						items:[{
							xtype: 'textfield',
							fieldLabel: 'RIF',
							disabled:true,
							labelSeparator :'',
							id: 'rif',
							inputValue:1,
							width:97,
						}]
					}]
				}]
			}]
    	}]
	},griddetallepresupuestario,griddetallecontable,
    {
		xtype:"fieldset", 
		title:'Detalle de la nota',
		style: 'position:absolute;left:5px;top:600px',
		border:true,
		width: 820,
		cls : 'fondo',
		height: 110,
		items:[{
			layout: "form",
			border: false,
			labelWidth: 10,
			items: [{
				xtype: "radiogroup",
				labelSeparator:'',
				binding:true,
				hiddenvalue:'',
				defaultvalue:'',	
				columns: [800,200],
				id:"tipnota",
				items: [
			        {boxLabel: 'Nota de Debito', name: 'tipo',inputValue: 'ND', checked:true, listeners:{	
						'check': function (checkbox, checked){
							if(checked){
							}
						}
			        }},
			        {boxLabel: 'Nota de Credito', name: 'tipo', inputValue: 'NC',	listeners:{	
						'check': function (checkbox, checked){
							if(checked){
							}
						}
					}}
				]
			}]			
		},{
			layout:"form",
			border:true,
			labelWidth:200, //130
			items:[{
				xtype: 'button',
				fieldLabel: '',
				text: 'Agregar Nota',
				id: 'btagregarnota',
				iconCls: 'agregar',
				listeners:{
					'click' : function(){
						tipproben='P';
						numncnd=Ext.getCmp('numdc').getValue();
						numord=Ext.getCmp('numsol').getValue();
						numrecdoc=Ext.getCmp('numrecdoc').getValue();
						codtipdoc=Ext.getCmp('codtipdoc').getValue();
						codproben=Ext.getCmp('codigo').getValue();
						if(Ext.getCmp('tipodestino').getValue()=='B'){
							tipproben='B';
						}
						if(Ext.getCmp('tipnota').items.items[0].checked)
						{
						    tiponota='NC';
						}
						else if(Ext.getCmp('tipnota').items.items[1].checked)
						{
							tiponota='ND';
						}
						if(Ext.getCmp('estnotadc').getValue()=='R')
						{
							if(Ext.getCmp('estapr').getValue()=='0')
							{
								if((numncnd!="")&&(numord!="")&&(numrecdoc!="")&&(codtipdoc!="")&&(codproben!=""))
								{
//									ls_aux="?numncnd="+ls_numncnd+"&numord="+ls_numord+"&numrecdoc="+ls_numrecdoc+"&tipproben="+ls_tipproben+"&codproben="+ls_codproben+"&codtipdoc="+ls_codtipdoc+"&tiponota="+ls_tiponota;
//									if((li_estcon==1)&&((li_estpre==3)||(li_estpre==4)))
//									{
//										alert("Recuerde Editar el Monto del detalle Contable antes de Procesar el Registro");
//										window.open("sigesp_cxp_cat_dtcontable.php"+ls_aux,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=790,height=400,resizable=yes,location=no,left=50,top=50");
//									}
//									else
//									{
//										alert("Recuerde Editar el Monto del detalle Presupuestario antes de Procesar el Registro");
//										if(ls_tiponota=="ND")
//										{
//											window.open("sigesp_cxp_cat_dtpresupuestario.php"+ls_aux,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=850,height=400,resizable=yes,location=no,left=50,top=50");
//										}
//										else
//										{
//											if((estafenc=="")||(estafenc==0))
//											{
//												window.open("sigesp_cxp_cat_dtpresupuestario.php"+ls_aux,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=850,height=400,resizable=yes,location=no,left=50,top=50");
//											}
//											else
//											{
//												window.open("sigesp_cxp_cat_dtingreso.php"+ls_aux,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=850,height=400,resizable=yes,location=no,left=50,top=50");
//											}
//										}
//									}
									AgregarDtpresupuestario();
								}
								else
								{
									alert("No puede agregar detalles, Complete los datos!!");
								}
							}
							else
							{
								alert("La nota no puede ser Modificada, esta ya fue Aprobada");
							}
						}
						else
						{
							alert("La nota no puede ser Modificada, esta en Estatus Contabilizada");
						}
		 			} 
			 	 } 
			}]
		}]
    },griddetallepresupuestarionota,griddetallecontablenota,
    {
    	xtype:"fieldset", 
    	title:'Totales de la Nota',
    	style: 'position:absolute;left:5px;top:1030px',
    	border:true,
    	width: 820,
    	cls: 'fondo',
    	height: 70,
    	items:[{
    		layout: "column",
    		defaults: {border: false},
    		style: 'position:absolute;left:280px;top:10px',
    		items: [{
    			layout: "form",
    			border: false,
    			labelWidth: 100,
    			items: [{
		    		xtype: 'textfield',
		    		fieldLabel: 'Total Debe',
		    		labelSeparator :'',
		    		id: 'totaldebe',
		    		disabled:true,
		    		binding:true,
		    		hiddenvalue:'',
		    		defaultvalue:'Ninguno',
		    		allowBlank:true,
		    		width: 150
    			}]			
    		}]
    	},{
    		layout: "column",
    		defaults: {border: false},
    		style: 'position:absolute;left:550px;top:8px',
    		items: [{
    			layout: "form",
    			border: false,
    			labelWidth: 100,
    			items: [{
    				xtype: 'textfield',
    				fieldLabel: 'Total Haber',
    				labelSeparator :'',
    				id: 'totalhaber',
    				disabled:true,
    				binding:true,
    				hiddenvalue:'',
    				defaultvalue:'Ninguno',
    				allowBlank:true,
    				width: 150
    			}]			
    		}]
    	}]
    } //FIN DEL FIELDSET
    ,{
    	xtype:"fieldset", 
    	title:'Totales',
    	style: 'position:absolute;left:5px;top:1100px',
    	border:true,
    	width: 820,
    	cls : 'fondo',
    	height: 110,
    	items:[{
    		layout: "column",
    		defaults: {border: false},
    		style: 'position:absolute;left:520px;top:8px',
    		items: [{
    			layout: "form",
    			border: false,
    			labelWidth: 100,
    			items: [{
    				xtype: 'textfield',
    				fieldLabel: 'Sub Total',
    				labelSeparator :'',
    				id: 'totales',
    				disabled:true,
    				binding:true,
    				hiddenvalue:'',
    				defaultvalue:'Ninguno',
    				allowBlank:true,
    				width: 150
    			},{
    				xtype: 'textfield',
    				fieldLabel: 'Otros Creditos',
    				labelSeparator :'',
    				id: 'totalfdfdebe',
    				disabled:true,
    				binding:true,
    				hiddenvalue:'',
    				defaultvalue:'Ninguno',
    				allowBlank:true,
    				width: 150
    			},{
    				xtype: 'textfield',
    				fieldLabel: 'Monto total',
    				labelSeparator :'',
    				id: 'montostotales',
    				disabled:true,
    				binding:true,
    				hiddenvalue:'',
    				defaultvalue:'Ninguno',
    				allowBlank:true,
    				width: 150
    			}]			
    		}]
    	}]
    }]
});
//fin creando formulario principal con parametros de busqueda y grid de modificaciones

//-------------------------------------------------------------------------------------------------------------------------		 
	
function MostrarEstatus(valor){
	if(valor=='A'){
		return 'Accion';
	}
	else{
		return 'Proyecto';
	}
}
//CREANDO EL CATALOGO PARA LAS RETENCIONES
//INICIO DEL FORMULARIO pago//
function Agregarrecepcionesdocumento(nroordenpago,tipodestino,codigodeldestino)
{
	//Creando el campo de fuente de financiamiento
	//Creando el campo la grid
	var reRecepciondocumento = Ext.data.Record.create([
	    {name: 'numsol'},
	    {name: 'numrecdoc'},
	    {name: 'fecemisol'}, //Esta fecha viene de la fecha de emision de cxp_solicitudes
	    {name: 'monto'},
	    {name: 'dentipdoc'},
	    {name: 'tipproben'},
	    {name: 'codtipdoc'},
	    {name: 'cod_pro'},
	    {name: 'ced_bene'},
	]);
	                                        	
	var dsRecepciondocumento =  new Ext.data.Store({
			reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reRecepciondocumento)
	});	
                                    						
	var colmodelcatrecepciondocumentos = new Ext.grid.ColumnModel([
			new Ext.grid.CheckboxSelectionModel(),
	       {header: "<H1 align='center'>Número de <br> Orden</H1>", width: 50, sortable: true, dataIndex: 'numsol'},
           {header: "<H1 align='center'>Número de <br> Recepcion</H1>", width: 50, sortable: true, dataIndex: 'numrecdoc'},
           {header: "<H1 align='center'>Fecha de <br> Emision</H1>", width: 50, sortable: true, dataIndex: 'fecemisol'},
           {header: "<H1 align='center'>Monto de <br> Recepcion</H1>", width: 50, sortable: true, dataIndex: 'monto'},
           {header: "<H1 align='center'>Tipo de <br> Documento</H1>", width: 50, sortable: true, dataIndex: 'dentipdoc'}
    ]);		
	//fin creando datastore y columnmodel para el catalogo la grid
		
	//componente campocatalogo para el campo fuente de financiamiento
	grid = new Ext.grid.GridPanel({
		width:650,
		height:220,
		frame:true,
		title: "<H1 align='center'>Recepción de Documentos</H1>",
		style: 'position:absolute;left:10px;top:8px',
		autoScroll:true,
		border:true,
		ds: dsRecepciondocumento,
		cm: colmodelcatrecepciondocumentos,
		sm: new Ext.grid.CheckboxSelectionModel(),
		stripeRows: true,
		viewConfig: {forceFit:true}
	});
	
	//Creacion del formulario de agregar detalle pago
	var frmAgregarpago= new Ext.FormPanel({
		width: 670,
		height: 320, 
		style: 'position:absolute;left:0px;top:0px',
		frame: true,
		autoScroll:false,
		items:[grid]  
	});

	var ventanaAgregarpago = new Ext.Window({
		title: "<H1 align='center'>Catalogo de Recepciones de Documentos</H1>",
		width:685,
		height:390, 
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
	buscarcatologorecepciondocumento(nroordenpago,tipodestino,codigodeldestino);		
	ventanaAgregarpago.show();

	function buscarcatologorecepciondocumento (nroordenpago,tipodestino,codigodeldestino)
	{
		obtenerMensaje('procesar','','Buscando Datos');
		//buscar modificaciones a orden de compra
		var JSONObject = {
				'tipooperacion': 'buscardetallesolicitud',
				'numsol'       : nroordenpago,
				'tipodestino'  :tipodestino,
				'codigodestino':codigodeldestino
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
				var objetoMovbco = eval('(' + datos + ')');
				if(objetoMovbco.raiz == null || objetoMovbco.raiz ==''){
					grid.store.removeAll();
					Ext.MessageBox.show({
						title:'Advertencia',
						msg:'No existen datos para mostrar',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.WARNING
					});
				}
				else{
					grid.store.loadData(objetoMovbco);
				}
			}	
		});
	}
} 
//FIN DEL CATALOGO DE RETENCIONES//

function Aceptar_Solicitud(registro)
{
	Actualizar=true;
	Ext.getCmp('numrecdoc').setValue(registro.get('numrecdoc'));
	Ext.getCmp('codtipdoc').setValue(registro.get('codtipdoc'));
//	Ext.getCmp('codtipdoc').setValue(registro.get('dentipdoc'));
	Actualizar=true;
	var codigo='';
	if(registro.get('tipproben')=='P'){
		codigo=registro.get('cod_pro');
	}
	else{
		codigo=registro.get('ced_bene');
	}
	//buscar_recepciones(registro.get('numsol'));
	obtenerMensaje('procesar','','Buscando Datos');
	//buscar modificaciones a orden de compra
	var JSONObject = {
			'tipooperacion' : 'buscardetallecontable',
			'numrecdoc'     : trim(registro.get('numrecdoc')),
			'tipproben'     : registro.get('tipproben'),
			'codproben'     : codigo,
			'codtipdoc'     : registro.get('codtipdoc')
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
			var objetoMovbco = eval('(' + datos + ')');
			if(objetoMovbco.raiz == null || objetoMovbco.raiz ==''){
				griddetallecontable.store.removeAll();
				Ext.MessageBox.show({
					title:'Advertencia',
					msg:'No existen datos para mostrar',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.WARNING
				});
			}
			else{
				griddetallecontable.store.loadData(objetoMovbco);
			}
		}	
	});
	//buscar modificaciones a orden de compra
	var JSONObject = {
			'tipooperacion' : 'buscardetallepresupuestario',
			'numrecdoc'     : registro.get('numrecdoc'),
			'tipproben'     : registro.get('tipproben'),
			'codproben'     : codigo,
			'codtipdoc'     : registro.get('codtipdoc')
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
			var objetoMovbco = eval('(' + datos + ')');
			if(objetoMovbco.raiz == null || objetoMovbco.raiz ==''){
				griddetallecontable.store.removeAll();
				Ext.MessageBox.show({
					title:'Advertencia',
					msg:'No existen datos para mostrar',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.WARNING
				});
			}
			else{
				griddetallepresupuestario.store.loadData(objetoMovbco);
			}
		}	
	});
}

//INICIO DEL catalogo detalle presupuestario //
function AgregarDtpresupuestario()
{
	//Creando el campo la grid
	var reDtpresupuestario = Ext.data.Record.create([
		{name: 'numdc'}, 
		{name: 'numrecdoc'},
		{name: 'numdoccom'},
		{name: 'nombre'},
		{name: 'estcla'},
		{name: 'monto'},
		{name: 'spg_cuenta'},
		{name: 'denominacion'},
		{name: 'codfuefin'},
		{name: 'codprog'},
	]);

	var dsDtpresupuestario =  new Ext.data.Store({
           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDtpresupuestario)
	});
	 
    var cmDtpresupuestario = new Ext.grid.ColumnModel([
           new Ext.grid.CheckboxSelectionModel(),
           {header: "<H1 align='center'>Compromiso</H1>", width: 60, sortable: true, dataIndex: 'numdoccom', align: 'center'},
           {header: "<H1 align='center'>Codigo <br>Programatico</H1>", width: 60, sortable: true, dataIndex: 'codprog'},
           {header: "<H1 align='center'>Estatus</H1>", width: 40, sortable: true, dataIndex: 'estcla', renderer: MostrarEstatus, align: 'center'},
           {header: "<H1 align='center'>Codigo <br> Estadistico</H1>", width: 70, sortable: true, dataIndex: 'spg_cuenta', align: 'center'},
           {header: "<H1 align='center'>Monto</H1>", width: 50, sortable: true, dataIndex: 'monto', align: 'right'},
           {header: "<H1 align='center'>Decominacion</H1>", width: 70, sortable: true, dataIndex: 'denominacion'},
           {header: "<H1 align='center'>Fuente de <br> Financiamiento</H1>", width: 70, sortable: true, dataIndex: 'codfuefin', align: 'center'}
    ]);
	//fin creando datastore y columnmodel para el catalogo de detalle presupuestario nota
	 
	 gridDtpresupuestario = new Ext.grid.GridPanel({
	 		width:650,
	 		height:220,
			frame:true,
			title: "",
			style: 'position:absolute;left:5px;top:8px',
			autoScroll:true,
			preventScrollbars: true,
			border:true,
			ds: dsDtpresupuestario,
    		cm: cmDtpresupuestario,
			sm: new Ext.grid.CheckboxSelectionModel(),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
	
	//Creacion del formulario de agregar detalle presupuestario
	var frmAgregarDtpresupuestario= new Ext.FormPanel({
		width: 670,
		height: 290, 
		style: 'position:absolute;left:5px;top:0px',
		frame: true,
		autoScroll:false,
		items:[gridDtpresupuestario,{
			layout:"column",
			defaults: {border: false},
			style: 'position:absolute;left:500px;top:240px',
			border:false,
			items:[{
				layout:"form",
				border:true,
				labelWidth:50, //130
				items:[{
					xtype: 'button',
					fieldLabel: '',
					text: 'Procesar Operación',
					id: 'btagregardtpre',
					listeners:{
						'click' : function(){
			 			} 
				 	 }   
				}]
			}]
		}]  
	});

	var ventanaAgregarDtpresupuestario = new Ext.Window({
		title: "<H1 align='center'>Registrar Detalle Presupuestario</H1>",
		width:685,
		height:320, 
		modal: true,
		closable:false,
		plain: false,
		frame:true,
		closable:true,
		items:[frmAgregarDtpresupuestario],
	});
	buscarcatologopresupuestario(nroordenpago,tipodestino,codigodeldestino);		
	ventanaAgregarDtpresupuestario.show();

	function buscarcatologopresupuestario(nroordenpago,tipodestino,codigodeldestino)
	{
		obtenerMensaje('procesar','','Buscando Datos');
		//buscar modificaciones a orden de compra
		var JSONObject = {
				'tipooperacion': 'buscardetallepresupuestarionota',
				'numrecdoc'    : Ext.getCmp('numrecdoc').getValue(),
				'codproben'    : tipodestino,
				'codtipdoc'    : codigodeldestino,
				'tipproben'    : codigodeldestino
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
				var objetoMovbco = eval('(' + datos + ')');
				if(objetoMovbco.raiz == null || objetoMovbco.raiz ==''){
					grid.store.removeAll();
					Ext.MessageBox.show({
						title:'Advertencia',
						msg:'No existen datos para mostrar',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.WARNING
					});
				}
				else{
					gridDtpresupuestario.store.loadData(objetoMovbco);
				}
			}	
		});
	}
} 
//FIN DEL catalogo detalle presupuestario//
});

//-------------------------------------------------------------------------------------------------------------------------		 

function irBuscar()
{
//	obtenerMensaje('procesar','','Buscando Datos');
//	var fechadesde = Ext.getCmp('fecregdocdes').getValue();
//	var fechahasta = Ext.getCmp('fecregdochas').getValue();		
//	if(fechadesde!=''){
//		fechadesde = Ext.getCmp('fecregdocdes').getValue().format('d/m/Y');
//	}
//	if(fechahasta!=''){
//		fechahasta = Ext.getCmp('fecregdochas').getValue().format('d/m/Y');
//	}
//	//buscar modificaciones a orden de compra
//	var JSONObject = {
//			'operacion'    : 'buscar_aprobaciondenota',
//			'numdc'       : Ext.getCmp('numdc').getValue(),
//			'numsol'       : Ext.getCmp('numsol').getValue(),
//			'tipo'         : Ext.getCmp('tipo_destino').getValue(),
//			'fecregdes'    : fechadesde,
//			'fecreghas'    : fechahasta,
//			'repcon'       : Ext.getCmp('numrecdoc').getValue(),
//			'estapr'	   : Ext.getCmp('estapr').getValue(),
//			'codigodestino': Ext.getCmp('codigo').getValue()
//    }
//	var ObjSon = JSON.stringify(JSONObject);
//	var parametros = 'ObjSon='+ObjSon; 
//	Ext.Ajax.request({
//		url : '../../controlador/cxp/sigesp_ctr_cxp_aprobacionnotadebcre.php',
//		params : parametros,
//		method: 'POST',
//		success: function ( resultado, request){
//			Ext.Msg.hide();
//			var datos = resultado.responseText;
//			var objetoMovbco = eval('(' + datos + ')');
//			if(objetoMovbco.raiz == null || objetoMovbco.raiz ==''){
//				grid.store.removeAll();
//				Ext.MessageBox.show({
//					title:'Advertencia',
//					msg:'No existen datos para mostrar',
//					buttons: Ext.Msg.OK,
//					icon: Ext.MessageBox.WARNING
//				});
//			}
//			else{
//				grid.store.loadData(objetoMovbco);
//			}
//		}	
//	});
}
function irCancelar(){
	limpiarFormulario(formularioregistroncnd);
	griddetallepresupuestario.store.removeAll();
	griddetallepresupuestarionota.store.removeAll();
	griddetallecontable.store.removeAll();
	griddetallecontablenota.store.removeAll();
	Actualizar=null;
}
function irProcesar(){

}
function irNuevo(){
	irCancelar();
}
function irGuardar(){

}	
function irEliminar(){

}