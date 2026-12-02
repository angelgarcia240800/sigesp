/**
 * 
 */
var formularioSolicitud = null //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;
var grid = null;
var Actualizar = null;
var acum = 0;
var txtTotal = null;

Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//Datos del combo operacion
	var operacion = [ [ 'Aprobación', '1' ], 
	                  [ 'Reverso de Aprobación', '0' ] ];
	
	var stoperacion = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : operacion
	});
	
	//--------------------------------------------------------------------------------
    
    //Boton agregar recepcion
	botAgregarRd = new Ext.Button({
		id: 'botagrerd',
		style:'position:absolute;left:10px;top:410px',
	    text: "<H1 align='center'>Agregar Detalle Recepciones</H1>",
		listeners:{
			'click' : function(){
				if(Ext.getCmp('cod_pro').getValue()==''){
					alert('Debe seleccionar el Proveedor/Beneficiario..!!');
				}
				else{
					var repcajchi = "0";
					if(Ext.getCmp('repcajchi').checked){ //Estatus Enulada
						repcajchi = "1";
					}
					CatalogoRecepcion(acum,Ext.getCmp('tipproben').getValue(),Ext.getCmp('cod_pro').getValue(),Ext.getCmp('nompro').getValue(),'SolicitudPago',
							            Ext.getCmp('numordpagmin').getValue(),Ext.getCmp('codtipfon').getValue(),repcajchi);
					acum++;
				}
			}
		}
	});
	
	//--------------------------------------------------------------------------------
    
    //caja de texto total
	txtTotal = new Ext.form.TextField({
		style:'position:absolute;left:700px;top:570px',
		labelSeparator :'',
		fieldLabel: 'Total',
		styleText: 'align:right',
		id: 'monsol',
		width: 150,
		disabled : true,
		binding:true,
		hiddenvalue:'',
		defaultvalue:'0',
		formatonumerico:true,
		autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
		allowBlank:true
	});
	
	//-------------------------------------------------------------------------------------------------------------------------
	
	//Creando el campo de orden de pago Ministerio
	var reOrdPagMin = Ext.data.Record.create([
		  {name: 'numordpagmin'},
		  {name: 'codban'},
		  {name: 'ctaban'},
		  {name: 'nomban'},
		  {name: 'dencta'},
		  {name: 'porrepfon'},
		  {name: 'fecmov'},
		  {name: 'codtipcta'},
		  {name: 'nomtipcta'},
		  {name: 'sc_cuenta'},
		  {name: 'monto'},
		  {name: 'codtipfon'},
		  {name: 'dentipfon'},
		  {name: 'consumido'},
		  {name: 'disponible'}
	]);
	                                    	
	var dsOrdPagMin =  new Ext.data.Store({
		 reader: new Ext.data.JsonReader({
		 root: 'raiz',             
		 id: "id"},reOrdPagMin)
	});
	                                    						
	var colmodelcatOrdPagMin = new Ext.grid.ColumnModel([
		 {header: "<H1 align='center'>Nro. Orden Pago</H1>", width: 70, sortable: true,   dataIndex: 'numordpagmin'},
		 {header: "<H1 align='center'>Banco</H1>", width: 70, sortable: true, dataIndex: 'nomban'},
		 {header: "<H1 align='center'>Cuenta</H1>", width: 70, sortable: true,   dataIndex: 'ctaban'},
		 {header: "<H1 align='center'>Monto</H1>", width: 40, sortable: true, dataIndex: 'monto'},
		 {header: "<H1 align='center'>% Reposición</H1>", width: 50, sortable: true, dataIndex: 'porrepfon'},
		 {header: "<H1 align='center'>% Consumido</H1>", width: 50, sortable: true, dataIndex: 'consumido'},
		 {header: "<H1 align='center'>Disponible</H1>", width: 50, sortable: true, dataIndex: 'disponible'}
	]);
		
	//componente campocatalogo para el campo orden de pago Ministerio
	comcampocatOrdPagMin = new com.sigesp.vista.comCampoCatalogo({
			titvencat: "<H1 align='center'>Catálogo de Orden de Pago Ministerio</H1>",
			anchoformbus: 800,
			altoformbus:100,
			anchogrid: 800,
			altogrid: 350,
			anchoven: 820,
			altoven: 420,
			anchofieldset: 850,
			datosgridcat: dsOrdPagMin,
			colmodelocat: colmodelcatOrdPagMin, 
			rutacontrolador:'../../controlador/cxp/sigesp_ctr_cxp_recepcioncontable.php',
			parametros: "ObjSon={'operacion': 'buscarOrdPagMin'",
			arrfiltro:[{etiqueta:'Nro. Orden de Pago Ministerio',id:'numordpm',valor:'numordpagmin',longitud:'15'}],
			posicion:'position:absolute;left:5px;top:320px', 
			tittxt:'Nro. Orden de Pago Ministerio',
			idtxt:'numordpagmin',
			campovalue:'numordpagmin',
			anchoetiquetatext:150,
			anchotext:150,
			anchocoltext:0.38,
			idlabel:'',
			labelvalue:'',
			anchocoletiqueta:0.50,
			anchoetiqueta:0,
			tipbus:'P', 
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'--',
			allowblank:true,
			datosocultos:1,
			camposocultos:['codtipfon']
	});
	//fin componente para el campo fuente de financiamiento/
	
	//-----------------------------------------------------------------------------------------------

	//Creando el campo de fuente de financiamiento
	var reFuenteFinan = Ext.data.Record.create([
		  {name: 'codfuefin'},
		  {name: 'denfuefin'}
	]);
	                                    	
	var dsFuenteFinan =  new Ext.data.Store({
		 reader: new Ext.data.JsonReader({
		 root: 'raiz',             
		 id: "id"},reFuenteFinan)
	});
	                                    						
	var colmodelcatfuentefinan = new Ext.grid.ColumnModel([
		 {header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'codfuefin'},
		 {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'denfuefin'}
	]);
		
	//componente campocatalogo para el campo fuente de financiamiento
	comcampocatfuentefinan = new com.sigesp.vista.comCampoCatalogo({
			titvencat: "<H1 align='center'>Catálogo de Fuente de Financiamiento</H1>",
			anchoformbus: 450,
			altoformbus:100,
			anchogrid: 450,
			altogrid: 380,
			anchoven: 500,
			altoven: 400,
			anchofieldset: 850,
			datosgridcat: dsFuenteFinan,
			colmodelocat: colmodelcatfuentefinan, 
			rutacontrolador:'../../controlador/sep/sigesp_ctr_sep_solicitud.php',
			parametros: "ObjSon={'operacion': 'buscarFuenteFinanciamiento','origen_catalogo':'SCB'}",
			arrfiltro:[{etiqueta:'Código',id:'codff',valor:'codfuefin',longitud:'2'},
					   {etiqueta:'Denominación',id:'denff',valor:'denfuefin'}],
			posicion:'position:absolute;left:5px;top:100px', 
			tittxt:'Fuente de Financiamiento',
			idtxt:'codfuefin',
			campovalue:'codfuefin',
			anchoetiquetatext:150,
			anchotext:150,
			anchocoltext:0.38,
			idlabel:'dfuefin',
			labelvalue:'denfuefin',
			anchocoletiqueta:0.50,
			anchoetiqueta:350,
			tipbus:'L', 
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'--',
			allowblank:true,
	});
	//fin componente para el campo fuente de financiamiento/
	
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
		idComponente:'spiprouno',
		reCatalogo: reCatProveedor,
		rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_comcatproveedor.php',
		parametros: "ObjSon={'operacion': 'buscarProveedores'",
		soloCatalogo: true,
		arrSetCampo:[{campo:'cod_pro',valor:'cod_pro'},
		             {campo:'nompro',valor:'nompro'},
		             {campo:'rifpro',valor:'rifpro'}],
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
		idComponente:'spibenuno',
		reCatalogo: reCatBeneficiario,
		rutacontrolador:'../../controlador/rpc/sigesp_ctr_rpc_comcatbeneficiario.php',
		parametros: "ObjSon={'operacion': 'buscarBeneficiarios'",
		soloCatalogo: true,
		arrSetCampo:[{campo:'cod_pro',valor:'ced_bene'},
		             {campo:'nompro',valor:'nombene'},
		             {campo:'rifpro',valor:'rifben'}],
		numFiltroNoVacio: 1
	});

	//creando store para el combo destino
	var destino = [
	               ['Proveedor','P'],
	               ['Beneficiario','B'],
	               ['Ninguno','-']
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
		id : 'tipproben',
		binding:true,
		hiddenvalue:'',
		defaultvalue:'-',
		allowBlank:true,
		width:130,
		typeAhead: true,
		emptyText:'Seleccione',
		triggerAction:'all',
		forceselection:true,
		binding:true,
		mode:'local',
		listeners: {
			'select': function(valor){
				if(valor.getValue()=="P") {
					comcampocatproveedor.mostrarVentana();
					formularioSolicitud.add(grid);
					formularioSolicitud.add(txtTotal);
					grid.show();
					txtTotal.show();
					formularioSolicitud.doLayout();
				}
				else if(valor.getValue()=="B"){
					comcampocatbeneficiario.mostrarVentana();
					formularioSolicitud.add(grid);
					formularioSolicitud.add(txtTotal);
					grid.show();
					txtTotal.show();
					formularioSolicitud.doLayout();
				}
				else{
					Ext.getCmp('cod_pro').setValue('----------');
				}
			}
		}
	});

	//-------------------------------------------------------------------------------------------------------------------------	

	//Creando el campo de orden de compra
	var reVentana = Ext.data.Record.create([
          {name: 'numrecdoc'}, 
          {name: 'fecregdoc'},
          {name: 'cod_pro'},
          {name: 'ced_bene'},
          {name: 'nombre'},
		  {name: 'estaprord'},
		  {name: 'montotdoc'},
		  {name: 'codtipdoc'},
		  {name: 'dentipdoc'},
		  {name: 'dentipdoc'},
		  {name: 'numexprel'},
	]);
	                                        	
	var dsVentana =  new Ext.data.Store({
           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reVentana)
	});
	                                						
	 var cmVentana = new Ext.grid.ColumnModel([
           new Ext.grid.CheckboxSelectionModel(),
           {header: "<H1 align='center'>Número de Recepción</H1>", width: 50, sortable: true, dataIndex: 'numrecdoc'},
           {header: "<H1 align='center'>Expediente</H1>", width: 40, sortable: true, dataIndex: 'numexprel'},
           {header: "<H1 align='center'>Tipo</H1>", width: 70, sortable: true, dataIndex: 'dentipdoc'},
           {header: "<H1 align='center'>Monto</H1>", width: 50, sortable: true, dataIndex: 'montotdoc', align: 'right'}
	]);
	//fin creando datastore y columnmodel para el catalogo de orden de compra
	 
	 grid = new Ext.grid.GridPanel({
	 		width:920,
	 		height:120,
			frame:true,
			title: "<H1 align='center'>Recepción de Documentos</H1>",
			style: 'position:absolute;left:10px;top:440px',
			autoScroll:true,
			border:true,
			ds: dsVentana,
    		cm: cmVentana,
			sm: new Ext.grid.CheckboxSelectionModel(),
    		stripeRows: true,
    		viewConfig: {forceFit:true},
    		tbar:[{
    	        text:'Eliminar Recepción',
    	        tooltip:'Eliminar',
    	        iconCls:'remover',
    	        id:'remover',
    	        handler: function(){
      				arreglo = grid.getSelectionModel().getSelections();
      				if(arreglo.length>0){
      					if(Ext.getCmp('estaprosol').getValue()!='1'){
      						for(var i = arreglo.length - 1; i >= 0; i--){
        		  				grid.getStore().remove(arreglo[i]);
        		  			}
      					}
	    		  		else{
			  			  	Ext.Msg.show({
								title:'Mensaje',
								msg: 'La Solicitud de Pago esta aprobada, no puede ser modificada!!!',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.INFO
							});
			  			}
    	  			}
      				else{
      					Ext.Msg.show({
    						title:'Mensaje',
    						msg: 'Debe seleccionar el o los registros a Eliminar!!!',
    						buttons: Ext.Msg.OK,
    						icon: Ext.MessageBox.INFO
    					});
      				}
    			}
    	     }]
	});
	
	//-------------------------------------------------------------------------------------------------------------------------		 
	
	//Creando formulario principal 
		var Xpos = ((screen.width/2)-(480));
		var Ypos = ((screen.height/2)-(650/2));
		formularioSolicitud = new Ext.FormPanel({
			title: "<H1 align='center'>Registro de Solicitud de Orden de Pago</H1>",
			applyTo: 'formulario',
			width: 960,
			height: 500,
			style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'position:absolute;margin-left:'+Xpos+'px;margin-top:45px;',
			frame: true,
			autoScroll:true,
			items: [{
				xtype:"fieldset", 
				title:'Datos de la Solicitud',
				style: 'position:absolute;left:10px;top:5px',
				border:true,
				width: 920,
				cls :'fondo',
				height: 395,
				items: [{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:20px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 150,
						items: [{
							xtype: 'label', //textfield',
//							labelSeparator :'',
//							style:'font-weight: bold; border:none;background:#f1f1f1',
//							fieldLabel: 'Estatus',
							text:'Estatus',
							id: 'estlabel',
							width: 100,
//							value: 'REGISTRO'
						}/*,{
							xtype: 'hidden',
							id: 'estprosol',
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true,
							value:'R'
						}*/]
					}]
				},
				{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:172px;top:20px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 150,
						items: [{
							xtype:'label',
							text:'REGISTRO',
							id:'estlabel2',
							style: {color:'#002EB8'}     
						},{
							xtype: 'hidden',
							id: 'estprosol',
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true,
							value:'R'
						}]
					}]
				},
				{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:620px;top:20px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						labelWidth:100,
						items:[{
							xtype:"datefield",
							labelSeparator :'',
							fieldLabel:"Fecha de Emisión",
							name:'Fecha',
							id:'fecemisol',
							allowBlank:false,
							width:100,
							binding:true,
							defaultvalue:'1900-01-01',
							hiddenvalue:'',
							value: new Date().format('d-m-Y'),
							autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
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
						labelWidth:150, //130
						items:[cmbdestino]
					},{
						layout: "form",
						border: false,
						labelWidth: 10,
						items: [{
							xtype: 'textfield',
							fieldLabel: '',
							labelSeparator :'',
							id: 'cod_pro',
							disabled:true,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'----------',
							allowBlank:false,
							width: 130
						}]
					},{
						layout: "form",
						border: false,
						labelWidth: 10,
						items: [{
							xtype: 'textfield',
							fieldLabel: '',
							labelSeparator :'',
							id: 'nompro',
							disabled:true,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'Ninguno',
							allowBlank:true,
							width: 270
						}]
					}]
				},
				{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:750px;top:80px',
					border:false,
					items:[{
						layout: "form",
						border: true,
						labelWidth: 30,
						items: [{
							xtype: 'textfield',
							fieldLabel: 'RIF',
							labelSeparator :'',
							id: 'rifpro',
							disabled:true,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true,
							width: 110
						}]
					}]
				},
				{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:50px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 150,
						items: [{
							xtype: 'textfield',
							fieldLabel: 'Número de Documento',
							labelSeparator :'',
							id: 'numsol',
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:false,
							width: 150,
							autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');"},
						}]
					}]
				},comcampocatfuentefinan.fieldsetCatalogo,
	       		{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:145px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						labelWidth:150,
						items:[{
							xtype: 'textarea',
							labelSeparator :'',
							fieldLabel: 'Concepto',
							id: 'consol',
							width: 650,
							height: 50,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:false,
							autoCreate: {tag: 'textarea', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
						 }]
					}]
				},
				{
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:205px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						labelWidth:150,
						items:[{
							xtype: 'textarea',
							labelSeparator :'',
							fieldLabel: 'Observación',
							id: 'obssol',
							width: 650,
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
					layout:"column",
					defaults: {border: false},
					style: 'position:absolute;left:15px;top:265px',
					border:false,
					items:[{
						layout:"form",
						border:false,
						labelWidth:150,
						items:[{
							xtype: 'textarea',
							labelSeparator :'',
							fieldLabel: 'Concepto de Anulación',
							id: 'conanusol',
							width: 650,
							height: 50,
							readOnly:true,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowBlank:true
						 }]
					}]
				},comcampocatOrdPagMin.fieldsetCatalogo,
				{
					layout: "column",
					defaults: {border: false},
					style: 'position:absolute;left:620px;top:50px',
					items: [{
						layout: "form",
						border: false,
						labelWidth: 100,
						items: [{
							xtype: 'checkbox',
							labelSeparator :'',
							fieldLabel: 'ición',
							id: 'repcajchi',
							inputValue:200,
							allowBlank:true
						}]
					}]
				},
				{
					xtype: 'hidden',
					id: 'codtipfon',
					binding:true,
					defaultvalue:'----'
				},
				{
					xtype: 'hidden',
					id: 'estaprosol',
					binding:true,
					defaultvalue:'0'
				}]
			},botAgregarRd]
		});	
	}); //fin creando formulario principal con parametros de busqueda y grid de modificaciones

	//-------------------------------------------------------------------------------------------------------------------------		 

	function irNuevo(){
		limpiarFormulario(formularioSolicitud);
		grid.store.removeAll();
		grid.hide();
		Ext.getCmp('monsol').setValue('');
		txtTotal.hide();
		Actualizar=null;
	}
	
	function irGuardar(){
		if(Ext.getCmp('estaprosol').getValue()!='1'){
			if(Actualizar == null) {
				cadjson = "{'operacion':'guardar','evento':'INSERT','codsis':'SOC','nomven':'sigesp_vis_cxp_solicitudpago.html',"+getJsonFormulario(formularioSolicitud);
			} 
			else{
				cadjson = "{'operacion':'guardar','evento':'UPDATE','codsis':'SOC','nomven':'sigesp_vis_cxp_solicitudpago.html',"+getJsonFormulario(formularioSolicitud);
			}

		    var numsol  = Ext.getCmp('numsol').getValue();
		    var numDetalle = 0;
		    cadjson += ",'detalle':[";		    
		    var detalle = grid.getStore();
		    if(detalle.getCount()==0){
		    	Ext.Msg.show({
		        	title:'Advertencia',
		            msg: 'Debe tener al menos una Recepción de Documento cargada !!!',
		            buttons: Ext.Msg.OK,
		            icon: Ext.MessageBox.WARNING
				});
				return false;
		    }
		    else{
		    	detalle.each(function (reDetalle){
	    			if(numDetalle==0){
	    				cadjson +="{'numsol':'"+numsol+"','numrecdoc':'"+reDetalle.get('numrecdoc')+"'," +
	    				   		  "'codtipdoc':'"+reDetalle.get('codtipdoc')+"','monto':'"+reDetalle.get('montotdoc')+"'}"; 
	    			}
	    			else{
	    				cadjson +=",{'numsol':'"+numsol+"','numrecdoc':'"+reDetalle.get('numrecdoc')+"'," +
	    				   		  "'codtipdoc':'"+reDetalle.get('codtipdoc')+"','monto':'"+reDetalle.get('montotdoc')+"'}"; 
	    			}
	    			numDetalle++;
	    		})
		    	cadjson += "]}";
		    }
			try{
		    	var objjson = Ext.util.JSON.decode(cadjson);
		        if (typeof(objjson) == 'object') {
		        	var parametros = 'ObjSon=' + cadjson;
		            Ext.Ajax.request({
		            	url : '../../controlador/cxp/sigesp_ctr_cxp_solicitudpago.php',
		                params : parametros,
		                method: 'POST',
		                success: function ( result, request){
			            	datos = result.responseText;
							Ext.Msg.hide();
							var datajson = eval('(' + datos + ')');
							if(datajson.raiz.valido==true)
							{	
								Ext.MessageBox.alert('Mensaje', datajson.raiz.mensaje);
								irNuevo();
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
		else{
			alert('La solicitud esta aprobada no la puede modificar..!! ');
		}
	}
	
	function irEliminar(){
		function respuesta(btn){
			if(btn=='yes'){
				cadjson = "{'operacion':'eliminar','evento':'DELETE','codsis':'SOC','nomven':'sigesp_vis_cxp_solicitudpago.html',"+getJsonFormulario(formularioSolicitud);
				var numsol  = Ext.getCmp('numsol').getValue();
			    var numDetalle = 0;
			    cadjson += "}";
				try{
			    	var objjson = Ext.util.JSON.decode(cadjson);
			        if (typeof(objjson) == 'object') {
			        	var parametros = 'ObjSon=' + cadjson;
			            Ext.Ajax.request({
			            	url : '../../controlador/cxp/sigesp_ctr_cxp_solicitudpago.php',
			                params : parametros,
			                method: 'POST',
			                success: function ( result, request){
				            	datos = result.responseText;
								Ext.Msg.hide();
								var datajson = eval('(' + datos + ')');
								if(datajson.raiz.valido==true)
								{	
									Ext.MessageBox.alert('Mensaje', datajson.raiz.mensaje);
									irNuevo();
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
		}
		if(Actualizar){
			if(Ext.getCmp('estaprosol').getValue()!='1'){
				Ext.MessageBox.confirm('Confirmar', '&#191;Desea eliminar este registro&#63;', respuesta);
			}
			else{
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'La Solicitud de Pago ha sido aprobada, No puede ser eliminada!!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.ERROR
				});
			}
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
		var myJSONObject = {
				"operacion"   : "buscarFormato",
				'codsis'	  : 'CXP',
				'seccion'     : 'REPORTE',
				'entry'       : 'FORMATO_SOLPAG',
		};	
		var ObjSon=Ext.util.JSON.encode(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: '../../controlador/sep/sigesp_ctr_sep_solicitud.php',
			params: parametros,
			method: 'POST',
			success: function (result, request) { 
				var formato = result.responseText;	
				if(formato != "") {    
					var numsol  = Ext.getCmp('numsol').getValue();
					var JSONObject = 
					{
						'numsol' : numsol
					}
					var ObjSon = JSON.stringify(JSONObject);    
					window.open("reportes/"+formato+"?ObjSon="+ObjSon,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
				}
				else if (formato ==""){ // no esta validando porque tiene un formato por defecto
					Ext.Msg.show({
						title:'Debe existir un Documento para Imprimir',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.ERROR
					});
				}
			},
			failure: function (result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}
		});	
	}
	
	function irBuscar()
	{
		CatalogoSolicitudPago(acum,'');
		acum++;
	}

	function irCancelar(){
	}
	
	function MostrarEstatus(valor){
		if(valor=='0'){
			return 'No Aprobada';
		}
		else {
			return 'Aprobada';
		}
	}