///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 18-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de comprobante de retencion 1x1000
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmRetenciones1x1000 = null;  //instancia del formulario de comprobante de retencion 1x1000
var Actualizar = null;
var gridDocumentos = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_retenciones_1x1000.php'; //ruta del controlador
var fechaPrimera = obtenerPrimerDiaMes();

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 	INICIO DEL FORMULARIO COMPROBANTE DE RETENCION 1x1000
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
	var reDocumentos = Ext.data.Record.create([
						{name: 'numcom'}, 
						{name: 'fecrep'},
						{name: 'nomsujret'}
						]);

	var dsDocumentos =  new Ext.data.Store({
						reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reDocumentos)
					});
    						
	var cmDocumentos = new Ext.grid.ColumnModel([
						new Ext.grid.CheckboxSelectionModel(),
						{header: "<CENTER>N&#186; Comprobante</CENTER>", align: 'center', width: 40, sortable: true, dataIndex: 'numcom'},
						{header: "<CENTER>Fecha</CENTER>", align: 'center', width: 30, sortable: true, dataIndex: 'fecrep'},
						{header: "<CENTER>Proveedor / Beneficiario</CENTER>", align: 'center', width: 80, sortable: true, dataIndex: 'nomsujret'}
					]);

	//creando datastore y columnmodel para la grid de solicitudes a programar
	 gridDocumentos = new Ext.grid.EditorGridPanel({
	 		width:715,
	 		height:220,
			frame:true,
			title:"<H1 align='center'>Comprobantes de Retenci&#243;n 1x1000</H1>",
			style: 'position:absolute;left:10px;top:200px',
			autoScroll:true,
     		border:true,
     		ds: dsDocumentos,
       		cm: cmDocumentos,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmRetenciones1x1000 = new Ext.FormPanel({
	applyTo: 'formulario',
	width: 750,
	height: 450,
	title: "<H1 align='center'>Reporte de Retenciones 1x1000</H1>",
	frame: true,
	style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
	items: [{
			xtype:"fieldset", 
			style: 'position:absolute;left:12px;top:10px',
			border:true,
			width: 715,
			cls :'fondo',
			height: 170,
			items: [{
					style:'position:absolute;left:110px;top:15px',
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
									disabled:true,
									allowBlank:true
								}]
							}]
					},
					{
					xtype:"fieldset", 
					title:'',
					style:'position:absolute;left:25px;top:50px',
					border:true,
					width:665,
					height:70,
					items: [{
							style:'position:absolute;left:300px;top:10x',
							layout:"column",
							border:false,
							items: [{
									xtype:'label',
									style:'font-weight:bold;border:none;align:center;',
									text:'Rango de Fecha',
									id:'lblcp',
									width:100		
								}]
							},
							{
							style:'position:absolute;left:25px;top:30px',
							layout:"column",
							border:false,
							items: [{
									layout:"form",
									border:false,
									labelWidth:50,
									items: [{
											 xtype:"datefield",
											 labelSeparator:'',
											 fieldLabel:'Desde',
											 name:'fechadesde',
											 id:'fecdes',
											 value: fechaPrimera,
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
							style:'position:absolute;left:440px;top:30px',
							layout:"column",
							border:false,
							items: [{
									layout:"form",
									border:false,
									labelWidth:50,
									items: [{
											 xtype:"datefield",
											 labelSeparator:'',
											 fieldLabel:'Hasta',
											 name:'fechahasta',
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
							}]
					},
					{
					style:'position:absolute;left:555px;top:133px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							items: [{
									 xtype:"button",
									 text:'Buscar Documentos',
									 id:'btnbuuscar',
									 iconCls:'menubuscar',
									 handler: function(){
										  var fecmes2 = Ext.getCmp('fecmes').getValue();
										  var fecano2 = Ext.getCmp('fecano').getValue();
										  var fecdes3 = Ext.getCmp('fecdes').getValue().format('m');
										  var fechas3 = Ext.getCmp('fechas').getValue().format('m');
										  if((fecdes3 != fecmes2) && (fechas3 != fecmes2)) 
										  {
											Ext.Msg.show({
											title:'Mensaje',
											msg:'El Rango de Fecha debe coincidir con el Mes del Periodo Fiscal seleccionado',
											buttons: Ext.Msg.OK,
											icon: Ext.MessageBox.INFO
											});
										  }
										  else
										  {
											obtenerMensaje('procesar','','Buscando Datos');
																											
											var fecdes2 = Ext.getCmp('fecdes').getValue();
											var fechas2 = Ext.getCmp('fechas').getValue();
											
											fecdes2= fecdes2.format(Date.patterns.fechacorta);
											fechas2= fechas2.format(Date.patterns.fechacorta);
											compara=ue_comparar_intervalo(fecdes2, fechas2);
											
											if (compara)
											{
												var JSONObject = {
													'operacion' : 	'buscar_datos','fecmes':fecmes2,'fecano':fecano2,
																	'fecdes':fecdes2,'fechas':fechas2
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
															gridDocumentos.store.loadData(objetoDatosGrid);
														}
													}	
												});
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
										}
									}]
							}]
					}]
	 		},gridDocumentos]
	});
	ValidacionSeguridad();
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************
	function ValidacionSeguridad()
	{
		var arregloJson = "{'operacion':'validar_seguridad'}";
		validar= eval('(' + arregloJson + ')');
		ObjSon=Ext.util.JSON.encode(validar);
		parametros = 'ObjSon='+ObjSon;
		Ext.Ajax.request({
		url : ruta,
		params : parametros,
		method: 'POST',
		success: function ( resultado, request )
		{ 
			datos = resultado.responseText;
			switch(datos)
			{
				case '0': 
						Ext.Msg.show({
							title:'Mensaje',
							msg: 'Este Reporte esta configurado para ser generado en el Modulo Cuentas Por Pagar',
							buttons: Ext.Msg.OK,
							icon: Ext.MessageBox.WARNING,
							fn: function ()
							{	
								location.href='sigesp_vis_scb_inicio.html';
							}
						});
				break;
			}
		},
		failure: function ( result, request)
		{ 
			Ext.MessageBox.alert('Error','Ha ocurrido un error en la operaci&#243;n, por favor intente de nuevo'); 
		} 
		});
	}
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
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

