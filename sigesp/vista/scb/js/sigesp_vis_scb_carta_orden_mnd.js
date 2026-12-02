///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// * @FECHA DE CREACION: 18-11-2012
// * @DESARROLLADOR: ING. CARLOS ZAMBRANO
// * @DESARROLLADOR: ING. DOMINGO CALICCHIO
// * @DESCRIPCION: js correspondiente a la vista de emision de cheques
///**//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var frmCartaOrdmnd = null;  //instancia del formulario de emision de cheques
var gridSolicitud=null;
var Actualizar = null;
var selcatded = 0;
var numfilaaux = -1;
var Acumulador = 0;
var Inicio = 0;
var ArrDeducciones = Array();
var rutac ='../../controlador/scb/sigesp_ctr_scb_emision_chq.php'; //ruta del controlador
var ruta  ='../../controlador/scb/sigesp_ctr_scb_carta_orden_mnd.php'; //ruta del controlador


barraherramienta = true;
Ext.onReady(function(){
	
	Ext.QuickTips.init();
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                 	INICIO DEL FORMULARIO CARTA ORDEN MULTIPLES NOTAS DE DEBITO
//**********************************************************************************************************************************
	//creando store para la tipo concepto
	function llenarComboConceptoCH()
	{
		var myJSONObject ={
				"operacion": 'comboconcepto',
				"mov":'ND'
		};	
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : rutac,
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
			var datosc = resultado.responseText;  
			if(datosc!='')
			{
				var DatosCon = eval('(' + datosc + ')');
				dsConcepto.loadData(DatosCon);
			}
		}
		});
	}

	var reConcepto = Ext.data.Record.create([
	    {name:'codconmov'},
	    {name:'denconmov'}
	]);

	var dsConcepto =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "codconmov"},reConcepto)
	});

	var cmbtipoconcepto = new Ext.form.ComboBox({
		store:dsConcepto,
		fieldLabel:'Tipo Concepto',
		displayField:'denconmov',
		valueField : 'codconmov',
		name: 'concepto',
		id:'codconmov',
		width:200,
		editable : false,
		typeAhead: true,
		triggerAction:'all',
		forceselection:true,
		binding:true,
		mode:'local'
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//creando store para la tipo destino
	var tipo_destino = 	[
						['Proveedor','P'], 
	            		['Beneficiario','B']
                  		]; // Arreglo que contiene los Documentos que se pueden controlar
	
	var sttipodestino = new Ext.data.SimpleStore({
	//fin creando store para el combo tipo destino
		fields : ['etiqueta','valor'],
		data : tipo_destino
	});
	
	//creando objeto combo tipo destino
	var cmbtipodestino = new Ext.form.ComboBox({
		store : sttipodestino,
		fieldLabel : 'Tipo Destino',
		labelSeparator : '',
		editable : false,
		emptyText:'--- Seleccione ---',
		displayField : 'etiqueta',
		valueField : 'valor',
		id : 'tipodes',
		width : 150,
		typeAhead : true,
		triggerAction : 'all',
		forceselection : true,
		binding : true,
		mode : 'local',
		listeners: {
					'select': function(){	
						if(this.getValue()=='B')
						{	
							Ext.getCmp('tipvia').enable();
							Ext.getCmp('conmov').setValue('');
							Ext.getCmp('monto').setValue('');
							Ext.getCmp('monobjret').setValue('');
							Ext.getCmp('codban').setValue('');
							Ext.getCmp('nomban').setValue('');
							Ext.getCmp('ctaban').setValue('');
							Ext.getCmp('dencta').setValue('');
							Ext.getCmp('saldis').setValue('');
							Ext.getCmp('sc_cuenta').setValue('');
							numfilaaux=-1;
							Acumulador=0;
							valida1=2;
							Inicio = 0;
							if ((Ext.getCmp('estciespg').getValue()==1 || Ext.getCmp('estciespi').getValue()==1) && Ext.getCmp('estciescg').getValue()==0 )
							{
								valida1=0;
							}
							else if(Ext.getCmp('estciespg').getValue()==1 && Ext.getCmp('estciespi').getValue()==1 && Ext.getCmp('estciescg').getValue()==1)
							{
								Ext.Msg.alert('Mensaje', 'Ya fué procesado el Cierre Contable, No pueden efectuarse movimientos, Contacte al Administrador del Sistema !');
								valida1=1;
							}
							if (valida1==0)
							{
								Ext.Msg.show({
								title:'Mensaje',
								msg: 'Ya fué procesado el Cierre Presupuestario, sólo serán cargadas Programaciones de Pago asociadas a Recepciones de Documentos netamente Contables !',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.INFO,
								fn: buscarSolicitudesProgramadas
								});
																										
							}
							else
							{
								buscarSolicitudesProgramadas();
							}
						}
						else if(this.getValue()=='P')
						{
							Ext.getCmp('tipvia').setValue(false);
							Ext.getCmp('tipvia').disable();
							Ext.getCmp('conmov').setValue('');
							Ext.getCmp('monto').setValue('');
							Ext.getCmp('monobjret').setValue('');
							Ext.getCmp('codban').setValue('');
							Ext.getCmp('nomban').setValue('');
							Ext.getCmp('ctaban').setValue('');
							Ext.getCmp('dencta').setValue('');
							Ext.getCmp('saldis').setValue('');
							Ext.getCmp('sc_cuenta').setValue('');
							numfilaaux=-1;
							Acumulador=0;
							valida1=2;
							Inicio = 0;
							if ((Ext.getCmp('estciespg').getValue()==1 || Ext.getCmp('estciespi').getValue()==1) && Ext.getCmp('estciescg').getValue()==0 )
							{
								valida1=0;
							}
							else if(Ext.getCmp('estciespg').getValue()==1 && Ext.getCmp('estciespi').getValue()==1 && Ext.getCmp('estciescg').getValue()==1)
							{
								Ext.Msg.alert('Mensaje', 'Ya fué procesado el Cierre Contable, No pueden efectuarse movimientos, Contacte al Administrador del Sistema !');
								valida1=1;
							}
							if (valida1==0)
							{
								Ext.Msg.show({
								title:'Mensaje',
								msg: 'Ya fué procesado el Cierre Presupuestario, sólo serán cargadas Programaciones de Pago asociadas a Recepciones de Documentos netamente Contables !',
								buttons: Ext.Msg.OK,
								icon: Ext.MessageBox.INFO,
								fn: buscarSolicitudesProgramadas
								});
																										
							}
							else
							{
								buscarSolicitudesProgramadas();
							}
						}
				}}
	});
//----------------------------------------------------------------------------------------------------------------------------------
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
          				{header: "<H1 align='center'>C&#243;digo</H1>", align: 'center', width: 20, sortable: true,   dataIndex: 'codban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", align: 'center', width: 40, sortable: true, dataIndex: 'nomban'}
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
//							rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_conciliacion.php',
							rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_progpago.php',
							parametros: "ObjSon={'operacion': 'catalogo_banco'}",
							arrfiltro:[{etiqueta:'C&#243;digo',id:'codiban',valor:'codban'},
									   {etiqueta:'Nombre',id:'nombban',valor:'nomban'}],
							posicion:'position:absolute;left:5px;top:148px',
							tittxt:'Banco',
							idtxt:'codban',
							campovalue:'codban',
							anchoetiquetatext:100,
							anchotext:80,
							anchocoltext:0.45,
							idlabel:'nomban',
							labelvalue:'nomban',
							anchocoletiqueta:0.55,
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
						{name: 'estact'}
				]);
	
	var dsctabanco = new Ext.data.Store({
					 	reader: new Ext.data.JsonReader({
					 	root: 'raiz',             
					 	id: "id"},ctabanco)
	  			});
						
	var cmctabanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", align: 'center', width: 30, sortable: true, dataIndex: 'ctaban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", align: 'center', width: 45, sortable: true, dataIndex: 'dencta'},
						{header: "<H1 align='center'>Tipo</H1>", align: 'center', width: 25, sortable: true, dataIndex: 'nomtipcta' },
						{header: "<H1 align='center'>Contable</H1>", align: 'center', width: 35, sortable: true, dataIndex: 'sc_cuenta'},
						{header: "<H1 align='center'>Descripci&#243;n</H1>", align: 'center', width: 40, sortable: true, dataIndex: 'denominacion'}, //DATO INCORRECTO
						{header: "<H1 align='center'>Apertura</H1>", align: 'center', width: 35, sortable: true, dataIndex: 'fecapr'}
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
							posicion:'position:absolute;left:5px;top:176px',
							tittxt:'Cuenta',
							idtxt:'ctaban',
							campovalue:'ctaban',
							anchoetiquetatext:100,
							anchotext:200,
							anchocoltext:0.45,
							idlabel:'dencta',
							labelvalue:'dencta',
							anchocoletiqueta:0.55,
							anchoetiqueta:300,
							tipbus:'P',
							binding:'C',
							arrtxtfiltro:['codban'],
							hiddenvalue:'',
							defaultvalue:'',
							allowblank:true,
							validarMostrar:1,
							fnValidarMostrar: validarCatalogoBanco,
							msjValidarMostrar: 'Debe seleccionar el Banco asociado a la Cuenta',
							onAceptar:true,
	    					fnOnAceptar:buscarTipoCuenta
				});
	//fin componente para el campo cuentas de bancos 
