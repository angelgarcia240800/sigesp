///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 21-01-2013
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista configuraciones del cheque voucher 
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmConfiguracionChqVou = null;  //instancia del formulario configuraciones del cheque voucher 
var gridMedidasCHV = null;
var Actualizar = null;
var ruta ='../../controlador/scb/sigesp_ctr_scb_conf_voucher.php'; //ruta del controlador

barraherramienta = true;
Ext.onReady(function()
{
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//--------------------------------------------------------------------------------------------------------------------------------	
//**********************************************************************************************************************************	
//                            		INIACIO DEL FORMULARIO CONFIGURACION DEL FORMATO CHEQUE VOUCHER
//**********************************************************************************************************************************
	//creando store para los bancos
	function llenarComboBanco()
	{
		var myJSONObject ={
				"operacion": 'combobanco'
		};	
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : ruta,
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var datos = resultado.responseText;  
				if(datos!='')
				{
					var DatosBco = eval('(' + datos + ')');
					dsBanco.loadData(DatosBco);
				}
			}
		});
	}
	
	var reBanco = Ext.data.Record.create([
	    {name:'codsudeban'},
	    {name:'nomban'}
	]);

	var dsBanco =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "codsudeban"},reBanco)
	});

	var cmbbanco = new Ext.form.ComboBox({
		store:dsBanco,
		fieldLabel:'Banco',
		labelSeparator:'',
		editable:false,
		emptyText:'--- Seleccione ---',
		displayField:'nomban',
		valueField : 'codsudeban',
		name: 'banco',
		id:'codsudeban',
		width:250,
		typeAhead: true,
		triggerAction:'all',
		forceselection:true,
		binding:true,
		mode:'local',
		listeners: {
			'select': function()
				{
					var codigo = Ext.getCmp('codsudeban').getValue();
					var headers = [];   
					headers.push({header:"<H1 align='center'>Campo</H1>",width:60, dataIndex:'campo', sortable:true});
					headers.push({header:"<H1 align='center'>X (mm desde el borde izquierdo)</H1>", width:60, align:'center', dataIndex:'x', sortable:true, editor: new Ext.form.NumberField({allowBlank: false})});
					headers.push({header:"<H1 align='center'>Y (mm desde el borde superior)</H1>", width:60, align:'center', dataIndex:'y', sortable:true, editor: new Ext.form.NumberField({allowBlank: false})});
							
					var reMedidasCHV = Ext.data.Record.create([
						{name: 'campo'}
					]);
						
					var dsMedidasCHV =  new Ext.data.Store({
						   reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reMedidasCHV)
					});
					
					gridMedidasCHV = new Ext.grid.EditorGridPanel({
							width:620,
							height:300,
							frame:false,
							style: 'position:absolute;left:60px;top:60px',
							autoScroll:true,
							enableColumnHide: false,
							enableHdMenu: false,
							border:true,
							ds: dsMedidasCHV,
							cm: new Ext.grid.ColumnModel(headers),
					//		sm: new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
							stripeRows: true,
							viewConfig: {forceFit:true}
					});
					
					var reCmp = Ext.data.Record.create([
						{name: 'campo'}
					]);
	// FALTA //		//-> CONDICIONAL QUE DEPENDERA DEL BANCO QUE TRAIGA PARA MOSTRAR LAS MEDIDAS CORRESPONDIENTE
					for(var int=0;int<12;int++)
					{
						var cmpInt = new reCmp({
							'campo':''
						});
						
						if(int==0)
						{
							cmpInt.set('campo','Número de Cheque');
							gridMedidasCHV.store.insert(int,cmpInt);
						}
						if(int==1)
						{
							cmpInt.set('campo','Monto');
							gridMedidasCHV.store.insert(int,cmpInt);
						}
						if(int==2)
						{
							cmpInt.set('campo','Proveedor / Beneficiario');
							gridMedidasCHV.store.insert(int,cmpInt);
						}
						if(int==3)
						{
							cmpInt.set('campo','Monto en Letras (Linea 1)');
							gridMedidasCHV.store.insert(int,cmpInt);
						}
						if(int==4)
						{
							cmpInt.set('campo','Monto en Letras (Linea 2)');
							gridMedidasCHV.store.insert(int,cmpInt);
						}
						if(int==5)
						{
							cmpInt.set('campo','Ciudad, Día y Mes');
							gridMedidasCHV.store.insert(int,cmpInt);
						}
						if(int==6)
						{
							cmpInt.set('campo','Año');
							gridMedidasCHV.store.insert(int,cmpInt);
						}
						if(int==7)
						{
							cmpInt.set('campo','NO ENDOSABLE');
							gridMedidasCHV.store.insert(int,cmpInt);
						}
						if(int==8)
						{
							cmpInt.set('campo','CADUCA A LOS ___ DÍAS');
							gridMedidasCHV.store.insert(int,cmpInt);
						}
						if(int==9)
						{
							cmpInt.set('campo','Concepto del Movimiento');
							gridMedidasCHV.store.insert(int,cmpInt);
						}
						if(int==10)
						{
							cmpInt.set('campo','Bloque Información');
							gridMedidasCHV.store.insert(int,cmpInt);
						}
						if(int==11)
						{
							cmpInt.set('campo','Elaborado Por ___');
							gridMedidasCHV.store.insert(int,cmpInt);
						}
					}
				
						frmConfiguracionChqVou.add(gridMedidasCHV);
						frmConfiguracionChqVou.doLayout();
						BuscarMedidasCHV(gridMedidasCHV);
				
					}
			}
	});
	//fin creando store para el combo banco
