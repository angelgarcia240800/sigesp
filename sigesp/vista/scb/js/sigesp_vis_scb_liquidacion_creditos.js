///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 17-11-2012
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de desprogramacion de pagos
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmLiquidacionCred = null;  //instancia del formulario de desprogramacion de pagos
var gridDetaPresu=null;
var gridDetaConta=null;
var Actualizar = null;
barraherramienta = true;
Ext.onReady(function(){
	
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 			INICIO DEL FORMULARIO LIQUIDACION DE CREDITOS
//**********************************************************************************************************************************
	//Creando el campo de banco 
	var banco = Ext.data.Record.create([
						{name: 'codban'},
						{name: 'nomban'},
						{name: 'codemp'},
						{name: 'dirban'},
						{name: 'telban'},
						{name: 'conban'},
						{name: 'movcon'},
						{name: 'esttesnac'},
						{name: 'codsudeban'}
				]);
	
	var dsbanco = new Ext.data.Store({
				  	reader: new Ext.data.JsonReader({
				  	root: 'raiz',             
				  	id: "id"},banco)
	  			});
						
	var cmbanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'codban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'nomban'}
				]);
	//fin creando datastore y columnmodel para el catalogo de bancos 
	
	//componente campocatalogo para el campo banco
	cmbbanco = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Bancos</H1>",
		id: 'catalogobanco',
		anchoformbus: 450,
		altoformbus:130,
		anchogrid: 450,
		altogrid: 400,
		anchoven: 500,
		altoven: 400,
		datosgridcat: dsbanco,
		colmodelocat: cmbanco,
//		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_conciliacion.php',
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_progpago.php',
//		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
		parametros: "ObjSon={'operacion': 'catalogo_banco'}",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'codiban',valor:'codban'},
		           {etiqueta:'Nombre',id:'nombban',valor:'nomban'}],
       posicion:'position:absolute;left:15px;top:10px',
       tittxt:'Banco',
       idtxt:'codban',
       campovalue:'codban',
       anchoetiquetatext:100,
       anchotext:150,
       anchocoltext:0.45,
       idlabel:'nomban',
       labelvalue:'nomban',
       anchocoletiqueta:0.55,
       anchoetiqueta:300,
       tipbus:'P',
       binding:'C',
       anchofieldset: 600,
       hiddenvalue:'',
       defaultvalue:'',
       allowblank:true
	});
	//fin componente para el campo banco
//----------------------------------------------------------------------------------------------------------------------------------	
	//Creando el campo de cuentas de bancos 
	var ctabanco = Ext.data.Record.create([
						{name: 'codban'},
						{name: 'ctaban'},
						{name: 'codemp'},
						{name: 'codtipcta'},
						{name: 'ctabanext'},
						{name: 'dencta'},
						{name: 'sc_cuenta'},
						{name: 'fecapr'},
						{name: 'feccie'},
						{name: 'estact'},
						{name: 'ctaserext'}
				]);
	
	var dsctabanco = new Ext.data.Store({
					 	reader: new Ext.data.JsonReader({
					 	root: 'raiz',             
					 	id: "id"},ctabanco)
	  			});
						
	var cmctabanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 30, sortable: true, dataIndex: 'ctaban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 45, sortable: true, dataIndex: 'dencta'},
						{header: "<H1 align='center'>Tipo</H1>", width: 25, sortable: true, dataIndex: 'codtipcta' },
						{header: "<H1 align='center'>Contable</H1>", width: 35, sortable: true, dataIndex: 'sc_cuenta'},
						{header: "<H1 align='center'>Descrpci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'ctabanext'}, //DATO INCORRECTO
						{header: "<H1 align='center'>Apertura</H1>", width: 35, sortable: true, dataIndex: 'fecapr'}
				]);
	//fin creando datastore y columnmodel para el catalogo de cuentas de bancos 
	
	//componente campocatalogo para el campo cuentas de bancos
	cmbctabanco = new com.sigesp.vista.comCampoCatalogo({
		titvencat: "<H1 align='center'>Cat&#225;logo de Cuentas de Bancos</H1>",
		id:'catalagocuenta',
		anchoformbus: 570,
		altoformbus:130,
		anchogrid: 570,
		altogrid: 400,
		anchoven: 600,
		altoven: 400,
		datosgridcat: dsctabanco,
		colmodelocat: cmctabanco,
		rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_movimientobanco.php',
		parametros: "ObjSon={'operacion': 'catalogo_ctabanco'}",
		arrfiltro:[{etiqueta:'C&#243;digo',id:'ctasban',valor:'ctaban'},
		           {etiqueta:'Nombre',id:'densban',valor:'dencta'}],
       posicion:'position:absolute;left:15px;top:38px',
       tittxt:'Cuenta',
       idtxt:'ctaban',
       campovalue:'ctaban',
       anchoetiquetatext:100,
       anchotext:150,
       anchocoltext:0.45,
       idlabel:'dencta',
       labelvalue:'dencta',
       anchocoletiqueta:0.55,
       anchoetiqueta:300,
       tipbus:'P',
       binding:'C',
       anchofieldset: 600,
       hiddenvalue:'',
       defaultvalue:'',
       allowblank:true,
       validarMostrar:1,
       fnValidarMostrar: validarCatalogoBanco,
       msjValidarMostrar: 'Debe seleccionar el Banco asociado a la Cuenta'
	});
	//fin componente para el campo cuentas de bancos 
