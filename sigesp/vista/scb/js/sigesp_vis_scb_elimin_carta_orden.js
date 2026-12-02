///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 17-11-2012
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de eliminacion de carta orden no contabilizadas
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmElimiCarOrd = null;  //instancia del formulario de eliminacion de carta orden no contabilizables
var gridCartaOrdNoCont=null;
var Actualizar = null;
barraherramienta = true;
Ext.onReady(function(){
	
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 		INICIO DEL FORMULARIO ELIMINACION DE CARTA ORDEN
//**********************************************************************************************************************************
	//Creando el campo de carta orden no contabilizados 
	var reChequesNoCont = Ext.data.Record.create([
						{name: 'numsol'}, 			//ID INCORRECTO
						{name: 'monsol'},			//ID INCORRECTO
						{name: 'codproben'},		//ID INCORRECTO
						{name: 'fecpropag'}, 		//ID INCORRECTO
						{name: 'codban'},			//ID INCORRECTO
						{name: 'ctaban'}			//ID INCORRECTO
						]);

	var dsChequesNoCont =  new Ext.data.Store({
						reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reChequesNoCont)
					});
    						
	var cmChequesNoCont = new Ext.grid.ColumnModel([
						new Ext.grid.CheckboxSelectionModel(),
						{header: "<CENTER>Documento</CENTER>", width: 60, sortable: true, dataIndex: 'numsol'},
						{header: "<CENTER>Carta Orden</CENTER>", width: 50, sortable: true, dataIndex: 'monsol'},
						{header: "<CENTER>Concepto</CENTER>", width: 50, sortable: true, dataIndex: 'codproben'},
						{header: "<CENTER>Monto</CENTER>", width: 40, sortable: true, dataIndex: 'fecpropag'},
						{header: "<CENTER>Fecha</CENTER>", width: 40, sortable: true, dataIndex: 'codban'},
						{header: "<CENTER>Proveedor / Beneficiario</CENTER>", width: 70, sortable: true, dataIndex: 'ctaban'},
						{header: "<CENTER>Nombre Proveedor / Beneficiario</CENTER>", width: 90, sortable: true, dataIndex: 'ctaban'}
					]);

	//creando datastore y columnmodel para la grid de carta orden no contabilizados
	 gridCartaOrdNoCont = new Ext.grid.EditorGridPanel({
	 		width:900,
	 		height:250,
			frame:true,
			title:"<H1 align='center'>Carta Orden No Contabilizadas</H1>",
			style: 'position:absolute;left:20px;top:190px',
			autoScroll:true,
     		border:true,
     		ds: dsChequesNoCont,
       		cm: cmChequesNoCont,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------	 
//********************************************************************************************************************************
//Creacion del formulario
	var Xpos = ((screen.width/2)-(475));
	frmElimiCarOrd = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 950,
		height: 500,
		title: "<H1 align='center'>Eliminaci&#243;n de Carta Orden no Contabilizada</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
		items: [{
				style:'position:absolute;left:30px;top:15px',
				layout:"column",
				defaults:{border: false},
				items: [{
						layout:"form",
						border:false,
						labelWidth:70,
						items: [{
								xtype:'textfield',
								labelSeparator:'',
								fieldLabel:'Documento',
								name:'documento',
								id:'documento',		//ID INCORRECTO									
								width: 150,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
							}]
					}]
				},
				{
				style:'position:absolute;left:30px;top:45px',
				layout:"column",
				defaults:{border: false},
				items: [{
						layout:"form",
						border:false,
						labelWidth:70,
						items: [{
								xtype:'textfield',
								labelSeparator:'',
								fieldLabel:'Carta Orden',
								name:'cartaorden',
								id:'carord',		//ID INCORRECTO									
								width: 150,
								binding:true,
								hiddenvalue:'',
								defaultvalue:'',
								autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"}
							}]
					}]
				},
				{
				style:'position:absolute;left:30px;top:75px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						labelWidth:70,
						items: [{
								 xtype:"datefield",
								 labelSeparator:'',
								 fieldLabel:'Desde',
								 name:'fechadesde',
								 id:'fecdes',			//ID INCORRECTO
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
				style:'position:absolute;left:302px;top:75px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						labelWidth:70,
						items: [{
								 xtype:"datefield",
								 labelSeparator:'',
								 fieldLabel:'Hasta',
								 name:'fechahasta',
								 id:'fechas',			//ID INCORRECTO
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
				style:'position:absolute;left:-50px;top:110px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						labelWidth:150,
						items:[{
								xtype:"radiogroup",
								labelSeparator:'',
								columns: [150, 150],
								id:'codproben',		
								binding:true,
								items: [{
										boxLabel: "Proveedor", 
										name: "rbstipopb",
										id:'rbprov',
										inputValue: 'P', 
										listeners:{	
											'check': function (checkbox, checked) 
											{
												if(checked)
												{
													alert("AQUI VA EL FILTRADO POR PROVEEDORES");
												}
											}
										}
										},
										{
										boxLabel: "Beneficiario", 
										name: "rbstipopb",
										id:'rbbene',
										inputValue: 'B',
										listeners:{	
											'check': function (checkbox, checked) 
											{
												if(checked)
												{
													alert("AQUI VA EL FILTRADO POR BENEFICIARIOS");
												}
											}
										}
										}]
								}]
						}]
				},
				{
				style:'position:absolute;left:105px;top:150px',
				layout:"column",
				border:false,
				items: [{
						layout:"form",
						border:false,
						items: [{
								 xtype:"button",
								 text:'Cargar Cartas Orden',
								 id:'btnaceptar',
								 iconCls:'bmenuaceptar',
								 handler: function(){
									  if ((Ext.getCmp('rbprov').getValue()=='') && (Ext.getCmp('rbbene').getValue()==''))
									  {
										  Ext.Msg.show({
														title: 'Mensaje',
														msg: "Seleccione el tipo de destino (Proveedor/Benefciario)",
														buttons: Ext.Msg.OK,
														icon: Ext.MessageBox.INFO
														});
									  }
										alert("AQUI SE CARGA LA GRID FILTRADA POR PROVEEDOR O BENEFICIARIO");
								}
							}]
						}]
				},gridCartaOrdNoCont]
	});			
	irNuevo();
});
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
function irCancelar(){
	limpiarFormulario(frmElimiCarOrd);
	gridCartaOrdNoCont.store.removeAll();

}

function irNuevo(){
	limpiarFormulario(frmElimiCarOrd);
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
		formulario:frmElimiCarOrd,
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
		cadjson      = getItems(frmElimiCarOrd,'incluir','N',null,null);
	} 
    else {
    	cadjson      = getItems(frmElimiCarOrd,'actualizar','N',null,null);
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
						limpiarFormulario(frmElimiCarOrd);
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
			var cadjson = getItems(frmElimiCarOrd,'eliminar','N',null,null);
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
								limpiarFormulario(frmElimiCarOrd);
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