//----------------------------------------------------------------------------------------------------------------------------------	  
	//Creando el campo de metodo banco 
	var metbanco = Ext.data.Record.create([
						{name: 'codemp'},
						{name: 'codmet'},
						{name: 'desmet'},
						{name: 'tipmet'}
				]);
	
	var dsmetbanco = new Ext.data.Store({
				  	reader: new Ext.data.JsonReader({
				  	root: 'raiz',             
				  	id: "id"},metbanco)
	  			});

	var cmmetbanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", align: 'center', width: 20, sortable: true,   dataIndex: 'codmet'},
          				{header: "<H1 align='center'>M&#233;todo</H1>", align: 'center', width: 40, sortable: true, dataIndex: 'desmet'},
						{header: "<H1 align='center'>Tipo</H1>", align: 'center', width: 40, sortable: true, dataIndex: 'tipmet'}
				]);
	//fin creando datastore y columnmodel para el catalogo de bancos 
	
	//componente campocatalogo para el campo banco
	cmbmetbanco = new com.sigesp.vista.comCampoCatalogo({
							titvencat: "<H1 align='center'>Cat&#225;logo de M&#233;todo Banco</H1>",
							id: 'catalogometbanco',
							anchoformbus: 450,
							altoformbus:100,
							anchogrid: 450,
							altogrid: 400,
							anchoven: 500,
							altoven: 400,
							datosgridcat: dsmetbanco,
							colmodelocat: cmmetbanco,
							rutacontrolador:ruta,
							parametros: "ObjSon={'operacion': 'catalogo_metbanco'}",
							arrfiltro:[{etiqueta:'M&#233;todo',id:'codimet',valor:'codmet'},
									   {etiqueta:'Descripci&#243;n',id:'desimet',valor:'desmet'}],
							posicion:'position:absolute;left:296px;top:127px',
							tittxt:'M&#233;todo a Banco',
							idtxt:'codmet',
							campovalue:'codmet',
							anchoetiquetatext:100,
							anchotext:80,
							anchocoltext:0.45,
							idlabel:'desmet',
							labelvalue:'desmet',
							anchocoletiqueta:0.55,
							anchoetiqueta:300,
							tipbus:'L',
							binding:'C',
							hiddenvalue:'',
							defaultvalue:'',
							validarMostrar:1,
							fnValidarMostrar: validarMetodoBanco,
							msjValidarMostrar: 'Debe tildar tipo viatico para ver los metodos',
							allowblank:true
				});
	//fin componente para el campo banco