//----------------------------------------------------------------------------------------------------------------------------------	  
	//Creando el campo de solicitudes a detalle presupuestario 
	var reDetaPresu = Ext.data.Record.create([
						{name: 'cuenta'}, 			//ID INCORRECTO	
						{name: 'nombre'},			//ID INCORRECTO
						{name: 'estrpresu'},		//ID INCORRECTO
						{name: 'tipo'}, 			//ID INCORRECTO
						{name: 'monto'}				//ID INCORRECTO
						]);

	var dsDetaPresu =  new Ext.data.Store({
						reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetaPresu)
					});
    						
	var cmDetaPresu = new Ext.grid.ColumnModel([
						new Ext.grid.CheckboxSelectionModel(),
						{header: "<CENTER>Cuenta</CENTER>", width: 50, sortable: true, dataIndex: 'cuenta'},
						{header: "<CENTER>Denominaci&#243;n</CENTER>", width: 70, sortable: true, dataIndex: 'nombre'},
						{header: "<CENTER>Estructura Presupuestaria</CENTER>", width: 60, sortable: true, dataIndex: 'estrpresu'},
						{header: "<CENTER>Tipo</CENTER>", width: 40, sortable: true, dataIndex: 'tipo'},
						{header: "<CENTER>Monto</CENTER>", width: 40, sortable: true, dataIndex: 'monto'}

					]);

	//creando datastore y columnmodel para la grid detalle presupuestario
	 gridDetaPresu = new Ext.grid.EditorGridPanel({
	 		width:930,
	 		height:250,
			frame:true,
			title:"<H1 align='center'>Detalle Presupuestario</H1>",
			style: 'position:absolute;left:10px;top:270px',
			autoScroll:true,
     		border:true,
     		ds: dsDetaPresu,
       		cm: cmDetaPresu,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creando el campo de detalle contable 
	var reDetaConta = Ext.data.Record.create([
						{name: 'cuenta'}, 			//ID INCORRECTO	
						{name: 'nombre'},			//ID INCORRECTO
						{name: 'debhab'}, 			//ID INCORRECTO
						{name: 'monto'}				//ID INCORRECTO
						]);

	var dsDetaConta =  new Ext.data.Store({
						reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDetaConta)
					});
    						
	var cmDetaConta = new Ext.grid.ColumnModel([
						new Ext.grid.CheckboxSelectionModel(),
						{header: "<CENTER>Cuenta</CENTER>", width: 50, sortable: true, dataIndex: 'cuenta'},
						{header: "<CENTER>Denominaci&#243;n</CENTER>", width: 60, sortable: true, dataIndex: 'nombre'},
						{header: "<CENTER>Debe / Haber</CENTER>", width: 50, sortable: true, dataIndex: 'debhab'},
						{header: "<CENTER>Monto</CENTER>", width: 40, sortable: true, dataIndex: 'monto'}

					]);

	//creando datastore y columnmodel para la grid detalle contable
	 gridDetaConta = new Ext.grid.EditorGridPanel({
	 		width:930,
	 		height:250,
			frame:true,
			title:"<H1 align='center'>Detalle Contable</H1>",
			style: 'position:absolute;left:10px;top:540px',
			autoScroll:true,
     		border:true,
     		ds: dsDetaConta,
       		cm: cmDetaConta,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true}
	});
	 
	 frmdatos = new Ext.form.FieldSet({
			width: 930,
			height: 240,
			style: 'position:absolute;left:10px;top:10px',
			cls :'fondo',
			items: [
			        cmbbanco.fieldsetCatalogo,
			        cmbctabanco.fieldsetCatalogo,
			        {
					style:'position:absolute;left:25px;top:76px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'Documento',
									name:'documento',
									id:'doccheq',		//ID INCORRECTO
									width:150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
									}]
							}]
			        },
			        {
					style:'position:absolute;left:689px;top:76px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:60,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'Voucher',
									name:'voucher',
									id:'chevau',		//ID INCORRECTO
									width:150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:false
									}]
							}]
			        },
					{
					style:'position:absolute;left:25px;top:104px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [{
									 xtype:"datefield",
									 labelSeparator:'',
									 fieldLabel:'Fecha',
									 name:'fechamov',		
									 id:'fecmov',			//ID INCORRECTO	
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
					style:'position:absolute;left:689px;top:104px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:60,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'Monto',
									name:'montomov',
									id:'monto',			//ID INCORRECTO
									width:150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789');"}
									}]
							}]
					},
					{
					style:'position:absolute;left:25px;top:132px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [{
									xtype:"textfield",
									labelSeparator:'',
									fieldLabel:'Beneficiario',
									name:'bene',
									id:'bene',		//ID INCORRECTO
									width:150,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true,
									autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789');"}
									}]
							}]
					},
					{
					style:'position:absolute;left:25px;top:160px',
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
									id:'codconmov',		//LISTO
									width:774,
									binding:true,
									hiddenvalue:'',
									defaultvalue:'',
									allowBlank:true
									}]
							}]
					},
					{
					style:'position:absolute;left:798px;top:200px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 text:'Cargar Cr&#233;ditos',
									 id:'btnaceptar',
									 iconCls:'bmenuaceptar',
									 handler:CatalogoCreditosxLiquidar
								}]
							}]
					}]
		});
