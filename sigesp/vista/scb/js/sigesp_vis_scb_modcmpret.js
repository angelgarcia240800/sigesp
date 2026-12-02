///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 03-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista modificar retenciones iva
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmModificarCmpRetencion = null;  //instancia del formulario de retenciones iva
var frmSujetoRetencion = null;
var Actualizar = null;
var gridDetalleComprobante = null;
var radioTipo = null;
var textDireccion = null;
var btnBuscarPorImpu = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_pagos.php'; //ruta del controlador
var rutac ='../../controlador/scb/sigesp_ctr_scb_modcmpret.php'; //ruta del controlador
var rutar ='../../controlador/scb/sigesp_ctr_scb_retencionesiva.php'; //ruta del controlador

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                     INICIO DEL FORMULARIO SUJETO RETENCION	
//**********************************************************************************************************************************	
	//creando datastore y columnmodel para la grid de contables
	var reDetaComprobante = Ext.data.Record.create([
		{name: 'numope'},
		{name: 'numfac'},
		{name: 'numcon'},
		{name: 'fecfac'}, 
		{name: 'totcmp_sin_iva'}, 
		{name: 'totcmp_con_iva'},
		{name: 'basimp'}, 
		{name: 'porimp'}, 
		{name: 'totimp'}, 
		{name: 'iva_ret'},
		{name: 'numdoc'}, 
		{name: 'codret'}, 
		{name: 'numsop'}, 
		{name: 'numnd'}
	]);

	var dsDetaComprobante =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetaComprobante )
	});
					
	var cmDetaComprobante = new Ext.grid.ColumnModel([
	    new Ext.grid.CheckboxSelectionModel(),
		{header: "<CENTER>N&#186; <br> Operaci&#243;n</CENTER>", width: 50, sortable: true, dataIndex: 'numope'},
		{header: "<CENTER>Factura</CENTER>", width: 35, sortable: true, dataIndex: 'numfac'},
		{header: "<CENTER>N&#186; <br> Control</CENTER>", width: 40, sortable: true, dataIndex: 'numcon'},
		{header: "<CENTER>Fecha</CENTER>", width: 40, sortable: true, dataIndex: 'fecfac'},
		{header: "<CENTER>Total <br> sin IVA</CENTER>", width: 55, sortable: true, align: 'right', dataIndex: 'totcmp_sin_iva'},
		{header: "<CENTER>Total <br> con IVA</CENTER>", width: 55, sortable: true, align: 'right', dataIndex: 'totcmp_con_iva'},
		{header: "<CENTER>Base <br> Imponible</CENTER>", width: 55, sortable: true, align: 'right', dataIndex: 'basimp'},
		{header: "<CENTER>Porcentaje <br> Impuesto</CENTER>", width: 50, sortable: true, align: 'center', dataIndex: 'porimp'}, //, editor: btnBuscarPorImpu
		{header: "<CENTER>Total <br> Impuesto</CENTER>", width: 55, sortable: true, align: 'right', dataIndex: 'totimp'},
		{header: "<CENTER>Impuesto <br> Retenido</CENTER>", width: 40, sortable: true, align: 'right', dataIndex: 'iva_ret'},
		{header: "<CENTER>N&#186; <br> Documento</CENTER>", width: 45, sortable: true, dataIndex: 'numdoc'},
		{header: "<CENTER>N&#186; <br> Cheque</CENTER>", width: 50, sortable: true, dataIndex: 'numsop'}
	]);

	//creando grid para los detalles contables
	gridDetalleComprobante = new Ext.grid.EditorGridPanel({
		width:900,
		height:250,
		frame:true,
		title:"<H1 align='center'>Detalle Comprobante</H1>",
		style: 'position:absolute;left:10px;top:285px',
		autoScroll:true,
		border:true,
		ds: dsDetaComprobante,
		cm: cmDetaComprobante,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
		stripeRows: true,
		viewConfig: {forceFit:true},
		tbar:[{
				text:"<H1>Eliminar Detalle</H1>",
		        tooltip:'Eliminar',
		        iconCls:'remover',
		        id:'remover',
		        handler: function(){
					arreglo = gridDetalleComprobante.getSelectionModel().getSelections();
					if(arreglo.length>0){
						for(var i = arreglo.length - 1; i >= 0; i--){
							if(gridDetalleComprobante.getStore().getCount()==1){
								Ext.Msg.show({
									title:'Mensaje',
									msg: 'No se puede Eliminar, el comprobante debe tener al menos un detalle!!!',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.INFO
								});
							}
							else{
								gridDetalleComprobante.getStore().remove(arreglo[i]);
							}
						}
					}
					else{
						Ext.Msg.show({
							title:'Mensaje',
							msg: 'Debe seleccionar el registro a Eliminar!!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
					}
				}
			}]
		
	});
	
	var textNumcom = new Ext.form.TextField({
		labelSeparator:'',
		fieldLabel:'Comprobante',
		name:'comprobante',
		id:'numcom',
		readOnly: true,
		width:150,
		binding:true,
		hiddenvalue:'',
		defaultvalue:'',
		allowBlank:true,
		autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
	})
	
	var textCodigo = new Ext.form.TextField({
		labelSeparator:'',
		fieldLabel:'C&#243;digo',
		name:'codprovbene',
		id:'codsujret',
		readOnly: true,
		width:150,
		binding:true,
		hiddenvalue:'',
		defaultvalue:'',
		allowBlank:true,
		autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
	});
	
	var textRif = new Ext.form.TextField({
		labelSeparator:'',
		fieldLabel:'R.I.F',
		name:'rif',
		id:'rif',
		width:150,
		binding:true,
		readOnly: true,
		hiddenvalue:'',
		defaultvalue:'',
		allowBlank:true,
		autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
	});
	
	var textNombre = new Ext.form.TextField({
		labelSeparator:'',
		fieldLabel:'Nombre',
		name:'nomprovbene',
		id:'nomsujret',
		width:800,
		binding:true,
		readOnly: true,
		hiddenvalue:'',
		defaultvalue:'',
		allowBlank:true,
		autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
	});
	
	var textDireccion = new Ext.form.TextField({
		labelSeparator:'',
		fieldLabel:'Direcci&#243;n',
		name:'dirprovbene',
		id:'dirsujret',
		width:800,
		binding:true,
		readOnly: true,
		hiddenvalue:'',
		defaultvalue:'',
		allowBlank:true,
		autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
	});
//-----------------------------------------------------------------------------------------------------------------------------------
	//creacion del formulario de datos del documento de respaldo
	frmSujetoRetencion = new Ext.form.FieldSet({
			title:"Sujeto Retenci&#243;n",
			style: 'position:absolute;left:10px;top:120px',
			border:true,
			width: 900,
			cls :'fondo',
			height: 140,
			items: [{
					style:'position:absolute;left:15px;top:25px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:60,
							items: [textCodigo]
						}]
					},
					{
					style:'position:absolute;left:685px;top:25px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:40,
							items: [textRif]
						}]
					},
					{
					style:'position:absolute;left:15px;top:55px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:60,
							items: [textNombre]
					}]
					},
					{
					style:'position:absolute;left:15px;top:85px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:60,
							items: [textDireccion]
						}]
					}]
	});