//----------------------------------------------------------------------------------------------------------------------------------	
//Creando el campo de solicitudes a programar 
	var reSolicitud = Ext.data.Record.create([
						{name: 'numsolicitud'}, 
						{name: 'consolicitud'},
						{name: 'codproben'},  
						{name: 'nomproben'},		
						{name: 'monsolicitud'}, 
						{name: 'montopendiente'},		
						{name: 'montop'},
						{name: 'codbanco'},
						{name: 'nombanco'},
						{name: 'ctabanco'},
						{name: 'denctaban'},
						{name: 'codtipcta'},
						{name: 'nomtipcta'},
						{name: 'codfuefin'}	
						]);

	var dsSolicitud =  new Ext.data.Store({
						reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reSolicitud)
					});
    						
	var cmSolicitud = new Ext.grid.ColumnModel([
						new Ext.grid.CheckboxSelectionModel(),
						{header: "<CENTER>Solicitud</CENTER>", width: 50, sortable: true, dataIndex: 'numsolicitud'},
						{header: "<CENTER>Concepto</CENTER>", width: 50, sortable: true, dataIndex: 'consolicitud'},
						{header: "<CENTER>Proveedor / Beneficiario</CENTER>", width: 60, sortable: true, dataIndex: 'nomproben'},	
						{header: "<CENTER>Monto</CENTER>", width: 30, sortable: true, dataIndex: 'monsolicitud'},	
						{header: "<CENTER>Monto Pendiente</CENTER>", width: 40, sortable: true, dataIndex: 'montopendiente'},
						{header: "<CENTER>Monto a Pagar</CENTER>", width: 40, sortable: true, dataIndex: 'montop', editor: new Ext.form.TextField({allowBlank: false,autoCreate: {tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'0123456789.');"}})},
						{header: "<CENTER>Banco</CENTER>", width: 40, sortable: true, dataIndex: 'nombanco'},	
						{header: "<CENTER>Cuenta</CENTER>", width: 40, sortable: true, dataIndex: 'ctabanco'}

					]);

	//creando datastore y columnmodel para la grid de solicitudes a programar
	 gridSolicitud = new Ext.grid.EditorGridPanel({
	 		width:900,
	 		height:200,
			frame:true,
			title:"<H1 align='center'>Solicitudes a Programadas</H1>",
			style: 'position:absolute;left:10px;top:300px',
			autoScroll:true,
     		border:true,
     		ds: dsSolicitud,
       		cm: cmSolicitud,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
       		stripeRows: true,
      		viewConfig: {forceFit:true}
			//bbar: 
	});
	 
	//-------------------------------------------------------------------------------------
	
	//Metodo que realiza cambios despues de editar la gridBienes
	gridSolicitud.on('afteredit', function(Obj){
        var registro = Obj.record;
         var montoapag = registro.get('montop');
		 var monsolpendiente = registro.get('montopendiente');
		 var montosol = registro.get('monsolicitud');
		 
		 if (parseFloat(montoapag) <= parseFloat(ue_formato_calculo(monsolpendiente)))
		 {
		 	if(montoapag!='')
			{
        		montoapag = parseFloat(montoapag); 
			}
			 registro.set('montop',formatoNumericoMostrar(montoapag,2,'.',',','','','-',''));
			 Ext.getCmp('monto').setValue(registro.get('montop'));
			 Acumulador=registro.get('montop');
			 Ext.getCmp('monobjret').setValue(registro.get('montop'));
			 Ext.getCmp('conmov').setValue(registro.get('consolicitud'));
		 }
		 else
		 {
		 	Ext.Msg.show({
			title:'Mensaje',
			msg: 'El monto a pagar no puede ser mayor al monto pendiente de la solicitud!',
			buttons: Ext.Msg.OK,
			icon: Ext.MessageBox.INFO
			});
			registro.set('montop',registro.get('montopendiente'));
		 }
	});
	
    // Metodo que realiza en pase de info. del grid al formulario	
	gridSolicitud.getSelectionModel().on({
		'rowselect': {
			fn: function(sm, numFila, registro)
			{
				var bancop=Ext.getCmp('codban').getValue();
				var cuentap=Ext.getCmp('ctaban').getValue();
				var conceptop=Ext.getCmp('conmov').getValue();
				
				if (Inicio==0)
				{
					//////////////////////////////////////////////////////////////////////////////
					Inicio++;
					Ext.getCmp('conmov').setValue(registro.get('consolicitud'));
					Ext.getCmp('monto').setValue(registro.get('montop'));
					Ext.getCmp('monobjret').setValue(registro.get('montop'));
					Ext.getCmp('codban').setValue(registro.get('codbanco'));
					Ext.getCmp('nomban').setValue(registro.get('nombanco'));
					Ext.getCmp('ctaban').setValue(registro.get('ctabanco'));
					Ext.getCmp('dencta').setValue(registro.get('denctaban'));
					Ext.getCmp('codban').setValue(registro.get('codbanco'));
					Ext.getCmp('ctaban').setValue(registro.get('ctabanco'));
					codigoban=registro.get('codbanco');
					codigoctaban=registro.get('ctabanco');
					buscarSaldo();
					buscarContable(codigoban,codigoctaban);
					//////////////////////////////////////////////////////////////////////////////
					monto=ue_formato_calculo(registro.get('montop'));
					Acumulador=ue_formato_calculo(Acumulador);
					Acumulador=parseFloat(monto)+parseFloat(Acumulador);
					Acumulador=uf_convertir(Acumulador);
					Ext.getCmp('monto').setValue(Acumulador);
					Ext.getCmp('monobjret').setValue(Acumulador);
					Ext.getCmp('monret').setValue(0,00);
					numfilaaux=numFila;
				}
				else if ((registro.get('codbanco')!=bancop)||(registro.get('ctabanco')!=cuentap))
				{
					Inicio=3;
					Ext.MessageBox.alert('Error', 'El Banco o la cuenta son distintos ');
					sm.deselectRow(numFila);
				}
				else
				{
					if (conceptop!=registro.get('consolicitud'))
					{
						Ext.getCmp('conmov').setValue('');
					}
					monto=ue_formato_calculo(registro.get('montop'));
					Acumulador=ue_formato_calculo(Acumulador);
					Acumulador=parseFloat(monto)+parseFloat(Acumulador);
					Acumulador=uf_convertir(Acumulador);
					Ext.getCmp('monto').setValue(Acumulador);
					Ext.getCmp('monobjret').setValue(Acumulador);
					Ext.getCmp('monret').setValue(0,00);
					numfilaaux=numFila;
				}
			}
		},
		'rowdeselect': {
			fn: function(sm, numFila, registro)
			{
				var bancop=Ext.getCmp('codban').getValue();
				var cuentap=Ext.getCmp('ctaban').getValue();
				var concepto=Ext.getCmp('conmov').getValue();
				
				if (Inicio!=3)
				{
					monto=ue_formato_calculo(registro.get('montop'));
					Acumulador=ue_formato_calculo(Acumulador);
					Acumulador=parseFloat(Acumulador)-parseFloat(monto);
					Acumulador=uf_convertir(Acumulador);
					Ext.getCmp('conmov').setValue('');
					Ext.getCmp('monto').setValue(Acumulador);
					Ext.getCmp('monobjret').setValue(Acumulador);
					Ext.getCmp('monret').setValue(0,00);
				}
				
				Inicio=1;
				if (Acumulador=="0,00")
				{
					Ext.getCmp('conmov').setValue('');
					Ext.getCmp('monto').setValue('');
					Ext.getCmp('monobjret').setValue('');
					Ext.getCmp('codban').setValue('');
					Ext.getCmp('nomban').setValue('');
					Ext.getCmp('ctaban').setValue('');
					Ext.getCmp('dencta').setValue('');
					Ext.getCmp('saldis').setValue('');
					Ext.getCmp('sc_cuenta').setValue('');
					Inicio=0;
				}
			}
		}
	});
	
	//-------------------------------------------------------------------------------------
 
//----------------------------------------------------------------------------------------------------------------------------------	 
//********************************************************************************************************************************
//Creacion del formulario
	var Xpos = ((screen.width/2)-(475));
	frmCartaOrdmnd = new Ext.FormPanel({
	applyTo: 'formulario',
	width: 950,
	height: 510,
	title: "<H1 align='center'>Carta Orden</H1>",
	frame: true,
	autoScroll: true,
	style: 'position:absolute;margin-left:'+Xpos+'px;margin-top:15px;',
	items: [{
				xtype:"fieldset", 
		       	style: 'position:absolute;left:10px;top:5px',
		    	border:true,
		    	width: 900,
		    	cls :'fondo',
		    	height: 280,
				items: [{
							style:'position:absolute;left:15px;top:15px',
							layout:"column",
							border:false,
							items: [{
										layout:"form",
										border:false,
										labelWidth:100,
										items: [{
													xtype:"textfield",
													labelSeparator:'',
													fieldLabel:'N&#250;mero',
													name:'numero',
													id:'numdoc',		//ID INCORRECTO	
													width:150,
													binding:true,
													hiddenvalue:'',
													defaultvalue:'',
													allowBlank:true,
													autoCreate:{tag: 'input', type: 'text', size: '15', autocomplete: 'off', maxlength: '15', onkeypress: "return keyRestrict(event,'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');"},
													listeners:{
													'blur' : function(campo)
																 {
																	llenar_campo_numdoc(campo.getValue());
																 }
													}
												}]
									}]
						},
						{
							style:'position:absolute;left:310px;top:15px',
							layout:"column",
							border:false,
							items: [{
										layout:"form",
										border:false,
										labelWidth:153,
										items: [{
													xtype:"textfield",
													labelSeparator:'',
													fieldLabel:'N&#176; Orden Pago Ministerio',
													name:'numordpagmin',
													id:'numordpagmin',		
													width:150,
													binding:true,
													hiddenvalue:'',
													defaultvalue:'',
													allowBlank:true,
									 				readOnly:true
												}]
									}]
						},
						{
							style:'position:absolute;left:623px;top:15px',
							layout:"column",
							border:false,
							items: [{
										layout:"form",
										border:false,
										items: [{
													 xtype:"button",
													 id:'btnBuscarOP',		
													 iconCls:'menubuscar',
													 handler: function()
															{ 
																CatalogoNumOrdPagMin();
															}
												}]
									}]
						},
						{
							style:'position:absolute;left:680px;top:15px',
							layout:"column",
							border:false,
							items: [{
										layout:"form",
										border:false,
										labelWidth:46,
										items: [{
													 xtype:"datefield",
													 labelSeparator:'',
													 fieldLabel:'Fecha',
													 name:'fecha',		
													 id:'fecmov',
													 value: obtenerFechaActual(),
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
							style:'position:absolute;left:14px;top:43px',
							layout:"column",
							border:false,
							items: [{
										layout:"form",
										border:false,
										labelWidth:101,
										items: [cmbtipoconcepto]
									}]
						},
						{
							style:'position:absolute;left:15px;top:71px',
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
													id:'conmov',
													width:760,
													binding:true,
													hiddenvalue:'',
													defaultvalue:'',
													autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '300', onkeypress: "return keyRestrict(event,'0123456789 abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');"},
													allowBlank:true
												}]
									}]
						},
						{
							style:'position:absolute;left:14px;top:99px',
							layout:"column",
							border:false,
							items: [{
										layout:"form",
										border:false,
										labelWidth:101,
										items: [cmbtipodestino]
									}]
						},
						{
							style:'position:absolute;left:15px;top:127px',
							layout:"column",
							border:false,
							items: [{
										layout:"form",
										border:false,
										labelWidth:100,
										items: [{
													xtype:"checkbox",
													fieldLabel:'Tipo Vi&#225;tico',
													labelSeparator:'',
													id: 'tipvia',	
													inputValue:1,
													binding:true,
													hiddenvalue:'',
													defaultvalue:'0',
													disabled:'true',
													allowBlank:false,
													listeners:{	
																'check': function (checkbox, checked) 
																{
																	if(checked)
																	{
																		buscarSolicitudesProgramadas();
																	}
																}
															  }
												}]
									}]
						},
						cmbmetbanco.fieldsetCatalogo,
						cmbbanco.fieldsetCatalogo,
						cmbctabanco.fieldsetCatalogo,
						{
							style:'position:absolute;left:15px;top:214px',
							layout:"column",
							border:false,
							items: [{
										layout:"form",
										border:false,
										labelWidth:100,
										items: [{
													xtype:"textfield",
													labelSeparator:'',
													fieldLabel:'Cuenta Contable',
													name:'ctacontable',			
													id:'sc_cuenta',
													width:150,
													binding:true,
													hiddenvalue:'',
													defaultvalue:'',
													allowBlank:true,
									 				readOnly:true
												}] 
									}]
						},
						{
							style:'position:absolute;left:330px;top:214px',
							layout:"column",
							border:false,
							items: [{
										layout:"form",
										border:false,
										labelWidth:66,
										items: [{
													 xtype:"textfield",
													 labelSeparator:'',
													 fieldLabel:'Disponible',
													 name:'disponible',
													 id:'saldis',
													 width:150,
													 binding:true,
													 hiddenvalue:'',
													 defaultvalue:'',
													 allowBlank:true,
													 readOnly:true
												}]
									}]
						},
						{	
							style:'position:absolute;left:15px;top:242px',
							layout:"column",
							border:false,
							items: [{
										layout:"form",
										border:false,
										labelWidth:100,
										items: [{
													xtype:"textfield",
													labelSeparator:'',
													fieldLabel:'Total',
													name:'total',
													id:'monto',			
													width:150,
													binding:true,
													hiddenvalue:'',
													defaultvalue:"0,00",
													allowBlank:true,
													readOnly:true
													//autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789');"}
												}]
									}]
						},
						{
							style:'position:absolute;left:330px;top:242px',
							layout:"column",
							border:false,
							items: [{
										layout:"form",
										border:false,
										labelWidth:66,
										items: [{
													xtype:"textfield",
													labelSeparator:'',
													fieldLabel:'M.O.R.',
													name:'monobre',
													id:'monobjret', 
													width:150,
													binding:true,
													hiddenvalue:'',
													defaultvalue:'0,00',
													allowBlank:true,
													readOnly:true,
													autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789');"}
												}]
									}]
						},
						{
							style:'position:absolute;left:595px;top:242px',
							layout:"column",
							border:false,
							items: [{
										layout:"form",
										border:false,
										labelWidth:100,
										items: [{
													xtype:"textfield",
													labelSeparator:'',
													fieldLabel:'Monto Retenido', 
													name:'monret',
													id:'monret',  		
													width:150,
													binding:true,
													hiddenvalue:'',
													defaultvalue:'0,00',
													allowBlank:true,
													readOnly:true,
													autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '100', onkeypress: "return keyRestrict(event,'0123456789');"}
												}]
									}]
						},
						{
							style:'position:absolute;left:856px;top:242px',
							layout:"column",
							border:false,
							items: [{
										layout:"form",
										border:false,
										items: [{
												xtype:"button",
												id:'btnBuscarD',		
												iconCls:'menubuscar',
												handler: function(){
														if ((Ext.getCmp('monto').getValue()=="")||(Ext.getCmp('monobjret').getValue()==""))
														{
															var montoc=0;
															var montocr=0;
														}
														else
														{
															var montoc=parseFloat(Ext.getCmp('monto').getValue());
															var montocr=parseFloat(Ext.getCmp('monobjret').getValue());
														}
														if ((Ext.getCmp('modageret').getValue()=='B')||(Ext.getCmp('estretmil').getValue()=='B'))
														{
															if ((Ext.getCmp('numdoc').getValue()!="")&&(montoc>0)&&(montocr>0)&&(montoc)>=(montocr))   
															{
																CatalogoDeducciones();
															}
															else
															{
																if (Ext.getCmp('numdoc').getValue()=="")
																{
																	Ext.Msg.show({
																	title:'Mensaje',
																	msg:'Introduzca un n&#250;mero de documento',
																	buttons: Ext.Msg.OK,
																	icon: Ext.MessageBox.INFO
																	});
																}
																else if(montoc<=0)
																{
																	Ext.Msg.show({
																	title:'Mensaje',
																	msg:'El monto debe ser mayor a cero(0)',
																	buttons: Ext.Msg.OK,
																	icon: Ext.MessageBox.INFO
																	});
																	}
																else if(montocr<=0)
																{
																	Ext.Msg.show({
																	title:'Mensaje',
																	msg:'La base imponible debe ser mayor a cero(0)',
																	buttons: Ext.Msg.OK,
																	icon: Ext.MessageBox.INFO
																		});  	
																	}
																else if(montoc<montocr)
																{
																	Ext.Msg.show({
																	title:'Mensaje',
																	msg:'Base imponible no puede ser mayor al monto del documento',
																	buttons: Ext.Msg.OK,
																	icon: Ext.MessageBox.INFO
																	});
																	  //f.txtmonobjret.value=uf_convertir(ldec_monto);
																	}
																}
															}
															else if ((Ext.getCmp('modageret').getValue()=='B'))
															{
																if ((Ext.getCmp('numdoc').getValue()!="")&&(montoc>0)&&(montocr>0)&&(montoc)>=(montocr))   
																{
																	CatalogoDeducciones();
																}
																else
																{
																	if (Ext.getCmp('numdoc').getValue()=="")
																	{
																		Ext.Msg.show({
																		title:'Mensaje',
																		msg:'Introduzca un n&#250;mero de documento',
																		buttons: Ext.Msg.OK,
																		icon: Ext.MessageBox.INFO
																		});
																	}
																	else if(montoc<=0)
																	{
																		Ext.Msg.show({
																		title:'Mensaje',
																		msg:'El monto debe ser mayor a cero(0)',
																		buttons: Ext.Msg.OK,
																		icon: Ext.MessageBox.INFO
																		});
																	}
																	else if(montocr<=0)
																	{
																		Ext.Msg.show({
																		title:'Mensaje',
																		msg:'La base imponible debe ser mayor a cero(0)',
																		buttons: Ext.Msg.OK,
																		icon: Ext.MessageBox.INFO
																		});  	
																	}
																	else if(montoc<montocr)
																	{
																		Ext.Msg.show({
																		title:'Mensaje',
																		msg:'Base imponible no puede ser mayor al monto del documento',
																		buttons: Ext.Msg.OK,
																		icon: Ext.MessageBox.INFO
																		});
																	  //f.txtmonobjret.value=uf_convertir(ldec_monto);
																	}
																}
															}
															else
															{
																Ext.Msg.show({
																title:'Mensaje',
																msg:'Las retenciones municipales deben aplicarse a través del módulo de Cuentas por Pagar',
																buttons: Ext.Msg.OK,
																icon: Ext.MessageBox.INFO
																});
															}
														}
												}]
									}]
						},
						{
							xtype: 'hidden',
							id: 'estciespg',
							binding:true,
							defaultvalue:'',
							allowBlank:true
						},
						{
							xtype: 'hidden',
							id: 'estciespi',
							binding:true,
							defaultvalue:'',
							allowBlank:true
						},
						{
							xtype: 'hidden',
							id: 'estciescg',
							binding:true,
							defaultvalue:'',
							allowBlank:true
						},
						{
							xtype: 'hidden',
							id: 'estvaldisfin',
							binding:true,
							defaultvalue:'',
							allowBlank:true
						},
						{
							xtype: 'hidden',
							id: 'codproben',
							binding:true,
							defaultvalue:'----------',
							allowBlank:true
						},
						{
							xtype: 'hidden',
							id: 'modageret',
							binding:true,
							defaultvalue:'',
							allowBlank:true
						},
						{
							xtype: 'hidden',
							id: 'estretmil',
							binding:true,
							defaultvalue:'',
							allowBlank:true
						},
						{
							xtype: 'hidden',
							id: 'reporte',
							binding:true,
							defaultvalue:'',
							allowBlank:true
						},
						{
							xtype: 'hidden',
							id: 'reportec',
							binding:true,
							defaultvalue:'',
							allowBlank:true
						},
						{
							xtype: 'hidden',
							id: 'reporte_carta',
							binding:true,
							defaultvalue:'',
							allowBlank:true
						}
						]
	 		},gridSolicitud]
	});			
	
	llenarComboConceptoCH();
	verificarEstcieSpg();
	verificarEstcieSpi();
	verificarEstcieScg();
	verificarEstvaldis();
	verificarEstModageret();
	verificarEstRetmil();
	buscarReporteCfg();
	verificar_carta();
	buscarReporteCarta();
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

function validarMetodoBanco(){
	var unidadOk = true;
	if (!Ext.getCmp('tipvia').checked){
		unidadOk = false;
	}
	
	return unidadOk;
}
//----------------------------------------------------------------------------------------------------------------------------------
function buscarTipoCuenta()
{
	var codigoban = Ext.getCmp('codban').getValue();
	var codigoctaban = Ext.getCmp('ctaban').getValue();
	var myJSONObject = {
				"operacion":"buscarcontablecta",
				"codban":codigoban,
				"codcta":codigoctaban 
			};
				
	var ObjSon=JSON.stringify(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: rutac,
			params: parametros,
			method: 'POST',
			success: function ( result, request )
			{ 
				var cuenta = result.responseText;
				if (cuenta != "")
				{
					Ext.getCmp('tipcta').setValue(cuenta);
				}
				else
				{
					//Ext.getCmp('tipcta').setValue('---');
				}
			},
			failure: function ( result, request)
			{ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}
		});
	buscarSaldo();
}
//----------------------------------------------------------------------------------------------------------------------------------

