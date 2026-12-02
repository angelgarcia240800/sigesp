///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 15-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de disponibilidad financiera
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmDisponibilidad = null;  //instancia del formulario de disponibilidad financiera
var gridBancos=null;
var Actualizar = null;
var objetoBancos = "";
var disp_finan2 = '';
var ruta ='../../controlador/scb/sigesp_ctr_scb_disponibilidad.php'; //ruta del controlador

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                                 	INICIO DEL FORMULARIO DISPONIBILIDAD FINANACIERA
//**********************************************************************************************************************************
	//Creando el campo de solicitudes a programar 
	var reBancos = Ext.data.Record.create([
						{name: 'codban'}, 
						{name: 'nomban'}			
						]);

	var dsBancos =  new Ext.data.Store({
						reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBancos)
					});
    						
	var cmBancos = new Ext.grid.ColumnModel([
						new Ext.grid.CheckboxSelectionModel(),
						//{header: "<CENTER>Todos</CENTER>", width: 30, sortable: true, editor: new Ext.grid.CheckboxSelectionModel()},
						{header: "<CENTER>Banco</CENTER>", align: 'center', width: 30, sortable: true, dataIndex: 'codban'},
						{header: "<CENTER>Nombre Banco</CENTER>", align: 'center', width: 80, sortable: true, dataIndex: 'nomban'}
					]);

	//creando datastore y columnmodel para la grid de solicitudes a programar
	 gridBancos = new Ext.grid.EditorGridPanel({
	 		width:720,
	 		height:240,
			frame:true,
			title:"<H1 align='center'>Bancos</H1>",
			style: 'position:absolute;left:10px;top:155px',
			autoScroll:true,
     		border:true,
     		ds: dsBancos,
       		cm: cmBancos,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------	 
//**********************************************************************************************************************************
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmDisponibilidad = new Ext.FormPanel({
		applyTo: 'formulario',
		width: 750,
		height: 430,
		title: "<H1 align='center'>Disponibilidad Financiera</H1>",
		frame: true,
		style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:20px;',
		items: [{
				xtype:"fieldset", 
				style: 'position:absolute;left:10px;top:15px',
				border:true,
				width: 720,
				cls :'fondo',
				height: 120,
				items: [{
						xtype:"fieldset", 
						title:'',
						style:'position:absolute;left:40px;top:20px',
						border:false,
						width:640,
						height:45,
						items:[{
								style:'position:absolute;left:110px;top:10px',
								layout:"column",
								border:false,
								items: [{
										layout:"form",
										border:false,
										labelWidth:100,
										items:[{
												xtype:"radiogroup",
												labelSeparator:'',
												columns: [150, 150],
												id:'disp_finan',	
												binding:true,
												items: [{
														boxLabel: "Acumulada", 
														name: "rbstipodes", 
														inputValue: 'A', 
														listeners:{	
															'check': function (checkbox, checked) 
															{
															if(checked)
															{
																disp_finan2 = 'A';
															}
															}
														}
													},
													{
														boxLabel: "Detallada", 
														name: "rbstipodes", 
														inputValue: 'D',
														listeners:{	
															'check': function (checkbox, checked) 
															{
																if(checked)
																{
																	disp_finan2 = 'D';
																}
															}
														}
													}]
										}]
									}]
							}]
					},
					{
						style:'position:absolute;left:40px;top:80px',
						layout:"column",
						border:false,
						items: [{
								layout:"form",
								border:false,
								labelWidth:70,
								items: [{
										xtype:"datefield",
										labelSeparator:'',
										fieldLabel:'Fecha',
										name:'fecha',
										id:'fecha',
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
		},gridBancos]
	});
	buscarBancos();
});
//----------------------------------------------------------------------------------------------------------------------------------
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
function buscarBancos()
{
	var JSONObject = {
			'operacion' : 'buscar_bancos',
		}
	var ObjSon = JSON.stringify(JSONObject);
	var parametros = 'ObjSon='+ObjSon; 
	Ext.Ajax.request({
		url : ruta,
		params : parametros,
		method: 'POST',
		success: function ( resultado, request){
			Ext.Msg.hide();
			var datos = resultado.responseText;
			var objetoBancos = eval('(' + datos + ')');
			if(objetoBancos!=''){
				gridBancos.getStore().loadData(objetoBancos);
			}
		}	
	});
}
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
function irImprimir()
{
	var cadjson = '';
	var fecha2 = Ext.getCmp('fecha').getValue();
	fecha2= fecha2.format(Date.patterns.fechacorta);
	var arrBancos = gridBancos.getSelectionModel().getSelections(); 
	var total = arrBancos.length;
									 
	if(disp_finan2 != '')
	{
		if(total > 0)
		{
			if(disp_finan2 == 'A')
			{
				for (i=0; i < total; i++)
				{
					if(i==0)
					{
						cadjson = arrBancos[i].get('codban');
					}
					else
					{
						cadjson +="-"+arrBancos[i].get('codban');
					}
				}
   				//cadjson += "]}";
				var JSONObject = 
				{
				  'arregloBancos' : cadjson,
				  'fecha' : fecha2 
				}
    			var ObjSon = JSON.stringify(JSONObject);
				window.open("reportes/sigesp_scb_rpp_disponibilidad_pdf.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
			}
			else if(disp_finan2 == 'D')
			{
				for (i=0; i < total; i++)
				{
					if(i==0)
					{
						cadjson = arrBancos[i].get('codban');
					}
					else
					{
						cadjson +="-"+arrBancos[i].get('codban');
					}
				}
   				//cadjson += "]}";
				var JSONObject = 
				{
				  'arregloBancos' : cadjson,
				  'fecha' : fecha2 
				}
    			var ObjSon = JSON.stringify(JSONObject);
				window.open("reportes/sigesp_scb_rpp_disponibilidad_det_pdf.php?ObjSon="+ObjSon,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");
			}
		}
		else
		{
			Ext.Msg.show({
			  title:'Mensaje',
			  msg:'Debe seleccionar al menos un Banco',
			  buttons: Ext.Msg.OK,
			  icon: Ext.MessageBox.INFO
			  });
		}
	}
	else
	{
		Ext.Msg.show({
		  title:'Mensaje',
		  msg:'Debe seleccionar la opcion Acumulada / Detallada',
		  buttons: Ext.Msg.OK,
		  icon: Ext.MessageBox.INFO
		  });
	}
}