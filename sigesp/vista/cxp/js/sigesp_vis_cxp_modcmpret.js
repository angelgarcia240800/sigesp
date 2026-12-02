var formulario = null //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//Datos del combo mes
	var mess = [ [ 'Enero', 'Ene' ], 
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
	
	var stmess = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : mess
	});

	//fin creando store para el combo mes

	//Datos del combo tipo
	var tipo = [ [ 'IVA', 'iva' ], 
	            [ 'Municipal', 'mun'],
	            [ '1x1000', '1'],
	            [ 'Aporte Social', 'apt'],
				];
	
	var sttipo = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : tipo
	});

	//fin creando store para el combo tipo
	
	//-----------------------------------------------------------------------------------------------	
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
		items: [{
			xtype:"fieldset", 
    		title:'Comprobante Retencion',
    		style: 'position:absolute;left:90px;top:5px',
    		border:true,
    		width: 500,
    		cls : 'fondo',
    		height: 138,
    		items: [{

    				xtype: 'combo',
					fieldLabel: 'Periodo',
					labelSeparator :'',
					id: 'periodomes',
					store : stmess,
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
					id: 'numcom',
					fieldLabel: 'Comprobante',
					inputValue:1,
					width:214,
					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}	
			
    		},{
    				xtype: 'combo',
					fieldLabel: 'Tipo',
					labelSeparator :'',
					id: 'tipo',
					store : sttipo,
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
    				xtype: 'label',
					labelSeparator :'',
					id: 'status',
					text: 'Estatus',
					inputValue:1,
					width:97,
					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}	
			},{
				
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:175px;top:10px',
				border:false,
				items:[{
					layout:"form",
					border:false,
					labelWidth:50, //130
					items:[	
					{xtype: 'textfield',
					labelSeparator :'',
					id: 'tiposs',
					inputValue:1,
					width:97,
					}
						]
				}]

			},{
				
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:118px;top:88px',
				border:false,
				items:[{
					layout:"form",
					border:false,
					labelWidth:50, //130
					items:[	
					{xtype:'label',
                    text:'EMITIDO',
                    id:'estcmpret',
                    style: {color:'#002EB8'}     
					}
						]
				}]

				}




			]

		},{  // fromDatos, fromDatOrdCom, 
			xtype:"fieldset", 
    		title:'Sujeto Retencion',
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
					items:[{
					xtype: 'textfield',
					labelSeparator :'',
					id: 'codsujret',
					fieldLabel: 'Codigo',
					inputValue:1,
					width:97,
					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
					
				},{
					xtype: 'textfield',
					fieldLabel: 'Nombre',
					labelSeparator :'',
					id: 'nomsujret',
					disabled:true,
					binding:true,
					hiddenvalue:'',
					defaultvalue:'Ninguno',
					allowBlank:true,
					width: 400
					},{
					xtype: 'textfield',
					fieldLabel: 'Direccion',
					labelSeparator :'',
					id: 'dirsujret',
					disabled:true,
					binding:true,
					hiddenvalue:'',
					defaultvalue:'Ninguno',
					allowBlank:true,
					width: 400
					}]
				}]
			},{
				
				layout:"column",
				defaults: {border: false},
				style: 'position:absolute;left:318px;top:10px',
				border:false,
				items:[{
					layout:"form",
					border:false,
					labelWidth:50, //130
					items:[	
					{xtype: 'textfield',
					fieldLabel: 'Rif',
					labelSeparator :'',
					id: 'rif',
					inputValue:1,
					width:97,
					}
						]
				}]

				}
		 ]
    	
    	}]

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