function buscarSaldo()
{
	var codigoban = Ext.getCmp('codban').getValue();
	var codigoctaban = Ext.getCmp('ctaban').getValue();
	var myJSONObject = {
				"operacion":"buscarsaldo",
				"codban":codigoban,
				"codcta":codigoctaban 
			};
				
	var ObjSon=JSON.stringify(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: '../../controlador/scb/sigesp_ctr_scb_progpago.php',
			params: parametros,
			method: 'POST',
			success: function ( result, request )
			{ 
				var saldo = result.responseText;
				if (saldo != "")
				{
					Ext.getCmp('saldis').setValue(saldo);
				}
				else
				{
					Ext.getCmp('saldis').setValue(0.00);
				}
			},
			failure: function ( result, request)
			{ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}
		});
}

//Funcion que busca la cta contable de la cta bancaria-----------------------------------------------------------------------------------------------------
function buscarContable(codigoban,codigoctaban)
{
	var myJSONObject = {
				"operacion":"buscarcontablecta",
				"codban":codigoban,
				"codcta":codigoctaban 
			};
				
	var ObjSon=JSON.stringify(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: rutac,
			params: parametros,
			method: 'POST',
			success: function ( result, request )
			{ 
		    	var cta_con = result.responseText;
				if (cta_con != "")
				{
					Ext.getCmp('sc_cuenta').setValue(cta_con);
				}
				else
				{
					Ext.getCmp('sc_cuenta').setValue('--------------------');
				}
			},
			failure: function ( result, request)
			{ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
			}
		});
}
//----------------------------------------------------------------------------------------------------------------------------------

function llenar_campo_numdoc(campo)
{
		var myJSONObject = {
					"operacion" :'llenar_numdoc',
					"numdoc"    : campo
				};
		var ObjSon= JSON.stringify(myJSONObject);
		var parametros ='ObjSon='+ObjSon;
		Ext.Ajax.request({
			url: rutac,
			params: parametros,
			method: 'POST',
			success: function ( result, request ) 
			{ 
				var numdoc = result.responseText;
				if (numdoc.length != 0)
				{
					Ext.getCmp('numdoc').setValue(numdoc);
				}
			}
		});
}
//----------------------------------------------------------------------------------------------------------------------------------

function mostrarCheck(islr) 
{
	if (islr=='1')
	{
		return '<img src="../../base/imagenes/aceptar.png" style="border-style:none" />';
	}
	else
	{
		return '<img src="../../base/imagenes/cancelar.png" style="border-style:none" />';
	}
}
//----------------------------------------------------------------------------------------------------------------------------------
function buscarDeducciones()
{
	ls_documento = Ext.getCmp('numdoc').getValue();
	ldec_objret = Ext.getCmp('monobjret').getValue();
	
	var JSONObject = {
		'operacion' : 'buscar_deducciones',
		'documento' : ls_documento,
		'objret'	: ldec_objret
						}
	var ObjSon = JSON.stringify(JSONObject);
	var parametros = 'ObjSon='+ObjSon; 
	Ext.Ajax.request({
		url : '../../controlador/scb/sigesp_ctr_scb_transferencias.php',
		params : parametros,
		method: 'POST',
		success: function ( resultado, request)
		{
			Ext.Msg.hide();
			var datos = resultado.responseText;
			var objetoMovbco = eval('(' + datos + ')');
			if(objetoMovbco!='')
			{
				gridBuscarDeduccion.store.loadData(objetoMovbco);
			}
		}	
		});
}
//----------------------------------------------------------------------------------------------------------------------------------
function verificarEstcieSpg()
{
	var myJSONObject = {
		"operacion":"verificar_estatus_ciespg" 
		};
		
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: rutac,
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
				var ciespg = result.responseText;
				if (ciespg != "")
				{
					Ext.getCmp('estciespg').setValue(ciespg);
				}
		},
		failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});		
}
//----------------------------------------------------------------------------------------------------------------------------------
function verificarEstcieSpi()
{
	var myJSONObject = {
		"operacion":"verificar_estatus_ciespi" 
	};
		
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: rutac,
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
				var ciespi = result.responseText;
				if (ciespi != "")
				{
					Ext.getCmp('estciespi').setValue(ciespi);
				}
		},
		failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});		
}
//----------------------------------------------------------------------------------------------------------------------------------
function verificarEstcieScg()
{
	var myJSONObject = {
		"operacion":"verificar_estatus_ciescg" 
	};
		
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: rutac,
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
				var ciescg = result.responseText;
				if (ciescg != "")
				{
					Ext.getCmp('estciescg').setValue(ciescg);
				}
		},
		failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});		
}
//----------------------------------------------------------------------------------------------------------------------------------
function verificarEstvaldis()
{
	var myJSONObject = {
		"operacion":"verificar_estvaldis" 
	};
		
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: ruta,
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
				var valdis = result.responseText;
				if (valdis != "")
				{
					Ext.getCmp('estvaldisfin').setValue(valdis);
				}
		},
		failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});		
}
//----------------------------------------------------------------------------------------------------------------------------------
function verificarEstModageret()
{
	var myJSONObject = {
			"operacion":"verificar_estatus_modageret" 
		};
			
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: rutac,
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
				var modageret = result.responseText;
				if (modageret != "")
				{
					Ext.getCmp('modageret').setValue(modageret);
				}
		},
		failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});		

}
//----------------------------------------------------------------------------------------------------------------------------------
function verificarEstRetmil()
{
	var myJSONObject = {
			"operacion":"verificar_estatus_retmil" 
		};
			
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: rutac,
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
				var estretmil = result.responseText;
				if (estretmil != "")
				{
					Ext.getCmp('estretmil').setValue(estretmil);
				}
		},
		failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});		

}
//----------------------------------------------------------------------------------------------------------------------------------
function buscarReporteCfg()
{
	var myJSONObject = {
			"operacion":"buscar_reporte" 
		};
			
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: rutac,
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
			var reporte = result.responseText;
			if (reporte != "")
			{
				Ext.getCmp('reporte').setValue(reporte);
			}
		},
		failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});		

}
//----------------------------------------------------------------------------------------------------------------------------------
function buscarReporteCarta()
{
	var myJSONObject = {
			"operacion":"buscar_reporte_carta" 
		};
			
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: ruta,
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
				var reporte = result.responseText;
				if (reporte != "")
				{
					Ext.getCmp('reporte_carta').setValue(reporte);
				}
		},
		failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});		

}
//----------------------------------------------------------------------------------------------------------------------------------
function verificar_carta()
{
	var myJSONObject = {
			"operacion":"verificar_reporte_carta" 
		};
			
	var ObjSon=Ext.util.JSON.encode(myJSONObject);
	var parametros ='ObjSon='+ObjSon;
	Ext.Ajax.request({
		url: ruta,
		params: parametros,
		method: 'POST',
		success: function ( result, request ) { 
				var reporte = result.responseText;
				if (reporte != "")
				{
					Ext.getCmp('reportec').setValue(reporte);
				}
		},
		failure: function ( result, request){ 
				Ext.MessageBox.alert('Error', 'El Registro no pudo ser '+mensaje); 
		}
	});		

}
//----------------------------------------------------------------------------------------------------------------------------------

