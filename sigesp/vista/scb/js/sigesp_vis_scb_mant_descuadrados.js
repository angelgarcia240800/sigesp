///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 16-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de movimientos descuadrados
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmMovimientosDescuadrados = null;  //instancia del formulario de movimientos descuadrados
var Actualizar = null;
barraherramienta = true;
Ext.onReady(function(){
	
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 			INICIO DEL FORMULARIO MOVIMIENTOS DESCUADRADOS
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
				altoformbus:100,
				anchogrid: 450,
				altogrid: 400,
				anchoven: 500,
				altoven: 400,
				datosgridcat: dsbanco,
				colmodelocat: cmbanco,
				rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_progpago.php',
				parametros: "ObjSon={'operacion': 'catalogo_banco'}",
				arrfiltro:[{etiqueta:'C&#243;digo',id:'codiban',valor:'codban'},
						   {etiqueta:'Nombre',id:'nombban',valor:'nomban'}],
				posicion:'position:absolute;left:15px;top:0px',
				tittxt:'Banco',
				idtxt:'codban',
				campovalue:'codban',
				anchoetiquetatext:100,
				anchotext:150,
				anchocoltext:0.35,
				idlabel:'nomban',
				labelvalue:'nomban',
				anchocoletiqueta:0.65,
				anchoetiqueta:300,
				tipbus:'L',
				binding:'C',
				hiddenvalue:'',
				defaultvalue:'',
				allowblank:true
			});
	//fin componente para el campo banco
//----------------------------------------------------------------------------------------------------------------------------------	
	//Creando el campo de cuentas de bancos 
	var ctabanco = Ext.data.Record.create([
					{name: 'ctaban'},
					{name: 'dencta'},
					{name: 'sc_cuenta'},
					{name: 'denominacion'},
					{name: 'nomban'},
					{name: 'codtipcta'},
					{name: 'nomtipcta'},
					{name: 'fecapr'},
					{name: 'feccie'},
					{name: 'estact'},
					{name: 'codban'}
			]);
	
	var dsctabanco = new Ext.data.Store({
					 	reader: new Ext.data.JsonReader({
					 	root: 'raiz',             
					 	id: "id"},ctabanco)
	  			});
						
	var cmctabanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 30, sortable: true, dataIndex: 'ctaban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 45, sortable: true, dataIndex: 'dencta'},
						{header: "<H1 align='center'>Tipo</H1>", width: 25, sortable: true, dataIndex: 'nomtipcta' },
						{header: "<H1 align='center'>Contable</H1>", width: 35, sortable: true, dataIndex: 'sc_cuenta'},
						{header: "<H1 align='center'>Descripci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'denominacion'},
						{header: "<H1 align='center'>Apertura</H1>", width: 35, sortable: true, dataIndex: 'fecapr'}
				]);
	//fin creando datastore y columnmodel para el catalogo de cuentas de bancos 
	
	//componente campocatalogo para el campo cuentas de bancos
	cmbctabanco = new com.sigesp.vista.comCampoCatalogo({
					titvencat: "<H1 align='center'>Cat&#225;logo de Cuentas de Bancos</H1>",
					id:'catalagocuenta',
					anchoformbus: 650,
					altoformbus:130,
					anchogrid: 650,
					altogrid: 400,
					anchoven: 700,
					altoven: 400,
					datosgridcat: dsctabanco,
					colmodelocat: cmctabanco,
					rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_progpago.php',
					parametros: "ObjSon={'operacion': 'catalogo_ctabanco'",
					arrfiltro:[{etiqueta:'C&#243;digo',id:'ctasban',valor:'ctaban'},
							   {etiqueta:'Nombre',id:'densban',valor:'dencta'}],
					posicion:'position:absolute;left:15px;top:30px',
					tittxt:'Cuenta',
					idtxt:'ctaban',
					campovalue:'ctaban',
					anchoetiquetatext:100,
					anchotext:150,
					anchocoltext:0.35,
					idlabel:'dencta',
					labelvalue:'dencta',
					anchocoletiqueta:0.65,
					anchoetiqueta:300,
					tipbus:'P',
					binding:'C',
					arrtxtfiltro:['codban'],
					hiddenvalue:'',
					defaultvalue:'',
					allowblank:true,
					validarMostrar:1,
					fnValidarMostrar: validarCatalogoBanco,
					msjValidarMostrar: 'Debe seleccionar el Banco asociado a la Cuenta'
		});
	//fin componente para el campo cuentas de bancos 
