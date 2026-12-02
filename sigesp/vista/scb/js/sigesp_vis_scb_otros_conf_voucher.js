///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 21-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista medidas de cheque voucher 
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmMedidiasChqVou = null;  //instancia del formulario medidas de cheque voucher
var Actualizar = null;

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                            		INICIO DEL FORMULARIO MEDIDAS DE CHEQUE VOUCHER
//**********************************************************************************************************************************
	var FormatoChq = 	[ 
						[ "Monto", '138,00', '6,00' ],
						[ "Proveedor / Beneficiario", '32,00', '24,00' ],
						[ "Monto en Letras (Linea 1)", '32,00', '28,00' ],
						[ "Monto en Letras (Linea 2)", '32,00', '34,00' ],
						[ "Ciudad, Día y Mes", '32,00', '0,00' ],
						[ "Año", '77,00', '43,00' ],
						[ "NO ENDOSABLE", '137,00', '65,00' ],
						[ "CADUCA A LOS ___ DÍAS", '131,00', '70,00' ]
						];
	
	var reFormatoChq = new Ext.data.ArrayReader({
		idIndex : 0
		}, 
		[{
			name : 'campo',
			type : 'string'
			}, 'x', 'y' 
		]);

	var dsFormatoChq = new Ext.data.Store( {
	data : FormatoChq,
	reader : reFormatoChq
	});
	
	var cmFormatoChq = new Ext.grid.ColumnModel( {
		columns : [{
					cls: 'red', //'background-color:#A9E2F3',
					header : "<CENTER>Campo</CENTER>",
					width: 200,
					dataIndex : 'campo',//El valor del dataIndex corresponde al definido en el Reader
					sortable : true,
        			editor: new Ext.form.TextField({})    					
					}, 
					{
					header : "<CENTER>X (mm desde el borde izquierdo)</CENTER>",
					width: 200,
					dataIndex : 'x',//El valor del dataIndex corresponde al definido en el Reader
					sortable : true,
        			editor: new Ext.form.TextField({})    					
					}, 
					{
					header : "<CENTER>Y (mm desde el borde superior)</CENTER>",
					width: 200,
					dataIndex : 'y',//El valor del dataIndex corresponde al definido en el Reader
					sortable : true,
        			editor: new Ext.form.TextField({})    					
					}]
	});
	
	var gridFormatoChq = new Ext.grid.EditorGridPanel({
	frame : true,
	style: 'background-color:#A9E2F3;position:absolute;left:50px;top:20px',
	//'background-color:#A9E2F3',
	width : 620,
	height : 350,
	ds : dsFormatoChq,//El store definido previamente.
	cm : cmFormatoChq,//El modelado de columnas.
	enableColLock:false
	});
//----------------------------------------------------------------------------------------------------------------------------------
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmMedidiasChqVou = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 750,
		height: 440,
		title: "<H1 align='center'>Configuraci&#243;n del Formato del Cheque Voucher</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
		items: [{
				xtype:"fieldset", 
		    	style: 'position:absolute;left:10px;top:5px',
		    	border:true,
		    	width: 720,
		    	cls :'fondo',
		    	height: 390,
				items: [gridFormatoChq]
		 		}]
		});		
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
function irCancelar(){
	limpiarFormulario(frmMedidiasChqVou);
}

function irNuevo(){
	limpiarFormulario(frmMedidiasChqVou);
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
		formulario:frmMedidiasChqVou,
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
		cadjson      = getItems(frmMedidiasChqVou,'incluir','N',null,null);
	} 
    else {
    	cadjson      = getItems(frmMedidiasChqVou,'actualizar','N',null,null);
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
						limpiarFormulario(frmMedidiasChqVou);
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
			var cadjson = getItems(frmMedidiasChqVou,'eliminar','N',null,null);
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
								limpiarFormulario(frmMedidiasChqVou);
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