function CatalogoNumOrdPagMin()
{
//funcion para validar si dentro del catalogo de banco se ha seleccionado alguna entidad bancaria
	function validarCatalogoBanco2()
	{
		var unidadOk = true;
		if(Ext.getCmp('catcodban').getValue()=='')
		{
			unidadOk = false;
		}
		return unidadOk;
	}
//----------------------------------------------------------------------------------------------------------------------------------
	//creando store para la operacion
	var catoperacion = 	[ 
						['Depósito','DP'],
						['Nota Crédito','NC']
						];	// arreglo que contiene los Documentos que se pueden controlar
	
	var stcatoperacion = new Ext.data.SimpleStore({
		fields : [ 'etiqueta' , 'valor' ],
		data : catoperacion
	});
	
	var cmbcatoperacion = new Ext.form.ComboBox({
		store:stcatoperacion,
		fieldLabel:'Operaci&#243;n',
		labelSeparator:'',
		editable:false,
		emptyText:'--- Seleccione ---',
		displayField:'etiqueta',
		valueField:'valor',
		id:'catcodope',		//ID INCORRECTO
		width:150,
		typeAhead:true,
		triggerAction:'all',
		forceselection:true,
		binding:true,
		mode:'local',
		hiddenvalue:'',
		defaultvalue:'',
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creando el campo de banco 
	var catbanco = Ext.data.Record.create([
						{name: 'codban'},
						{name: 'nomban'}
				]);
	
	var dscatbanco = new Ext.data.Store({
				  	reader: new Ext.data.JsonReader({
				  	root: 'raiz',             
				  	id: "id"},catbanco)
	  			});
						
	var cmcatbanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 20, sortable: true,   dataIndex: 'codban'},
          				{header: "<H1 align='center'>Nombre</H1>", width: 40, sortable: true, dataIndex: 'nomban'}
				]);
	//fin creando datastore y columnmodel para el catalogo de bancos 
	
	//componente campocatalogo para el campo banco
	cmbcatbanco = new com.sigesp.vista.comCampoCatalogo({
							titvencat: "<H1 align='center'>Cat&#225;logo de Bancos</H1>",
							//id: 'catalogobancos',
							anchoformbus: 450,
							altoformbus:100,
							anchogrid: 450,
							altogrid: 400,
							anchoven: 500,
							altoven: 400,
							datosgridcat: dscatbanco,
							colmodelocat: cmcatbanco,
							rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_progpago.php',
//							rutacontrolador:'../../controlador/scb/sigesp_ctr_scb_conciliacion.php',
							parametros: "ObjSon={'operacion': 'catalogo_banco'}",
							arrfiltro:[{etiqueta:'C&#243;digo',id:'codiban2',valor:'codban'},
									   {etiqueta:'Denominaci&#243;n',id:'nombban2',valor:'nomban'}],
							posicion:'position:absolute;left:5px;top:59px',
							tittxt:'Banco',
							idtxt:'catcodban',
							campovalue:'codban',
							anchoetiquetatext:100,
							anchotext:125,
							anchocoltext:0.40,
							idlabel:'catnomban',
							labelvalue:'nomban',
							anchocoletiqueta:0.55,
							anchoetiqueta:300,
							tipbus:'L',
							binding:'C',
							anchofieldset: 600,
							hiddenvalue:'',
							defaultvalue:'',
							allowblank:true
	});
	//fin componente para el campo banco
//----------------------------------------------------------------------------------------------------------------------------------	
	//Creando el campo de cuentas de bancos 
	var catctabanco = Ext.data.Record.create([
						{name: 'ctaban'},
						{name: 'dencta'},
						{name: 'sc_cuenta'},
						{name: 'denominacion'},
						{name: 'nomban'},
						{name: 'codtipcta'},
						{name: 'nomtipcta'},
						{name: 'fecapr'},
						{name: 'feccie'},
						{name: 'estact'}
	]);
	
	var dscatctabanco = new Ext.data.Store({
					 	reader: new Ext.data.JsonReader({
					 	root: 'raiz',             
					 	id: "id"},catctabanco)
	 });
						
	var cmcatctabanco = new Ext.grid.ColumnModel([
          				{header: "<H1 align='center'>C&#243;digo</H1>", width: 80, sortable: true, dataIndex: 'ctaban'},
          				{header: "<H1 align='center'>Denominaci&#243;n</H1>", width: 45, sortable: true, dataIndex: 'dencta'},
						{header: "<H1 align='center'>Tipo</H1>", width: 25, sortable: true, dataIndex: 'nomtipcta' },
						{header: "<H1 align='center'>Contable</H1>", width: 35, sortable: true, dataIndex: 'sc_cuenta'},
						{header: "<H1 align='center'>Descrpci&#243;n</H1>", width: 40, sortable: true, dataIndex: 'denominacion'}, 
						{header: "<H1 align='center'>Apertura</H1>", width: 35, sortable: true, dataIndex: 'fecapr'}
	]);
	//fin creando datastore y columnmodel para el catalogo de cuentas de bancos 
	
	//componente campocatalogo para el campo cuentas de bancos
	cmbcatctabanco = new com.sigesp.vista.comCampoCatalogo({
							titvencat: "<H1 align='center'>Cat&#225;logo de Cuentas de Bancos</H1>",
							//id:'catalagocuentas',
							anchoformbus: 570,
							altoformbus:130,
							anchogrid: 570,
							altogrid: 400,
							anchoven: 600,
							altoven: 400,
							datosgridcat: dscatctabanco,
							colmodelocat: cmcatctabanco,
							rutacontrolador:rutac,
							parametros: "ObjSon={'operacion': 'catalogo_ctabanco_numpag'",
							arrfiltro:[{etiqueta:'C&#243;digo',id:'ctaiban2',valor:'ctaban'},
									   {etiqueta:'Denominaci&#243;n',id:'deniban2',valor:'dencta'}],
							posicion:'position:absolute;left:5px;top:86px',
							tittxt:'C&#243;digo',
							idtxt:'catctaban',
							campovalue:'ctaban',
							anchoetiquetatext:100,
							anchotext:125,
							anchocoltext:0.40,
							idlabel:'catdencta',
							labelvalue:'dencta',
							anchocoletiqueta:0.55,
							anchoetiqueta:300,
							tipbus:'P',
							binding:'C',
							anchofieldset: 600,
							arrtxtfiltro:['catcodban'],
							hiddenvalue:'',
							defaultvalue:'',
							allowblank:true,
							validarMostrar:1,
							fnValidarMostrar: validarCatalogoBanco2,
							msjValidarMostrar: 'Debe seleccionar el Banco asociado a la Cuenta'
	});
	//fin componente para el campo cuentas de bancos 
