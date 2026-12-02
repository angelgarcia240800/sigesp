/**
 * 
 */
var formularioListados = null; //varibale para almacenar la instacia de objeto de formulario 
barraherramienta = true;
var acum=0;
var codpro='';
var arreglo='';
Ext.onReady(function() {
	Ext.BLANK_IMAGE_URL = '../../base/librerias/js/ext/resources/images/default/s.gif';
	
	//-------------------------------------------------------------------------------------------------------------------------	
	
	//Buscar datos para el tipo de documento
	function llenarComboTipoDocumento()
	{
		var myJSONObject ={
				"operacion": 'buscar_tipodocumento'
		};	
		var ObjSon=JSON.stringify(myJSONObject);
		var parametros = 'ObjSon='+ObjSon; 
		Ext.Ajax.request({
			url : '../../controlador/cxp/sigesp_ctr_cxp_recepcioncontable.php',
			params : parametros,
			method: 'POST',
			success: function (resultado, request) { 
				var datosm = resultado.responseText;
				if(datosm!='')
				{
					var Datos = eval('(' + datosm + ')');
					dsTipoDocumento.loadData(Datos);
				}
			}//fin del success
		});//fin del ajax request
	}
	
	//Creacion del combo tipo documento
	var reTipoDocumento = Ext.data.Record.create([
	    {name:'codtipdoc'},
	    {name:'dentipdoc'}
	]);

	dsTipoDocumento =  new Ext.data.Store({
		reader: new Ext.data.JsonReader({root: 'raiz',id: "codtipdoc"},reTipoDocumento)
	});

	var ComboTipoDocumento = new Ext.form.ComboBox({
		store:dsTipoDocumento,
		labelSeparator :'',
		fieldLabel:'',
		displayField:'dentipdoc',
		valueField : 'codtipdoc',
		name: 'tipdoc',
		id:'codtipdoc',
		width:250,
		listWidth: 250,
		binding:true,
		hiddenvalue:'',
		defaultvalue:'---',
		allowBlank:true,
		typeAhead: true,
		triggerAction:'all',
		forceselection:true,
		emptyText:'----Seleccione----',
		mode:'local',
		listeners: {
			'select': function(){
				var valor = Ext.util.Format.substr(this.getValue(),5,1);
				if(valor=='P' || valor=='N' || valor=='S'){
					//LimpiarGrid();
					fromRecepcionDocumento.add(gridDetPresupuestario);
					fromRecepcionDocumento.add(gridDetContables);
					fromRecepcionDocumento.add(botCerrarAsi);
					fromRecepcionDocumento.add(fromTotalDebHab);
					fromRecepcionDocumento.add(fromTotales);
					gridDetPresCompAmort.hide();
					gridDetPresupuestario.show();
					gridDetContables.show();
					botCerrarAsi.show();
					fromTotalDebHab.show();
					fromTotales.show();
					fromRecepcionDocumento.doLayout();
				}
				else if(valor=='C'){
					//LimpiarGrid();
					fromRecepcionDocumento.add(gridDetPresCompAmort);
					fromRecepcionDocumento.add(gridDetContables);
					fromRecepcionDocumento.add(botCerrarAsi);
					fromRecepcionDocumento.add(fromTotalDebHab);
					fromRecepcionDocumento.add(fromTotales);
					gridDetPresupuestario.hide();
					gridDetPresCompAmort.show();
					gridDetContables.show();
					botCerrarAsi.show();
					fromTotalDebHab.show();
					fromTotales.show();
					fromRecepcionDocumento.doLayout();
				}
			}
		}
	});
	//Fin del combo tipo documento
	
	//-------------------------------------------------------------------------------------------------------------------------	

	//componente catalogo de proveedores
	var reCatProveedor = Ext.data.Record.create([
	    {name: 'cod_pro'}, //campo obligatorio                             
	    {name: 'nompro'},  //campo obligatorio
	    {name: 'dirpro'},  //campo obligatorio
	    {name: 'rifpro'},   //campo obligatorio
	    {name: 'sc_cuenta'}//campo obligatorio
	]);
	
	//componente catalogo de beneficiarios
	var reCatBeneficiario = Ext.data.Record.create([
	    {name: 'ced_bene'}, //campo obligatorio                             
	    {name: 'nombene'},  //campo obligatorio
	    {name: 'apebene'},  //campo obligatorio
	    {name: 'dirbene'},  //campo obligatorio
	    {name: 'rifben'},   //campo obligatorio
	    {name: 'sc_cuenta'}//campo obligatorio
	]);
	
	//creacion de los botones para la busqueda de los proveedores-beneficiarios o todos	
	var botbusquedaDesde2 = new Ext.Button({
		id: 'botbusquedaDesde',
		iconCls: 'menubuscar',
		style:'position:absolute;left:230px;top:35px',
		listeners:{
            'click' : function(boton){
            	Catalogoncnd('0','ncnddeste');

           }
        }
	});	
	
	var botbusquedaHasta2 = new Ext.Button({
		id: 'botbusquedaHasta',
		iconCls: 'menubuscar',
		style:'position:absolute;left:485px;top:35px',
		listeners:{
            'click' : function(boton){
            		Catalogoncnd('0','ncndhasta');
           }
        }
	});	
// CReacion de los botones de busqueda de solicitud de pago
	var botbusquedaDesdesolpago = new Ext.Button({
		id: 'botbusquedaDesdesolpago',
		iconCls: 'menubuscar',
		style:'position:absolute;left:230px;top:15px',
		listeners:{
            'click' : function(boton){
					CatalogoSolicitudPago('0','reprelacionndncdes');
           }
        }
	});

	var botbusquedaHastasolpago = new Ext.Button({
		id: 'botbusquedaHastasolpago',
		iconCls: 'menubuscar',
		style:'position:absolute;left:485px;top:15px',
		listeners:{
            'click' : function(boton){

					CatalogoSolicitudPago('0','reprelacionndnchas');
				
           }
        }
	});	
	
	//--------------------------------------------------------------------------------------------
	
	//Creacion del formulario
	var Xpos = ((screen.width/2)-(650/2)); //375
	var Ypos = ((screen.height/2)-(650/2));
	formularioListados = new Ext.FormPanel({
		applyTo: 'formulario',
		width:595, //700
		height: 350,
		title: "<H1 align='center'>Reporte de Relación de Notas de Debito/Crédito</H1>",
		frame:true,
		autoScroll:true,
		style:'position:absolute;top:'+Ypos+'px;left:'+Xpos+'px',  //'position:absolute;margin-left:'+Xpos+'px;margin-top:25px;', 
		items: [{
			xtype:"fieldset", 
			title:'Solicitudes de Pago',
			style: 'position:absolute;left:5px;top:5px',
			border:true,
			width: 570,
			cls :'fondo',
			height: 65,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:45px;top:15px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Desde',
						id: 'solpagodes',
						width: 120,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusquedaDesdesolpago,
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:300px;top:15px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Hasta',
						id: 'solpagohas',
						width: 120,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusquedaHastasolpago]
		},{
			xtype:"fieldset", 
			title:'',
			style: 'position:absolute;left:5px;top:75px',
			border:true,
			width: 570,
			cls :'fondo',
			height: 75,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:120px;top:5px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items:[{		    				    	
						xtype: "radiogroup",
						labelSeparator:'',	
						columns: [80,100,100],
						id:'tipondnc',
						items: [
					        {boxLabel: 'Todas', name: 'ordenbene',inputValue: 'T',checked:true},
					        {boxLabel: 'Debito', name: 'ordenbene', inputValue: 'P',	listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('ncnddesde').setValue('');
										Ext.getCmp('ncndhasta').setValue('');
									}
								}
							}},
					        {boxLabel: 'Credito', name: 'ordenbene', inputValue: 'B',listeners:{	
								'check': function (checkbox, checked){
									if(checked){
										Ext.getCmp('ncnddesde').setValue('');
										Ext.getCmp('ncndhasta').setValue('');
									}
								}
							}}
						]
					}]
				}]
			},
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:45px;top:35px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Desde',
						id: 'ncnddesde',
						width: 120,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusquedaDesde2,
			{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:300px;top:35px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 50,
					items: [{
						xtype: 'textfield',
						labelSeparator :'',
						fieldLabel: 'Hasta',
						name: 'proveedesde',
						id: 'ncndhasta',
						width: 120,
						autoCreate: {tag: 'input', type: 'text', size: '100', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789');"}
					}]
				}]
			},botbusquedaHasta2]  
		},{
			xtype:"fieldset", 
			title:'Fecha de Registro',
			style: 'position:absolute;left:5px;top:155px',
			border:true,
			width: 570,
			cls :'fondo',
			height: 65,
			items:[{
				layout: "form",
				border: false,
				labelWidth: 50,
				columnWidth: 0.5,
				style:'position:absolute;left:45px;top:10px',
				items: [{
					xtype:"datefield",
					fieldLabel:"Desde",
					name:"Fecregistrornc",
					labelSeparator:"",
					width:120,
					defaultvalue:'1900-01-01',
					id:"fegregdes",
					value: '01-'+new Date().format('m-Y'),
					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
				}]
			},
			{
				layout: "form",
				border: false,
				labelWidth: 50,
				columnWidth: 0.5,
				style:'position:absolute;left:300px;top:10px',
				items: [{
					xtype:"datefield",
					fieldLabel:"Hasta",
					name:"Fecregist",
					width:120,
					labelSeparator:"",
					defaultvalue:'1900-01-01',
					id:"fegreghas",
					value: new Date().format('d-m-Y'),
					autoCreate: {tag: 'input', type: 'text', size: '10', autocomplete: 'off', maxlength: '10', onkeypress: "return keyRestrict(event,'0123456789/');"}
				}]
			}]  
		},{			
			xtype:"fieldset", 
			title:'Estatus',
			style: 'position:absolute;left:5px;top:225px',
			border:true,
			width: 570,
			cls :'fondo',
			height: 60,
			items:[{
				layout: "column",
				defaults: {border: false},
				style: 'position:absolute;left:100px;top:10px',
				items: [{
					layout: "form",
					border: false,
					labelWidth: 10,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						boxLabel: 'Emitida',
						id: 'chkCampoOculto',
						inputValue:1,
						width: 130
					}]
				},{
					layout: "form",
					border: false,
					labelWidth: 10,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						boxLabel: 'Contabilizada',
						id: 'chkCampoOculto1',
						inputValue:1,
						width: 130
					}]
				},{
					layout: "form",
					border: false,
					labelWidth: 10,
					items: [{
						xtype: 'checkbox',
						labelSeparator :'',
						boxLabel: 'Anuladas',
						id: 'chkCampoOculto2',
						inputValue:1,
						width: 130
					}]
				}]
			}]
		}]
	});	
	llenarComboTipoDocumento();
	formularioListados.doLayout();
	});	

	//-------------------------------------------------------------------------------------------------------------------------	
	
	function irImprimir(){
		var tipondnc='';
		if (Ext.getCmp('tipondnc').items.items[01].checked){
			tipondnc='D';
		}
		if(Ext.getCmp('tipondnc').items.items[2].checked){
			tipondnc='C';
		}
		numsolde = Ext.getCmp('solpagodes').getValue();
		numsolhas = Ext.getCmp('solpagohas').getValue();
		ncnddes=Ext.getCmp('ncnddesde').getValue();
		ncndhas=Ext.getCmp('ncndhasta').getValue();
		fecregdes=Ext.getCmp('fegregdes').getValue().format('Y/m/d');
		fecreghas=Ext.getCmp('fegreghas').getValue().format('Y/m/d');
		emitida=0;
		if(Ext.getCmp('chkCampoOculto').checked){
			emitida=1;
		}
		Contabilizada=0;
		if(Ext.getCmp('chkCampoOculto1').checked){
			Contabilizada=1;
		}
		anulada=0;
		if(Ext.getCmp('chkCampoOculto2').checked){
			anulada=1;
		}
		var JSONObject = 
		{
			'tipondnc'    : tipondnc,
			'numsolde'	   : numsolde,
			'numsolhas'	   : numsolhas,
			'ncnddes' 	   : ncnddes,
			'ncndhas' 	   : ncndhas,
			'fecregdes'    : fecregdes,
			'fecreghas'    : fecreghas,
			'emitida'      : emitida,
			'Contabilizada': Contabilizada,
			'anulada'      : anulada,
			'tiporeporte'  : '0'
 		}
		var ObjSon = JSON.stringify(JSONObject);   
		window.open("reportes/sigesp_cxp_rpp_relacionndnc.php?ObjSon="+ObjSon,"catalogo","menubar=no,toolbar=no,scrollbars=yes,width=800,height=600,left=0,top=0,location=no,resizable=yes");	
	}
	
	
	
	