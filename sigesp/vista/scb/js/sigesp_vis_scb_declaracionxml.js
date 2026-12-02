///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 18-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista declaracion de salario y otras remuneraciones
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmSalariosRemuneraciones = null;  //instancia del formulario de declaracion de salario y otras remuneraciones
var Actualizar = null;

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                            INICIO DEL FORMULARIO DECLARACION DE SALARIO Y OTRAS REMUNERACIONES
//**********************************************************************************************************************************
	//creando store para la tipo fecha
	var desde = [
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
	
	var stdesde = new Ext.data.SimpleStore({
	//fin creando store para el combo fecha
		fields : ['etiqueta','valor'],
		data : desde
	});

	//creando objeto combo fecha
	var cmbdesde = new Ext.form.ComboBox({
		store : stdesde,
		fieldLabel : 'Desde',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'desde',
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//creando store para la tipo fecha
	var hasta = [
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
	
	var sthasta = new Ext.data.SimpleStore({
	//fin creando store para el combo fecha
		fields : ['etiqueta','valor'],
		data : hasta
	});

	//creando objeto combo fecha
	var cmbhasta= new Ext.form.ComboBox({
		store : sthasta,
		fieldLabel : 'Hasta',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'hasta',
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//creando store para la tipo año
	var año = 	[
				['2000','01'],
				['2001','02'], 
				['2002','03'],
				['2003','04'],
				['2004','05'],
				['2005','06'],
				['2006','07'],
				['2007','08'],
				['2008','09'],
				['2009','10'],
				['2010','11'],
				['2011','12'],
				['2012','13'],
				['2013','14'],
				['2014','15'],
				['2015','16'],
				['2016','17'],
				['2017','18'],
				['2018','19'],
				['2019','20'],
				['2020','21'],
				]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var staño = new Ext.data.SimpleStore({
	//fin creando store para el combo año
		fields : ['etiqueta','valor'],
		data : año
	});

	//creando objeto combo año
	var cmbaño = new Ext.form.ComboBox({
		store : staño,
		fieldLabel : 'Año',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'año',
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmSalariosRemuneraciones = new Ext.FormPanel({
	applyTo: 'formulario',
	width: 750,
	height: 140,
	title: "<H1 align='center'>Delaraci&#243;n de Salario y Otras Remuneraciones</H1>",
	frame: true,
	autoScroll: true,
	style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
	items: [{
			xtype:"fieldset", 
			style: 'position:absolute;left:10px;top:5px',
			border:true,
			width: 715,
			cls :'fondo',
			height: 95,
			items: [{
					style:'position:absolute;left:310px;top:10px',
					layout:"column",
					border:false,
					items: [{
							xtype:'label',
							style:'font-weight:bold;border:none;align:center;',
							text:'Fecha de Período',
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
							items: [cmbdesde]
						}]
					},
					{
					style:'position:absolute;left:475px;top:30px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:50,
							items: [cmbhasta]
						}]
					},
					{
					style:'position:absolute;left:255px;top:60px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:50,
							items: [cmbaño]
						}]
					}]	
	 		}]
	});		
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
//funcion para validar si dentro del catalogo de banco se ha seleccionado alguna entidad bancaria
	function validarCatalogoBanco()
	{
		var unidadOk = true;
		if(Ext.getCmp('codban').getValue()==''){
			unidadOk = false;
		}
		
		return unidadOk;
	}
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
function irCancelar(){
	limpiarFormulario(frmSalariosRemuneraciones);
}

function irNuevo(){
	limpiarFormulario(frmSalariosRemuneraciones);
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
		formulario:frmSalariosRemuneraciones,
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
		cadjson      = getItems(frmSalariosRemuneraciones,'incluir','N',null,null);
	} 
    else {
    	cadjson      = getItems(frmSalariosRemuneraciones,'actualizar','N',null,null);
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
						limpiarFormulario(frmSalariosRemuneraciones);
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
			var cadjson = getItems(frmSalariosRemuneraciones,'eliminar','N',null,null);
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
								limpiarFormulario(frmSalariosRemuneraciones);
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