//----------------------------------------------------------------------------------------------------------------------------------
	//Creando el campo de buscar no. orden pago ministerio
	var reBuscar = Ext.data.Record.create([
	          {name: 'numordpagmin'}, 
	          {name: 'codnomban'},
	          {name: 'ctanomban'},
			  {name: 'monto'},		
			  {name: 'porrep'},		
			  {name: 'porcon'},		
			  {name: 'disp'}		
	]);
	                                        	
	var dsBuscar =  new Ext.data.Store({
	           reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscar)
	});
	                                						
	var cmBuscar = new Ext.grid.ColumnModel([ 
	           new Ext.grid.CheckboxSelectionModel(),
	           {header: "<H1 align='center'>No. Orden Pago</H1>", width: 70, sortable: true, dataIndex: 'numordpagmin'},
	           {header: "<H1 align='center'>Banco</H1>", width: 40, sortable: true, dataIndex: 'codnomban'},
	           {header: "<H1 align='center'>Cuenta</H1>", width: 45, sortable: true, dataIndex: 'ctanomban'},
			   {header: "<H1 align='center'>Monto</H1>", width: 40, sortable: true, dataIndex: 'monto'},
			   {header: "<H1 align='center'>% Reposici&#243;n</H1>", width: 65, sortable: true, dataIndex: 'porrep'},
			   {header: "<H1 align='center'>% Consumido</H1>", width: 65, sortable: true, dataIndex: 'porcon'},
			   {header: "<H1 align='center'>Disponible</H1>", width: 55, sortable: true, dataIndex: 'disp'}
	]);
	
	//fin creando datastore y columnmodel para el catalogo de buscar no. orden pago ministerio

	 gridBuscarNumOrdPagMin = new Ext.grid.GridPanel({
	 		width:750,
	 		height:200,
			frame:true,
			style: 'position:absolute;left:15px;top:170px',
			autoScroll:true,
			border:true,
			ds: dsBuscar,
    		cm: cmBuscar,
			sm:new Ext.grid.CheckboxSelectionModel({singleSelect:true}),
    		stripeRows: true,
    		viewConfig: {forceFit:true}
	});
//----------------------------------------------------------------------------------------------------------------------------------
	//Creacion del formulario del catalogo de no. orden de pago ministerio
	var frmBuscarNumOrdPagMin = new Ext.FormPanel({
			width: 800,
			height: 500,
			style: 'position:absolute;left:7px;top:0px',
			frame: true,
			autoScroll:false,
			items: [{
					xtype:"fieldset", 
			   // 	title:'Datos de la Cotización',
					style:'position:absolute;left:15px;top:15px',
					border:true,
					width:750,
					cls :'fondo',
					height:135,
					items:[{
							style: 'position:absolute;left:15px;top:15px',
							layout: "column",
							defaults: {border: false},
							items: [{
									layout: "form",
									border: false,
									labelWidth: 100,
									items: [{
											xtype:'textfield',
											labelSeparator:'',
											fieldLabel:'N&#176; Orden Pago',
											name:'catnumordpagmin',
											id:'catnumordpagmin',									
											width: 150,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '20', onkeypress: "return keyRestrict(event,'0123456789');"}
											}]
									}]
		 					},
							{
							style:'position:absolute;left:470px;top:15px',
							layout:"form",
							border:false,
							labelWidth:50,
							items: [{
										 xtype:"datefield",
										 labelSeparator:'',
										 fieldLabel:'Fecha',
										 name:'catfechamov',
										 id:'catfecmov',
										 width:150,
										 binding:true,
										 hiddenvalue:'',
										 defaultvalue:'1900-01-01',
										 value: '',
										 allowBlank:true,
										 autoCreate:{tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
									}]
							},		
							{
							style:'position:absolute;left:15px;top:42px',
							layout:"column",
							border:false,
							items: [{
									layout:"form",
									border:false,
									labelWidth:100,
									items: [cmbcatoperacion]
									}]
							},	
							cmbcatbanco.fieldsetCatalogo,
							cmbcatctabanco.fieldsetCatalogo,
							{
							layout:"column",
							defaults: {border: false},
							style: 'position:absolute;left:650px;top:97px',
							border:false,
							items:[{
									layout:"form",
									border:false,
									items:[{					
											xtype: 'button',
											labelSeparator :'',
											fieldLabel: '',
											id: 'btnBuscarOPM',
											text: 'Buscar',
											width: 300,
											height: 300,
											binding:true,
											hiddenvalue:'',
											defaultvalue:'',
											iconCls: 'menubuscar',
											handler: function()
													{
														obtenerMensaje('procesar','','Buscando Datos');
																//buscar a solicitudes de ejecucion presupuestaria
														var numpagmin  = Ext.getCmp('catnumordpagmin').getValue();
														var codopepagmin  = Ext.getCmp('catcodope').getValue();
														if (codopepagmin=="")
														{
															codopepagmin="-";
														}
														if (Ext.getCmp('catfecmov').getValue()=="")
														{
															var fecmovpagmin  = "";
														}
														else
														{
															var fecmovpagmin  = Ext.getCmp('catfecmov').getValue().format('Y-m-d');
														}
															var codbanpagmin  = Ext.getCmp('codiban2').getValue();
															var ctabanpagmin  = Ext.getCmp('ctaiban2').getValue();
															var JSONObject = {
																	'operacion' : 'buscar_ordpagmin',
																	'numpagmin'    : numpagmin,
																	'opepagmin'    : codopepagmin,
																	'fecpagmin'    : fecmovpagmin,
																	'banpagmin'    : codbanpagmin,
																	'ctapagmin'    : ctabanpagmin
														 						 }
												
															var ObjSon = JSON.stringify(JSONObject);
															var parametros = 'ObjSon='+ObjSon; 
															Ext.Ajax.request({
																url : rutac,
																params : parametros,
																method: 'POST',
																success: function ( resultado, request)
																{
																	Ext.Msg.hide();
																	var datos = resultado.responseText;
																	var objetoMovbcopagmin = eval('(' + datos + ')');
																	if(objetoMovbcopagmin!='')
																	{
																		if(objetoMovbcopagmin!='0'){
														   					if(objetoMovbcopagmin.raiz == null || objetoMovbcopagmin.raiz ==''){
														   							Ext.MessageBox.show({
																			 		title:'Advertencia',
																			 		msg:'No existen datos para mostrar',
																			 		buttons: Ext.Msg.OK,
																			 		icon: Ext.MessageBox.WARNING
																			 		});
														   							gridBuscarNumOrdPagMin.store.removeAll();
																			}
																			else{
																					dsBuscar.loadData(objetoMovbcopagmin);
																				}
														   				}
														   			}
																					
																}
																		 
															});
													}
											}]
									}]
							}]
					},
					gridBuscarNumOrdPagMin,
					{
						layout:"column",
						defaults: {border: false},
						style: 'position:absolute;left:600px;top:380px', 
						border:false,
						items:[{
								buttons: [{
								text:'Aceptar',  
								handler: function(){
										}
								},
								{
								text:'Salir',
								handler:function(){
									cmbcatbanco.destruirVentana();
									cmbcatctabanco.destruirVentana();
									ventanaCatalogoNumOrdPagMin.close();
									}
								}]
						}]
					}]  
	  	});