//----------------------------------------------------------------------------------------------------------------------------------	 
//********************************************************************************************************************************
//Creacion del formulario
	var Xpos = ((screen.width/2)-(475));
	frmLiquidacionCred = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 980,
		height: 500,
		title: "<H1 align='center'>Liquidaci&#243;n de Cr&#233;ditos</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
		items: [frmdatos,
		        gridDetaPresu,
		        gridDetaConta
		        ]
	});			
	irNuevo();
});
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
//funcion para validar si dentro del catalogo de banco se ha seleccionado alguna entidad bancaria
	function validarCatalogoBanco(){
		var unidadOk = true;
		if(Ext.getCmp('codban').getValue()==''){
			unidadOk = false;
		}
		
		return unidadOk;
	}
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoCreditosxLiquidar()
{	
	//Creando el campo de creditos por liquidar
	var credixliqui = Ext.data.Record.create([
						{name: 'cedula'},
						{name: 'nomb'},
						{name: 'concepto'},
						{name: 'monto'},
						{name: 'fecha'},
						{name: 'operacion'},
				]);
	
	var dscredixliqui = new Ext.data.Store({
					  reader: new Ext.data.JsonReader({
					  root: 'raiz',             
					  id: "id"},credixliqui)
	  			});
						
	var cmcredixliqui = new Ext.grid.ColumnModel([
          				{header: "C&#233;dula", width: 20, sortable: true,   dataIndex: 'cedula'},
          				{header: "Nombre Beneficiario", width: 20, sortable: true,   dataIndex: 'nomb'},
          				{header: "Concepto", width: 20, sortable: true,   dataIndex: 'concepto'},
          				{header: "Monto", width: 20, sortable: true,   dataIndex: 'monto'},
          				{header: "Fecha", width: 20, sortable: true,   dataIndex: 'fecha'},
          				{header: "Operaci&#243;n", width: 40, sortable: true, dataIndex: 'operacion'}
				]);
	//fin creando datastore y columnmodel para el catalogo de creditos por liquidar
	
	//componente campocatalogo para el campo creditos por liquidar
	gridBuscarCreLiq = new Ext.grid.GridPanel({
			width:550,
			height:500,
			frame:true,
			style: 'position:absolute;left:10px;top:5px',
			autoScroll:true,
			border:true,
			ds: dscredixliqui,
			cm: cmcredixliqui,
			stripeRows: true,
			viewConfig: {forceFit:true}
	});
		 
	var frmBuscarCreLiq= new Ext.FormPanel({
		width: 590,
		height: 380,
		title: "<H1 align='center'>Cr&#233;ditos por Liquidar</H1>",
		style: 'position:absolute;left:5px;top:10px',
		frame: true,
		autoScroll:false,
		items: [gridBuscarCreLiq] 		
	});
	    
	var ventanaCatalogoCreditoLiquida = new Ext.Window({
		width:600,
		height:450,
		border:false,
		modal: true,
		closable:false,
		frame:true,	
		items: [frmBuscarCreLiq],
		buttons: [{
					text:'Aceptar',  
					handler: function(){
										}
				 },
				 {
					text: 'Salir',
					handler: function(){ 
							ventanaCatalogoCreditoLiquida.destroy(); 
							}
				 }] 	
	});
	ventanaCatalogoCreditoLiquida.show();
}
//FIN DEL FORMULARIO CATALOGO CREDITOS POR LIQUIDAR//
//----------------------------------------------------------------------------------------------------------------------------------

