var formulario = null //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//Datos del combo mes
	var mes = [ [ 'Enero', 'Ene' ], 
	            [ 'Febrero', 'Feb'],
	            [ 'Marzo', 'Mar'],
	            [ 'Abril', 'Abr'],
	            [ 'Mayo', 'May'],
	            [ 'Junio', 'Jun'],
	            [ 'Julio', 'Jul'],
	            [ 'Agosto', 'Agos'],
	            [ 'Septiembre', 'Sep'],
	            [ 'Octubre', 'Oct'],
	            [ 'Noviembre', 'Nov'],
	            [ 'Diciembre', 'Dic'], ];
	
	var stmes = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : mes
	});


	
	//-----------------------------------------------------------------------------------------------
	
	//componente catalogo de proveedores
	var reCatProveedor = Ext.data.Record.create([
	    {name: 'cod_pro'}, //campo obligatorio                             
	    {name: 'nompro'},  //campo obligatorio
	    {name: 'dirpro'},  //campo obligatorio
	    {name: 'rifpro'},   //campo obligatorio
	    {name: 'sc_cuenta'}//campo obligatorio
	]);

	var comcampocatproveedor = new com.sigesp.vista.comCatalogoProveedor({
		idComponente:'cxpprouno',
		reCatalogo: reCatProveedor,
		rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_comcatproveedor.php',
		parametros: "ObjSon={'operacion': 'buscarProveedores'",
		soloCatalogo: true,
		arrSetCampo:[{campo:'codigo',valor:'cod_pro'},
		             {campo:'nombre',valor:'nompro'}],
		numFiltroNoVacio: 1
	});

	//componente catalogo de beneficiarios
	var reCatBeneficiario = Ext.data.Record.create([
	    {name: 'ced_bene'}, //campo obligatorio                             
	    {name: 'nombene'},  //campo obligatorio
	    {name: 'apebene'},  //campo obligatorio
	    {name: 'dirbene'},  //campo obligatorio
	    {name: 'rifben'},   //campo obligatorio
	    {name: 'sc_cuenta'}//campo obligatorio
	]);

	var comcampocatbeneficiario = new com.sigesp.vista.comCatalogoBeneficiario({
		idComponente:'cxpbenuno',
		reCatalogo: reCatBeneficiario,
		rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_comcatbeneficiario.php',
		parametros: "ObjSon={'operacion': 'buscarBeneficiarios'",
		soloCatalogo: true,
		arrSetCampo:[{campo:'codigo',valor:'ced_bene'},
		             {campo:'nombre',valor:'nombene'}],
		numFiltroNoVacio: 1
	});


	//-------------------------------------------------------------------------------------------------------------------------	

	
	 
	
	
	//creando store para el combo destino
	var destino = [
	               ['Proveedor','P'],
	               ['Beneficiario','B'],
	               ['Ninguno','']
	               ]; 

	var stdestino = new Ext.data.SimpleStore({
		fields : [ 'etiqueta', 'valor' ],
		data : destino
	});
	//fin creando store para el combo destino 

	//creando objeto combo destino
	var cmbdestino = new Ext.form.ComboBox({
		store : stdestino,
		fieldLabel : 'Destino',
		labelSeparator : '',
		editable : false,
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'tipo_destino',
		width:130,
		typeAhead: true,
		emptyText:'Seleccione',
		triggerAction:'all',
		forceselection:true,
		mode:'local',
		listeners: {
			'select': function(valor){
				if(valor.getValue()=="P") {
					comcampocatproveedor.mostrarVentana();
				}
				else if(valor.getValue()=="B"){
					comcampocatbeneficiario.mostrarVentana();
				}
				else{
					Ext.getCmp('cod_pro').setValue('----------');
				}
					
			}
		}
	});
	//-------------------------------------------------------------------------------------------------------------------------		 
	
	//creando formulario principal 
	var Xpos = ((screen.width/2)-(375)); 
	var Ypos = ((screen.height/2)-(650/2));
	formulario = new Ext.FormPanel({
		title: "<H1 align='center'>Comprobante Retencion</H1>",
		applyTo: 'formulario',
		width: 685,
		height: 390,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px', // 'position:absolute;margin-left:'+Xpos+'px;margin-top:45px;',
		frame: true,
		autoScroll:false,
		items: [{  // fromDatos, fromDatOrdCom, 
			xtype:"fieldset", 
    		title:'Tipo de Retencion',
    		style: 'position:absolute;left:90px;top:5px',
    		border:true,
    		width: 225,
    		cls : 'fondo',
    		height: 138,
    		items:[{
    				layout: "form",
    				border: false,
    				labelWidth: 150,
    				items: [
					{
                    xtype: 'radio',
                    id: 'rb1',
                    name: 'rbGroup',
                    fieldLabel: 'IVA',
                    labelSeparator :'',
                    x: 10,
                    y: 200,
                    checked: true,
                    hideLabel: false,
                }, {
                    xtype: 'radio',
                    id: 'rb2',
                    name: 'rbGroup',
                    fieldLabel: 'Impuesto Municipal',
                    labelSeparator :'',
                    checked: false,
                    hideLabel: false,
                }, {
                    xtype: 'radio',
                    id: 'rb3',
                    name: 'rbGroup',
                    fieldLabel: 'Aporte Social',
                    labelSeparator :'',
                    checked: false,
                    hideLabel: false,
                }, {
                    xtype: 'radio',
                     id: 'rb4',
                     name: 'rbGroup',
                     fieldLabel: '1 x 1000',
                     labelSeparator :'',
                     checked: false,
                     hideLabel: false,
                 }, {
                    xtype: 'radio',
                     id: 'rb4',
                     name: 'rbGroup',
                     fieldLabel: 'ISLR',
                     labelSeparator :'',
                     checked: false,
                     hideLabel: false,
                 }
    				]			
    			}]
    	
    	},{  // fromDatos, fromDatOrdCom, 
			xtype:"fieldset", 
    		title:'Periodo',
    		style: 'position:absolute;left:340px;top:5px',
    		border:true,
    		width: 250,
    		cls : 'fondo',
    		height: 138,
    		items:[{
					xtype: 'combo',
					fieldLabel: 'Mes',
					labelSeparator :'',
					id: 'mes',
					store : stmes,
					editable : false,
					displayField : 'col',
					valueField : 'tipo',
					typeAhead : true,
					triggerAction : 'all',
					mode : 'local',
					emptyText:'Seleccione',
					listWidth:150,
					width:97
    			},{
					xtype: 'textfield',
					labelSeparator :'',
					fieldLabel: 'Año',
					id: 'anno',
					inputValue:1,
					width:97,
					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
				}      			
    			]
    	
    	},{  // fromDatos, fromDatOrdCom, 
			xtype:"fieldset", 
    		title:'Proveedor/Beneficiario',
    		style: 'position:absolute;left:90px;top:150px',
    		border:true,
    		width: 500,
    		cls : 'fondo',
    		height: 138,
    		items:[  

				{
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:15px;top:10px',
				border:false,
				items:[{
					layout:"form",
					border:false,
					labelWidth:50, //130
					items:[cmbdestino]
				},{
					layout: "form",
					border: false,
					labelWidth: 5,
					items: [{
						xtype: 'textfield',
						fieldLabel: '',
						labelSeparator :'',
						id: 'codigo',
						disabled:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'----------',
						allowBlank:true,
						width: 110
					}]
				},{
					layout: "form",
					border: false,
					labelWidth: 5,
					items: [{
						xtype: 'textfield',
						fieldLabel: '',
						labelSeparator :'',
						id: 'nombre',
						disabled:true,
						binding:true,
						hiddenvalue:'',
						defaultvalue:'Ninguno',
						allowBlank:true,
						width: 250
					}]
				}]
			},{
    			layout:"column",
    			defaults: {border: false},
    			style: 'position:absolute;left:15px;top:70px',
    			border:false,
    			items:[{
    				layout:"form",
    				border:false,
    				labelWidth:150,
    				items:[{
    					xtype:"datefield",
    					labelSeparator :'',
    					fieldLabel:"Seleccione fecha desde",
    					name:"fecregdocdes",
    					id: 'fecregdocdes',
    					allowBlank:true,
    					changeCheck: function(){
    						var textvalor = this.getValue();
    						dsVentana.filter('fecope',textvalor,true);
    						if(String(textvalor) !== String(this.startValue)){
    							this.fireEvent('change', this, textvalor, this.startValue);
    						} 
    					}, 
    					initEvents: function(){
    						AgregarKeyPress(this);
    					},
    					value: new Date().format('01/m/Y'),
    					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
    				}]
    			}]
    		},{
    			layout:"column",
    			defaults: {border: false},
    			style: 'position:absolute;left:280px;top:70px',
    			border:false,
    			items:[{
    				layout:"form",
    				border:false,
    				labelWidth:40,
    				items:[{
    					xtype:"datefield",
    					labelSeparator :'',
    					fieldLabel:"Hasta",
    					name:"fecregdochas",
    					id: 'fecregdochas',
    					allowBlank:true,
    					changeCheck: function(){
    						var textvalor = this.getValue();
    						dsVentana.filter('fecregdoc',textvalor,true);
    						if(String(textvalor) !== String(this.startValue)){
    							this.fireEvent('change', this, textvalor, this.startValue);
    						} 
    					}, 
    					initEvents: function(){
    						AgregarKeyPress(this);
    					},
    					value: obtenerFechaActual(),
    					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
    				}]
    			}]
    		}
		 ]
    	
    	}
    	]

	});
	//fin creando formulario principal con parametros de busqueda y grid de modificaciones

	//-------------------------------------------------------------------------------------------------------------------------		 

  });

	function irCancelar(){
		limpiarFormulario(formulario);
		grid.store.removeAll();
	}

	function irNuevo(){

	}
	function irGuardar(){
		
	}
	function irBuscar(){
		
	}
	function irEliminar(){
		
	}
	function irAnular(){
		
	}
	function irProcesar(){
		
	}
	function irImprimir(){
		
	}
	function irDescargar(){
		
	}

	function MostrarEstatus(valor){
		if(valor=='0'){
			return 'Reversar de Anulación';
		}
		else {
			return 'Anulación';
		}
	}






