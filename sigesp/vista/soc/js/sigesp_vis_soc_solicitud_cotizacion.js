/**
 * 
 */
var fromSolicitudCotizacion = null; //varibale para almacenar la instacia de objeto de formulario
var gridBienes = null;
var gridServicios = null;
var Actualizar = null;
var gridProveedores = null;
var gridSEP = null;
barraherramienta    = true;


Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//Combo Unidad de la grid de bienes
	var reModalidad = [ ['Mayor','M'],
                        ['Detal','D'] ]; 
	// Arreglo que contiene los Documentos que se pueden controlar

    var dsModalidad = new Ext.data.SimpleStore({
             fields: ['den', 'cod'],
             data : reModalidad // Se asocian los documentos disponibles
    });
	                                        
    var cmbUnidad = new Ext.form.ComboBox({  
	    	 store: dsModalidad,
	    	 fieldLabel:'',
	    	 displayField:'den',
	    	 valueField:'cod',
	         name:'modalidad',
	         id:'modalidad',
	         forceSelection: true,
	         typeAhead: true,
	         mode: 'local',
	         binding:true,
	         triggerAction: 'all'
	});
    
   //------------------------------------------------------------------------------------------------------

	//Funcion que impia las grid al momento de cambiar de tipo de solictud
	function LimpiarGrid(){
		gridProveedores.store.removeAll();
		gridSEP.store.removeAll();
		gridBienes.store.removeAll();
		gridServicios.store.removeAll();
		gridBienes.hide();
		gridServicios.hide();
	}
    
    //-----------------------------------------------------------------------------------------------
	
	//funcion para obtner el permiso del usuario
	function obtenerpermiso(){
		valor=!(tbadministrativo);
		Ext.getCmp('numsolcot').setDisabled(valor);
	}
    
    //-------------------------------------------------------------------------------------
    
    //creando datastore y columnmodel para la grid de servicios
	var reServicios = Ext.data.Record.create([
	    {name: 'codser'}, 
	    {name: 'denser'},
	    {name: 'canser'},
		{name: 'numsep'},
		{name: 'coduniadm'},
	    {name: 'codestpro1'},
	    {name: 'codestpro2'},
	    {name: 'codestpro3'},
	    {name: 'codestpro4'},
	    {name: 'codestpro5'},
	    {name: 'estcla'},
	    {name: 'codfuefin'}
	]);
	
	var dsServicios =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reServicios)
	});
						
	var cmServicios = new Ext.grid.ColumnModel([
		new Ext.grid.CheckboxSelectionModel(),
        {header: "<H1 align='center'>Código</H1>", width: 50, sortable: true, dataIndex: 'codser'},
        {header: "<H1 align='center'>Nro. de Solicitud</H1>", width: 50, align: 'center', sortable: true, dataIndex: 'numsep'},
		{header: "<H1 align='center'>Denominación</H1>", width: 80, sortable: true, dataIndex: 'denser'},
		{header: "<H1 align='center'>Cantidad</H1>", 
		 width: 30, 
		 sortable: true, 
		 dataIndex: 'canser',
		 align: 'center',
		 editor: new Ext.form.TextField({allowBlank: false,
						                 autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
						                 listeners:{
										    'blur':function(objeto){
												var numero = objeto.getValue();
												valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
												objeto.setValue(valor);
											},
							//					'onkeypress':function(objeto){
							//						var numero = objeto.getValue();
							//						valor = formatoNumericoEdicion(objeto.getValue());
							//						objeto.setValue(valor);
							//					},
											'specialKey':function(objeto){
												var numero = objeto.getValue();
												valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
												objeto.setValue(valor);
											},
											'focus':function(objeto){
												var numero = formatoNumericoEdicion(objeto.getValue());
												objeto.setValue(numero);
											}
								         }})}
	]);
				
	//creando grid para los detalles de servicios
	gridServicios = new Ext.grid.EditorGridPanel({
	 		width:750,
	 		height:300,
			frame:true,
			title:"<H1 align='center'>Detalle de Servicios</H1>",
			style: 'position:absolute;left:10px;top:810px',
			autoScroll:true,
			border:true,
     		ds: dsServicios,
       		cm: cmServicios,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true},
			tbar:[{
				text:'Agregar',
				id: 'botagregar',
				tooltip:'Agregar servicios',
				iconCls:'agregar',
				handler: function(){
					if(Ext.getCmp('estcot').getValue()=='1'){
      			    	Ext.Msg.show({
      						title:'Mensaje',
      						msg: 'La Solicitud de Cotización ya ha sido procesada, No puede ser modificada!!!',
      						buttons: Ext.Msg.OK,
      						icon: Ext.MessageBox.ERROR
      					});
      			    }
					else if(gridSEP.getStore().getCount()==0 && Ext.getCmp('coduniadm').getValue()==''){
						Ext.Msg.show({
							title:'Mensaje',
							msg: 'Debe seleccionar una Unidad Ejecutora!!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
					}
					else if(gridSEP.getStore().getCount()>=1){
						Ext.Msg.show({
							title:'Mensaje',
							msg: 'No puede agregar más detalles!!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
					}
					else{
						CatalogoServicios('SC');
					}	
				}
				},{
					text:'Eliminar',
					tooltip:'Eliminar',
					iconCls:'remover',
					id:'boteliminar',
					handler: function(){
						arregloSer = gridServicios.getSelectionModel().getSelections();
						if(Ext.getCmp('estcot').getValue()=='1'){
	      			    	Ext.Msg.show({
	      						title:'Mensaje',
	      						msg: 'La Solicitud de Cotización ya ha sido procesada, No puede ser modificada!!!',
	      						buttons: Ext.Msg.OK,
	      						icon: Ext.MessageBox.ERROR
	      					});
	      			    }
						else if(arregloSer.length >0){
							for(var i = arregloSer.length - 1; i >= 0; i--){
								if(arregloSer[i].get('numsep')!='0'){
									Ext.Msg.show({
										title:'Mensaje',
										msg: 'Si desea eliminar el articulo, Debe eliminar la solicitud '+arregloSer[i].get('numsep')+' correspondiente a la misma',
										buttons: Ext.Msg.OK,
										icon: Ext.MessageBox.INFO
									    });
								}
								else{											
									gridServicios.getStore().remove(arregloSer[i]);
									if(!arregloSer[i].isModified('codser')){
										dsMovDetalleBS.add(arregloSer[i])
									}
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
				}
			]
	});
	
    //-------------------------------------------------------------------------------------
	
    //creando datastore y columnmodel para la grid de bienes
	var reBienes = Ext.data.Record.create([
	    {name: 'codart'},
		{name: 'denart'},
	    {name: 'canart'},
	    {name: 'numsep'},
	    {name: 'coduniadm'},
	    {name: 'codestpro1'},
	    {name: 'codestpro2'},
	    {name: 'codestpro3'},
	    {name: 'codestpro4'},
	    {name: 'codestpro5'},
	    {name: 'estcla'},
	    {name: 'codfuefin'},
	    {name: 'denunimed'},
	    {name: 'modalidad'}
	]);
	
	var dsBienes =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBienes )
	});
						
	var cmBienes = new Ext.grid.ColumnModel([
		new Ext.grid.CheckboxSelectionModel(),
        {header: "<H1 align='center'>Código</H1>", width: 50, sortable: true, dataIndex: 'codart'},
        {header: "<H1 align='center'>Nro. de Solicitud</H1>", width: 50, align: 'center', sortable: true, dataIndex: 'numsep'},
        {header: "<H1 align='center'>Denominación</H1>", width: 80, sortable: true, dataIndex: 'denart'},
        {header: "<H1 align='center'>Modalidad</H1>", 
	   	 width: 40, 
	   	 sortable: true, 
	     dataIndex: 'modalidad',
	     align: 'center',
	   	 editor: cmbUnidad, renderer: MostrarModalidad},
		{header: "<H1 align='center'>Unidad</H1>", width: 30, align: 'center', sortable: true, dataIndex: 'denunimed'},
		{header: "<H1 align='center'>Cantidad</H1>", 
		 width: 30, 
		 sortable: true,
		 dataIndex: 'canart',
		 align: 'center',
		 editor: new Ext.form.TextField({allowBlank: false,
						                 autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"},
						                 listeners:{
											'blur':function(objeto){
												var numero = objeto.getValue();
												valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
												objeto.setValue(valor);
											},
											'specialKey':function(objeto){
												var numero = objeto.getValue();
												valor = formatoNumericoMostrar(objeto.getValue(),2,'.',',','','','-','');
												objeto.setValue(valor);
											},
											'focus':function(objeto){
												var numero = formatoNumericoEdicion(objeto.getValue());
												objeto.setValue(numero);
											}
									    }})}
	]);
	
	//creando grid para los detalles de bienes
	gridBienes = new Ext.grid.EditorGridPanel({
	 		width:750, //650
	 		height:300,
			frame:true,
			title:"<H1 align='center'>Detalle de Bienes</H1>",
			style: 'position:absolute;left:10px;top:810px',
			autoScroll:true,
			border:true,
     		ds: dsBienes,
       		cm: cmBienes,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true},
      		tbar:[{
	            text:'Agregar',
	            tooltip:'Agregar bienes y/o materiales',
	            iconCls:'agregar',
	            id: 'btagrebie',
	            handler: function(){
	      			if(Ext.getCmp('estcot').getValue()=='1'){
	  			    	Ext.Msg.show({
	  						title:'Mensaje',
	  						msg: 'La Solicitud de Cotización ya ha sido procesada, No puede ser modificada!!!',
	  						buttons: Ext.Msg.OK,
	  						icon: Ext.MessageBox.ERROR
	  					});
	  			    }
	      			else if(gridSEP.getStore().getCount()==0 && Ext.getCmp('coduniadm').getValue()==''){
						Ext.Msg.show({
							title:'Mensaje',
							msg: 'Debe seleccionar una Unidad Ejecutora!!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
					}
	      			else if(gridSEP.getStore().getCount()>=1){
	      				Ext.Msg.show({
							title:'Mensaje',
							msg: 'No puede agregar más detalles!!!',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						});
	      			}
					else{
						CatalogoBienes('SC');
					}	
				}
      			}, {
	            text:'Eliminar',
	            tooltip:'Eliminar',
	            iconCls:'remover',
	            id:'btelibie',
				handler: function(){
      				arregloBie = gridBienes.getSelectionModel().getSelections();
      				if(Ext.getCmp('estcot').getValue()=='1'){
      			    	Ext.Msg.show({
      						title:'Mensaje',
      						msg: 'La Solicitud de Cotización ya ha sido procesada, No puede ser modificada!!!',
      						buttons: Ext.Msg.OK,
      						icon: Ext.MessageBox.ERROR
      					});
      			    }
      				else if(arregloBie.length >0){
						for(var i = arregloBie.length - 1; i >= 0; i--){
							if(arregloBie[i].get('numsep')!='0'){
								Ext.Msg.show({
									title:'Mensaje',
									msg: 'Si desea eliminar el articulo, Debe eliminar la solicitud '+arregloBie[i].get('numsep')+' correspondiente a la misma',
									buttons: Ext.Msg.OK,
									icon: Ext.MessageBox.INFO
								    });
							}
							else{
								gridBienes.getStore().remove(arregloBie[i]);
								if(!arregloBie[i].isModified('codart')){
									dsMovDetalleBS.add(arregloBie[i])
								}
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
	
	//-------------------------------------------------------------------------------------
    
	// Buscar numero de solicitud de cotizacion
	function buscarNumSolCot(){
		var myJSONObject = {
				"operacion":"buscarNumero" 
			};
				
		var ObjSon=Ext.util.JSON.encode(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: '../../controlador/soc/sigesp_ctr_soc_solicitud_cotizacion.php',
			params: parametros,
			method: 'POST',
			success: function ( result, request ) { 
		            var numero = result.responseText;
					if (numero != "") {
						limpiarFormulario(fromSolicitudCotizacion);
						Ext.getCmp('numsolcot').setValue(numero);
					}
			},
			failure: function ( result, request){ 
					Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}//fin del success
		});//fin del ajax request		
	}
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//Datos del combo tipo distribucion (Bien-Servicio)
	var tipo = [ [ 'BIENES', 'B' ], 
	             [ 'SERVICIOS', 'S' ] ];
	
	var stTipo = new Ext.data.SimpleStore({
		fields : [ 'col', 'tipo' ],
		data : tipo
	});

	//-------------------------------------------------------------------------------------------------------------------------	
	
	//Creando el campo de personal
	var rePersonal = Ext.data.Record.create([
	  {name: 'cedper'},
	  {name: 'nomper'},
	  {name: 'apeper'},
	  {name: 'nomcompleto'},
	  {name: 'codcar'}
	]);
	                                    	
	var dsPersonal =  new Ext.data.Store({
	 reader: new Ext.data.JsonReader({
	 root: 'raiz',             
	 id: "id"},rePersonal)
	});
	                                    						
	var colmodelcatpersonal = new Ext.grid.ColumnModel([
	 {header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'cedper'},
	 {header: "<H1 align='center'>Nombre</H1>", width: 40, sortable: true, dataIndex: 'nomcompleto'}
	]);
		
	//componente campocatalogo para el campo personal
	comcampocatpersonal = new com.sigesp.vista.comCampoCatalogo({
			titvencat: "<H1 align='center'>Catálogo de Personal</H1>",
			anchoformbus: 450,
			altoformbus:150,
			anchogrid: 450,
			altogrid: 400,
			anchoven: 470,
			altoven: 470,
			anchofieldset: 850,
			datosgridcat: dsPersonal,
			colmodelocat: colmodelcatpersonal, 
			rutacontrolador:'../../controlador/soc/sigesp_ctr_soc_solicitud_cotizacion.php',
			parametros: "ObjSon={'operacion': 'buscarPersonal'",
			arrfiltro:[{etiqueta:'Código',id:'ced_per',valor:'cedper',longitud:'10',ancho:100},
					   {etiqueta:'Nombre',id:'nom_per',valor:'nomper',ancho:200},
					   {etiqueta:'Apellido',id:'ape_per',valor:'apeper',ancho:200}],
			posicion:'position:absolute;left:10px;top:0px',
			tittxt:'Personal',
			idtxt:'cedper',
			campovalue:'cedper',
			anchoetiquetatext:100,
			anchotext:150,
			anchocoltext:0.32,
			idlabel:'nomper',
			labelvalue:'nomcompleto',
			anchocoletiqueta:0.50,
			anchoetiqueta:350,
			tipbus:'P',
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'----------',
			allowblank:true,
			datosocultos:1,
			camposocultos:['codcar']
	});
	//fin componente para el campo personal/
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//Funcion para validar si la grid de la sep tiene datos
	function validarSEP(){
		var unidadOk = true;
		if(gridSEP.getStore().getCount() >= 1){
			unidadOk = false;
		}
		return unidadOk;
	}
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//Creando el campo de unidad ejecutora
	var reUnidadEjecutora = Ext.data.Record.create([
		  {name: 'coddenunidad'},
		  {name: 'estructura'},
		  {name: 'denestpro'},
		  {name: 'coduniadm'},
		  {name: 'denuniadm'},
		  {name: 'codestpro1'},
		  {name: 'codestpro2'},
		  {name: 'codestpro3'},
		  {name: 'codestpro4'},
		  {name: 'codestpro5'},
		  {name: 'estcla'}
	]);
	                                    	
	var dsUnidadEjecutora =  new Ext.data.GroupingStore({
		 reader: new Ext.data.JsonReader({
		 root: 'raiz',             
		 id: "id"},reUnidadEjecutora),
		 sortInfo:{field: 'coduniadm', direction: "ASC"},
		 groupField:'coddenunidad'
	});
	                                    						
	var cmUnidadEjecutora = new Ext.grid.ColumnModel([
		 {header: "<H1>Unidad</H1>", width: 20, sortable: true,   dataIndex: 'coddenunidad'},
		 {header: "<H1 align='center'>Estructura</H1>", width: 30, sortable: true, dataIndex: 'estructura'},
		 {header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 50, sortable: true, dataIndex: 'denestpro'}
	]);
		
	//componente campocatalogoAGRUPADO para el campo unidad ejecutora
	comcampocatunieje = new com.sigesp.vista.comCampoCatalogoAgrupado({
			titvencat: "<H1 align='center'>Catálogo de Unidades Ejecutoras</H1>", 
			anchoformbus: 530,
			altoformbus:200,
			anchogrid: 530,
			altogrid: 450,
			anchoven: 550,
			altoven: 520,
			anchofieldset: 850, 
			datosgridcat: dsUnidadEjecutora,
			colmodelocat: cmUnidadEjecutora, 
			rutacontrolador:'../../controlador/sep/sigesp_ctr_sep_solicitud.php',
			parametros: "ObjSon={'operacion': 'buscarUnidadEjecutora', 'origen':'1'",
			arrfiltro:[{etiqueta:'Código',id:'cod_uni',valor:'coduniadm',longitud:'10',ancho:100},
					   {etiqueta:'Denominación',id:'den_uni',valor:'denuniadm',ancho:250},
					   {etiqueta:'Código Estructura',id:'cod_est',valor:'estructura',ancho:250},
					   {etiqueta:'Denominación Estructura',id:'den_est',valor:'denestpro',ancho:250}],
			posicion:'position:absolute;left:10px;top:30px',
			ancholabelform:150,
			labelSeparator :'',
			tittxt:'Unidad Ejecutora',
			idtxt:'coduniadm',
			campovalue:'coduniadm',
			anchoetiquetatext:100,
			anchotext:150,
			anchocoltext:0.32,
			idlabel:'denuniadm',
			labelvalue:'denuniadm',
			anchocoletiqueta:0.50,
			anchoetiqueta:350,
			tipbus:'P',
			binding:'C',
			hiddenvalue:'',
			labelSeparator:'',
			defaultvalue:'----------',
			allowblank:false,
			labelitem:'Estructuras Presupuestarias',
			datosocultos:1,
			camposocultos:['codestpro1','codestpro2','codestpro3','codestpro4','codestpro5','estcla'],
			validarMostrar:1,
			fnValidarMostrar: validarSEP,
			msjValidarMostrar: 'No puede modificarse la Unidad Ejecutora!!!'
	});
	//fin componente para el campo unidad ejecutora/
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//funcion para validar si la unidad ejecutora fue seleccionada
	function validarUnidadEjecutora(){
		var unidadOk = true;
		
		if(Ext.getCmp('coduniadm').getValue()==''){
			unidadOk = false;
		}
		
		return unidadOk;
	}
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//Creando el campo de fuente de financiamiento
	var FuenteFinan = Ext.data.Record.create([
	  {name: 'codfuefin'},
	  {name: 'denfuefin'}
	]);
	                                    	
	var dsFuenteFinan =  new Ext.data.Store({
	 reader: new Ext.data.JsonReader({
	 root: 'raiz',             
	 id: "id"},FuenteFinan)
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
			anchoven: 490,
			altoven: 400,
			anchofieldset: 850,
			datosgridcat: dsFuenteFinan,
			colmodelocat: colmodelcatfuentefinan, 
			rutacontrolador:'../../controlador/sep/sigesp_ctr_sep_solicitud.php',
			parametros: "ObjSon={'operacion': 'buscarFuenteFinanciamiento'",
			arrfiltro:[{etiqueta:'Código',id:'codff',valor:'codfuefin'},
					   {etiqueta:'Denominación',id:'denff',valor:'denfuefin'}],
			posicion:'position:absolute;left:10px;top:90px',
			tittxt:'Fuente de Financiamiento',
			idtxt:'codfuefin',
			campovalue:'codfuefin',
			anchoetiquetatext:100,
			anchotext:150,
			anchocoltext:0.32,
			idlabel:'denfuefin',
			labelvalue:'denfuefin',
			anchocoletiqueta:0.50,
			anchoetiqueta:350,
			tipbus:'LF',
			binding:'C',
			hiddenvalue:'',
			defaultvalue:'--',
			allowblank:true,
			arrtxtfiltro:['codestpro1','codestpro2','codestpro3','codestpro4','codestpro5','estcla'],
			validarMostrar:1,
			fnValidarMostrar: validarUnidadEjecutora,
			msjValidarMostrar: 'Debe seleccionar una unidad ejecutora'
	});
	//fin componente para el campo fuente de financiamiento/
	//-------------------------------------------------------------------------------------------------------------------------
	
	//creando datastore y columnmodel para la grid de SEP
	var reSEP = Ext.data.Record.create([
	    {name: 'numsol'},
		{name: 'consol'},
	    {name: 'monto'},
	    {name: 'coduniadm'},
	    {name: 'codestpro1'},
	    {name: 'codestpro2'},
	    {name: 'codestpro3'},
	    {name: 'codestpro4'},
	    {name: 'codestpro5'},
	    {name: 'estcla'},
	    {name: 'codfuefin'}
	]);
	
	var dsSEP =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reSEP )
	});
						
	var cmSEP = new Ext.grid.ColumnModel([
		new Ext.grid.CheckboxSelectionModel(),
        {header: "<H1 align='center'>Nro Solicitud</H1>", width: 150, sortable: true, dataIndex: 'numsol'},
        {header: "<H1 align='center'>Descripción</H1>", width: 330, sortable: true, dataIndex: 'consol'},
		{header: "<H1 align='center'>Monto</H1>",width: 150,sortable: true,dataIndex: 'monto', align: 'right'}
		
	]);
	
	//creando grid para los detalles de solicitudes
	gridSEP = new Ext.grid.GridPanel({
 		width:700,
 		height:150,
		frame:true,
		autoScroll:true,
 		border:true,
 		ds: dsSEP,
   		cm: cmSEP,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
   		stripeRows: true,
  		viewConfig: {forceFit:true},
  		tbar:[{
            text:'Agregar',
            tooltip:'Agregar SEP',
            iconCls:'agregar',
            id: 'btagrebie',
            handler: function(){
  				var valor = null;
  				if(Ext.getCmp('estcot').getValue()=='1'){
  			    	Ext.Msg.show({
  						title:'Mensaje',
  						msg: 'La Solicitud de Cotización ya ha sido procesada, No puede ser modificada!!!',
  						buttons: Ext.Msg.OK,
  						icon: Ext.MessageBox.ERROR
  					});
  			    }
  				else if(Ext.getCmp('tipsolcot').getValue()==''){
					Ext.Msg.show({
						title:'Mensaje',
						msg: 'Debe seleccionar el tipo de solicitud (Bienes - Servicios)',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					    });
				}
            	else if(Ext.getCmp('coduniadm').getValue()!='' && gridSEP.getStore().getCount()==0){
						 Ext.Msg.show({
							title:'Mensaje',
							msg: 'Si desea procesar Solícitudes de Ejecución Presupuestaria, No indique Unidad Ejecutora ya que estas vienen definidas desde las mismas',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.INFO
						    });
				}
				else{
					CatalogoSolEjePre('SC',Ext.getCmp('tipsolcot').getValue(),'');
				}	
			}
  			}, {
            text:'Eliminar',
            tooltip:'Eliminar SEP',
            iconCls:'remover',
            id:'btelibie',
			handler: function(){
  				var tipsol = Ext.getCmp('tipsolcot').getValue();
  				arregloSep = gridSEP.getSelectionModel().getSelections();
  				if(Ext.getCmp('estcot').getValue()=='1'){
  			    	Ext.Msg.show({
  						title:'Mensaje',
  						msg: 'La Solicitud de Cotización ya ha sido procesada, No puede ser modificada!!!',
  						buttons: Ext.Msg.OK,
  						icon: Ext.MessageBox.ERROR
  					});
  			    }
  				else if(arregloSep.length>0){
  					if(tipsol=='B'){
  						arregloBieSer = gridBienes.getStore();
  					}
  					else{
  						arregloBieSer = gridServicios.getStore();
  					}
	  				for(var i = arregloSep.length - 1; i >= 0; i--){
	  					var sep = arregloSep[i];
	  					var numsol = sep.get('numsol');
	  					for(var j=arregloBieSer.getCount()-1; j>=0; j--){
	  						if(arregloBieSer.getAt(j).get('numsep')==numsol){
	  							arregloBieSer.remove(arregloBieSer.getAt(j));
	  						}
	  					} 
	  					arregloBieSer = arregloBieSer;
	  					gridSEP.getStore().remove(arregloSep[i]);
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
	
	//-------------------------------------------------------------------------------------
	
	//creando datastore y columna de proveedores
	var reMovProveedores = Ext.data.Record.create([
	    {name: 'cod_pro'}, 
	    {name: 'nompro'},
	    {name: 'dirpro'},
	    {name: 'telpro'}
	]);
	
	var dsMovProveedores =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reMovProveedores )
	});
	
	var cmMovProveedores = new Ext.grid.ColumnModel([
        new Ext.grid.CheckboxSelectionModel(),
        {header: "<H1 align='center'>Código</H1>", width: 100, sortable: true, dataIndex: 'cod_pro'},
        {header: "<H1 align='center'>Nombre</H1>", width: 180, sortable: true, dataIndex: 'nompro'},
        {header: "<H1 align='center'>Dirección</H1>", width: 180, sortable: true, dataIndex: 'dirpro'},
        {header: "<H1 align='center'>Teléfono</H1>", width: 100, sortable: true, dataIndex: 'telpro'}
	]);
	
	//creando grid para los detalles de proveedores
	gridProveedores = new Ext.grid.GridPanel({
 		width:650,
 		height:150,
		frame:true,
		autoScroll:true,
 		border:true,
 		ds: dsMovProveedores,
   		cm: cmMovProveedores,
		sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
   		stripeRows: true,
  		viewConfig: {forceFit:true},
  		tbar:[{
            text:'Agregar',
            tooltip:'Agregar cuenta presupuestaria',
            iconCls:'agregar',
           	handler: function(){
  				if(Ext.getCmp('estcot').getValue()=='1'){
			    	Ext.Msg.show({
						title:'Mensaje',
						msg: 'La Solicitud de Cotización ya ha sido procesada, No puede ser modificada!!!',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.ERROR
					});
			    }
  				else if(Ext.getCmp('tipsolcot').getValue()==''){
					Ext.Msg.show({
						title:'Mensaje',
						msg: 'Debe seleccionar el tipo de solicitud (Bienes - Servicios)',
						buttons: Ext.Msg.OK,
						icon: Ext.MessageBox.INFO
					    });
				}
				else{
					CatalogoProveedores('SC');
				}	
  			}
  			}, {
            text:'Eliminar',
            tooltip:'Eliminar',
            iconCls:'remover',
            id:'remover',
			handler: function(){
  				arregloPro = gridProveedores.getSelectionModel().getSelections();
  				if(Ext.getCmp('estcot').getValue()=='1'){
  			    	Ext.Msg.show({
  						title:'Mensaje',
  						msg: 'La Solicitud de Cotización ya ha sido procesada, No puede ser modificada!!!',
  						buttons: Ext.Msg.OK,
  						icon: Ext.MessageBox.ERROR
  					});
  			    }
  				else if(arregloPro.length >0){
  					for(var i = arregloPro.length - 1; i >= 0; i--){
						gridProveedores.getStore().remove(arregloPro[i]);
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
	
/////Creacion del fieldset Datos de la Solicitud
	var	fromDatosSolicitud= new Ext.form.FieldSet({
	    title:'Datos de la Solicitud',
	    style: 'position:absolute;left:10px;top:10px',
	    border:true,
	    width: 750,
	    cls :'fondo',
	    height: 330,
	    items: [{
			layout: "column",
			defaults: {border: false},
			style: 'position:absolute;left:20px;top:20px',
			items: [{
				layout: "form",
				border: false,
				labelWidth: 80,
				items: [{
					xtype: 'textfield',
					labelSeparator :'',
					style:'font-weight: bold; border:none;background:#f1f1f1',
					fieldLabel: 'Estatus',
					id: 'estcotlabel',
					width: 150,
					value: 'REGISTRO'
				},{
					xtype: 'hidden',
					id: 'estcot',
					binding:true,
					hiddenvalue:'',
					defaultvalue:'',
					allowBlank:false,
					value:'R'
				}]
			}]
			},
			{
			layout:"column",
			defaults: {border: false},
			style: 'position:absolute;left:20px;top:45px',
			border:false,
			items:[{
				layout:"form",
				border:false,
				labelWidth:80,
				items:[{
					xtype:"datefield",
					labelSeparator :'',
					fieldLabel:"Fecha",
					name:'Fecha',
					id:'fecsol',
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
			},
			{
			layout:"column",
			defaults: {border: false},
			style: 'position:absolute;left:20px;top:75px',
			border:false,
			items:[{
				layout:"form",
				border:false,
				labelWidth:80,
				items:[{
					xtype: 'textfield',
					labelSeparator :'',
					fieldLabel: 'Solicitud ',
					name: 'Numero',
					id: 'numsolcot',
					width: 150,
					binding:true,
					hiddenvalue:'',
					defaultvalue:'',
					allowBlank:false,
					autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"},
				  }]
		  	}]
			},
			{
			layout:"column",
			defaults: {border: false},
			style: 'position:absolute;left:20px;top:105px',
			border:false,
			items:[{
				layout:"form",
				border:false,
				labelWidth:80,
				items:[{
					xtype: 'combo',
					labelSeparator :'',
					fieldLabel: 'Tipo',
					name: 'Tipo',
					id: 'tipsolcot',
					store : stTipo,
					editable : false,
					displayField : 'col',
					valueField : 'tipo',
					typeAhead : true,
					triggerAction : 'all',
					mode : 'local',
			        emptyText:'----Seleccione----',
			   	    listWidth:150,
			        width:150,
			        binding:true,
					hiddenvalue:'',
					defaultvalue:'',
					listeners: {
						'select': function(){

							if(this.getValue()=='B'){
								Ext.getCmp('tipsolbie').enable();
								if (typeof(gridBienes) == 'object' && gridBienes != null){
									LimpiarGrid();
									fromSolicitudCotizacion.add(gridBienes);
									gridBienes.show();
									fromSolicitudCotizacion.doLayout();
								}
							}
							else{
								Ext.getCmp('tipsolbie').disable();
								if (typeof(gridServicios) == 'object' && gridServicios != null){
									LimpiarGrid();
									fromSolicitudCotizacion.add(gridServicios);
									gridServicios.show();
									fromSolicitudCotizacion.doLayout();
								}
							}
						}
					}
				}]
			}]
			},
			{
			layout:"column",
			defaults: {border: false},
			style: 'position:absolute;left:255px;top:110px',
			border:false,
			items:[{
				layout:"form",
				border:false,
				labelWidth:50,
				items:[{
					xtype: "radiogroup",
					fieldLabel: "",
					labelSeparator:"",
					binding:true,
					hiddenvalue:'',
					defaultvalue:'-',	
					columns: [180,100],
					disabled: true,
					allowblank:true,
					id:'tipsolbie',
					items: [
					        {boxLabel: 'Materiales y/o Suministros', name: 'tipo',inputValue: 'M'},
					        {boxLabel: 'Activos', name: 'tipo', inputValue: 'A'}
					]
				}]
			}]
			},
			{
			layout:"column",
			defaults: {border: false},
			style: 'position:absolute;left:20px;top:135px',
			border:false,
			items:[{
				layout:"form",
				border:false,
				labelWidth:80,
				items:[{
					xtype: 'textarea',
					labelSeparator :'',
					fieldLabel: 'Concepto',
					name: 'Concepto',
					id: 'consolcot',
					width: 600,
					height: 50,
					binding:true,
					hiddenvalue:'',
					defaultvalue:'',
					autoCreate: {tag: 'textarea', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
					allowBlank:true
				}]
			}]	
			},
			{
			layout:"column",
			defaults: {border: false},
			style: 'position:absolute;left:20px;top:195px',
			border:false,
			items:[{
				layout:"form",
				border:false,
				labelWidth:80,
				items:[{
					xtype: 'textarea',
					labelSeparator :'',
					fieldLabel: 'Unidades Asociadas',
					name: 'UniAso',
					id: 'uniejeaso',
					width: 600,
					height: 50,
					binding:true,
					hiddenvalue:'',
					defaultvalue:'',
					autoCreate: {tag: 'textarea', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
					allowBlank:true
				}]
			}]
			},
			{
			layout:"column",
			defaults: {border: false},
			style: 'position:absolute;left:20px;top:255px',
			border:false,
			items:[{
				layout:"form",
				border:false,
				labelWidth:80,
				items:[{
					xtype: 'textarea',
					labelSeparator :'',
					fieldLabel: 'Observación',
					name: 'Observacion',
					id: 'obssol',
					width: 600,
					height: 50,
					binding:true,
					hiddenvalue:'',
					defaultvalue:'',
					autoCreate: {tag: 'textarea', type: 'text', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
					allowBlank:false
				}]
			}]	
			}]
	});			
	
	
////Creacion del fieldset Datos del Solicitante
	var	fromDatosSolicitante= new Ext.form.FieldSet({
		title:'Datos del Solicitante',
	    style: 'position:absolute;left:10px;top:350px',
	    border:true,
	    width: 750,
	    cls :'fondo',
	    height: 190,
	    items: [comcampocatpersonal.fieldsetCatalogo,
	            comcampocatunieje.fieldsetCatalogo,
	            {
	    				layout: "column",
	    				width: 700,
	    				border: false,
	    				style: 'position:absolute;left:20px;top:70px',
						items:[{
							layout:"form",
							border:false,
							labelWidth:100,
							items:[{
								xtype: 'textfield',
								labelSeparator :'',
								fieldLabel: 'Tel&#233;fono',
								name: 'Telefono',
								id: 'soltel',    
								width: 150,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								allowblank:true,
								autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789-');"}
								}]
							}]
				},
				{
					layout:"column",
					width: 700,
					border:false,
					style: 'position:absolute;left:330px;top:70px',
					items:[{
						layout:"form",
						border:false,
						labelWidth:40,
						items:[{
							xtype: 'textfield',
							labelSeparator :'',
							fieldLabel: 'Fax',
							name: 'Fax',
							id: 'solfax',
							width: 150,
							binding:true,
							hiddenvalue:'',
							defaultvalue:'',
							allowblank:true,
							autoCreate: {tag: 'input', type: 'text', maxlength: '100', size: '100', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.;,!@%&/\()¿?¡-+*[]{}');"},
						}]
					}]
				},comcampocatfuentefinan.fieldsetCatalogo
				]
});
	//--------------------------------------------------------------------------------------
	
	//Creacion del formulario principal 
	var Xpos = ((screen.width/2)-(375));
//	var Xpos = ((screen.width/2)-(400/2)); 
	var Ypos = ((screen.height/2)-(650/2));
	fromSolicitudCotizacion = new Ext.FormPanel({
		title: "<H1 align='center'>Solicitud de Cotizaci&#243;n</H1>",
		applyTo: 'formSolicitudCotizacion',
		bodyStyle:'padding:5px 5px 0px',
		width: 800,
		height:500,
		style: 'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',   //'position:absolute;margin-left:'+Xpos+'px;margin-top:45px;',
		frame: true,
		autoScroll:true,
		items: [fromDatosSolicitud,
		        fromDatosSolicitante,
			{
				height:250,
				layout:"accordion",
				style: 'position:absolute;left:10px;top:550px',
				width:750,
				cls :'fondo',
				frame:true,
				layoutConfig:{
					activeOnTop:false,
					animate:true,
					collapseFirst:true,
					fill:true,
					titleCollapse:true
				},
				items:[{
					
					title:"Solicitud de Ejecución Presupuestaria",
					iconCls :'bmenuagregar',
					collapsed : true,
					items:[gridSEP]
					},{
					title:"Proveedores",
					iconCls :'bmenuagregar',
					collapsed : true,
					items:[gridProveedores]
					}]
			},
			{
			xtype: 'hidden',
			id: 'codcar',
			binding:true,
			defaultvalue:'----------'
			},
			{
			xtype: 'hidden',
			id: 'codestpro1',
			binding:true,
			defaultvalue:'-------------------------'
			},
			{
			xtype: 'hidden',
			id: 'codestpro2',
			binding:true,
			defaultvalue:'-------------------------'
			},{
			xtype: 'hidden',
			id: 'codestpro3',
			binding:true,
			defaultvalue:'-------------------------'
			},{
			xtype: 'hidden',
			id: 'codestpro4',
			binding:true,
			defaultvalue:'-------------------------'
			},{
			xtype: 'hidden',
			id: 'codestpro5',
			binding:true,
			defaultvalue:'-------------------------'
			},{
			xtype: 'hidden',
			id: 'estcla',
			binding:true,
			defaultvalue:'-'
			},{
			xtype: 'hidden',
			id: 'formato',
			binding:true,
			defaultvalue:'sigesp_sep_rfs_solicitud_cotizacion.php'
			}
			]
	});
	buscarNumSolCot();
	Ext.getCmp('numsolcot').on('focus',obtenerpermiso);	
});
//fin creando formulario principal con parametros de busqueda y grid de modificaciones
	
//-------------------------------------------------------------------------------------------------------------------------	


function irBuscar( ){
	CatalogoSolicitudCotizacion('SC','');
}
	

function irNuevo(){
	irCancelar();
	var myJSONObject = {
			"operacion":"buscarNumero" 
		};
			
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: '../../controlador/soc/sigesp_ctr_soc_solicitud_cotizacion.php',
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
	            var numero = result.responseText;
				if (numero != "") {
					limpiarFormulario(fromSolicitudCotizacion);
					Ext.getCmp('numsolcot').setValue(numero);
				}
		},
		failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}//fin del success
	});//fin del ajax request		
}

function irGuardar(){
	var cadjson = '';
    var stProveedor = null;
    var valido = true;
    
	obtenerMensaje('procesar','','Buscando Datos');
	var myJSONObject = {
			"operacion":"validarFecha" 
	};
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url : '../../controlador/soc/sigesp_ctr_soc_solicitud_cotizacion.php',
		params : parametros,
		method: 'POST',
		success: function ( result, request){ 
			var fecha = result.responseText;
			if(Ext.getCmp('fecsol').getValue().format('Y-m-d')<fecha && Actualizar==null){
				Ext.Msg.show({
					title:'Mensaje',
					msg: 'La fecha de la solicitud de cotización no puede ser Menor, a la última solicitud registrada!!!',
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.WARNING
				});
			}
			else{
				if(Actualizar == null) {
		        	cadjson = "{'operacion':'incluir',"+getJsonFormulario(fromSolicitudCotizacion);
		        } 
		        else{
		        	if(Ext.getCmp('estcot').getValue()=='P' || Ext.getCmp('estcot').getValue()=='A'){
		            	Ext.Msg.show({
		        			title:'Mensaje',
		        			msg: 'La Solicitud de Cotización ya ha sido procesada, No puede ser modificada!!!',
		        			buttons: Ext.Msg.OK,
		        			icon: Ext.MessageBox.ERROR
		        		});
		            	valido = false;
		            }
		        	else{
		        		cadjson = "{'operacion':'actualizar',"+getJsonFormulario(fromSolicitudCotizacion);
		        	}
		        }
		        
		        var numsolcot  = Ext.getCmp('numsolcot').getValue();
		        var tipsolcot  = Ext.getCmp('tipsolcot').getValue();
		        var numDetalle = 0;
		        cadjson += ",'detallesBienesServicios':[";		    
		        stProveedor = gridProveedores.getStore();
		        
		        if(stProveedor.getCount() == 0){
		        	Ext.Msg.show({
		            	title:'Advertencia',
		                msg: 'Debe seleccionar al menos un proveedor',
		                buttons: Ext.Msg.OK,
		                icon: Ext.MessageBox.WARNING
		    		});
		    		return false;
		        }
		        else{
		        	if(Ext.getCmp('tipsolcot').getValue()=='B'){
		        		var stBien = gridBienes.getStore();
		            	if (stBien.getCount() == 0) {
		            		Ext.Msg.show({
		                		title:'Advertencia',
		                    	msg: 'Debe seleccionar al menos un bien o servicio',
		                    	buttons: Ext.Msg.OK,
		                    	icon: Ext.MessageBox.WARNING
		        			});
		        			valido = false;
		            	}
		            	stBien.each(function (reBien){
		            		if(reBien.get('canart')<=formatoNumericoMostrar(0,2,'.',',','','','-','')){
		        				Ext.Msg.show({
		        	        		title:'Advertencia',
		        	            	msg: 'La Cantidad del Artículo '+reBien.get('codart')+ ' debe ser mayor a cero',
		        	            	buttons: Ext.Msg.OK,
		        	            	icon: Ext.MessageBox.WARNING
		        				});
		        				valido = false;
		        			}
		            	});
		            	stProveedor.each(function (reProveedor){
		    				codpro = reProveedor.get('cod_pro');
		    				stBien.each(function (reBien){
					    		var unidad = 'D';
		    					if(numDetalle==0){
					    			if(reBien.get('modalidad')!=undefined){
					    				unidad = reBien.get('modalidad');
					    			}
					    			cadjson +="{'numsolcot':'"+numsolcot+"','codart':'"+trim(reBien.get('codart'))+"','cod_pro':'"+codpro+"'," +
					    				"'numsep':'"+reBien.get('numsep')+"','unidad':'"+unidad+"','canart':'"+reBien.get('canart')+"'," +
					    				"'coduniadm':'"+reBien.get('coduniadm')+"','codestpro1':'"+reBien.get('codestpro1')+"'," +
					    				"'codestpro2':'"+reBien.get('codestpro2')+"','codestpro3':'"+reBien.get('codestpro3')+"'," +
					    				"'codestpro4':'"+reBien.get('codestpro4')+"','codestpro5':'"+reBien.get('codestpro5')+"'," +
					    				"'estcla':'"+reBien.get('estcla')+"','codfuefin':'"+reBien.get('codfuefin')+"'}";
					    		}
					            else{
					            	if(reBien.get('modalidad')!=undefined){
					    				unidad = reBien.get('modalidad');
					    			}
									cadjson +=",{'numsolcot':'"+numsolcot+"','codart':'"+trim(reBien.get('codart'))+"','cod_pro':'"+codpro+"'," +
					    				"'numsep':'"+reBien.get('numsep')+"','unidad':'"+unidad+"','canart':'"+reBien.get('canart')+"'," +
					    				"'coduniadm':'"+reBien.get('coduniadm')+"','codestpro1':'"+reBien.get('codestpro1')+"'," +
					    				"'codestpro2':'"+reBien.get('codestpro2')+"','codestpro3':'"+reBien.get('codestpro3')+"'," +
					    				"'codestpro4':'"+reBien.get('codestpro4')+"','codestpro5':'"+reBien.get('codestpro5')+"'," +
					    				"'estcla':'"+reBien.get('estcla')+"','codfuefin':'"+reBien.get('codfuefin')+"'}";
					            }
					            numDetalle++;
							});
		            	});
		            	
		        	}
		        	if(Ext.getCmp('tipsolcot').getValue()=='S'){
		            	var stServicio = gridServicios.getStore();
		            	if(stServicio.getCount() == 0) {
		            		Ext.Msg.show({
		                		title:'Advertencia',
		                    	msg: 'Debe seleccionar al menos un bien o servicio',
		                    	buttons: Ext.Msg.OK,
		                    	icon: Ext.MessageBox.WARNING
		        			});
		        			valido = false;
		            	}
		            	stServicio.each(function (reServicio){
		            		if(reServicio.get('canser')<=formatoNumericoMostrar(0,2,'.',',','','','-','')){
		        				Ext.Msg.show({
		        	        		title:'Advertencia',
		        	            	msg: 'La Cantidad del Servicio '+reServicio.get('codser')+ ' debe ser mayor a cero',
		        	            	buttons: Ext.Msg.OK,
		        	            	icon: Ext.MessageBox.WARNING
		        				});
		        				valido = false;
		        			}
		            	});
		            	stProveedor.each(function (reProveedor){
		    				codpro = reProveedor.get('cod_pro');
					    	stServicio.each(function (reServicio){
								if(numDetalle==0){
									cadjson +="{'numsolcot':'"+numsolcot+"','codser':'"+trim(reServicio.get('codser'))+"','cod_pro':'"+codpro+"'," +
										"'numsep':'"+reServicio.get('numsep')+"','canser':'"+reServicio.get('canser')+"'," +
										"'coduniadm':'"+reServicio.get('coduniadm')+"','codestpro1':'"+reServicio.get('codestpro1')+"'," +
										"'codestpro2':'"+reServicio.get('codestpro2')+"','codestpro3':'"+reServicio.get('codestpro3')+"'," +
										"'codestpro4':'"+reServicio.get('codestpro4')+"','codestpro5':'"+reServicio.get('codestpro5')+"'," +
										"'estcla':'"+reServicio.get('estcla')+"','codfuefin':'"+reServicio.get('codfuefin')+"'}";
					            }
					            else{
					                cadjson +=",{'numsolcot':'"+numsolcot+"','codser':'"+trim(reServicio.get('codser'))+"','cod_pro':'"+codpro+"'," +
										"'numsep':'"+reServicio.get('numsep')+"','canser':'"+reServicio.get('canser')+"'," +
										"'coduniadm':'"+reServicio.get('coduniadm')+"','codestpro1':'"+reServicio.get('codestpro1')+"'," +
										"'codestpro2':'"+reServicio.get('codestpro2')+"','codestpro3':'"+reServicio.get('codestpro3')+"'," +
										"'codestpro4':'"+reServicio.get('codestpro4')+"','codestpro5':'"+reServicio.get('codestpro5')+"'," +
										"'estcla':'"+reServicio.get('estcla')+"','codfuefin':'"+reServicio.get('codfuefin')+"'}";
					            }
					            numDetalle++;
					        });
		        		});
		        	 }
		        	cadjson += "],'detallesSolicitud':[";
		        		
		        	stDetalleSEP = gridSEP.getStore();
		  			if(stDetalleSEP.getCount()>0){
		  				var numSEP=0;
		  				stDetalleSEP.each(function (reSEP){
							if(numSEP==0){
								cadjson +="{'numsolcot':'"+numsolcot+"','numsol':'"+reSEP.get('numsol')+"'," +
												  "'codunieje':'"+reSEP.get('coduniadm')+"','codestpro1':'"+reSEP.get('codestpro1')+"'," +
												  "'codestpro2':'"+reSEP.get('codestpro2')+"','codestpro3':'"+reSEP.get('codestpro3')+"'," +
												  "'codestpro4':'"+reSEP.get('codestpro4')+"','codestpro5':'"+reSEP.get('codestpro5')+"'," +
												  "'estcla':'"+reSEP.get('estcla')+"','codfuefin':'"+reSEP.get('codfuefin')+"'}";
				            }
				            else{
				                cadjson +=",{'numsolcot':'"+numsolcot+"','numsol':'"+reSEP.get('numsol')+"'," +
												  "'codunieje':'"+reSEP.get('coduniadm')+"','codestpro1':'"+reSEP.get('codestpro1')+"'," +
												  "'codestpro2':'"+reSEP.get('codestpro2')+"','codestpro3':'"+reSEP.get('codestpro3')+"'," +
												  "'codestpro4':'"+reSEP.get('codestpro4')+"','codestpro5':'"+reSEP.get('codestpro5')+"'," +
												  "'estcla':'"+reSEP.get('estcla')+"','codfuefin':'"+reSEP.get('codfuefin')+"'}";
				            }
							numSEP++;
				        });
		  		    }
		  			cadjson += "]}";
		        	
		        	if(valido){
		        		try{
		        			var objjson = Ext.util.JSON.decode(cadjson);
		        			if(typeof(objjson) == 'object'){
		        				var parametros = 'ObjSon=' + cadjson;
		        				Ext.Ajax.request({
		        					url : '../../controlador/soc/sigesp_ctr_soc_solicitud_cotizacion.php',
		        					params : parametros,
		        					method: 'POST',
		        					success: function ( result, request){
			        					if(Actualizar==null){
					            			var datos = result.responseText;
						            		var Registros = datos.split("|");
						            		switch(Registros[1]){
						            			case '1':
						            				Ext.Msg.show({
							                        	title:'Mensaje',
							                            msg: exitoguardar,
							                            buttons: Ext.Msg.OK,
							                            icon: Ext.MessageBox.INFO
							                        });
						            				irNuevo();
							                        Actualizar=null;
						            				break;
						            			case '-1':
						            				Ext.Msg.show({
														title:'Mensaje',
														msg: 'Registro guardado con &#233;xito, con el codigo '+Registros[2],
														buttons: Ext.Msg.OK,
														icon: Ext.MessageBox.INFO
													});
						            				irNuevo();
							                        Actualizar=null;
						            				break;
						            			case '0':
						            				Ext.Msg.show({
							                        	title:'Mensaje',
							                            msg: errorguardar,
							                            buttons: Ext.Msg.OK,
							                            icon: Ext.MessageBox.ERROR
							                        });
						            				break;
						            		}
					            		}
					            		else{
					            			var codigo = result.responseText;
						                    if(String.trim(codigo) == '1'){
						                    	Ext.Msg.show({
						                        	title:'Mensaje',
						                            msg: exitoguardar,
						                            buttons: Ext.Msg.OK,
						                            icon: Ext.MessageBox.INFO
						                        });
						                    	irNuevo();
						                        Actualizar=null;
						                    }
						                    else{
						                    	Ext.Msg.show({
						                        	title:'Mensaje',
						                            msg: errorguardar,
						                            buttons: Ext.Msg.OK,
						                            icon: Ext.MessageBox.ERROR
						                        });
						                    }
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
			}
		}	
	});
}

function irCancelar(){
	limpiarFormulario(fromSolicitudCotizacion);
	gridProveedores.store.removeAll();
	gridSEP.store.removeAll();
	gridBienes.store.removeAll();
	gridServicios.store.removeAll();
	gridBienes.hide();
	gridServicios.hide();
}

function MostrarModalidad(valor){
	if(valor=='D'){
		return 'Detal';
	}
	else if(valor=='M'){
		return 'Mayor';
	}
}

function irImprimir(){
	var reporte='';
	if(Actualizar){
		if(Ext.getCmp('tipsolcot').getValue()!=''){
			var myJSONObject = {
					"operacion" : "select_config",
					"sistema"   : "SOC",
					"seccion"   : "REPORTE",
					"variable"  : "FORMATO_SOLCOT",
					"valor"     : "sigesp_soc_rfs_solicitud_cotizacion.php",
					"tipo"      : "C"
			};
			var ObjSon=Ext.util.JSON.encode(myJSONObject);
			var parametros ='ObjSon='+ObjSon;
			Ext.Ajax.request({
				url: '../../controlador/soc/sigesp_ctr_soc_solicitud_cotizacion.php',
				params: parametros,
				method: 'POST',
				success: function ( result, request ) { 
						var config = result.responseText;
						if (config != "")
						{
							Ext.getCmp('formato').setValue(config);
							var reporte = Ext.getCmp('formato').getValue();
							var JSONObject = {
									'numsolcot' : Ext.getCmp('numsolcot').getValue(),
							        'fecsolcot' : Ext.getCmp('fecsol').getValue().format('Y-m-d'),
								    'tipsolcot' : Ext.getCmp('tipsolcot').getValue()
							}
							var ObjSon = JSON.stringify(JSONObject); 	 
							window.open("reporte/"+reporte+"?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
						}
				},
				failure: function ( result, request){ 
						Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
				}
			});
		}
		else{
			alert("Debe seleccionar un Tipo de Solicitud válida (Bienes/Servicios) !!!");
		}
	}
	else{
		alert("Debe existir un documento a imprimir !!!");
	}
}

function irEliminar(){
	function respuesta(btn){
		if(btn=='yes'){
			if(Ext.getCmp('codfuefin').getValue()==''){
	        	Ext.getCmp('codfuefin').setValue('--');
	        }
			var cadjson = "{'operacion':'eliminar',"+getJsonFormulario(fromSolicitudCotizacion);

	        var numsolcot  = Ext.getCmp('numsolcot').getValue();
	        var tipsolcot  = Ext.getCmp('tipsolcot').getValue();
	        var numDetalle = 0;
	        cadjson += ",'detallesBienesServicios':[";		    
	        stProveedor = gridProveedores.getStore();
	        var stBien = gridBienes.getStore();
	        var stServicio = gridServicios.getStore();
	        
	        stProveedor.each(function (reProveedor){
	        	codpro = reProveedor.get('cod_pro');
	        	if(tipsolcot=='B'){
	        		stBien.each(function (reBien){
	        			var unidad = 'D';
	        			if(numDetalle==0){
	        				if(reBien.get('modalidad')!=undefined){
			    				unidad = reBien.get('modalidad');
			    			}
	        				cadjson +="{'numsolcot':'"+numsolcot+"','codart':'"+trim(reBien.get('codart'))+"','cod_pro':'"+codpro+"'," +
	        					"'numsep':'"+reBien.get('numsep')+"','unidad':'"+unidad+"','canart':'"+reBien.get('canart')+"'," +
	        					"'coduniadm':'"+reBien.get('coduniadm')+"','codestpro1':'"+reBien.get('codestpro1')+"'," +
	        					"'codestpro2':'"+reBien.get('codestpro2')+"','codestpro3':'"+reBien.get('codestpro3')+"'," +
	        					"'codestpro4':'"+reBien.get('codestpro4')+"','codestpro5':'"+reBien.get('codestpro5')+"'," +
	        					"'estcla':'"+reBien.get('estcla')+"','codfuefin':'"+reBien.get('codfuefin')+"'}";
	        			}
	        			else{
	        				if(reBien.get('modalidad')!=undefined){
			    				unidad = reBien.get('modalidad');
			    			}
	        				cadjson +=",{'numsolcot':'"+numsolcot+"','codart':'"+trim(reBien.get('codart'))+"','cod_pro':'"+codpro+"'," +
	        					"'numsep':'"+reBien.get('numsep')+"','unidad':'"+unidad+"','canart':'"+reBien.get('canart')+"'," +
	        					"'coduniadm':'"+reBien.get('coduniadm')+"','codestpro1':'"+reBien.get('codestpro1')+"'," +
	        					"'codestpro2':'"+reBien.get('codestpro2')+"','codestpro3':'"+reBien.get('codestpro3')+"'," +
	        					"'codestpro4':'"+reBien.get('codestpro4')+"','codestpro5':'"+reBien.get('codestpro5')+"'," +
	        					"'estcla':'"+reBien.get('estcla')+"','codfuefin':'"+reBien.get('codfuefin')+"'}";
	        			}
	        			numDetalle++;
	        		});
	        	}
	        	else {
	        		stServicio.each(function (reServicio){
	        			if(numDetalle==0){
	        				cadjson +="{'numsolcot':'"+numsolcot+"','codser':'"+trim(reServicio.get('codser'))+"','cod_pro':'"+codpro+"'," +
	        					"'numsep':'"+reServicio.get('numsep')+"','canser':'"+reServicio.get('canser')+"'," +
	        					"'coduniadm':'"+reServicio.get('coduniadm')+"','codestpro1':'"+reServicio.get('codestpro1')+"'," +
	        					"'codestpro2':'"+reServicio.get('codestpro2')+"','codestpro3':'"+reServicio.get('codestpro3')+"'," +
	        					"'codestpro4':'"+reServicio.get('codestpro4')+"','codestpro5':'"+reServicio.get('codestpro5')+"'," +
	        					"'estcla':'"+reServicio.get('estcla')+"','codfuefin':'"+reServicio.get('codfuefin')+"'}";
	        			}	
	        			else{
	        				cadjson +=",{'numsolcot':'"+numsolcot+"','codser':'"+trim(reServicio.get('codser'))+"','cod_pro':'"+codpro+"'," +
	        					"'numsep':'"+reServicio.get('numsep')+"','canser':'"+reServicio.get('canser')+"'," +
	        					"'coduniadm':'"+reServicio.get('coduniadm')+"','codestpro1':'"+reServicio.get('codestpro1')+"'," +
	        					"'codestpro2':'"+reServicio.get('codestpro2')+"','codestpro3':'"+reServicio.get('codestpro3')+"'," +
	        					"'codestpro4':'"+reServicio.get('codestpro4')+"','codestpro5':'"+reServicio.get('codestpro5')+"'," +
	        					"'estcla':'"+reServicio.get('estcla')+"','codfuefin':'"+reServicio.get('codfuefin')+"'}";
	        			}
	        			numDetalle++;
	        		});
	        	}
	        });
	        cadjson += "],'detallesSolicitud':[";
	        stDetalleSEP = gridSEP.getStore();
	        if(stDetalleSEP.getCount() > 0){
	        	var numSEP=0;
	        	stDetalleSEP.each(function (reSEP){
	        		if(numSEP==0){
	        			cadjson +="{'numsolcot':'"+numsolcot+"','numsol':'"+reSEP.get('numsol')+"'," +
	        				"'codunieje':'"+reSEP.get('coduniadm')+"','codestpro1':'"+reSEP.get('codestpro1')+"'," +
	        				"'codestpro2':'"+reSEP.get('codestpro2')+"','codestpro3':'"+reSEP.get('codestpro3')+"'," +
	        				"'codestpro4':'"+reSEP.get('codestpro4')+"','codestpro5':'"+reSEP.get('codestpro5')+"'," +
	        				"'estcla':'"+reSEP.get('estcla')+"','codfuefin':'"+reSEP.get('codfuefin')+"'}";
	        		}
	        		else{
	        			cadjson +=",{'numsolcot':'"+numsolcot+"','numsol':'"+reSEP.get('numsol')+"'," +
	        				"'codunieje':'"+reSEP.get('coduniadm')+"','codestpro1':'"+reSEP.get('codestpro1')+"'," +
	        				"'codestpro2':'"+reSEP.get('codestpro2')+"','codestpro3':'"+reSEP.get('codestpro3')+"'," +
	        				"'codestpro4':'"+reSEP.get('codestpro4')+"','codestpro5':'"+reSEP.get('codestpro5')+"'," +
	        				"'estcla':'"+reSEP.get('estcla')+"','codfuefin':'"+reSEP.get('codfuefin')+"'}";
	        		}
	        		numSEP++;
	        	});
	        }
	        cadjson += "]}";
			
			try {
				var objjson = Ext.util.JSON.decode(cadjson);
				if (typeof(objjson) == 'object') {
					var parametros = 'ObjSon=' + cadjson;
					Ext.Ajax.request({
						url : '../../controlador/soc/sigesp_ctr_soc_solicitud_cotizacion.php',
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
								irNuevo();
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
						}//fin del success	
					});//fin del ajax request
				}
			}
			catch(e){
				alert('error'+e);
			}
		}
	}	
	if(Actualizar){
		if(Ext.getCmp('estcot').getValue()=='P' || Ext.getCmp('estcot').getValue()=='A'){
			Ext.Msg.show({
				title:'Mensaje',
				msg: 'La Solicitud de Cotización ya ha sido procesada, No puede ser modificada!!!',
				buttons: Ext.Msg.OK,
				icon: Ext.MessageBox.ERROR
			});
		}
		else{
			if(tbadministrativo){
				Ext.MessageBox.confirm('Confirmar', '&#191;Desea eliminar este registro&#63;', respuesta);
			}
			else{
				var myJSONObject = {
						"operacion":"buscarUltimoNumero" 
				};
				var ObjSon=Ext.util.JSON.encode(myJSONObject);
				var parametros ='ObjSon='+ObjSon;
				Ext.Ajax.request({
					url : '../../controlador/soc/sigesp_ctr_soc_solicitud_cotizacion.php',
					params : parametros,
					method: 'POST',
					success: function ( result, request) { 
						var codigo = result.responseText;
						if(trim(codigo)==trim(Ext.getCmp('numsolcot').getValue())){
							Ext.MessageBox.confirm('Confirmar', '&#191;Desea eliminar este registro&#63;', respuesta);
						}
						else{
							Ext.Msg.show({
								title:'Mensaje',
								msg: 'La solicitud de cotización no puede ser Eliminada, no es el último archivo registrado!!!',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.ERROR
							});
						}
					},
					failure: function ( result, request){ 
							Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
					}
				});
			}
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