//----------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 			INICIO DEL FORMULARIO COMPROBANTE DE RETENCION
//**********************************************************************************************************************************
	//creando store para la tipo concepto
	var fecha = [
				['ENERO','01'],
				['FEBRERO','02'], 
				['MARZO','03'],
				['ABRIL','04'],
				['MAYO','05'],
				['JUNIO','06'],
				['JULIO','07'],
				['AGOSTO','08'],
				['SEPTIEMBRE','09'],
				['OCTUBRE','10'],
				['NOVIEMBRE','11'],
				['DICIEMBRE','12'],
				]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stfecha = new Ext.data.SimpleStore({
	//fin creando store para el combo tipo concepto
		fields : ['etiqueta','valor'],
		data : fecha
	});

	//creando objeto combo tipo concepto
	var cmbfecha = new Ext.form.ComboBox({
		store : stfecha,
		fieldLabel : 'Per&#237;odo',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		value: new Date().format('m'),
		id : 'fecha',			//ID INCORRECTO
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//creando store para la tipo concepto
	var tipo = 	[
				['IVA','I'],
				['Municipal','M'], 
				['1x1000','1'],
				]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var sttipo = new Ext.data.SimpleStore({
	//fin creando store para el combo tipo concepto
		fields : ['etiqueta','valor'],
		data : tipo
	});

	//creando objeto combo tipo concepto
	cmbtipo = new Ext.form.ComboBox({
		store : sttipo,
		fieldLabel : 'Tipo',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'tiporet',			//ID INCORRECTO
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local',
		disabled:true	
	});
//----------------------------------------------------------------------------------------------------------------------------------	
//*********************************************************************************************************************************
//Creacion del formulario comprobante de retencion
	var Xpos = ((screen.width/2)-(475));
	frmModificarCmpRetencion = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 950,
		height: 500,
		title: "<H1 align='center'>Comprobante de Retenci&#243;n</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
		items: [{
				xtype:"fieldset", 
				style: 'position:absolute;left:10px;top:10px',
				border:true,
				width: 900,
				cls :'fondo',
				height: 85,
				items: [{
						style:'position:absolute;left:20px;top:15px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:85,
								items: [cmbfecha]
							}]
						},
						{				
						style:'position:absolute;left:260px;top:15px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:10,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										name:'año',
										id:'agno',		
										value: new Date().format('Y'),
										width:100,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										readOnly:true
									}]
							}]
						},
						{
						style:'position:absolute;left:680px;top:20px',
						layout:"column",
						border:false,
						items: [{
								xtype:'label',
								text:'Estatus',
								id:'lblest',		
								width:70		
							}]
						},
						{
						style:'position:absolute;left:730px;top:20px',
						layout:"column",
						border:false,
						items: [{
								xtype: 'textfield',
								labelSeparator :'',
								style:'font-weight: bold; border:none;background:#f1f1f1',
								fieldLabel: 'Estatus',
								id: 'estlabel',
								width: 150,
								value: 'EMITIDO'
								},
								{
								xtype: 'hidden',
								id: 'estcomret',
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								value:'1'	
								}]
						},
						{
						style:'position:absolute;left:20px;top:45px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:85,
								items: [textNumcom]
								}]
						},
						{
						style:'position:absolute;left:650px;top:45px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:130,
								items: [{
										xtype: 'textfield',
										labelSeparator :'',
										style:'font-weight: bold; border:none;background:#f1f1f1',
										fieldLabel: 'Tipo de Comprobante',
										id: 'labeltipo',
										width: 70,
										value: 'IVA'
										},
										{
										xtype: 'hidden',
										id: 'tiporet',
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										value:'I'
										}]
							}]
						},
						{
						xtype: 'hidden',
						id: 'prov_bene',
						binding:true,
						defaultvalue:'P'
						},
						{
						xtype: 'hidden',
						id: 'rif',
						binding:true,
						hiddenvalue:'',
						defaultvalue:''
						}]	
			},frmSujetoRetencion,gridDetalleComprobante]
		});
	ValidacionSeguridad();
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
	function ValidacionSeguridad()
	{
		var arregloJson = "{'operacion':'validar_seguridad'}";
		validar= eval('(' + arregloJson + ')');
		ObjSon=Ext.util.JSON.encode(validar);
		parametros = 'ObjSon='+ObjSon;
		Ext.Ajax.request({
			url : rutar,
			params : parametros,
			method: 'POST',
			success: function ( resultado, request )
			{ 
				datos = resultado.responseText;
				switch(datos)
				{
					case '0': 
						Ext.Msg.show({
							title:'Mensaje',
							msg: 'Los Comprobantes de Retenciones se generan por el Módulo de Cuentas por Pagar',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.WARNING,
							fn: function ()
							{	
								location.href='sigesp_vis_scb_inicio.html';
							}
						});
					break;
				}
			},
			failure: function ( result, request)
			{ 
				Ext.MessageBox.alert('Error','Ha ocurrido un error en la operaci&#243;n, por favor intente de nuevo'); 
			} 
		});
	}
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoComprobante()
{
	var textSolicitud = new Ext.form.TextField({
		labelSeparator:'',
		fieldLabel:'Solicitud',
		name:'solicitudes',
		id:'cat_soli',
		width:150,
		binding:true,
		hiddenvalue:'',
		defaultvalue:'',
		allowBlank:true,
		autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
	});
	
	var textCatprov = new Ext.form.TextField({
		labelSeparator:'',
		fieldLabel:'Desde',
		name:'proveedor',
		id:'cat_prov',	
		width:150,
		binding:true,
		hiddenvalue:'',
		defaultvalue:'',
		allowBlank:true,
		autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
	});
	
	var textCatbene = new Ext.form.TextField({
		labelSeparator:'',
		fieldLabel:'Hasta',
		name:'beneficiario',
		id:'cat_bene',
		width:150,
		binding:true,
		hiddenvalue:'',
		defaultvalue:'',
		allowBlank:true,
		autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
	})
	
	function CatalogoProveedoresCmp(idBoton)
	{
		var reVentana = Ext.data.Record.create([
                {name: 'cod_pro'},
                {name: 'nompro'},
                {name: 'dirpro'},
                {name: 'rifpro'},
        ]);

    	var dsVentana =  new Ext.data.Store({
    		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
    	});

    	var cmVentana = new Ext.grid.ColumnModel([
    	        {header: "<H1 align='center'>C&#243;digo</H1>", width: 40, sortable: true, dataIndex: 'cod_pro'},
    	        {header: "<H1 align='center'>Nombre</H1>", width: 50, sortable: true, dataIndex: 'nompro'},
    	        {header: "<H1 align='center'>Direcci&#243;n</H1>", width: 50, sortable: true, dataIndex: 'dirpro'},
    	        {header: "<H1 align='center'>RIF</H1>", width: 40, sortable: true, dataIndex: 'rifpro'},
    	        {header: "<H1 align='center'>Fecha</H1>", width: 40, sortable: true, dataIndex: 'fecvenrnc'}
    	]);

    	gridVentanaProveedor = new Ext.grid.GridPanel({
    		width:650,
    		height:250,
    		frame:true,
    		title:"",
    		style: 'position:absolute;left:20px;top:210px',
    		autoScroll:true,
    		border:true,
    		ds: dsVentana,
    		cm: cmVentana,
    		stripeRows: true,
    		viewConfig: {forceFit:true}
    	});

    	gridVentanaProveedor.on({
    		'rowdblclick': {
    			fn: function(grid, numFila, evento){
    				var registro = grid.getStore().getAt(numFila);
    				if(idBoton=='btnBuscarProv'){
						Ext.getCmp('cat_prov').setValue(registro.get('cod_pro'));     
						Ext.getCmp('cat_bene').setValue(registro.get('cod_pro'));  
   					}
   					else if(idBoton=='btnBuscarBene'){
   		        		Ext.getCmp('cat_bene').setValue(registro.get('cod_pro'));
   					}
    				gridVentanaProveedor.destroy();
    				ventanaEstructura.destroy();
    				Actualizar = 1;
    			}
    		}
    	});

    	var formVentanaCatalogo= new Ext.FormPanel({
	    		width: 690,
	    		height: 480,
	    		title: '',
	    		style: 'position:absolute;left:5px;top:10px',
	    		frame: true,
	    		autoScroll:false,
	    		items: [{
		    			xtype:"fieldset", 
		    			title:'Datos del Proveedor',
		    			style: 'position:absolute;left:20px;top:5px',
		    			border:true,
		    			height:185,
		    			cls: 'fondo',
		    			width:650,
		    			items:[{
			    				layout: "column",
			    				defaults: {border: false},
			    				style: 'position:absolute;left:15px;top:15px',
			    				items: [{
				    					layout: "form",
				    					border: false,
				    					labelWidth: 80,
				    					items: [{
					    						xtype: 'textfield',
					    						labelSeparator :'',
					    						fieldLabel: 'C&#243;digo',
					    						name: 'codigo',
					    						id: 'codi_pro',									
					    						width: 150,
					    						binding:true,
					    						hiddenvalue:'',
					    						defaultvalue:'',
					    						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"},
					    						changeCheck: function(){
					    							var textvalor = this.getValue();
					    							dsVentana.filter('cod_pro',textvalor,true);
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
			    				style: 'position:absolute;left:15px;top:45px',
			    				items: [{
				    					layout: "form",
				    					border: false,
				    					labelWidth: 80,
				    					items: [{
					    						xtype: 'textfield',
					    						labelSeparator :'',
					    						fieldLabel: 'Nombre',
					    						name: 'nombre',
					    						id: 'nombpro',
					    						width: 300,
					    						binding:true,
					    						hiddenvalue:'',
					    						defaultvalue:'',
					    						changeCheck: function(){
					    							var v = this.getValue();
					    							act_data_store_proveedores('nompro',v);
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
			    				style: 'position:absolute;left:15px;top:75px',
			    				items: [{
				    					layout: "form",
				    					border: false,
				    					labelWidth: 80,
				    					items: [{
					    						xtype: 'textfield',
					    						labelSeparator :'',
					    						fieldLabel: 'Direcci&#243;n',
					    						name: 'direccion',
					    						id: 'direcpro',
					    						width: 450,
					    						binding:true,
					    						hiddenvalue:'',
					    						defaultvalue:'',
					    						changeCheck: function(){
					    							var v = this.getValue();
					    							act_data_store_proveedores('dirpro',v);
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
			    				style: 'position:absolute;left:15px;top:105px',
			    				items: [{
				    					layout: "form",
				    					border: false,
				    					labelWidth: 80,
				    					items: [{
					    						xtype: 'textfield',
					    						labelSeparator :'',
					    						fieldLabel: 'R.I.F',
					    						name: 'rif',
					    						id: 'rifprov',
					    						width: 150,
					    						binding:true,
					    						hiddenvalue:'',
					    						defaultvalue:'',
					    						autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '12'},
					    						changeCheck: function(){
					    							var v = this.getValue();
					    							act_data_store_proveedores('rifpro',v);
					    							if(String(v) !== String(this.startValue)){
					    								this.fireEvent('change', this, v, this.startValue);
					    							} 
					    						},							 
					    						initEvents : function(){
					    							AgregarKeyPress(this);
					    						},
				    					}]
			    					}]
				    			},
				    			{	
			    				layout: "column",
			    				defaults: {border: false},
			    				style: 'position:absolute;left:300px;top:109px',
			    				items: [{
				    					layout: "form",
				    					border: false,
				    					labelWidth: 400,
				    					items: [{
					    						xtype: 'label',
					    						text: 'El formato correcto del RIF es: [JGVE]-[99999999]-[9]',
					    						disabled: true
					    					}]
				    					}]
				    			},
				    			{
								layout: "column",
								defaults: {border: false},
								style: 'position:absolute;left:15px;top:135px',
								items: [{
										layout: "form",
										border: false,
										labelWidth: 80,
										items: [{
												xtype: 'datefield',
												labelSeparator :'',
												fieldLabel: 'Fecha Desde',
												name: 'fecdesde',
												id: 'fecdescmp',
												width: 150,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'1900-01-01',
												autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
												changeCheck: function(){
													var v = this.getValue();
													act_data_store_proveedores('fecvenrnc',v);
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
								style: 'position:absolute;left:300px;top:135px',
								items: [{
										layout: "form",
										border: false,
										labelWidth: 80,
										items: [{
					    						xtype: 'datefield',
					    						labelSeparator :'',
					    						fieldLabel: 'Fecha Hasta',
					    						name: 'fechasta',
					    						id: 'fechascmp',
					    						width: 150,
					    						binding:true,
					    						hiddenvalue:'',
					    						defaultvalue:'1900-01-01',
					    						autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
					    						changeCheck: function(){
					    							var v = this.getValue();
					    							act_data_store_proveedores('fecvenrnc',v);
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
								style: 'position:absolute;left:560px;top:135px',
								border:false,
								items:[{
				    					layout:"form",
				    					border:false,
				    					items:[{					
					    						xtype: 'button',
					    						labelSeparator :'',
					    						fieldLabel: '',
					    						id: 'btnBuscarBene',
					    						text: 'Buscar',
					    						width: 300,
					    						height: 300,
					    						binding:true,
					    						hiddenvalue:'',
					    						defaultvalue:'',
					    						iconCls: 'menubuscar',
					    						handler: function()
					    						{
						    						if((Ext.getCmp('codi_pro').getValue() == '') && (Ext.getCmp('nombpro').getValue() == '') 
						    						&& (Ext.getCmp('direcpro').getValue() == '') && (Ext.getCmp('rifprov').getValue() == '')
						    						&& (Ext.getCmp('fecdescmp').getValue() == '') && (Ext.getCmp('fechascmp').getValue() == ''))
						    						{
						    							Ext.Msg.show({
						    								title:'Mensaje',
						    								msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
						    								buttons: Ext.Msg.OK,
						    								icon: Ext.MessageBox.INFO
						    							});
						    						}
						    						else{
						    							obtenerMensaje('procesar','','Buscando Datos');
						
						    							var codpro  = Ext.getCmp('codi_pro').getValue();
						    							var nompro  = Ext.getCmp('nombpro').getValue();
						    							var dirpro  = Ext.getCmp('direcpro').getValue();
						    							var rifpro  = Ext.getCmp('rifprov').getValue();
						    							if ((Ext.getCmp('fecdescmp').getValue() != '') && (Ext.getCmp('fechascmp').getValue() != '')){
						    								var fecdes  = Ext.getCmp('fecdescmp').getValue().format('Y-m-d');
						    								var fechas  = Ext.getCmp('fechascmp').getValue().format('Y-m-d');
						    							}
						    							else{
						    								var fecdes = Ext.getCmp('fecdescmp').getValue();
						    								var fechas  = Ext.getCmp('fechascmp').getValue();
						    							}
						
						    							var JSONObject = {
						    									'operacion'	: 'catalogo',
						    									'codi_pro'  : codpro,
						    									'nombpro'   : nompro,
						    									'direcpro' 	: dirpro,
						    									'rifprov'   : rifpro,
						    									'fecdes'   	: fecdes,
						    									'fechas' 	: fechas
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
				    			}]
	    				},gridVentanaProveedor]  
    		});
    	
    	var ventanaEstructura = new Ext.Window({
    		width:700,
    		height:550,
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
		    				if(idBoton=='btnBuscarProv'){
								Ext.getCmp('cat_prov').setValue(registro.get('cod_pro'));     
								Ext.getCmp('cat_bene').setValue(registro.get('cod_pro'));  
			   				}
			   				else if(idBoton=='btnBuscarBene'){
			   		        	Ext.getCmp('cat_bene').setValue(registro.get('cod_pro'));
			   				}
			    				gridVentanaProveedor.destroy();
			    				ventanaEstructura.destroy();
			    				Actualizar = 1;					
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
    			},
	    		{
	    			text: 'Salir',
	    			handler: function(){
	    				ventanaEstructura.destroy();
	    			}
	    		}] 	
    	});

    	function act_data_store_proveedores(criterio,cadena){
    		dsVentana.filter(criterio,cadena);
    	}
    	ventanaEstructura.show();
	}

	function CatalogoBeneficiariosCmp(idBoton)
	{	
		var reVentana = Ext.data.Record.create([
		       {name: 'ced_bene'},
		       {name: 'nombene'},
		       {name: 'apebene'},
		       {name: 'dirbene'}
		]);

		var dsVentana =  new Ext.data.Store({
			reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
		});

		var cmVentana = new Ext.grid.ColumnModel([
		       {header: "<H1 align='center'>C&#243;digo</H1>", width: 40, sortable: true, dataIndex: 'ced_bene'},
		       {header: "<H1 align='center'>Nombre</H1>", width: 50, sortable: true, dataIndex: 'nombene'},
		       {header: "<H1 align='center'>Apellido</H1>", width: 50, sortable: true, dataIndex: 'apebene'},
		       {header: "<H1 align='center'>Direcci&#243;n</H1>", width: 50, sortable: true, dataIndex: 'dirbene'}
		]);

		gridVentanaBeneficiario = new Ext.grid.GridPanel({
			width:550,
			height:220,
			frame:true,
			title:"",
			style: 'position:absolute;left:20px;top:150px',
			autoScroll:true,
			border:true,
			ds: dsVentana,
			cm: cmVentana,
			stripeRows: true,
			viewConfig: {forceFit:true}
		});

		gridVentanaBeneficiario.on({
			'rowdblclick': {
				fn: function(grid, numFila, evento){
					var registro = gridVentanaBeneficiario.getStore().getAt(numFila);
					if(idBoton=='btnBuscarProv'){
						Ext.getCmp('cat_prov').setValue(registro.get('ced_bene'));   
						Ext.getCmp('cat_bene').setValue(registro.get('ced_bene'));  
					}
					else if(idBoton=='btnBuscarBene'){
		        		Ext.getCmp('cat_bene').setValue(registro.get('ced_bene'));
					}
					gridVentanaBeneficiario.destroy();
					ventanaEstructura.destroy();
					Actualizar = 1;
				}
			}
		});

		var formVentanaCatalogo= new Ext.FormPanel({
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
						height:125,
						width:550,
						cls: 'fondo',
						items:[{
								layout: "column",
								defaults: {border: false},
								style: 'position:absolute;left:15px;top:15px',
								items: [{
										layout: "form",
										border: false,
										labelWidth: 50,
										items: [{
												xtype: 'textfield',
												labelSeparator :'',
												fieldLabel: 'C&#243;digo',
												name: 'codigo',
												id: 'cedulabene',									
												width: 150,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'',
												autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"},
												changeCheck: function(){
													var v = this.getValue();
													act_data_store_beneficiarios('ced_bene',v);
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
									labelWidth: 50,
									items: [{
											xtype: 'textfield',
											labelSeparator :'',
											fieldLabel: 'Nombre',
											name: 'nombre',
											id: 'nombrebene',
											width: 350,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											changeCheck: function(){
												var v = this.getValue();
												act_data_store_beneficiarios('nombene',v);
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
							style: 'position:absolute;left:15px;top:75px',
							items: [{
									layout: "form",
									border: false,
									labelWidth: 50,
									items: [{
											xtype: 'textfield',
											labelSeparator :'',
											fieldLabel: 'Apellido',
											name: 'apellido',
											id: 'apellidobene',
											width: 350,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											changeCheck: function(){
												var v = this.getValue();
												act_data_store_beneficiarios('apebene',v);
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
											id: 'btnBuscarBene',
											text: 'Buscar',
											width: 300,
											height: 300,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											iconCls: 'menubuscar',
											handler: function(){
												if ((Ext.getCmp('cedulabene').getValue() == '') && (Ext.getCmp('nombrebene').getValue() == '') && (Ext.getCmp('apellidobene').getValue() == '')){
													Ext.Msg.show({
														title:'Mensaje',
														msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
														buttons: Ext.Msg.OK,
														icon: Ext.MessageBox.INFO
													});
												}
												else{
													obtenerMensaje('procesar','','Buscando Datos');
		
													var ced_bene  = Ext.getCmp('cedulabene').getValue();
													var nombene  = Ext.getCmp('nombrebene').getValue();
													var apebene  = Ext.getCmp('apellidobene').getValue();
					
													var JSONObject = {
															'operacion'    : 'buscarBeneficiarios',
															'cedulabene'   : ced_bene,
															'nombrebene'   : nombene,
															'apellidobene' : apebene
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
																		gridVentanaBeneficiario.store.loadData(objetoProveedores);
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
							}]
					},gridVentanaBeneficiario]  
			});
		var ventanaEstructura = new Ext.Window({
			width:600,
			height:450,
			border:false,
			modal: true,
			closable:false,
			frame:true,
			title:"<H1 align='center'>Cat&#225;logo de Beneficiarios</H1>",
			items:[formVentanaCatalogo],
			buttons:[{
					text:'Aceptar',  
					handler: function(){
						var registro = gridVentanaBeneficiario.getSelectionModel().getSelected();	        	
						if(registro!= undefined)
						{
							if(idBoton=='btnBuscarProv'){
								Ext.getCmp('cat_prov').setValue(registro.get('ced_bene'));   
								Ext.getCmp('cat_bene').setValue(registro.get('ced_bene'));  
							}
							else if(idBoton=='btnBuscarBene'){
				        		Ext.getCmp('cat_bene').setValue(registro.get('ced_bene'));
							}
							gridVentanaBeneficiario.destroy();
							ventanaEstructura.destroy();
							Actualizar = 1;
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
					},
					{
					text: 'Salir',
					handler: function(){
							ventanaEstructura.destroy();
						}
					}] 	
		});

		function act_data_store_beneficiarios(criterio,cadena)
		{
			dsVentana.filter(criterio,cadena);
		}
		ventanaEstructura.show();
	}
	
	function CatalogoSolicitud()
	{
		//Creando el campo de buscar beneficiarios
		var reBuscarSol = Ext.data.Record.create([
				  {name: 'numsol'},
				  {name: 'nompro'},
				  {name: 'fecemisol'},
				  {name: 'monsol'},
				  {name: 'nombre'}
		]);
													
		var dsBuscarSol =  new Ext.data.Store({
				   reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscarSol)
		});
																
		var cmBuscarSol = new Ext.grid.ColumnModel([
				   {header: "<H1 align='center'>Nro. Solicitud</H1>", width: 40, sortable: true, dataIndex: 'numsol'},
				   {header: "<H1 align='center'>Proveedor/Beneficiario</H1>", width: 80, sortable: true, dataIndex: 'nombre'},
				   {header: "<H1 align='center'>Fecha</H1>", width: 30, sortable: true, dataIndex: 'fecemisol'},
				   {header: "<H1 align='center'>Monto</H1>", width: 30, sortable: true, dataIndex: 'monsol'}
		]);
		
		//fin creando datastore y columnmodel para el catalogo de buscar beneficiarios
	
		gridBuscarSolicitud = new Ext.grid.GridPanel({
			width:555,
			height:165,
			frame:true,
			style: 'position:absolute;left:15px;top:225px',
			autoScroll:true,
			border:true,
			ds: dsBuscarSol,
			cm: cmBuscarSol,
			stripeRows: true,
			viewConfig: {forceFit:true}
		});
		 
		gridBuscarSolicitud.on({
			'rowdblclick': {
				fn: function(grid, numFila, evento){
					var registro = gridBuscarSolicitud.getStore().getAt(numFila);
					if(registro!= undefined)
					{
						Ext.getCmp('cat_soli').setValue(registro.get('numsol'));
						gridBuscarSolicitud.destroy();
						ventanaCatalogoSolicitudes.destroy();
					}
					else 
					{
						Ext.MessageBox.show({
							title:'Mensaje',
							msg:'Debe seleccionar al menos un registro a procesar',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
					}
				}
			}
		});
		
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
		
		function destinoSeleccionado(){ //Depende de la seleccion si proveedor o beneficiario, abre su catalogo.
			valor1=Ext.getCmp('tipo_destino').getValue();	
			if(valor1=='P'){
				var reVentana = Ext.data.Record.create([
				    {name: 'cod_pro'},
				    {name: 'nompro'},
				    {name: 'dirpro'},
				    {name: 'rifpro'},
				]);

				var dsVentana =  new Ext.data.Store({
					reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
				});

				var cmVentana = new Ext.grid.ColumnModel([
				    {header: "<H1 align='center'>C&#243;digo</H1>", width: 40, sortable: true, dataIndex: 'cod_pro'},
				    {header: "<H1 align='center'>Nombre</H1>", width: 50, sortable: true, dataIndex: 'nompro'},
				    {header: "<H1 align='center'>Direcci&#243;n</H1>", width: 50, sortable: true, dataIndex: 'dirpro'},
				    {header: "<H1 align='center'>RIF</H1>", width: 40, sortable: true, dataIndex: 'rifpro'},
				    {header: "<H1 align='center'>Fecha</H1>", width: 40, sortable: true, dataIndex: 'fecvenrnc'}
				]);

				gridVentanaProveedor = new Ext.grid.GridPanel({
					width:650,
					height:240,
					frame:true,
					title:"",
					style: 'position:absolute;left:20px;top:205px',
					autoScroll:true,
					border:true,
					ds: dsVentana,
					cm: cmVentana,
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
							Actualizar = 1;
						}
					}
				});

				var formVentanaCatalogo= new Ext.FormPanel({
					width: 690,
					height: 480,
					title: '',
					style: 'position:absolute;left:5px;top:10px',
					frame: true,
					autoScroll:false,
					items: [{
							xtype:"fieldset", 
							title:'Datos del Proveedor',
							style: 'position:absolute;left:20px;top:5px',
							border:true,
							height:185,
							cls: 'fondo',
							width:650,
							items:[{
									layout: "column",
									defaults: {border: false},
									style: 'position:absolute;left:15px;top:15px',
									items: [{
											layout: "form",
											border: false,
											labelWidth: 80,
											items: [{
													xtype: 'textfield',
													labelSeparator :'',
													fieldLabel: 'C&#243;digo',
													name: 'codigo',
													id: 'codigo_pro',									
													width: 150,
													binding:true,
													hiddenvalue:'',
													defaultvalue:'',
													autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"},
													changeCheck: function(){
														var textvalor = this.getValue();
														dsVentana.filter('cod_pro',textvalor,true);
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
								style: 'position:absolute;left:15px;top:45px',
								items: [{
										layout: "form",
										border: false,
										labelWidth: 80,
										items: [{
												xtype: 'textfield',
												labelSeparator :'',
												fieldLabel: 'Nombre',
												name: 'nombre',
												id: 'nombre_pro',
												width: 300,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'',
												changeCheck: function(){
													var v = this.getValue();
													act_data_store_proveedores('nompro',v);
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
								style: 'position:absolute;left:15px;top:75px',
								items: [{
										layout: "form",
										border: false,
										labelWidth: 80,
										items: [{
												xtype: 'textfield',
												labelSeparator :'',
												fieldLabel: 'Direcci&#243;n',
												name: 'direccion',
												id: 'direc_pro',
												width: 450,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'',
												changeCheck: function(){
													var v = this.getValue();
													act_data_store_proveedores('dirpro',v);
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
								style: 'position:absolute;left:15px;top:105px',
								items: [{
										layout: "form",
										border: false,
										labelWidth: 80,
										items: [{
												xtype: 'textfield',
												labelSeparator :'',
												fieldLabel: 'R.I.F',
												name: 'rif',
												id: 'rif_pro',
												width: 150,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'',
												autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '12'},
												changeCheck: function(){
													var v = this.getValue();
													act_data_store_proveedores('rifpro',v);
													if(String(v) !== String(this.startValue)){
														this.fireEvent('change', this, v, this.startValue);
													} 
												},							 
												initEvents : function(){
													AgregarKeyPress(this);
												},
											}]
									}]
								},
								{	
								layout: "column",
								defaults: {border: false},
								style: 'position:absolute;left:300px;top:109px',
								items: [{
										layout: "form",
										border: false,
										labelWidth: 400,
										items: [{
												xtype: 'label',
												text: 'El formato correcto del RIF es: [JGVE]-[99999999]-[9]',
												disabled: true
										}]
									}]
								},
								{
								layout: "column",
								defaults: {border: false},
								style: 'position:absolute;left:15px;top:135px',
								items: [{
										layout: "form",
										border: false,
										labelWidth: 80,
										items: [{
												xtype: 'datefield',
												labelSeparator :'',
												fieldLabel: 'Fecha Desde',
												name: 'fecdesde',
												id: 'fec_des',
												width: 150,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'1900-01-01',
												autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
												changeCheck: function(){
													var v = this.getValue();
													act_data_store_proveedores('fecvenrnc',v);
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
								style: 'position:absolute;left:300px;top:135px',
								items: [{
										layout: "form",
										border: false,
										labelWidth: 80,
										items: [{
												xtype: 'datefield',
												labelSeparator :'',
												fieldLabel: 'Fecha Hasta',
												name: 'fechasta',
												id: 'fec_has',
												width: 150,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'1900-01-01',
												autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"},
												changeCheck: function(){
													var v = this.getValue();
													act_data_store_proveedores('fecvenrnc',v);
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
								style: 'position:absolute;left:560px;top:135px',
								border:false,
								items:[{
										layout:"form",
										border:false,
										items:[{					
												xtype: 'button',
												labelSeparator :'',
												fieldLabel: '',
												id: 'btnBuscarBene',
												text: 'Buscar',
												width: 300,
												height: 300,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'',
												iconCls: 'menubuscar',
												handler: function()
												{
													if((Ext.getCmp('codigo_pro').getValue() == '') && (Ext.getCmp('nombre_pro').getValue() == '') 
													&& (Ext.getCmp('direc_pro').getValue() == '') && (Ext.getCmp('rif_pro').getValue() == '')
													&& (Ext.getCmp('fec_des').getValue() == '') && (Ext.getCmp('fec_has').getValue() == ''))
													{
														Ext.Msg.show({
															title:'Mensaje',
															msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
															buttons: Ext.Msg.OK,
															icon: Ext.MessageBox.INFO
														});
													}
													else{
														obtenerMensaje('procesar','','Buscando Datos');

														var codpro  = Ext.getCmp('codigo_pro').getValue();
														var nompro  = Ext.getCmp('nombre_pro').getValue();
														var dirpro  = Ext.getCmp('direc_pro').getValue();
														var rifpro  = Ext.getCmp('rif_pro').getValue();
														if ((Ext.getCmp('fec_des').getValue() != '') && (Ext.getCmp('fec_has').getValue() != '')){
															var fecdes  = Ext.getCmp('fec_des').getValue().format('Y-m-d');
															var fechas  = Ext.getCmp('fec_has').getValue().format('Y-m-d');
														}
														else{
															var fecdes = Ext.getCmp('fec_des').getValue();
															var fechas  = Ext.getCmp('fec_has').getValue();
														}

														var JSONObject = {
																'operacion'	: 'catalogo',
																'codi_pro'  : codpro,
																'nombpro'   : nompro,
																'direcpro' 	: dirpro,
																'rifprov'   : rifpro,
																'fecdes'   	: fecdes,
																'fechas' 	: fechas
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
									}]
							},gridVentanaProveedor]  
					});
				var ventanaEstructura = new Ext.Window({
					width:700,
					height:550,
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
								Actualizar = 1;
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
						},
						{
							text: 'Salir',
							handler: function(){
							ventanaEstructura.destroy();
							}
						}] 	
				});

				function act_data_store_proveedores(criterio,cadena){
					dsVentana.filter(criterio,cadena);
				}
				ventanaEstructura.show();	
			}
		    else if(valor1=='B'){				  
		    		var reVentana = Ext.data.Record.create([
		    	    {name: 'ced_bene'},
		    	    {name: 'nombene'},
		    	    {name: 'apebene'},
		    	    {name: 'dirbene'}
		    	    ]);

			    	var dsVentana =  new Ext.data.Store({
			    		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
			    	});
	
			    	var cmVentana = new Ext.grid.ColumnModel([
			    	    {header: "<H1 align='center'>C&#243;digo</H1>", width: 40, sortable: true, dataIndex: 'ced_bene'},
			    	    {header: "<H1 align='center'>Nombre</H1>", width: 50, sortable: true, dataIndex: 'nombene'},
			    	    {header: "<H1 align='center'>Apellido</H1>", width: 50, sortable: true, dataIndex: 'apebene'},
			    	    {header: "<H1 align='center'>Direcci&#243;n</H1>", width: 50, sortable: true, dataIndex: 'dirbene'}
			    	]);

			    	gridVentanaBeneficiario = new Ext.grid.GridPanel({
			    		width:550,
			    		height:290,
			    		frame:true,
			    		title:"",
			    		style: 'position:absolute;left:20px;top:160px',
			    		autoScroll:true,
			    		border:true,
			    		ds: dsVentana,
			    		cm: cmVentana,
			    		stripeRows: true,
			    		viewConfig: {forceFit:true}
			    	});

			    	gridVentanaBeneficiario.on({
			    		'rowdblclick': {
				    		fn: function(grid, numFila, evento){
					    		var registro = gridVentanaBeneficiario.getStore().getAt(numFila);
					    		Ext.getCmp('nombre').setValue(registro.get('nombene'));	
								Ext.getCmp('cod_pro').setValue(registro.get('ced_bene'));
					    		gridVentanaBeneficiario.destroy();
					    		ventanaEstructura.destroy();
					    		Actualizar = 1;
					    	}
				    	}
			    	});

			    	var formVentanaCatalogo= new Ext.FormPanel({
			    		width: 590,
			    		height: 470,
			    		title: '',
			    		style: 'position:absolute;left:5px;top:10px',
			    		frame: true,
			    		autoScroll:false,
			    		items: [{
				    			xtype:"fieldset", 
				    			title:'Datos del Beneficiario',
				    			style: 'position:absolute;left:20px;top:10px',
				    			border:true,
				    			height:125,
				    			width:550,
				    			cls: 'fondo',
				    			items:[{
					    				layout: "column",
					    				defaults: {border: false},
					    				style: 'position:absolute;left:15px;top:15px',
					    				items: [{
						    					layout: "form",
						    					border: false,
						    					labelWidth: 50,
						    					items: [{
							    						xtype: 'textfield',
							    						labelSeparator :'',
							    						fieldLabel: 'C&#243;digo',
							    						name: 'codigo',
							    						id: 'cedulabene',									
							    						width: 150,
							    						binding:true,
							    						hiddenvalue:'',
							    						defaultvalue:'',
							    						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"},
							    						changeCheck: function(){
							    							var v = this.getValue();
							    							act_data_store_beneficiarios('ced_bene',v);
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
					    					labelWidth: 50,
					    					items: [{
						    						xtype: 'textfield',
						    						labelSeparator :'',
						    						fieldLabel: 'Nombre',
						    						name: 'nombre',
						    						id: 'nombrebene',
						    						width: 350,
						    						binding:true,
						    						hiddenvalue:'',
						    						defaultvalue:'',
						    						changeCheck: function(){
							    						var v = this.getValue();
							    						act_data_store_beneficiarios('nombene',v);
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
				    				style: 'position:absolute;left:15px;top:75px',
				    				items: [{
					    					layout: "form",
					    					border: false,
					    					labelWidth: 50,
					    					items: [{
						    						xtype: 'textfield',
						    						labelSeparator :'',
						    						fieldLabel: 'Apellido',
						    						name: 'apellido',
						    						id: 'apellidobene',
						    						width: 350,
						    						binding:true,
						    						hiddenvalue:'',
						    						defaultvalue:'',
						    						changeCheck: function(){
							    						var v = this.getValue();
							    						act_data_store_beneficiarios('apebene',v);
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
						    						id: 'btnBuscarBene',
						    						text: 'Buscar',
						    						width: 300,
						    						height: 300,
						    						binding:true,
						    						hiddenvalue:'',
						    						defaultvalue:'',
						    						iconCls: 'menubuscar',
						    						handler: function(){
							    						if ((Ext.getCmp('cedulabene').getValue() == '') && (Ext.getCmp('nombrebene').getValue() == '') && (Ext.getCmp('apellidobene').getValue() == '')){
							    							Ext.Msg.show({
							    								title:'Mensaje',
							    								msg:'Debe seleccionar al menos un par&#225;metro de b&#250;squeda',
							    								buttons: Ext.Msg.OK,
							    								icon: Ext.MessageBox.INFO
							    							});
							    						}
							    						else{
							    							obtenerMensaje('procesar','','Buscando Datos');
					
							    							var ced_bene  = Ext.getCmp('cedulabene').getValue();
							    							var nombene  = Ext.getCmp('nombrebene').getValue();
							    							var apebene  = Ext.getCmp('apellidobene').getValue();
					
							    							var JSONObject = {
							    									'operacion'    : 'buscarBeneficiarios',
							    									'cedulabene'   : ced_bene,
							    									'nombrebene'   : nombene,
							    									'apellidobene' : apebene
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
								    											gridVentanaBeneficiario.store.loadData(objetoProveedores);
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
					    			}]
			    				},gridVentanaBeneficiario]  
			    		});
			    		var ventanaEstructura = new Ext.Window({
				    		width:600,
				    		height:550,
				    		border:false,
				    		modal: true,
				    		closable:false,
				    		frame:true,
				    		title:"<H1 align='center'>Cat&#225;logo de Beneficiarios</H1>",
				    		items:[formVentanaCatalogo],
				    		buttons:[{
					    			text:'Aceptar',  
					    			handler: function(){
						    			var registro = gridVentanaBeneficiario.getSelectionModel().getSelected();	        	
						    			if(registro!= undefined)
						    			{
						    				Ext.getCmp('nombre').setValue(registro.get('nombene'));	
											Ext.getCmp('cod_pro').setValue(registro.get('ced_bene'));
						    				gridVentanaBeneficiario.destroy();
						    				ventanaEstructura.destroy();
						    				Actualizar = 1;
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
					    		},
					    		{
				    			text: 'Salir',
				    			handler: function(){
					    			ventanaEstructura.destroy();
					    		}
					    		}] 	
			    		});

				    	function act_data_store_beneficiarios(criterio,cadena)
				    	{
				    		dsVentana.filter(criterio,cadena);
				    	}
				    ventanaEstructura.show();
			 }
		}

	//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario del catalogo de beneficiarios
	var frmBuscarSolicitudes = new Ext.FormPanel({
		width: 600,
		height: 440,
		style: 'position:absolute;left:7px;top:0px',
		frame: true,
		autoScroll:false,
		items: [{
				xtype:"fieldset", 
				title:'',
				style:'position:absolute;left:15px;top:15px',
				border:true,
				width:555,
				cls :'fondo',
				height:200,
				items:[{
						style:'position:absolute;left:15px;top:10px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items:[{
										xtype:"combo",
										labelSeparator :'',
										store: dsDestino,			      
										displayField:'denominacion',
										valueField:'codigo',
										id:"tipo_destino",
										typeAhead: true,
										mode: 'local',
										triggerAction: 'all',
										emptyText:'--- Seleccione ---',
										selectOnFocus:true,
										fieldLabel:'Destino',
										listWidth:250,
										editable:false,
										width:110,
										listeners:{'select':destinoSeleccionado}
									}]
							}]
						},
						{
						layout: "column",
						defaults: {border: false},
						style: 'position:absolute;left:230px;top:10px', //290
						items: [{
								layout: "form",
								border: false,
								labelWidth:5 ,
								items: [{
										xtype: 'textfield',
										labelSeparator :'',
										fieldLabel: '',
										id: 'nombre',
										width: 300,
										readOnly:true,
										binding:true,
										formatonumerico:false,
										hiddenvalue:'',
										defaultvalue:''
										}]
								}]
						},
						{
						xtype: 'hidden',
						id: 'cod_pro',
						binding:true,
						allowBlank:true,
						defaultvalue:'----------'
						},
						{
						style:'position:absolute;left:15px;top:40px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Nro. de Solicitud',
										name:'solicitudes',
										id:'numsol',
										width:150,
										autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
									}]
							}]
						},
						{
						style:'position:absolute;left:15px;top:70px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:100,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										fieldLabel:'Concepto',
										name:'concepto',
										id:'concepto',
										width:420
									}]
							}]
						},
						{
						xtype:"fieldset", 
						title:'',
						style:'position:absolute;left:15px;top:100px',
						border:true,
						width:525,
						height:60,
						items:[{
								style:'position:absolute;left:230px;top:10px',
								layout:"column",
								border:false,
								items: [{
										xtype:'label',
										style:'font-weight:bold;border:none;align:center;',
										text:'Rango de Fecha',
										id:'lblcp',
										width:150		
									}]
								},
								{
								style:'position:absolute;left:30px;top:30px',
								layout:"column",
								border:false,
								items: [{
										layout:"form",
										border:false,
										labelWidth:50,
										items: [{
												xtype:"datefield",
												labelSeparator:'',
												fieldLabel:'Desde',
												name:'fechadesde',
												id:'fecdesde',
												value: new Date().format('Y-m-01'),
												width:150,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'1900-01-01',
												allowBlank:true,
												autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
											}]
									}]
								},
								{
								style:'position:absolute;left:280px;top:30px',
								layout:"column",
								border:false,
								items: [{
										layout:"form",
										border:false,
										labelWidth:50,
										items: [{
												xtype:"datefield",
												labelSeparator:'',
												fieldLabel:'Hasta',
												name:'fechahasta',
												id:'fechasta',
												value: new Date().format('Y-m-d'),
												width:150,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'1900-01-01',
												allowBlank:true,
												autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
											}]
									}]
								}]
						},
						{
						style: 'position:absolute;left:453px;top:170px',
						layout:"column",
						defaults: {border: false},
						border:false,
						items:[{
								layout:"form",
								border:false,
								items:[{					
										xtype: 'button',
										labelSeparator :'',
										fieldLabel: '',
										id: 'btnBuscarBene',		//ID INCORRECTO
										text: 'Buscar',
										width: 300,
										height: 300,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										iconCls: 'menubuscar',
										handler: function(){
											obtenerMensaje('procesar','','Buscando Datos');
							
											var JSONObject = {
											'operacion'   : 'buscar_solicitudpago',
											'tipo_destino': Ext.getCmp('tipo_destino').getValue(),
											'cod_proben'  : Ext.getCmp('cod_pro').getValue(),
											'cod_proben'  : Ext.getCmp('cod_pro').getValue(),
											'fecdes'      : Ext.getCmp('fecdesde').getValue(),
											'fechas'      : Ext.getCmp('fechasta').getValue(),
											'numsol'      : Ext.getCmp('numsol').getValue(),
											'consol'      : Ext.getCmp('concepto').getValue(),
											'tipo'        : 'REPDES'
											}
								
											var ObjSon = JSON.stringify(JSONObject);
											var parametros = 'ObjSon='+ObjSon; 
											Ext.Ajax.request({
												url : '../../controlador/scb/sigesp_ctr_scb_modcmpret.php',
												params : parametros,
												method: 'POST',
												success: function ( resultado, request)
												{
													Ext.Msg.hide();
													var datos = resultado.responseText;
													var objetoBene = eval('(' + datos + ')');
													if(objetoBene!=''){
														if(objetoBene!='0'){
															if(objetoBene.raiz == null || objetoBene.raiz ==''){
							   									Ext.MessageBox.show({
												 					title:'Advertencia',
												 					msg:'No existen datos para mostrar',
												 					buttons: Ext.Msg.OK,
												 					icon: Ext.MessageBox.WARNING
												 				});
															}
															else{
																gridBuscarSolicitud.store.loadData(objetoBene);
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
									}]
								}]
						}]   
				},gridBuscarSolicitud,
				{
				layout:"column",
				defaults:{border: false},
				style:'position:absolute;left:405px;top:395px', 
				border:false,
				items:[{
						buttons: [{
							text:'Aceptar',  
							handler: function(){
							var registro = gridBuscarSolicitud.getSelectionModel().getSelected();        	
							if(registro!= undefined)
							{
								Ext.getCmp('cat_soli').setValue(registro.get('numsol'));
								gridBuscarSolicitud.destroy();
								ventanaCatalogoSolicitudes.destroy();
							}
							else 
							{
								Ext.MessageBox.show({
									title:'Mensaje',
									msg:'Debe seleccionar al menos un registro a procesar',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.INFO
								});
							}
							}
						},												
							{
							text:'Salir',
							handler:function(){
								ventanaCatalogoSolicitudes.close();
							}
							}]
					}]
				}]  
	});
	//----------------------------------------------------------------------------------------------------------------------------------	
		
		var ventanaCatalogoSolicitudes = new Ext.Window({
				title: "<H1 align='center'>Cat&#225;logo de Solicitudes de Pago</H1>",
				width:614,
				height:468,
				modal: true,
				closable:false,
				plain: false,
				frame:true,
				items:[frmBuscarSolicitudes]
		
		});
		
		ventanaCatalogoSolicitudes.show();
	}
	
	//----------------------------------------------------------------------------------------------------------------------------------
	//Creando el campo de buscar proveedores
	var reBuscarCmp = Ext.data.Record.create([
	          {name: 'numcom'},
			  {name: 'fecrep'},
			  {name: 'perfiscal'},
			  {name: 'codsujret'},
			  {name: 'nomsujret'},
			  {name: 'dirsujret'},
			  {name: 'rif'},
			  {name: 'codret'},
			  {name: 'estcmpret'},
	]);
	                                        	
	var dsBuscarCmp =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscarCmp)
	});
	                                						
	var cmBuscarCmp = new Ext.grid.ColumnModel([ 
	           {header: "<H1 align='center'>C&#243;digo</H1>", width: 40, sortable: true, dataIndex: 'numcom'},
	           {header: "<H1 align='center'>Fecha</H1>", width: 40, sortable: true, dataIndex: 'fecrep'},
	           {header: "<H1 align='center'>Nombre</H1>", width: 80, sortable: true, dataIndex: 'nomsujret'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar proveedores

	 gridBuscarComprobante = new Ext.grid.GridPanel({
	 		width:610,
	 		height:180,
			frame:true,
			style: 'position:absolute;left:15px;top:280px',
			autoScroll:true,
			border:true,
			ds: dsBuscarCmp,
    		cm: cmBuscarCmp,
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
	 
	 gridBuscarComprobante.on({
		 'rowdblclick': {
		 	fn: function(grid, numFila, evento){
		 		var registro = gridBuscarComprobante.getStore().getAt(numFila);
		 		if(registro!=undefined)
				{
					limpiarFormulario(frmModificarCmpRetencion);
					gridDetalleComprobante.store.removeAll();
					Actualizar = null;
					var valor = "";
					if(Ext.getCmp('tipo').getValue()==''){
						valor = "I";
					}
					else{
						valor = Ext.getCmp('tipo').getValue();
					}
					Ext.getCmp('tiporet').setValue(valor);
					Ext.getCmp('tiporet').disable();
					if(registro.get('estcmpret')==1){
						Ext.getCmp('estlabel').setValue('EMITIDO');
					}
					else{
						Ext.getCmp('estlabel').setValue('ANULADO');
					}
					var reDetalles = Ext.data.Record.create([
                            {name: 'numope'},
                            {name: 'numfac'},
                            {name: 'numcon'},
                            {name: 'fecfac'}, 
                            {name: 'totcmp_sin_iva'}, 
                            {name: 'totcmp_con_iva'},
                            {name: 'basimp'}, 
                            {name: 'porimp'}, 
                            {name: 'totimp'}, 
                            {name: 'iva_ret'},
                            {name: 'numdoc'}, 
                            {name: 'codret'}, 
                            {name: 'numsop'}, 
                            {name: 'numnd'}  
                    ]);
					setDataFrom(frmModificarCmpRetencion,registro);
					if(Ext.getCmp('prov.bene').items.items[0].checked){
						Ext.getCmp('prov_bene').setValue('P');
					}
					else{
						Ext.getCmp('prov_bene').setValue('B');
					}
					Actualizar = true;
					obtenerMensaje('procesar','','Buscando Datos');
					var JSONObject = {
						'operacion' : 'buscar_detcmpret',
						'numcom'    : registro.get('numcom'),
						'codret'    : valor
					}			
					var ObjSon = JSON.stringify(JSONObject);
					var parametros = 'ObjSon='+ObjSon; 
					Ext.Ajax.request({
						url : rutac,
						params : parametros,
						method: 'POST',
						success: function ( resultado, request){
							Ext.Msg.hide();
						  	var resultado = resultado.responseText;
						  	var objDatos = eval('(' + resultado + ')');
					  		var datos = objDatos.raiz;
					  		if (objDatos != ""){
					  			gridDetalleComprobante.show();
					  			//frmSujetoRetencion.add(gridDetalleComprobante);
					  			frmSujetoRetencion.doLayout();
								for(var k=0; k<datos.length; k++){
									var detallesInt = new reDetalles({
										'numope' : datos[k].numope,
										'numfac' : datos[k].numfac,
										'numcon' : datos[k].numcon,
										'fecfac' : datos[k].fecfac,
										'totcmp_sin_iva' : datos[k].totcmp_sin_iva,
										'totcmp_con_iva' : datos[k].totcmp_con_iva,
										'basimp' : datos[k].basimp,
										'porimp' : datos[k].porimp,
										'totimp' : datos[k].totimp,
										'iva_ret': datos[k].iva_ret,
										'numdoc' : datos[k].numdoc,
										'codret' : datos[k].codret,
										'numsop' : datos[k].numsop,
										'numnd'  : datos[k].numnd
									});	
									gridDetalleComprobante.store.insert(0,detallesInt);
			  					}
					  		}
						},
						failure: function ( result, request){ 
										Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
								}//fin del success
					});//fin del ajax request
					gridBuscarComprobante.destroy();
					ventanaCatalogoComprobante.destroy();
				}
				else 
				{
					Ext.MessageBox.show({
						title:'Mensaje',
						msg:'Debe seleccionar al menos un registro a procesar',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					});
				}
	 		}
	 	}
	 });
	 
	 
	 
//----------------------------------------------------------------------------------------------------------------------------------
	//creando store para la tipo concepto
	var fecha = [
				['ENERO','01'],
				['FEBRERO','02'], 
				['MARZO','03'],
				['ABRIL','04'],
				['MAYO','05'],
				['JUNIO','06'],
				['JULIO','07'],
				['AGOSTO','08'],
				['SEPTIEMBRE','09'],
				['OCTUBRE','10'],
				['NOVIEMBRE','11'],
				['DICIEMBRE','12'],
				]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stfecha = new Ext.data.SimpleStore({
	//fin creando store para el combo tipo concepto
		fields : ['etiqueta','valor'],
		data : fecha
	});

	//creando objeto combo tipo concepto
	var cmbfecmes = new Ext.form.ComboBox({
		store : stfecha,
		fieldLabel : 'Per&#237;odo',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		value: new Date().format('m'),
		id : 'fecmes',
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------	
	//creando store para la tipo concepto
	var tipo = [
				['IVA','I'],
				['Municipal','M'], 
				['1x100','1'],
				]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var sttipo = new Ext.data.SimpleStore({
	//fin creando store para el combo tipo concepto
		fields : ['etiqueta','valor'],
		data : tipo
	});

	//creando objeto combo tipo concepto
	var cmbtiporet = new Ext.form.ComboBox({
		store : sttipo,
		fieldLabel : 'Tipo',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'tipo',		
		width : 150,
		readOnly : true,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario del catalogo de proveedores
	var frmBuscarProveedor = new Ext.FormPanel({
		width: 650,
		height: 510,
		style: 'position:absolute;left:7px;top:0px',
		frame: true,
		autoScroll:false,
		items: [{
				xtype:"fieldset", 
				title:'',
				style:'position:absolute;left:15px;top:5px',
				border:true,
				width:610,
				cls :'fondo',
				height:265,
				items:[{
						style:'position:absolute;left:15px;top:10px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:50,
								items: [cmbfecmes]
							}]
						},
						{				
						style:'position:absolute;left:220px;top:10px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:10,
								items: [{
										xtype:"textfield",
										labelSeparator:'',
										name:'año',
										id:'fecano',
										value: new Date().format('Y'),
										width:100,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										allowBlank:true,
										readOnly:true
									}]
							}]
						},
						{
						xtype:"fieldset", 
						title:'',
						style:'position:absolute;left:15px;top:45px',
						border:true,
						width:580,
						cls :'fondo',
						height:105,
						items:[{
								style:'position:absolute;left:90px;top:5px',
								layout:"column",
								border:false,
								items: [{
										layout:"form",
										border:false,
										labelWidth:100,
										items:[{
												xtype:"radiogroup",
												labelSeparator:'',
												columns: [150, 150],
												id:'prov.bene',
												binding:true,
												items: [{
														boxLabel: "Proveedor", 
														name: "rbstipopb", 
														inputValue: 'P',
														checked: true,
														listeners:{	
															'check': function (checkbox, checked) 
															{
																if(checked)
																{
																	Ext.getCmp('cat_prov').setValue('');
																	Ext.getCmp('cat_bene').setValue('');
																}
															}
															}
														},
														{
														boxLabel: "Beneficiario", 
														name: "rbstipopb", 
														inputValue: 'B',
														listeners:{	
															'check': function (checkbox, checked) 
															{
																if(checked)
																{
																	Ext.getCmp('cat_prov').setValue('');
																	Ext.getCmp('cat_bene').setValue('');
																}
															}
															}
														}]
												}]
										}]
								},
								{
								style:'position:absolute;left:15px;top:35px',
								layout:"column",
								border:false,
								items: [{
									layout:"form",
									border:false,
									labelWidth:50,
									items: [textCatprov]
									}]
								},
								{
								style:'position:absolute;left:225px;top:35px',
								layout:"column",
								border:false,
								items: [{
										layout:"form",
										border:false,
										items: [{
												xtype:"button",
												id:'btnBuscarProv',
												iconCls:'menubuscar',
												handler:function(boton)
												{
													if(Ext.getCmp('prov.bene').items.items[0].checked)
													{
														CatalogoProveedoresCmp(boton.id);
													}
													else if(Ext.getCmp('prov.bene').items.items[1].checked)	
													{
														CatalogoBeneficiariosCmp(boton.id);
													}
													else if(Ext.getCmp('prov.bene').items.items[2].checked)	
													{
														Ext.Msg.show({
															title:'Mensaje',
															msg:'Debe seleccionar un Proveedor / Beneficiario',
															buttons: Ext.Msg.OK,
															icon: Ext.MessageBox.INFO
														});
													}
													else if((Ext.getCmp('prov.bene').items.items[0] != 'P') && (Ext.getCmp('prov.bene').items.items[1] != 'B'))
													{
														Ext.Msg.show({
															title:'Mensaje',
															msg:'Debe seleccionar un Proveedor / Beneficiario',
															buttons: Ext.Msg.OK,
															icon: Ext.MessageBox.INFO
														});
													}
												}
											}]
										}]
								},
								{
								style:'position:absolute;left:300px;top:35px',
								layout:"column",
								border:false,
								items: [{
										layout:"form",
										border:false,
										labelWidth:50,
										items: [textCatbene]
									}]
								},
								{
								style:'position:absolute;left:510px;top:35px',
								layout:"column",
								border:false,
								items: [{
										layout:"form",
										border:false,
										items: [{
												xtype:"button",
												id:'btnBuscarBene',
												iconCls:'menubuscar',
												handler:function(boton)
												{
													if(Ext.getCmp('prov.bene').items.items[0].checked)
													{
														CatalogoProveedoresCmp(boton.id);
													}
													else if(Ext.getCmp('prov.bene').items.items[1].checked)	
													{
														CatalogoBeneficiariosCmp(boton.id);
													}
													else if(Ext.getCmp('prov.bene').items.items[2].checked)	
													{
														Ext.Msg.show({
															title:'Mensaje',
															msg:'Debe seleccionar un Proveedor / Beneficiario',
															buttons: Ext.Msg.OK,
															icon: Ext.MessageBox.INFO
														});
													}
													else if((Ext.getCmp('prov.bene').items.items[0] != 'P') && (Ext.getCmp('prov.bene').items.items[1] != 'B'))
													{
													Ext.Msg.show({
														title:'Mensaje',
														msg:'Debe seleccionar un Proveedor / Beneficiario',
														buttons: Ext.Msg.OK,
														icon: Ext.MessageBox.INFO
													});
													}
												}
										}]
									}]
								},
								{
								style:'position:absolute;left:15px;top:65px',
								layout:"column",
								border:false,
								items: [{
										layout:"form",
										border:false,
										labelWidth:50,
										items: [textSolicitud]
								}]
								},
								{
								style:'position:absolute;left:225px;top:65px',
								layout:"column",
								border:false,
								items: [{
										layout:"form",
										border:false,
										items: [{
										xtype:"button",
										id:'btnBuscarSoli',
										iconCls:'menubuscar',
										handler:function()
										{
											CatalogoSolicitud();
										}
										}]
								}]
								},
								{
								style:'position:absolute;left:300px;top:65px',
								layout:"column",
								border:false,
								items: [{
										layout:"form",
										border:false,
										labelWidth:50,
										items: [cmbtiporet]
									}]
								}]
						},
						{
						xtype:"fieldset", 
						title:'',
						style:'position:absolute;left:15px;top:165px',
						border:true,
						width:580,
						height:60,
						items:[{
								style:'position:absolute;left:245px;top:10px',
								layout:"column",
								border:false,
								items: [{
										xtype:'label',
										style:'font-weight:bold;border:none;align:center;',
										text:'Rango de Fecha',
										id:'lblcp',
										width:150		
									}]
								},
								{
								style:'position:absolute;left:30px;top:30px',
								layout:"column",
								border:false,
								items: [{
										layout:"form",
										border:false,
										labelWidth:50,
										items: [{
												xtype:"datefield",
												labelSeparator:'',
												fieldLabel:'Desde',
												name:'fechadesde',
												id:'fecdes',
												value: new Date().format('Y-m-01'),
												width:150,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'1900-01-01',
												allowBlank:true,
												autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
											}]
									}]
								},
								{
								style:'position:absolute;left:340px;top:30px',
								layout:"column",
								border:false,
								items: [{
										layout:"form",
										border:false,
										labelWidth:50,
										items: [{
												xtype:"datefield",
												labelSeparator:'',
												fieldLabel:'Hasta',
												name:'fechahasta',
												id:'fechas',
												value: new Date().format('Y-m-d'),
												width:150,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'1900-01-01',
												allowBlank:true,
												autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
											}]
										}]
								}]
						},
						{
						style: 'position:absolute;left:500px;top:235px',
						layout:"column",
						defaults: {border: false},
						border:false,
						items:[{
								layout:"form",
								border:false,
								items:[{					
										xtype: 'button',
										labelSeparator :'',
										fieldLabel: '',
										id: 'btnBuscarCmp',
										text: 'Buscar',
										width: 300,
										height: 300,
										binding:true,
										hiddenvalue:'',
										defaultvalue:'',
										iconCls: 'menubuscar',
										handler: function(){
											fecmes2 = Ext.getCmp('fecmes').getValue();
											fecano2 = Ext.getCmp('fecano').getValue();
											var prov_bene2 = "";
											var cat_prov2 = "";
											var cat_bene2 = "";
											var numsol = "";
											var valor ="";
							
											if(Ext.getCmp('prov.bene').items.items[0].checked)
											{
												prov_bene2 = Ext.getCmp('prov.bene').items.items[0].inputValue;
											}
											if (Ext.getCmp('prov.bene').items.items[1].checked)
											{
												prov_bene2 = Ext.getCmp('prov.bene').items.items[1].inputValue;
											}
											if((Ext.getCmp('cat_prov').getValue() != '') && (Ext.getCmp('cat_bene').getValue() != '')) 
											{
												cat_prov2 = Ext.getCmp('cat_prov').getValue();
												cat_bene2 = Ext.getCmp('cat_bene').getValue();
											}
											if(Ext.getCmp('cat_soli').getValue()!=''){
												numsol = Ext.getCmp('cat_soli').getValue();
											}
											
											if(Ext.getCmp('tipo').getValue()==''){
												valor = "I";
											}
											else{
												valor = Ext.getCmp('tipo').getValue();
											}
											
											obtenerMensaje('procesar','','Buscando Datos');
											
											var JSONObject = {
													'operacion' : 'buscar_comprobante',
													'fecmes'	: fecmes2,				
													'fecano' 	: fecano2,
													'prov_bene' : prov_bene2,
													'cat_prov' 	: cat_prov2,
													'cat_bene'	: cat_bene2,
													'numcom'	: numsol,
													'fecdes'    : Ext.getCmp('fecdes').getValue(),
													'fechas'    : Ext.getCmp('fechas').getValue(),
													'tipo'      : valor,
											}
															
											var ObjSon = JSON.stringify(JSONObject);
											var parametros = 'ObjSon='+ObjSon; 
											Ext.Ajax.request({
												url : '../../controlador/scb/sigesp_ctr_scb_modcmpret.php',
												params : parametros,
												method: 'POST',
												success: function ( resultado, request)
												{
													Ext.Msg.hide();
													var datos = resultado.responseText;
													var objetoPro = eval('(' + datos + ')');
													if(objetoPro!=''){
							   							if(objetoPro!='0'){
							   								if(objetoPro.raiz == null || objetoPro.raiz ==''){
							   									Ext.MessageBox.show({
												 					title:'Advertencia',
												 					msg:'No existen datos para mostrar',
												 					buttons: Ext.Msg.OK,
												 					icon: Ext.MessageBox.WARNING
												 				});
															}
															else{
																gridBuscarComprobante.store.loadData(objetoPro);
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
									}]
								}]
						}]
				},
				{
				layout:"column",
				defaults:{border: false},
				style:'position:absolute;left:460px;top:460px', 
				border:false,
				items:[{
						buttons: [{
								text:'Aceptar',  
								handler: function(){
									var registro = gridBuscarComprobante.getSelectionModel().getSelected();
									if(registro!=undefined)
									{
										limpiarFormulario(frmModificarCmpRetencion);
										gridDetalleComprobante.store.removeAll();
										Actualizar = null;
										var valor = "";
										var descripcion = "";
										if(Ext.getCmp('tipo').getValue()==''){
											valor = "I";
											Ext.getCmp('labeltipo').setValue("IVA");
										}
										else{
											valor = Ext.getCmp('tipo').getValue();
											if(valor=="I"){
												Ext.getCmp('labeltipo').setValue("IVA");
											}
											else if(valor=="M"){
												Ext.getCmp('labeltipo').setValue("Munipal");
											}
											else{
												Ext.getCmp('labeltipo').setValue("1x1000");
											}
										}
										Ext.getCmp('tiporet').setValue(valor);
										if(registro.get('estcmpret')==1){
											Ext.getCmp('estlabel').setValue('EMITIDO');
										}
										else{
											Ext.getCmp('estlabel').setValue('ANULADO');
										}
										var reDetalles = Ext.data.Record.create([
			                                {name: 'numope'},
			                                {name: 'numfac'},
			                                {name: 'numcon'},
			                                {name: 'fecfac'}, 
			                                {name: 'totcmp_sin_iva'}, 
			                                {name: 'totcmp_con_iva'},
			                                {name: 'basimp'}, 
			                                {name: 'porimp'}, 
			                                {name: 'totimp'}, 
			                                {name: 'iva_ret'},
			                                {name: 'numdoc'}, 
			                                {name: 'codret'}, 
			                                {name: 'numsop'}, 
			                                {name: 'numnd'}  
			                             ]);
										setDataFrom(frmModificarCmpRetencion,registro);
										if(Ext.getCmp('prov.bene').items.items[0].checked){
											Ext.getCmp('prov_bene').setValue('P');
										}
										else{
											Ext.getCmp('prov_bene').setValue('B');
										}
										Actualizar = true;
										obtenerMensaje('procesar','','Buscando Datos');
										var JSONObject = {
											'operacion' : 'buscar_detcmpret',
											'numcom'    : registro.get('numcom'),
											'codret'    : valor
										}			
										var ObjSon = JSON.stringify(JSONObject);
										var parametros = 'ObjSon='+ObjSon; 
										Ext.Ajax.request({
											url : rutac,
											params : parametros,
											method: 'POST',
											success: function ( resultado, request){
												Ext.Msg.hide();
										  		var resultado = resultado.responseText;
										  		var objDatos = eval('(' + resultado + ')');
										  		var datos = objDatos.raiz;
										  		if (objDatos != ""){
										  			gridDetalleComprobante.show();
										  			//frmSujetoRetencion.add(gridDetalleComprobante);
										  			frmSujetoRetencion.doLayout();
										  			for(var k=0; k<datos.length; k++){
											  			var detallesInt = new reDetalles({
														'numope' : datos[k].numope,
														'numfac' : datos[k].numfac,
														'numcon' : datos[k].numcon,
														'fecfac' : datos[k].fecfac,
														'totcmp_sin_iva' : datos[k].totcmp_sin_iva,
														'totcmp_con_iva' : datos[k].totcmp_con_iva,
														'basimp' : datos[k].basimp,
														'porimp' : datos[k].porimp,
														'totimp' : datos[k].totimp,
														'iva_ret': datos[k].iva_ret,
														'numdoc' : datos[k].numdoc,
														'codret' : datos[k].codret,
														'numsop' : datos[k].numsop,
														'numnd'  : datos[k].numnd
											  			});	
											  			gridDetalleComprobante.store.insert(0,detallesInt);
										  			}
										  		}
											},
											failure: function ( result, request){ 
												Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
											}//fin del success
										});//fin del ajax request
										gridBuscarComprobante.destroy();
										ventanaCatalogoComprobante.destroy();
									}
									else 
									{
										Ext.MessageBox.show({
											title:'Mensaje',
											msg:'Debe seleccionar al menos un registro a procesar',
											buttons: Ext.Msg.OK,
											icon: Ext.MessageBox.INFO
										});
									}}
								},												
								{
									text:'Salir',
									handler:function(){
										ventanaCatalogoComprobante.close();
									}
								}]
						}]
				},gridBuscarComprobante]  
	  	});
//----------------------------------------------------------------------------------------------------------------------------------	
	
	var ventanaCatalogoComprobante = new Ext.Window({
    		title: "<H1 align='center'>Cat&#225;logo de Comprobantes de Retenci&#243;n</H1>",
            width:664,
            height:530,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmBuscarProveedor]
	
	});
	
	ventanaCatalogoComprobante.show();
}
//FIN DEL FORMULARIO CATALOGO PROVEEDORES//
//----------------------------------------------------------------------------------------------------------------------------------
function irNuevo(){
}

function irCancelar(){
	limpiarFormulario(frmModificarCmpRetencion);
	gridDetalleComprobante.store.removeAll();
	Actualizar = null;
}

function irBuscar()
{
	CatalogoComprobante();
}

function irGuardar(){
	var cadjson = '';
	if(Actualizar == null) {
		Ext.MessageBox.alert('Mensaje', 'Debe seleccinar el registro a Editar..!');
	} 
    else{ 
    	cadjson = "{'operacion':'generar_comprobante','origen':'EDITAR','tipo':'"+Ext.getCmp('tiporet').getValue()+"',"+getJsonFormulario(frmModificarCmpRetencion);
    }
    var numDetalle = 0;
    cadjson += ",'detallesCmp':[";		    
    stDetalle = gridDetalleComprobante.getStore();
    stDetalle.each(function (reDet){
    	if(numDetalle==0){
			cadjson +="{'numope':'"+reDet.get('numope')+"','fecfac':'"+reDet.get('fecfac')+"', " +
					  "'numfac':'"+reDet.get('numfac')+"','numcon':'"+reDet.get('numcon')+"', " +
					  "'totcmp_sin_iva':'"+reDet.get('totcmp_sin_iva')+"','totcmp_con_iva':'"+reDet.get('totcmp_con_iva')+"'," +
					  "'basimp':'"+reDet.get('basimp')+"','porimp':'"+reDet.get('porimp')+"'," +
					  "'totimp':'"+reDet.get('totimp')+"','iva_ret':'"+reDet.get('iva_ret')+"'," +
					  "'numsop':'"+reDet.get('numsop')+"','numdoc':'"+reDet.get('numfac')+"'}";
		}
        else{
			cadjson +=",{'numope':'"+reDet.get('numope')+"','fecfac':'"+reDet.get('fecfac')+"', " +
					  "'numfac':'"+reDet.get('numfac')+"','numcon':'"+reDet.get('numcon')+"', " +
					  "'totcmp_sin_iva':'"+reDet.get('totcmp_sin_iva')+"','totcmp_con_iva':'"+reDet.get('totcmp_con_iva')+"'," +
					  "'basimp':'"+reDet.get('basimp')+"','porimp':'"+reDet.get('porimp')+"'," +
					  "'totimp':'"+reDet.get('totimp')+"','iva_ret':'"+reDet.get('iva_ret')+"'," +
					  "'numsop':'"+reDet.get('numsop')+"','numdoc':'"+reDet.get('numfac')+"'}";
        }
    	numDetalle++;
    })
    cadjson += "]}";
	try {
		var objjson = Ext.util.JSON.decode(cadjson);
		if (typeof(objjson) == 'object') {
			var parametros = 'ObjSon=' + cadjson;
			Ext.Ajax.request({ 
				url : '../../controlador/scb/sigesp_ctr_scb_cmp_retencion.php',
				params : parametros,
				method: 'POST',
				success: function ( result, request){
					datos = result.responseText;
					Ext.Msg.hide();
					var datajson = eval('(' + datos + ')');
					if (datajson.raiz.valido==true)
					{	
						Ext.MessageBox.alert('Mensaje', datajson.raiz.mensaje);
						irCancelar();
					}
					else
					{
						Ext.MessageBox.alert('Error', datajson.raiz.mensaje);
					}							
				},
				failure: function (result,request) 
				{ 
					Ext.Msg.hide();
					Ext.MessageBox.alert('Error', 'Error al procesar la Información'); 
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
			var cadjson = "{'operacion':'eliminar',"+getJsonFormulario(frmModificarCmpRetencion);
			var numDetalle = 0;
			cadjson += ",'detallesCmp':[";		    
			stDetalle = gridDetalleComprobante.getStore();
			stDetalle.each(function (reDet){
				if(numDetalle==0){
					 cadjson +="{'numope':'"+reDet.get('numope')+"','fecfac':'"+reDet.get('fecfac')+"', " +
					 "'numfac':'"+reDet.get('numfac')+"','numcon':'"+reDet.get('numcon')+"', " +
					 "'totcmp_sin_iva':'"+reDet.get('totcmp_sin_iva')+"','totcmp_con_iva':'"+reDet.get('totcmp_con_iva')+"'," +
					 "'basimp':'"+reDet.get('basimp')+"','porimp':'"+reDet.get('porimp')+"'," +
					 "'totimp':'"+reDet.get('totimp')+"','iva_ret':'"+reDet.get('iva_ret')+"'," +
					 "'numsop':'"+reDet.get('numsop')+"','numdoc':'"+reDet.get('numfac')+"'}";
				}
				else{
					 cadjson +=",{'numope':'"+reDet.get('numope')+"','fecfac':'"+reDet.get('fecfac')+"', " +
					 "'numfac':'"+reDet.get('numfac')+"','numcon':'"+reDet.get('numcon')+"', " +
					 "'totcmp_sin_iva':'"+reDet.get('totcmp_sin_iva')+"','totcmp_con_iva':'"+reDet.get('totcmp_con_iva')+"'," +
					 "'basimp':'"+reDet.get('basimp')+"','porimp':'"+reDet.get('porimp')+"'," +
					 "'totimp':'"+reDet.get('totimp')+"','iva_ret':'"+reDet.get('iva_ret')+"'," +
					 "'numsop':'"+reDet.get('numsop')+"','numdoc':'"+reDet.get('numfac')+"'}";
				}
				numDetalle++;
			})
			cadjson += "]}";
			try {
				var objjson = Ext.util.JSON.decode(cadjson);
				if (typeof(objjson) == 'object') {
					var parametros = 'ObjSon=' + cadjson;
					Ext.Ajax.request({
						url : rutac,
						params : parametros,
						method: 'POST',
						success: function ( result, request){
							datos = result.responseText;
							Ext.Msg.hide();
							var datajson = eval('(' + datos + ')');
							if (datajson.raiz.valido==true)
							{	
								Ext.MessageBox.alert('Mensaje', datajson.raiz.mensaje);
								irCancelar();
							}
							else
							{
								Ext.MessageBox.alert('Error', datajson.raiz.mensaje);
							}							
						},
						failure: function (result,request) 
						{ 
							Ext.Msg.hide();
							Ext.MessageBox.alert('Error', 'Error al procesar la Información'); 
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
	if(Ext.getCmp('numcom').getValue()!=''){
		if(Ext.getCmp('tiporet').getValue()=="I"){
			pagina="../../cxp/reportes/sigesp_cxp_rpp_retencionesiva.php?comprobantes="+Ext.getCmp('numcom').getValue()+"&tiporeporte="+"0";
			window.open(pagina,"reporte","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,resizable=yes,location=no,left=0,top=0");
		}
		else if(Ext.getCmp('tiporet').getValue()=="M"){
			pagina="../../cxp/reportes/sigesp_cxp_rpp_retencionesmunicipales.php?comprobantes="+Ext.getCmp('numcom').getValue()+"&mes="+Ext.getCmp('fecha').getValue()+"&anio="+Ext.getCmp('agno').getValue()+"&tiporeporte="+"0";
			window.open(pagina,"reporte","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,resizable=yes,location=no,left=0,top=0");
		}
		else if(Ext.getCmp('tiporet').getValue()=="1"){
			pagina="../../cxp/reportes/sigesp_cxp_rpp_retencionesunoxmil.php?comprobantes="+Ext.getCmp('numcom').getValue()+"&mes="+Ext.getCmp('fecha').getValue()+"&anio="+Ext.getCmp('agno').getValue()+"&tiporeporte="+"0";
			window.open(pagina,"reporte","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,resizable=yes,location=no,left=0,top=0");
		}
	}
	else{ // no esta validando porque tiene un formato por defecto
		Ext.Msg.show({
			title:'Debe existir un Documento para Imprimir',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.ERROR
		});
	}
}