//----------------------------------------------------------------------------------------------------------------------------------	  
	var operacion = [
					['Todos','TD'], 
					['Nota Crédito','NC'],
					['Nota Débito','ND'], 
					['Cheque','CH'],
					['Retiro','RE'],
					['Depósito','DP']
					];	// arreglo que contiene los Documentos que se pueden controlar
	
	var stoperacion = new Ext.data.SimpleStore({
		fields : [ 'etiqueta' , 'valor' ],
		data : operacion
	});
	
	var cmbtipoperacion = new Ext.form.ComboBox({
		store:stoperacion,
		fieldLabel:'Operaci&#243;n',
		labelSeparator:'',
		editable:false,
		emptyText:'--- Seleccione ---',
		displayField:'etiqueta',
		valueField:'valor',
		id:'codope',
		width:150,
		typeAhead:true,
		triggerAction:'all',
		forceselection:true,
		binding:true,
		mode:'local',
		hiddenvalue:'',
		defaultvalue:''
	});
	//fin creando store para el combo tipo operacion
//----------------------------------------------------------------------------------------------------------------------------------
	//creando store para el estatus
	var ordenar = [
				  ['Documento','D'],
				  ['Fecha','F'],
				  ['Banco','B'],
				  ['Cuenta','C'], 
                  ['Operación','O']
                  ]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var stordenar = new Ext.data.SimpleStore({
		fields : ['etiqueta','valor'],
		data : ordenar
	});
	//fin creando store para el combo estatus

	//creando objeto combo estatus
	var cmbordenar = new Ext.form.ComboBox({
		store : stordenar,
		fieldLabel : 'Ordenar',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'codord',
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmMovimientosDescuadrados = new Ext.FormPanel({
	applyTo: 'formulario',
	width: 750,
	height: 210,
	title: "<H1 align='center'>Listado de Documentos Descuadrados</H1>",
	frame: true,
	style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
	items: [{
			xtype:"fieldset", 
	    	style: 'position:absolute;left:10px;top:5px',
	    	border:true,
	    	width: 720,
	    	cls :'fondo',
	    	height: 165,
			items: [
					cmbbanco.fieldsetCatalogo,
					cmbctabanco.fieldsetCatalogo,
					{
					style:'position:absolute;left:25px;top:70px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [cmbtipoperacion]
						}]
					},
					{
					style:'position:absolute;left:25px;top:100px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [{
									 xtype:"datefield",
									 labelSeparator:'',
									 fieldLabel:'Desde',
									 name:'fechades',
									 id:'fecdes',
									 value: new Date().format('Y-m-d'),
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
					style:'position:absolute;left:470px;top:100px',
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
									 name:'fechahas',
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
					},
					{
					style:'position:absolute;left:25px;top:130px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:100,
							items: [cmbordenar]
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
		if(Ext.getCmp('codban').getValue()=='')
		{
			unidadOk = false;
		}
		
		return unidadOk;
	}
//----------------------------------------------------------------------------------------------------------------------------------
function irCancelar()
{
	limpiarFormulario(frmMovimientosDescuadrados);

}

function irNuevo()
{
	limpiarFormulario(frmMovimientosDescuadrados);
}

function irImprimir()
{
	codban2 = Ext.getCmp('codban').getValue();
	nomban2 = Ext.getCmp('nomban').getValue();
	ctaban2 = Ext.getCmp('ctaban').getValue();
	codope2 = Ext.getCmp('codope').getValue();
	var fecdes2 = Ext.getCmp('fecdes').getValue();
	var fechas2 = Ext.getCmp('fechas').getValue();
	codord2 =  Ext.getCmp('codord').getValue();

	fecdes2= fecdes2.format(Date.patterns.fechacorta);
	fechas2= fechas2.format(Date.patterns.fechacorta);
	compara=ue_comparar_intervalo(fecdes2, fechas2);
		
	if (compara)
	{
		if((codban2 == '') || (ctaban2 == '') || (nomban2 == ''))
		{
			Ext.Msg.show({
						  title:'Mensaje',
						  msg:'Debe establecer el Código del Banco y Número de Cuenta Bancaria para realizar la Impresión',
						  buttons: Ext.Msg.OK,
						  icon: Ext.MessageBox.INFO
						  });
		}
		else
		{
			var JSONObject = 
			{
			  'codban' : codban2,
			  'nomban' : nomban2,
			  'ctaban' : ctaban2,
			  'codope' : codope2,
			  'fecdes' : fecdes2,
			  'fechas' : fechas2,
			  'codord' : codord2	
			}
			var ObjSon = JSON.stringify(JSONObject);
			window.open("reportes/sigesp_scb_rpp_descuadrados_pdf.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
		}
	}
	else
	{
		Ext.Msg.show({
			title:'Mensaje',
			msg:'Fecha Desde debe ser menor que Fecha Hasta',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.INFO
			});
	}
}