//----------------------------------------------------------------------------------------------------------------------------------	

	var ventanaCatalogoNumOrdPagMin = new Ext.Window({
    		title: "<H1 align='center'>Cat&#225;logo de Ordenes de Pago Ministerio</H1>",
            width:814,
            height:450,
            modal: true,
            closable:false,
            plain: false,
            frame:true,
            items:[frmBuscarNumOrdPagMin]
	
	});
	
	ventanaCatalogoNumOrdPagMin.show();
}
//FIN DEL FORMULARIO NR. ORDEN PAGO MINISTERIO//
//----------------------------------------------------------------------------------------------------------------------------------
function CatalogoDeducciones()
{	
	if ((Ext.getCmp('monto').getValue() == '') && (Ext.getCmp('monobjret').getValue() == ''))
	{
		Ext.Msg.show({
		title:'Mensaje',
		msg:'Debe establecer el Monto y el Monto Objeto a Retención para realizar la Búsqueda',
		buttons: Ext.Msg.OK,
		icon: Ext.MessageBox.INFO
		});
	}
	else if (Ext.getCmp('numdoc').getValue() == '')
	{
		Ext.Msg.show({
		title:'Mensaje',
		msg:'Debe establecer el Documento de Origen para realizar la Búsqueda',
		buttons: Ext.Msg.OK,
		icon: Ext.MessageBox.INFO
		});
	}
	else
	{
		//Creando el campo de buscar deducciones
		var reBuscarDedu = Ext.data.Record.create([
				  {name: 'codded'}, 		
				  {name: 'dended'},
				  {name: 'formula'}, 		
				  {name: 'islr'},
				  {name: 'iva'}, 		
				  {name: 'estretmun'},
				  {name: 'sc_cuenta'},
				  {name: 'montoret'}, 		
				  {name: 'monded'},
				  {name: 'documento'},
				  {name: 'objret'}
				  ]);
													
		var dsBuscarDedu =  new Ext.data.Store({
				   reader: new Ext.data.JsonReader({root: 'raiz',id: "id"},reBuscarDedu)
		});
		
		var smBuscarDedu = new Ext.grid.CheckboxSelectionModel({singleSelect:false});
		
		smBuscarDedu.on({
		'rowselect': 
		{
			fn: function(grid, numFila, registro)
			{
				if (Ext.getCmp('monobjret').getValue() == registro.get('objret'))
				{
					var monobjret = parseFloat(ue_formato_operaciones(Ext.getCmp('monobjret').getValue()));
					var total = parseFloat(ue_formato_operaciones(Ext.getCmp('totret').getValue()));
					var codigo = registro.get('codded');
					
					var JSONObject = {
						'operacion' : 'calcular_montobjret',
						'objret' 	: monobjret,
						'codded'	: codigo
										}
	
					var ObjSon = JSON.stringify(JSONObject);
					var parametros = 'ObjSon='+ObjSon; 
					Ext.Ajax.request({
						url : '../../controlador/scb/sigesp_ctr_scb_transferencias.php',
						params : parametros,
						method: 'POST',
						success: function ( resultado, request)
						{
							Ext.Msg.hide();
							var datos = resultado.responseText;
							if(datos!='')	//undefined
							{
								datos = parseFloat(ue_formato_operaciones(datos));
								registro.set('montoret',formatoNumericoMostrar(datos,2,'.',',','','','-',''));
								total = total + datos;
								Ext.getCmp('totret').setValue(formatoNumericoMostrar(total,2,'.',',','','','-',''));
							}
						}	
					});
				}
				else
				{
					var monobjret = parseFloat(ue_formato_operaciones(registro.get('objret')));
					var total = parseFloat(ue_formato_operaciones(Ext.getCmp('totret').getValue()));
					var codigo = registro.get('codded');
					
					var JSONObject = {
						'operacion' : 'calcular_montobjret',
						'objret' 	: monobjret,
						'codded'	: codigo
										}
	
					var ObjSon = JSON.stringify(JSONObject);
					var parametros = 'ObjSon='+ObjSon; 
					Ext.Ajax.request({
							url : '../../controlador/scb/sigesp_ctr_scb_transferencias.php',
							params : parametros,
							method: 'POST',
							success: function ( resultado, request)
							{
								Ext.Msg.hide();
								var datos = resultado.responseText;
								if(datos!='')	//undefined
								{
									datos = parseFloat(ue_formato_operaciones(datos));
									registro.set('montoret',formatoNumericoMostrar(datos,2,'.',',','','','-',''));
									total = parseFloat(total) + parseFloat(datos);
									Ext.getCmp('totret').setValue(formatoNumericoMostrar(total,2,'.',',','','','-',''));
								}
							}	
					});
				}
			}
		},
		'rowdeselect': 
		{
			fn: function(grid, numFila, registro)
			{
				var montoret = registro.get('montoret');
				var	total = Ext.getCmp('totret').getValue(formatoNumericoMostrar(total,2,'.',',','','','-',''));
				total = total - montoret;		
				registro.set('montoret',formatoNumericoMostrar(0,2,'.',',','','','-',''));
				Ext.getCmp('totret').setValue(formatoNumericoMostrar(total,2,'.',',','','','-',''));
			}
		}
		});
	
		var cmBuscarDedu = new Ext.grid.ColumnModel([ 
					smBuscarDedu,
					{header: "<CENTER>Documento</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'documento'},
				   	{header: "<CENTER>Denominaci&#243;n</CENTER>", align: 'center', width: 80, sortable: true, dataIndex: 'dended'},
				   	{header: "<CENTER>Monto Objeto Retenci&#243;n</CENTER>", align: 'center', width: 70, sortable: true, dataIndex: 'objret', editor: new Ext.form.NumberField({allowBlank: false})},
				   	{header: "<CENTER>Monto Retenci&#243;n</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'montoret'},
				   	{header: "<CENTER>Monto Deducible</CENTER>", align: 'center', width: 50, sortable: true, dataIndex: 'monded'},
				   	{header: "<CENTER>ISLR</CENTER>", align: 'center', width: 25, sortable: true, dataIndex: 'islr', renderer: mostrarCheck}
					]);
		//fin creando datastore y columnmodel para el catalogo de buscar deducciones
		
		 gridBuscarDeduccion = new Ext.grid.EditorGridPanel({
				width:750,
				height:270,
				frame:true,
				style: 'position:absolute;left:15px;top:120px',
				title: "<H1 align='center'>Cat&#225;logo de Retenciones</H1>",
				autoScroll:true,
				border:true,
				ds: dsBuscarDedu,
				cm: cmBuscarDedu,
				sm: smBuscarDedu,
			//	sm:	new Ext.grid.CheckboxSelectionModel({singleSelect:false}),
				stripeRows: true,
				viewConfig: {forceFit:true}
		});
		 
		gridBuscarDeduccion.on('afteredit', function(Obj)
		{
			var registro = Obj.record;
			var objeto = registro.get('objret');
			if(objeto!='')
			{
				objeto = parseFloat(ue_formato_operaciones(objeto)); 
			}
			registro.set('objret',formatoNumericoMostrar(objeto,2,'.',',','','','-',''));
		});
	//----------------------------------------------------------------------------------------------------------------------------------
		//Creacion del formulario del catalogo de deducciones
		var frmBuscarDeduccion = new Ext.FormPanel({
				width: 800,
				height: 450,
				style: 'position:absolute;left:7px;top:0px',
				frame: true,
				autoScroll:false,
				items: [{
							xtype:"fieldset", 
							title:'',
							style:'position:absolute;left:15px;top:15px',
							border:true,
							width:750,
							cls :'fondo',
							height:85,
							items:[{
									style:'position:absolute;left:15px;top:15px',
									layout:"column",
									defaults:{border: false},
									items: [{
											layout:"form",
											border:false,
											labelWidth:100,
											items: [{
													xtype:'textfield',
													labelSeparator:'',
													fieldLabel:'Documento',
													name:'documentoprov',
													id:'catdocprov2',
													value: Ext.getCmp('numdoc').getValue(),									
													width: 150,
													binding:true,
													hiddenvalue:'',
													defaultvalue:'',
													readOnly:true
											}]
									}]
									},
									{
									style:'position:absolute;left:15px;top:45px',
									layout:"column",
									defaults:{border: false},
									items: [{
											layout:"form",
											border:false,
											labelWidth:100,
											items: [{
													xtype:'textfield',
													labelSeparator:'',
													fieldLabel:'Total Retenido',
													name:'totret',
													id:'totret',
													value: formatoNumericoMostrar(0,2,'.',',','','','-',''),
													width: 150,
													binding:true,
													hiddenvalue:'',
													defaultvalue:'',
													readOnly:true
												}]
											}]
									}]
						},
						gridBuscarDeduccion,
						{
							layout:"column",
							defaults:{border: false},
							style:'position:absolute;left:540px;top:397px', 
							border:false,
							items:[{
									buttons: [{
									text:'Procesar Deducciones',
									iconCls: 'bmenuaceptar',
									handler: function()
											{
												var registro2 = gridBuscarDeduccion.getSelectionModel().getSelected();	        	
												if(registro2 != undefined)
												{
													selcatded = 1;
													Ext.getCmp('monret').setValue(Ext.getCmp('totret').getValue());
													ventanaCatalogoDeduccion.close();
												}
												else 
												{
													Ext.MessageBox.show({
													title:'Mensaje',
													msg:'Debe seleccionar al menos un registro a procesar',
													buttons: Ext.Msg.OK,
													icon: Ext.MessageBox.INFO
													});
												}
											}
									},												
									{
									text:'Salir',
									iconCls: 'menusalir',
									handler:function(){
									ventanaCatalogoDeduccion.close();
										}
									}]
								}]
						}]  
		});
		buscarDeducciones();
//----------------------------------------------------------------------------------------------------------------------------------	
	
		var ventanaCatalogoDeduccion = new Ext.Window({
				title: "<H1 align='center'>Cat&#225;logo Deducciones</H1>",
				width:814,
				height:478,
				modal: true,
				closable:false,
				plain: false,
				frame:true,
				items:[frmBuscarDeduccion]
		
		});
		
		ventanaCatalogoDeduccion.show();
		}
}
//FIN DEL FORMULARIO CATALOGO DEDUCCIONES//
//----------------------------------------------------------------------------------------------------------------------------------
//**********************************************************************************************************************************	
//                                  						BOTONES 
//**********************************************************************************************************************************
function irCancelar(){
	limpiarFormulario(frmCartaOrdmnd);
	gridSolicitud.store.removeAll();
	verificarEstcieSpg();
	verificarEstcieSpi();
	verificarEstcieScg();
	verificarEstvaldis();
	verificarEstModageret();
	verificarEstRetmil();
	buscarReporteCfg();
	verificar_carta();
	buscarReporteCarta()

}

function irNuevo(){
	limpiarFormulario(frmCartaOrdmnd);
	gridSolicitud.store.removeAll();
	verificarEstcieSpg();
	verificarEstcieSpi();
	verificarEstcieScg();
	verificarEstvaldis();
	verificarEstModageret();
	verificarEstRetmil();
	buscarReporteCfg();
	verificar_carta();
	buscarReporteCarta()
}

function buscarSolicitudesProgramadas()
{
	valido=true;
	var prov_benef   = Ext.getCmp('tipodes').getValue();
	var numpagmin    = Ext.getCmp('numordpagmin').getValue();
	if (Ext.getCmp('tipvia').checked)
	{
		tipvia='1';
	}
	else
	{
		tipvia='0';
	}
	
	obtenerMensaje('procesar','','Buscando Datos');
	var JSONObject = {
			'operacion' : 'solicitudes_programadas',
			'provbene'  : prov_benef,
			'tviatico'  : tipvia,
			'numordpagmin' : numpagmin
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
			
			var objetoProgCarta = eval('(' + datos + ')');
			
			if(objetoProgCarta!='')
			{
				if(objetoProgCarta!='0'){
						if(objetoProgCarta.raiz == null || objetoProgCarta.raiz ==''){
							Ext.MessageBox.show({
		 					title:'Advertencia',
		 					msg:'No existen datos para mostrar',
		 					buttons: Ext.Msg.OK,
		 					icon: Ext.MessageBox.WARNING
		 				});
							gridSolicitud.store.removeAll();
					}
					else{
						gridSolicitud.getStore().loadData(objetoProgCarta);
					}
				}
				
			}
		}	
	});
}