//----------------------------------------------------------------------------------------------------------------------------------
	function BuscarMedidasCHV()
	{		
	//-> FUNCION QUE BUSCA LAS MEDIDIAS CORRESPONDIENTE AL BANCO SELECCIONADO EN EL COMBO	
		var reMedidas = Ext.data.Record.create([
						{name: 'codsudeban'}, 
						{name: 'numchx'}, 
						{name: 'numchy'},
						{name: 'montox'},
						{name: 'montoy'},
						{name: 'probenx'},
						{name: 'probeny'}, 
						{name: 'monletx'},
						{name: 'monlety'},
						{name: 'cdmx'},
						{name: 'cdmy'},
						{name: 'aniox'}, 
						{name: 'anioy'},
						{name: 'noendx'},
						{name: 'noendy'},
						{name: 'caddiax'},
						{name: 'caddiay'}, 
						{name: 'blqx'},
						{name: 'blqy'},
						{name: 'elabx'},
						{name: 'elaby'}
						]);
		
		var dsMedidas =  new Ext.data.Store({
							reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reMedidas)
						});
		
		var sudeban = Ext.getCmp('codsudeban').getValue();
		obtenerMensaje('procesar','','Buscando Datos');
		var JSONObject = {
						'operacion' : 'buscar_medidas',

						'numero'    : sudeban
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
				var resultado = resultado.responseText;
				var objDatos = eval('(' + resultado + ')');
				var datos = objDatos.raiz;
				if(objDatos != "")
				{
					for(var j=0; j< datos.length; j++)
					{
						var datosInt = new reMedidas({
							'numchx':'',
							'numchy':'',
							'montox':'',
							'montoy':'',
							'probenx':'',
							'probeny':'', 
							'monlet1x':'',
							'monlet1y':'',
							'monlet2x':'',
							'monlet2y':'',
							'cdmx':'',
							'cdmy':'',
							'aniox':'', 
							'anioy':'',
							'noendx':'',
							'noendy':'',
							'caddiax':'',
							'caddiay':'', 
							'blqx':'',
							'blqy':'',
							'elabx':'',
							'elaby':'',
							'conmovx':'',
							'conmovy':''
						});
						
						gridMedidasCHV.store.each(function (reDet)
						{
							if(reDet.get('campo')=='Número de Cheque')
							{
								reDet.set('x',datos[j].numchx);
								reDet.set('y',datos[j].numchy);
							}
							if(reDet.get('campo')=='Monto')
							{
								reDet.set('x',datos[j].montox);
								reDet.set('y',datos[j].montoy);
							}
							if(reDet.get('campo')=='Proveedor / Beneficiario')
							{
								reDet.set('x',datos[j].probenx);
								reDet.set('y',datos[j].probeny);
							}
							if(reDet.get('campo')=='Monto en Letras (Linea 1)')
							{
								reDet.set('x',datos[j].monlet1x);
								reDet.set('y',datos[j].monlet1y);
							}
							if(reDet.get('campo')=='Monto en Letras (Linea 2)')
							{
								reDet.set('x',datos[j].monlet2x);
								reDet.set('y',datos[j].monlet2y);
							}
							if(reDet.get('campo')=='Ciudad, Día y Mes')
							{
								reDet.set('x',datos[j].cdmx);
								reDet.set('y',datos[j].cdmy);
							}
							if(reDet.get('campo')=='Año')
							{
								reDet.set('x',datos[j].aniox);
								reDet.set('y',datos[j].anioy);
							}
							if(reDet.get('campo')=='NO ENDOSABLE')
							{
								reDet.set('x',datos[j].noendx);
								reDet.set('y',datos[j].noendy);
							}
							if(reDet.get('campo')=='CADUCA A LOS ___ DÍAS')
							{
								reDet.set('x',datos[j].caddiax);
								reDet.set('y',datos[j].caddiay);
							}
							if(reDet.get('campo')=='Concepto del Movimiento')
							{
								reDet.set('x',datos[j].conmovx);
								reDet.set('y',datos[j].conmovy);
							}
							if(reDet.get('campo')=='Bloque Información')
							{
								reDet.set('x',datos[j].blqx);
								reDet.set('y',datos[j].blqy);
							}
							if(reDet.get('campo')=='Elaborado Por ___')
							{
								reDet.set('x',datos[j].elabx);
								reDet.set('y',datos[j].elaby);
							}
						})
					}
				}
			},
			failure: function ( result, request)
			{ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}//fin del success
		});//fin del ajax request
	
	}
			
