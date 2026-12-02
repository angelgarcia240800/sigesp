///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 18-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de comprobante de retencion de impuesto municipal
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmCmpRetImpuestoMun = null;  //instancia del formulario de comprobante de retencion de impuesto municipal
var gridCmpRetMun = null;
var Actualizar = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_comp_ret_mun.php'; //ruta del controlador

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 				INICIO DEL FORMULARIO PERIODO
//**********************************************************************************************************************************
	//creando store para la tipo fecha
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
	//fin creando store para el combo fecha
		fields : ['etiqueta','valor'],
		data : fecha
	});

	//creando objeto combo fecha
	var cmbfecha = new Ext.form.ComboBox({
		store : stfecha,
		fieldLabel : 'Mes',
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
	//Creando el campo de solicitudes a programar 
	var reCmpRetMun = Ext.data.Record.create([
					{name: 'numcom'}, 
					{name: 'codsujret'},
					{name: 'nomsujret'},			
					{name: 'dirsujret'}, 
					{name: 'rif'}
					]);

	var dsCmpRetMun = new Ext.data.Store({
					reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reCmpRetMun)
					});
    						
	var cmCmpRetMun = new Ext.grid.ColumnModel([
					new Ext.grid.CheckboxSelectionModel(),
					{header: "<CENTER>Comprobante</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'numcom'},
					{header: "<CENTER>C&#243;digo / C&#233;dula</CENTER>", align: 'center', width: 60, sortable: true, dataIndex: 'codsujret'},
					{header: "<CENTER>Nombre</CENTER>", align: 'center', width: 60, sortable: true, dataIndex: 'nomsujret'},
					{header: "<CENTER>Direcci&#243;n</CENTER>", align: 'center', width: 80, sortable: true, dataIndex: 'dirsujret'},
					{header: "<CENTER>R.I.F.</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'rif'},
					]);

	//creando datastore y columnmodel para la grid de solicitudes a programar
	 gridCmpRetMun = new Ext.grid.EditorGridPanel({
	 		width:715,
	 		height:230,
			frame:true,
			title:"<H1 align='center'>Comprobantes de Retenci&#243;n Municipal</H1>",
			style: 'position:absolute;left:10px;top:120px',
			autoScroll:true,
     		border:true,
     		ds: dsCmpRetMun,
       		cm: cmCmpRetMun,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------	 
	//creacion del formulario de datos de periodo
	var frmPeriodo = new Ext.form.FieldSet({
				    	title:"Per&#237;odo",
						style: 'position:absolute;left:10px;top:10px',
						border:true,
						width: 715,
						cls :'fondo',
						height: 95,
						items: [{
								style:'position:absolute;left:100px;top:15px',
								layout:"column",
								border:false,
								items: [{
										layout:"form",
										border:false,
										labelWidth:50,
										items: [cmbfecha]
									}]
								},
								{				
								style:'position:absolute;left:420px;top:15px',
								layout:"column",
								border:false,
								items: [{
										layout:"form",
										border:false,
										labelWidth:50,
										items: [{
												xtype:"textfield",
												labelSeparator:'',
												fieldLabel:'Año',
												name:'año',
												id:'fecano',
												value: new Date().format('Y'),
												width:150,
												binding:true,
												hiddenvalue:'',
												defaultvalue:'',
												allowBlank:true,
												autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
										}]
								},
								{
								style:'position:absolute;left:25px;top:45px',
								layout:"column",
								border:false,
								items: [{
										layout:"form",
										border:false,
										items: [{
												 xtype:"button",
												 text:'Cargar Movimientos',
												 id:'btnaceptar',
												 iconCls:'bmenuaceptar',
												 handler: function(){
													  if(Ext.getCmp('fecmes').getValue()=='')
													  {
														  Ext.Msg.show({
															title:'Mensaje',
															msg:'Seleccione los parámetros de búsqueda',
															buttons: Ext.Msg.OK,
															icon: Ext.MessageBox.INFO
															});
													  }
													  else
													  {
														obtenerMensaje('procesar','','Buscando Datos');
														var fecmes2 = Ext.getCmp('fecmes').getValue();
														var fecano2 = Ext.getCmp('fecano').getValue();
														
														var JSONObject = {
															'operacion' : 'buscar_datos','fecmes':fecmes2,'fecano':fecano2
																			}
														var ObjSon = JSON.stringify(JSONObject);
														var parametros = 'ObjSon='+ObjSon; 
														Ext.Ajax.request({
															url : ruta,
															params : parametros,
															method: 'POST',
															success: function ( resultado, request)
															{
																Ext.Msg.hide();
																var datos = resultado.responseText;
																var objetoDatosGrid = eval('(' + datos + ')');
																if(objetoDatosGrid!='')
																{
																	gridCmpRetMun.store.loadData(objetoDatosGrid);
																}
															}	
														});
													}
												}
												}]
										}]
								}]
	 				
	});			
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 	INICIO DEL FORMULARIO COMPROBANTE DE RETENCION DE IMPUESTO MUNICIPAL
//**********************************************************************************************************************************
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmCmpRetImpuestoMun = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 750,
		height: 385,
		title: "<H1 align='center'>Comprobantes de Retenci&#243;n de Impuesto Municipal</H1>",
		frame: true,
		autoScroll: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
		items: [
				frmPeriodo,gridCmpRetMun
				]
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
function irImprimir()
{
	var cadjson = '';
	fecmes2 = Ext.getCmp('fecmes').getValue();
	fecano2 = Ext.getCmp('fecano').getValue();
		
	var arrDocumentos = gridCmpRetMun.getSelectionModel().getSelections(); 
	var total = arrDocumentos.length;
	
	if(total > 0)
	{
		for (i=0; i < total; i++)
		{
			if(i==0)
			{
				cadjson = arrDocumentos[i].get('numcom');
			}
			else
			{
				cadjson +="-"+arrDocumentos[i].get('numcom');
			}
		}
		var JSONObject = 
		{
		  'arregloDocumentos' : cadjson,
		  'fecmes' : fecmes2,
		  'fecano' : fecano2
		}
		var ObjSon = JSON.stringify(JSONObject);
		window.open("reportes/sigesp_scb_rpp_comp_ret_mun_pdf.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
	}
	else
	{
		Ext.Msg.show({
		  title:'Mensaje',
		  msg:'Debe seleccionar al menos un documento',
		  buttons: Ext.Msg.OK,
		  icon: Ext.MessageBox.INFO
		  });
	}
}