function irBuscar(){
}

function irGuardar(){
	valido=true;
	var codigoban    = Ext.getCmp('codban').getValue();
	var codigoctaban = Ext.getCmp('ctaban').getValue();
	var prov_benef   = Ext.getCmp('tipodes').getValue();
	var numdoc       = Ext.getCmp('numdoc').getValue();
	var fechamov     = Ext.getCmp('fecmov').getValue();
	var fechamov	 = fechamov.format(Date.patterns.fechacorta);
	var codope       = 'ND';
	var estmov       = 'N';
	var montomov     = Ext.getCmp('monto').getValue();
	var monobjretmov = Ext.getCmp('monobjret').getValue();
	var monretmov    = Ext.getCmp('monret').getValue();
	var concepto     = Ext.getCmp('conmov').getValue();
	var codconmov    = Ext.getCmp('codconmov').getValue();
	var numordpagmin = Ext.getCmp('numordpagmin').getValue();
	var modageret    = Ext.getCmp('modageret').getValue();
	var estretmil    = Ext.getCmp('estretmil').getValue();
	var sc_cuenta    = Ext.getCmp('sc_cuenta').getValue();
	var reporte		 = Ext.getCmp('reporte').getValue();
	var chkcarta	 = Ext.getCmp('reportec').getValue();
	var reporte_carta= Ext.getCmp('reporte_carta').getValue();
	var codmet       = Ext.getCmp('codmet').getValue();
	var desmet       = Ext.getCmp('desmet').getValue();
	var solicitudes  = "";
	if((codigoban!="")&&(codigoctaban!="")&&(codconmov!="")&&(concepto!=""))
	{
		if (selcatded==1)
		{
			ArrDeducciones = gridBuscarDeduccion.getSelectionModel().getSelections();
		}
		var ArrSolicitudes = gridSolicitud.getSelectionModel().getSelections();	
		if(ArrSolicitudes.length > 0)
		{			
			var arregloJsonEmitirCo = "{'operacion':'emiticarord','codsis':'"+sistema+"','nomven':'"+vista+"',"+
									  " 'codban':'" + codigoban + "','ctaban':'" + codigoctaban + "','codmet':'"+codmet+"',"+
									  " 'numdoc':'" + numdoc + "','fecmov':'" + fechamov + "','codope':'" + codope + "',"+
									  " 'estmov':'" + estmov + "','montomov':'" + montomov + "', 'tipodes':'"+prov_benef+"',"+
									  " 'monobjret':'" + monobjretmov + "','monret':'" + monretmov + "',"+
									  " 'concepto':'" + concepto + "','codconmov':'" + codconmov + "',"+
									  " 'numordpagmin':'" + numordpagmin + "','desmet':'"+desmet+"', "+
									  " 'modageret':'" + modageret + "','estretmil':'" + estretmil + "','sc_cuenta':'" + sc_cuenta + "', "+
									  " 'cartamnd':[";
			for(var i=0;i<=ArrSolicitudes.length-1;i++)
			{	
				if(i==0)
				{
					solicitudes=ArrSolicitudes[i].get('numsolicitud');
					arregloJsonEmitirCo += "{'numsolicitud':'" + ArrSolicitudes[i].get('numsolicitud')+"'," +
								  "'consolicitud':'" + ArrSolicitudes[i].get('consolicitud')+"'," +
								  "'monsolicitud':'" + ArrSolicitudes[i].get('monsolicitud')+"'," +
								  "'montopendiente':'" + ArrSolicitudes[i].get('montopendiente')+"'," +
								  "'montop':'" + ArrSolicitudes[i].get('montop')+"'," +
								  "'codfuefin':'" + ArrSolicitudes[i].get('codfuefin')+"'," +
								  "'codproben':'" + ArrSolicitudes[i].get('codproben')+"'," +
								  "'nomproben':'" + ArrSolicitudes[i].get('nomproben')+"'," +
								  "'codbanco':'" + ArrSolicitudes[i].get('codbanco')+"'," +
								  "'nombanco':'" + ArrSolicitudes[i].get('nombanco')+"'," +
								  "'ctabanco':'" + ArrSolicitudes[i].get('ctabanco')+"'," +
								  "'denctaban':'" + ArrSolicitudes[i].get('denctaban')+"'," +
								  "'codtipcta':'" + ArrSolicitudes[i].get('codtipcta')+"'," +
								  "'nomtipcta':'" + ArrSolicitudes[i].get('nomtipcta')+"'}";
				}	
				else
				{
					solicitudes=solicitudes+"--"+ArrSolicitudes[i].get('numsolicitud');
					arregloJsonEmitirCo += ",{'numsolicitud':'" + ArrSolicitudes[i].get('numsolicitud')+"'," +
								  "'consolicitud':'" + ArrSolicitudes[i].get('consolicitud')+"'," +
								  "'monsolicitud':'" + ArrSolicitudes[i].get('monsolicitud')+"'," +
								  "'montopendiente':'" + ArrSolicitudes[i].get('montopendiente')+"'," +
								  "'montop':'" + ArrSolicitudes[i].get('montop')+"'," +
								  "'codfuefin':'" + ArrSolicitudes[i].get('codfuefin')+"'," +
								  "'codproben':'" + ArrSolicitudes[i].get('codproben')+"'," +
								  "'nomproben':'" + ArrSolicitudes[i].get('nomproben')+"'," +
								  "'codbanco':'" + ArrSolicitudes[i].get('codbanco')+"'," +
								  "'nombanco':'" + ArrSolicitudes[i].get('nombanco')+"'," +
								  "'ctabanco':'" + ArrSolicitudes[i].get('ctabanco')+"'," +
								  "'denctaban':'" + ArrSolicitudes[i].get('denctaban')+"'," +
								  "'codtipcta':'" + ArrSolicitudes[i].get('codtipcta')+"'," +
								  "'nomtipcta':'" + ArrSolicitudes[i].get('nomtipcta')+"'}";
				}
				
			}
			if (ArrDeducciones.length > 0)
			{
				arregloJsonEmitirCo = arregloJsonEmitirCo + "],'deducciones':[";
				for(var x=0;x<=ArrDeducciones.length-1;x++)
				{
					if (x==0)
					{
						arregloJsonEmitirCo += "{'codded':'" + ArrDeducciones[x].get('codded')+"'," +
								  "'dended':'" + ArrDeducciones[x].get('dended')+"'," +
								  "'monobjret':'" + ArrDeducciones[x].get('objret')+"'," +
								  "'montotret':'" + ArrDeducciones[x].get('montoret')+"'," +
								  "'sc_cuenta':'" + ArrDeducciones[x].get('sc_cuenta')+"'}";
					}
					else
					{
						arregloJsonEmitirCo += ",{'codded':'" + ArrDeducciones[x].get('codded')+"'," +
								  "'dended':'" + ArrDeducciones[x].get('dended')+"'," +
								  "'monobjret':'" + ArrDeducciones[x].get('objret')+"'," +
								  "'montotret':'" + ArrDeducciones[x].get('montoret')+"'," +
								  "'sc_cuenta':'" + ArrDeducciones[x].get('sc_cuenta')+"'}";
					}
				}
				
			}
			arregloJsonEmitirCo = arregloJsonEmitirCo + "]}";
			var cartaO = eval('(' + arregloJsonEmitirCo + ')');
			ObjSon=Ext.util.JSON.encode(cartaO);
			parametros = 'ObjSon='+ObjSon;
			Ext.Ajax.request({
			url : ruta,
			params : parametros,
			method: 'POST',
			success: function (resultado, request)
			{ 
				datos = resultado.responseText;
				Ext.Msg.hide();
				var datajson = eval('(' + datos + ')');
				if (datajson.raiz.valido==true)
				{	
					//Ext.MessageBox.alert('Mensaje', datajson.raiz.mensaje);
					function Imprime_carta()
					{
						var JSONObjectReporte = 
						{
						  'codban' : codigoban,
						  'ctaban' : codigoctaban,
						  'numdoc' : numdoc,
						  'chevau' : "",
						  'codope' : codope,
						  'codigo' : chkcarta,
						  'tipproben' : prov_benef,
						  'solicitud' : solicitudes,
						  'fecha' : fechamov,
						}
						
						if (chkcarta!='000')
						{
							var ObjSonImp = JSON.stringify(JSONObjectReporte);
							window.open("reportes/"+reporte_carta+"?ObjSon="+ObjSonImp,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes")
						}
						else
						{
							var ObjSonImp = JSON.stringify(JSONObjectReporte);
							window.open("reportes/"+reporte+"?ObjSon="+ObjSonImp,"menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes")
						}
					}
					Ext.Msg.show({
					title:'Mensaje',
					msg: datajson.raiz.mensaje,
					buttons: Ext.Msg.OK,
					icon: Ext.MessageBox.INFO,
					fn: Imprime_carta 
					});
					
				}
				else
				{
					Ext.MessageBox.alert('Error', datajson.raiz.mensaje);
				}
			},
			failure: function (result,request) 
			{ 
				Ext.Msg.hide();
				Ext.MessageBox.alert('Error', 'Error al guardar el Cheque'); 
			}	
			});
			irCancelar();
		}
		else
		{
			Ext.Msg.hide();
			Ext.MessageBox.alert('Error', 'Seleccione la solicitud a programar y asigne la fecha de programación'); 
		}
	}
	else
	{
		Ext.Msg.hide();
		Ext.MessageBox.alert('Error', 'Debe llenar todos los campos!'); 
	}
}

function irEliminar(){
}

function irImprimir(){
}

function irDescargar(){
}