//----------------------------------------------------------------------------------------------------------------------------------	 
//Creacion del formulario
	var Xpos = ((screen.width/2)-(380));
	frmConfiguracionChqVou = new Ext.FormPanel({
	applyTo: 'formulario',
	width: 750,
	height: 475,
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
	    	height: 425,
			items: [{
					style:'position:absolute;left:205px;top:15px',
					layout:"column",
					border:false,
					items: [{
							layout:"form",
							border:false,
							labelWidth:50,
							items: [cmbbanco]
						}]
					}]
	 		}]
	});
	llenarComboBanco();
});
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  INICIO DE FUNCIONES PARA LOS CATALOGOS DE BUSQUEDA Y VALIDACIONES 
//**********************************************************************************************************************************	

//**********************************************************************************************************************************	
//                                  							BOTONES 
//**********************************************************************************************************************************
function irCancelar()
{
	limpiarFormulario(frmConfiguracionChqVou);
}

function irNuevo()
{
	limpiarFormulario(frmConfiguracionChqVou);
}

function irGuardar()
{
	var numchx = '';
	var numchy = '';
	var montox = '';
	var montoy = '';
	var probenx = '';
	var probeny = ''; 
	var monlet1x = '';
	var monlet1y = '';
	var monlet2x = '';
	var monlet2y = '';
	var cdmx = '';
	var cdmy = '';
	var aniox = ''; 
	var anioy = '';
	var noendx = '';
	var noendy = '';
	var caddiax = '';
	var caddiay = ''; 
	var blqx = '';
	var blqy = '';
	var elabx = '';
	var elaby = '';
	var conmovx = '';
	var conmovy = '';
	
	if (Ext.getCmp('codsudeban').getValue() != '')
	{
		obtenerMensaje('procesar','','Buscando Datos');
		sudeban = Ext.getCmp('codsudeban').getValue();
		cadjson = "{'operacion'	: 'guardar_medidas', 'codsudeban' : '"+sudeban+"' ";
		gridMedidasCHV.store.each(function (reDet)
		{
			if(reDet.get('campo')=='Número de Cheque')
			{
				cadjson += ", 'numchx' : '"+reDet.get('x')+"' , 'numchy' : '"+reDet.get('y')+"' ";				
			}
			if(reDet.get('campo')=='Monto')
			{
				cadjson += ", 'montox' : '"+reDet.get('x')+"' , 'montoy' : '"+reDet.get('y')+"' ";				
			}
			if(reDet.get('campo')=='Proveedor / Beneficiario')
			{
				cadjson += ", 'probenx' : '"+reDet.get('x')+"' , 'probeny' : '"+reDet.get('y')+"' ";				
			}
			if(reDet.get('campo')=='Monto en Letras (Linea 1)')
			{
				cadjson += ", 'monlet1x' : '"+reDet.get('x')+"' , 'monlet1y' : '"+reDet.get('y')+"' ";				
			}
			if(reDet.get('campo')=='Monto en Letras (Linea 2)')
			{
				cadjson += ", 'monlet2x' : '"+reDet.get('x')+"' , 'monlet2y' : '"+reDet.get('y')+"' ";				
			}
			if(reDet.get('campo')=='Ciudad, Día y Mes')
			{
				cadjson += ", 'cdmx' : '"+reDet.get('x')+"' , 'cdmy' : '"+reDet.get('y')+"' ";				
			}
			if(reDet.get('campo')=='Año')
			{
				cadjson += ", 'aniox' : '"+reDet.get('x')+"' , 'anioy' : '"+reDet.get('y')+"' ";				
			}
			if(reDet.get('campo')=='NO ENDOSABLE')
			{
				cadjson += ", 'noendx' : '"+reDet.get('x')+"' , 'noendy' : '"+reDet.get('y')+"' ";				
			}
			if(reDet.get('campo')=='CADUCA A LOS ___ DÍAS')
			{
				cadjson += ", 'caddiax' : '"+reDet.get('x')+"' , 'caddiay' : '"+reDet.get('y')+"' ";				
			}
			if(reDet.get('campo')=='Concepto del Movimiento')
			{
				cadjson += ", 'conmovx' : '"+reDet.get('x')+"' , 'conmovy' : '"+reDet.get('y')+"' ";				
			}
			if(reDet.get('campo')=='Bloque Información')
			{
				cadjson += ", 'blqx' : '"+reDet.get('x')+"' , 'blqy' : '"+reDet.get('y')+"' ";				
			}
			if(reDet.get('campo')=='Elaborado Por ___')
			{
				cadjson += ", 'elabx' : '"+reDet.get('x')+"' , 'elaby' : '"+reDet.get('y')+"' ";				
			}
		})
		cadjson += "}";
		
		var objjson = Ext.util.JSON.decode(cadjson);
		if(typeof(objjson) == 'object')
		{
			var parametros = 'ObjSon=' + cadjson;
			Ext.Ajax.request({
				url : ruta,
				params : parametros,
				method: 'POST',
				success: function (resultado, request)
				{
					datos = resultado.responseText;
					Ext.Msg.hide();
					if (datos==1)
					{	
						Ext.MessageBox.alert('Mensaje', 'Las medidas fueron actualizadas correctamente');
						gridMedidasCHV.destroy();
						limpiarFormulario(frmConfiguracionChqVou);
					}
					else
					{
						Ext.MessageBox.alert('Error', 'Ocurrio un error al actualizar las medidas');
					}
				},
				failure: function (result,request) 
				{ 
					Ext.Msg.hide();
					Ext.MessageBox.alert('Error', 'Error al procesar la Información'); 
				}
			});
		}
	}
	else
	{
		Ext.Msg.show({
			title:'Mensaje',
			msg:'Debe seleccionar un Banco',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.INFO
		})
	}
}