function irCancelar(){
	limpiarFormulario(frmLiquidacionCred);
	gridDetaPresu.store.removeAll();
	gridDetaConta.store.removeAll();

}

function irNuevo(){
	limpiarFormulario(frmLiquidacionCred);
	//Ext.getCmp('codope').setValue('NC');
}

function irBuscar(){
	//Creando el campo de creditos por liquidar
	var credixliqui = Ext.data.Record.create([
          {name: 'cedula'},
          {name: 'nomb'},
          {name: 'concepto'},
          {name: 'monto'},
          {name: 'fecha'},
          {name: 'operacion'},
          ]);

	var dscredixliqui = new Ext.data.Store({
		reader: new Ext.data.JsonReader({
			root: 'raiz',             
			id: "id"},credixliqui)
	});

	var cmcredixliqui = new Ext.grid.ColumnModel([
      {header: "C&#233;dula", width: 20, sortable: true,   dataIndex: 'cedula'},
      {header: "Nombre Beneficiario", width: 20, sortable: true,   dataIndex: 'nomb'},
      {header: "Concepto", width: 20, sortable: true,   dataIndex: 'concepto'},
      {header: "Monto", width: 20, sortable: true,   dataIndex: 'monto'},
      {header: "Fecha", width: 20, sortable: true,   dataIndex: 'fecha'},
      {header: "Operaci&#243;n", width: 40, sortable: true, dataIndex: 'operacion'}
      ]);
	//fin creando datastore y columnmodel para el catalogo de creditos por liquidar

	//componente campocatalogo para el campo creditos por liquidar
	gridBuscarCreLiq = new Ext.grid.GridPanel({
		width:550,
		height:330,
		frame:true,
		style: 'position:absolute;left:10px;top:5px',
		autoScroll:true,
		border:true,
		ds: dscredixliqui,
		cm: cmcredixliqui,
		stripeRows: true,
		viewConfig: {forceFit:true}
	});

	var frmBuscarCreLiq= new Ext.FormPanel({
		width: 580,
		height: 380,
		title: "<H1 align='center'>Cr&#233;ditos por Liquidar</H1>",
		style: 'position:absolute;left:10px;top:10px',
		frame: true,
		autoScroll:false,
		items: [gridBuscarCreLiq] 		
	});

	var ventanaCatalogoCreditoLiquida = new Ext.Window({
		width:600,
		height:450,
		border:false,
		modal: true,
		closable:false,
		frame:true,	
		items: [frmBuscarCreLiq],
		buttons: [{
			text:'Aceptar',  
			handler: function(){
			}
			},
			{
			text: 'Salir',
			handler: function(){ 
				ventanaCatalogoCreditoLiquida.destroy(); 
			}
			}] 	
	});
	
	ventanaCatalogoCreditoLiquida.show();
}

function irGuardar(){
	var cadjson = '';
	if(Actualizar == null) {
		cadjson      = getItems(frmLiquidacionCred,'incluir','N',null,null);
	} 
    else {
    	cadjson      = getItems(frmLiquidacionCred,'actualizar','N',null,null);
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
						limpiarFormulario(frmLiquidacionCred);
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
			var cadjson = getItems(frmLiquidacionCred,'eliminar','N',null,null);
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
								limpiarFormulario(frmLiquidacionCred);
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

